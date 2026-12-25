// 字幕・札・効果音。時刻は trip.js の動きに合わせてある
const OV = $('#ov');
// 見出し：lines を t0 で1文字ずつ出し、t1 で上へ消す
function hd(lines, t0, t1, o = {}) {
  const d = document.createElement('div'); d.className = 'hd ' + (o.cls || ''); d.style.cssText = `top:${o.y ?? 62}px;font-size:${o.size ?? 96}px;` + (o.css || ''); d.innerHTML = lines.map((l) => `<div class="ln">${rich(l)}</div>`).join(''); OV.appendChild(d);
  { const w = Math.max(...$$('.ln', d).map((l) => { l.style.display = 'inline-block'; const q = l.offsetWidth; l.style.display = ''; return q; })); if (w > 1000) d.style.fontSize = Math.floor((o.size ?? 96) * 1000 / w * 10) / 10 + 'px'; }
  show(d, t0, t1 < 1e8 ? t1 + .02 : 1e9); const st = o.st ?? .024, ls = $$('.ln', d), cs = $$('.c', d); if (t0 > 0) ls.forEach((l, i) => an($$('.c', l), (o.at && o.at[i]) ?? t0 + st * ls.slice(0, i).reduce((a, q) => a + $$('.c', q).length, 0), .42, { y: [56, 0], r: [9, 0], o: [0, 1] }, 'back', st));
  $$('.mk', d).forEach((k) => { const n = cs.indexOf(k.parentNode.querySelector('.c')); an(k, o.mk ?? t0 + n * st + .22, .4, { sx: [0, 1] }, 'io3'); }); if (t1 < 1e8) an(d, t1 - .2, .2, { y: [0, -34], o: [1, 0] }, 'in2'); if (t0 > 0 && o.sound !== false) sfx(t0, 'tick', .5); return d;
}
const pop = (el, t0, t1, o = {}) => { show(el, t0, t1 ?? 1e9); an(el, t0, .38, { s: [.3, 1], o: [0, 1] }, 'back2'); if (t1) an(el, t1 - .18, .18, { s: [1, .7], o: [1, 0] }, 'in2'); };
// ---- 1 ----
hd(['広告は<m>“好調”</m>。'], 0, 3.85, { size: 128, y: 118, mk: .5 }); sfx(.25, 'sort', 1); sfx(1.22, 'stamp', 1);
hd(['なのに、', 'ショールームは静か？'], 4.15, 8.35, { size: 100, y: 48, at: [4.15, 4.75] }); for (let i = 0; i < 9; i++) sfx(4.3 + i * .42, 'tock', i % 2 ? .8 : 1); sfx(4.75, 'wind', 1); sfx(7.92, 'beep', 1); sfx(8.32, 'beep', 1); sfx(8.62, 'engine', 1);
hd(['丸投げの現場で、', '実際にあったこと'], 8.95, 11.35, { size: 104, y: 52 });
// ---- 2 ----
hd(['縦型の動画が、', '<m>横長の枠</m>に'], 11.75, 14.95, { size: 104, y: 44 }); sfx(13.0, 'huh', 1);
hd(['自動の設定で、', '<m>出したくない所</m>に'], 15.35, 18.95, { size: 104, y: 44 }); sfx(14.95, 'pop', 1); for (let i = 1; i < 12; i++) sfx(15.75 + (i - 1) * .235, 'pop', 1);
hd(['“いいね”が、', 'ふえています！'], 19.3, 21.15, { size: 104, y: 44 }); for (let i = 0; i < 4; i++) { sfx(19.42 + i * .22, 'pop', .8); } for (let i = 0; i < 5; i++) sfx(20.0 + i * .25, 'gem', .5); hd(['押していたのは、', '<m>社内の人</m>'], 21.35, 23.05, { size: 104, y: 44 }); sfx(21.3, 'swap', 1); sfx(21.75, 'huh', 1);
// ---- 3 ----
hd(['代理店は、', '<m>そのままでいい</m>'], 23.65, 28.55, { size: 108, y: 44 }); sfx(24.5, 'brake', 1); sfx(25.6, 'lid', 1); sfx(27.15, 'hop', 1); sfx(28.0, 'stamp', .6);
hd(['数字を見て、', '<m>道をお伝えします</m>'], 28.95, 31.75, { size: 104, y: 44 }); sfx(28.75, 'engine', .7); sfx(32.3, 'stamp', .5);
{ const NS = 'http://www.w3.org/2000/svg', w = document.createElementNS(NS, 'svg'); w.id = 'wire'; w.setAttribute('viewBox', '0 0 1080 1350'); OV.appendChild(w); const wire = (t0, t1, from, pt, col) => { const l = document.createElementNS(NS, 'path'), c = document.createElementNS(NS, 'circle'); l.setAttribute('fill', 'none'); l.setAttribute('stroke', col); l.setAttribute('stroke-width', 7); l.setAttribute('stroke-linecap', 'round'); c.setAttribute('r', 13); c.setAttribute('fill', col); w.append(l, c); hook(OV, 0, 1e5, (u, t) => { const on = t >= t0 && t < t1; l.style.display = c.style.display = on ? '' : 'none'; if (!on) return; const p = pt(), k = E.out3(Math.min(1, (t - t0) / .3)), [a, b] = from; l.setAttribute('d', `M${a} ${b}L${r3(a + (p.x - a) * k)} ${r3(b + (p.y - b) * k)}`); c.setAttribute('cx', r3(p.x)); c.setAttribute('cy', r3(p.y)); c.setAttribute('opacity', k > .95 ? 1 : 0); }); };
  const at = (g, y) => () => { const q = new LP3D.THREE.Vector3(0, y, 0); g.updateWorldMatrix(true, false); return v.stage.project(q.applyMatrix4(g.matrixWorld)); };
  window.LAB = () => { wire(26.75, 31.35, [250, 1080], at(v.U.brief, .20), '#ffffff'); wire(28.3, 31.35, [840, 480], at(v.U.navi, .30), '#138275');
    const a = add(OV, '<div class="lab" style="left:56px;top:1062px"><small>運転席</small><b>いまの代理店</b></div>'), b = add(OV, '<div class="lab s" style="left:730px;top:356px"><small>助手席</small><b>しん</b></div>'); pop(a, 26.65, 31.4); pop(b, 28.2, 31.4); sfx(26.65, 'pop', 1); sfx(28.2, 'gem', 1); }; }
