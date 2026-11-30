const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1800, height: 1100 } });
  await p.goto('http://127.0.0.1:8765/src/stage.html?w=1800&h=1100&color=mint');
  await p.waitForFunction(() => window.__ready, null, { timeout: 90000 });
  for (const color of ['mint', 'pearl', 'sun', 'sky']) {
    await p.evaluate((c) => window.api.setColor(c), color);
    const url = await p.evaluate(() => { window.api.view({ az: 32, el: 6, dist: 7.6, ty: 0.72 }); return window.api.shot(); });
    fs.writeFileSync(`/home/claude/work/samples/dealer/assets/raw_${color}.png`, Buffer.from(url.split(',')[1], 'base64'));
    console.log(color);
  }
  await b.close();
})();
