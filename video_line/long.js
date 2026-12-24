// 2本目・3本目（くわしい版）の部品。せりふを順に say() で並べると、時刻が自動で決まり、絵はその時刻に合わせて動く
const FPS = 30, CPS = 6.3; let NOW = 0; const TALK = [], CHS = [], FXL = [];
const rt = (t) => Math.round(t * FPS) / FPS, yen = (n) => n.toLocaleString('en-US'), plain = (s) => s.replace(/<\/?[myra]>/g, '');
const cnt = (L) => L.reduce((n, l) => n + Array.from(plain(l)).filter((c) => !/[「」『』、。・？！\s〜…（）()]/.test(c)).length, 0);
// せりふ：ポーズ、行の配列。長さは文字数から決める（x＝足す秒、d＝秒をじかに指定）。始まる時刻を返す
const VO = window.VO || {}; // 声を入れるとき：{ せりふの番号: 秒 }
function say(pose, lines, o = {}) { const t = NOW, k = TALK.length, d = rt(VO[k] ? VO[k] + .35 + (o.x || 0) : o.d ?? Math.max(2.8, cnt(lines) / CPS + 1.55 + (o.x || 0))); TALK.push({ t, d, pose, lines, o }); NOW = rt(t + d); return t; }
const wait = (d) => { const t = NOW; NOW = rt(NOW + d); return t; };
const fx = (cell, s) => FXL.push([NOW, cell, s]);

