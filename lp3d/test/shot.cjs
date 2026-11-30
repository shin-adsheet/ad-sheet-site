const { chromium } = require('playwright'); const path=require('path');
(async () => {
  const [s, ...steps] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 900, height: 640 } });
  const errs=[]; p.on('pageerror', e=>errs.push(String(e))); p.on('console', m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.goto('file://' + path.join(__dirname, 'view.html') + '?s=' + s);
  await p.waitForFunction(()=>window.__ready); await p.evaluate(()=>{ window.__T=true; v.stage.stop(); v.stage.simulate(2); });
  let i=0;
  await p.screenshot({ path: `/tmp/3d_${s}_${i++}.png` });
  for (const st of steps) { await p.evaluate(st); await p.evaluate(()=>v.stage.simulate(2.2)); await p.screenshot({ path: `/tmp/3d_${s}_${i++}.png` }); }
  console.log('errors', errs.slice(0,5)); await b.close();
})();
