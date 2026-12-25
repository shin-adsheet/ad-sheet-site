// 新車ディーラー版（/lp/car/）の動作チェック： node car_qa.js   （先に node build.js。LIVE=1 で1行ずつ出す）
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const { routeFonts } = require('./fonts_local.js');
const DIST = path.join(__dirname, 'dist'), OUT = path.join(__dirname, 'qa'); fs.mkdirSync(OUT, { recursive: true });
const BOOK = fs.existsSync(path.join(DIST, 'shindan/index.html')), BK = BOOK ? '/shindan/?from=car' : '/inquiry/?type=shindan&from=car', ASK = '/inquiry/?type=soudan&from=car';
const NGF = path.join(__dirname, 'ng_words.local.txt'), NGW = fs.existsSync(NGF) ? fs.readFileSync(NGF, 'utf8').split('\n').map((w) => w.trim()).filter(Boolean) : [];
const TY = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4', '.woff2': 'font/woff2' };
const srv = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  const size = fs.statSync(f).size, rg = /bytes=(\d+)-(\d*)/.exec(req.headers.range || ''), type = TY[path.extname(f)] || 'application/octet-stream';
  if (rg) { const a = +rg[1], z = rg[2] ? +rg[2] : size - 1; res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${a}-${z}/${size}`, 'content-length': z - a + 1 }); fs.createReadStream(f, { start: a, end: z }).pipe(res); return; }
  res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': size }); fs.createReadStream(f).pipe(res);
});
const R = [], ok = (n, c, i) => { const l = `${c ? 'OK ' : 'NG '} ${n}${i ? ' — ' + i : ''}`; R.push(l); if (process.env.LIVE) console.log(l); };
const SPOT = ['配信面', 'スマホで最初の画面', '予算の舵取り', '計測', '自動の設定', '届け先', '予算の消化', '画像と動画'];

srv.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (o) => {
    const ctx = await b.newContext({ viewport: { width: o.w, height: o.h }, deviceScaleFactor: 1, isMobile: o.w < 700, hasTouch: o.w < 700, reducedMotion: o.calm ? 'reduce' : 'no-preference' }), page = await ctx.newPage(), errs = [], got = [];
    page.on('pageerror', (e) => errs.push(String(e))); page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); }); page.on('request', (r) => got.push(r.url().replace(base, '')));
    if (o.nogl) await page.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; });
    await page.addInitScript(() => { window.__muts = 0; document.addEventListener('readystatechange', () => { const r = document.readyState === 'interactive' && document.getElementById('dc-root'); if (r) new MutationObserver((l) => { for (const m of l) if (m.type === 'childList' && !m.target.closest('.pcd,.pcb,.ckm,.mvt')) window.__muts += m.addedNodes.length + m.removedNodes.length; }).observe(r, { childList: true, subtree: true }); }); });
    await routeFonts(page, base); await page.goto(base + '/lp/car/', { waitUntil: 'load' }); await page.waitForSelector('#dc-root[data-dc="live"]'); await page.waitForTimeout(500);
    return { ctx, page, errs, got };
  };
  for (const [W, H, name] of [[1440, 900, 'PC'], [390, 664, 'スマホ']]) {
    const { ctx, page, errs, got } = await open({ w: W, h: H });
    ok(`${name}: はじめの表示で、ページを作り直していない`, (await page.evaluate(() => window.__muts)) === 0, String(await page.evaluate(() => window.__muts)));
    const tall = await page.evaluate(() => document.documentElement.scrollHeight); ok(`${name}: 長さが増えすぎていない`, tall < (W > 900 ? 11200 : 10600), `${tall}px・${(tall / H).toFixed(1)}画面`);
    const fold = await page.evaluate(() => { const r = document.querySelector('.acts .btn').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; }); ok(`${name}: 予約ボタンが1画面目に入っている`, fold[1] < H, fold.join('〜'));
    await page.waitForFunction(() => document.querySelector('.hv').classList.contains('on'), null, { timeout: 12000 }).catch(() => {});
    const hv = await page.evaluate(() => { const v = document.querySelector('.hv'), i = document.querySelector('.cvs img'); return { on: v.classList.contains('on'), v: v.getAttribute('src'), img: i.currentSrc.replace(location.origin, ''), w: i.naturalWidth }; });
    ok(`${name}: 1画面目の絵が動く（画面の幅に合うほう）`, hv.on && (W > 900 ? /hero_pc\./.test(hv.v) && /hero_pc_po\./.test(hv.img) : /hero\./.test(hv.v) && /hero_po\./.test(hv.img)) && hv.w > 0, JSON.stringify(hv));
    ok(`${name}: 重い3Dは、近くへ行くまで読み込まない`, !got.some((u) => /js3d/.test(u)));
    const bar = () => page.evaluate(() => { const n = document.querySelector('.ftb'), r = n.getBoundingClientRect(); return { on: getComputedStyle(n).visibility === 'visible' && Math.abs(r.bottom - innerHeight) < 1.5, a: [...n.querySelectorAll('a')].map((e) => [e.querySelector('span').textContent, e.getAttribute('href')]) }; });
    const b0 = await bar(); await page.evaluate(() => document.getElementById('c-aru').scrollIntoView()); await page.waitForTimeout(700); const b1 = await bar();
    ok(`${name}: 追従フッターは、スクロールしたら出る`, !b0.on && b1.on); ok(`${name}: 追従フッターのボタンは2つ`, b1.a.length === 2 && b1.a[1][1] === BK && (b1.a[0][1] === ASK || /^https:\/\/(lin\.ee|line\.me)\//.test(b1.a[0][1])), JSON.stringify(b1.a));
    // 計器
    const g = () => page.evaluate(() => ({ n: getComputedStyle(document.querySelector('.dash')).getPropertyValue('--n').trim(), on: document.querySelectorAll('.lps li.on').length, m: document.querySelector('.ckm').textContent }));
    const g0 = await g(); await page.locator('.ck').nth(0).click(); await page.locator('.ck').nth(2).click(); const g1 = await g(); await page.locator('.ck').nth(0).click(); const g2 = await g();
    ok(`${name}: 当てはまるものを押すと、計器の針とランプが動く`, g0.on === 0 && g1.n === '2' && g1.on === 2 && g1.m !== g0.m && g2.n === '1' && g2.on === 1, JSON.stringify([g0, g1, g2]));
    // 下から出る「くわしく」
    for (const [i, id] of ['d-issue', 'd-check', 'd-make'].entries()) {
      const btn = page.locator(`[data-sheet=${id}]`); await btn.scrollIntoViewIfNeeded(); await page.waitForTimeout(250); const y0 = await page.evaluate(() => scrollY); await btn.click(); await page.waitForTimeout(700);
      const st = await page.evaluate((q) => { const d = document.getElementById(q), s = d.querySelector('.shb'), r = d.getBoundingClientRect(); return { open: d.open, over: s.scrollWidth - s.clientWidth, in: r.left >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1, book: d.querySelector('.shf a').getAttribute('href') }; }, id);
      await page.screenshot({ path: path.join(OUT, `car_${id}_${W}.png`) });
      if (i === 0) await page.locator(`#${id} .shx`).click(); else if (i === 1) await page.keyboard.press('Escape'); else await page.goBack();
      await page.waitForTimeout(350); const cl = await page.evaluate((q) => ({ shut: !document.getElementById(q).open && document.documentElement.style.overflow === '', y: scrollY, path: location.pathname }), id);
      ok(`${name}: 「くわしく」${id} が開いて、${['×', 'Esc', '戻る'][i]}で閉じる`, st.open && st.over <= 0 && st.in && st.book === BK && cl.shut && Math.abs(cl.y - y0) < 2 && cl.path === '/lp/car/', JSON.stringify({ ...st, ...cl, y0 }));
    }
    // 点検（3D）
    await page.evaluate(() => document.querySelector('.pit').scrollIntoView({ block: 'center' })); await page.waitForFunction(() => document.querySelector('.pit').dataset.z === '1', null, { timeout: 40000 }).catch(() => {});
    const p0 = await page.evaluate(() => { const q = document.querySelector('.pit'); return { on: q.dataset.on3d, z: q.dataset.z, t: q.querySelector('.pch b').textContent }; }); ok(`${name}: 点検の3Dが動いて、1か所目へ寄る`, p0.on === '1' && p0.z === '1' && p0.t === SPOT[0], JSON.stringify(p0));
    const seen = []; for (let i = 0; i < 8; i++) { await page.locator('.pcb .nx').click(); await page.waitForTimeout(80); seen.push(await page.evaluate(() => [document.querySelector('.pch b').textContent, document.querySelector('.pcb b').textContent, document.querySelector('.pn[aria-current]').dataset.i, document.querySelectorAll('.pn[aria-current]').length].join('|'))); }
    ok(`${name}: 「次の場所」で8か所を回って、もどる`, seen.join() === [1, 2, 3, 4, 5, 6, 7, 0].map((k) => [SPOT[k], k + 1, k, 1].join('|')).join(), seen.join(' '));
    await page.locator('.pcb .pv').click(); ok(`${name}: 前へもどれる`, (await page.textContent('.pch b')) === SPOT[7]);
    await page.locator('.pcb .nx').click(); await page.waitForTimeout(3500); const hit = await page.evaluate(() => { const o = []; document.querySelectorAll('.pn').forEach((n) => { const r = n.getBoundingClientRect(); o.push([Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2), Math.round(r.width)]); }); return o; });
    ok(`${name}: 印を押す場所の大きさ（44px以上）`, hit.every((h) => h[2] >= 44), JSON.stringify(hit)); await page.locator('.pn[data-i="4"]').click({ force: true }); ok(`${name}: 印を押すと、その場所になる`, (await page.textContent('.pch b')) === SPOT[4], await page.textContent('.pch b'));
    // 作り分けの動画
    await page.evaluate(() => document.querySelector('.adg').scrollIntoView({ block: 'center' })); await page.waitForTimeout(2500); const ad = await page.evaluate(() => [...document.querySelectorAll('.adg video')].map((v) => [!v.paused, v.muted, +v.currentTime.toFixed(1), Math.round(v.videoWidth / v.videoHeight * 100)])); ok(`${name}: 縦・四角・横の動画が流れる`, ad.length === 3 && ad.every((a) => a[0] && a[1] && a[2] > 0) && ad[0][3] < 60 && ad[1][3] === 100 && ad[2][3] > 170, JSON.stringify(ad));
    // 料金・質問
    if (W < 900) { const pb = page.locator('.plb').first(); await pb.scrollIntoViewIfNeeded(); const v0 = await page.locator('.plx').first().isVisible(); await pb.click(); ok(`${name}: 料金の「くわしく」が開く`, !v0 && (await page.locator('.plx').first().isVisible())); } else ok(`${name}: 料金の中身は、はじめから見えている`, await page.locator('.plx').first().isVisible());
    const q = page.locator('.fqs details'); await q.nth(1).locator('summary').click(); await page.waitForTimeout(120); const v0 = await page.locator('.fqs details:visible').count(); await page.locator('[data-allfaq]').click(); const v1 = await page.locator('.fqs details:visible').count(); ok(`${name}: よくある質問が開く・ほかの質問も出る`, (await q.nth(1).getAttribute('open')) !== null && v1 > v0, `${v0}→${v1}問`);
    // 1分の動画
    const mv = await page.evaluate(() => { const v = document.querySelector('.mvf video'); return { pre: v.getAttribute('preload'), poster: v.getAttribute('poster'), src: v.getAttribute('src') }; }); ok(`${name}: 1分の動画は、見えるまで読み込まない`, mv.pre === 'none' && /\/lp-car\/movie_po\..*webp$/.test(mv.poster) && /\/lp-car\/movie\..*mp4$/.test(mv.src), JSON.stringify(mv));
    await page.evaluate(() => document.querySelector('.mvf').scrollIntoView({ block: 'center' })); await page.waitForFunction(() => document.querySelector('.mvf video').currentTime > 0.6, null, { timeout: 15000 }).catch(() => {});
    const m1 = await page.evaluate(() => { const v = document.querySelector('.mvf video'); return { t: v.currentTime, muted: v.muted, paused: v.paused, len: v.duration, need: +document.querySelector('.mvc').dataset.len }; }); ok(`${name}: 見えたら、音なしで流れる`, m1.t > .5 && m1.muted && !m1.paused && Math.abs(m1.len - m1.need) < .4, JSON.stringify(m1));
    await page.evaluate(() => document.querySelector('.mvc').scrollIntoView({ block: 'center' })); await page.waitForTimeout(200); await page.locator('.mvc button').nth(3).click(); await page.waitForTimeout(700); const m2 = await page.evaluate(() => ({ t: document.querySelector('.mvf video').currentTime, name: document.querySelector('.mvt b').textContent, to: document.querySelector('.mvt a').getAttribute('href'), cur: document.querySelectorAll('.mvc [aria-current]').length })); ok(`${name}: 場面を押すと、そこへ飛ぶ`, m2.t >= 32 && m2.t < 35 && m2.to === '#c-check' && m2.cur === 1, JSON.stringify(m2));
    await page.locator('.mvs').click(); ok(`${name}: 音のボタン`, !(await page.evaluate(() => document.querySelector('.mvf video').muted)));
    await page.evaluate(() => { const v = document.querySelector('.mvf video'); document.querySelector('.mvf').scrollIntoView({ block: 'center' }); v.currentTime = v.duration - .6; }); await page.waitForSelector('.mvf.end', { timeout: 8000 }).catch(() => {});
    const m3 = await page.evaluate(() => { const a = document.querySelector('.mvgo'), r = a.getBoundingClientRect(); return { end: document.querySelector('.mvf').classList.contains('end'), href: a.getAttribute('href'), w: Math.round(r.width), h: Math.round(r.height), again: document.querySelector('.mvre').offsetParent !== null }; }); ok(`${name}: 終わったら、予約ボタンと「もう一度見る」が出る`, m3.end && m3.href === BK && m3.w > 200 && m3.h > 40 && m3.again, JSON.stringify(m3)); await page.screenshot({ path: path.join(OUT, `car_movie_${W}.png`) });
    // リンク・言葉・はみ出し・絵
    const hr = await page.evaluate(() => [...document.querySelectorAll('a')].map((a) => a.getAttribute('href'))); ok(`${name}: 予約・相談のリンク先`, hr.filter((h) => h === BK).length === 8 && hr.filter((h) => h === ASK).length >= 2, `予約${hr.filter((h) => h === BK).length} 相談${hr.filter((h) => h === ASK).length}`);
    ok(`${name}: ほかのリンク`, ['/', '/check/', '/samples/', '/samples/dealer/', '/tool/', '/tokusho/', '/privacy/'].every((u) => hr.includes(u)) && hr.filter((h) => /linkedin\.com\/in\//.test(h || '')).length === 1 && !hr.some((h) => /_blob|#s-line|claude|dc\.html|^#$/.test(h || '')), JSON.stringify([...new Set(hr)]));
    const H2 = await page.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < H2; y += H * .7) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(70); } const im = await page.evaluate(() => [...document.images].filter((i) => i.getClientRects().length && !(i.complete && i.naturalWidth)).map((i) => i.src)); ok(`${name}: 絵がぜんぶ出る`, im.length === 0, im.join());
    ok(`${name}: 横スクロールが出ない`, (await page.evaluate(() => document.documentElement.scrollWidth)) <= W);
    const small = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getClientRects().length && !e.closest('[aria-hidden=true]') && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 11.5).map((e) => e.className + ':' + e.textContent.trim().slice(0, 12))); ok(`${name}: 小さすぎる文字がない`, small.length === 0, small.join(' '));
    const tx = await page.evaluate(() => document.body.textContent); ok(`${name}: 出してはいけない言葉がない`, !/要確認|undefined|\{\{|%[A-Z]+/.test(tx) && !NGW.some((w) => tx.includes(w))); ok(`${name}: エラーなし`, errs.length === 0, errs.join(' / '));
    await ctx.close();
  }
  for (const w of [320, 360, 412, 768, 1024, 1280, 1920]) { const { ctx, page, errs } = await open({ w, h: w < 700 ? 640 : 800, nogl: true }); const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, h1: [...document.querySelectorAll('.ch1 .l,.seat .big span,.h2')].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().right > innerWidth + 1).map((e) => e.textContent) })); ok(`幅${w}: はみ出しがない`, o.sw <= w && o.h1.length === 0 && errs.length === 0, JSON.stringify(o)); await ctx.close(); }
  { // 3Dが使えない・動きを減らす設定
    const { ctx, page, errs } = await open({ w: 390, h: 664, nogl: true }); await page.evaluate(() => document.querySelector('.pit').scrollIntoView({ block: 'center' })); await page.waitForTimeout(2500); await page.locator('.pcb .nx').click(); const f = await page.evaluate(() => ({ on: document.querySelector('.pit').dataset.on3d, img: document.querySelector('.ppo').naturalWidth, op: getComputedStyle(document.querySelector('.ppo')).opacity, t: document.querySelector('.pch b').textContent })); ok('3Dが使えない時も、絵と印で点検が見られる', f.on === '0' && f.img > 0 && f.op === '1' && f.t === SPOT[1] && errs.length === 0, JSON.stringify(f)); await page.screenshot({ path: path.join(OUT, 'car_nogl.png') }); await ctx.close();
    const c = await open({ w: 390, h: 664, calm: true }); await c.page.waitForTimeout(1500); const k = await c.page.evaluate(() => ({ v: [...document.querySelectorAll('video')].every((v) => v.paused), img: document.querySelector('.cvs img').naturalWidth })); ok('動きを減らす設定では、動画が勝手に流れない', k.v && k.img > 0 && c.errs.length === 0, JSON.stringify(k)); await c.ctx.close();
  }
  { const html = fs.readFileSync(path.join(DIST, 'lp/car/index.html'), 'utf8'), t = html.slice(html.indexOf('<div id="dc-root"')).replace(/<(style|script)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ''); ok('JSなしでも本文が出る（検索エンジン向け）', t.length > 2000 && t.includes('代理店は、そのままでいい'), t.length + '文字'); }
  await b.close(); srv.close(); if (!process.env.LIVE) console.log(R.join('\n')); console.log(`\n${R.filter((l) => l.startsWith('OK')).length} OK / ${R.filter((l) => l.startsWith('NG')).length} NG`);
});
