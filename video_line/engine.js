// 時計を1コマずつ進めて撮るための、小さなアニメーションの仕組み（どの時刻へ飛んでも同じ絵になる）
const E = {
  lin: (t) => t, in2: (t) => t * t, in3: (t) => t ** 3, out2: (t) => 1 - (1 - t) ** 2, out3: (t) => 1 - (1 - t) ** 3, out5: (t) => 1 - (1 - t) ** 5,
  io2: (t) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2), io3: (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2), io5: (t) => (t < .5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2),
  back: (t) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2, back2: (t) => 1 + 3.8 * (t - 1) ** 3 + 2.8 * (t - 1) ** 2,
  soft: (t) => 1 + 1.75 * (t - 1) ** 3 + .75 * (t - 1) ** 2,
  el: (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 2 ** (-9 * t) * Math.sin((t * 8 - .75) * (2 * Math.PI / 3)) + 1),
  hop: (t) => Math.sin(Math.PI * t)
};
const $ = (q, r = document) => (typeof q === 'string' ? r.querySelector(q) : q);
const $$ = (q, r = document) => (typeof q === 'string' ? [...r.querySelectorAll(q)] : Array.isArray(q) ? q : [q]);
const TR = new Map(), SH = new Map(), HK = [], SFX = [];
let OFF = 0; // このあとに置く場面を、まとめて何秒うしろへずらすか
const sfx = (t, k, v = 1, x = 0) => SFX.push({ t: +(t + OFF).toFixed(4), k, v, x });

// an(要素, 開始, 長さ, { x:[から,まで], o:[…] }, 動き方, ずらし)   …から を null にすると、ひとつ前の値から続ける
function an(q, t0, d, props, ease = 'out3', stag = 0) {
  $$(q).forEach((el, i) => {
    if (!el) throw new Error('要素がありません ' + q);
    let m = TR.get(el); if (!m) TR.set(el, m = {});
    for (const k in props) (m[k] || (m[k] = [])).push({ t: t0 + OFF + i * stag, d, a: props[k][0], b: props[k][1], e: typeof ease === 'function' ? ease : E[ease] });
  });
}
// 出ている時間
function show(q, t0, t1 = 1e9) { $$(q).forEach((el) => { if (!SH.has(el)) { SH.set(el, []); el.__d = el.style.display; } SH.get(el).push([t0 + OFF, t1 + OFF]); }); }
// 時刻に合わせて呼ぶ関数（自分の時間 0〜長さ を渡す）
function hook(el, t0, t1, f) { HK.push({ el: $(el), t0: t0 + OFF, t1: t1 + OFF, f }); }

let ready = false, groups = [];
function finish() {
  for (const m of TR.values()) for (const k in m) { m[k].sort((p, q) => p.t - q.t); let prev = null; for (const s of m[k]) { if (s.a === null) s.a = prev === null ? 0 : prev; prev = s.b; } }
  const by = new Map();
  for (const [el, m] of TR) { const sc = el.closest('.scene') || document.body; if (!by.has(sc)) by.set(sc, []); by.get(sc).push([el, m]); }
  groups = [...by.entries()]; for (const h of HK) h.sc = h.el.closest('.scene') || document.body; ready = true;
}
const val = (L, t) => { let s = L[0]; if (t < s.t) return s.a; for (const q of L) { if (q.t <= t) s = q; else break; } const p = s.d <= 0 ? 1 : Math.min(1, (t - s.t) / s.d); return s.a + (s.b - s.a) * s.e(p); };
const r3 = (v) => Math.round(v * 1000) / 1000;
function put(el, k, v) { const c = el.__c || (el.__c = {}); if (c[k] === v) return; c[k] = v; el.style[k] = v; }
function draw(el, m, t) {
  let tr = ''; const g = (k) => (m[k] ? val(m[k], t) : undefined);
  const x = g('x'), y = g('y'), r = g('r'), rx = g('rx'), ry = g('ry'), s = g('s'), sx = g('sx'), sy = g('sy');
  if (x !== undefined || y !== undefined) tr += `translate(${r3(x || 0)}px,${r3(y || 0)}px)`;
  if (rx !== undefined) tr += `rotateX(${r3(rx)}deg)`; if (ry !== undefined) tr += `rotateY(${r3(ry)}deg)`; if (r !== undefined) tr += `rotate(${r3(r)}deg)`;
  if (s !== undefined) tr += `scale(${r3(s)})`; if (sx !== undefined || sy !== undefined) tr += `scale(${r3(sx === undefined ? 1 : sx)},${r3(sy === undefined ? 1 : sy)})`;
  if (tr) put(el, 'transform', tr);
  if (m.o) put(el, 'opacity', String(r3(Math.max(0, Math.min(1, g('o'))))));
  if (m.w) put(el, 'width', r3(g('w')) + 'px'); if (m.h) put(el, 'height', r3(Math.max(0, g('h'))) + 'px'); if (m.l) put(el, 'left', r3(g('l')) + 'px'); if (m.top) put(el, 'top', r3(g('top')) + 'px'); if (m.br) put(el, 'borderRadius', r3(g('br')) + 'px');
  if (m.cr) put(el, 'clipPath', `inset(-20% ${r3(g('cr'))}% -20% -5%)`); if (m.cc) put(el, 'clipPath', `circle(${r3(g('cc'))}px at ${el.dataset.cx || '50%'} ${el.dataset.cy || '50%'})`);
  if (m.sd) put(el, 'strokeDashoffset', String(r3(g('sd')))); if (m.bl) { const b = g('bl'); put(el, 'filter', b < .05 ? 'none' : `blur(${r3(b)}px)`); }
}
function seek(t) {
  if (!ready) finish();
  t = Math.round(t * 1e4) / 1e4;
  for (const [el, L] of SH) { const on = L.some(([a, b]) => t >= a - 1e-6 && t < b - 1e-6); if (el.__on !== on) { el.__on = on; el.style.display = on ? el.__d : 'none'; } }
  for (const [sc, L] of groups) { if (sc.__on === false) continue; for (const [el, m] of L) draw(el, m, t); }
  for (const h of HK) { if (h.sc.__on === false) continue; h.f(Math.max(0, Math.min(h.t1 - h.t0, t - h.t0)), t); }
  return t;
}

