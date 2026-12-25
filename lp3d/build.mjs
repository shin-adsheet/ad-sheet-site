// ページごとの3Dをまとめる:  node build.mjs [dealer clinic ec moving recruit]
import * as esbuild from 'esbuild'; import fs from 'fs'; import zlib from 'zlib';
const all = ['dealer', 'clinic', 'ec', 'moving', 'recruit', 'town', 'carlp']; const want = process.argv.slice(2).length ? process.argv.slice(2) : all;
fs.mkdirSync('dist', { recursive: true });
for (const n of want) {
  if (!fs.existsSync(`src/entry_${n}.js`)) { console.log('まだない', n); continue; }
  await esbuild.build({ entryPoints: [`src/entry_${n}.js`], bundle: true, minify: true, format: 'iife', globalName: 'LP3D', outfile: `dist/${n}3d.js`, target: ['es2020'], legalComments: 'none', loader: { '.glb': 'binary', '.webp': 'dataurl', '.png': 'dataurl' } });
  const b = fs.readFileSync(`dist/${n}3d.js`); console.log(n, (b.length / 1024).toFixed(0) + 'KB', 'gz', (zlib.gzipSync(b).length / 1024).toFixed(0) + 'KB');
}
