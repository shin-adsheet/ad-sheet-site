// クリニック：髪を1本ずつ描いた頭の模型。場所（生え際・頭頂部・全体）と、進みぐあいを見せる
import * as THREE from 'three';
import { Stage, softShadow, clamp } from './core.js';
import { loadGlb, parts } from './glb.js';
import { makeHair, scalpMaterial, hairTex, HAIR_UNIFORMS } from './hair.js';
import { studioEnv } from './env.js';
import headBytes from '../models/head.glb';

export async function clinicHead(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 24, az: 0.55, el: 0.08, dist: 1.18, target: [0, -0.095, 0], minEl: -0.1, maxEl: 1.25, env: 0.75, exposure: 1.08, auto: 0.07, pixelRatio: 2 });
  st.renderer.toneMapping = THREE.NeutralToneMapping;
  st.scene.environment = studioEnv(st.renderer, { top: '#a8bdb4', mid: '#6f877d', low: '#3f564d', ground: '#24382f', boxes: [{ p: [3, 7, 6], s: [7, 4], i: 4, c: '#fff1dc' }, { p: [-8, 3, -4], s: [3, 7], i: 3, c: '#dff0ea' }, { p: [9, 1, -2], s: [2, 6], i: 1.4, c: '#ffe3bd' }] });
  const k = new THREE.DirectionalLight('#fff0dc', 1.7); k.position.set(.5, .75, .6); st.scene.add(k);
  const r = new THREE.DirectionalLight('#cfe9df', 0.9); r.position.set(-.7, .35, -.6); st.scene.add(r);
  const root = await loadGlb(headBytes), P = parts(root), U = HAIR_UNIFORMS(); U.uHL.value = hairTex();
  P.head.material = scalpMaterial(U, { color: '#f1ece2' }); P.stand.material = new THREE.MeshStandardMaterial({ color: '#cfa268', metalness: 1, roughness: 0.28 });
  st.scene.add(root); root.updateMatrixWorld(true);
  const small = Math.min(window.innerWidth, 9999) < 700; const hair = makeHair(P.head, U, { count: opts.count || (small ? 11500 : 16000), width: small ? 0.00048 : 0.00042 }); st.scene.add(hair);
  const sh = softShadow(0.42, 0.42, 0.55, '4,18,12'); sh.position.y = -0.3775; st.scene.add(sh);
  const s = { zone: -1, amt: 0, a: 0, b: 0, c: 0, glow: 0 };
  const VIEW = () => { const q = st.w / st.h, p = q < 1.05 ? 1.22 : st.w < 700 ? 1.10 : 1; return { '-1': { az: 0.55, el: 0.08, dist: 1.18 * p, ty: -0.095, tx: 0, tz: 0 }, 0: { az: 0.42, el: 0.26, dist: 0.66 * p, ty: 0.022, tx: 0, tz: 0.01 }, 1: { az: 3.32, el: 0.80, dist: 0.64 * p, ty: 0.045, tx: 0, tz: -0.01 }, 2: { az: 0.75, el: 0.66, dist: 0.70 * p, ty: 0.035, tx: 0, tz: 0 } }; };
  st.updaters.push((dt, t) => { U.uS.value.set(s.a, s.b, s.c); U.uGlow.value = s.glow; U.uTime.value = t; });
  const apply = (dur = 1.0) => { const v = s.amt; st.tw.to(s, 'a', s.zone === 0 ? v : 0, dur); st.tw.to(s, 'b', s.zone === 1 ? v : 0, dur); st.tw.to(s, 'c', s.zone === 2 ? v : 0, dur); st.tw.to(s, 'glow', s.zone >= 0 ? 1 : 0, dur); st.start(); };
  const api = {
    stage: st, U, hair, state: s,
    zone(i, amt) { s.zone = i; if (amt !== undefined) s.amt = amt; st.o.auto = i < 0 ? 0.07 : 0; st.go(VIEW()[i], 1.4); apply(1.3); },
    amount(v) { s.amt = clamp(v, 0, 1); apply(0.25); }, dispose() { st.dispose(); }
  };
  st.onResize = () => { if (s.zone < 0 && !st.tw.list.length) Object.assign(st.view, VIEW()[-1]); }; st.onResize(); return api;
}
