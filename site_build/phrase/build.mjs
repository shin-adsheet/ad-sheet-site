// src/phrase.js を作り直す（ふだんは不要。phrase.src.js かモデルを変えたときだけ）:  node build.mjs
import { createRequire } from 'module'; const esbuild = createRequire(import.meta.url)('../../lp3d/node_modules/esbuild'); import fs from 'fs'; import zlib from 'zlib';
await esbuild.build({ entryPoints: ['phrase.src.js'], bundle: true, minify: true, format: 'iife', charset: 'utf8', target: ['es2018'], legalComments: 'inline', outfile: '../src/phrase.js' });
const b = fs.readFileSync('../src/phrase.js'); console.log((b.length / 1024).toFixed(1) + 'KB', 'gz', (zlib.gzipSync(b).length / 1024).toFixed(1) + 'KB');
