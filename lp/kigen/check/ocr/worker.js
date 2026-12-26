/* 画像の中の文字を読む部分。ブラウザの中だけで動き、画像はどこにも送らない。
   見つける・読むモデルは PP-OCRv5 mobile（Apache License 2.0）、動かす部品は ONNX Runtime Web（MIT License） */
import * as ort from './ort.js';

let det, rec, dict, ready;

async function load(all) {
  let got = 0;
  const one = async name => {
    const r = await fetch(new URL(name, import.meta.url)); if (!r.ok) throw new Error(name + ' ' + r.status);
    const rd = r.body.getReader(), c = [];
    for (;;) { const { done, value } = await rd.read(); if (done) break; c.push(value); got += value.length; postMessage({ type: 'load', got, all }); }
    return new Blob(c);
  };
  // parts.wasm は入れ物。中に、gzip した3つの部品（ort・det・rec）が入っている
  const [p, t] = await Promise.all(['parts.wasm', 'dict.txt'].map(one)), box = await WebAssembly.compile(await p.arrayBuffer());
  const open = name => new Response(new Blob(WebAssembly.Module.customSections(box, name)).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = await open('ort'); ort.env.logLevel = 'error';
  const opt = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
  det = await ort.InferenceSession.create(new Uint8Array(await open('det')), opt);
  rec = await ort.InferenceSession.create(new Uint8Array(await open('rec')), opt);
  dict = [''].concat((await t.text()).split('\n').filter((x, i, a) => i < a.length - 1 || x), ' ');
}

const canvas = (w, h) => { const c = new OffscreenCanvas(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; return x; };

/* 文字のありそうな所をさがして読む。とても大きい文字は縮めたほうが見つかるので、半分の大きさでも見て、はっきり読めたほうを使う */
async function scan(img) {
  const big = Math.max(img.width, img.height), k = big < 736 ? Math.min(2, 736 / big) : Math.min(1, 1088 / big);
  const all = async a => { const o = []; for (const b of a) { const r = await read(img, b); if (r.text && r.conf > .5) o.push(Object.assign(b, r)); } return o; };
  const inside = (p, q) => { const x = Math.min(p.u0 + p.du, q.u0 + q.du) - Math.max(p.u0, q.u0), y = Math.min(p.v0 + p.dv, q.v0 + q.dv) - Math.max(p.v0, q.v0); return x > 0 && y > 0 ? x * y / (p.du * p.dv) : 0; };
  let lines = await all(await look(img, k));
  for (const l of await all((await look(img, k / 2)).filter(b => !b.th && Math.min(b.du, b.dv) > big * .09))) {
    const old = lines.filter(b => inside(b, l) > .4 || inside(l, b) > .6), n = old.reduce((s, b) => s + b.text.length, 0), was = n ? old.reduce((s, b) => s + b.conf * b.text.length, 0) / n : 0;
    if (l.conf > .8 && l.conf > was + .03) lines = lines.filter(b => !old.includes(b)).concat(l);
  }
  return lines;
}

/* 傾いた文字は、傾きに合わせた枠で返す */
async function look(img, k) {
  const w = img.width, h = img.height;
  const W = Math.max(32, Math.round(w * k / 32) * 32), H = Math.max(32, Math.round(h * k / 32) * 32);
  const x = canvas(W, H); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H);
  const p = x.getImageData(0, 0, W, H).data, n = W * H, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i] = (p[i * 4 + 2] / 255 - .485) / .229; a[n + i] = (p[i * 4 + 1] / 255 - .456) / .224; a[2 * n + i] = (p[i * 4] / 255 - .406) / .225; }
  const out = await det.run({ [det.inputNames[0]]: new ort.Tensor('float32', a, [1, 3, H, W]) }), m = out[det.outputNames[0]].data;
  const seen = new Uint8Array(n), st = new Int32Array(n), boxes = [];
  for (let s = 0; s < n; s++) {
    if (seen[s] || m[s] <= .3) continue;
    let top = 0, c = 0, sx = 0, sy = 0, xx = 0, yy = 0, xy = 0, sum = 0; const px = []; st[top++] = s; seen[s] = 1;
    while (top) {
      const q = st[--top], cx = q % W, cy = (q / W) | 0; px.push(q); c++; sx += cx; sy += cy; xx += cx * cx; yy += cy * cy; xy += cx * cy; sum += m[q];
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = cx + dx, Y = cy + dy, z = Y * W + X; if (X >= 0 && Y >= 0 && X < W && Y < H && !seen[z] && m[z] > .3) { seen[z] = 1; st[top++] = z; } }
    }
    if (c < 24 || sum / c < .5) continue;
    const mx = sx / c, my = sy / c, vx = xx / c - mx * mx, vy = yy / c - my * my, vxy = xy / c - mx * my;
    let th = .5 * Math.atan2(2 * vxy, vx - vy); const e = Math.sqrt((vx - vy) ** 2 + 4 * vxy * vxy), l1 = (vx + vy + e) / 2, l2 = (vx + vy - e) / 2;
    if (l1 < l2 * 5 || Math.abs(th) < .03 || Math.abs(th) > .8) th = 0;
    const co = Math.cos(th), si = Math.sin(th); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
    for (const q of px) { const X = q % W, Y = (q / W) | 0, u = X * co + Y * si, v = -X * si + Y * co; if (u < u0) u0 = u; if (u > u1) u1 = u; if (v < v0) v0 = v; if (v > v1) v1 = v; }
    const du = u1 - u0 + 1, dv = v1 - v0 + 1; if (du < 4 || dv < 4) continue;
    const off = du * dv * 1.7 / (2 * (du + dv)), fx = w / W, fy = h / H, f = (fx + fy) / 2;
    boxes.push({ th, u0: (u0 - off) * f, v0: (v0 - off) * f, du: (du + 2 * off) * f, dv: (dv + 2 * off) * f, cx: mx * fx, cy: my * fy });
  }
  return boxes;
}

