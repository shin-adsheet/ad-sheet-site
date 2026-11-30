// サンプルLPのサムネイル（スマホ・PC）:  node smp_thumbs.js
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const DIST = path.join(__dirname, 'dist'), OUT = path.join(__dirname, 'samples_thumbs');
const audit = fs.readFileSync(path.join(__dirname, 'audit.js'), 'utf8');
const LOCAL_FONTS = audit.match(/const LOCAL_FONTS = `([^`]*)`/)[1];
const SLUGS = ['dealer', 'clinic', 'ec', 'moving', 'recruit'];
const srv = http.createServer((req, res) => { let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; } const t = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png' }[path.extname(f)] || 'application/octet-stream'; res.writeHead(200, { 'content-type': t }); fs.createReadStream(f).pipe(res); });
srv.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch();
  for (const slug of SLUGS) {
    for (const [kind, w, h] of [['sp', 390, 844], ['pc', 1440, 900]]) {
      const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
      await page.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()));
      await page.goto(base + '/samples/' + slug + '/', { waitUntil: 'load' });
      await page.addStyleTag({ content: LOCAL_FONTS + '.smp{display:none !important}' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1800);
      await page.screenshot({ path: path.join(OUT, `${slug}_${kind}.png`) });
      await page.close();
    }
  }
  await b.close(); srv.close(); console.log('done');
});