// ---- 文字 -------------------------------------------------------------------
// <m>下線マーカー</m> <y>黄色の字</y> <r>赤の字</r> <a>緑の字</a>。1文字ずつ span に分ける
function rich(str) {
  let out = '', open = ''; const re = /<(\/?)([myra])>/g; let i = 0, k;
  const ch = (s) => Array.from(s).map((c) => `<span class="c">${c === ' ' ? '&nbsp;' : c === '&' ? '&amp;' : c}</span>`).join('');
  while ((k = re.exec(str))) { out += ch(str.slice(i, k.index)); out += k[1] ? '</span>' : `<span class="t-${k[2]}">${k[2] === 'm' ? '<i class="mk"></i>' : ''}`; i = re.lastIndex; }
  return out + ch(str.slice(i));
}
// 見出しの字幕：lines を t0 で1文字ずつ出し、t1 で上へ消す
function cap(sc, lines, t0, t1, o = {}) {
  const d = document.createElement('div'); d.className = 'cap ' + (o.cls || ''); d.style.cssText = `top:${o.y ?? 150}px;font-size:${o.size ?? 76}px;` + (o.css || '');
  d.innerHTML = lines.map((l) => `<div class="ln">${rich(l)}</div>`).join(''); $(sc).appendChild(d); { const w = Math.max(...$$('.ln', d).map((l) => { l.style.display = 'inline-block'; const v = l.offsetWidth; l.style.display = ''; return v; })); if (w > 984) d.style.fontSize = Math.floor((o.size ?? 76) * 984 / w * 10) / 10 + 'px'; } show(d, t0, t1 + .02);
  const cs = $$('.c', d), st = o.st ?? .024; if (o.at2) $$('.ln', d).forEach((l, i) => an($$('.c', l), i ? o.at2 : t0, .42, { y: [54, 0], r: [10, 0], o: [0, 1] }, 'back', st)); else an(cs, t0, .42, { y: [54, 0], r: [10, 0], o: [0, 1] }, 'back', st);
  $$('.mk', d).forEach((k) => { const n = cs.indexOf(k.parentNode.querySelector('.c')); an(k, t0 + n * st + (/\bw\b/.test(o.cls || '') ? -.02 : .22), .4, { sx: [0, 1] }, 'io3'); });
  if (!o.stay) an(d, t1 - .2, .2, { y: [0, -34], o: [1, 0] }, 'in2');
  if (o.sound !== false) sfx(t0, 'tick', .5); return d;
}
// キーを打つように出す文字
function typing(el, text, t0, cps = 14, t1) { el = $(el); hook(el, t0, t1 || t0 + 60, (u, t) => { const n = t < t0 ? 0 : Math.min(text.length, Math.floor(u * cps + 1e-6)); put2(el, text.slice(0, n)); }); for (let i = 0; i < text.length; i++) sfx(t0 + (i + 1) / cps, 'key', .5); }
function put2(el, s) { if (el.__t === s) return; el.__t = s; el.textContent = s; }
const add = (sc, html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); const n = [...t.content.childNodes].filter((e) => e.nodeType === 1); n.forEach((e) => $(sc).appendChild(e)); return n[0]; };
