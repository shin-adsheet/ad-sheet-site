// サンプルLPの操作テスト:  node smp_test.js
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright'); const { routeFonts } = require('./fonts_local.js');
const DIST = path.join(__dirname, 'dist');
const srv = http.createServer((req, res) => { let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; } const t = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4' }[path.extname(f)] || 'application/octet-stream'; res.writeHead(200, { 'content-type': t }); fs.createReadStream(f).pipe(res); });

const results = [];
const ok = (name, cond, extra) => { results.push([cond ? 'OK ' : 'NG ', name, extra || '']); };
const txt = (page, sel) => page.locator(sel).first().innerText().catch(() => '');

const press = (p, sel, n) => p.locator(sel).nth(n || 0).getAttribute('aria-pressed');
const vis = (p, sel) => p.locator(sel).filter({ visible: true }).count();

const TESTS = {
  async dealer(p) {
    await p.locator('.cbtn').nth(1).click(); await p.waitForTimeout(500);
    ok('dealer 色の切り替え', (await press(p, '.cbtn', 1)) === 'true');
    await p.locator('.vb button').nth(2).click(); await p.waitForTimeout(300); ok('dealer 見る向きの切り替え', (await press(p, '.vb button', 2)) === 'true');
    const m0 = await txt(p, '#pay'); await p.locator('#down').fill('100'); await p.locator('#down').dispatchEvent('input'); await p.waitForTimeout(200); const m1 = await txt(p, '#pay'); ok('dealer 頭金で月々が変わる', m0 !== m1);
    await p.locator('.gd').nth(1).click(); await p.waitForTimeout(200); ok('dealer グレードで月々が変わる', (await txt(p, '#pay')) !== m1);
    ok('dealer 支払いの条件が出ている', ['実質年率', 'お支払い総額', '回数・期間', '割賦手数料'].every((k) => m1.includes(k)), (m1.match(/実質年率[^\n]*\n?[^\n]*/) || [''])[0].replace(/\n/g, ' '));
    await p.locator('.crs').nth(1).click(); await p.waitForTimeout(200); ok('dealer 試乗コースの切り替え', (await press(p, '.crs', 1)) === 'true');
    ok('dealer 日付前は時間を出さない', (await p.locator('.slot').count()) === 0 && (await p.locator('.pickhint').count()) === 1);
    await p.locator('.dy:not([disabled])').first().click(); await p.waitForTimeout(150); await p.locator('.slot:not([disabled])').first().click(); await p.waitForTimeout(150);
    const send = p.locator('#book button').filter({ hasText: /予約|申し込/ }).last(); await send.click(); await p.waitForTimeout(150); ok('dealer 未入力はエラー', (await p.locator('.err').count()) > 0);
    await p.locator('#nm').fill('テスト 太郎'); await p.locator('#tel').fill('090-1234-5678'); await p.waitForTimeout(100); await send.click(); await p.waitForTimeout(250); ok('dealer 予約→完了表示', (await p.locator('.done').count()) === 1);
    await p.locator('.fqb').nth(1).click(); await p.waitForTimeout(100); ok('dealer 質問が開く', (await p.locator('.fqb').nth(1).getAttribute('aria-expanded')) === 'true');
  },
  async clinic(p) {
    await p.locator('.zn').nth(1).click(); await p.waitForTimeout(200); ok('clinic 場所の切り替え', (await press(p, '.zn', 1)) === 'true');
    const th = p.locator('.thin').first(); await th.click(); await p.waitForTimeout(200); ok('clinic 毛の一生の切り替え', !!(await th.getAttribute('aria-pressed')));
    const t0 = await txt(p, '#cost'); await p.locator('.opt').nth(2).click(); await p.waitForTimeout(150); const t1 = await txt(p, '#cost'); ok('clinic 費用が変わる', t0 !== t1); ok('clinic 自由診療の注意書き', ['副作用', '自由診療'].every((k) => t1.includes(k)));
    ok('clinic 日付前は案内', (await p.locator('.tgn.pick').count()) === 1);
    await p.locator('.day:not([disabled])').first().click(); await p.waitForTimeout(150); await p.locator('.times button:not([disabled])').first().click(); await p.waitForTimeout(150);
    await p.locator('#cnm').fill('テスト 太郎'); await p.locator('#ctel').fill('０９０１２３４５６７８'); const send = p.locator('#book button').filter({ hasText: /予約|申し込/ }).last(); await send.click(); await p.waitForTimeout(150);
    ok('clinic 同意なしでは送れない', (await p.locator('.done').count()) === 0); await p.locator('input[type=checkbox]').first().check(); await send.click(); await p.waitForTimeout(250); ok('clinic 予約→完了表示（全角の電話番号も可）', (await p.locator('.done').count()) === 1);
  },
  async ec(p) {
    const s0 = await txt(p, '#size'); await p.locator('#len').fill('290'); await p.locator('#len').dispatchEvent('input'); await p.waitForTimeout(150); const s1 = await txt(p, '#size'); ok('ec 足の長さでサイズが変わる', s0 !== s1 && /XL/.test(s1)); ok('ec 選んだサイズが購入欄に入る', (await press(p, '.sz1', 3)) === 'true');
    await p.locator('.gal .t button').nth(1).click(); await p.waitForTimeout(150); ok('ec 写真の切り替え', (await press(p, '.gal .t button', 1)) === 'true');
    await p.locator('.sz1').nth(2).click(); await p.locator('.set').nth(1).click(); await p.waitForTimeout(150); const tot = await txt(p, '#buy'); ok('ec 2足セット・送料無料', /無料/.test(tot) && /8,960円/.test(tot));
    await p.locator('.qt button').nth(1).click(); await p.waitForTimeout(100); ok('ec 数量で合計が変わる', /17,920/.test(await txt(p, '.tt')));
    await p.getByText('注文内容を確認する').click(); await p.waitForTimeout(250); const md = await txt(p, '[role=dialog]'); ok('ec 最終確認画面（数量・合計・支払い・お届け・返品・定期の有無）', ['数量', 'お支払い合計', 'お支払い', 'お届け', '返品', '定期購入'].every((k) => md.includes(k)));
    await p.getByText('この内容で注文を確定する').click(); await p.waitForTimeout(250); ok('ec 確定→完了表示', (await p.locator('.done').count()) === 1);
  },
  async moving(p, w) {
    const price = () => txt(p, '.est .pr'); if (w > 860 && (await p.locator('.lst.cz').count())) await p.locator('.lst .op').click(); await p.waitForTimeout(150);
    const r0 = await price(), T = ['冷蔵庫', '洗濯機', 'ベッド', 'ソファ', 'ダイニングセット', '本棚']; for (const t of T) { const b = p.locator('.lst button', { hasText: t }).first(); if ((await b.getAttribute('aria-pressed')) !== 'true') { await b.scrollIntoViewIfNeeded(); await b.click(); await p.waitForTimeout(60); } }
    const r1 = await price(); ok('moving 荷物で料金とトラックが変わる', r0 !== r1, (await txt(p, '.tk + p')).replace(/\n/g, ' ')); await p.locator('#bx').fill('50'); await p.locator('#bx').dispatchEvent('input'); await p.waitForTimeout(150); ok('moving 段ボールの数', /50箱/.test(await txt(p, '.est')));
    const r2 = await price(); await p.locator('.sg button').nth(2).click(); await p.waitForTimeout(120); ok('moving 距離で料金が変わる', (await price()) !== r2); const r3 = await price(); await p.locator('.stk button').nth(2).click(); await p.waitForTimeout(150); ok('moving 3月にすると料金が変わる', (await price()) !== r3 && /3月/.test(await txt(p, '.sei')));
    await p.locator('.tb button').nth(2).click(); await p.waitForTimeout(150); ok('moving プランの切り替え', (await press(p, '.tb button', 2)) === 'true' && /6/.test(await txt(p, '.wh .bi'))); ok('moving 選んだ荷物が見積もりに入る', /冷蔵庫/.test(await txt(p, '.sm')) && /おまかせ/.test(await txt(p, '.sm')));
    const nx = p.locator('.nv .btn'); await nx.click(); await p.waitForTimeout(150); ok('moving 未選択はエラー', (await p.locator('.err').count()) > 0);
    await p.locator('#mo').selectOption({ index: 2 }); await p.locator('#pp').selectOption({ index: 1 }); await nx.click(); await p.waitForTimeout(150); await p.locator('#fr').selectOption({ index: 3 }); await p.locator('#to').selectOption({ index: 4 }); await nx.click(); await p.waitForTimeout(150); await p.locator('#enm').fill('テスト 太郎'); await p.locator('#etel').fill('0312345678'); await nx.click(); await p.waitForTimeout(250); ok('moving 3ステップ→完了表示', (await p.locator('.done').count()) === 1);
  },
  async recruit(p, w, gl) {
    await p.locator('.btn', { hasText: '体験をはじめる' }).filter({ visible: true }).first().click(); await p.waitForTimeout(250); ok('recruit 体験が始まる', (await p.locator('.sl li').count()) === 3);
    const cell = (k) => 'ABC'.indexOf(k[0]) * 4 + (+k[2]) - 1, tap = async (i) => { if (!gl) { await p.locator('.bins button').nth(i).click(); return; } const q = await p.evaluate((i) => { const s = window.__lp3dStages[0]; s.render(); s.camera.updateMatrixWorld(); const v = s.camera.position.clone().set(-0.81 + (i % 4) * 0.54, 1.44 - Math.floor(i / 4) * 0.5 + 0.18, -0.72), u = s.project(v), r = s.canvas.getBoundingClientRect(); return { x: r.left + u.x, y: r.top + u.y }; }, i); await p.mouse.click(q.x, q.y); };
    const ks = await p.locator('.sl li .c').allInnerTexts(); const wrong = [0, 1, 2, 3, 4, 5].find((i) => !ks.map(cell).includes(i)); await tap(wrong); await p.waitForTimeout(80); ok('recruit ちがう棚では点が入らない', /0点/.test(await txt(p, '.sl .h')));
    for (const k of ks) { await tap(cell(k)); await p.waitForTimeout(90); } ok('recruit 3点そろえると点が入る', /3点/.test(await txt(p, '.sl .h')), (await txt(p, '.sl .h')).replace(/\n/g, ' ')); await p.waitForTimeout(800); ok('recruit 次の伝票が出る', /No\.002/.test(await txt(p, '.sl .h')));
    const m0 = await txt(p, '.ms'); await p.locator('.nt').click(); await p.waitForTimeout(120); const m1 = await txt(p, '.ms'); ok('recruit 夜勤で支給合計が増える', m0 !== m1); await p.locator('.wk button').nth(5).click(); await p.waitForTimeout(100); ok('recruit 週5日まで', /週5日まで/.test(await txt(p, '#pay'))); await p.locator('.wk button').nth(0).click(); await p.waitForTimeout(100); ok('recruit 曜日で日数が変わる', /週4日/.test(await txt(p, '#pay')));
    await p.locator('.fl button').nth(1).click(); await p.waitForTimeout(150); ok('recruit 寮ありで絞り込み', (await p.locator('.ls li.no').count()) === 2, (await p.locator('.ls li.no').count()) + '件をたたむ'); await p.locator('.fl button').nth(1).click(); await p.waitForTimeout(600); await p.locator('.kp').nth(0).click(); await p.waitForTimeout(100); ok('recruit 気になる仕事が応募欄に入る', (await press(p, '.ws button', 0)) === 'true');
    await p.locator('.ch button').nth(1).click(); await p.waitForTimeout(1300); ok('recruit 質問すると答えが返る', /ピアスを外して/.test(await txt(p, '.lgz')));
    await p.getByText('この内容で応募する').click(); await p.waitForTimeout(150); ok('recruit 未入力はエラー', (await p.locator('.err').count()) === 1); await p.locator('#rnm').fill('テスト'); await p.locator('#rtel').fill('080-1111-2222'); await p.getByText('この内容で応募する').click(); await p.waitForTimeout(250); ok('recruit 応募→完了表示', (await p.locator('.done').count()) === 1);
  }
};

srv.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${srv.address().port}`; const only = process.argv.slice(2);
  for (const gl of [false, true]) {
    const b = await chromium.launch({ args: gl ? ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : [] });
    for (const slug of Object.keys(TESTS)) { if (only.length && !only.includes(slug)) continue;
      for (const w of [390, 1440]) {
        const page = await b.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 } }); const errs = []; const n0 = results.length;
        page.on('pageerror', (e) => errs.push(String(e).slice(0, 160))); page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
        await page.addInitScript(() => { window.__T = true; }); await page.route('**/*', (r) => (r.request().url().startsWith(base) && (gl || !/3d\.[0-9a-f]+\.js/.test(r.request().url())) ? r.continue() : r.abort())); await routeFonts(page);
        await page.goto(base + '/samples/' + slug + '/', { waitUntil: 'load' }); await page.waitForTimeout(gl ? 1500 : 900);
        if (gl) { const on = await page.waitForFunction(() => (window.__lp3dStages || []).length > 0, null, { timeout: 25000 }).then(() => true).catch(() => false); ok(`${slug} 3Dが始まる`, on); await page.waitForTimeout(500); }
        try { await TESTS[slug](page, w, gl); } catch (e) { ok(slug + ' テスト中の例外', false, String(e).split('\n').slice(0, 3).join(' ').slice(0, 300)); }
        const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); ok(`${slug} 横はみ出しなし`, ov <= 0, ov > 0 ? ov + 'px' : '');
        const real = errs.filter((e) => !/ERR_FAILED|net::|Failed to load resource/.test(e)); ok(`${slug} JSエラーなし`, real.length === 0, real.join(' | ')); for (let i = n0; i < results.length; i++) results[i][1] = `[${w}px ${gl ? '3Dあり' : '3Dなし'}] ` + results[i][1]; await page.close();
      }
    }
    await b.close();
  }
  srv.close(); const ng = results.filter((r) => r[0].startsWith('NG')); for (const r of (process.env.V ? results : ng)) console.log(r.join(' ')); console.log('NG', ng.length, '/', results.length);
});
