// 1枚の大きなシートの上を、カメラが動いて回るための仕組み（動きの基本は ../video_line/engine.js）
const PX = 1144, PY = 1430, CW = 1080, CH = 1350;
const cell = (n) => [('ABC'.indexOf(n[0])) * PX, (+n[1] - 1) * PY];
const mid = (n) => { const [x, y] = cell(n); return [x + CW / 2, y + CH / 2, 1]; };
const ALLV = [1609, 2030, .289];
document.body.insertAdjacentHTML('afterbegin', `<div id="stage"><div id="world"><div class="sheet"></div>${['A', 'B', 'C'].map((c, i) => `<div class="hc" style="left:${i * PX - 32}px">${c}</div>`).join('')}${[1, 2, 3].map((r, i) => `<div class="hr" style="top:${i * PY - 32}px">${r}</div>`).join('')}<div id="sel"><i></i></div></div></div>`);
const WORLD = $('#world'), SEL = $('#sel');
function scene(n, cls) { const [x, y] = cell(n), d = document.createElement('div'); d.className = 'scene ' + cls; d.id = n; d.style.left = x + 'px'; d.style.top = y + 'px'; WORLD.insertBefore(d, SEL); return d; }
// カメラの動き： go(着く時刻, 行き先, 長さ)
const MV = [];
function go(T, to, d = .74, o = {}) { const a = MV.length ? MV[MV.length - 1].b : mid('A1'); MV.push({ t0: +(T - d * .74).toFixed(4), t1: +(T + d * .26).toFixed(4), a, b: to === 'ALL' ? ALLV : mid(to), to, ...o }); sfx(T - d * .74, 'sel', 1); sfx(T - d * .5, 'whoosh', o.big ? 1.3 : 1); }
function camAt(t) {
  let m = null; for (const q of MV) if (t >= q.t0) m = q; if (!m) return [...mid('A1'), 0, 0];
  const u = (t - m.t0) / (m.t1 - m.t0); if (u >= 1) return [...m.b, 0, 0]; const [x0, y0, z0] = m.a, [x1, y1, z1] = m.b;
  if (Math.abs(z0 - z1) < 1e-6) { const e = E.io3(u), h = Math.sin(Math.PI * e); return [x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, 1 - .17 * h, -Math.sign(y1 - y0) * 8 * h, Math.sign(x1 - x0) * 8 * h]; }
  const e = E.io3(u), z = z0 * (z1 / z0) ** e, w = (1 / z - 1 / z0) / (1 / z1 - 1 / z0); return [x0 + (x1 - x0) * w, y0 + (y1 - y0) * w, z, 0, 0];
}
const P_ = (c, wx, wy) => [(wx - c[0]) * c[2], (wy - c[1]) * c[2]];
// 速く動くところの「ぶれ」：1コマを何枚に分けて撮るか
window.mb = (t) => { const s = .5 / 30, a = camAt(t), b = camAt(t + s); let d = 0; for (const [px, py] of [[-540, -675], [540, -675], [-540, 675], [540, 675], [0, 0]]) { const wx = a[0] + px / a[2], wy = a[1] + py / a[2], q = P_(b, wx, wy); d = Math.max(d, Math.hypot(q[0] - px, q[1] - py)); } return Math.max(1, Math.min(14, Math.ceil(d / 9))); };
const HK0 = seek;
window.seek = seek = (function (f) { return function (t) {
  const c = camAt(t), flat = !c[3] && !c[4];
  put(WORLD, 'transform', flat && c[2] === 1 ? `translate(${540 - c[0]}px,${675 - c[1]}px)` : `translate(540px,675px) rotateX(${r3(c[3])}deg) rotateY(${r3(c[4])}deg) scale(${Math.round(c[2] * 1e5) / 1e5}) translate(${r3(-c[0])}px,${r3(-c[1])}px)`);
  let s = cell('A1'); for (const m of MV) if (t >= m.t0 && m.to !== 'ALL') { const e = E.out5(Math.min(1, (t - m.t0) / .34)), q = cell(m.to); s = [s[0] + (q[0] - s[0]) * e, s[1] + (q[1] - s[1]) * e]; }
  put(SEL, 'transform', `translate(${r3(s[0] - 14)}px,${r3(s[1] - 14)}px)`);
  return f(t);
}; })(HK0);
// 見出し
function hd(sc, lines, t0, t1, o = {}) {
  const d = document.createElement('div'); d.className = 'hd ' + (o.cls || ''); d.style.cssText = `top:${o.y ?? 74}px;font-size:${o.size ?? 84}px;` + (o.css || '');
  d.innerHTML = lines.map((l) => `<div class="ln">${rich(l)}</div>`).join(''); $(sc).appendChild(d); const lim = o.max ?? 976;
  { const w = Math.max(...$$('.ln', d).map((l) => { l.style.display = 'inline-block'; const v = l.offsetWidth; l.style.display = ''; return v; })); if (w > lim) d.style.fontSize = Math.floor((o.size ?? 84) * lim / w * 10) / 10 + 'px'; }
  if (t0 > 0) show(d, t0, t1 + .02); else if (t1 < 1e8) show(d, 0, t1 + .02);
  const st = o.st ?? .022, ls = $$('.ln', d);
  if (t0 > 0) ls.forEach((l, i) => an($$('.c', l), t0 + (o.gap ? o.gap * i : st * ls.slice(0, i).reduce((a, q) => a + $$('.c', q).length, 0)), .4, { y: [50, 0], r: [9, 0], o: [0, 1] }, 'back', st));
  const cs = $$('.c', d); $$('.mk', d).forEach((k) => { const n = cs.indexOf(k.parentNode.querySelector('.c')); an(k, (o.mk ?? t0 + n * st + .2), .4, { sx: [0, 1] }, 'io3'); });
  if (t1 < 1e8) an(d, t1 - .18, .18, { y: [0, -30], o: [1, 0] }, 'in2');
  if (t0 > 0 && o.sound !== false) sfx(t0, 'tick', .5); return d;
}
// キャラクター
const POSE = { magnify: [364, 640], thumbs: [352, 640], present: [413, 640], point_r: [401, 640], point_l: [421, 640], alert: [349, 640], sheet: [480, 760] };
function chr(sc, pose, x, y, h, t0, o = {}) { // x,y = 足もとの中央
  const [w0, h0] = POSE[pose], w = h * w0 / h0; const el = add(sc, `<img class="chr" src="../video_line/assets/${pose}.webp" style="left:${x - w / 2}px;top:${y - h}px;width:${w}px;height:${h}px;z-index:${o.z ?? 9}">`);
  if (t0 > 0) { show(el, t0); const from = o.from || 'b'; an(el, t0, o.d ?? .5, from === 'b' ? { y: [h * .9, 0] } : from === 't' ? { y: [-y - 40, 0] } : { x: [(from === 'r' ? 1 : -1) * (o.dx ?? 520), 0] }, from === 't' ? 'in2' : 'soft'); }
  hook(el, 0, 1e5, (u, t) => { const s = Math.sin(t * 2.6 + x) * .008; el.style.scale = `${(1 - s).toFixed(4)} ${(1 + s).toFixed(4)}`; }); return el;
}
const SV = (p, w = 24, sw = 2.8, col = 'currentColor') => `<svg viewBox="0 0 ${w} ${w}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const SHEET = '<svg viewBox="0 0 24 24"><path d="M5 2h10l5 5v15H5z" fill="#34A853"/><path d="M15 2v5h5" fill="#1e7e3e"/><rect x="8" y="10.5" width="9" height="8" fill="#fff"/><path d="M8 13.2h9M8 15.8h9M11.6 10.5v8" stroke="#34A853" stroke-width="1.2"/></svg>';
const count = (el, t0, d, to, f = (v) => Math.round(v).toLocaleString('en-US'), from = 0) => { const q = $(el); hook(q, 0, 1e5, (u, t) => put2(q, f(from + (to - from) * E.out3(Math.max(0, Math.min(1, (t - t0) / d)))))); };
