// 3Dの静止画を撮る:  node snap.cjs <bundle> <関数> <幅> <高さ> <倍率> <透明=1> <出力_%.png> "js" "js"...   （v=返り値、オプションは OPT='{"color":"mint"}'）
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [bundle, fn, w, h, k, tr, out, ...steps] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +k });
  const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
  await p.setContent(`<html><head><style>html,body{margin:0;background:transparent}#w{width:100vw;height:100vh;position:relative}canvas{display:block}</style></head><body><div id="w"><canvas id="c"></canvas></div></body></html>`);
  await p.evaluate(() => { window.__T = true; }); await p.addScriptTag({ content: fs.readFileSync(bundle, 'utf8') });
  await p.evaluate(async ([fn, o]) => { window.v = await LP3D[fn](document.getElementById('c'), o); v.stage.o.pixelRatio = 3; v.stage.renderer.setPixelRatio(devicePixelRatio); v.stage.resize(); v.stage.simulate(.5); }, [fn, JSON.parse(process.env.OPT || '{}')]);
  let i = 0; for (const s of steps) { if (s) await p.evaluate(s); await p.evaluate((t) => v.stage.simulate(t), +(process.env.SIM || 1.5)); await p.screenshot({ path: out.replace('%', i++), omitBackground: tr === '1' }); }
  if (errs.length) console.log('errors', errs.slice(0, 5)); await b.close();
})();