show('#cur', 1e8); // カーソルは、出すと決めた時だけ
// ---- 上下の枠（最後に作る） ------------------------------------------------------
let TABS = [];
function frame(t0, t1) {
  add(stage, `<div id="fx"><div class="a mono"></div><div class="b mono">fx</div><div class="f mono"><b></b><i></i></div></div>`);
  add(stage, `<div id="tabs" class="lg${TABS.length < 6 ? ' w4' : ''}">${TABS.map((t) => `<div><div class="bg"></div><div class="pg"></div>${t[0] ? `<span class="num">${t[0]}</span>` : ''}<span class="tx">${t[1]}</span></div>`).join('')}</div>`);
  show('#fx', t0, t1); show('#tabs', t0, t1); an('#fx', t0 + .02, .4, { y: [-110, 0] }, 'out3'); an('#tabs', t0 + .02, .4, { y: [120, 0] }, 'out3'); an('#fx', t1 - .3, .3, { y: [0, -110] }, 'in3'); an('#tabs', t1 - .3, .3, { y: [0, 120] }, 'in3');
  $$('#tabs>div').forEach((d, i) => { const a = CHS[i].t, b = CHS[i + 1] ? CHS[i + 1].t : t1; show($('.bg', d), a, b); $('.bg', d).style.transformOrigin = '50% 100%'; an($('.bg', d), a, .22, { sy: [0, 1] }, 'out3'); hook('#tabs', 0, 1, (u, t) => { const s = t >= b ? 2 : t >= a ? 1 : 0; if (d.__s !== s) { d.__s = s; d.classList.toggle('on', s === 1); d.classList.toggle('dn', s === 2); } put($('.pg', d), 'width', s === 1 ? (Math.round((t - a) / (b - a) * 1080 / TABS.length) * TABS.length / 1080 * 100).toFixed(2) + '%' : '0%'); }); });
  hook('#fx', 0, 1, (u, t) => { let k = FXL[0]; for (const f of FXL) if (t >= f[0]) k = f; put2($('#fx .a'), k[1]); put2($('#fx .f b'), k[2].slice(0, Math.max(0, Math.floor((t - k[0] - .1) * 24)))); put($('#fx .f i'), 'opacity', Math.floor(t * 2) % 2 ? '0' : '1'); });
}
// ---- 話すところ（最後に作る） ------------------------------------------------------
const PO = { present: [560, 8], point: [560, 0], magnify: [560, 10], alert: [560, 26], thumbs: [560, 20], sheet: [610, 6], typing: [470, -10], tired: [420, -8] }, PF = { point: 'point_l' };
const tailSvg = '<svg viewBox="0 0 66 74"><path d="M0 4v62L60 36z" fill="#fff"/><path d="M0 6l60 30L0 68" fill="none" stroke="#0f1d1b" stroke-width="9" stroke-linejoin="round"/></svg>';
function talk() {
  const box = add(stage, '<div id="talk"></div>'), SG = []; TALK.forEach((l) => { const g = SG[SG.length - 1]; if (g && Math.abs(g.e - l.t) < 1e-6 && !l.o.cut) { g.L.push(l); g.e = l.t + l.d; } else SG.push({ a: l.t, e: l.t + l.d, L: [l] }); });
  for (const g of SG) {
    const b = add(box, `<div class="tk">${tailSvg}</div>`); show(b, g.a, g.e); an(b, g.a, .34, { s: [.5, 1], o: [0, 1] }, 'back'); an(b, g.e - .16, .16, { y: [0, 70], o: [1, 0] }, 'in2');
    let run = null; const put1 = (r, first, last) => { const [h, dx] = PO[r.pose], f = PF[r.pose] || r.pose, w = Math.round(IMG[f][0] / IMG[f][1] * h), m = add(box, `<div class="tm" style="width:${w}px;height:${h}px;bottom:${1920 - 1368 - h}px;right:${dx - 30}px"><img src="assets/${f}.webp" style="width:100%;height:100%;display:block"></div>`); show(m, r.a, r.e); an(m, r.a, first ? .4 : .3, first ? { y: [460, 0], sy: [.8, 1] } : { sy: [.93, 1], sx: [1.05, 1] }, 'back'); if (last) an(m, g.e - .2, .2, { y: [0, 480] }, 'in2'); const im = $('img', m); im.style.transformOrigin = '50% 100%'; const LS = r.L; hook(im, r.a, r.e, (u, t) => { let a = 0; for (const l of LS) if (t >= l.t && t < l.t + l.n / 26 + .1) a = 1; const q = Math.floor(t * 10) / 10; put(im, 'transform', a ? `translateY(${(-7 * Math.abs(Math.sin((t - r.a) * 9.4))).toFixed(1)}px)` : `scale(1,${(1 + .006 * Math.sin(q * 2.1)).toFixed(4)})`); }); };
    const R = []; g.L.forEach((l) => { l.n = l.lines.reduce((n, x) => n + Array.from(plain(x)).length, 0); if (run && run.pose === l.pose) { run.e = l.t + l.d; run.L.push(l); } else { run = { pose: l.pose, a: l.t, e: l.t + l.d, L: [l] }; R.push(run); } }); R.forEach((r, i) => put1(r, i === 0, i === R.length - 1));
    g.L.forEach((l, i) => {
      const t0 = l.t + (i ? 0 : .16), d = add(box, `<div class="tl">${l.lines.map((x) => `<div class="ln">${rich(x)}</div>`).join('')}</div>`), w = Math.max(...$$('.ln', d).map((e) => { e.style.display = 'inline-block'; const v = e.offsetWidth; e.style.display = ''; return v; })); { const z = Math.min(l.lines.length > 2 ? 59 : 64, Math.floor(51 * 686 / w * 10) / 10); d.style.fontSize = z + 'px'; if (z < 47) console.log('せりふが長い', z, l.lines.join('/')); }
      show(d, l.t, l.t + l.d); const cs = $$('.c', d); cs.forEach((c) => (c.style.opacity = 0)); d.__k = 0; hook(d, t0, l.t + l.d, (u, t) => { const k = t < t0 ? 0 : Math.min(cs.length, Math.floor(u * 26) + 1); if (k === d.__k) return; for (let j = Math.min(k, d.__k); j < Math.max(k, d.__k); j++) cs[j].style.opacity = j < k ? 1 : 0; d.__k = k; });
      $$('.mk', d).forEach((m) => { const n = cs.indexOf(m.parentNode.querySelector('.c')); an(m, t0 + n / 26 + .12, .34, { sx: [0, 1] }, 'io3'); }); sfx(l.t + .02, 'say', .6); if (l.o.cut === 2) an(b, l.t, .2, { s: [.97, 1] }, 'out2');
    });
  }
}
// ---- 絵の部品 -----------------------------------------------------------------
// 場面。前の場面の上に、右から・下から・円で入る
function sc(id, bg, t0, t1, how = 'x') { const s = scene(id, bg, t0 - .02, t1 + .42); if (how === 'x') { an(s, t0 - .02, .38, { x: [1080, 0] }, 'io3'); sfx(t0 - .02, 'whoosh', .55); } else if (how === 'y') { an(s, t0 - .02, .38, { y: [1920, 0] }, 'io3'); sfx(t0 - .02, 'whoosh', .55); } else if (how === 'c') { s.dataset.cx = '540px'; s.dataset.cy = '760px'; an(s, t0 - .02, .42, { cc: [0, 1500] }, 'io2'); sfx(t0 - .02, 'whoosh', .6); } return s; }
const ttl = (s, L, t0, t1, o = {}) => cap(s, Array.isArray(L) ? L : [L], t0, t1, { y: 134, size: 70, cls: 'h ' + (o.w ? 'w' : ''), st: .016, sound: false, ...o });
// 章の扉
function chap(n, title, sub, o = {}) {
  const t = NOW, i = CHS.length; CHS.push({ t, title }); const s = scene('chap' + i, 'g-tea', t - .2, t + 2.45), w = 1080 / TABS.length; s.dataset.cx = i * w + w / 2 + 'px'; s.dataset.cy = '1860px'; an(s, t - .2, .42, { cc: [0, 2250] }, 'io2'); sfx(t - .2, 'whoosh', .9);
  const c = add(s, n !== '' ? `<div class="cd-n num">${n}</div>` : `<div class="cd-i">${o.icon || ''}</div>`); if (n !== '') c.style.textShadow = EXT(26); an(c, t + .04, .45, { s: [0, 1], r: [-20, 0] }, 'back2');
  const h = add(s, `<div class="cd-t">${title}</div>`); an(h, t + .2, .4, { y: [70, 0], o: [0, 1] }, 'out3'); const p = add(s, `<div class="cd-s"><span>${sub}</span></div>`); an(p, t + .42, .36, { y: [50, 0], o: [0, 1] }, 'back'); sfx(t + .04, 'boom', .8); NOW = rt(NOW + (o.d || 2.1)); return s;
}
// 窓
function pane(s, o = {}) { const { x = 34, y = 244, w = 1012, h = 1136, name = 'Google広告の管理画面', note = '画面・数字はイメージ', cls = '' } = o; const e = add(s, `<div class="win ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="strip"><i></i><i></i><i></i>${name}<em>${note}</em></div><div class="vw"></div></div>`); return { w: e, v: $('.vw', e), x: x + 6, y: y + 72, W: w - 12, H: h - 78 }; }
// 表：cols [{t,w,r}]、rows [[…]]
function grid(v, cols, rows, o = {}) {
  const { y = 0, head = 80, rh = 118, fs = 46, hs = 31, pad = 30, foot } = o; const cell = (c, x, k) => `<div class="gc ${c.r ? 'r' : ''} ${c.m ? 'mono' : ''}" data-c="${k}" style="width:${c.w}px;${k === 0 ? `padding-left:${pad}px;` : ''}${k === cols.length - 1 ? `padding-right:${pad}px;` : c.r ? 'padding-right:20px;' : ''}${c.fs ? `font-size:${c.fs}px;` : ''}">${x}</div>`;
  const H = add(v, `<div class="gh" style="top:${y}px;height:${head}px;font-size:${hs}px">${cols.map((c, k) => `<div class="gc ${c.r ? 'r' : ''}" data-h="${k}" style="width:${c.w}px;font-weight:700;letter-spacing:0;${k === 0 ? `padding-left:${pad}px;` : ''}${k === cols.length - 1 ? `padding-right:${pad}px;` : c.r ? 'padding-right:20px;' : ''}">${c.t}</div>`).join('')}</div>`);
  const R = rows.map((r, i) => { const e = add(v, `<div class="gr" style="top:${y + head}px;height:${rh}px;font-size:${fs}px">${r.map((x, k) => cell(cols[k], x, k)).join('')}</div>`); an(e, -9, 0, { y: [i * rh, i * rh] }); return e; });
  const F = foot ? add(v, `<div class="gr" style="top:${y + head + rows.length * rh}px;height:${o.fh || 96}px;font-size:${fs * .84}px;background:#f1f3f4">${foot.map((x, k) => cell(cols[k], x, k)).join('')}</div>`) : null;
  const api = {
    R, H, F, rh, c: (i, k) => $(`[data-c="${k}"]`, R[i]), h: (k) => $(`[data-h="${k}"]`, H),
    enter(t, st = .06) { R.forEach((e, i) => an($$('.gc', e), t + i * st, .32, { o: [0, 1], x: [50, 0] }, 'out3')); },
    paint(i, col, t, tag, tx) { const b = document.createElement('div'); b.className = 'gb ' + col; R[i].insertBefore(b, R[i].firstChild); an(b, t, .26, { sx: [0, 1] }, 'out3'); sfx(t, 'mark', .7, { g: 2, y: 1, r: 0 }[col]); if (tag) { const g = add(R[i], `<div class="gt ${col}" style="${tx || 'left:30px;bottom:8px;font-size:31px'}">${tag}</div>`); an(g, t + .1, .28, { s: [0, 1], o: [0, 1] }, 'back2'); return g; } },
    box(i, t, t1, col = '') { const f = add(R[i], `<div class="gf ${col}"></div>`); show(f, t, t1 || 1e9); an(f, t, .26, { o: [0, 1], s: [1.06, 1] }, 'back'); hook(R[i], t, t + .01, (u, T) => put(R[i], 'zIndex', T >= t ? '4' : '')); sfx(t, 'red', .8); return f; },
    colbox(k, t, t1, n = rows.length) { const e = api.h(k), f = add(v, `<div class="gf y" style="inset:auto;left:${e.offsetLeft + (k === 0 ? 6 : 0)}px;width:${e.offsetWidth - (k === cols.length - 1 ? 8 : 0)}px;top:${y + 4}px;height:${head + n * rh - 8}px;z-index:6"></div>`); show(f, t, t1 || 1e9); an(f, t, .28, { o: [0, 1], s: [1.05, 1] }, 'back'); return f; },
    dim(t, keep, v1 = .26) { R.forEach((e, i) => { if (!keep.includes(i)) an($$('.gc,.gt', e), t, .3, { o: [1, v1] }); }); }, undim(t, v1 = .26, keep = []) { R.forEach((e, i) => { if (!keep.includes(i)) an($$('.gc,.gt', e), t, .3, { o: [v1, 1] }); }); },
    order(t, ord) { ord.forEach((i, k) => an(R[i], t + k * .03, .55, { y: [null, k * rh] }, 'io3')); sfx(t, 'sort'); }
  }; return api;
}
// 数が増える字
function count(el, t, d, a, b, f = yen) { el = $(el); hook(el, t, t + d, (u) => put2(el, f(Math.round(a + (b - a) * E.out3(Math.min(1, u / d)))))); }
const chipRow = (s, y, html, o = '') => add(s, `<div class="pl" style="top:${y}px;gap:18px;${o}">${html}</div>`);
const PERSON = (c, w = 60) => `<svg width="${w}" height="${w}" viewBox="0 0 60 60"><circle cx="30" cy="22" r="12" fill="${c}"/><path d="M8 56c0-14 10-21 22-21s22 7 22 21z" fill="${c}"/></svg>`;
// 会話の窓
function chat(s, y, h, name = '代理店とのやりとり（例）') { const e = add(s, `<div class="cw" style="top:${y}px;height:${h}px"><div class="hd">${IC('M5 5h14v10H11l-4 4v-4H5z', 44, 2.6)}${name}<em>会話はイメージ</em></div></div>`); return {
  e, me(yy, html, t, o = {}) { const m = add(e, `<div class="mb me" style="right:30px;top:${yy}px;${o.css || ''}">${html}</div>`); show(m, t, o.t1 || 1e9); an(m, t, .3, { s: [.2, 1], o: [0, 1] }, 'back'); sfx(t + .02, 'send', .8); return m; },
  ag(yy, html, t, o = {}) { const p = add(e, `<div class="ic-p" style="left:26px;top:${yy}px;background:#c9d6e8">${PERSON('#4a6386', 64)}</div>`), m = add(e, `<div class="mb ag" style="left:142px;top:${yy}px;${o.css || ''}"><span class="tys"><i></i><i></i><i></i></span><span class="rp">${html}</span></div>`), w = o.w ?? .7; show([p, m], t, o.t1 || 1e9); an(p, t, .28, { s: [0, 1] }, 'back'); an(m, t, .28, { s: [.2, 1], o: [0, 1] }, 'back'); show($('.tys', m), 0, t + w); show($('.rp', m), t + w); $$('.tys i', m).forEach((d, i) => hook(d, t, t + w, (u, T) => put(d, 'transform', `translateY(${(-10 * Math.max(0, Math.sin(T * 9 - i * .9))).toFixed(1)}px)`))); sfx(t + w, 'recv', .8); return m; } }; }
