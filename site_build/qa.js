// 書き出したサイトの動作チェック（ハイドレーション・クリック操作・表示）
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');
const DIST = path.join(__dirname, 'dist');
const BOOK = fs.existsSync(path.join(DIST, 'shindan/index.html')); // 予約ページ（BOOKING_URL）を入れて書き出したか
const OUT = path.join(__dirname, 'qa');
const NGF = path.join(__dirname, 'ng_words.local.txt'), NGW = fs.existsSync(NGF) ? fs.readFileSync(NGF, 'utf8').split('\n').map((w) => w.trim()).filter(Boolean) : []; // ページに出してはいけない言葉（1行に1つ。手元だけに置き、公開のリポジトリには入れない）
fs.mkdirSync(OUT, { recursive: true });

const LOCAL_FONTS = `@font-face{font-family:'Noto Sans JP';font-weight:400;src:local('Noto Sans CJK JP')}
@font-face{font-family:'Noto Sans JP';font-weight:500;src:local('Noto Sans CJK JP Medium')}
@font-face{font-family:'Noto Sans JP';font-weight:700;src:local('Noto Sans CJK JP Bold')}
@font-face{font-family:'Noto Sans JP';font-weight:900;src:local('Noto Sans CJK JP Black')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:400;src:local('Noto Sans CJK JP')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:500;src:local('Noto Sans CJK JP Medium')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:700;src:local('Noto Sans CJK JP Bold')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:900;src:local('Noto Sans CJK JP Black')}`;

