// 引っ越し：選んだ荷物が、トラックの荷台に積まれていく
import { THREE, Stage, addLights, softShadow, clamp, easeOut, easeBack, lerp, rng } from './core.js';

// 荷台の内寸（m）：長さ・幅・高さ（架空の目安）
const BEDS = [[1.95, 1.4, 1.25], [3.1, 1.6, 1.85], [4.3, 1.75, 2.0], [4.8, 2.0, 2.15], [6.2, 2.1, 2.3]];
const CELL = 0.05;

function mat(c, o = {}) { return new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.62, metalness: 0.02 }, o)); }
function rb(w, h, d, r = 0.03) {
  // 角を丸めた箱（ざっくり）
  const g = new THREE.BoxGeometry(w, h, d, 2, 2, 2);
  const p = g.attributes.position, v = new THREE.Vector3();
  const hx = w / 2, hy = h / 2, hz = d / 2;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const cx = clamp(v.x, -hx + r, hx - r), cy = clamp(v.y, -hy + r, hy - r), cz = clamp(v.z, -hz + r, hz - r);
    const dx = v.x - cx, dy = v.y - cy, dz = v.z - cz;
    const l = Math.hypot(dx, dy, dz);
    if (l > 0) { const k = r / l; v.set(cx + dx * k, cy + dy * k, cz + dz * k); }
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

// 家具（大きさ：x=長さ, z=奥行き, y=高さ）
function makeItem(k) {
  const g = new THREE.Group();
  const white = mat('#f4f5f2', { roughness: 0.35 }), dark = mat('#2a3340', { roughness: 0.4 }), wood = mat('#c99b6b'), woodD = mat('#a8794d'), cloth = mat('#7f9bb5', { roughness: 0.9 }), metal = mat('#c7ced6', { metalness: 0.6, roughness: 0.3 });
  let size;
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
  switch (k) {
    case 0: size = [0.7, 1.8, 0.68]; add(rb(0.7, 1.8, 0.68, 0.05), white, 0, 0.9, 0); add(new THREE.BoxGeometry(0.02, 0.5, 0.04), metal, 0.36, 1.2, 0.2); add(new THREE.BoxGeometry(0.02, 0.3, 0.04), metal, 0.36, 0.6, 0.2); add(new THREE.BoxGeometry(0.71, 0.01, 0.66), mat('#dfe2de'), 0, 1.05, 0); break;
    case 1: size = [0.62, 1.0, 0.62]; add(rb(0.62, 1.0, 0.62, 0.05), white, 0, 0.5, 0); { const d = add(new THREE.TorusGeometry(0.17, 0.035, 10, 32), metal, 0.315, 0.48, 0); d.rotation.y = Math.PI / 2; const gl = add(new THREE.CircleGeometry(0.15, 32), mat('#9fb7c9', { roughness: 0.1, metalness: 0.3 }), 0.312, 0.48, 0); gl.rotation.y = Math.PI / 2; } break;
    case 2: size = [2.0, 0.42, 1.0]; add(rb(2.0, 0.18, 1.0, 0.03), woodD, 0, 0.09, 0); add(rb(1.96, 0.24, 0.96, 0.08), mat('#f1ede4', { roughness: 0.95 }), 0, 0.3, 0); break;
    case 3: size = [1.1, 0.75, 0.2]; add(rb(1.1, 0.75, 0.2, 0.02), mat('#cfa874'), 0, 0.375, 0); add(new THREE.BoxGeometry(1.12, 0.06, 0.21), mat('#e8d9c0'), 0, 0.4, 0); break; // 箱に入ったテレビ
    case 4: size = [1.8, 0.82, 0.85]; add(rb(1.8, 0.4, 0.85, 0.06), cloth, 0, 0.3, 0); add(rb(1.8, 0.5, 0.22, 0.08), cloth, 0, 0.57, -0.31); add(rb(0.2, 0.55, 0.85, 0.08), cloth, -0.8, 0.4, 0); add(rb(0.2, 0.55, 0.85, 0.08), cloth, 0.8, 0.4, 0); break;
    case 5: size = [0.9, 1.8, 0.45]; add(rb(0.9, 1.8, 0.45, 0.02), wood, 0, 0.9, 0); add(new THREE.BoxGeometry(0.82, 0.8, 0.01), mat('#dbe6ec', { roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.8 }), 0, 1.3, 0.226); add(new THREE.BoxGeometry(0.9, 0.02, 0.46), woodD, 0, 0.88, 0); break;
    case 6: size = [1.2, 0.72, 0.6]; add(rb(1.2, 0.04, 0.6, 0.01), wood, 0, 0.7, 0); for (const [x, z] of [[-0.55, -0.25], [0.55, -0.25], [-0.55, 0.25], [0.55, 0.25]]) add(new THREE.BoxGeometry(0.05, 0.68, 0.05), woodD, x, 0.34, z); break;
    case 7: size = [0.8, 1.8, 0.32]; add(new THREE.BoxGeometry(0.8, 1.8, 0.04), woodD, 0, 0.9, -0.14); for (const y of [0.02, 0.45, 0.9, 1.35, 1.78]) add(new THREE.BoxGeometry(0.8, 0.03, 0.3), wood, 0, y, 0); add(new THREE.BoxGeometry(0.03, 1.8, 0.3), wood, -0.385, 0.9, 0); add(new THREE.BoxGeometry(0.03, 1.8, 0.3), wood, 0.385, 0.9, 0); { const cols = ['#e2725b', '#5b8fd1', '#f2c14e', '#6fb38f']; for (let s = 0; s < 3; s++) for (let b = 0; b < 6; b++) add(new THREE.BoxGeometry(0.08, 0.3, 0.22), mat(cols[(s + b) % 4]), -0.3 + b * 0.11, 0.2 + s * 0.45, 0); } break;
    case 8: size = [1.7, 1.0, 0.5]; for (const x of [-0.55, 0.55]) { const w = add(new THREE.TorusGeometry(0.32, 0.035, 10, 32), dark, x, 0.36, 0); } add(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 8), mat('#1a7fd4', { metalness: 0.4, roughness: 0.3 }), 0, 0.55, 0).rotation.z = Math.PI / 2.6; add(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 8), mat('#1a7fd4', { metalness: 0.4, roughness: 0.3 }), -0.2, 0.5, 0).rotation.z = -Math.PI / 3.2; add(new THREE.BoxGeometry(0.25, 0.05, 0.12), dark, -0.25, 0.86, 0); break;
    case 9: size = [0.5, 0.3, 0.4]; add(rb(0.5, 0.3, 0.4, 0.03), white, 0, 0.15, 0); add(new THREE.BoxGeometry(0.3, 0.2, 0.01), dark, -0.05, 0.15, 0.2); break;
    case 10: size = [0.8, 0.58, 0.32]; add(rb(0.8, 0.56, 0.3, 0.03), mat('#e9ebe7'), 0, 0.28, 0); add(new THREE.CylinderGeometry(0.17, 0.17, 0.01, 24), dark, 0.15, 0.3, 0.155).rotation.x = Math.PI / 2; break;
    case 11: size = [0.72, 0.62, 0.42]; for (const y of [0.15, 0.46]) add(rb(0.72, 0.3, 0.42, 0.03), mat('#dfe7ee', { transparent: true, opacity: 0.85, roughness: 0.3 }), 0, y, 0); break;
    default: size = [0.45, 0.33, 0.35]; add(rb(0.45, 0.33, 0.35, 0.012), mat('#c89a63', { roughness: 0.85 }), 0, 0.165, 0); add(new THREE.BoxGeometry(0.46, 0.008, 0.06), mat('#e8d3a9', { roughness: 0.5 }), 0, 0.334, 0);
  }
  g.userData.size = size;
  return g;
}

