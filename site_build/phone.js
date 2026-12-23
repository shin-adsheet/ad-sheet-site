// スマホの見え方を、実機の「見える範囲」（ブラウザの上下のバーを引いた高さ）・タッチ端末の設定で確かめる
//   node phone.js <ページ,…|all> <端末,…|all> [shots]     例: node phone.js dealer,ec ip,se shots
//   端末: se=iPhone SE  ip=iPhone 12〜16  pm=Pro Max  an=小さいAndroid  px=大きいAndroid  xs=幅320  ls=横向き
//   うしろに + を付けると、下へ進んでブラウザのバーが引っ込んだときの高さで見る（例: ip+）
//   svh・lvh・vh は、バーが出ているとき・引っ込んだときの高さに読み替えて、実機と同じ計算にしている
const fs = require('fs'), path = require('path'), http = require('http'); const { execFileSync } = require('child_process'); const { chromium } = require('playwright'); const { routeFonts } = require('./fonts_local.js');
const DIST = path.join(__dirname, 'dist'), OUT = path.join(__dirname, 'qa', 'phone'); fs.mkdirSync(OUT, { recursive: true });
const IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1', AND = 'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
// 幅、高さ（バーあり）、密度、UA、高さ（バーなし）
const DEV = { se: [375, 553, 2, IOS, 629], ip: [390, 664, 3, IOS, 745], pm: [430, 739, 3, IOS, 820], an: [360, 616, 3, AND, 672], px: [412, 780, 2.6, AND, 836], xs: [320, 454, 2, IOS, 530], ls: [750, 342, 3, IOS, 342] };
const PAGE = { index: '/samples/', dealer: '/samples/dealer/', clinic: '/samples/clinic/', ec: '/samples/ec/', moving: '/samples/moving/', recruit: '/samples/recruit/', top: '/', car: '/lp/car/', tool: '/tool/', inquiry: '/inquiry/' };
const [pg, dv, shots] = process.argv.slice(2); const pages = pg === 'all' ? Object.keys(PAGE) : pg.split(','), devs = dv === 'all' ? Object.keys(DEV) : dv.split(',');
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });

