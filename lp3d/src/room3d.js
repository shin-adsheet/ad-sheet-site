// 引っ越し：部屋の家具をタップすると、ことりが吊って運び、トラックに積む
import bytes from '../models/moving.glb';
import { THREE, Stage, clamp, lerp, smooth, easeOut, rng } from './core.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { loadGlb, parts } from './glb.js';
import { skyEnv } from './env.js';
import { Kit, clay, wave } from './toy.js';

const G = -0.17, FLOOR = 0.60, ZC = 5.0;      // 地面、荷台の床（地面から）、トラックの中心
const BEDS = [[1.95, 1.4, 1.25], [3.1, 1.6, 1.85], [4.3, 1.75, 2.0], [4.8, 2.0, 2.15], [6.2, 2.1, 2.3]];
const PLACE = { bed: [-2.6, -1.2, 0], shelf: [-1.5, -2.12, 0], cases: [-0.8, -2.02, 0], tv: [0.22, -2.0, 0], microwave: [1.22, -2.05, 0], cupboard: [1.98, -2.05, 0], fridge: [2.82, -1.92, 0], sofa: [-1.1, -0.45, Math.PI / 2], desk: [-2.88, 0.42, Math.PI / 2], washer: [2.85, -0.35, 0], table: [1.35, 1.2, 0], plant: [2.9, 1.95, 0], lamp: [-1.15, 0.85, 0], aircon: [2.4, -2.2, 0, 2.02], bike: [4.55, -0.6, 0.35, G] };
const SIZE = { fridge: [0.66, 1.75, 0.67], washer: [0.62, 0.9, 0.63], bed: [1.04, 0.87, 2.04], tv: [1.36, 1.16, 0.41], sofa: [1.82, 0.85, 0.85], cupboard: [0.92, 1.79, 0.48], desk: [1.2, 0.99, 0.6], shelf: [0.81, 1.78, 0.3], bike: [1.67, 1.01, 0.6], microwave: [0.52, 1.04, 0.41], aircon: [0.82, 0.28, 0.24], cases: [0.44, 0.74, 0.44], table: [1.6, 0.96, 1.49], plant: [0.51, 1.08, 0.48], lamp: [0.38, 1.53, 0.38] };