// 高さの地図を使って、手前（運転席側）の低いところから詰める
function pack(list, bed) {
  const [L, W, H] = bed;
  const nx = Math.round(L / CELL), nz = Math.round(W / CELL);
  const hm = new Float32Array(nx * nz);
  const out = [];
  for (const it of list) {
    const [sx, sy, sz] = it.size;
    let best = null;
    for (const rot of [0, 1]) {
      const fx = Math.ceil((rot ? sz : sx) / CELL), fz = Math.ceil((rot ? sx : sz) / CELL);
      if (fx > nx || fz > nz) continue;
      const step = it.box ? 1 : 2;
      for (let x = 0; x + fx <= nx; x += step) {
        for (let z = 0; z + fz <= nz; z += step) {
          let base = 0;
          for (let i = x; i < x + fx; i++) for (let j = z; j < z + fz; j++) { const h = hm[i * nz + j]; if (h > base) base = h; }
          if (base + sy > H + 0.001) continue;
          const score = base * 6 + x * CELL * 1.0 + z * CELL * 0.05;
          if (!best || score < best.score) best = { score, x, z, fx, fz, base, rot };
        }
      }
    }
    if (!best) { out.push(null); continue; }
    for (let i = best.x; i < best.x + best.fx; i++) for (let j = best.z; j < best.z + best.fz; j++) hm[i * nz + j] = best.base + sy;
    out.push({ x: (best.x + best.fx / 2) * CELL, z: (best.z + best.fz / 2) * CELL, y: best.base, rot: best.rot });
  }
  return out;
}

