// Safari系エンジンでの確認用の置き場（check.py が自動で立ち上げる）。dist をそのまま出し、/__m で、スマホの幅の枠を横に並べる
//   /__m?u=<ページ>&w=390,360&h=664     ?t=1 を付けると、3Dの描画の繰り返しを止める（テスト用）
const fs = require('fs'), path = require('path'), http = require('http'); const { cssFor } = require('../fonts_local.js'); const DIST = path.join(__dirname, '..', 'dist'), FD = process.env.FONTS_DIR || '/home/claude/fonts/node_modules/@fontsource';
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
http.createServer((q, r) => {
  const U = new URL(q.url, 'http://x'); let p = decodeURIComponent(U.pathname);
  if (p === '/__m') { const u = U.searchParams.get('u'), h = U.searchParams.get('h') || 664; r.writeHead(200, { 'content-type': 'text/html' }); r.end('<body style="margin:0;background:#f0f;display:flex;gap:10px">' + U.searchParams.get('w').split(',').map((w) => `<iframe src="${u}" style="flex:none;border:0;width:${w}px;height:${h}px"></iframe>`).join('') + '</body>'); return; }
  if (p.startsWith('/__font/')) { const f = path.join(FD, p.slice(8)); if (fs.existsSync(f)) { r.writeHead(200, { 'content-type': 'font/woff2' }); fs.createReadStream(f).pipe(r); return; } }
  if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; }
  r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); if (!p.endsWith('.html')) { fs.createReadStream(f).pipe(r); return; }
  let t = fs.readFileSync(f, 'utf8').replace(/<link rel="stylesheet" href="(https:\/\/fonts\.googleapis[^"]*)"[^>]*>/g, (m, u) => '<style>' + cssFor(u).replace(/https:\/\/fonts\.gstatic\.com\/__local\//g, '/__font/') + '</style>').replace(/<link rel="preconnect"[^>]*>/g, '');
  if (U.searchParams.get('t')) t = t.replace('<head>', '<head><script>window.__T=true;window.__E=[];addEventListener("error",function(e){__E.push(String(e.message));});</script>'); r.end(t);
}).listen(+process.argv[2] || 4470, '127.0.0.1', () => console.log('up'));