// ---- 小物 -------------------------------------------------------------------
const must = (ok, m) => { if (!ok) throw new Error('数字が合わない：' + m); };
const steps = (s, y, on, dark = true) => add(s, `<div class="pl" style="top:${y}px;gap:16px;align-items:center">${['見る', '読む', '聞く'].map((t, i) => `${i ? `<span style="color:${dark ? '#7fe3c4' : '#7b8a86'};display:flex">${IC('M9 5l7 7-7 7', 34, 3.4)}</span>` : ''}<span style="display:flex;align-items:center;gap:14px;height:84px;padding:0 34px;border-radius:99px;font-size:42px;font-weight:900;${i === on ? 'background:var(--ye);color:var(--ink)' : dark ? 'background:rgba(255,255,255,.12);color:#cfe3de' : 'background:#e8efed;color:#5f6d6a'}"><b class="num" style="font-size:50px">${i + 1}</b>${t}</span>`).join('')}</div>`);
const LOCK = (w) => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 100 120" style="overflow:visible"><g class="sh"><path d="M26 58V36a24 24 0 0 1 48 0v22" fill="none" stroke="#0f1d1b" stroke-width="12"/></g><rect x="10" y="52" width="80" height="62" rx="14" fill="#FBBC04" stroke="#0f1d1b" stroke-width="6"/><circle cx="50" cy="78" r="8" fill="#0f1d1b"/><path d="M50 82v14" stroke="#0f1d1b" stroke-width="7" stroke-linecap="round"/></svg>`;
const KEY = (w) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 120 60"><g fill="none" stroke="#0f1d1b" stroke-width="6" stroke-linejoin="round"><path d="M46 22h66v16h-10v12H90V38H78v10H66V38H46z" fill="#7fe3c4"/><circle cx="28" cy="30" r="24" fill="#7fe3c4"/><circle cx="24" cy="30" r="8" fill="#fff"/></g></svg>`;
const tag = (t, bg = 'var(--ink)', col = '#fff', fs = 40, x = '') => `<span class="w9" style="display:inline-block;padding:10px 30px 15px;border-radius:18px;background:${bg};color:${col};font-size:${fs}px;line-height:1.4;white-space:nowrap;${x}">${t}</span>`;


// 太い ○ △ ×
const MARK = (g, c, w, sw = 15) => `<svg width="${w}" height="${w}" viewBox="0 0 100 100" style="display:block" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${{ '○': '<circle cx="50" cy="50" r="38"/>', '△': '<path d="M50 14L90 84H10z"/>', '×': '<path d="M18 18l64 64M82 18L18 82"/>' }[g]}</svg>`;
