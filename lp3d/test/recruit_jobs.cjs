// 採用ページの求人の絵を撮る:  node test/recruit_jobs.cjs [出力フォルダ=/tmp/p]
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
(async () => {
  const OUT = process.argv[2] || '/tmp/p', esbuild = await import('esbuild'), tmp = '/tmp/recruit_jobs.bundle.js'; fs.mkdirSync(OUT, { recursive: true });
  await esbuild.build({ entryPoints: [path.join(__dirname, 'recruit_jobs.js')], bundle: true, format: 'iife', globalName: 'LP3D', outfile: tmp, loader: { '.glb': 'binary' } });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 760, height: 620 } }); p.on('pageerror', (e) => console.log(String(e)));
  await p.setContent('<html><body style="margin:0;background:transparent"><div style="width:100vw;height:100vh"><canvas id="c" style="display:block"></canvas></div></body></html>'); await p.evaluate(() => { window.__T = true; }); await p.addScriptTag({ content: fs.readFileSync(tmp, 'utf8') }); await p.evaluate(async () => { window.v = await LP3D.spr(document.getElementById('c')); });
  // 3Dの人は置かない。ヘルメットと帽子（部品は頭の高さにあるので、置く高さから H・C を引く）で、働く場所だとわかるようにする
  const H = 1.255, C = 1.261; const shelf = [['pickshelf', 0, 0, 0]]; for (let i = 0; i < 12; i++) { const x = -.81 + (i % 4) * .54, y = 1.44 - Math.floor(i / 4) * .5; shelf.push(['bin', x, y, 0], ['g' + i, x, y + .035, .03, 0, 1.75]); }
  const cap = (x, y, z, r = 0, k = .88) => ['p_cap', x, y - C * k, z, r, k, '#ffffff'], hel = (x, y, z, r = 0, k = .84) => ['p_helmet', x, y - H * k, z, r, k, '#ffcf00'];
  const J = {
    job0: [[...shelf, ['box', .62, 0, 1.0, .12, [1.35, 1.0, 1.35]], ['carton', .62, .33, 1.0, .12, 1.05], ['g2', .50, .44, 1.0, .4, 1.9], ['g3', .78, .44, .92, 0, 1.9], ['box', -.55, 0, .95, -.2, 1.15], cap(-.55, .375, .95, -.5)], { az: .42, el: .22 }],
    job1: [[['conveyor', 0, 0, 0, 0, [1, .9, 1]], ['carton', -.45, .725, 0], ['g2', -.62, .83, 0, .3, 1.7], ['g3', -.32, .84, -.06, 0, 1.7], ['box', .55, .725, 0, .1, [1.5, 1.1, 1.4]], cap(.55, 1.085, 0, .5), ['g8', -1.0, .725, .06, .2, 1.8], ['g5', 1.04, .725, .05, -.3, 1.7]], { az: .35, el: .30 }],
    job2: [[['conveyor', 0, 0, 0, 0, [1, .9, 1]], ['g9', -.86, .725, .05, .4, 2.3], ['g9', -.28, .725, .05, .4, 2.3], ['g9', .30, .725, .05, .4, 2.3], ['carton', .90, .725, 0, .08, .92], ['g9', .84, .86, .03, .9, 1.7], ['g9', .98, .92, -.06, -.5, 1.7], ['box', -.30, 0, .62, .15, 1.2], hel(-.30, .395, .62, .5)], { az: .30, el: .30 }],
    job3: [[['forklift', 0, 0, 0, 0], ['pallet', -1.7, .16, 0, 0, .95], ['box', -1.95, .28, .2], ['box', -1.45, .28, .2], ['box', -1.7, .28, -.22], ['box', -1.7, .61, .1, .2], hel(-1.7, .935, .1, -1.0)], { az: -.5, el: .22 }],
    job4: [[['pallet', -.72, 0, .1, 0], ['box', -.97, .12, .3], ['box', -.47, .12, .3], ['box', -.72, .12, -.12], ['box', -.92, .45, .28, .1], ['box', -.47, .45, .2], ['box', -.70, .78, .22, .15], ['pallet', .72, 0, .1, 0], ['box', .47, .12, .3, .06], ['box', .97, .12, .3], ['box', .72, .12, -.14], ['box', .60, .45, .24, -.12], hel(.60, .775, .24, .5)], { az: .35, el: .26 }] };
  for (const [n, [it, vw]] of Object.entries(J)) { await p.evaluate(([it, vw]) => v.set(it, vw), [it, vw]); await p.screenshot({ path: path.join(OUT, n + '.png'), omitBackground: true }); execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${path.join(OUT, n + '.png')}'); a.crop(a.getbbox()).save('${path.join(OUT, n + '.png')}')`]); }
  await b.close();
})();