// ページの中で動かす点検。画面に見えているものだけを見る
function inspect() {
  const W = innerWidth, H = innerHeight, R = { over: [], small: [], tap: [], input: [], clip: [], cover: [], ratio: [] };
  const name = (e) => { const c = e.closest('[id]'); return (c ? '#' + c.id + ' ' : '') + e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '') + ' "' + (e.textContent || e.alt || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 24) + '"'; };
  const vis = (e) => { for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.15) return false; } return true; };
  const clipX = (e) => { for (let n = e.parentElement; n && n !== document.body; n = n.parentElement) { const o = getComputedStyle(n).overflowX; if (o !== 'visible') return true; } return false; };
  const all = [...document.body.querySelectorAll('*')].filter((e) => !e.closest('svg') || e.tagName === 'svg');
  for (const e of all) {
    if (!e.getClientRects().length) continue; const b = e.getBoundingClientRect(); if (b.bottom < 0 || b.top > H || !b.width || !b.height) continue; if (!vis(e)) continue; const s = getComputedStyle(e);
    if ((b.right > W + 1.5 || b.left < -1.5) && s.position !== 'fixed' && !clipX(e) && !e.closest('[aria-hidden="true"]')) R.over.push(name(e) + ' ' + Math.round(b.left) + '..' + Math.round(b.right));
    const txt = [...e.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()); const own = txt.length > 0;
    if (own) {
      const fs = parseFloat(s.fontSize); if (fs < 11 && !e.closest('[aria-hidden="true"]')) R.small.push(name(e) + ' ' + fs + 'px');
      const rg = document.createRange(); for (const n of txt) { rg.selectNodeContents(n); for (const q of rg.getClientRects()) { if (q.width < 2) continue; if (q.right > W + 1 && !clipX(e)) R.over.push('文字 ' + name(e) + ' →' + Math.round(q.right)); const bt = e.closest('button,a.btn,.btn'); if (bt) { const z = bt.getBoundingClientRect(); if (q.left < z.left - 1 || q.right > z.right + 1 || q.top < z.top - 3 || q.bottom > z.bottom + 3) R.clip.push('ボタンからはみ出し ' + name(bt)); } } }
      const q = [...(rg.selectNodeContents(txt[0]), rg.getClientRects())][0]; if (q && q.width > 4) { const x = q.left + q.width / 2, y = q.top + q.height / 2; if (x > 0 && x < W && y > 0 && y < H) { const t = document.elementFromPoint(x, y); if (t && t !== e && !e.contains(t) && !t.contains(e) && getComputedStyle(e).pointerEvents !== 'none') { const top = t.closest('.hd,.fb,.bar,.cta,.sbar,header,[class*="bar"]'); if (!top) R.cover.push(name(e) + ' ← ' + name(t)); } } }
    }
    if (/^(hidden|clip)$/.test(s.overflowY) && own && e.scrollHeight > e.clientHeight + 3 && e.clientHeight > 0) R.clip.push('切れ ' + name(e) + ' ' + e.scrollHeight + '>' + e.clientHeight);
    if (e.matches('button,a[href],input,select,textarea,summary,[role="button"]') && s.pointerEvents !== 'none') { const inl = e.matches('a[href]') && s.display === 'inline'; const lab = e.closest('label'), z = lab ? lab.getBoundingClientRect() : b; if (!inl && (z.height < 40 || z.width < 40)) R.tap.push(name(e) + ' ' + Math.round(z.width) + '×' + Math.round(z.height)); if (e.matches('input:not([type=range]):not([type=checkbox]):not([type=radio]),select,textarea') && parseFloat(s.fontSize) < 16) R.input.push(name(e) + ' ' + s.fontSize); }
    if (e.tagName === 'IMG' && e.naturalWidth && s.objectFit === 'fill') { const a = e.naturalWidth / e.naturalHeight, c = b.width / b.height; if (Math.abs(a / c - 1) > 0.03) R.ratio.push(name(e) + ' ' + a.toFixed(2) + '→' + c.toFixed(2)); }
  }
  return R;
}
// 改行の点検：行の頭に「、」「。」が来ていないか、最後の行が1〜2文字だけになっていないか、カタカナ・数字の途中で切れていないか
function lines() {
  const out = [], NG = /[、。，．・：；？！）」』】〉》〕ーぁぃぅぇぉっゃゅょァィゥェォッャュョ々〜％%)\]]/, OP = /[（「『【〈《〔([]/, KA = /[ァ-ヺー]/, AN = /[0-9０-９A-Za-z,.]/;
  const blk = (n) => { let e = n.parentElement; while (e && /^inline$/.test(getComputedStyle(e).display)) e = e.parentElement; return e; }, seen = new Map(); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, pe = n.parentElement; if (!n.textContent.trim() || !pe || pe.closest('svg,script,style,select,[aria-hidden="true"]') || !pe.getClientRects().length) continue; const b = blk(n); if (!b || getComputedStyle(b).writingMode !== 'horizontal-tb') continue; if (!seen.has(b)) seen.set(b, []); seen.get(b).push(n); }
  const rg = document.createRange(); for (const [b, ns] of seen) {
    const L = []; for (const n of ns) for (let i = 0; i < n.length; i++) { const c = n.data[i]; if (/\s|\u200b/.test(c) && c !== '　') continue; rg.setStart(n, i); rg.setEnd(n, i + 1); const q = [...rg.getClientRects()].filter((z) => z.width > 0.5).pop(); if (!q) continue; const m = q.top + q.height / 2, l = L[L.length - 1]; if (l && Math.abs(l.m - m) < q.height * 0.6) { l.t += c; l.r = q.right; } else L.push({ m, t: c, r: q.right }); }
    if (L.length < 2) continue; const k = (b.closest('[id]') ? '#' + b.closest('[id]').id + ' ' : '') + b.tagName.toLowerCase() + (typeof b.className === 'string' && b.className ? '.' + b.className.trim().split(/\s+/)[0] : '') + ' ' + L.map((l) => l.t).join(' / ').slice(0, 110), h = /^H[1-3]$/.test(b.tagName);
    for (let i = 1; i < L.length; i++) { const a = L[i - 1].t.slice(-1), z = L[i].t[0]; if (NG.test(z)) out.push('行の頭が「' + z + '」 ' + k); else if (OP.test(a)) out.push('行の終わりが「' + a + '」 ' + k); else if (KA.test(a) && KA.test(z)) out.push('カタカナの途中 ' + k); else if (AN.test(a) && AN.test(z)) out.push('数字・英字の途中 ' + k); }
    const z = L[L.length - 1].t; if (z.length <= (h ? 2 : 3)) out.push('最後の行が' + z.length + '文字 ' + k);
  }
  return [...new Set(out)];
}
srv.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${srv.address().port}`; const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const d0 of devs) for (const g of pages) {
    const plus = d0.endsWith('+'), d = d0.replace('+', '_bar'), D = DEV[d0.replace('+', '')], [W, SH, k, ua, LH] = D, H = plus ? LH : SH; const ctx = await b.newContext({ viewport: { width: W, height: H }, screen: { width: W, height: H + 180 }, deviceScaleFactor: shots ? 1.5 : 1, isMobile: true, hasTouch: true, userAgent: ua }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e)));
    await p.addInitScript(() => { window.__T = true; }); await p.route('**/*', async (r) => { const u = r.request().url(); if (!u.startsWith(base)) return r.abort(); if (r.request().resourceType() !== 'document') return r.continue(); const q = await r.fetch(), t = await q.text(); r.fulfill({ response: q, body: (process.env.NOPHRASE ? t.replace(/auto-phrase/g, 'x-none') : t).replace(/(\d*\.?\d+)(svh|lvh|dvh|vh)\b/g, (m, n, x) => `calc(${n} * ${((x === 'svh' ? SH : x === 'dvh' ? H : LH) / 100).toFixed(3)}px)`) }); }); await routeFonts(p); await p.goto(base + PAGE[g], { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
    const total = await p.evaluate(() => document.documentElement.scrollHeight), sw = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth, visualViewport.width]); const bag = {}; const files = []; const step = Math.max(180, H - 130);
    for (let y = 0, i = 0; ; y += step, i++) {
      await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(380); await p.evaluate(() => { for (const s of (window.__lp3dStages || [])) { try { s.simulate(1.8); } catch (e) {} } }); await p.waitForTimeout(60);
      await p.evaluate(() => document.getAnimations().forEach((a) => { try { if (a.effect.getComputedTiming().endTime < 5000) a.finish(); } catch (e) {} }));
      const r = await p.evaluate(inspect); for (const [c, l] of Object.entries(r)) for (const x of l) (bag[c] ||= new Map()).set(x, y);
      if (shots) { const f = path.join(OUT, `${g}_${d}_${String(i).padStart(2, '0')}.png`); await p.screenshot({ path: f }); files.push(f); }
      if (y + H >= total) break;
    }
    console.log(`== ${g} ${d} ${W}×${H} 高さ${total}` + (sw[0] > sw[1] + 1 ? ` 横にはみ出し ${sw}` : '') + (errs.length ? ' エラー ' + errs.slice(0, 3).join(' / ') : ''));
    const J = { over: 'はみ出し', small: '小さい文字', tap: '押す所が小さい', input: '入力欄16px未満', clip: '切れ', cover: '重なり', ratio: '画像のゆがみ' }; for (const [c, m] of Object.entries(bag)) if (m.size) { console.log(` ${J[c]} ${m.size}`); [...m].slice(0, 14).forEach(([x, y]) => console.log(`   y${y} ${x}`)); }
    const ln = await p.evaluate(lines); if (ln.length) { console.log(' 改行 ' + ln.length); ln.slice(0, 30).forEach((x) => console.log('   ' + x)); }
    if (shots && files.length) { const per = 5, s = Math.min(1, 390 / W); execFileSync('python3', ['-c', `import sys,json\nfrom PIL import Image\nL=json.loads(sys.argv[1]);w=int(${W}*${s});h=int(${H}*${s})\nfor k in range(0,len(L),${per}):\n g=L[k:k+${per}];o=Image.new('RGB',((w+12)*len(g)-12,h),(255,0,140))\n for i,f in enumerate(g): o.paste(Image.open(f).convert('RGB').resize((w,h),Image.LANCZOS),(i*(w+12),0))\n o.save('${OUT}/${g}_${d}_s'+str(k//${per})+'.jpg',quality=84)`, JSON.stringify(files)]); for (const f of files) fs.unlinkSync(f); }
    await ctx.close();
  }
  await b.close(); srv.close();
});
