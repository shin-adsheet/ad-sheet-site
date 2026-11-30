// サンプルLPの操作テスト:  node smp_test.js
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const DIST = path.join(__dirname, 'dist');
const srv = http.createServer((req, res) => { let p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIST, p); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; } const t = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.mp4': 'video/mp4' }[path.extname(f)] || 'application/octet-stream'; res.writeHead(200, { 'content-type': t }); fs.createReadStream(f).pipe(res); });

const results = [];
const ok = (name, cond, extra) => { results.push([cond ? 'OK ' : 'NG ', name, extra || '']); };
const txt = (page, sel) => page.locator(sel).first().innerText().catch(() => '');

const TESTS = {
  async dealer(p) {
    const fv0 = await p.locator('img').first().getAttribute('src');
    await p.locator('.cbtn').nth(1).click(); await p.waitForTimeout(900);
    ok('dealer 色の切り替え', (await p.locator('.cbtn').nth(1).getAttribute('aria-pressed')) === 'true');
    const m0 = await txt(p, '#pay'); await p.locator('#down').fill('100'); await p.locator('#down').dispatchEvent('input'); await p.waitForTimeout(200);
    const m1 = await txt(p, '#pay');
    ok('dealer 支払いシミュレーター', m0 !== m1);
    await p.locator('.pt3').nth(2).click(); await p.waitForTimeout(120);
    ok('dealer 3Dの見どころ', (await p.locator('.pt3').nth(2).getAttribute('aria-pressed')) === 'true' && /4.9m/.test(await txt(p, '.ptinfo')));
    await p.locator('.dn button').nth(1).click(); await p.waitForTimeout(120);
    ok('dealer 夜に切り替え', (await p.locator('#spin').getAttribute('class')).includes('night'));
    ok('dealer 日付前は時間を出さない', (await p.locator('.slot').count()) === 0 && (await p.locator('.pickhint').count()) === 1);
    await p.locator('.day:not([disabled])').first().click(); await p.waitForTimeout(150);
    await p.locator('.slot:not([disabled])').first().click(); await p.waitForTimeout(150);
    await p.locator('button[type=submit]').click(); await p.waitForTimeout(150);
    ok('dealer 未入力はエラー', (await p.locator('.err').count()) > 0);
    await p.locator('#nm').fill('テスト 太郎'); await p.locator('#tel').fill('090-1234-5678'); await p.waitForTimeout(100);
    await p.locator('button[type=submit]').click(); await p.waitForTimeout(250);
    ok('dealer 予約→完了表示', (await p.locator('.done').count()) === 1);
  },
  async clinic(p) {
    await p.locator('.ck').nth(0).click(); await p.locator('.ck').nth(2).click(); await p.waitForTimeout(150);
    ok('clinic セルフチェックの数', (await p.locator('.ck[aria-pressed=true]').count()) === 2 && (await txt(p, '.gauge .v')).startsWith('2'));
    await p.locator('.zn').nth(1).click(); await p.waitForTimeout(150);
    ok('clinic 3Dの場所の切り替え', (await p.locator('.zn').nth(1).getAttribute('aria-pressed')) === 'true' && /頭頂部/.test(await txt(p, '.zinfo')));
    const t0 = await txt(p, '#cost'); await p.locator('.opt').nth(2).click(); await p.waitForTimeout(150); const t1 = await txt(p, '#cost');
    ok('clinic 費用シミュレーター', t0 !== t1);
    ok('clinic 日付前は案内', (await p.locator('.tgn.pick').count()) === 1);
    await p.locator('.day:not([disabled])').first().click(); await p.waitForTimeout(150);
    await p.locator('.times button:not([disabled])').first().click(); await p.waitForTimeout(150);
    await p.locator('#cnm').fill('テスト 太郎'); await p.locator('#ctel').fill('０９０１２３４５６７８');
    await p.locator('button[type=submit]').click(); await p.waitForTimeout(150);
    ok('clinic 同意なしでは送れない', (await p.locator('.done').count()) === 0);
    await p.locator('input[type=checkbox]').check(); await p.locator('button[type=submit]').click(); await p.waitForTimeout(250);
    ok('clinic 予約→完了表示（全角の電話番号も可）', (await p.locator('.done').count()) === 1);
  },
  async ec(p) {
    await p.locator('.fbtn button').nth(1).click(); await p.waitForTimeout(120);
    ok('ec 3Dの層を選ぶ', /アーチ/.test(await txt(p, '.fpanel h3')));
    await p.locator('.gbtn').click(); await p.waitForTimeout(120);
    ok('ec 着地の流れ', /着地の流れ/.test(await txt(p, '.fpanel h3')));
    const s0 = await txt(p, '#size'); await p.locator('#len').fill('290'); await p.locator('#len').dispatchEvent('input'); await p.waitForTimeout(150);
    const s1 = await txt(p, '#size'); ok('ec サイズ診断', s0 !== s1 && /XL/.test(s1), s1.slice(0, 40).replace(/\n/g, ' '));
    await p.locator('.sz').nth(2).click(); await p.locator('.set').nth(1).click(); await p.waitForTimeout(150);
    const tot = await txt(p, '#buy'); ok('ec 2足セット・送料無料', /送料\s*0円|無料/.test(tot), (tot.match(/お支払い合計[^\n]*\n?[^\n]*/) || [''])[0].replace(/\n/g, ' '));
    await p.getByText('注文内容を確認する').click(); await p.waitForTimeout(250);
    const md = await p.locator('[role=dialog]').first().innerText().catch(() => '');
    ok('ec 最終確認画面（数量・合計・支払い・お届け・返品・定期の有無）', ['数量', 'お支払い合計', 'お支払い', 'お届け', '返品', '定期購入'].every((k) => md.includes(k)), md.length + '文字');
    await p.getByText('この内容で注文を確定する').click(); await p.waitForTimeout(250);
    ok('ec 確定→完了表示', (await p.locator('.done').count()) === 1);
  },
  async moving(p) {
    const r0 = await txt(p, '#sim'); await p.locator('.it').nth(2).click(); await p.locator('.it').nth(4).click(); await p.locator('.it').nth(6).click(); await p.waitForTimeout(150);
    const r1 = await txt(p, '#sim'); ok('moving 荷物でトラックと料金が変わる', r0 !== r1 && /%/.test(await txt(p, '.lbar')));
    await p.getByText('次へ進む').click(); await p.waitForTimeout(150);
    ok('moving 未選択はエラー', (await p.locator('.err').count()) > 0);
    await p.locator('#mo').selectOption({ index: 2 }); await p.locator('#pp').selectOption({ index: 1 }); await p.getByText('次へ進む').click(); await p.waitForTimeout(150);
    await p.locator('#fr').selectOption({ index: 3 }); await p.locator('#to').selectOption({ index: 4 }); await p.getByText('次へ進む').click(); await p.waitForTimeout(150);
    await p.locator('#enm').fill('テスト 太郎'); await p.locator('#etel').fill('0312345678');
    await p.locator('#estimate button').filter({ hasNotText: '戻る' }).last().click(); await p.waitForTimeout(250);
    ok('moving 3ステップ→完了表示', (await p.locator('.done').count()) === 1);
  },
  async recruit(p) {
    for (let i = 0; i < 3; i++) { await p.locator('.qa').first().click(); await p.waitForTimeout(150); }
    const r = await txt(p, '.qr h3'); ok('recruit 診断の結果', r.length > 0, r);
    await p.locator('.zb button').nth(2).click(); await p.waitForTimeout(120);
    ok('recruit 3Dの職場を選ぶ', /部品/.test(await txt(p, '.zinf')));
    await p.locator('.dnt button').nth(1).click(); await p.waitForTimeout(120);
    ok('recruit 夜勤に切り替え', (await p.locator('.wh3').getAttribute('class')).includes('night'));
    await p.locator('.dnt button').nth(0).click(); await p.waitForTimeout(120);
    const m0 = await txt(p, '.pout'); await p.locator('.sw').click(); await p.waitForTimeout(150); const m1 = await txt(p, '.pout');
    ok('recruit 夜勤で月収の目安が増える', m0 !== m1);
    await p.locator('.fc').nth(1).click(); await p.waitForTimeout(150);
    ok('recruit 寮ありで絞り込み', (await p.locator('.job').count()) === 2, (await p.locator('.job').count()) + '件');
    await p.locator('.fc').nth(0).click(); await p.waitForTimeout(150);
    ok('recruit 0件の案内', (await p.locator('.empty').count()) === 1);
    await p.getByText('この内容で応募する').click(); await p.waitForTimeout(150);
    ok('recruit 未入力はエラー', (await p.locator('.err').count()) === 1);
    await p.locator('.tg').nth(0).click(); await p.locator('#rnm').fill('テスト'); await p.locator('#rtel').fill('080-1111-2222');
    await p.getByText('この内容で応募する').click(); await p.waitForTimeout(250);
    ok('recruit 応募→完了表示', (await p.locator('.done').count()) === 1);
  }
};

srv.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${srv.address().port}`;
  const b = await chromium.launch();
  for (const slug of Object.keys(TESTS)) {
    for (const w of [390, 1440]) {
      const page = await b.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 } });
      const errs = [];
      page.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
      page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
      await page.route('**/*', (r) => (r.request().url().startsWith(base) && !/lp3d\./.test(r.request().url()) ? r.continue() : r.abort()));
      await page.goto(base + '/samples/' + slug + '/', { waitUntil: 'load' });
      await page.waitForTimeout(600);
      if (w === 390) { try { await TESTS[slug](page); } catch (e) { ok(slug + ' テスト中の例外', false, String(e).split('\n')[0].slice(0, 200)); } }
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      ok(`${slug} ${w}px 横はみ出しなし`, ov <= 0, ov > 0 ? ov + 'px' : '');
      const real = errs.filter((e) => !/ERR_FAILED|net::|Failed to load resource/.test(e));
      ok(`${slug} ${w}px JSエラーなし`, real.length === 0, real.join(' | '));
      await page.close();
    }
  }
  await b.close(); srv.close();
  for (const r of results) console.log(r.join(' '));
  console.log('NG', results.filter((r) => r[0].startsWith('NG')).length, '/', results.length);
});
