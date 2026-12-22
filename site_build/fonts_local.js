// 確認用：Google Fonts のCSS要求を、手元に入れたフォント（@fontsource）で返す
//   環境変数 FONTS_DIR（既定 /home/claude/fonts/node_modules/@fontsource）
const fs = require('fs'), path = require('path');
const DIR = process.env.FONTS_DIR || '/home/claude/fonts/node_modules/@fontsource';
function cssFor(url) {
  const u = new URL(url.replace(/&amp;/g, '&'));
  let out = '';
  for (const fam of u.searchParams.getAll('family')) {
    const [name, spec] = fam.split(':');
    const pkg = name.trim().toLowerCase().replace(/\s+/g, '-');
    const d = path.join(DIR, pkg);
    if (!fs.existsSync(d)) continue;
    const list = [];
    if (!spec) list.push(['400', false]);
    else {
      const [axes, vals] = spec.split('@');
      const ax = axes.split(',');
      for (const v of (vals || '').split(';')) { const p = v.split(','); list.push([p[ax.indexOf('wght')] || '400', ax.includes('ital') && p[ax.indexOf('ital')] === '1']); }
    }
    for (const [w, it] of list) {
      const f = path.join(d, `${w}${it ? '-italic' : ''}.css`);
      if (!fs.existsSync(f)) continue;
      out += fs.readFileSync(f, 'utf8').replace(/url\(\.\/files\//g, `url(https://fonts.gstatic.com/__local/${pkg}/files/`);
    }
  }
  return out;
}
async function routeFonts(page) {
  await page.route(/https:\/\/fonts\.googleapis\.com\/.*/, (r) => r.fulfill({ status: 200, contentType: 'text/css; charset=utf-8', headers: { 'access-control-allow-origin': '*' }, body: cssFor(r.request().url()) }));
  await page.route(/https:\/\/fonts\.gstatic\.com\/__local\/.*/, (r) => { const f = path.join(DIR, new URL(r.request().url()).pathname.replace('/__local/', '')); if (!fs.existsSync(f)) return r.abort(); r.fulfill({ status: 200, contentType: 'font/woff2', headers: { 'access-control-allow-origin': '*' }, body: fs.readFileSync(f) }); });
}
module.exports = { routeFonts, cssFor };