// ---- 4 ----
hd(['広告も、', '<m>8か所を点検</m>'], 32.95, 38.25, { size: 108, y: 44 }); hd(['見直す点を、', '<m>3つ</m>にしぼります'], 38.45, 40.95, { size: 104, y: 44 });
const NAME = ['配信面', 'スマホで最初の画面', '予算の舵取り', '計測', '自動の設定', '届け先', '予算の消化', '画像と動画'], T8 = [34.35, 34.85, 35.3, 35.75, 36.2, 36.65, 37.1, 37.55], HIT = [0, 3, 5];
{ const tk = add(OV, '<div class="tk"></div>'); show(tk, 34.2, 41.0); an(tk, 34.1, .35, { y: [260, 0] }, 'soft'); an(tk, 40.75, .25, { y: [0, 260] }, 'in2');
  NAME.forEach((n, i) => { const d = add(tk, `<div><em>${i + 1}</em><span>${n}</span></div>`), z = i < 7 ? T8[i + 1] : 38.4; show(d, T8[i], z); an(d, T8[i], .2, { y: [90, 0] }, 'out3'); sfx(T8[i], 'mark', 1, i);
    const p = add(OV, `<div class="pin"><b>${i + 1}</b>${HIT.includes(i) ? '<i>!</i>' : ''}</div>`); show(p, T8[i], 41.1); an(p, T8[i], .34, { s: [0, 1] }, 'back2'); an(p, 40.9, .2, { s: [1, 0] }, 'in2'); hook(p, 0, 1e5, () => { const [x, y, z2] = SPOT[i], q = new LP3D.THREE.Vector3(x, y, z2).applyMatrix4(v.car.group.matrixWorld), s = v.stage.project(q); put(p, 'left', r3(s.x) + 'px'); put(p, 'top', r3(s.y) + 'px'); });
    if (HIT.includes(i)) { const e = $('i', p), t0 = 38.55 + HIT.indexOf(i) * .32; show(e, t0); an(e, t0, .36, { s: [0, 1] }, 'back2'); an(p, t0, .18, { s: [1, 1.28] }, 'out2'); an(p, t0 + .18, .3, { s: [1.28, 1.12] }, 'io2'); sfx(t0, 'red', .8); } else an(p, 38.5, .3, { o: [1, .42] }, 'out2'); });
  const m = add(tk, `<div class="m3">${HIT.map((i) => `<span><em>${i + 1}</em>${NAME[i]}</span>`).join('')}</div>`); show(m, 38.4, 42); $$('span', m).forEach((e, i) => an(e, 38.55 + i * .32, .3, { o: [0, 1], y: [40, 0] }, 'back')); sfx(33.7, 'brake', .7); }
