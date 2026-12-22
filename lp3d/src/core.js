// 制作サンプルLP用の3D共通部品（カメラ操作・描画ループ・画面サイズ・表示中だけ動かす）
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeBack = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function webglOk() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}

// 小さな乱数（毎回同じ並びになるように）
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// やわらかい楕円の影
export function softShadow(w, d, opacity = 0.5, color = '0,0,0') {
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 256;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 4, 128, 128, 126);
  grd.addColorStop(0, `rgba(${color},0.9)`);
  grd.addColorStop(0.45, `rgba(${color},0.45)`);
  grd.addColorStop(0.8, `rgba(${color},0.1)`);
  grd.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.renderOrder = -1;
  return m;
}

// 2つの値のあいだをなめらかに動かす小さな仕組み
export class Tween {
  constructor() { this.list = []; }
  to(obj, key, target, dur = 0.8, fn = ease, delay = 0) {
    this.list = this.list.filter((t) => !(t.obj === obj && t.key === key));
    if (dur <= 0) { obj[key] = target; return; }
    this.list.push({ obj, key, from: obj[key], target, dur, fn, t: -delay });
  }
  update(dt) {
    for (const t of this.list) {
      t.t += dt;
      if (t.t < 0) continue;
      const k = clamp(t.t / t.dur, 0, 1);
      t.obj[t.key] = lerp(t.from, t.target, t.fn(k));
    }
    this.list = this.list.filter((t) => t.t < t.dur);
    return this.list.length > 0;
  }
}

/**
 * Stage: canvas に3Dを描く土台。
 * - 指・マウスでぐるっと回せる（縦スクロールは邪魔しない）
 * - 画面に見えているときだけ描く
 * - 親要素の大きさに合わせる
 */