export function moving(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 26, az: 0.62, el: 0.52, dist: 15, target: [-1.2, 0.9, 0], minEl: 0.1, maxEl: 1.35, auto: 0, env: 0.85, exposure: 1.05 });
  const sc = st.scene;
  addLights(sc, { hemi: 0.6, key: 1.4, keyPos: [4, 9, 6], rim: 0.5 });
  const sh = softShadow(14, 6, 0.32);
  sh.position.y = 0.002;
  sc.add(sh);

  const truck = new THREE.Group();
  sc.add(truck);
  const white = mat('#f6f7f4', { roughness: 0.4 }), blue = mat('#1a7fd4', { roughness: 0.35 }), yellow = mat('#ffcc33', { roughness: 0.4 }), tire = mat('#1d232b', { roughness: 0.85 }), glass = new THREE.MeshPhysicalMaterial({ color: '#203a55', roughness: 0.05, metalness: 0.2, clearcoat: 1 });
  // 運転席（荷台の前 = +x 側）
  const cab = new THREE.Group();
  truck.add(cab);
  const cabBody = new THREE.Mesh(rb(1.5, 1.75, 1.9, 0.18), white); cabBody.position.set(0.75, 1.22, 0); cab.add(cabBody);
  const cabWin = new THREE.Mesh(rb(0.06, 0.62, 1.7, 0.04), glass); cabWin.position.set(1.49, 1.62, 0); cab.add(cabWin);
  for (const z of [0.955, -0.955]) { const sw = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.5, 0.02), glass); sw.position.set(0.95, 1.65, z); cab.add(sw); }
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.12, 1.92), blue); stripe.position.set(0.75, 0.92, 0); cab.add(stripe);
  const bump = new THREE.Mesh(rb(0.18, 0.28, 1.94, 0.06), mat('#3a4552')); bump.position.set(1.52, 0.5, 0); cab.add(bump);
  for (const z of [0.68, -0.68]) { const lp = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.26), mat('#fff', { emissive: '#fff6d8', emissiveIntensity: 0.6 })); lp.position.set(1.5, 0.78, z); cab.add(lp); }
  // 荷台
  const bedG = new THREE.Group();
  truck.add(bedG);
  const floorM = mat('#8a95a3', { roughness: 0.7 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 1), floorM); bedG.add(floor);
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1, 0.22, 0.9), mat('#2e3742')); bedG.add(chassis);
  const wallM = new THREE.MeshStandardMaterial({ color: '#d3dfeb', roughness: 0.55, side: THREE.DoubleSide });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), wallM); bedG.add(backWall);
  const frontWall = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), wallM); frontWall.rotation.y = Math.PI / 2; bedG.add(frontWall);
  const glassM = new THREE.MeshPhysicalMaterial({ color: '#bfe0ff', transparent: true, opacity: 0.12, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide });
  const nearWall = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glassM); bedG.add(nearWall);
  const roof = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glassM); roof.rotation.x = -Math.PI / 2; bedG.add(roof);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#1a7fd4' }));
  bedG.add(edges);
  const bandBack = new THREE.Mesh(new THREE.BoxGeometry(1, 0.16, 0.02), blue); bedG.add(bandBack);
  const bandY = new THREE.Mesh(new THREE.BoxGeometry(1, 0.05, 0.022), yellow); bedG.add(bandY);
  // タイヤ
  const wheels = [];
  const wg = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 28); wg.rotateX(Math.PI / 2);
  const hub = new THREE.CylinderGeometry(0.2, 0.2, 0.32, 20); hub.rotateX(Math.PI / 2);
  for (let i = 0; i < 4; i++) { const w = new THREE.Group(); w.add(new THREE.Mesh(wg, tire)); w.add(new THREE.Mesh(hub, mat('#c7ced6', { metalness: 0.7, roughness: 0.3 }))); truck.add(w); wheels.push(w); }

  const bed = { L: BEDS[0][0], W: BEDS[0][1], H: BEDS[0][2] };
  function layoutTruck() {
    const { L, W, H } = bed;
    const y0 = 0.62;
    floor.scale.set(L, 1, W); floor.position.set(-L / 2, y0 - 0.04, 0);
    chassis.scale.set(L + 0.2, 1, 1); chassis.position.set(-L / 2, y0 - 0.19, 0);
    backWall.scale.set(L, H, 1); backWall.position.set(-L / 2, y0 + H / 2, -W / 2);
    frontWall.scale.set(W, H, 1); frontWall.position.set(-0.02, y0 + H / 2, 0);
    nearWall.scale.set(L, H, 1); nearWall.position.set(-L / 2, y0 + H / 2, W / 2);
    roof.scale.set(L, W, 1); roof.position.set(-L / 2, y0 + H, 0);
    edges.scale.set(L, H, W); edges.position.set(-L / 2, y0 + H / 2, 0);
    bandBack.scale.set(L, 1, 1); bandBack.position.set(-L / 2, y0 + H * 0.62, -W / 2 - 0.012);
    bandY.scale.set(L, 1, 1); bandY.position.set(-L / 2, y0 + H * 0.62 - 0.12, -W / 2 - 0.013);
    const cabScale = clamp(0.75 + W * 0.18, 0.95, 1.15);
    cab.scale.setScalar(cabScale);
    cab.position.set(0, 0, 0);
    const tw = W / 2 + 0.05;
    wheels[0].position.set(0.75 * cabScale, 0.42, tw); wheels[1].position.set(0.75 * cabScale, 0.42, -tw);
    wheels[2].position.set(-L + 0.75, 0.42, tw); wheels[3].position.set(-L + 0.75, 0.42, -tw);
    truck.position.x = (L - 1.5) / 2;
    sh.scale.set((L + 2.2) / 14 * 1.6, 1, (W + 1) / 6 * 1.3);
    sh.position.x = truck.position.x - L / 2 + 0.5;
    bedG.userData.y0 = y0;
  }

  // 荷物
  const items = [];
  for (let k = 0; k < 12; k++) { const g = makeItem(k); g.visible = false; truck.add(g); items.push({ g, k, size: g.userData.size, on: false, a: 0, p: null, from: null, t: 1 }); }
  const boxes = [];
  for (let i = 0; i < 80; i++) { const g = makeItem(99); g.visible = false; truck.add(g); boxes.push({ g, k: 99, box: true, size: g.userData.size, on: false, a: 0, p: null, from: null, t: 1 }); }
  const R = rng(3);

  let cur = { picked: [], box: 0, truck: 0 };
  const T = { L: bed.L, W: bed.W, H: bed.H };
  function update(o) {
    const picked = o.picked || cur.picked, nb = o.box ?? cur.box, ti = o.truck ?? cur.truck;
    const changedTruck = ti !== cur.truck || !cur.init;
    cur = { picked, box: nb, truck: ti, init: true };
    const B = BEDS[clamp(ti, 0, BEDS.length - 1)];
    if (changedTruck) {
      st.tw.to(T, 'L', B[0], 0.9); st.tw.to(T, 'W', B[1], 0.9); st.tw.to(T, 'H', B[2], 0.9);
      st.go({ dist: 9.5 + B[0] * 1.55, ty: 0.7 + B[2] * 0.25, tx: 0 }, 1.1);
    }
    const list = [];
    items.forEach((it, i) => { it.want = !!picked[i]; if (it.want) list.push(it); });
    list.sort((a, b) => (b.size[0] * b.size[2]) * b.size[1] - (a.size[0] * a.size[2]) * a.size[1]);
    boxes.forEach((b, i) => { b.want = i < nb; if (b.want) list.push(b); });
    const res = pack(list, B);
    let delay = 0;
    list.forEach((it, i) => {
      const r = res[i];
      if (!r) { it.want = false; return; }
      const np = { x: -B[0] + r.x, z: -B[1] / 2 + r.z, y: r.y, rot: r.rot };
      if (!it.on) { it.from = { x: np.x, z: np.z, y: np.y + 2.6 + R() * 0.6, rot: np.rot }; it.t = st.reduced ? 1 : -delay; delay += it.box ? 0.012 : 0.07; it.on = true; }
      else { it.from = it.p ? { ...it.p } : np; it.t = st.reduced ? 1 : 0; }
      it.to = np;
    });
    for (const it of items.concat(boxes)) { if (!it.want && it.on) { it.on = false; it.t = 0; } }
    st.idle = 0;
    st.start();
  }

  const tmp = { x: 0, y: 0, z: 0 };
  st.updaters.push((dt, t) => {
    if (Math.abs(T.L - bed.L) + Math.abs(T.W - bed.W) + Math.abs(T.H - bed.H) > 1e-4) { bed.L = T.L; bed.W = T.W; bed.H = T.H; layoutTruck(); }
    const y0 = bedG.userData.y0 || 0.62;
    for (const it of items.concat(boxes)) {
      if (it.on) {
        it.g.visible = true;
        if (it.t < 1) it.t = Math.min(1, it.t + dt / (it.box ? 0.55 : 0.75));
        const k = clamp(it.t, 0, 1);
        const drop = it.from.y > it.to.y + 1;
        const e = drop ? easeOut(k) : easeOut(k);
        tmp.x = lerp(it.from.x, it.to.x, e); tmp.z = lerp(it.from.z, it.to.z, e);
        tmp.y = drop ? lerp(it.from.y, it.to.y, Math.min(1, k * k * 1.0)) + (k > 0.85 ? Math.sin((k - 0.85) / 0.15 * Math.PI) * 0.05 : 0) : lerp(it.from.y, it.to.y, e);
        it.g.position.set(tmp.x, y0 + tmp.y, tmp.z);
        it.g.rotation.y = it.to.rot ? Math.PI / 2 : 0;
        const sIn = it.t < 0 ? 0 : 1;
        it.g.scale.setScalar(sIn);
        it.p = { x: tmp.x, y: tmp.y, z: tmp.z, rot: it.to.rot };
      } else if (it.g.visible) {
        it.t += dt / 0.3;
        const s = 1 - clamp(it.t, 0, 1);
        it.g.scale.setScalar(easeOut(s));
        if (s <= 0) { it.g.visible = false; it.p = null; }
      }
    }
    // タイヤとトラックの小さな揺れ
    truck.position.y = Math.sin(t * 2.2) * 0.008;
  });
  layoutTruck();
  update({ picked: opts.picked || [], box: opts.box || 0, truck: opts.truck || 0 });
  return { update, stage: st, dispose: () => st.dispose() };
}