function serve() {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.mp4': 'video/mp4' };
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    let f = path.join(DIST, p);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { res.writeHead(301, { location: encodeURI(p + '/') }); res.end(); return; }
    if (!fs.existsSync(f)) { res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' }); fs.createReadStream(path.join(DIST, '404.html')).pipe(res); return; }
    const size = fs.statSync(f).size, rg = /bytes=(\d+)-(\d*)/.exec(req.headers.range || ''), type = types[path.extname(f)] || 'application/octet-stream';
    if (rg) { const st = +rg[1], en = rg[2] ? +rg[2] : size - 1; res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${st}-${en}/${size}`, 'content-length': en - st + 1 }); fs.createReadStream(f, { start: st, end: en }).pipe(res); return; }
    res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes', 'content-length': size });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r(srv)));
}

const results = [];
const ok = (name, cond, info) => { const l = `${cond ? 'OK ' : 'NG '} ${name}${info ? ' — ' + info : ''}`; results.push(l); if (process.env.LIVE) console.log(l); };

async function open(browser, base, url, vp, js = true) {
  const ctx = await browser.newContext({ viewport: vp, javaScriptEnabled: js, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route('**/*', (route) => (route.request().url().startsWith(base) ? route.continue() : route.abort()));
  await page.addInitScript(() => {
    window.__muts = 0;
    document.addEventListener('DOMContentLoaded', () => {}, { once: true });
    const start = () => {
      const root = document.getElementById('dc-root');
      if (!root) return;
      new MutationObserver((list) => { for (const m of list) if (m.type === 'childList') window.__muts += m.addedNodes.length + m.removedNodes.length; })
        .observe(root, { childList: true, subtree: true });
    };
    if (document.readyState === 'loading') document.addEventListener('readystatechange', function f() { if (document.readyState === 'interactive') { start(); document.removeEventListener('readystatechange', f); } });
    else start();
  });
  await page.goto(base + url, { waitUntil: 'load' });
  await page.addStyleTag({ content: LOCAL_FONTS });
  return { ctx, page, errors };
}

(async () => {
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch();

  // ---- /tool/ -------------------------------------------------------------
  {
    const { ctx, page, errors } = await open(browser, base, '/tool/', { width: 1440, height: 900 });
    await page.waitForSelector('#dc-root[data-dc="live"]');
    await page.waitForTimeout(400);
    const muts = await page.evaluate(() => window.__muts);
    ok('tool: ハイドレーションでDOMを作り直していない', muts === 0, `変化したノード ${muts}`);

    // FAQ
    const faqBtn = page.locator('.fq button').first();
    const before = await page.locator('.fq p').count();
    await faqBtn.click();
    await page.waitForTimeout(100);
    const after = await page.locator('.fq p').count();
    ok('tool: よくある質問が開く', after === before + 1, `${before}→${after}`);
    await faqBtn.click();
    await page.waitForTimeout(100);
    ok('tool: よくある質問が閉じる', (await page.locator('.fq p').count()) === before);

    // 料金の切り替え
    const priceText = async () => page.evaluate(() => (document.querySelector('#price') || document.body).innerText.slice(0, 2000));
    const p1 = await priceText();
    const monthBtn = page.locator('#price button', { hasText: '月' }).first();
    if (await monthBtn.count()) {
      await monthBtn.click();
      await page.waitForTimeout(120);
      const p2 = await priceText();
      ok('tool: 料金の年払い/月払いが切り替わる', p1 !== p2 && /1,237|4,375|7,375/.test(p2));
    } else ok('tool: 料金の切り替えボタンが見つかる', false);

    // 計算機
    const calcText = async () => page.evaluate(() => document.querySelector('#calc').innerText);
    const c1 = await calcText();
    const plus = page.locator('#calc button[aria-label="アカウント数を増やす"]');
    await plus.click();
    await page.waitForTimeout(120);
    const c2 = await calcText();
    ok('tool: 年間時間の計算機が動く', c1 !== c2);

    // レポートの例のタブ
    const tabs = page.locator('.rtabs button');
    const n = await tabs.count();
    const t1 = await page.evaluate(() => document.querySelector('#reports').innerText.slice(0, 600));
    await tabs.nth(Math.min(2, n - 1)).click();
    await page.waitForTimeout(120);
    const t2 = await page.evaluate(() => document.querySelector('#reports').innerText.slice(0, 600));
    ok('tool: レポート例のタブが切り替わる', n >= 3 && t1 !== t2, `タブ${n}個`);

    // アニメーション要素が作り直されていない（クリック後も同じ要素）
    const same = await page.evaluate(() => { const a = document.querySelector('.hero2'); a.__mark = 1; return true; });
    await faqBtn.click();
    await page.waitForTimeout(80);
    const kept = await page.evaluate(() => document.querySelector('.hero2').__mark === 1);
    ok('tool: 状態が変わってもファーストビューは作り直されない', same && kept);

    ok('tool: エラーなし', errors.length === 0, errors.join(' / '));
    await page.screenshot({ path: path.join(OUT, 'tool_1440.png') });
    await ctx.close();
  }
  {
    const { ctx, page, errors } = await open(browser, base, '/tool/', { width: 390, height: 844 });
    await page.waitForSelector('#dc-root[data-dc="live"]');
    await page.evaluate(() => { try { Object.defineProperty(navigator, 'share', { value: undefined, configurable: true }); } catch (e) {} });
    const share = page.locator('button.only-sp').first();
    await share.click();
    await page.waitForTimeout(300);
    const msg = await page.evaluate(() => document.body.innerText.match(/リンクをコピーしました。|PCで www\.ad-sheet\.com\/tool を開いてください。/));
    ok('tool(スマホ): 「PCに送る」でメッセージが出る', !!msg, msg && msg[0]);
    await page.waitForTimeout(2500);
    await page.screenshot({ path: path.join(OUT, 'tool_390.png') });
    ok('tool(スマホ): 横スクロールが出ない', (await page.evaluate(() => document.documentElement.scrollWidth)) <= 390);
    ok('tool(スマホ): エラーなし', errors.length === 0, errors.join(' / '));
    await ctx.close();
  }

  // ---- / (セカンドオピニオン) ------------------------------------------------
  const BK = BOOK ? '/shindan/' : '/inquiry/?type=shindan';
  for (const [W, H, name] of [[1440, 900, 'top'], [390, 664, 'top(スマホ)']]) {
    const { ctx, page, errors } = await open(browser, base, '/', { width: W, height: H });
    await page.waitForSelector('#dc-root[data-dc="live"]');
    await page.waitForTimeout(500);
    const muts = await page.evaluate(() => window.__muts);
    ok(`${name}: ハイドレーションでDOMを作り直していない`, muts === 0, `変化したノード ${muts}`);
    const tall = await page.evaluate(() => document.documentElement.scrollHeight);
    ok(`${name}: 長さが増えすぎていない`, tall < (W > 900 ? 11500 : 10400), `${tall}px・${(tall / H).toFixed(1)}画面`);
    ok(`${name}: 横スクロールが出ない`, (await page.evaluate(() => document.documentElement.scrollWidth)) <= W);
    const fold = await page.evaluate(() => { const r = document.querySelector('.acts .btn').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom)]; });
    ok(`${name}: 予約ボタンが1画面目に入っている`, fold[1] < H, fold.join('〜'));
    // 追従フッター：はじめは隠れていて、ボタンが見えなくなったら出る。中身は2つ
    const bar = () => page.evaluate(() => { const n = document.querySelector('.ftb'), r = n.getBoundingClientRect(); return { on: getComputedStyle(n).visibility === 'visible' && Math.abs(r.bottom - innerHeight) < 1.5, a: [...n.querySelectorAll('a')].map((e) => [e.querySelector('span').textContent, e.getAttribute('href')]) }; });
    const b0 = await bar();
    await page.evaluate(() => document.getElementById('s-problem').scrollIntoView());
    await page.waitForTimeout(700);
    const b1 = await bar();
    ok(`${name}: 追従フッターは、スクロールしたら出る`, !b0.on && b1.on);
    ok(`${name}: 追従フッターのボタンは2つ`, b1.a.length === 2 && b1.a[1][1] === BK && (b1.a[0][1] === '/inquiry/?type=soudan' || /^https:\/\/(lin\.ee|line\.me)\//.test(b1.a[0][1])), JSON.stringify(b1.a));
    // こんなこと、ありませんか
    const m0 = await page.locator('.ckm').textContent();
    await page.locator('.ck').nth(1).click();
    const m1 = await page.locator('.ckm').textContent();
    ok(`${name}: 当てはまるものを押すと、言葉が変わる`, m0 !== m1 && (await page.locator('.ck[aria-pressed=true]').count()) === 1, m1);
    // 下から出る「くわしく」：開く → ×／Esc／戻る で閉じる。位置は動かない
    for (const [i, id] of ['d-survey', 'd-case', 'd-check', 'd-adv', 'd-work'].entries()) {
      const btn = page.locator(`[data-sheet=${id}]`);
      await btn.scrollIntoViewIfNeeded(); await page.waitForTimeout(150);
      const y0 = await page.evaluate(() => scrollY);
      await btn.click(); await page.waitForTimeout(420);
      const st = await page.evaluate((q) => { const d = document.getElementById(q), b = d.querySelector('.shb'), r = d.getBoundingClientRect(); return { open: d.open, over: b.scrollWidth - b.clientWidth, in: r.left >= -1 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1, book: d.querySelector('.shf a').getAttribute('href') }; }, id);
      if (i % 3 === 0) await page.locator(`#${id} .shx`).click(); else if (i % 3 === 1) await page.keyboard.press('Escape'); else await page.goBack();
      await page.waitForTimeout(350);
      const cl = await page.evaluate((q) => ({ shut: !document.getElementById(q).open && document.documentElement.style.overflow === '', y: scrollY, path: location.pathname }), id);
      ok(`${name}: 「くわしく」${id} が開いて、${['×', 'Esc', '戻る'][i % 3]}で閉じる`, st.open && st.over <= 0 && st.in && st.book === BK && cl.shut && Math.abs(cl.y - y0) < 2 && cl.path === '/', JSON.stringify({ ...st, ...cl, y0 }));
    }
    // 料金の「くわしく」（スマホだけ）
    if (W < 900) { const pb = page.locator('.plb').first(); await pb.scrollIntoViewIfNeeded(); const v0 = await page.locator('.plx').first().isVisible(); await pb.click(); ok(`${name}: 料金の「くわしく」が開く`, !v0 && (await page.locator('.plx').first().isVisible())); } else ok(`${name}: 料金の中身は、はじめから見えている`, await page.locator('.plx').first().isVisible());
    // よくある質問
    const q = page.locator('.fqs details');
    await q.nth(1).locator('summary').click(); await page.waitForTimeout(120);
    const vis0 = await page.locator('.fqs details:visible').count();
    await page.locator('[data-allfaq]').click();
    const vis1 = await page.locator('.fqs details:visible').count();
    ok(`${name}: よくある質問が開く・ほかの質問も出る`, (await q.nth(1).getAttribute('open')) !== null && vis1 > vis0, `${vis0}→${vis1}問`);
    // 1分の動画
    const mv = await page.evaluate(() => { const v = document.querySelector('.mvf video'); return { pre: v.getAttribute('preload'), poster: v.getAttribute('poster'), src: v.getAttribute('src'), h264: v.canPlayType('video/mp4; codecs="avc1.640028"') }; });
    ok(`${name}: 動画は、見えるまで読み込まない`, mv.pre === 'none' && /\/top\/.*\.(webp|jpg)$/.test(mv.poster) && /\/top\/.*\.mp4$/.test(mv.src), JSON.stringify(mv));
    if (mv.h264) {
      await page.evaluate(() => document.querySelector('.mvf').scrollIntoView({ block: 'center' }));
      await page.waitForFunction(() => document.querySelector('.mvf video').currentTime > 0.6, null, { timeout: 15000 }).catch(() => {});
      const p1 = await page.evaluate(() => { const v = document.querySelector('.mvf video'); return { t: v.currentTime, muted: v.muted, paused: v.paused, len: v.duration, need: +document.querySelector('.mvc').dataset.len }; });
      ok(`${name}: 見えたら、音なしで流れる`, p1.t > 0.5 && p1.muted && !p1.paused && Math.abs(p1.len - p1.need) < 0.4, JSON.stringify(p1));
      await page.evaluate(() => document.querySelector('.mvc').scrollIntoView({ block: 'center' })); await page.waitForTimeout(200);
      await page.locator('.mvc button').nth(4).click(); await page.waitForTimeout(700);
      const p2 = await page.evaluate(() => ({ t: document.querySelector('.mvf video').currentTime, name: document.querySelector('.mvt b').textContent, to: document.querySelector('.mvt a').getAttribute('href'), cur: document.querySelectorAll('.mvc [aria-current]').length }));
      ok(`${name}: 場面を押すと、そこへ飛ぶ`, p2.t >= 34 && p2.t < 37 && p2.to === '#s-check' && p2.cur === 1, JSON.stringify(p2));
      await page.locator('.mvs').click(); ok(`${name}: 音のボタン`, !(await page.evaluate(() => document.querySelector('.mvf video').muted)) && (await page.locator('.mvs').getAttribute('aria-pressed')) === 'true');
      await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(500);
      ok(`${name}: 見えなくなったら止まる`, await page.evaluate(() => document.querySelector('.mvf video').paused));
      await page.evaluate(() => { const v = document.querySelector('.mvf video'); document.querySelector('.mvf').scrollIntoView({ block: 'center' }); v.currentTime = v.duration - 0.6; });
      await page.waitForSelector('.mvf.end', { timeout: 8000 }).catch(() => {});
      const p3 = await page.evaluate(() => { const g = document.querySelector('.mvgo'), r = g.getBoundingClientRect(); return { end: document.querySelector('.mvf').classList.contains('end'), href: g.getAttribute('href'), w: Math.round(r.width), h: Math.round(r.height), again: document.querySelector('.mvre').offsetParent !== null }; });
      ok(`${name}: 終わったら、予約ボタンと「もう一度見る」が出る`, p3.end && p3.href === BK && p3.w > 200 && p3.h > 44 && p3.again, JSON.stringify(p3));
      await page.screenshot({ path: path.join(OUT, `top_movie_${W}.png`) });
      await page.locator('.mvre').click(); await page.waitForTimeout(500);
      ok(`${name}: もう一度見る`, await page.evaluate(() => { const v = document.querySelector('.mvf video'); return !v.paused && v.currentTime < 3; }));
    } else ok(`${name}: このブラウザは動画を再生できないので、流れるかは別に確認`, true);
    // リンクと言葉
    const hrefs = await page.evaluate(() => [...document.querySelectorAll('a')].map((a) => a.getAttribute('href')));
    ok(`${name}: 予約ボタンの行き先`, hrefs.filter((h) => h === BK).length === 10 && !hrefs.includes(BOOK ? '/inquiry/?type=shindan' : '/shindan/'), `${hrefs.filter((h) => h === BK).length}か所 ${BK}`);
    ok(`${name}: LinkedInのURLが本人のもの`, hrefs.filter((h) => h && h.includes('linkedin.com/in/')).length === 1);
    ok(`${name}: 下の帯と、別ページへのリンク`, ['/tokusho/', '/privacy/', '/tool/', '/check/', '/lp/car/', '/samples/'].every((u) => hrefs.includes(u)) && !hrefs.some((h) => /_blob|#s-line|claude|dc\.html/.test(h || '')));
    const tx = await page.evaluate(() => document.body.textContent);
    ok(`${name}: 出してはいけない言葉がない`, !/要確認|undefined|\{\{|%[A-Z]+/.test(tx) && !NGW.some((w) => tx.includes(w)));
    ok(`${name}: エラーなし`, errors.length === 0, errors.join(' / '));
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT, `top_${W}.png`) });
    await ctx.close();
  }
  // ---- /check/（自分で見る） ------------------------------------------------
  {
    const { ctx, page, errors } = await open(browser, base, '/check/', { width: 390, height: 664 });
    await page.waitForSelector('#dc-root[data-dc="live"]'); await page.waitForTimeout(400);
    const d = page.locator('.ac'); const n = await d.count(), o0 = await page.locator('.ac[open]').count();
    for (let i = 1; i < n; i++) await d.nth(i).locator('summary').click();
    ok('check: 4つの画面が開く', n === 4 && o0 === 1 && (await page.locator('.ac[open]').count()) === 4);
    const hrefs = await page.evaluate(() => [...document.querySelectorAll('a')].map((a) => a.getAttribute('href')));
    ok('check: リンク', hrefs.includes('/') && hrefs.includes(BK) && hrefs.includes('/inquiry/?type=soudan') && !hrefs.some((h) => /^#k-|_blob|claude|dc\.html/.test(h || '')), JSON.stringify([...new Set(hrefs)]));
    ok('check: 横スクロールが出ない', (await page.evaluate(() => document.documentElement.scrollWidth)) <= 390);
    ok('check: エラーなし', errors.length === 0, errors.join(' / '));
    await ctx.close();
  }
  // JSなしでも中身が見える（SSR）：HTMLそのものに本文が入っているか
  for (const [f, name] of [['index.html', 'top'], ['check/index.html', 'check'], ['tool/index.html', 'tool']]) {
    const html = fs.readFileSync(path.join(DIST, f), 'utf8');
    const root = html.slice(html.indexOf('<div id="dc-root"'), html.indexOf('<script src="/assets/js/dc-lite.js'));
    const text = root.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, '');
    ok(`${name}: JSなしでも本文が出る（検索エンジン向け）`, text.length > (name === 'check' ? 900 : 3000), `${text.length}文字`);
  }

  // ---- 移したページ ---------------------------------------------------------
  for (const [url, name] of [['/tos/', 'tos'], ['/privacy/', 'privacy'], ['/tokusho/', 'tokusho'], ['/faq/', 'faq'], ['/how-to-use/', 'how'], [BOOK ? '/inquiry/?type=soudan' : '/inquiry/?type=shindan', 'inquiry'], ...(BOOK ? [['/shindan/', 'shindan'], ['/inquiry/?type=shindan&from=car', 'goto']] : []), ['/nai-page', '404']]) {
    for (const w of [390, 1280]) {
      const { ctx, page, errors } = await open(browser, base, url, { width: w, height: 900 });
      await page.waitForTimeout(300);
      if (w === 390) ok(`${name}: 横スクロールが出ない`, (await page.evaluate(() => document.documentElement.scrollWidth)) <= 390);
      if (name === 'inquiry' && w === 390) {
        ok('inquiry: 案内が出る', await page.locator(BOOK ? '#soudan' : '#shindan').isVisible());
        const src = await page.getAttribute('#gform', 'src');
        ok('inquiry: フォームに予約用の内容が入る', /other_option_response=/.test(src) && /entry\.1665734970=/.test(src));
      }
      if (name === 'goto' && w === 390) ok('inquiry: 無料診断で来た人は予約ページへ移る', new URL(page.url()).pathname + new URL(page.url()).search === '/shindan/?from=car' && (await page.locator('#back').getAttribute('href')) === '/lp/car/', page.url());
      if (name === 'shindan' && w === 390) ok('shindan: 日時を選ぶ所が1画面目に入る', (await page.locator('#cal').boundingBox()).y < 420);
      ok(`${name}(${w}): エラーなし`, errors.length === 0, errors.join(' / '));
      await page.screenshot({ path: path.join(OUT, `${name}_${w}.png`), fullPage: w === 390 && ['tokusho', 'inquiry', '404'].includes(name) });
      await ctx.close();
    }
  }
  {
    const { ctx, page } = await open(browser, base, '/%E3%83%9B%E3%83%BC%E3%83%A0', { width: 800, height: 600 });
    await page.waitForTimeout(500);
    ok('旧ホームURLは /tool/ へ移動', page.url().endsWith('/tool/'), page.url());
    await ctx.close();
  }

  await browser.close();
  srv.close();
  console.log(results.join('\n'));
  if (results.some((r) => r.startsWith('NG'))) process.exitCode = 1;
})().catch((e) => { console.error(e); process.exit(1); });