/* 縦書きの列を、1文字ずつ切って横に並べ直す */
function lay(img, b, n) {
  const H = n * 48, c = canvas(48, H); c.fillStyle = '#fff'; c.fillRect(0, 0, 48, H); c.drawImage(img, b.u0 + b.du * .09, b.v0, b.du * .82, b.dv, 0, 0, 48, H);
  const g = c.getImageData(0, 0, 48, H).data, v = new Float32Array(H);
  for (let r = 0; r < H; r++) { let s = 0, q = 0; for (let k = 4; k < 44; k++) { const i = (r * 48 + k) * 4, y = .299 * g[i] + .587 * g[i + 1] + .114 * g[i + 2]; s += y; q += y * y; } v[r] = Math.sqrt(Math.max(0, q / 40 - (s / 40) ** 2)); }
  const cut = [0]; for (let i = 1; i < n; i++) { let best = i * 48, sc = 1e9; for (let r = i * 48 - 14; r <= i * 48 + 14; r++) { const z = v[r - 1] + v[r] + v[r + 1] + Math.abs(r - i * 48) * .25; if (z < sc) { sc = z; best = r; } } cut.push(best); } cut.push(H);
  const x = canvas(n * 48, 48); x.fillStyle = '#fff'; x.fillRect(0, 0, n * 48, 48);
  for (let i = 0; i < n; i++) x.drawImage(c.canvas, 0, cut[i], 48, cut[i + 1] - cut[i], i * 48, 0, 48, 48);
  return x;
}

/* 数字の入った行は2通りの切り方で読み、日付の形になっているほうを使う。
   縦書きは、字数の候補をいくつか試して、いちばんはっきり読めたものを使う */
const DAY = /(?<!\d)(?:1[0-2]|0?[1-9])\s*[月\/.]\s*(?:3[01]|[12]\d|0?[1-9])(?!\d)/, score = r => r.conf + (DAY.test(r.text.normalize('NFKC')) ? .15 : 0) + (/まで|迄|締切|〆|[〜~]/.test(r.text) ? .03 : 0);
async function read(img, b) {
  if (b.dv <= b.du * 1.6 || b.th) { const r = await line(img, b, null, .1); if (!/\d|月/.test(r.text) && r.conf > .9) return r; const q = await line(img, b, null, 0); return score(q) > score(r) ? q : r; }
  const n = Math.max(2, Math.round(b.dv / b.du * 1.3)); let best = null;
  for (const k of [n, n - 1, n + 1]) { if (k < 2) continue; const r = await line(img, b, lay(img, b, k), 0); if (!best || r.conf * r.text.length ** .1 > best.conf * best.text.length ** .1) best = r; if (best.conf > .985) break; }
  return best;
}

