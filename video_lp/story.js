// トップページをまとめた1分の動画（64秒・120BPMで32小節）。場面＝シートの9マス
const TOTAL = 64; window.TOTAL = TOTAL; let S, e, L;

// ---- A1  “好調です”の中身（0〜8） ----
S = scene('A1', 'g-wht');
hd(S, ['“好調です”の中身、', '見たこと、ありますか？'], 0, 2.62, { y: 66, size: 88 });
hd(S, ['“好調”の裏に、', '気になる点が<r>3つ</r>'], 2.72, 1e9, { y: 66, size: 88 });
e = add(S, `<div class="rep" style="top:334px"><div class="t">${SHEET}<span>代理店_月次レポート</span></div>
<div class="rw" id="r1"><div class="k">広告費</div><div class="v num">¥2,399,400</div><div class="d num">+18%</div></div>
<div class="rw" id="r2"><div class="bgr"></div><div class="k">成果</div><div class="v num">186<small>件</small></div><div class="d num">+24%</div><div class="nt"><b>1</b>1件を、2回数えているかも</div></div>
<div class="rw" id="r3"><div class="bgr"></div><div class="k">うち社名検索</div><div class="v num">112<small>件</small></div><div class="nt"><b>2</b>約6割が、社名で探した人</div></div>
<div class="rw" id="r4"><div class="bgr"></div><div class="k">電話の問い合わせ</div><div class="v" style="font-size:50px">未計測</div><div class="nt"><b>3</b>成果に、入っていない</div></div>
<div class="rw" id="r5"><div class="k" style="font-size:48px">「好調に推移しています。」</div></div></div>`);
add(S, '<div class="fn" style="top:1282px;text-align:left;left:64px">※架空のレポートです</div>');
e = add(S, '<div class="stp" style="left:726px;top:560px">好調</div>'); show(e, .5, 2.75); an(e, .5, .17, { s: [2.3, 1], r: [-26, -13], o: [0, 1] }, 'in3'); an(e, .67, .5, { s: [1.07, 1] }, 'el'); an(e, 2.2, .55, { y: [0, 900], r: [null, 34] }, 'in3'); sfx(.67, 'stamp', 1.1);
an('#A1 .rep', .67, .4, { y: [12, 0] }, 'el');
e = chr(S, 'magnify', 852, 1338, 400, 0); an(e, 2.5, .22, { y: [0, -46] }, 'out2'); an(e, 2.72, .2, { y: [-46, 0] }, 'in2'); sfx(2.5, 'pop', .8);
e = add(S, `<div class="lens"><div class="h"></div><div class="g num"><span></span></div></div>`); show(e, 2.75, 6.75); L = [[2.75, 640, 1080], [3.16, 806, 478], [4.2, 806, 656], [5.24, 806, 834]];
an(e, 2.75, .001, { x: [L[0][1], L[0][1]], y: [L[0][2], L[0][2]], s: [.3, .3], o: [0, 1] }); an(e, 2.76, .4, { s: [.3, 1] }, 'back');
L.slice(1).forEach(([t, x, y]) => an(e, t - .36, .36, { x: [null, x], y: [null, y] }, 'io3')); an(e, 6.35, .4, { x: [null, 640], y: [null, 1080], s: [1, .3], o: [1, 0] }, 'in2');
{ const sp = e.querySelector('span'); hook(e, 0, 1e5, (u, t) => put2(sp, t < 3.98 ? '186' : t < 5.02 ? '112' : '？')); }
[['#r2', 3.22], ['#r3', 4.26], ['#r4', 5.30]].forEach(([q, t], i) => { an(q, t, .34, { h: [108, 178] }, 'out3'); an(q + ' .bgr', t - .04, .2, { o: [0, 1] }); an(q + ' .nt', t + .08, .36, { x: [-60, 0], o: [0, 1] }, 'back'); an(q + ' .nt b', t + .16, .4, { s: [0, 1] }, 'back2'); sfx(t, 'red', .9); });
go(8, 'B1');

