// 新車ディーラー：色をえらぶスタジオ（車体の色に合わせて、背景の色も変わる）
import * as THREE from 'three';
import { Stage, clamp } from './core.js';
import { studioEnv } from './env.js';
import { makeHinata, CAR_COLORS } from './hinata.js';
const BACK = { sun: ['#ffd977', '#f3ab2e'], mint: ['#c9ecdd', '#7cc4a6'], pearl: ['#efece4', '#c3bcae'], sky: ['#cfe6fb', '#74a8de'] };
export async function dealerStudio(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 24, az: 0.82, el: 0.11, dist: 11.5, target: [0, 0.80, 0], minEl: 0.03, maxEl: 0.6, env: 1, exposure: 1.05, auto: 0.10, pixelRatio: 1.8 });
  st.renderer.toneMapping = THREE.NeutralToneMapping;
  st.scene.environment = studioEnv(st.renderer, { top: '#ffffff', mid: '#dfe3e8', low: '#b9c0c8', ground: '#8f969e', blur: 0.01, boxes: [{ p: [0, 9, 0], s: [15, 6], i: 3.2 }, { p: [0, 3.2, 11], s: [20, 2.4], i: 1.8 }, { p: [0, 3.2, -11], s: [20, 2.4], i: 1.6 }, { p: [10, 1.2, 9], s: [5, 5], i: 0.12, c: '#404a58' }, { p: [-11, 1.2, -7], s: [6, 5], i: 0.12, c: '#404a58' }] });
  st.scene.environmentIntensity = 0.95;
  const k = new THREE.DirectionalLight('#fff7ea', 1.5); k.position.set(4, 8, 6); st.scene.add(k);
  const car = await makeHinata({ color: opts.color || 'sun', shadow: 0.7 }); st.scene.add(car.group);
  // 床と壁がつながった背景
  const U = { a: { value: new THREE.Color(BACK.sun[0]) }, b: { value: new THREE.Color(BACK.sun[1]) } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(40, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec4 c;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);c=gl_Position;}', fragmentShader: 'varying vec4 c;uniform vec3 a,b;void main(){vec2 q=c.xy/c.w;float d=length((q-vec2(0.,-.12))*vec2(.62,.95));vec3 k=mix(a,b,smoothstep(.05,1.15,d));k*=1.-.10*smoothstep(-.25,-1.,q.y);gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}' })); dome.renderOrder = -10; dome.frustumCulled = false; st.scene.add(dome);
  const from = { a: U.a.value.clone(), b: U.b.value.clone(), c: car.M.paint.color.clone() }, to = { a: U.a.value.clone(), b: U.b.value.clone(), c: car.M.paint.color.clone() }, tw = { k: 1 };
  st.updaters.push(() => { U.a.value.copy(from.a).lerp(to.a, tw.k); U.b.value.copy(from.b).lerp(to.b, tw.k); car.M.paint.color.copy(from.c).lerp(to.c, tw.k); });
  const api = {
    stage: st, car, dome,
    setColor(n) { from.a.copy(U.a.value); from.b.copy(U.b.value); from.c.copy(car.M.paint.color); to.a.set(BACK[n][0]); to.b.set(BACK[n][1]); to.c.set(CAR_COLORS[n]); tw.k = 0; st.tw.to(tw, 'k', 1, st.reduced ? 0 : 0.7); st.go({ az: st.view.az - (st.reduced ? 0 : 0.5) }, 1.1); st.start(); },
    view(n) { const V = { front: { az: 0.82, el: 0.11, dist: api.d, tx: 0, ty: .8, tz: 0 }, side: { az: 0.0, el: 0.06, dist: api.d, tx: 0, ty: .8, tz: 0 }, back: { az: -0.86 + Math.PI * 0, el: 0.13, dist: api.d, tx: 0, ty: .8, tz: 0 }, face: { az: 1.42, el: 0.06, dist: api.d * .8, tx: .3, ty: .8, tz: 0 } }; st.go(V[n], 1.2); },
    open(on) { const s = car.state; st.tw.to(s, 'sR', on ? 1 : 0, 1.1); st.start(); }, dispose() { st.dispose(); }
  };
  car.state.sR = 0; st.updaters.push(() => { car.slide('R', car.state.sR); });
  let free = null; const base0 = st._applyView.bind(st);
  st._applyView = () => { base0(); if (free) st.camera.setViewOffset(st.w, st.h, 0, st.h / 2 - (free[0] + free[1]) / 2, st.w, st.h); else st.camera.clearViewOffset(); };
  api.setFree = (f) => { free = f; st.onResize(st.w, st.h); st.start(); };
  st.onResize = (w, h) => { const asp = w / h; api.d = free ? h / (2 * Math.tan(12 * Math.PI / 180) * Math.min(w / 4.62, (free[1] - free[0]) / 2.25)) : asp > 1.5 ? 9.4 : asp > 1.1 ? 11.5 : asp > .8 ? 15.5 : 18.5; st.view.dist = api.d; };
  st.onResize(st.w, st.h); if (opts.color) { U.a.value.set(BACK[opts.color][0]); U.b.value.set(BACK[opts.color][1]); from.a.copy(U.a.value); to.a.copy(U.a.value); from.b.copy(U.b.value); to.b.copy(U.b.value); }
  return api;
}