// ---- 5 ----
hd(['新車ディーラーを、', '<m>5年以上</m>担当'], 42.0, 48.95, { size: 104, y: 44, cls: 'w' }); sfx(41.05, 'engine', .8); sfx(41.3, 'whoosh', 1.2);
[['広告からの成果の数', '', 42.95, 44.95], ['成果1件の費用を改善', '', 45.45, 47.05], ['中古車の成約', 'チラシだけの時と比べて', 47.45, 48.95]].forEach(([a, b, t0, t1], i) => { const d = add(OV, `<div class="nl">${a}${b ? `<small>${b}</small>` : ''}</div>`); show(d, t0, t1); an(d, t0 + .1, .3, { y: [40, 0], o: [0, 1] }, 'out3'); an(d, t1 - .18, .18, { o: [1, 0] }, 'in2'); sfx(t0, 'boom', .8); sfx(t0 + .12, 'ask', 1); });
{ const n = add(OV, '<div class="nt">※担当している新車ディーラーでの実績。数字はおおよその値です</div>'); show(n, 42.6, 48.95); an(n, 42.6, .3, { o: [0, 1] }, 'out2'); an(n, 48.75, .2, { o: [1, 0] }, 'in2'); }
// ---- 6 ----
hd(['まずは、<m>0円</m>から'], 49.75, 56.3, { size: 124, y: 66 }); [50.05, 51.45, 52.85].forEach((t, i) => sfx(t, 'step', 1, i)); sfx(48.95, 'whoosh', 1.1);
// ---- 7 ----
hd(['まずは、広告の', '<m>無料点検</m>から'], 58.8, 1e9, { size: 104, y: 34 }); sfx(57.2, 'whoosh', 1); for (let i = 0; i < 4; i++) { sfx(58.05 + i * .25, 'brake', .5); sfx(58.5 + i * .25, 'step', .55, i); } for (let i = 0; i < 3; i++) sfx(58.95 + i * .3, 'beep', 1); sfx(59.6, 'brake', .6); sfx(60.0, 'final', 1); sfx(60.02, 'party', 1); sfx(60.75, 'horn', 1);
{ const c = add(OV, '<div class="cta"><span>無料点検を予約する</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 5.500L19.500 12L13 18.500"/></svg></div>'); show(c, 60.25); an(c, 60.25, .45, { s: [.3, 1], o: [0, 1] }, 'back2'); for (const t of [61.6, 63.0]) { an(c, t, .16, { s: [1, 1.05] }, 'out2'); an(c, t + .16, .3, { s: [1.05, 1] }, 'io2'); } sfx(60.3, 'pop', 1); }
window.READY = (async () => { await document.fonts.load('900 40px LatoV', '0123456789!'); await build(); LAB(); finish(); const S0 = seek; window.seek = (t) => { pose(t); v.stage.render(); return S0(t); }; window.seek(0); await new Promise((r) => setTimeout(r, 200)); window.seek(0); return true; })();
