// クルマ特化のページ：触れる点検（番号を押すと、車のその場所へ回りこみ、部品が動く）
import * as THREE from 'three';
import { Stage, clamp, lerp, ease } from './core.js';
import { studioEnv } from './env.js';
import { loadGlb, parts } from './glb.js';
import { makeHinata, innerCovers } from './hinata.js';
import { Kit } from './toy.js';
import pitBytes from '../models/pit.glb';

// 点検する8か所：車の上の位置・外向き・カメラ（向き, 高さの角, 距離, 見る所）
export const SPOTS = [
  { p: [2.03, .82, .55], n: [1, .2, .6], az: .98, el: .12, k: .72, t: [1.25, .72, .15] },    // 1 ヘッドライト＝配信面
  { p: [1.02, 1.36, .02], n: [.7, .8, 0], az: 1.22, el: .30, k: .66, t: [.95, 1.02, 0] },     // 2 フロントガラス＝最初の画面
  { p: [.70, 1.14, .36], n: [.1, .9, .5], az: .50, el: .72, k: .60, t: [.50, .92, .16] },     // 3 ハンドル＝予算の舵取り（屋根が外れる）
  { p: [1.32, .36, .84], n: [0, 0, 1], az: .34, el: .06, k: .60, t: [.98, .58, .3] },         // 4 タイヤ＝計測
  { p: [-.22, .96, .70], n: [0, 0, 1], az: .10, el: .14, k: .70, t: [-.30, .84, .2] },        // 5 スライドドア＝自動の設定
  { p: [-.30, 1.74, .0], n: [0, 1, 0], az: .62, el: .32, k: 1.0, t: [0, 1.34, 0] },           // 6 ルーフ＝届け先
  { p: [-1.56, .93, .83], n: [-.2, .1, 1], az: -.34, el: .12, k: .58, t: [-1.20, .84, .3] },  // 7 給油口＝予算の消化
  { p: [-2.02, 1.02, .0], n: [-1, .1, 0], az: -1.05, el: .20, k: .80, t: [-1.05, 1.0, 0] }    // 8 リアゲート＝画像と動画
];
const FUEL = { p: [-1.56, .93, .829], r: [-.102, -.105, 0] };
export async function carPit(canvas, o = {}) {
  const st = new Stage(canvas, { fov: 26, az: .55, el: .16, dist: 11, target: [0, .78, 0], minEl: .02, maxEl: .9, env: 1, exposure: 1.04, pixelRatio: 1.9, shadows: true });
  const { scene, renderer } = st; renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.type = THREE.PCFShadowMap;
  scene.environment = studioEnv(renderer, { top: '#ffffff', mid: '#e3ecea', low: '#c2cfcc', ground: '#9aa8a4', blur: .01, boxes: [{ p: [0, 9, 0], s: [15, 6], i: 3.0 }, { p: [0, 3.2, 11], s: [20, 2.4], i: 1.7 }, { p: [0, 3.2, -11], s: [20, 2.4], i: 1.5 }, { p: [10, 1.2, 9], s: [5, 5], i: .14, c: '#3a4a48' }, { p: [-11, 1.2, -7], s: [6, 5], i: .14, c: '#3a4a48' }] }); scene.environmentIntensity = .95;
  scene.add(new THREE.HemisphereLight('#ffffff', '#a9bab3', .5)); const k = new THREE.DirectionalLight('#fff7ea', 1.7); k.position.set(4, 9, 6); k.castShadow = true; k.shadow.mapSize.set(1024, 1024); const S = k.shadow.camera; S.left = S.bottom = -4; S.right = S.top = 4; S.near = 1; S.far = 24; k.shadow.bias = -.0006; k.shadow.normalBias = .03; k.shadow.radius = 4; scene.add(k);
  const [car, root] = await Promise.all([makeHinata({ color: o.color || 'sun', shadow: .5 }), loadGlb(pitBytes)]); const K = new Kit(parts(root)), g = car.group; g.position.y = .15; scene.add(g);
  const put = (n, x, z, r = 0, s = 1) => { const q = K.get(n, null, { recv: true }); q.position.set(x, 0, z); q.rotation.y = r; q.scale.setScalar(s); scene.add(q); return q; };
  put('turntable', 0, 0); const props = new THREE.Group(); scene.add(props); for (const [n, x, z, r, s] of [['toolbox', -3.5, -2.3, .5, 1], ['tires', 3.4, -2.2, 0, 1], ['cone', 3.05, 1.65, 0, 1.05], ['cone', -3.15, 1.6, 0, 1.05]]) { const q = put(n, x, z, r, s); q.userData.s = s; q.userData.a = Math.atan2(x, z); props.add(q); }
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: .16 })); fl.rotation.x = -Math.PI / 2; fl.position.y = .001; fl.receiveShadow = true; scene.add(fl);
  // 光の輪（場所を変えるとき、前から後ろへ通りぬける）
  const rm = new THREE.MeshBasicMaterial({ color: '#19c2a3', transparent: true, opacity: 0, toneMapped: false, depthWrite: false }), ring = new THREE.Group(); { const s = new THREE.Shape(), rr = (S2, a, b, r, y) => { S2.moveTo(-a + r, y); S2.lineTo(a - r, y); S2.quadraticCurveTo(a, y, a, y + r); S2.lineTo(a, b - r); S2.quadraticCurveTo(a, b, a - r, b); S2.lineTo(-a + r, b); S2.quadraticCurveTo(-a, b, -a, b - r); S2.lineTo(-a, y + r); S2.quadraticCurveTo(-a, y, -a + r, y); }; rr(s, 1.18, 2.1, .4, 0); const h = new THREE.Path(); rr(h, 1.11, 2.03, .35, .07); s.holes.push(h); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .06, bevelEnabled: false }), rm); m.rotation.y = Math.PI / 2; ring.add(m); } ring.position.y = .16; scene.add(ring);
  innerCovers(car);
  // 屋根が外れる（同じ車を、上と下に分けて描く）
  renderer.localClippingEnabled = true; const V = (x, y, z) => new THREE.Vector3(x, y, z), lo = new THREE.Plane(V(0, -1, 0), 99), hi = new THREE.Plane(V(0, 1, 0), 0), lid = new THREE.Group(), cl = new Map(), cut = 1.20 + g.position.y;
  g.traverse((m) => { if (m.isMesh && m !== car.shadow) { m.material.clippingPlanes = [lo]; m.material.clipShadows = true; } });
  for (const n of ['body', 'gate', 'slideL', 'slideR']) { const q = new THREE.Group(); q.position.copy(car.G[n].position); for (const c of car.G[n].children) { const m = c.clone(false); if (!cl.has(c.material)) { const x = c.material.clone(); x.clippingPlanes = [hi]; cl.set(c.material, x); } m.material = cl.get(c.material); q.add(m); } lid.add(q); } lid.visible = false; scene.add(lid);
  const lift = (h) => { lid.visible = h > .002 && h < 3; lo.constant = h > .002 ? cut : 99; hi.constant = -(cut + h); lid.position.set(0, g.position.y + h, -.18 * h); };
  // ヘッドライトの光
  const bt = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const q = c.getContext('2d'), a = q.createLinearGradient(0, 0, 0, 128); a.addColorStop(0, '#fff'); a.addColorStop(.35, '#777'); a.addColorStop(1, '#000'); q.fillStyle = a; q.fillRect(0, 0, 8, 128); return new THREE.CanvasTexture(c); })(), bm = new THREE.MeshBasicMaterial({ color: '#ffcf4a', alphaMap: bt, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }), beams = new THREE.Group();
  for (const z of [-.56, .56]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.12, .50, 2.3, 28, 1, true), bm); m.rotation.set(0, 0, Math.PI / 2 + .07); m.position.set(3.24, .72, z * 1.08); beams.add(m); } g.add(beams); beams.visible = false;
  // フロントガラスだけを光らせる
  const wm = new THREE.MeshBasicMaterial({ color: '#2fe0bd', transparent: true, opacity: 0, depthWrite: false, toneMapped: false, clippingPlanes: [new THREE.Plane(V(1, 0, 0), -.42), new THREE.Plane(V(0, 0, 1), .615), new THREE.Plane(V(0, 0, -1), .615)] }), wind = new THREE.Group(); for (const c of car.G.body.children) if (c.material === car.M.glass) { const m = c.clone(false); m.material = wm; m.renderOrder = 6; wind.add(m); } g.add(wind);
  // 給油口（小さなふた）
  const fuel = new THREE.Group(), fd = new THREE.Group(), fin = new THREE.Group(); { const rq = (w, r) => { const S2 = new THREE.Shape(), a = w / 2; S2.moveTo(-a + r, -a); S2.lineTo(a - r, -a); S2.quadraticCurveTo(a, -a, a, -a + r); S2.lineTo(a, a - r); S2.quadraticCurveTo(a, a, a - r, a); S2.lineTo(-a + r, a); S2.quadraticCurveTo(-a, a, -a, a - r); S2.lineTo(-a, -a + r); S2.quadraticCurveTo(-a, -a, -a + r, -a); return S2; }; const dk = new THREE.MeshStandardMaterial({ color: '#15201e', roughness: .9 }), rim = new THREE.Mesh(new THREE.ShapeGeometry(rq(.246, .06), 6), dk), cap = new THREE.Mesh(new THREE.CylinderGeometry(.062, .062, .05, 28), new THREE.MeshStandardMaterial({ color: '#19c2a3', roughness: .5 })), bar = new THREE.Mesh(new THREE.BoxGeometry(.10, .022, .03), new THREE.MeshStandardMaterial({ color: '#0d5d54', roughness: .6 })), door = new THREE.Mesh(new THREE.ExtrudeGeometry(rq(.226, .055), { depth: .014, bevelEnabled: false, curveSegments: 6 }), car.M.paint); rim.position.z = .001; cap.rotation.x = Math.PI / 2; cap.position.z = .012; bar.position.z = .045; fd.position.set(.113, 0, .002); door.position.x = -.113; door.castShadow = true; fd.add(door); fin.add(cap, bar); fuel.add(rim, fin, fd); } fuel.position.set(...FUEL.p); fuel.rotation.set(...FUEL.r); g.add(fuel);
  const A = { door: 0, gate: 0, light: 0, steer: 0, spin: 0, ring: 1, lift: 0, win: 0, fuel: 0 }; let on = -1, base = 11;
  st.updaters.push((dt, t) => {
    car.slide('R', A.door); car.gate(A.gate); car.lights(A.light); car.steer(Math.sin(t * 2.2) * .42 * A.steer); A.w = (A.w || 0) + dt * 5 * A.spin; car.spin(-A.w); g.position.y = .15 + Math.sin(t * 24) * .003 * A.spin;
    lift(A.lift > 0 ? A.lift + (A.lift < 1 ? Math.sin(t * 2.4) * .03 * A.lift : 0) : 0); beams.visible = A.light > .01; bm.opacity = .55 * A.light; wind.visible = A.win > .01; wm.opacity = A.win * (.50 + .16 * Math.sin(t * 3.4)); fd.rotation.y = 2.1 * A.fuel; fin.visible = A.fuel > .02;
    for (const q of props.children) { let d = Math.abs(((st.view.az - q.userData.a) % 6.2832 + 9.4248) % 6.2832 - 3.1416); const w = on < 0 ? 1 : d < .85 ? 0 : 1, k = q.userData.k = (q.userData.k ?? 1) + (w - (q.userData.k ?? 1)) * Math.min(1, st.reduced ? 1 : dt * 9); q.visible = k > .02; q.scale.setScalar(q.userData.s * Math.max(.001, k)); }
    const r = A.ring; ring.visible = r < 1; ring.position.x = lerp(2.6, -2.6, r); rm.opacity = Math.min(1, Math.sin(Math.PI * r) * 5);
  });
  const api = {
    stage: st, car, SPOTS, get on() { return on; },
    // 場所へ回りこむ（i<0 で全体）
    go(i, first) {
      on = i; const s = SPOTS[i], tw = (k2, v, d = .7) => st.tw.to(A, k2, v, st.reduced ? 0 : d); if (s) st.go({ az: s.az, el: s.el, dist: base * lerp(1, s.k, api.zoom), tx: s.t[0] * api.zoom, ty: lerp(.78, s.t[1], api.zoom), tz: s.t[2] * api.zoom }, first ? 0 : 1.15); else st.go({ az: .55, el: .16, dist: base, tx: 0, ty: .78, tz: 0 }, 1.1);
      tw('light', i === 0 ? 1 : 0, .4); tw('steer', i === 2 ? 1 : 0, .4); tw('spin', i === 3 ? 1 : 0, .6); tw('door', i === 4 ? 1 : 0, .95); tw('gate', i === 7 ? 1 : 0, .95); tw('lift', i === 2 ? 3.2 : i === 5 ? .52 : 0, i === 2 ? 1.0 : .8); tw('win', i === 1 ? 1 : 0, .5); tw('fuel', i === 6 ? 1 : 0, .8); if (!first && !st.reduced) { A.ring = 0; st.tw.to(A, 'ring', 1, 1.0, (x) => x); } st.start();
    },
    // 印の場所（見えていない側は薄くする）
    pins() { const c = st.camera.position, v = new THREE.Vector3(), n = new THREE.Vector3(); return SPOTS.map((s, i) => { v.set(...s.p).add(g.position); if (i === 5) v.y += Math.min(A.lift, .52); n.set(...s.n).normalize(); const f = n.dot(c.clone().sub(v).normalize()); const q = st.project(v); return { x: q.x, y: q.y, on: clamp((f + .05) / .25, 0, 1) }; }); },
    dispose() { st.dispose(); }
  };
  api.zoom = o.zoom ?? 1; const r0 = st.render.bind(st); st.render = () => { r0(); if (api.onFrame) api.onFrame(); };
  st.onResize = (w, h) => { const a = w / h; base = Math.max(6.6 / (2 * Math.tan(13 * Math.PI / 180) * a), 3.35 / (2 * Math.tan(13 * Math.PI / 180))) * 1.0; if (on < 0) st.view.dist = base; else { const s = SPOTS[on]; st.view.dist = base * lerp(1, s.k, api.zoom); } }; st.onResize(st.w, st.h);
  return api;
}