/* 1行を読む。長い行は、文字のすき間で分けて読む */
async function line(img, b, col, trim) {
  // trim ＝ 上下の余白を詰める割合。詰めると文字が大きく見え、小さい注釈の行で文字が落ちにくい
  const L = b.du, S = b.dv * (1 - trim * 2), x = col || canvas(Math.max(48, Math.min(6000, Math.ceil(48 * L / S))), 48), W = x.canvas.width;
  if (!col) { x.fillStyle = '#fff'; x.fillRect(0, 0, W, 48); x.scale(W / L, 48 / S); x.translate(-b.u0, -b.v0 - b.dv * trim); x.rotate(-b.th); x.drawImage(img, 0, 0); }
  const cuts = [0], R = 48 * 9;
  if (W > R * 1.35) {
    const g = x.getImageData(0, 0, W, 48).data, v = new Float32Array(W);
    for (let c = 0; c < W; c++) { let s = 0, q = 0; for (let r = 0; r < 48; r++) { const i = (r * W + c) * 4, y = .299 * g[i] + .587 * g[i + 1] + .114 * g[i + 2]; s += y; q += y * y; } v[c] = Math.sqrt(Math.max(0, q / 48 - (s / 48) ** 2)); }
    while (W - cuts[cuts.length - 1] > R * 1.35) {
      const t = cuts[cuts.length - 1] + R, lo = Math.floor(t - 58), hi = Math.floor(Math.min(W - 48, t + 58)); let best = t, sc = 1e9;
      for (let c = lo; c < hi; c++) { const z = (v[c - 2] + v[c - 1] + v[c] + v[c + 1] + v[c + 2]) * .6 + Math.abs(c - t) * .02; if (z < sc) { sc = z; best = c; } }
      cuts.push(Math.round(best));
    }
  }
  cuts.push(W); let text = '', sum = 0, cnt = 0;
  for (let i = 0; i + 1 < cuts.length; i++) {
    // 分け目に接した文字を落とさないように、切った側に背景と同じ色の余白を足す
    const w0 = cuts[i + 1] - cuts[i], pl = i ? 14 : 0, pr = i + 2 < cuts.length ? 14 : 0, w = w0 + pl + pr, y = pl + pr ? canvas(w, 48) : x, mean = c => { const d = x.getImageData(c, 0, 1, 48).data; let r = 0, g = 0, b = 0; for (let k = 0; k < 192; k += 4) { r += d[k]; g += d[k + 1]; b += d[k + 2]; } return `rgb(${r / 48 | 0},${g / 48 | 0},${b / 48 | 0})`; };
    if (pl) { y.fillStyle = mean(cuts[i]); y.fillRect(0, 0, pl, 48); } if (pr) { y.fillStyle = mean(cuts[i + 1] - 1); y.fillRect(pl + w0, 0, pr, 48); } if (y !== x) y.drawImage(x.canvas, cuts[i], 0, w0, 48, pl, 0, w0, 48);
    const p = y.getImageData(y === x ? cuts[i] : 0, 0, w, 48).data, n = w * 48, a = new Float32Array(n * 3);
    for (let j = 0; j < n; j++) { a[j] = p[j * 4 + 2] / 127.5 - 1; a[n + j] = p[j * 4 + 1] / 127.5 - 1; a[2 * n + j] = p[j * 4] / 127.5 - 1; }
    const o = (await rec.run({ [rec.inputNames[0]]: new ort.Tensor('float32', a, [1, 3, 48, w]) }))[rec.outputNames[0]], [, T, C] = o.dims, q = o.data; let last = 0;
    for (let t = 0; t < T; t++) { let m = 0, v = -1; for (let c = 0, z = t * C; c < C; c++, z++) if (q[z] > v) { v = q[z]; m = c; } if (m && m !== last) { text += dict[m] || ''; sum += v; cnt++; } last = m; }
  }
  return { text: text.trim(), conf: cnt ? sum / cnt : 0 };
}

/* 上から下、左から右の順に並べて、同じ高さの文字は1行にまとめる */
function sort(lines) {
  lines.sort((a, b) => a.cy - b.cy); const rows = [];
  lines.forEach(l => { const r = rows.find(r => Math.abs(r.cy - l.cy) < Math.min(r.h, l.dv) * .5); if (r) { r.a.push(l); } else rows.push({ cy: l.cy, h: l.dv, a: [l] }); });
  return rows.map(r => r.a.sort((a, b) => a.cx - b.cx));
}

self.onmessage = async e => {
  const { id, img, all } = e.data;
  try {
    ready = ready || load(all); await ready;
    if (!img) return postMessage({ type: 'idle' });
    postMessage({ type: 'read', id });
    const t = performance.now(), lines = await scan(img);
    postMessage({ type: 'done', id, w: img.width, h: img.height, rows: sort(lines), ms: Math.round(performance.now() - t) }); img.close();
  } catch (err) { ready = det && rec ? ready : null; postMessage({ type: 'fail', id, why: String(err && err.message || err) }); }
};