// ---- B1  こんなこと、ありませんか（8〜16） ----
S = scene('B1', 'g-lt');
hd(S, ['こんなこと、ありませんか？'], 7.92, 1e9, { y: 76, size: 84 });
[['何を判断すればいいか分からない', 8.9], ['専門用語が、よく分からない', 9.6], ['提案は、いつも「予算の増額」', 10.3]].forEach(([s, t], i) => {
  e = add(S, `<div class="ck" style="top:${222 + i * 170}px"><div class="on"></div><div class="bx"></div><div class="bf">${SV('<path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" stroke-dasharray="1"/>', 24, 4, '#fff')}</div><div class="s">${s}</div></div>`);
  an(e, 8.02 + i * .1, .5, { x: [1000, 0] }, 'soft'); an(e.querySelector('.bf'), t, .3, { s: [0, 1] }, 'back2'); an(e.querySelector('.bf path'), t + .06, .22, { sd: [1, 0] }, 'out2'); an(e.querySelector('.on'), t, .16, { o: [0, 1] }); an(e, t, .4, { s: [.965, 1] }, 'el'); sfx(t, 'step', .8, i);
});
e = add(S, '<div class="abs" style="left:0;right:0;top:744px;height:606px;background:#fff;box-shadow:0 0 0 5px #a9bab6"></div>'); an(e, 11.1, .5, { y: [640, 0] }, 'out3'); sfx(11.1, 'whoosh', .7);
e = add(S, '<div class="abs" style="left:62px;top:790px;font-size:43px;line-height:62px">代理店に、不満やモヤモヤを<br>感じたことがある</div>'); an(e, 11.36, .4, { y: [40, 0], o: [0, 1] }, 'back');
e = add(S, '<div class="abs num" style="left:52px;top:956px;font-size:206px;line-height:1;white-space:nowrap"><span id="n75">0.0</span><small style="font-size:.5em">%</small></div>'); an(e, 11.5, .3, { o: [0, 1] }); count('#n75', 11.7, 1.3, 75.5, (v) => v.toFixed(1));
L = []; for (let i = 0; i < 110; i++) { const c = i % 11, r = Math.floor(i / 11); L.push(`<div class="dot" style="left:${606 + c * 41}px;top:${800 + r * 41}px;${i < 83 ? '' : ''}">${i < 83 ? '<i></i>' : ''}</div>`); } add(S, `<div id="dots">${L.join('')}</div>`); an('#dots .dot', 11.4, .3, { s: [0, 1] }, 'back', .003); an('#dots .dot i', 11.75, .26, { s: [0, 1] }, 'back', .0145); for (let i = 0; i < 12; i++) sfx(11.75 + i * .1, 'tick', .7);
e = add(S, '<div class="fn" style="top:1262px;text-align:left;left:62px">GI調べ（2023年）中小企業の経営者・役員110名</div>'); an(e, 11.6, .3, { o: [0, 1] });
go(16, 'C1');

// ---- C1  実際にあったこと（16〜22） ----
S = scene('C1', 'g-ink');
hd(S, ['丸投げの現場で、', '実際にあったこと'], 15.95, 1e9, { y: 60, size: 82, css: 'color:#fff' });
[[0, ['縦型の動画が、', '横向きの画面に'], 18.0], [1, ['頼んだ除外が、', 'されていない'], 18.8], [2, ['「使い切れない」と、', '単価を上げる'], 19.7]].forEach(([i, s, t]) => {
  e = add(S, `<div class="ir" style="top:${312 + i * 306}px">${i ? [0, PIC2, PIC3][i].replace(' class="pic"', '') : ''}<p>${s.join('<br>')}</p></div>`);
  if (i) { an(e, t, .5, { x: [1110, 0] }, 'soft'); sfx(t, 'swap', .8); an(e.querySelector('svg'), t + .3, .4, { s: [.9, 1] }, 'back2'); sfx(t + .3, 'miss', .55); } else { an(e, t + .1, .3, { o: [0, 1] }); an(e.querySelector('p'), t + .22, .4, { x: [50, 0], o: [0, 1] }, 'back'); }
});
e = add(S, `<div class="mon" style="z-index:5">${PIC1.replace(' class="pic"', '')}</div>`); an(e, 16.0, .5, { y: [900, 0] }, 'soft'); an(e, 17.95, .5, { x: [0, 24], y: [null, 6], sx: [1, .3217], sy: [1, .3217] }, 'io3'); sfx(17.95, 'whoosh', .8);
{ const hz = e.querySelectorAll('rect[fill="url(#hz)"]'), tx = e.querySelectorAll('text'); an([...hz], 16.75, .24, { o: [0, 1] }); an([...tx], 16.8, .3, { o: [0, 1] }); sfx(16.78, 'miss', .8); }
e = hd(S, ['縦型の動画が、横向きの画面に'], 16.5, 17.95, { y: 1104, size: 66, css: 'color:#fff' });
add(S, '<div class="fn" style="top:1272px">※実際の支援であったことを、匿名にして要約</div>');
go(22, 'C2');

