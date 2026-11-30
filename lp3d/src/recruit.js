// 採用：倉庫の立体模型。仕事の場所へカメラが移動する。夜勤に切り替えると夜の倉庫になる
import { THREE, Stage, addLights, softShadow, clamp, lerp, easeOut, rng } from './core.js';

function M(c, o = {}) { return new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6, metalness: 0.05 }, o)); }
function box(w, h, d, m, x, y, z, parent) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); parent.add(o); return o; }

function worker(vest = '#ffd23f', pose = 0) {
  const g = new THREE.Group();
  const navy = M('#2b3a55'), skin = M('#f1c9a5'), v = M(vest, { emissive: vest, emissiveIntensity: 0.08 });
  const legs = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.35, 4, 10), navy); legs.position.y = 0.3; g.add(legs);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.32, 4, 12), navy); body.position.y = 0.72; g.add(body);
  const vv = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.19, 0.32, 14, 1, true), v); vv.position.y = 0.74; g.add(vv);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 18, 14), skin); head.position.y = 1.1; g.add(head);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#ffffff')); cap.position.y = 1.13; g.add(cap);
  g.userData.body = body; g.userData.head = head;
  return g;
}

export function recruit(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 26, az: 0.72, el: 0.72, dist: 26, target: [0, 0.4, 0.2], minEl: 0.25, maxEl: 1.35, auto: 0.06, env: 0.9, exposure: 1.05 });
  const sc = st.scene;
  const L = addLights(sc, { hemi: 0.6, key: 1.4, keyPos: [6, 12, 8], rim: 0.5 });
  const R = rng(11);
  const sh = softShadow(19, 14, 0.35);
  sh.position.y = -0.31;
  sc.add(sh);

  const world = new THREE.Group();
  sc.add(world);
  // 床と壁
  const floorM = M('#e9ecef', { roughness: 0.8 });
  box(12.4, 0.3, 8.4, M('#cfd5db'), 0, -0.15, 0, world);
  box(12, 0.02, 8, floorM, 0, 0.01, 0, world);
  const lineM = M('#ffd23f', { emissive: '#ffd23f', emissiveIntensity: 0.1 });
  box(12, 0.025, 0.08, lineM, 0, 0.02, 0, world);
  box(0.08, 0.025, 8, lineM, 0, 0.02, 0, world);
  const wallM = M('#f6f7f8', { roughness: 0.7 });
  box(12.4, 2.6, 0.2, wallM, 0, 1.3, -4.1, world);
  box(0.2, 2.6, 8.4, wallM, -6.1, 1.3, 0, world);
  const winM = M('#9fd2f5', { emissive: '#000000', roughness: 0.2, metalness: 0.2 });
  for (let i = 0; i < 5; i++) box(1.5, 0.6, 0.05, winM, -4.6 + i * 2.3, 2.0, -3.98, world);
  for (let i = 0; i < 3; i++) box(0.05, 0.6, 1.5, winM, -5.98, 2.0, -2.4 + i * 2.4, world);
  // シャッター（荷物の出入口）
  box(2.4, 1.9, 0.06, M('#b8c2cc'), 3.6, 0.95, -3.97, world);
  for (let i = 0; i < 9; i++) box(2.4, 0.02, 0.07, M('#a3aeb9'), 3.6, 0.2 + i * 0.2, -3.95, world);

  // 1. ピッキング：棚
  const zoneG = [new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group()];
  zoneG.forEach((g) => world.add(g));
  const frameM = M('#2f6fd0', { roughness: 0.5, metalness: 0.3 }), beamM = M('#ff7b39'), cardM = M('#c99a66', { roughness: 0.85 }), cardM2 = M('#b8885a', { roughness: 0.85 });
  for (let r = 0; r < 3; r++) {
    const z = -3.4 + r * 1.15;
    for (const x of [-5.4, -3.9, -2.4, -0.9]) box(0.06, 2.1, 0.06, frameM, x, 1.05, z, zoneG[0]), box(0.06, 2.1, 0.06, frameM, x, 1.05, z + 0.55, zoneG[0]);
    for (const y of [0.1, 0.75, 1.4, 2.05]) { box(4.6, 0.06, 0.05, beamM, -3.15, y, z, zoneG[0]); box(4.6, 0.06, 0.05, beamM, -3.15, y, z + 0.55, zoneG[0]); }
    for (let lv = 0; lv < 3; lv++) for (let c = 0; c < 9; c++) { if (R() < 0.18) continue; const w = 0.32 + R() * 0.12, h = 0.25 + R() * 0.25; box(w, h, 0.42, R() < 0.5 ? cardM : cardM2, -5.2 + c * 0.5, 0.13 + lv * 0.65 + h / 2, z + 0.27, zoneG[0]); }
  }
  const picker = worker(); picker.position.set(-3, 0, -1.75); zoneG[0].add(picker);
  const cart = new THREE.Group(); box(0.6, 0.06, 0.4, M('#5b6672'), 0, 0.35, 0, cart); box(0.04, 0.6, 0.4, M('#5b6672'), -0.3, 0.6, 0, cart); box(0.3, 0.25, 0.3, cardM, 0.05, 0.5, 0, cart); zoneG[0].add(cart);

  // 2. 検品・梱包：作業台
  const tableM = M('#dfe4ea'), legM = M('#7d8894');
  for (const [x, z] of [[-4.4, 1.3], [-2.0, 1.3], [-4.4, 3.0], [-2.0, 3.0]]) {
    box(1.6, 0.06, 0.8, tableM, x, 0.85, z, zoneG[1]);
    for (const [dx, dz] of [[-0.75, -0.35], [0.75, -0.35], [-0.75, 0.35], [0.75, 0.35]]) box(0.05, 0.85, 0.05, legM, x + dx, 0.425, z + dz, zoneG[1]);
    box(0.4, 0.3, 0.3, cardM, x - 0.4, 1.03, z, zoneG[1]);
    box(0.3, 0.2, 0.25, M('#ffffff'), x + 0.3, 0.98, z - 0.1, zoneG[1]);
    const w = worker(); w.position.set(x, 0, z + 0.65); w.rotation.y = Math.PI; zoneG[1].add(w);
  }
  // 3. 組み立て：ライン
  const beltM = M('#2d343c', { roughness: 0.9 });
  box(4.8, 0.12, 0.7, beltM, 3.0, 0.85, -1.9, zoneG[2]);
  box(4.8, 0.08, 0.06, M('#9aa4ae', { metalness: 0.6 }), 3.0, 0.92, -2.27, zoneG[2]);
  box(4.8, 0.08, 0.06, M('#9aa4ae', { metalness: 0.6 }), 3.0, 0.92, -1.53, zoneG[2]);
  for (let i = 0; i < 6; i++) box(0.08, 0.8, 0.6, legM, 0.8 + i * 0.88, 0.4, -1.9, zoneG[2]);
  const parts = [];
  for (let i = 0; i < 8; i++) { const p = new THREE.Group(); box(0.32, 0.18, 0.32, M('#cfd6dd', { metalness: 0.5, roughness: 0.3 }), 0, 0.09, 0, p); box(0.12, 0.12, 0.12, M('#2f6fd0'), 0.05, 0.24, 0, p); p.position.set(0.8 + i * 0.6, 0.92, -1.9); zoneG[2].add(p); parts.push(p); }
  const asm = [];
  for (const x of [1.6, 3.0, 4.4]) { const w = worker('#ffd23f'); w.position.set(x, 0, -1.15); w.rotation.y = Math.PI; zoneG[2].add(w); asm.push(w); }
  // 4. フォークリフト・パレット
  const palM = M('#c79a5f');
  for (const [x, z, n] of [[1.4, 1.2, 3], [1.4, 2.6, 2], [2.6, 3.2, 3], [5.0, 3.1, 2]]) {
    box(1.0, 0.12, 1.0, palM, x, 0.06, z, zoneG[3]);
    for (let k = 0; k < n; k++) box(0.9, 0.42, 0.9, k % 2 ? cardM2 : cardM, x, 0.33 + k * 0.43, z, zoneG[3]);
  }
  const fork = new THREE.Group();
  box(1.0, 0.5, 0.7, M('#ff7b39', { roughness: 0.4 }), 0, 0.45, 0, fork);
  box(0.5, 0.5, 0.66, M('#2d343c'), -0.15, 0.95, 0, fork);
  box(0.06, 1.6, 0.6, M('#3b444e', { metalness: 0.5 }), 0.55, 0.85, 0, fork);
  for (const z of [-0.18, 0.18]) box(0.7, 0.04, 0.1, M('#3b444e', { metalness: 0.5 }), 0.9, 0.12, z, fork);
  const fpal = new THREE.Group(); box(0.8, 0.1, 0.8, palM, 0, 0.05, 0, fpal); box(0.7, 0.4, 0.7, cardM, 0, 0.3, 0, fpal); fpal.position.set(1.0, 0.15, 0); fork.add(fpal);
  for (const [x, z] of [[-0.35, 0.36], [0.35, 0.36], [-0.35, -0.36], [0.35, -0.36]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 16), M('#1d232b')); w.rotation.x = Math.PI / 2; w.position.set(x, 0.17, z); fork.add(w); }
  const driver = worker('#ffd23f'); driver.scale.setScalar(0.8); driver.position.set(-0.15, 0.55, 0); fork.add(driver);
  zoneG[3].add(fork);

  // 天井の明かり（夜に光る）
  const lampM = M('#ffffff', { emissive: '#fff4d6', emissiveIntensity: 0.0 });
  const pls = [];
  for (const [x, z] of [[-3, -1.8], [-3, 2], [3, -1.8], [3, 2]]) {
    box(1.6, 0.05, 0.25, lampM, x, 3.2, z, world);
    const pl = new THREE.PointLight('#ffe9c2', 0, 9, 1.6); pl.position.set(x, 3.0, z); world.add(pl); pls.push(pl);
  }

  // 場所の印（床の光と、ピン）
  const ZC = [[-3, -1.8], [-3, 2.1], [3, -1.8], [3, 2.1]];
  const glowM = new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.6), glowM); glow.rotation.x = -Math.PI / 2; glow.position.y = 0.035; world.add(glow);
  const pin = new THREE.Group();
  const pinM = M('#ff7b39', { emissive: '#ff7b39', emissiveIntensity: 0.5 });
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 20), pinM); cone.rotation.x = Math.PI; pin.add(cone);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), pinM); ball.position.y = 0.3; pin.add(ball);
  pin.visible = false; world.add(pin);

  const VIEWS = [
    { az: 0.9, el: 0.58, dist: 13, tx: -3, ty: 0.6, tz: -1.6 },
    { az: 0.35, el: 0.62, dist: 12, tx: -3, ty: 0.5, tz: 2.1 },
    { az: 0.5, el: 0.52, dist: 12, tx: 3, ty: 0.6, tz: -1.8 },
    { az: 1.15, el: 0.6, dist: 14, tx: 3, ty: 0.5, tz: 2.1 }
  ];
  const HOME = { az: 0.72, el: 0.72, dist: 26, tx: 0, ty: 0.4, tz: 0.2 };
  const P = { zone: -1, g: 0, night: 0 };
  function setZone(i) {
    P.zone = i;
    P.g = 0; st.tw.to(P, 'g', i >= 0 ? 1 : 0, 0.7);
    if (i >= 0) { glow.position.x = ZC[i][0]; glow.position.z = ZC[i][1]; pin.visible = true; st.go(VIEWS[i], 1.3); } else { pin.visible = false; st.go(HOME, 1.3); }
    st.idle = -8; st.start();
  }
  function setNight(on) { st.tw.to(P, 'night', on ? 1 : 0, 1.0); st.start(); }

  st.updaters.push((dt, t) => {
    const rm = st.reduced ? 0 : 1;
    // ピッキングの人が棚の間を行き来
    const px = -3 + Math.sin(t * 0.5 * rm) * 1.9;
    picker.position.x = px; picker.rotation.y = Math.cos(t * 0.5 * rm) > 0 ? Math.PI / 2 : -Math.PI / 2;
    picker.position.y = Math.abs(Math.sin(t * 4 * rm)) * 0.03;
    cart.position.set(px + (Math.cos(t * 0.5 * rm) > 0 ? 0.6 : -0.6), 0, -1.75);
    // ラインの部品が流れる
    for (const p of parts) { p.position.x += dt * 0.45 * rm; if (p.position.x > 5.3) p.position.x = 0.7; }
    asm.forEach((w, i) => { w.userData.body.rotation.x = Math.sin(t * 3 + i) * 0.12 * rm; });
    // フォークリフトが行ったり来たり
    const ft = (t * 0.18 * rm) % 1;
    const fx = ft < 0.5 ? lerp(1.6, 4.4, easeOut(ft * 2)) : lerp(4.4, 1.6, easeOut((ft - 0.5) * 2));
    fork.position.set(fx, 0, 1.9);
    fork.rotation.y = ft < 0.5 ? 0 : Math.PI;
    fpal.position.y = 0.15 + (ft > 0.1 && ft < 0.45 ? 0.25 : 0);
    // 印
    glowM.opacity = P.g * (0.18 + 0.08 * Math.sin(t * 3));
    pin.position.set(glow.position.x, 2.6 + Math.sin(t * 2.4) * 0.12, glow.position.z);
    pin.rotation.y = t;
    // 昼と夜
    const n = P.night;
    sc.environmentIntensity = lerp(0.9, 0.18, n);
    L.hemi.intensity = lerp(0.6, 0.08, n);
    L.key.intensity = lerp(1.4, 0.1, n);
    lampM.emissiveIntensity = lerp(0, 3.0, n);
    pls.forEach((p) => { p.intensity = lerp(0, 9, n); });
    winM.color.set(n > 0.5 ? '#1b2a44' : '#9fd2f5');
    winM.emissive.set(n > 0.5 ? '#0b1630' : '#000000');
  });
  if (!st.reduced) { st.view.dist = 30; st.view.az = 0.2; st.go({ dist: HOME.dist, az: HOME.az }, 1.8); }
  st.start();
  return { setZone, setNight, stage: st, dispose: () => st.dispose() };
}
