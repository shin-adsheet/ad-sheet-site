// 採用：倉庫のピッキングを30秒だけ体験する。棚の箱を押すと、商品が飛び出して段ボールに入る
import bytes from '../models/recruit.glb';
import { THREE, Stage, clamp, lerp, smooth, easeOut, easeBack, rng, softShadow } from './core.js';
import { loadGlb, parts } from './glb.js';
import { skyEnv } from './env.js';
import { Kit, clay } from './toy.js';

const COL = 4, ROW = 3, SZ = -0.95, CZ = 0.78, CY = 0.455, CS = 0.86;      // 棚の奥行きの位置、コンベヤーの位置と高さ、段ボールの大きさ
const cellX = (i) => -0.81 + (i % COL) * 0.54, cellY = (i) => 1.44 - Math.floor(i / COL) * 0.5;       // 0〜3 が上の段
const GS = [1.75, 1.75, 1.85, 1.75, 1.95, 1.95, 1.85, 1.85, 1.8, 2.0, 1.8, 1.75];     // 商品ごとの見せる大きさ
const lblTex = (t) => { const c = document.createElement('canvas'); c.width = 160; c.height = 80; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 160, 80); g.fillStyle = '#14161c'; g.font = '900 58px "Barlow Condensed","Arial Narrow",Arial,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 80, 44); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; return x; };

