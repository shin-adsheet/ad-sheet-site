// 3本の動画で共通の部品（場面・アイコン・カーソル・管理画面・表・聞き方の画面）
const stage = document.body;
const scene = (id, bg, t0, t1) => { const d = add(stage, `<div class="scene ${bg}" id="${id}"></div>`); show(d, t0, t1); return d; };
const RING = (w, sw = 5) => `<svg width="${w}" height="${w}" viewBox="0 0 36 36"><g transform="rotate(-90 18 18)" fill="none" stroke-width="${sw}"><circle cx="18" cy="18" r="14" stroke="#EA4335" stroke-dasharray="22 66"/><circle cx="18" cy="18" r="14" stroke="#FBBC04" stroke-dasharray="22 66" stroke-dashoffset="-22"/><circle cx="18" cy="18" r="14" stroke="#34A853" stroke-dasharray="22 66" stroke-dashoffset="-44"/><circle cx="18" cy="18" r="14" stroke="#4285F4" stroke-dasharray="22 66" stroke-dashoffset="-66"/></g><rect x="11.5" y="11.5" width="13" height="13" rx="3.5" fill="#34A853"/></svg>`;
const IC = (d, w = 34, sw = 2.3) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const CHEV = IC('M9 5l7 7-7 7', 34, 3), DOWN = IC('M6 9l6 6 6-6', 32, 2.4), CHECK = IC('M5 12.5l4.5 4.500L19 7.5', 40, 3.6);
const LOUPE = (w) => IC('M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.500L20 20', w, 2.6);
// 立体に見える数字（影を重ねる）
const EXT = (n, c = '#0b4a42', dx = 1, dy = 1.15) => Array.from({ length: n }, (_, i) => `${((i + 1) * dx).toFixed(1)}px ${((i + 1) * dy).toFixed(1)}px 0 ${c}`).join(',') + `,${n * dx + 6}px ${n * dy + 26}px 40px rgba(6,40,35,.35)`;

// ---- カーソル -----------------------------------------------------------------
add(stage, `<svg id="cur" viewBox="0 0 46 46"><path d="M5 3l30 17.5-13.3 3.6-6.9 12.900z" fill="#fff" stroke="#0f1d1b" stroke-width="3.4" stroke-linejoin="round"/></svg>`);
$('#cur').style.transformOrigin = '10px 8px';
const mv = (t, d, x, y, e = 'io3') => an('#cur', t, d, { x: [null, x - 10], y: [null, y - 8] }, e);
function click(t, x, y, col) { an('#cur', t - .09, .09, { s: [1, .78] }, 'out2'); an('#cur', t, .2, { s: [.78, 1] }, 'back'); const r = add(stage, `<div class="rip" style="left:${x}px;top:${y}px${col ? ';border-color:' + col : ''}"></div>`); show(r, t, t + .5); an(r, t, .5, { s: [.15, 1.15], o: [1, 0] }, 'out3'); sfx(t, 'click'); }