// ---- C2  約半分（22〜28） ----
S = scene('C2', 'g-wht');
hd(S, ['第三者が入って、', '見直したら'], 21.95, 1e9, { y: 66, size: 88 });
add(S, '<div class="abs" style="left:0;right:0;top:1180px;height:170px;background:#0f1d1b;z-index:6"></div>');
add(S, '<div class="abs" style="left:0;right:0;top:1192px;text-align:center;font-size:58px;line-height:80px;color:#fff;z-index:7">1回の視聴あたりの費用</div><div class="abs" style="left:0;right:0;top:1276px;text-align:center;font-size:33px;line-height:46px;font-weight:700;color:#a9bab6;z-index:7">※動画広告の実例を、匿名にして要約</div>');
e = add(S, '<div class="br" id="b0" style="left:64px;height:760px;background:#5b6d69"><span>前</span></div>'); an(e, 22.05, .55, { h: [0, 760] }, 'soft');
e = add(S, '<div class="br" id="b1" style="left:384px;height:760px;background:#138275"><span>後</span></div>'); an(e, 22.15, .55, { h: [0, 760] }, 'soft'); sfx(22.05, 'whoosh', .7);
an('#b1', 23.86, .75, { h: [null, 380] }, (t) => { const q = E.el(Math.min(1, t * 1.02)); return t < .16 ? E.out2(t / .16) * 1.08 : 1 + (q - 1) * .55; });
e = chr(S, 'thumbs', 527, 420, 340, 0, { z: 5 }); show(e, 23.4); an(e, 23.4, .46, { y: [-520, 0] }, 'in2'); an(e, 23.86, .75, { y: [0, 380] }, (t) => { const q = E.el(Math.min(1, t * 1.02)); return t < .16 ? E.out2(t / .16) * 1.08 : 1 + (q - 1) * .55; }); sfx(23.86, 'boom', 1.1); sfx(23.4, 'pop', .6);
hd(S, ['約', '半分'], 24.15, 1e9, { y: 500, size: 194, st: .06, css: 'left:690px;right:24px;line-height:1.16;color:#138275', max: 366 }); sfx(24.15, 'gem', 1);
e = add(S, '<div class="abs" style="left:690px;right:24px;top:958px;text-align:center;font-size:96px;line-height:1.2">に</div>'); an(e, 24.5, .35, { y: [40, 0], o: [0, 1] }, 'back');
go(28, 'B2');

