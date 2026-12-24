// 動画のあとに送る「保存版」の画像を書き出す： node cards_long.mjs   → out/card2.jpg（採点シート） out/card3.jpg（代理店に聞くこと） out/card4.jpg（外掛け・内掛け 早見表）
import { createRequire } from 'module'; const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright'); import path from 'path'; import { fileURLToPath } from 'url'; const D = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch(); for (const [n, id, k, dt] of [[2, 'k1', 42, 1], [3, 'e2', 33, 2]]) {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.goto('file://' + D + `/index${n}.html`); await p.evaluate(() => window.READY);
  await p.evaluate(([id, k, dt]) => { seek(TALK[k].t + dt); for (const q of ['#talk', '#fx', '#tabs', '#cur']) document.querySelector(q).style.visibility = 'hidden'; add('#' + id, `<div class="abs w9" style="left:0;right:0;top:1424px;display:flex;align-items:center;justify-content:center;gap:20px;color:#fff;font-size:42px">${RING(72)}しんのWeb広告セカンドオピニオン</div>`); }, [id, k, dt]);
  await p.waitForTimeout(150); await p.screenshot({ path: D + `/out/card${n}.jpg`, type: 'jpeg', quality: 93, clip: { x: 0, y: 78, width: 1080, height: 1470 } }); await p.close(); }
{ const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.goto('file://' + D + '/index4.html'); await p.evaluate(() => window.READY); // 番外編の早見表 → out/card4.jpg
  await p.evaluate(() => { seek(900.5); for (const q of ['#talk', '#fx', '#tabs', '#cur']) document.querySelector(q).style.visibility = 'hidden'; }); await p.waitForTimeout(150); await p.screenshot({ path: D + '/out/card4.jpg', type: 'jpeg', quality: 93, clip: { x: 0, y: 0, width: 1080, height: 1920 } }); await p.close(); }
await b.close();
