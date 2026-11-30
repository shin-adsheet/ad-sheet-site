import * as esbuild from 'esbuild';
await esbuild.build({ entryPoints: ['src/index.js'], bundle: true, minify: true, format: 'iife', globalName: 'LP3D', outfile: 'dist/lp3d.js', target: ['es2019'], legalComments: 'none', alias: { 'three/addons': 'three/examples/jsm' } });