const fromTab = (sc, i, t0) => { { const w = 1080 / TABS.length; sc.dataset.cx = i * w + w / 2 + 'px'; }; sc.dataset.cy = '1860px'; an(sc, t0 - .2, .42, { cc: [0, 2250] }, 'io2'); sfx(t0 - .2, 'whoosh', .9); };
// ---- 章の表題（大きく出てから、左上に小さくおさまる） ---------------------------------
function chapter(sc, n, title, sub, t0) {
  const c = add(sc, `<div class="chn num">${n}</div>`), h = add(sc, `<div class="cht">${title}</div>`), s = add(sc, `<div class="chs">${sub}</div>`);
  c.style.textShadow = EXT(26); h.style.fontSize = '100px'; const w = h.offsetWidth, cw = c.offsetWidth, sw = s.offsetWidth;
  const hs = Math.min(1.7, 960 / w), k = .43;
  an(c, t0 + .02, .45, { x: [540 - cw / 2, 540 - cw / 2], y: [430, 430], s: [0, 1], r: [-24, 0] }, 'back2'); an(c, t0 + .95, .42, { x: [null, 54], y: [null, 158], s: [null, k] }, 'io3');
  an(h, t0 + .16, .4, { x: [540 - w * hs / 2, 540 - w * hs / 2], y: [1030, 960], s: [hs, hs], o: [0, 1] }, 'out3'); an(h, t0 + .95, .42, { x: [null, 54 + cw * k + 34], y: [null, 164], s: [null, Math.min(1, 800 / w)] }, 'io3');
  an(s, t0 + .32, .35, { x: [540 - sw / 2, 540 - sw / 2], y: [1280, 1230], o: [0, 1], s: [1, 1] }, 'out3'); an(s, t0 + .95, .42, { x: [null, 54 + cw * k + 38], y: [null, 290], s: [null, .92] }, 'io3');
  sfx(t0 + .02, 'boom', .9); sfx(t0 + .95, 'whoosh', .5);
}
// ---- 管理画面 -----------------------------------------------------------------
const MENU = ['分析情報', 'ブランド レポート', 'オークション分析', '検索語句', '広告が表示された<br>日時と場所', 'チャネルのパフォーマンス', 'ランディング ページ', 'レポート エディタ', 'ダッシュボード'];
const RAIL = [['M12 5v14M5 12h14', '作成'], ['M4 10v4h3l8 4V6l-8 4zM18 9.500a4 4 0 0 1 0 5', 'キャンペーン'], ['M7 4h10v5a5 5 0 0 1-10 0zM12 14v5M8.5 20h7M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3', '目標'], ['M14.5 6.500a4 4 0 0 0-5 5L4 17l3 3 5.5-5.500a4 4 0 0 0 5-5L15 12l-3-3z', 'ツール'], ['M3.5 6.500h17v11h-17zM3.5 10.500h17', '料金'], ['M12 15.500a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.600l2.1 2.100M16.3 16.300l2.1 2.100M18.4 5.600l-2.1 2.100M7.7 16.300l-2.1 2.1', '管理者']];
function admin(sc, id, main, o = {}) {
  const w = add(sc, `<div class="win" id="${id}"><div class="strip"><i></i><i></i><i></i>Google広告の管理画面<em>画面・数字はイメージ</em></div><div class="view"><div class="world"><div class="adm">
<div class="top"><div class="lg"></div><div class="selr"><span>すべてのキャンペーン</span><small>広告アカウント（例）</small></div><div class="ic">${[LOUPE(36), IC('M5 5h5v14H5zM14 5h5v14h-5z', 36), IC('M19 12a7 7 0 1 1-2-5l2 2M19 4v5h-5', 36), IC('M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM9.8 9.600a2.3 2.3 0 1 1 3.3 2.200c-.8.4-1.1.9-1.1 1.700M12 16.300v.01', 36)].join('')}</div></div>
<div class="rail">${RAIL.map(([d, t], i) => `<div class="${i === 1 ? 'on' : ''}"><span>${IC(d, 32)}</span>${t}</div>`).join('')}</div>
<div class="sub"><div class="it"><b>概要</b></div><div class="it"><b>最適化案</b></div><div class="it hd" data-k="hd"><b>分析情報とレポート</b>${DOWN}</div><div class="ls"><div class="in">${MENU.map((m, i) => `<div class="it" data-k="m${i}"><div class="hl"></div><b>${m}</b></div>`).join('')}</div></div><div class="it"><b>キャンペーン</b>${DOWN}</div><div class="it"><b>アセット</b>${DOWN}</div><div class="it"><b>オーディエンス、キー<br>ワード、コンテンツ</b>${DOWN}</div><div class="it" data-k="log"><div class="hl"></div><b>変更履歴</b></div></div>
<div class="main">${main}</div></div></div></div></div>`);
  const top = o.top ?? 430, hh = o.h ?? 1346, VX = 40, VY = top + 72, VW = 1000, VH = hh - 78; w.style.top = top + 'px'; w.style.height = hh + 'px'; const world = $('.world', w), adm = $('.adm', w), A = adm.getBoundingClientRect();
  const at = (q, px = .5, py = .5) => { const r = (typeof q === 'string' ? $(`[data-k="${q}"]`, w) : q).getBoundingClientRect(); return [r.left - A.left + r.width * px, r.top - A.top + r.height * py]; };
  let cam = null; const to = (t, d, fx, fy, s, ax, ay, e = 'io3') => { const x = Math.min(0, Math.max(VW - 1700 * s, ax - fx * s)), y = Math.min(0, Math.max(VH - 1640 * s, ay - fy * s)); an(world, t, d, { x: [null, x], y: [null, y], s: [null, s] }, e); cam = { x, y, s }; if (d > 0) sfx(t + d * .2, 'whoosh', .45); return cam; };
  const pt = (q, px, py) => { const [x, y] = Array.isArray(q) ? q : at(q, px, py); return [VX + cam.x + x * cam.s, VY + cam.y + y * cam.s]; };
  const ls = $('.ls', w), H = $('.in', w).offsetHeight; $$('.hl', w).forEach((h) => { h.style.opacity = 0; });
  const openList = (t) => { an(ls, t, .3, { h: [0, H] }, 'out3'); const c = $('[data-k="hd"] svg', w); an(c, t, .25, { r: [0, 180] }, 'out3'); };
  const pick = (k, t) => { const e = $(`[data-k="${k}"]`, w); an($('.hl', e), t, .16, { o: [0, 1], s: [.9, 1] }, 'out3'); hook(e, t, t + .01, (u, T) => { e.style.color = T >= t ? '#fff' : ''; }); };
  return { w, world, to, pt, at, openList, pick, H, keepOpen: () => { ls.style.height = H + 'px'; }, closed: () => { ls.style.height = '0px'; } };
}
const SKEL = (n, h) => `<div class="tbl">${Array.from({ length: n }, (_, i) => `<div style="display:flex;align-items:center;gap:40px;height:${h}px;padding:0 34px;${i ? 'border-top:3px solid #e8eaed' : ''}"><i style="width:${[420, 330, 470, 380, 300][i % 5]}px;height:34px;border-radius:17px;background:#e3e7e9"></i><i style="margin-left:auto;width:90px;height:30px;border-radius:15px;background:#e9edef"></i><i style="width:190px;height:30px;border-radius:15px;background:#e9edef"></i></div>`).join('')}</div>`;
const rowsHTML = (rows) => rows.map((r, i) => `<div class="rw" data-r="${i}"><div class="cn"><b>${r.n}</b><small>${r.s}</small></div><div class="cc mono">${r.c}</div><div class="cy mono">${r.y}</div></div>`).join('');
function table(w, rows, order, t0, RH = 184) { // 行の並び（はじめの順）
  const el = rows.map((_, i) => $(`.rw[data-r="${i}"]`, w)); order.forEach((i, k) => an(el[i], t0, 0, { y: [k * RH, k * RH] })); $('.rws', w).style.height = rows.length * RH + 'px'; w.style.setProperty('--rh', RH + 'px');
  return { el, sort(t, order2) { order2.forEach((i, k) => an(el[i], t + k * .03, .55, { y: [null, k * RH] }, 'io3')); }, red(i, tag, t) { const r = el[i]; r.insertAdjacentHTML('beforeend', `<div class="fr"></div><div class="tag">${tag}</div>`); const f = $('.fr', r), g = $('.tag', r); f.style.opacity = 0; an(f, t, .26, { o: [0, 1], s: [1.12, 1] }, 'back'); an(g, t + .12, .3, { s: [0, 1], o: [0, 1] }, 'back2'); hook(r, t, t + .01, (u, T) => { $('small', r).style.visibility = T >= t + .1 ? 'hidden' : ''; r.style.zIndex = T >= t ? 5 : ''; }); sfx(t, 'red'); }, dim(t, keep) { el.forEach((r, i) => { if (!keep.includes(i)) an($('.cn', r), t, .3, { o: [1, .28] }); if (!keep.includes(i)) { an($('.cc', r), t, .3, { o: [1, .28] }); an($('.cy', r), t, .3, { o: [1, .28] }); } }); } };
}
function pathChips(sc, names, y, t0, t1, hits, size = 32) {
  const d = add(sc, `<div class="path" style="top:${y}px">${names.map((n, i) => (n === '|' ? '<div style="flex-basis:100%;height:0"></div>' : `${i && names[i - 1] !== '|' ? CHEV : ''}<span style="font-size:${size}px">${n}<u>${n}</u></span>`)).join('')}</div>`); show(d, t0, t1);
  an(d, t0, .35, { y: [30, 0], o: [0, 1] }, 'out3'); an(d, t1 - .2, .2, { o: [1, 0], y: [0, -20] }, 'in2'); $$('span u', d).forEach((u, i) => { u.style.opacity = 0; an(u, hits[i], .18, { o: [0, 1], s: [1.18, 1] }, 'back'); }); return d;
}
const IMG = { thumbs: [352, 640], typing: [487, 640], magnify: [364, 640], point_r: [401, 640], tired: [582, 640], sheet: [480, 760], present: [413, 640], point_l: [421, 640], alert: [349, 640] };
// ---- 聞き方（黄色の画面） --------------------------------------------------------
function ask(id, t0, t1, lines, img, o = {}) {
  const sc = scene(id, 'g-yel', t0 - .16, t1 + .25); an(sc, t0 - .16, .28, { y: [1900, 0] }, 'out3'); const size = o.size || 104;
  add(sc, `<div class="askt" style="top:196px"><span>${IC('M5 5h14v10H11l-4 4v-4H5z', 50, 2.6)}代理店への聞き方</span></div>`); an($('.askt', sc), t0 + .02, .35, { y: [-60, 0], o: [0, 1] }, 'back');
  const h = lines.length * size * 1.45 + 120, b = add(sc, `<div class="bub" style="left:48px;top:360px;width:984px;height:${h}px;font-size:${size}px;line-height:1.45;padding-top:48px">${lines.map((l) => `<div>${rich(l)}</div>`).join('')}<svg class="tl" style="left:${o.tail || 600}px" viewBox="0 0 92 76"><path d="M4 0h84L30 72z" fill="#fff"/><path d="M4 4l26 68L88 4" fill="none" stroke="#0f1d1b" stroke-width="9" stroke-linejoin="round"/></svg></div>`);
  b.style.transformOrigin = `${(o.tail || 600) + 40}px 110%`; an(b, t0 + .12, .4, { s: [0, 1], r: [-4, 0] }, 'back'); an($$('.c', b), t0 + .3, .3, { y: [40, 0], o: [0, 1] }, 'back', .024);
  const m = add(sc, `<img class="abs" src="assets/${img}.webp" style="height:${o.mh || 920}px;left:0;top:${o.my || (360 + h + 64)}px;transform-origin:50% 100%">`); m.style.left = 540 + (o.dx || 0) - IMG[img][0] / IMG[img][1] * (o.mh || 920) / 2 + 'px'; an(m, t0 + .06, .45, { y: [420, 0], sy: [.8, 1], sx: [1.1, 1] }, 'back'); an(m, t0 + .9, .24, { y: [0, -34] }, 'out2'); an(m, t0 + 1.14, .22, { y: [-34, 0] }, 'in2');
  if (o.note) { const n = add(sc, `<div class="abs" style="left:0;right:0;top:1660px;display:flex;justify-content:center;z-index:5"><span class="w9" style="padding:16px 44px 22px;border-radius:24px;background:var(--ink);color:#fff;font-size:48px">${o.note}</span></div>`); an(n, t0 + .7, .35, { y: [90, 0], o: [0, 1] }, 'back'); }
  sfx(t0 - .16, 'whoosh', .8); sfx(t0 + .14, 'ask'); return sc;
}
// ---- 答え（下から出る黒いカード） ---------------------------------------------------
function answer(sc, t0, t1, lab, big, pct, l1, l2) {
  const a = add(sc, `<div class="ans"><div class="lab">${lab}</div><div class="big">${big}</div><div class="bar"><i></i></div><div class="leg"><span style="color:#ff8a7e">${l1}</span><span>${l2}</span></div><img class="abs" src="assets/tired.webp" style="right:26px;top:26px;height:372px;transform-origin:50% 100%"></div>`); an($('img', a), t0 + .28, .42, { s: [0, 1] }, 'back'); show(a, t0, t1); an(a, t0, .42, { y: [720, 0] }, 'out5'); an($('.bar i', a), t0 + .35, .7, { w: [0, 916 * pct] }, 'io3'); an($('.big', a), t0 + .5, .45, { s: [.2, 1], o: [0, 1] }, 'back2'); $('.big', a).style.transformOrigin = '0 80%'; sfx(t0, 'whoosh', .7); sfx(t0 + .55, 'stamp'); return a;
}

// 管理画面の「概要」の絵
const M0 = `<div class="m0"><h4>概要</h4><div style="margin-top:34px;display:grid;grid-template-columns:repeat(3,1fr);gap:26px">${['#1a73e8', '#EA4335', '#dadce0'].map((c) => `<div style="height:190px;border-radius:22px;background:${c};opacity:${c === '#dadce0' ? .7 : .85}"></div>`).join('')}</div><div style="margin-top:30px;height:470px;border-radius:22px;background:#fff;border:3px solid #dadce0;position:relative;overflow:hidden"><svg class="abs" style="left:0;bottom:0" width="1118" height="464" viewBox="0 0 1118 464" fill="none" stroke-width="9"><path d="M40 380L200 300 360 330 520 210 680 250 840 120 1080 90" stroke="#1a73e8"/><path d="M40 420L200 390 360 400 520 340 680 350 840 300 1080 290" stroke="#EA4335"/></svg></div></div>`;
