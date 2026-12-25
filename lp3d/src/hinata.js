// 架空の車 HINATA（Blenderで作った形 + 色の塗り分け）
import * as THREE from 'three';
import { loadGlb, parts } from './glb.js';
import carBytes from '../models/car.glb';
import shadowUrl from '../models/car_shadow.webp';

export const CAR_COLORS = { sun: '#f4b730', mint: '#8fd0b6', pearl: '#efeee8', sky: '#78aee6' };
export const WHEELS = [[1.32, 0.32, -0.745], [1.32, 0.32, 0.745], [-1.38, 0.32, -0.745], [-1.38, 0.32, 0.745]];

function plateTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#fbfbf7'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#1d6b3c'; g.lineWidth = 8; g.strokeRect(14, 14, 484, 228);
  g.fillStyle = '#1d6b3c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 104px Outfit, "Noto Sans JP", sans-serif'; g.fillText('HINATA', 256, 138);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export async function makeHinata(o = {}) {
  const root = await loadGlb(carBytes);
  const P = parts(root);
  const M = {
    paint: new THREE.MeshPhysicalMaterial({ color: CAR_COLORS[o.color || 'sun'], roughness: 0.42, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.045 }),
    roof: new THREE.MeshPhysicalMaterial({ color: '#f5f3ee', roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.05 }),
    gloss: new THREE.MeshPhysicalMaterial({ color: '#07090c', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.04 }),
    matte: new THREE.MeshStandardMaterial({ color: '#25282d', roughness: 0.78, vertexColors: true }),
    dark: new THREE.MeshStandardMaterial({ color: '#08090b', roughness: 0.95 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#0a1216', roughness: 0.03, transparent: true, opacity: 0.46, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false, side: THREE.DoubleSide }),
    lens: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transparent: true, opacity: 0.14, clearcoat: 1, clearcoatRoughness: 0.0, depthWrite: false }),
    chrome: new THREE.MeshStandardMaterial({ color: '#f2f4f6', roughness: 0.28, metalness: 0.9 }),
    silver: new THREE.MeshStandardMaterial({ color: '#c6cbd0', roughness: 0.42, metalness: 0.85 }),
    rubber: new THREE.MeshStandardMaterial({ color: '#1b1c1f', roughness: 0.9 }),
    drl: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff3dc', emissiveIntensity: 1.6, roughness: 0.4 }),
    tail: new THREE.MeshPhysicalMaterial({ color: '#a50f16', emissive: '#ff1c1c', emissiveIntensity: 0.12, roughness: 0.15, clearcoat: 1 }),
    tailhot: new THREE.MeshStandardMaterial({ color: '#ff8a78', emissive: '#ff4a30', emissiveIntensity: 1.2 }),
    trim: new THREE.MeshStandardMaterial({ color: '#d8d0c0', roughness: 0.92, vertexColors: true, side: THREE.DoubleSide }),
    seat: new THREE.MeshStandardMaterial({ color: '#cbbfa8', roughness: 0.95, vertexColors: true }),
    seat2: new THREE.MeshStandardMaterial({ color: '#56616d', roughness: 0.95, vertexColors: true }),
    dash: new THREE.MeshStandardMaterial({ color: '#33383f', roughness: 0.85, vertexColors: true }),
    carpet: new THREE.MeshStandardMaterial({ color: '#3b424b', roughness: 1, vertexColors: true }),
    screen: new THREE.MeshStandardMaterial({ color: '#06121c', emissive: '#3fa9ff', emissiveIntensity: 0.5 }),
    plate: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.6 })
  };
  const car = new THREE.Group();
  const G = {}; for (const g of ['body', 'inside', 'slideL', 'slideR', 'gate']) { G[g] = new THREE.Group(); car.add(G[g]); }
  // 後ろのドアは、屋根の後ろを軸に開く
  const gp = new THREE.Vector3(-1.86, 1.63, 0); G.gate.position.copy(gp);
  const wheelGeo = [];
  for (const [name, m] of Object.entries(P)) {
    const [g, mt] = name.split('__');
    m.material = M[mt] || M.matte;
    if (g === 'wheel') { wheelGeo.push(m); continue; }
    m.castShadow = !/glass|lens/.test(mt); m.receiveShadow = false;
    if (/glass|lens/.test(mt)) m.renderOrder = 5;
    if (g === 'gate') m.position.sub(gp);
    G[g].add(m);
  }
  const wheels = WHEELS.map(([x, y, z]) => {
    const steer = new THREE.Group(); steer.position.set(x, y, z); const spin = new THREE.Group(); steer.add(spin);
    for (const w of wheelGeo) { const c = new THREE.Mesh(w.geometry, w.material); c.castShadow = true; c.position.copy(w.position); c.quaternion.copy(w.quaternion); c.scale.copy(w.scale); spin.add(c); }
    // ホイールの表（-Z側が外）を外に向ける
    if (z < 0) spin.rotation.y = 0; else steer.children[0].rotation.y = 0;
    const inner = new THREE.Group(); while (spin.children.length) inner.add(spin.children[0]); inner.rotation.y = z < 0 ? Math.PI : 0; spin.add(inner);
    car.add(steer);
    return { steer, spin };
  });
  // ナンバープレートの文字
  const pt = plateTex();
  for (const [x, y, r] of [[2.127, 0.455, Math.PI / 2], [-2.148, 0.735, -Math.PI / 2]]) {
    const q = new THREE.Mesh(new THREE.PlaneGeometry(0.318, 0.155), new THREE.MeshStandardMaterial({ map: pt, roughness: 0.6 })); q.position.set(x, y, 0); q.rotation.y = r;
    if (x < 0) { q.position.sub(gp); G.gate.add(q); } else G.body.add(q);
  }
  // 足もとの影
  const tx = new THREE.TextureLoader().load(shadowUrl);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.8), new THREE.MeshBasicMaterial({ color: '#000000', alphaMap: tx, transparent: true, opacity: o.shadow ?? 0.85, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.004; sh.renderOrder = 1; car.add(sh);
  const st = { slideL: 0, slideR: 0, gate: 0 };
  return {
    group: car, M, G, wheels, shadow: sh, state: st,
    setColor(hex) { M.paint.color.set(hex); },
    spin(a) { for (const w of wheels) w.spin.rotation.z = a; },
    steer(a) { wheels[0].steer.rotation.y = a; wheels[1].steer.rotation.y = a; },
    slide(side, k) { // 0=閉 1=開。はじめに少し外へ出てから、後ろへすべる
      const s = side === 'L' ? -1 : 1; st['slide' + side] = k; const out = Math.min(1, k * 5), back = Math.max(0, (k - 0.08) / 0.92);
      G['slide' + side].position.set(-0.80 * back, 0, s * 0.078 * (out * out * (3 - 2 * out)));
    },
    gate(k) { st.gate = k; G.gate.rotation.z = -k * 1.46; },
    lights(on) { M.drl.emissiveIntensity = 1.2 + on * 5; M.tail.emissiveIntensity = 0.12 + on * 0.8; M.tailhot.emissiveIntensity = 1.0 + on * 3; }
  };
}

// ドアミラーを、車体から切り分ける（屋根を外して上からのぞくとき、ミラーが途中で切れないように）。分けた部品の一覧を返す
export function splitMirrors(car) {
  const out = [], v = new THREE.Vector3(); for (const m of [...car.G.body.children]) {
    if (!m.isMesh || !m.geometry.index) continue; m.updateMatrix(); const g = m.geometry, p = g.attributes.position, ix = g.index.array, a = [], b = [];
    for (let i = 0; i < ix.length; i += 3) { let x = 0, y = 0, z = 0; for (let k = 0; k < 3; k++) { v.fromBufferAttribute(p, ix[i + k]).applyMatrix4(m.matrix); x += v.x / 3; y += v.y / 3; z += v.z / 3; } (Math.abs(z) > .862 && x > .72 && x < 1.0 && y > 1.0 && y < 1.32 ? a : b).push(ix[i], ix[i + 1], ix[i + 2]); }
    if (!a.length) continue; const q = g.clone(); q.setIndex(a); const w = g.clone(); w.setIndex(b); m.geometry = w; const n = new THREE.Mesh(q, m.material.clone()); n.position.copy(m.position); n.quaternion.copy(m.quaternion); n.scale.copy(m.scale); n.castShadow = m.castShadow; car.G.inside.add(n); out.push(n);
  } return out;
}
// 屋根を外して上からのぞくときだけ使う、内側のふた（後輪の出っぱりと、後ろのランプの裏）
export function innerCovers(car) {
  const m = new THREE.MeshStandardMaterial({ color: '#cfc7b6', roughness: .95, side: THREE.DoubleSide }), g = new THREE.Group(), add = (geo, x, y, z, ry = 0, rx = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.rotation.set(rx, ry, 0, 'YXZ'); q.receiveShadow = true; g.add(q); };
  const half = new THREE.CylinderGeometry(.47, .47, .27, 32, 1, false, Math.PI / 2, Math.PI), wall = new THREE.CircleGeometry(.54, 32, .34, Math.PI - .68), lamp = new THREE.BoxGeometry(.27, .50, .02);
  for (const s of [-1, 1]) { add(half, -1.38, .33, s * .625, 0, Math.PI / 2); add(wall, -1.38, .33, s * .752); add(lamp, -1.885, .90, s * .640, -s * .80); }
  car.G.inside.add(g); return g;
}
