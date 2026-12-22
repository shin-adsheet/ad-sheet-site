// GLB を軽くして、JSに埋め込める形（base64）にする
//   node glb.mjs models/car_raw.glb models/car.glb [誤差] [割合]
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, quantize, reorder, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from 'meshoptimizer';
import fs from 'fs'; import zlib from 'zlib';
const [src, out, err = '0.0006', ratio = '0.0', keep = ''] = process.argv.slice(2);
await MeshoptEncoder.ready; await MeshoptDecoder.ready; await MeshoptSimplifier.ready;
const NW = +(process.env.NW || 0.5);
const ERRS = JSON.parse(process.env.ERRS || '{}'); // 部品ごとの誤差（名前→メートル）
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(src);
const count = () => { let t = 0, v = 0; for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) { t += (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3; v += p.getAttribute('POSITION').getCount(); } return `${t} tris ${v} verts`; };
console.log('before', count());
// 使わない属性を落とす
for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) for (const s of p.listSemantics()) if (/TEXCOORD|TANGENT/.test(s) && !(keep.includes('uv') && /cover|foam|gel/.test(m.getName()))) p.setAttribute(s, null);
await doc.transform(dedup(), weld());
if (+err > 0) for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) {
  // 法線（つや）が崩れないように、法線も見ながら減らす。err はメートル
  const pos = new Float32Array(p.getAttribute('POSITION').getArray()), n = pos.length / 3, nor = p.getAttribute('NORMAL'), ao = p.getAttribute('COLOR_0');
  const st = ao ? 4 : 3, at = new Float32Array(n * st);
  for (let i = 0; i < n; i++) { const q = nor.getElement(i, []); at[i * st] = q[0]; at[i * st + 1] = q[1]; at[i * st + 2] = q[2]; if (ao) at[i * st + 3] = ao.getElement(i, [])[0]; }
  const idx = new Uint32Array(p.getIndices().getArray()), scale = MeshoptSimplifier.getScale(pos, 3);
  const w = [NW, NW, NW].concat(ao ? [NW * 0.6] : []);
  const [out2] = MeshoptSimplifier.simplifyWithAttributes(idx, pos, 3, at, st, w, null, Math.floor(idx.length * +ratio / 3) * 3, (ERRS[m.getName()] ?? +err) / scale, []);
  p.getIndices().setArray(n > 65535 ? out2 : new Uint16Array(out2));
}
await doc.transform(weld(), prune({ keepAttributes: true }));
await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeNormal: 10, quantizeColor: +(process.env.QC || 8), quantizeTexcoord: 12 }));
console.log('after', count());
await io.write(out, doc);
const b = fs.readFileSync(out); console.log(out, (b.length / 1024).toFixed(0) + 'KB', 'gz(base64)', (zlib.gzipSync(b.toString('base64')).length / 1024).toFixed(0) + 'KB');
