// LINEのメニュー画像を書き出す： node render.mjs
//   → out/menu.jpg（2500×1686、1MB以下）と、out/menu_phone.png（トーク画面での見え方のイメージ）
import { createRequire } from 'module'; import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url'; import { execFileSync } from 'child_process';
const require = createRequire('/opt/npm-tools/node_modules/'); const { chromium } = require('playwright');
const D = path.dirname(fileURLToPath(import.meta.url)), O = path.join(D, 'out'); fs.mkdirSync(O, { recursive: true });
// 1本目の動画の表紙（1秒目）を、見え方のイメージに使う
const mp4 = process.env.MP4 || '/mnt/user-data/outputs/LINE動画_管理画面の見る場所5つ.mp4';
if (fs.existsSync(mp4)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '1', '-i', mp4, '-frames:v', '1', '-vf', 'scale=540:-2:in_color_matrix=bt709:in_range=tv,format=rgb24', '-q:v', '3', path.join(D, 'cover1.jpg')]);
const b = await chromium.launch();
const shot = async (q, w, h, k, f, o) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k }); const er = []; p.on('pageerror', (e) => er.push(String(e))); await p.goto('file://' + D + '/menu.html' + q); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const over = await p.evaluate(() => [...document.querySelectorAll('.b div,.t')].flatMap((c) => { const R = c.getBoundingClientRect(); return [...c.querySelectorAll('h1,h2,p,.k')].filter((e) => { const g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(); return r.right > R.right - 8 || r.left < R.left + 6 || r.bottom > R.bottom - 6; }).map((e) => e.textContent.trim()); }));
  if (er.length || over.length) console.log(q || 'menu', 'エラー', er, 'はみ出し', over); await p.screenshot({ path: path.join(O, f), ...o }); await p.close(); };
await shot('', 1250, 843, 2, 'menu.jpg', { type: 'jpeg', quality: 90 });
await shot('?phone', 390, 800, 3, 'menu_phone.png', {});
await b.close();
console.log('menu.jpg', Math.round(fs.statSync(path.join(O, 'menu.jpg')).size / 1024) + 'KB');