// ---- B2  代理店は、そのままでいい（28〜34） ----
S = scene('B2', 'g-ye');
hd(S, ['だから、代理店は'], 27.95, 1e9, { y: 62, size: 78 });
hd(S, ['<m>そのままでいい</m>'], 28.5, 1e9, { y: 172, size: 140, cls: 'wm', st: .035, mk: 28.95 }); sfx(28.5, 'boom', .8);
e = add(S, '<div class="nd" style="left:56px;top:954px;width:412px;height:232px;background:#fff;border:7px solid #0f1d1b"><b>代理店</b><small>運用を続ける</small></div>'); an(e, 29.4, .45, { s: [0, 1] }, 'back'); sfx(29.4, 'pop', .8);
e = add(S, '<div class="nd" style="left:612px;top:954px;width:412px;height:232px;background:#0f1d1b;color:#fff"><b>御社</b><small>最後に決める</small></div>'); an(e, 29.55, .45, { s: [0, 1] }, 'back');
[[0, '報告', 1030, 954], [1, '依頼', 1100, 1126]].forEach(([k, s, y, ty]) => { e = add(S, `<svg class="abs" style="left:476px;top:${y - 20}px;width:128px;height:44px" viewBox="0 0 128 44"><path d="${k ? 'M122 22H14' : 'M6 22h108'}" stroke="#0f1d1b" stroke-width="9" fill="none" pathLength="1" stroke-dasharray="1"/><path d="${k ? 'M28 4L6 22l22 18z' : 'M100 4l22 18-22 18z'}" fill="#0f1d1b"/></svg>`); an(e.querySelector('path'), 29.95, .3, { sd: [1, 0] }, 'io3'); an(e.querySelectorAll('path')[1] && [e.querySelectorAll('path')[1]], 30.12, .2, { o: [0, 1] }); e = add(S, `<div class="abs" style="left:470px;width:140px;top:${ty}px;text-align:center;font-size:42px;line-height:50px">${s}</div>`); an(e, 30.05, .25, { o: [0, 1] }); });
chr(S, 'point_r', 262, 956, 470, 30.35, { from: 'l' }); sfx(30.35, 'pop', .8);
e = add(S, '<div class="nd" style="left:532px;top:452px;width:492px;height:246px;background:#138275;color:#fff"><b style="font-size:68px">アドバイザー</b><small>御社の側の目</small></div>'); show(e, 30.8); an(e, 30.8, .42, { y: [-720, 0] }, 'in2'); an(e, 31.22, .5, { s: [1.05, 1] }, 'el'); sfx(31.22, 'stamp', .9);
e = add(S, '<svg class="abs" style="left:790px;top:706px;width:60px;height:244px" viewBox="0 0 60 244"><path d="M30 4v208" stroke="#138275" stroke-width="13" fill="none" pathLength="1" stroke-dasharray="1"/><path d="M4 196l26 42 26-42z" fill="#138275"/></svg>'); an(e.querySelector('path'), 31.4, .35, { sd: [1, 0] }, 'io3'); an([e.querySelectorAll('path')[1]], 31.62, .2, { o: [0, 1] });
e = add(S, '<div class="abs" style="right:304px;top:760px;text-align:right;font-size:50px;line-height:68px;white-space:nowrap">気になる点と<br>直し方</div>'); show(e, 31.6); an(e, 31.6, .4, { x: [-40, 0], o: [0, 1] }, 'back'); sfx(31.6, 'tick', .7);
hd(S, ['敵でも味方でもなく、御社の側'], 32.3, 1e9, { y: 1222, size: 66 });
go(34, 'A2', .95, { big: 1 });

