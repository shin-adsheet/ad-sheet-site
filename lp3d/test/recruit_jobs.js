// 採用ページの求人の絵（倉庫の部品と人形を並べて撮る）。使い方は recruit_jobs.cjs
import * as THREE from 'three';
import { Stage } from '../src/core.js'; import { loadGlb, parts } from '../src/glb.js'; import { Kit } from '../src/toy.js'; import { skyEnv } from '../src/env.js'; import bytes from '../models/recruit.glb';
export async function spr(cv) {
  const st = new Stage(cv, { fov: 14, drag: false, env: 1, exposure: 1, shadows: true, pixelRatio: 3 }); const kit = new Kit(parts(await loadGlb(bytes))); st.renderer.toneMapping = THREE.NeutralToneMapping;
  st.scene.environment = skyEnv(st.renderer, { top: '#ffffff', mid: '#fff8e8', low: '#fff2d0', ground: '#d8c9a0', sun: [2, 5, 5], sunPower: 3 }); st.scene.environmentIntensity = 0.95;
  const k = new THREE.DirectionalLight('#ffffff', 2.3); k.position.set(-3.5, 8, 7); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); Object.assign(k.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); k.shadow.camera.updateProjectionMatrix(); k.shadow.bias = -6e-4; k.shadow.normalBias = 0.02; st.scene.add(k);
  const G = new THREE.Group(); st.scene.add(G);
  return { stage: st, kit, set(items, vw) {
    G.clear();
    for (const [n, x, y, z, ry = 0, s = 1, person] of items) {
      const o = person ? kit.person(person) : kit.get(n, null, { recv: true }); o.position.set(x, y, z); o.rotation.y = ry; if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(s);
      if (person && person.pose) { const u = o.userData; if (person.pose === 'carry') u.arm.forEach((a) => { a.rotation.x = -1.35; a.rotation.z = 0; }); if (person.pose === 'drive') { u.arm.forEach((a) => { a.rotation.x = -1.0; }); u.leg.forEach((l) => { l.rotation.x = -1.35; }); } }
      G.add(o);
    }
    st._applyView = () => {
      const b = new THREE.Box3().setFromObject(G), c = b.getCenter(new THREE.Vector3()), cam = st.camera, { az, el } = vw, d = 30; cam.near = 5; cam.far = 90; cam.fov = 14; cam.position.set(c.x + Math.sin(az) * Math.cos(el) * d, c.y + Math.sin(el) * d, c.z + Math.cos(az) * Math.cos(el) * d); cam.lookAt(c); cam.updateMatrixWorld();
      let mx = 0, my = 0; const v = new THREE.Vector3(); G.traverse((o) => { if (!o.isMesh) return; o.updateWorldMatrix(true, false); const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse); mx = Math.max(mx, Math.abs(v.x / -v.z)); my = Math.max(my, Math.abs(v.y / -v.z)); } });
      cam.fov = 2 * Math.atan(Math.max(my, mx / cam.aspect) * 1.06) * 180 / Math.PI; cam.updateProjectionMatrix();
    };
    st.render();
  } };
}
