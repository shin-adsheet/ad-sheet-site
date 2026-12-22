// 埋め込んだ GLB（meshopt圧縮）を読み込む
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const cache = new Map();
export function loadGlb(bytes) {
  if (cache.has(bytes)) return cache.get(bytes);
  const p = new Promise((res, rej) => {
    const l = new GLTFLoader(); l.setMeshoptDecoder(MeshoptDecoder);
    const buf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    l.parse(buf, '', (g) => res(g.scene), rej);
  });
  cache.set(bytes, p);
  return p;
}
// 名前（組.材質）→ メッシュ の表にする。元の部品は残して写しを返す（同じ車を2つの場面で使えるように）
export function parts(root) {
  const m = {};
  root.updateMatrixWorld(true);
  root.traverse((o) => { if (o.isMesh) m[o.name] = o.clone(false); });
  return m;
}