// ---- A2  見るのは、この4つ（34〜42） ----
S = scene('A2', 'g-lt');
hd(S, ['見るのは、<m>この4つ</m>'], 33.95, 37.95, { y: 76, size: 96 });
hd(S, ['見つけたら、<m>直し方まで</m>'], 38.1, 1e9, { y: 76, size: 88 });
[[IC1, '広告アカウント', '予算・入札・除外'], [IC2, '計測', '二重に数えていないか'], [IC3, 'LP・導線', 'ボタンとフォームの場所'], [IC4, '体制・契約', '費用の内訳・持ち主']].forEach(([ic, h, p], i) => {
  const x = 52 + (i % 2) * 500, y = 268 + (i >> 1) * 436, t = 34.4 + i * .5; e = add(S, `<div class="tl" style="left:0;top:0">${ic}<h3>${h}</h3><p>${p}</p></div>`); an(e, 0, .001, { x: [x, x], y: [y, y] }); an(e, t, .42, { s: [0, 1], x: [x + 238, x], y: [y + 204, y] }, 'back'); sfx(t, 'step', .9, i);
  an(e, 38.0, .5, { x: [null, 64 + i * 244], y: [null, 250], s: [null, .463] }, 'io3'); an([...e.querySelectorAll('h3,p')], 38.0, .16, { o: [1, 0] }); an(e.querySelector('svg'), 38.0, .5, { y: [0, 74], s: [1, 1.36] }, 'io3');
}); sfx(38.0, 'whoosh', .8);
e = add(S, '<div class="ff" style="top:492px;border:8px solid #EA4335"><div class="hh" style="background:#c62f22">よくある例</div><p>1件の問い合わせが、<br>2件で数えられていた</p></div>'); an(e, 38.6, .45, { y: [900, 0] }, 'soft'); sfx(38.6, 'red', .8);
e = add(S, `<div class="abs" style="left:480px;top:812px;width:120px;height:104px;color:#138275">${SV('<path d="M12 3v17M4.500 13L12 20.500 19.500 13"/>', 24, 4.4)}</div>`); an(e, 39.7, .35, { y: [-50, 0], o: [0, 1] }, 'back');
e = add(S, '<div class="ff" style="top:926px;border:8px solid #138275"><div class="hh" style="background:#0b5a50">直し方</div><p>計測を直して、<br>実際の件数で判断</p></div>'); an(e, 40.0, .45, { y: [600, 0] }, 'soft'); sfx(40.0, 'gem', 1);
add(S, '<div class="fn" style="top:1274px">※特定の会社の例ではありません</div>'); an(S.lastChild, 40.2, .3, { o: [0, 1] });
go(42, 'A3');

// ---- A3  料金（42〜50） ----
S = scene('A3', 'g-wht');
hd(S, ['まずは、無料診断から'], 41.95, 1e9, { y: 76, size: 94 });
[['on', '無料診断', '<b>0</b>円', '', '60分で、<br>見直す点を3つ', 540, 42.4, 52], ['', '監査', '<b>10</b>万円', '税別', '4つを点検<br>約2週間', 640, 44.0, 384], ['', '顧問', '月<b>40</b>万円', '税別', '定例に同席<br>6か月から', 740, 45.0, 716]].forEach(([c, h, p, z, s, ht, t, x]) => { e = add(S, `<div class="sp ${c}" style="left:${x}px;height:${ht}px"><h3>${h}</h3><div class="p">${p}</div>${z ? `<em>${z}</em>` : ''}<small>${s}</small></div>`); an(e, t, .5, { y: [ht + 60, 0] }, 'soft'); sfx(t, 'step', 1, c ? 0 : x > 400 ? 3 : 1); });
add(S, '<div class="abs" style="left:0;right:0;bottom:0;height:176px;background:#0f1d1b;z-index:6"></div>');
e = chr(S, 'thumbs', 208, 636, 372, 0, { z: 8 }); show(e, 42.95); an(e, 42.95, .5, { y: [-700, 0] }, 'in2'); an(e, 43.45, .5, { sy: [.9, 1], sx: [1.08, 1] }, 'el'); sfx(43.45, 'tap', .9);
hd(S, ['続けるかは、<y>そのあとで</y>'], 46.2, 1e9, { y: 1204, size: 84, css: 'color:#fff', st: .03 });
go(50, 'B3');

