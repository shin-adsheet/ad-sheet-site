// 3Dが読み込まれて動くか（エラーが出ないか）:  node smp_3dcheck.js
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const DIST = path.join(__dirname, 'dist');
const srv = http.createServer((req, res) => { let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; } const t = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png' }[path.extname(f)] || 'application/octet-stream'; res.writeHead(200, { 'content-type': t }); fs.createReadStream(f).pipe(res); });
const SEL = { dealer: ['.spst', '.pt3', 'spst on'], clinic: ['.stage', '.zn', 'stage on'], ec: ['.ins3', '.fbtn button', 'ins3 on'], moving: ['.tk3', '.it', 'tk3 on'], recruit: ['.wh3', '.zb button', 'wh3 on'] };
srv.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [slug, [box, btn, cls]] of Object.entries(SEL)) {
    const page = await b.newPage({ viewport: { width: 1200, height: 800 } });
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
    await page.addInitScript(() => { window.__T = true; });
    await page.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
    await page.goto(base + '/samples/' + slug + '/', { waitUntil: 'load' });
    await page.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'center' }), box);
    await page.waitForFunction((c) => { const el = document.querySelector('.' + c.split(' ')[0]); return el && el.className.includes(' on'); }, cls, { timeout: 20000 }).catch(() => errs.push('3D did not start'));
    await page.locator(btn).nth(1).click().catch((e) => errs.push('click ' + e.message.slice(0, 80)));
    await page.evaluate(() => { for (const st of (window.__lp3dStages || [])) st.simulate(1.5); });
    const real = errs.filter((e) => !/net::|Failed to load resource/.test(e));
    console.log(real.length ? 'NG ' : 'OK ', slug, real.join(' | '));
    await page.close();
  }
  await b.close(); srv.close();
});
