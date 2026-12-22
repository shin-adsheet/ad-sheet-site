// サンプルLPのサムネイル（スマホ・PC）と、一覧の動画の1枚目:  node smp_thumbs.js
const fs = require('fs'), path = require('path'), http = require('http'), { execFileSync } = require('child_process'); const { chromium } = require('playwright'); const { routeFonts } = require('./fonts_local.js');
const DIST = path.join(__dirname, 'dist'), OUT = path.join(__dirname, 'samples_thumbs'); fs.mkdirSync(OUT, { recursive: true }); const SLUGS = ['dealer', 'clinic', 'ec', 'moving', 'recruit'];
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${srv.address().port}`; const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const slug of SLUGS) for (const [kind, w, h, k, ww] of [['sp', 390, 844, 2, 540], ['pc', 1440, 900, 1, 1200]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k }); await p.addInitScript(() => { window.__T = true; }); await p.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort())); await routeFonts(p); await p.goto(base + '/samples/' + slug + '/', { waitUntil: 'load' }); await p.addStyleTag({ content: '.smp{display:none !important}' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(3200); await p.evaluate(() => { for (const s of window.__lp3dStages || []) { const r = s.canvas.getBoundingClientRect(); if (r.top < innerHeight) s.simulate(1.5); } }); await p.waitForTimeout(200); const f = path.join(OUT, `${slug}_${kind}.png`); await p.screenshot({ path: f }); await p.close();
    execFileSync('python3', ['-c', `from PIL import Image; a=Image.open('${f}').convert('RGB'); w=${ww}; a.resize((w,round(a.height*w/a.width)),Image.LANCZOS).save('${f.replace('.png', '.webp')}',quality=84,method=6)`]); fs.unlinkSync(f);
  }
  for (const slug of SLUGS) { const f = `/tmp/film/${slug}/0000.jpg`; if (fs.existsSync(f)) execFileSync('python3', ['-c', `from PIL import Image; Image.open('${f}').convert('RGB').resize((1040,650),Image.LANCZOS).save('${path.join(__dirname, 'samples_film', slug + '.webp')}',quality=82,method=6)`]); }
  await b.close(); srv.close(); console.log('done');
});