export async function pickGame(canvas, opts = {}) {
  const Y = opts.bg || '#ffe014'; const st = new Stage(canvas, { fov: 18, drag: true, env: 1, exposure: 1.0, shadows: true, pixelRatio: 2, minEl: 0.16, maxEl: 0.5 }); const { scene } = st, R = st.renderer; R.toneMapping = THREE.NeutralToneMapping;
  scene.environment = skyEnv(R, { top: '#ffffff', mid: '#fff8d8', low: '#ffefa0', ground: '#d8b400', sun: [2, 5, 5], sunPower: 3 }); scene.environmentIntensity = 0.95; scene.fog = new THREE.Fog(Y, 13.5, 21);
  const sun = new THREE.DirectionalLight('#ffffff', 2.3); sun.position.set(-3.5, 8, 7); sun.target.position.set(0, 0.6, -0.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 4.6, bottom: -4, near: 1, far: 20 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; scene.add(sun, sun.target);
  const kit = new Kit(parts(await loadGlb(bytes))), add = (o) => { scene.add(o); return o; }, at = (o, x, y, z, ry = 0, s = 1) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return add(o); }, rd = rng(3);
  // 床は背景と同じ色。影だけを受ける
  const fl = add(new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.ShadowMaterial({ color: '#7a5a00', opacity: 0.34 }))); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true;
  { const w = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: true }), k = new THREE.MeshBasicMaterial({ color: '#14161c' }), ln = (x, z, a, b, m) => { const q = add(new THREE.Mesh(new THREE.PlaneGeometry(a, b), m)); q.rotation.x = -Math.PI / 2; q.position.set(x, 0.004, z); return q; }; ln(0, -1.95, 16, 0.07, w); ln(0, -3.55 + 0.9, 16, 0.07, w); for (let i = -9; i < 10; i++) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.17), k); q.geometry.applyMatrix4(new THREE.Matrix4().makeShear(0.9, 0, 0, 0, 0, 0)); q.rotation.x = -Math.PI / 2; q.position.set(i * 0.42, 0.004, 1.52); add(q); } }
  // うしろの棚とフォークリフト
  const racks = []; for (const [x, z, r] of [[0.75, -4.0, 0], [3.35, -4.0, 0], [5.95, -4.0, 0]]) racks.push(at(kit.get('rack', null, { cast: false }), x, 0, z, r));
  const fork = at(kit.get('forklift'), 3.6, 0, -2.9, 0, 0.92), fl1 = at(kit.get('pallet'), 0, 0.12, 0), fl2 = new THREE.Group(); [[-0.25, 0.2, 0], [0.25, -0.2, 0], [0.25, 0.2, 0.33], [-0.24, -0.22, 0]].forEach(([a, b, c]) => { const q = kit.get('box'); q.position.set(a, 0.12 + c, b); fl2.add(q); }); fl1.add(fl2); fork.add(fl1); fl1.position.set(-1.62, 0.14, 0); fl1.scale.setScalar(0.9);
  const drv = kit.person({ hair: 'M', hairColor: '#2c211b', helmet: '#ff7a2f', top: '#1c47d8', leg: '#16339c', shoe: '#14161c', scale: 0.92 }); drv.position.set(0.14, 0.50, 0); drv.rotation.y = -Math.PI / 2; drv.userData.arm.forEach((a) => { a.rotation.x = -1.0; }); drv.userData.leg.forEach((l) => { l.rotation.x = -1.35; }); fork.add(drv);
  const pal = at(kit.get('pallet', null, { recv: true }), -1.95, 0, -0.95, 0.18); [[-0.26, 0.24, 0], [0.24, 0.22, 0], [-0.02, -0.22, 0], [-0.24, 0.22, 0.33], [0.22, 0.2, 0.33], [0, 0.22, 0.66]].forEach(([a, b, c], i) => { const q = kit.get('box', null, { recv: true }); q.position.set(a, 0.12 + c, b); q.rotation.y = i * 0.06; pal.add(q); });
  // 棚と商品
  const shelf = at(kit.get('pickshelf', null, { recv: true }), 0, 0, SZ), cells = [], picks = [];
  for (let i = 0; i < COL * ROW; i++) {
    const g = add(new THREE.Group()); g.position.set(cellX(i), cellY(i), SZ); const bin = kit.get('bin', null, { recv: true }); g.add(bin); const goods = [0, 1].map((k) => { const q = kit.get('g' + i, null, { recv: true }); q.scale.setScalar(GS[i]); q.position.set(k ? -0.09 : 0.03, 0.035, k ? -0.09 : 0.035); q.rotation.y = k ? 0.5 : -0.12; q.visible = !k || [0, 2, 3, 8, 11].includes(i); g.add(q); return q; });
    const lb = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.1), new THREE.MeshStandardMaterial({ map: lblTex('ABC'[Math.floor(i / COL)] + '-' + (i % COL + 1)), roughness: 0.6 })); lb.position.set(0, 0.045, 0.218); lb.rotation.x = -0.12; g.add(lb);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(0.53, 0.47, 0.46), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 0.2; hit.userData.cell = i; g.add(hit); picks.push(hit); const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.012), new THREE.MeshBasicMaterial({ color: '#ff2a1a', transparent: true, opacity: 0, depthTest: false })); beam.position.set(0, 0.1, 0.24); beam.renderOrder = 5; g.add(beam);
    cells.push({ g, bin, goods, beam, sh: 0, pop: 1, sc: 0, hv: 0 });
  }
  // コンベヤー
  for (const x of [-4.76, -2.38, 0, 2.38, 4.76]) { const c = at(kit.get('conveyor', null, { recv: true }), x, 0, CZ); c.scale.set(1, CY / 0.805, 0.95); }
  const mkBox = () => { const g = add(new THREE.Group()), open = kit.get('carton', null, { recv: true }), shut = kit.get('box', null, { recv: true }), inn = new THREE.Group(); open.scale.setScalar(CS); shut.scale.set(1.62, 1.12, 1.52); shut.visible = false; g.add(open, shut, inn); return { g, open, shut, inn, x: 0, tx: 0, sq: 0 }; };
  let cur = mkBox(), out = []; cur.x = -4.6; const SLOT = [[-0.15, 0.02, 0.05], [0.16, 0.02, -0.02], [0.02, 0.03, 0.1], [0.0, 0.06, -0.1], [-0.18, 0.1, -0.08], [0.18, 0.12, 0.1]];
  // 働く人
  const man = add(kit.person({ hair: 'F', hairColor: '#3b2a20', cap: '#ffffff', top: '#1c47d8', leg: '#16339c', shoe: '#ffffff', scale: 1.16 })); man.position.set(1.66, 0, -0.42); man.rotation.y = -0.42; const mst = { nod: 0, arm: 0, jump: 0 };
  // 飛んでいる商品、紙吹雪
  const fly = []; const CF = 150, cf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.075, 0.05), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), CF), cs = Array.from({ length: CF }, () => ({ l: 0, p: new THREE.Vector3(), v: new THREE.Vector3(), r: rd() * 6, w: rd() * 8 - 4 })); cf.frustumCulled = false; cf.count = 0; add(cf); const cc = ['#1c47d8', '#ffffff', '#ff4b2b', '#14161c']; cs.forEach((c, i) => cf.setColorAt(i, new THREE.Color(cc[i % 4])));
  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(), v4 = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), S = { hov: -1, base: null, ft: 0 };
  st.updaters.push((dt, t) => {
    if (st.reduced) dt = Math.max(dt, 0.12);
    // フォークリフトの行き来
    S.ft += dt * 0.085; const u = (S.ft % 2), fx = u < 1 ? lerp(7.6, -7.6, smooth(0, 1, u)) : lerp(-7.6, 7.6, smooth(0, 1, u - 1)); fork.position.x = fx; fork.rotation.y = u < 1 ? 0 : Math.PI; fork.position.y = Math.abs(Math.sin(t * 9)) * 0.006;
    cells.forEach((c, i) => { c.sh = Math.max(0, c.sh - dt * 2.4); c.bin.position.x = Math.sin(c.sh * 32) * 0.035 * c.sh; c.goods.forEach((g, k) => { g.position.x = (k ? -0.09 : 0.03) + c.bin.position.x; }); if (c.pop < 1) c.pop = Math.min(1, c.pop + dt * 2.6); c.hv += ((S.hov === i ? 1 : 0) - c.hv) * Math.min(1, dt * 14); const s = GS[i] * (c.pop < 0.35 ? 0.0001 : easeBack((c.pop - 0.35) / 0.65)) * (1 + c.hv * 0.16); c.goods[0].scale.setScalar(Math.max(0.0001, s)); c.goods[0].position.y = 0.035 + c.hv * 0.05; c.sc = Math.max(0, c.sc - dt * 3.2); c.beam.material.opacity = c.sc > 0 ? 0.95 : 0; c.beam.position.y = 0.02 + 0.3 * Math.abs(Math.sin(c.sc * Math.PI)); });
    for (let i = fly.length - 1; i >= 0; i--) { const f = fly[i]; f.t += dt / 0.62; const q = clamp(f.t, 0, 1), e = q; f.to.set(f.box.x + f.sl[0], CY + 0.02 + f.sl[1], CZ + f.sl[2]); f.o.position.lerpVectors(f.from, f.to, e); f.o.position.y += Math.sin(Math.PI * q) * 0.62 + (1 - q) * 0.0; f.o.position.z += Math.sin(Math.PI * q) * 0.35; f.o.rotation.set(q * 5.2 * f.d, f.r0 + q * 3, q * 1.4 * f.d); f.o.scale.setScalar(lerp(GS[f.i] * 1.05, GS[f.i] * 0.84, q)); if (q >= 1) { fly.splice(i, 1); f.box.inn.add(f.o); f.o.position.set(f.sl[0], 0.02 + f.sl[1], f.sl[2]); f.o.rotation.set(0.12 * f.d, f.i * 0.7, 0.1); f.box.sq = 1; if (f.cb) f.cb(); } }
    for (const b of [cur, ...out]) { b.x += clamp(b.tx - b.x, -dt * 7.5, dt * 7.5) * (Math.abs(b.tx - b.x) < 1.2 ? 0.75 : 1); b.sq *= Math.exp(-dt * 7); const w = Math.sin(b.sq * 8) * b.sq * 0.09; b.g.position.set(b.x, CY + 0.004 + (b.hop ? Math.max(0, Math.sin(clamp(b.hop, 0, 1) * Math.PI)) * 0.16 : 0), CZ); if (b.hop) b.hop = Math.max(0, b.hop - dt * 2.6); b.g.scale.set(1 + w, 1 - w, 1 + w); } out = out.filter((b) => { if (b.x > 5.2) { scene.remove(b.g); return false; } return true; });
    // 人のしぐさ
    const ud = man.userData; mst.arm = Math.max(0, mst.arm - dt * 1.9); mst.nod = Math.max(0, mst.nod - dt * 1.6); mst.jump = Math.max(0, mst.jump - dt * 1.3); const j = mst.jump > 0 ? Math.abs(Math.sin(mst.jump * Math.PI * 2)) : 0; man.position.y = (mst.y || 0) + j * 0.16; ud.arm[0].rotation.x = -Math.sin(clamp(mst.arm, 0, 1) * Math.PI) * 1.7; ud.arm[0].rotation.z = -0.1 - j * 2.4; ud.arm[1].rotation.z = 0.1 + j * 2.4; ud.head.rotation.x = Math.sin(clamp(mst.nod, 0, 1) * Math.PI * 3) * 0.16; ud.head.rotation.z = mst.no > 0 ? Math.sin(mst.no * 18) * 0.12 : 0; if (mst.no > 0) mst.no -= dt * 1.4; ud.head.rotation.y = Math.sin(t * 0.8) * 0.22; ud.body.position.y = Math.sin(t * 2.2) * 0.006;
    // 紙吹雪
    let n = 0; cs.forEach((c, i) => { if (c.l <= 0) { m4.makeScale(0.0001, 0.0001, 0.0001); cf.setMatrixAt(i, m4); return; } n = i + 1; c.l -= dt; c.v.y -= dt * 2.6; c.v.multiplyScalar(1 - dt * 0.9); c.p.addScaledVector(c.v, dt); c.r += c.w * dt; m4.compose(c.p, q4.setFromEuler(e4.set(c.r, c.r * 0.7, c.r * 1.3)), v4.copy(one).multiplyScalar(clamp(c.l * 2, 0, 1))); cf.setMatrixAt(i, m4); }); cf.count = Math.max(n, 1); cf.instanceMatrix.needsUpdate = true;
    if (S.base) { st.view.az = clamp(st.view.az, S.base.az - 0.4, S.base.az + 0.4); if (st.idle > 1) { st.view.az += (S.base.az - st.view.az) * Math.min(1, dt * 2); st.view.el += (S.base.el - st.view.el) * Math.min(1, dt * 2); } }
  });
  const base0 = st._applyView.bind(st), tn = Math.tan(9 * Math.PI / 180);
  const conf = () => { const w = st.w, h = st.h, port = w / h < 0.95; const f = S.free, pm = Math.min(w / 2.52, h / 4.6); return port ? { az: 0.10, el: 0.30, ox: 0, oy: f ? 0.5 - (f[0] + f[1]) / 2 / h : opts.portY ?? -0.075, tx: 0, ty: 0.98, tz: 0, ppm: f ? Math.min(w / 2.52, (f[1] - f[0]) / 2.2) : pm } : { az: 0.16, el: 0.25, ox: opts.landX ?? 0.155, oy: opts.landY ?? 0.0, tx: 0, ty: 0.98, tz: 0, ppm: Math.min(w * 0.170, h * 0.315) }; };
  st.onResize = () => { const c = conf(), port = st.w / st.h < 0.95; mst.y = port ? 0.93 : 0; man.position.set(port ? (S.free && S.free[2]) || 0.74 : 1.52, 0, port ? -1.6 : -0.36); man.rotation.y = port ? -0.12 : -0.42; man.scale.setScalar(port ? 1.05 : 1.16); man.visible = !(port && S.free && S.free[2] === 0); pal.visible = false; fork.visible = !port; racks.forEach((r) => { r.visible = !port; }); S.base = c; Object.assign(st.view, { az: c.az, el: c.el, tx: c.tx, ty: c.ty, tz: c.tz, fov: 18, dist: st.h / (2 * c.ppm * tn) }); const d = st.view.dist; scene.fog.near = d + 1.2; scene.fog.far = d + 7.5; };
  st._applyView = () => { base0(); const c = S.base || conf(); st.camera.near = 2; st.camera.far = 120; st.camera.setViewOffset(st.w, st.h, -c.ox * st.w, c.oy * st.h, st.w, st.h); st.camera.updateProjectionMatrix(); }; st.onResize();
  const ray = new THREE.Raycaster(), nd = new THREE.Vector2(), hit = (x, y) => { nd.set(x, y); st.camera.updateMatrixWorld(); ray.setFromCamera(nd, st.camera); const h = ray.intersectObjects(picks, false)[0]; return h ? h.object.userData.cell : -1; };
  st.onTap = (x, y) => { const i = hit(x, y); if (i >= 0 && opts.onPick) opts.onPick(i); };
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const r = canvas.getBoundingClientRect(); S.hov = hit((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); canvas.style.cursor = S.hov >= 0 ? 'pointer' : 'default'; }); canvas.addEventListener('pointerleave', () => { S.hov = -1; });
  for (const m of st.scene.children) m.traverse && m.traverse((o) => { if (o.material && o.material.fog === undefined) o.material.fog = true; });
  let slot = 0;
  return {
    stage: st, cells, S, scene,
    take(i, cb) { const c = cells[i], g = c.goods[0]; c.sc = 1; c.pop = 0; mst.arm = 1; const o = kit.get('g' + i, null, { recv: true }); scene.add(o); const from = new THREE.Vector3(); g.getWorldPosition(from); from.z += 0.12; o.position.copy(from); fly.push({ o, i, t: 0, from, to: new THREE.Vector3(), sl: SLOT[slot % SLOT.length], r0: g.rotation.y, d: cellX(i) > 0 ? -1 : 1, box: cur, cb }); slot++; st.start(); },
    no(i) { cells[i].sh = 1; mst.no = 1; st.start(); },
    ship() { const b = cur; b.open.visible = false; b.inn.visible = false; b.shut.visible = true; b.hop = 1; b.sq = 1; mst.nod = 1; mst.jump = 0.5; setTimeout(() => { b.tx = 6; out.push(b); cur = mkBox(); cur.x = -4.6; slot = 0; }, 420); st.start(); },
    shipNow() { const b = cur; b.open.visible = false; b.inn.visible = false; b.shut.visible = true; b.tx = 6; out.push(b); cur = mkBox(); cur.x = -4.6; slot = 0; },
    party() { mst.jump = 1.5; const r = rng(Math.floor(st.time * 1000) + 1); cs.forEach((c) => { c.l = 1.8 + r() * 1.3; c.p.set((r() - 0.5) * 2.6, 0.9 + r() * 0.6, 0.6 + r() * 0.5); c.v.set((r() - 0.5) * 3.4, 2.4 + r() * 2.6, (r() - 0.3) * 1.6); }); st.start(); },
    // 文字のない所 [上, 下, 人の横の位置] を受け取って、棚の大きさと位置を合わせる
    setFree(f, dur = 0) { const oy = S.base.oy, d0 = st.view.dist, x0 = man.position.x; S.free = f; st.onResize(); if (dur && !st.reduced) { const o1 = S.base.oy, d1 = st.view.dist, x1 = man.position.x; S.base.oy = oy; st.view.dist = d0; man.position.x = x0; st.tw.to(S.base, 'oy', o1, dur); st.tw.to(st.view, 'dist', d1, dur); st.tw.to(man.position, 'x', x1, dur); } st.start(); },
    reset() { cur.inn.clear(); slot = 0; }, dispose() { st.dispose(); }
  };
}