// ---- B3  見る人（50〜56） ----
S = scene('B3', 'g-ink');
hd(S, ['見るのは、', '現場の運用者です'], 49.95, 1e9, { y: 58, size: 84, css: 'color:#fff' });
e = add(S, `<div class="av" style="left:64px;top:322px"><svg viewBox="0 0 36 36"><g fill="none" stroke-width="2"><circle cx="18" cy="18" r="17" stroke="#EA4335" stroke-dasharray="26.7 80.1"/><circle cx="18" cy="18" r="17" stroke="#FBBC04" stroke-dasharray="26.7 80.1" stroke-dashoffset="-26.7"/><circle cx="18" cy="18" r="17" stroke="#34A853" stroke-dasharray="26.7 80.1" stroke-dashoffset="-53.4"/><circle cx="18" cy="18" r="17" stroke="#4285F4" stroke-dasharray="26.7 80.1" stroke-dashoffset="-80.1"/></g></svg><b>松</b></div>`); an(e, 50.15, .45, { s: [0, 1] }, 'back'); { const g = e.querySelector('svg'); hook(g, 50, 60, (u) => { g.style.transform = `rotate(${(u * 26 - 90).toFixed(2)}deg)`; }); } sfx(50.15, 'pop', .9);
e = add(S, '<div class="abs" style="left:318px;top:316px;white-space:nowrap"><div style="font-size:98px;line-height:128px">松崎 慎</div><div style="font-size:46px;line-height:62px;color:#7fe3c4">Web広告アドバイザー・運用歴 約7年</div></div>'); an([...e.children], 50.35, .45, { x: [90, 0], o: [0, 1] }, 'back', .12); { const w = e.children[1]; const k = Math.min(1, 700 / w.offsetWidth); w.style.fontSize = 46 * k + 'px'; w.style.display = 'inline-block'; }
[['5.7', '倍', '広告からの年間売上', 'スポーツインナー（EC）', 51.3], ['2', '倍以上', '広告からの成果の数', '新車ディーラー', 52.1], ['2.5', '倍', '数字のズレを発見', 'リフォーム関連', 52.9]].forEach(([n, u, a, b, t], i) => { e = add(S, `<div class="rr" style="top:${606 + i * 202}px"><div class="v"><span class="num">${n}</span>${u}</div><p>${a}<small>${b}</small></p></div>`); an(e, t, .4, { x: [500, 0], o: [0, 1] }, 'soft'); count(e.querySelector('.num'), t + .1, .7, +n, (v) => (n.includes('.') ? v.toFixed(1) : String(Math.round(v)))); an(e.querySelector('.v'), t + .75, .4, { s: [1.1, 1] }, 'el'); sfx(t, 'swap', .6); sfx(t + .75, 'gem', .8); });
add(S, '<div class="fn" style="top:1256px">※担当した案件での実績。条件は案件ごとに違います</div>');
go(56.1, 'ALL', 1.15, { big: 1 });

// ---- C3  まずは、見せてください（56〜64） ----
S = scene('C3', 'g-tea'); go(58.05, 'C3', 1.05, { big: 1 });
hd(S, ['まずは、見せてください'], 57.9, 1e9, { y: 78, size: 92, css: 'color:#fff', st: .03 });
e = add(S, `<div class="btn">無料診断を予約${SV('<path d="M4 12h15M12.500 5.500L19 12l-6.500 6.500"/>', 24, 3.2)}</div>`); an(e, 58.45, .5, { s: [0, 1] }, 'back'); an(e, 60.5, .12, { s: [null, .94] }, 'out2'); an(e, 60.62, .5, { s: [null, 1] }, 'el'); an(e, 62.0, .5, { s: [1.035, 1] }, 'el'); an(e, 63.0, .5, { s: [1.035, 1] }, 'el'); sfx(58.45, 'ask', 1); sfx(60.5, 'click', 1);
e = add(S, '<div class="abs" style="left:110px;top:640px;width:860px;height:172px;border-radius:999px;border:10px solid #fff;z-index:0"></div>'); show(e, 60.5, 61.3); an(e, 60.5, .7, { sx: [1, 1.22], sy: [1, 1.9], o: [.9, 0] }, 'out3');
chr(S, 'present', 540, 652, 400, 58.8, { from: 'b', z: 0 }); $('#C3 .btn').style.zIndex = 5; sfx(58.8, 'pop', .8);
[['0', '円', '無料診断'], ['60', '分', 'オンライン'], ['3', 'つ', '見直す点']].forEach(([n, u, s], i) => { e = add(S, `<div class="b3" style="left:${110 + i * 292}px"><span class="num">${n}</span>${u}<small>${s}</small></div>`); an(e, 59.3 + i * .22, .42, { y: [90, 0], o: [0, 1] }, 'back'); sfx(59.3 + i * .22, 'step', .9, i); });
e = add(S, '<div class="abs" style="left:0;right:0;top:1190px;text-align:center;font-size:52px;line-height:70px">しんのWeb広告セカンドオピニオン</div>'); an(e, 60.0, .4, { y: [40, 0], o: [0, 1] }, 'back'); sfx(61.9, 'final', 1);
