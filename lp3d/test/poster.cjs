const { chromium } = require('playwright'); const path=require('path');
// node poster.cjs <scene> <w> <h> <out.png> [js before shot]
(async () => {
  const [s, w, h, out, pre] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  const errs=[]; p.on('pageerror', e=>errs.push(String(e)));
  await p.goto('file://' + path.join(__dirname, 'poster.html') + '?s=' + s);
  await p.waitForFunction(()=>window.__ready);
  await p.evaluate((pre)=>{ window.__T=true; v.stage.stop(); if (pre) eval(pre); v.stage.simulate(3); }, pre||'');
  await p.screenshot({ path: out, omitBackground: true });
  console.log('errors', errs.slice(0,5)); await b.close();
})();
