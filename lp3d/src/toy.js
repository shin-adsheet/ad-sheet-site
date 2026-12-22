// おもちゃの質感の部品（頂点カラー入り）を並べる小さな道具
import * as THREE from 'three';
const cache = new Map();
export function clay(color = '#ffffff', o = {}) {
  const k = color + JSON.stringify(o);
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.62, metalness: 0, vertexColors: true }, o)));
  return cache.get(k);
}
export class Kit {
  constructor(parts) { this.P = parts; }
  has(n) { return !!this.P[n]; }
  get(n, color, o = {}) {
    const s = this.P[n]; if (!s) throw new Error('部品がない: ' + n);
    const m = new THREE.Mesh(s.geometry, o.mat || clay(color || '#ffffff', o.m)); m.position.copy(s.position); m.quaternion.copy(s.quaternion); m.scale.copy(s.scale);
    const g = new THREE.Group(); g.add(m); m.castShadow = o.cast !== false; m.receiveShadow = !!o.recv; g.userData.mesh = m; return g;
  }
  // 人形：{hair:'M'|'F', cap, helmet, vest, top, leg, shoe, sleeve}
  person(o = {}) {
    const g = new THREE.Group(), add = (n, c, p) => { const q = this.get(n, c); (p || g).add(q); return q; };
    const body = new THREE.Group(); g.add(body); const head = new THREE.Group(); head.position.y = 1.0; body.add(head); const hin = new THREE.Group(); hin.position.y = -1.0; head.add(hin);
    add('p_head', null, hin); if (o.hair) add('p_hair' + o.hair, o.hairColor, hin); if (o.hair && !o.cap && !o.helmet) add('p_hairTop', o.hairTop || (o.hair === 'F' ? '#4a3326' : '#2c211b'), hin); if (o.cap) add('p_cap', o.cap, hin); if (o.helmet) add('p_helmet', o.helmet === true ? null : o.helmet, hin);
    add('p_torso', o.top || '#3c78c2', body); if (o.vest) add('p_vest', null, body);
    const arm = [], leg = [];
    for (const s of [-1, 1]) {
      const a = new THREE.Group(); a.position.set(s * 0.205, 0.88, 0); add('p_arm', o.sleeve || o.top || '#3c78c2', a); add('p_hand', null, a); a.rotation.z = s * 0.10; body.add(a); arm.push(a);
      const l = new THREE.Group(); l.position.set(s * 0.085, 0.42, 0); add('p_leg', o.leg || '#33475e', l); add('p_shoe', o.shoe || '#ffffff', l); g.add(l); leg.push(l);
    }
    g.userData = { body, head, arm, leg }; if (o.scale) g.scale.setScalar(o.scale); return g;
  }
  // まとめて並べる（同じ物をたくさん）
  many(n, list, o = {}) {
    const s = this.P[n]; const im = new THREE.InstancedMesh(s.geometry, o.mat || clay(o.color || '#ffffff', o.m), list.length); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(); s.updateMatrix();
    list.forEach((t, i) => { m.compose(v.set(t[0], t[1], t[2]), q.setFromEuler(e.set(0, t[3] || 0, 0)), sc.setScalar(t[4] || 1)); m.multiply(s.matrix); im.setMatrixAt(i, m); });
    im.castShadow = o.cast !== false; im.receiveShadow = !!o.recv; im.frustumCulled = false; return im;
  }
}
export function walk(p, t, amt = 1, sp = 7) {
  const u = p.userData; const s = Math.sin(t * sp) * amt; u.leg[0].rotation.x = s * 0.6; u.leg[1].rotation.x = -s * 0.6; u.arm[0].rotation.x = -s * 0.5; u.arm[1].rotation.x = s * 0.5; u.body.position.y = Math.abs(Math.cos(t * sp)) * 0.02 * amt;
}
export function wave(p, t, side = 1) { const a = p.userData.arm[side]; a.rotation.z = (side ? 1 : -1) * (2.5 + Math.sin(t * 6) * 0.28); p.userData.head.rotation.z = Math.sin(t * 2.2) * 0.05; }
