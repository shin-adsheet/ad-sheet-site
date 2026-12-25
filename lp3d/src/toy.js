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
  // まとめて並べる（同じ物をたくさん）
  many(n, list, o = {}) {
    const s = this.P[n]; const im = new THREE.InstancedMesh(s.geometry, o.mat || clay(o.color || '#ffffff', o.m), list.length); const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3(); s.updateMatrix();
    list.forEach((t, i) => { m.compose(v.set(t[0], t[1], t[2]), q.setFromEuler(e.set(0, t[3] || 0, 0)), sc.setScalar(t[4] || 1)); m.multiply(s.matrix); im.setMatrixAt(i, m); });
    im.castShadow = o.cast !== false; im.receiveShadow = !!o.recv; im.frustumCulled = false; return im;
  }
}
// 3色のビーチボール（半径 r）
export function beachBall(r) {
  const g = new THREE.SphereGeometry(r, 48, 24).toNonIndexed(), p = g.attributes.position, c = new Float32Array(p.count * 3), C = ['#ffffff', '#ea6a5a', '#ffffff', '#ffc53d', '#ffffff', '#3f8fd8'].map((h) => new THREE.Color(h));
  for (let i = 0; i < p.count; i += 3) { const x = p.getX(i) + p.getX(i + 1) + p.getX(i + 2), y = Math.abs(p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, z = p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2), q = y > r * .947 ? C[0] : C[Math.floor((Math.atan2(z, x) / Math.PI / 2 + .5) * 5.999)]; for (let k = 0; k < 3; k++) q.toArray(c, (i + k) * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .45 })); m.castShadow = true; return m;
}