// 角ごとに丸みを変えられる、上の面が平らな板
function plate(x0, z0, x1, z1, r, h, mat, y) {
  const s = new THREE.Shape(), [a, b, c, d] = r;      // 左奥、右奥、右手前、左手前
  s.moveTo(x0 + a, z0); s.lineTo(x1 - b, z0); s.quadraticCurveTo(x1, z0, x1, z0 + b); s.lineTo(x1, z1 - c); s.quadraticCurveTo(x1, z1, x1 - c, z1); s.lineTo(x0 + d, z1); s.quadraticCurveTo(x0, z1, x0, z1 - d); s.lineTo(x0, z0 + a); s.quadraticCurveTo(x0, z0, x0 + a, z0);
  const g = h > 0.02 ? new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 10 }) : new THREE.ShapeGeometry(s, 10); g.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(g, mat); m.position.y = y - (h > 0.02 ? 0.05 : 0); m.receiveShadow = true; if (h <= 0.02) m.material.side = THREE.DoubleSide; return m;
}
const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8 }, o));
function logoTex() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 200; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const draw = () => { const g = c.getContext('2d'); g.fillStyle = '#1c93d6'; g.fillRect(0, 0, 1024, 200); g.fillStyle = '#ffcf1f'; g.fillRect(0, 176, 1024, 24); g.save(); g.translate(120, 88); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 6, 62, 56, 0, 0, 7); g.fill(); g.fillStyle = '#12304a'; g.beginPath(); g.arc(-20, -4, 8, 0, 7); g.arc(24, -4, 8, 0, 7); g.fill(); g.fillStyle = '#ffcf1f'; g.beginPath(); g.moveTo(-9, 6); g.lineTo(13, 6); g.lineTo(2, 24); g.fill(); g.restore(); g.fillStyle = '#fff'; g.font = '900 88px "M PLUS Rounded 1c", "Hiragino Maru Gothic ProN", sans-serif'; g.textBaseline = 'middle'; g.fillText('ことり引越センター', 212, 92, 790); t.needsUpdate = true; };
  draw(); if (document.fonts && document.fonts.load) document.fonts.load('900 88px "M PLUS Rounded 1c"', 'ことり引越センター').then(draw).catch(() => {}); return t;
}
function dashTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 7; g.setLineDash([15, 11]); g.lineCap = 'round'; g.beginPath(); if (g.roundRect) g.roundRect(8, 8, 112, 112, 16); else g.rect(8, 8, 112, 112); g.stroke(); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill(); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function movingRoom(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 20, drag: true, env: 1, exposure: 1.02, shadows: true, pixelRatio: 2, minEl: 0.42, maxEl: 0.8 }); const { scene } = st, R = st.renderer; R.toneMapping = THREE.NeutralToneMapping;
  scene.environment = skyEnv(R, { top: '#9fd4ff', mid: '#dff1ff', low: '#fff4e0', ground: '#b9c9a6', sun: [3, 5, 4], sunPower: 5 });
  const sun = new THREE.DirectionalLight('#fff1da', 2.7); sun.position.set(7.5, 13, 10); sun.target.position.set(1, 0, 1.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9.5, right: 9.5, top: 8.5, bottom: -8.5, near: 2, far: 34 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target);
  const kit = new Kit(parts(await loadGlb(bytes))), rd = rng(5), add = (o) => { scene.add(o); return o; };
  // ---- 島（庭・歩道・道路） ----
  const X0 = -4.0, X1 = 6.7, Z0 = -3.0, Z1 = 6.75, RD = 3.72;
  add(plate(X0, Z0, X1, Z1, [1.2, 1.2, 1.2, 1.2], 0.62, std('#c99a62'), G - 0.05)); add(plate(X0, Z0, X1, Z1, [1.2, 1.2, 1.2, 1.2], 0.0, std('#93d169'), G + 0.012));
  add(plate(X0, RD - 0.85, X1, RD, [0, 0, 0, 0], 0.0, std('#efe7d6'), G + 0.02)); add(plate(X0, RD, X1, Z1, [0, 0, 1.2, 1.2], 0.0, std('#66788b'), G + 0.02)); add(plate(X0, RD - 0.12, X1, RD, [0, 0, 0, 0], 0.03, std('#ffffff'), G + 0.055));
  for (let i = 0; i < 7; i++) add(plate(X0 + 0.7 + i * 1.5, Z1 - 0.62, X0 + 1.5 + i * 1.5, Z1 - 0.5, [0.03, 0.03, 0.03, 0.03], 0, std('#ffffff'), G + 0.03));
  for (let i = 1; i < 9; i++) { const l = plate(X0 + i * 1.19, RD - 0.85, X0 + i * 1.19 + 0.025, RD - 0.13, [0, 0, 0, 0], 0, std('#d8ceb9'), G + 0.024); add(l); }
  const room = add(kit.get('room', null, { recv: true })), rug = add(kit.get('rug', null, { recv: true, cast: false })); rug.position.set(0.5, 0, -0.55);
  for (const [n, x, z, r, s] of [['tree', 5.55, -1.9, 0.4, 1.15], ['tree', 4.55, -2.35, 2.0, 0.85], ['bush', 5.7, 0.55, 0.3, 1.0], ['bush', 5.95, 1.35, 1.4, 0.8], ['bush', -3.62, 2.6, 1.5, 0.55], ['streetlamp', 6.15, 3.2, -0.6, 1.0]]) { const o = add(kit.get(n)); o.position.set(x, G, z); o.rotation.y = r; o.scale.setScalar(s); }
  // 花
  { const L = []; for (let i = 0; i < 26; i++) { const x = 3.9 + rd() * 2.5, z = -2.4 + rd() * 4.9; if (x < 4.0 && z > 0) continue; L.push([x, z, rd()]); } const g = new THREE.SphereGeometry(0.05, 8, 6), im = new THREE.InstancedMesh(g, std('#ffffff', { roughness: 0.6 }), L.length), m = new THREE.Matrix4(), cs = ['#ffffff', '#ffd84a', '#ff9d8a']; L.forEach(([x, z, q], i) => { m.makeTranslation(x, G + 0.09, z); im.setMatrixAt(i, m); im.setColorAt(i, new THREE.Color(cs[Math.floor(q * 3)])); }); add(im); }
  // ---- トラック ----
  const T = add(new THREE.Group()); const white = std('#f8fbfd', { roughness: 0.5 }), inner = std('#e9eef1', { roughness: 0.7 }), wood = std('#d9b98c'), navy = std('#1b3350', { roughness: 0.6 }), sky = std('#5cb9ec', { roughness: 0.45 }), logo = std('#ffffff', { map: logoTex(), roughness: 0.5 }), glass = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.10, roughness: 0.1, depthWrite: false });
  const bx = {}; const part = (n, m, cast = true) => { const o = new THREE.Mesh(new THREE.BufferGeometry(), m); o.castShadow = cast; o.receiveShadow = true; T.add(o); bx[n] = o; return o; };
  part('chassis', navy); part('floor', wood); part('far', inner); part('front', white); part('r1', sky); part('r2', sky); part('r3', sky); part('r4', sky); part('p1', sky); part('p2', sky); part('side', white); part('gate', navy); part('sheet', glass, false);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), logo); sign.receiveShadow = true; T.add(sign);
  const cab = kit.get('cab', null, { recv: true }); T.add(cab); const wh = Array.from({ length: 6 }, () => { const w = kit.get('wheel'); T.add(w); return w; });
  const box = (o, w, h, d, r, x, y, z) => { o.geometry.dispose(); o.geometry = new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.2, h / 2.2, d / 2.2)); o.position.set(x, y, z); };
  const D = { L: BEDS[1][0], W: BEDS[1][1], H: BEDS[1][2] }, tD = { ...D }; let dirty = true;
  const layoutTruck = () => { const { L, W, H } = D, f = FLOOR, t = 0.06, s = lerp(0.76, 1.04, clamp((W - 1.4) / 0.7, 0, 1)), y1 = f + H + 0.06;
    box(bx.chassis, L + 0.5, 0.16, W * 0.62, 0.05, L / 2 + 0.15, f - 0.16, 0); box(bx.floor, L + 0.06, 0.08, W + 0.10, 0.03, L / 2, f - 0.04, 0); box(bx.far, L + 0.06, H + 0.06, t, 0.025, L / 2, f + H / 2 + 0.02, -W / 2 - 0.05); box(bx.front, t, H + 0.06, W + 0.12, 0.025, L + 0.05, f + H / 2 + 0.02, 0);
    box(bx.r1, L + 0.16, 0.09, 0.09, 0.04, L / 2, y1, -W / 2 - 0.05); box(bx.r2, L + 0.16, 0.09, 0.09, 0.04, L / 2, y1, W / 2 + 0.05); box(bx.r3, 0.09, 0.09, W + 0.18, 0.04, L + 0.05, y1, 0); box(bx.r4, 0.09, 0.09, W + 0.18, 0.04, -0.03, y1, 0); box(bx.p1, 0.09, H + 0.14, 0.09, 0.04, -0.03, f + H / 2, W / 2 + 0.05); box(bx.p2, 0.09, H + 0.14, 0.09, 0.04, L + 0.05, f + H / 2, W / 2 + 0.05);
    const sh = Math.min(0.42, H * 0.26); box(bx.side, L + 0.06, sh, 0.05, 0.02, L / 2, f + sh / 2 - 0.06, W / 2 + 0.05); const sw = Math.min(L * 0.92, sh * 5.12); sign.scale.set(sw, sw / 5.12, 1); sign.position.set(L / 2, f + sh / 2 - 0.06, W / 2 + 0.0765); box(bx.sheet, L, H - sh, 0.01, 0.004, L / 2, f + sh + (H - sh) / 2, W / 2 + 0.05); box(bx.gate, 0.82, 0.06, W * 0.92, 0.025, -0.50, f - 0.10, 0);
    cab.scale.setScalar(s); cab.position.set(L + 0.14, -0.02, 0); const wf = 0.94 * s, wr = 0.76 * s, wz = W / 2 - 0.06, cz = 0.92 * s; [[L + 0.14 + 0.86 * s, cz], [L + 0.14 + 0.86 * s, -cz], [L * 0.27, wz], [L * 0.27, -wz], [L * 0.27 + 0.80 * wr, wz], [L * 0.27 + 0.80 * wr, -wz]].forEach(([x, z], i) => { const ws = i < 2 ? wf : wr; wh[i].position.set(x, 0.36 * ws, z); wh[i].scale.setScalar(ws); wh[i].visible = i < 4 || L > 4.6; }); };
  // ---- 家具 ----
  const S = { rear: -2.35, dx: 0, sy: 0, vy: 0, hov: null, crew: 0, busy: 0 }; const items = {}; const ghostT = dashTex(); const rayList = [];
  for (const k of Object.keys(PLACE)) {
    const g = kit.get(k, null, { recv: true }), w = new THREE.Group(); w.add(g); add(w); const [x, z, ry, y] = PLACE[k]; w.position.set(x, y || 0, z); w.rotation.y = ry; w.userData.key = k; rayList.push(w);
    const sz = SIZE[k]; let gh = null; if (k !== 'aircon') { gh = new THREE.Mesh(new THREE.PlaneGeometry(sz[0] + 0.12, sz[2] + 0.12), new THREE.MeshBasicMaterial({ map: ghostT, transparent: true, opacity: 0, depthWrite: false })); gh.rotation.set(-Math.PI / 2, 0, ry); gh.position.set(x, (y || 0) + (y ? 0.03 : 0.026), z); add(gh); gh.userData.key = k; rayList.push(gh); }
    items[k] = { k, g: w, home: { p: new THREE.Vector3(x, y || 0, z), r: ry }, in: null, fly: null, sc: 1, sq: 0, gh, sz };
  }
  const tgt = (it) => (it.in ? { p: new THREE.Vector3(S.rear + S.dx + tD.L - it.in.x, G + FLOOR + it.in.y, ZC - tD.W / 2 + it.in.z), r: it.in.rot ? Math.PI / 2 : 0 } : it.home);
  // ---- ことり ----
  const birds = []; const mkBird = (cap) => { const g = new THREE.Group(), b = kit.get('bird'); g.add(b); if (cap) g.add(kit.get('bird_cap')); const w = [-1, 1].map((s) => { const q = kit.get('bird_wing'); q.position.set(s * 0.285, 0.03, 0.0); q.scale.setScalar(1.15); g.add(q); return q; }); add(g); const o = { g, w, p: new THREE.Vector3(), v: new THREE.Vector3(), fly: 0, job: null, sc: 1, ph: rd() * 9, look: 0.6, cap: !!cap, hop: 0 }; birds.push(o); return o; };
  const lead = mkBird(true); for (let i = 0; i < 6; i++) mkBird(false);
  const perch = (b, i) => { if (b.cap) { const s = cab.scale.x; return [S.rear + S.dx + D.L + 0.14 + 0.72 * s, G + 2.14 * s + 0.30, ZC + 0.25, 0.75]; } const j = i - 1; if (j < 3) return [S.rear + S.dx + D.L * (0.2 + 0.28 * j), G + FLOOR + D.H + 0.36, ZC - D.W / 2 - 0.05, 0.4 + j * 0.25]; if (j === 3) return [-2.3, 2.86, -2.36, 0.5]; if (j === 4) return [0.95, 2.86, -2.36, 0.7]; return [6.0, 2.78, 3.4, 0.2]; };
  birds.forEach((b, i) => { const q = perch(b, i); b.p.set(q[0], q[1], q[2]); });
  const rope = new THREE.BufferGeometry(), rp = new Float32Array(3 * 4 * 24); rope.setAttribute('position', new THREE.BufferAttribute(rp, 3)); const ropes = new THREE.LineSegments(rope, new THREE.LineBasicMaterial({ color: '#12304a' })); ropes.frustumCulled = false; add(ropes);
  // ---- 段ボール ----
  const NB = 60, bs = kit.P.box; const bim = new THREE.InstancedMesh(bs.geometry, clay('#ffffff'), NB); bim.castShadow = bim.receiveShadow = true; bim.frustumCulled = false; add(bim); const bst = Array.from({ length: NB }, () => ({ on: false, k: 0, x: 0, y: 0, z: 0, r: 0, tx: 0, ty: 0, tz: 0, d: 0 })); const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(), v4 = new THREE.Vector3(), s4 = new THREE.Vector3(); bs.updateMatrix();
  // ---- 人 ----
  const CREW = [[-3.35, 6.1, 0.9], [5.95, 5.9, -0.1], [6.05, 4.35, 0.0], [-3.45, 4.6, 1.2]]; const crew = CREW.map(([x, z, r], i) => { const p = kit.person({ hair: i % 2 ? 'F' : 'M', hairColor: i % 2 ? '#4a3326' : '#2c211b', cap: '#5cb9ec', top: '#5cb9ec', leg: '#1b3350', shoe: '#ffffff', scale: 1.06 }); p.position.set(x, G, z); p.rotation.y = r; p.scale.setScalar(0.001); add(p); return { p, k: 0, jump: 0, r }; });

  const v = new THREE.Vector3(), u = new THREE.Vector3(); let boxN = 0;
  function start(it) { // いまの場所から目的地へ飛ばす
    const to = tgt(it), from = { p: it.g.position.clone(), r: it.g.rotation.y }; const near = it.fly == null && it.was === it.in && from.p.distanceTo(to.p) < 0.02; if (near) return;
    const swap = !!it.was === !!it.in; const free = birds.filter((b) => !b.job && !b.cap).sort((a, b) => a.p.distanceTo(from.p) - b.p.distanceTo(from.p)); const n = swap ? 0 : Math.min(free.length, it.sz[0] * it.sz[2] > 0.5 ? 2 : 1); if (it.fly) it.fly.birds.forEach((b) => { b.job = null; });
    it.fly = { t: 0, wait: n ? 0.42 : 0, dur: swap ? 0.55 : 1.25, from, to, swap, birds: free.slice(0, n) }; it.fly.birds.forEach((b, i) => { b.job = { it, i, n }; }); it.was = it.in;
  }
  function land(it) { const f = it.fly; it.fly = null; it.g.position.copy(f.to.p); it.g.rotation.set(0, f.to.r, 0); f.birds.forEach((b) => { b.job = null; }); if (!f.swap) { it.sq = 1; if (it.in) { S.vy -= 0.5 + Math.min(0.8, it.sz[0] * it.sz[1] * it.sz[2]); crew.forEach((c, i) => { c.jump = 1 + i * 0.12; }); lead.hop = 1; } } }
  st.updaters.push((dt, t) => {
    if (st.reduced) dt = Math.max(dt, 0.2);
    // 荷台の大きさ
    let mv = false; for (const k of ['L', 'W', 'H']) { const d = tD[k] - D[k]; if (Math.abs(d) > 0.002) { D[k] += d * Math.min(1, dt * 6.5); mv = true; } else if (D[k] !== tD[k]) { D[k] = tD[k]; mv = true; } } if (mv || dirty) { layoutTruck(); dirty = false; } if (S.rearTo) S.rear += (S.rearTo() - S.rear) * Math.min(1, dt * 6);
    S.vy += (-S.sy * 190 - S.vy * 11) * dt; S.sy = clamp(S.sy + S.vy * dt, -0.12, 0.08); T.position.set(S.rear + S.dx, G + S.sy * 0.5, ZC); T.rotation.z = S.sy * 0.05; wh.forEach((w) => { w.position.y = 0.36 * w.scale.x - S.sy * 0.5; w.rotation.z = -(S.dx + S.rear) / 0.36; });
    // 家具
    let rn = 0; const seg = (a, b) => { if (rn >= 48) return; rp.set([a.x, a.y, a.z, b.x, b.y, b.z], rn * 3); rn += 2; };
    for (const it of Object.values(items)) {
      const g = it.g, f = it.fly; if (f) {
        f.t += dt; const q = clamp((f.t - f.wait) / f.dur, 0, 1); f.to = tgt(it);
        if (f.swap) { const e = smooth(0, 1, q); g.position.lerpVectors(f.from.p, f.to.p, e); g.position.y += Math.sin(Math.PI * q) * 0.18; g.rotation.y = f.from.r + (f.to.r - f.from.r) * e; }
        else { const e = smooth(0.12, 0.9, q), up = Math.max(G + FLOOR + tD.H + 0.32, f.from.p.y + 0.5, f.to.p.y + 0.5); g.position.lerpVectors(f.from.p, f.to.p, e); const y0 = f.from.p.y, y1 = f.to.p.y; g.position.y = q < 0.5 ? lerp(y0, up, smooth(0, 0.42, q)) : lerp(up, y1, smooth(0.60, 1, q)); g.rotation.y = f.from.r + (f.to.r - f.from.r) * e; const sw = Math.sin(Math.PI * q); g.rotation.z = Math.sin(t * 7) * 0.05 * sw - 0.10 * Math.sin(Math.PI * 2 * q) * sw; g.rotation.x = 0.10 * Math.sin(Math.PI * 2 * q) * sw; }
        if (q >= 1) land(it);
      } else { const h = tgt(it); if (it.in) { g.position.copy(h.p); g.position.y += S.sy * 0.5; } }
      it.sq *= Math.exp(-dt * 5); const an = f && f.t < f.wait ? Math.sin(f.t / f.wait * Math.PI) * 0.08 : 0, hv = S.hov === it.k && !f ? 0.055 : 0; it.sc += (1 + hv - it.sc) * Math.min(1, dt * 14); const qq = Math.sin(it.sq * 9) * it.sq * 0.10 + an; g.scale.set(it.sc * (1 + qq * 0.6), it.sc * (1 - qq), it.sc * (1 + qq * 0.6));
      if (it.gh) { const on = it.in ? 0.95 : 0; it.gh.material.opacity += (on - it.gh.material.opacity) * Math.min(1, dt * 6); it.gh.visible = it.gh.material.opacity > 0.02; }
    }
    // ことり
    birds.forEach((b, i) => {
      const j = b.job; let k = 4.5, tx, ty, tz, look; if (j) { const it = j.it, top = it.g.position.y + it.sz[1], off = j.n > 1 ? (j.i ? 1 : -1) * Math.max(0.36, it.sz[0] * 0.32) : 0, a = it.g.rotation.y; tx = it.g.position.x + Math.cos(a) * off; ty = top + 0.92; tz = it.g.position.z - Math.sin(a) * off; k = it.fly && it.fly.t > it.fly.wait ? 26 : 11; look = null; }
      else { const q = perch(b, i); [tx, ty, tz, look] = q; ty += (i > 0 && i < 4) || b.cap ? S.sy * 0.5 : 0; }
      v.set(tx, ty, tz).sub(b.p); const dist = v.length(); u.copy(b.p); b.p.addScaledVector(v, Math.min(1, 1 - Math.exp(-dt * k))); if (!j && dist > 0.5) b.p.y += dt * 1.6; b.v.copy(b.p).sub(u).divideScalar(Math.max(dt, 1e-3)); const flying = j || dist > 0.10; b.fly += ((flying ? 1 : 0) - b.fly) * Math.min(1, dt * 10); b.hop = Math.max(0, b.hop - dt * 1.8);
      const idle = Math.max(0, Math.sin(t * 0.9 + b.ph * 3)) ** 24, hy = (1 - b.fly) * (Math.abs(Math.sin(t * 5 + b.ph)) * 0.07 * idle + Math.abs(Math.sin(b.hop * Math.PI * 2)) * 0.22); b.g.position.copy(b.p); b.g.position.y += hy + b.fly * Math.sin(t * 9 + b.ph) * 0.03;
      const hd = Math.hypot(b.v.x, b.v.z); const want = flying && hd > 0.6 ? Math.atan2(b.v.x, b.v.z) : (look ?? 0.6) + Math.sin(t * 0.6 + b.ph) * 0.35; let da = want - b.look; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; b.look += da * Math.min(1, dt * 8); b.g.rotation.set(b.fly * clamp(hd * 0.05, 0, 0.35), b.look, 0); const s0 = b.cap ? 0.92 : 0.72; b.g.scale.setScalar(s0);
      const fl = Math.sin(t * 34 + b.ph); b.w[0].rotation.z = -lerp(0.10 + hy * 3, 1.5 + fl * 0.85, b.fly); b.w[1].rotation.z = lerp(0.10 + hy * 3, 1.5 + fl * 0.85, b.fly);
      if (j && j.it.fly && j.it.fly.t > j.it.fly.wait * 0.8) { const it = j.it, a = it.g.rotation.y, hw = it.sz[0] * 0.42; for (const s of j.n > 1 ? [j.i ? 0.25 : -0.25, j.i ? 1 : -1] : [-1, 1]) { v.set(it.g.position.x + Math.cos(a) * hw * s, it.g.position.y + it.sz[1] * 0.98, it.g.position.z - Math.sin(a) * hw * s); u.set(b.g.position.x, b.g.position.y - 0.24, b.g.position.z); seg(u, v); } }
    });
    rope.setDrawRange(0, rn); rope.attributes.position.needsUpdate = true;
    // 段ボール
    let vis = 0; for (let i = 0; i < NB; i++) { const b = bst[i]; b.k = clamp(b.k + (b.on ? dt * 1.9 : -dt * 4) - (b.on && b.d > 0 ? dt * 1.9 : 0), 0, 1); if (b.d > 0) b.d -= dt; const c = Math.min(1, dt * 8); b.x += (b.tx - b.x) * c; b.y += (b.ty - b.y) * c; b.z += (b.tz - b.z) * c; const e = b.k, drop = b.on ? (1 - easeOut(e)) * 3.2 : 0, s = b.on ? Math.min(1, e * 4) : e; if (s > 0.001) vis = i + 1; m4.compose(v4.set(S.rear + S.dx + D.L - b.x, G + FLOOR + b.y + drop + S.sy * 0.5, ZC - D.W / 2 + b.z), q4.setFromEuler(e4.set(0, b.r, 0)), s4.setScalar(Math.max(0.0001, s))); m4.multiply(bs.matrix); bim.setMatrixAt(i, m4); } bim.count = Math.max(1, vis); bim.instanceMatrix.needsUpdate = true;
    // 人
    crew.forEach((c, i) => { c.k += ((i < S.crew ? 1 : 0) - c.k) * Math.min(1, dt * 7); c.p.visible = c.k > 0.02; c.p.scale.setScalar(1.06 * Math.max(0.001, c.k)); c.jump = Math.max(0, c.jump - dt * 1.7); const jj = clamp(c.jump, 0, 1), h = Math.abs(Math.sin(jj * Math.PI)) * 0.16; c.p.position.y = G + h; const ud = c.p.userData; if (jj > 0) { ud.arm[0].rotation.z = -0.1 - 2.6 * Math.sin(jj * Math.PI); ud.arm[1].rotation.z = 0.1 + 2.6 * Math.sin(jj * Math.PI); } else if (i === 1) wave(c.p, t * 0.8, 1); else { ud.arm[0].rotation.z = -0.1; ud.arm[1].rotation.z = 0.1; } ud.head.rotation.y = Math.sin(t * 0.7 + i * 2) * 0.35; c.p.rotation.y = c.r; });
    // 向き：指を離すと、ゆっくり戻る
    const base = S.base; if (base) { st.view.az = clamp(st.view.az, base.az - 0.55, base.az + 0.5); if (st.idle > 1.2) { st.view.az += (base.az - st.view.az) * Math.min(1, dt * 1.6); st.view.el += (base.el - st.view.el) * Math.min(1, dt * 1.6); } const dd = S.fit(); st.view.dist += (dd - st.view.dist) * Math.min(1, dt * 3); }
  });
  // ---- 画面に合わせる ----
  const base0 = st._applyView.bind(st), tn = Math.tan(10 * Math.PI / 180);
  const conf = () => { const w = st.w, h = st.h, port = w / h < 0.95; const f = S.free, pm = w / (tD.L > 5.5 ? 10.5 : tD.L > 4 ? 9.6 : 8.9); const k = f ? Math.min(pm, (f[1] - f[0]) / (tD.L > 5.5 ? 9.2 : tD.L > 4 ? 8.4 : 7.9)) : pm; return port ? { az: 0.50, el: 0.63, ox: 0.0, oy: f ? 0.5 - ((f[0] + f[1]) / 2 + 0.55 * k) / h : opts.portY ?? -0.035, tx: 0.55, ty: 0.35, tz: 1.75, ppm: f ? k : pm } : { az: 0.60, el: 0.56, ox: opts.landX ?? 0.175, oy: opts.landY ?? -0.035, tx: 0.7, ty: 0.35, tz: 1.75, ppm: Math.min(w * 0.0585, h * 0.099) * (tD.L > 5.5 ? 0.93 : 1) }; };
  S.rearTo = () => (st.w / st.h < 0.95 ? (tD.L < 2.5 ? -0.35 : tD.L < 4 ? -1.15 : tD.L < 5.5 ? -2.0 : -2.35) : (tD.L < 2.5 ? -1.6 : -2.35));
  S.fit = () => { const c = S.base; return st.h / (2 * (conf().ppm) * tn) * (c ? 1 : 1); };
  st.onResize = () => { const c = conf(); S.base = c; Object.assign(st.view, { az: c.az, el: c.el, tx: c.tx, ty: c.ty, tz: c.tz, fov: 20 }); st.view.dist = S.fit(); };
  st._applyView = () => { base0(); if (S.cam) { S.cam(st.camera); return; } const c = S.base || conf(); st.camera.near = 5; st.camera.far = 200; st.camera.setViewOffset(st.w, st.h, -c.ox * st.w, c.oy * st.h, st.w, st.h); st.camera.updateProjectionMatrix(); };
  st.onResize(); st.camera.near = 5;
  // ---- さわる ----
  const ray = new THREE.Raycaster(), nd = new THREE.Vector2();
  const hit = (x, y, tol) => { nd.set(x, y); st.camera.updateMatrixWorld(); ray.setFromCamera(nd, st.camera); const h = ray.intersectObjects(rayList.filter((o) => o.visible), true); for (const a of h) { let o = a.object; while (o && !o.userData.key) o = o.parent; if (o) return o.userData.key; } if (!tol) return null; let best = null, bd = tol; const px = (x + 1) / 2 * st.w, py = (1 - y) / 2 * st.h; for (const it of Object.values(items)) { v.copy(it.g.position); v.y += it.sz[1] / 2; const q = st.project(v), d = Math.hypot(q.x - px, q.y - py); if (d < bd) { bd = d; best = it.k; } } return best; };
  st.onTap = (x, y) => { const k = hit(x, y, 26); if (k && opts.onPick) opts.onPick(k); };
  const setHov = (k) => { if (k === S.hov) return; S.hov = k; canvas.style.cursor = k ? 'pointer' : 'grab'; if (opts.onHover) { if (!k) opts.onHover(null); else { const it = items[k]; v.copy(it.g.position); v.y += it.sz[1] + 0.12; const q = st.project(v); opts.onHover(k, q.x, q.y); } } };
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const r = canvas.getBoundingClientRect(); setHov(hit((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2, 0)); }); canvas.addEventListener('pointerleave', () => setHov(null));
  layoutTruck();
  const api = {
    stage: st, items, S, T, scene, birds, crew, layoutTruck,
    update(o, instant) { // o = { truck, crew, places: {key:{x,y,z,rot}}, boxes: [{x,y,z,rot}] }
      const [L, W, H] = BEDS[o.truck]; Object.assign(tD, { L, W, H }); S.crew = o.crew; if (instant) { Object.assign(D, tD); S.rear = S.rearTo(); dirty = true; }
      for (const it of Object.values(items)) { const p = o.places[it.k] || null, a = it.in; it.was = a; const same = (!a && !p) || (a && p && a.x === p.x && a.y === p.y && a.z === p.z && a.rot === p.rot && !instant && a._L === L && a._W === W); it.in = p ? { ...p, _L: L, _W: W } : null; if (instant) { const q = tgt(it); it.fly = null; it.g.position.copy(q.p); it.g.rotation.set(0, q.r, 0); it.was = it.in; } else if (!same) start(it); }
      const n = Math.min(NB, o.boxes.length); let d = 0; for (let i = 0; i < NB; i++) { const b = bst[i], p = o.boxes[i]; if (i < n && p) { b.tx = p.x; b.ty = p.y; b.tz = p.z; b.r = p.rot ? Math.PI / 2 : 0; if (!b.on || instant) { b.x = p.x; b.y = p.y; b.z = p.z; if (!b.on) { b.k = instant ? 1 : 0; b.d = instant ? 0 : (d += 0.045); } } b.on = true; } else b.on = false; } boxN = n; st.start();
    },
    tip() { const q = lead.g.position; v.set(q.x, q.y + 0.42, q.z); return st.project(v); },
    at(k) { const it = items[k]; v.copy(it.g.position); v.y += it.sz[1] + 0.1; return st.project(v); },
    setFree(f) { S.free = f; st.onResize(); st.start(); },
    cheer() { lead.hop = 1; crew.forEach((c, i) => { c.jump = 1 + i * 0.12; }); },
    dispose() { st.dispose(); }
  };
  return api;
}
