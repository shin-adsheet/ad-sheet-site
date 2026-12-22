// node shot.cjs <bundle> <fn> <w> <h> <bg> <out> [js...]   （v = 返り値）
const { chromium } = require('playwright'); const fs=require('fs');
(async () => {
  const [bundle, fn, w, h, bg, out, ...steps] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  const errs=[]; p.on('pageerror', e=>errs.push(String(e))); p.on('console', m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.setContent(`<html><head><style>html,body{margin:0;font-family:'Noto Sans CJK JP',sans-serif;background:${bg}}#w{width:100vw;height:100vh;position:relative}canvas{display:block}</style></head><body><div id="w"><canvas id="c"></canvas></div></body></html>`);
  await p.evaluate(()=>{window.__T=true});
  await p.addScriptTag({ content: fs.readFileSync(bundle,'utf8') });
  await p.evaluate(async (fn)=>{ window.v = await LP3D[fn](document.getElementById('c')); v.stage.simulate(.5); }, fn);
  let i=0; const list = steps.length?steps:[''];
  for (const s of list) { if (s) await p.evaluate(s); await p.evaluate(()=>v.stage.simulate(.4)); await p.screenshot({ path: out.replace('%', i++) }); }
  if (errs.length) console.log('errors', errs.slice(0,5)); await b.close();
})();