export class Stage {
  constructor(canvas, o = {}) {
    this.canvas = canvas;
    this.o = Object.assign({ fov: 30, az: 0.6, el: 0.15, dist: 8, target: [0, 0, 0], minEl: -0.15, maxEl: 1.35, minDist: 3, maxDist: 20, drag: true, auto: 0, env: 0.8, exposure: 1.05, pixelRatio: 1.75, shadows: false }, o);
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    // 等倍の画面（よくあるPCのモニター）では、1.5倍で描いて縮める。細い線や布の目のちらつきが消える。重ければ _adapt が等倍に戻す
    const dpr = window.devicePixelRatio || 1; this._ss = dpr < 1.4 && !!window.matchMedia && matchMedia('(pointer:fine)').matches;
    r.setPixelRatio(Math.min(this._ss ? 1.5 : dpr, this.o.pixelRatio));
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = this.o.exposure;
    r.setClearColor(0x000000, 0);
    if (this.o.shadows) { r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; }
    this.renderer = r;
    this.scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(r);
    this.envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTex;
    this.scene.environmentIntensity = this.o.env;
    pm.dispose();
    this.camera = new THREE.PerspectiveCamera(this.o.fov, 1, 0.05, 200);
    this.view = { az: this.o.az, el: this.o.el, dist: this.o.dist, tx: this.o.target[0], ty: this.o.target[1], tz: this.o.target[2], fov: this.o.fov };
    this.tw = new Tween();
    this.updaters = [];
    this.time = 0;
    this.visible = false;
    this.idle = 0;
    this.reduced = reduced();
    this._raf = 0;
    this._last = 0;
    this._dirty = true;
    this._bind();
    this.resize();
    (window.__lp3dStages = window.__lp3dStages || []).push(this);
  }
  _bind() {
    const c = this.canvas;
    const ro = new ResizeObserver(() => this.resize());
    ro.observe(c.parentElement || c);
    this._ro = ro;
    const io = new IntersectionObserver((es) => { for (const e of es) { this.visible = e.isIntersecting; } if (this.visible) this.start(); }, { rootMargin: '120px' });
    io.observe(c);
    this._io = io;
    this._vis = () => { if (document.hidden) this.stop(); else if (this.visible) this.start(); };
    document.addEventListener('visibilitychange', this._vis);
    if (!this.o.drag) return;
    c.style.touchAction = 'pan-y';
    c.style.cursor = 'grab';
    let down = null;
    const pd = (e) => {
      down = { x: e.clientX, y: e.clientY, az: this.view.az, el: this.view.el, id: e.pointerId, moved: false, t: performance.now() };
      this.vel = 0;
    };
    const pm = (e) => {
      if (!down || e.pointerId !== down.id) return;
      const dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!down.moved) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) { down = null; return; }
        down.moved = true;
        try { c.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
        c.style.cursor = 'grabbing';
        this.tw.list = this.tw.list.filter((t) => t.obj !== this.view || (t.key !== 'az' && t.key !== 'el'));
      }
      const w = c.clientWidth || 600;
      const naz = down.az - (dx / w) * Math.PI * 1.6;
      this.vel = (naz - this.view.az);
      this.view.az = naz;
      if (e.pointerType !== 'touch') this.view.el = clamp(down.el + (dy / w) * Math.PI, this.o.minEl, this.o.maxEl);
      this.idle = 0;
      this._dirty = true;
      if (this.onDrag) this.onDrag();
    };
    const pu = (e) => {
      if (!down) return;
      const wasMoved = down.moved;
      down = null;
      c.style.cursor = 'grab';
      if (!wasMoved && this.onTap) {
        const rect = c.getBoundingClientRect();
        this.onTap(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
      }
    };
    c.addEventListener('pointerdown', pd);
    c.addEventListener('pointermove', pm);
    c.addEventListener('pointerup', pu);
    c.addEventListener('pointercancel', pu);
    c.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') pu(e); });
  }
  resize() {
    const p = this.canvas.parentElement || this.canvas;
    const w = Math.max(1, p.clientWidth), h = Math.max(1, p.clientHeight);
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.w = w; this.h = h;
    this._dirty = true;
    if (this.onResize) this.onResize(w, h);
    this.render();
  }
  go(v, dur = 1.1) {
    for (const k of Object.keys(v)) {
      if (k === 'az') {
        // 近い向きから回す
        let a = v.az, cur = this.view.az;
        while (a - cur > Math.PI) a -= Math.PI * 2;
        while (a - cur < -Math.PI) a += Math.PI * 2;
        this.tw.to(this.view, 'az', a, this.reduced ? 0 : dur);
      } else this.tw.to(this.view, k, v[k], this.reduced ? 0 : dur);
    }
    this.idle = -2;
    this._dirty = true;
    this.start();
  }
  _applyView() {
    const v = this.view, c = this.camera;
    if (c.fov !== v.fov) { c.fov = v.fov; c.updateProjectionMatrix(); }
    const ce = Math.cos(v.el);
    c.position.set(v.tx + Math.sin(v.az) * ce * v.dist, v.ty + Math.sin(v.el) * v.dist, v.tz + Math.cos(v.az) * ce * v.dist);
    c.lookAt(v.tx, v.ty, v.tz);
  }
  start() {
    if (this._raf || document.hidden || window.__T) return;
    this._last = performance.now();
    const loop = (now) => {
      this._raf = 0;
      const raw = now - this._last, dt = Math.min(0.05, raw / 1000);
      this._last = now;
      this.tick(dt);
      this._adapt(raw);
      if (this.visible && !document.hidden) this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
  }
  // 重い端末では、描く細かさを少しずつ下げる（省電力で30コマに抑えられているだけなら、1.5倍までで止める）
  _adapt(raw) {
    if (raw > 300) return; this._fn = (this._fn || 0) + 1; this._fm = (this._fm === undefined ? raw : this._fm * 0.92 + raw * 0.08); if (this._fn < (this._ss ? 24 : 40)) return;
    const pr = this.renderer.getPixelRatio(), lo = this._fm > 42 ? 1 : this._fm > (this._ss ? 19 : 25) ? Math.min(1.5, window.devicePixelRatio || 1) : pr; if (pr > lo + 0.01) this.renderer.setPixelRatio(Math.max(lo, pr - (this._ss ? 0.5 : 0.4))); this._fn = 0;
  }
  stop() { if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0; }
  tick(dt) {
    this.time += dt;
    this.idle += dt;
    this.tw.update(dt);
    if (this.o.auto && !this.reduced && this.idle > 3) this.view.az += this.o.auto * dt * Math.min(1, (this.idle - 3) / 2);
    for (const f of this.updaters) f(dt, this.time);
    this.render();
  }
  // テスト用：描かずに時間だけ進めて、最後に1回だけ描く
  simulate(sec, step = 1 / 30) {
    this.stop();
    for (let t = 0; t < sec; t += step) { this.time += step; this.idle += step; this.tw.update(step); if (this.o.auto && !this.reduced && this.idle > 3) this.view.az += this.o.auto * step * Math.min(1, (this.idle - 3) / 2); for (const f of this.updaters) f(step, this.time); }
    this.render();
  }
  render() {
    this._applyView();
    this.renderer.render(this.scene, this.camera);
  }
  project(v3) {
    const v = v3.clone().project(this.camera);
    return { x: (v.x + 1) / 2 * this.w, y: (1 - v.y) / 2 * this.h, z: v.z };
  }
  dispose() {
    this.stop();
    this._ro && this._ro.disconnect();
    this._io && this._io.disconnect();
    document.removeEventListener('visibilitychange', this._vis);
    this.renderer.dispose();
  }
}

// 何度か使う：標準の明かり
export function addLights(scene, o = {}) {
  const hemi = new THREE.HemisphereLight(o.sky || 0xffffff, o.ground || 0x8a8f86, o.hemi ?? 0.5);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(o.keyColor || 0xffffff, o.key ?? 1.5);
  key.position.set(...(o.keyPos || [4, 7, 5]));
  scene.add(key);
  const rim = new THREE.DirectionalLight(o.rimColor || 0xffffff, o.rim ?? 0.6);
  rim.position.set(...(o.rimPos || [-5, 3, -4]));
  scene.add(rim);
  return { hemi, key, rim };
}

export { THREE };
