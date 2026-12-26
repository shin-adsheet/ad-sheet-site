(() => {
'use strict';
const $ = i => document.getElementById(i), K = window.Kigen, ASSET = 'img/', OCR = 'ocr/worker.js', OCR_ALL = 0/*OCR_ALL*/;
const WD = '日月火水木金土', p2 = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`, sl = d => `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
const md = d => `${d.getMonth() + 1}月${d.getDate()}日`, mdw = d => `${md(d)}（${WD[d.getDay()]}）`, ms = d => `${d.getMonth() + 1}/${d.getDate()}`;
const dotd = d => `${String(d.getFullYear()).slice(2)}.${p2(d.getMonth() + 1)}.${p2(d.getDate())}`;
const unIso = v => { const m = /^(\d{4})-(\d+)-(\d+)$/.exec(v || ''); return m && +m[1] > 1999 ? K.mk(+m[1], +m[2], +m[3]) : null; };
const el = (t, c, ...k) => { const e = document.createElement(t); if (c) e.className = c; e.append(...k.flat().filter(x => x != null)); return e; };
const btn = (c, t, f) => { const b = el('button', c, t); b.type = 'button'; b.onclick = f; return b; };
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const uniq = a => [...new Set(a)];
const cn = c => { const m = /^(title|body|link description|long headline|headline|description|(?:ad )?text)\s*(\d*)$/i.exec(c || ''); return m ? `${{ title: '見出し', body: '本文', 'link description': 'リンクの説明', 'long headline': '長い見出し', headline: '見出し', description: '説明文' }[m[1].toLowerCase()] || '本文'}${m[2]}（${c}）` : c; };

const LAB = { over: '過ぎている', plan: '予定のまま', gap: 'ページと違う', wday: '曜日ちがい', season: '季節外れ', year: '古い年号', check: '要確認', soon: 'まもなく', ok: 'まだ先' };
const GRP = { over: 'over', plan: 'over', gap: 'zure', wday: 'zure', season: 'zure', year: 'zure', check: 'check', soon: 'soon', ok: 'ok' };
const TAB = [['all', 'すべて'], ['over', '過ぎている'], ['zure', 'ずれている'], ['soon', 'まもなく'], ['check', '要確認'], ['ok', 'まだ先'], ['done', '確認済み']];
const S = { files: [], pics: [], flt: 'all', q: '', to: null, own: new Map(), full: new Set(), day: null, more: 0, done: new Set() };
let R = null, cards = [], seq = 1;
try { JSON.parse(localStorage.getItem('kigen.done') || '[]').forEach(x => S.done.add(x)); } catch {}

const base = () => unIso($('base').value) || today();
const opts = () => ({ base: base(), soon: +$('soon').value, all: $('all').checked });
const isSample = () => !$('src').value.trim() && !$('page').value.trim() && !S.files.length && !S.pics.length;

/* 最初に出しておく、架空のお店の見本 */
function sample(b) {
  const A = n => K.addDays(b, n), le = new Date(b.getFullYear(), b.getMonth(), 0), m = b.getMonth() + 1, on = 'アクティブ', w = A(20);
  const sea = m <= 4 ? 'クリスマス限定クーポンを配布中' : m <= 8 ? 'ホワイトデーのギフトを予約受付中' : 'サマーセール開催中。人気のプランが割引に';
  const from = sl(A(-Math.min(17, Math.max(1, b.getDate() - 1)))), old = `${md(le)}までのご入会で入会金無料`;
  return [['キャンペーン名', '広告の名前', '配信ステータス', '掲載開始日', 'メインテキスト', '見出し', 'リンクの説明'],
    ['入会キャンペーン', '入会_動画A', on, from, '24時間営業、駅から徒歩3分。手ぶらで通えるジムです。', `入会金0円、${md(A(5))}まで`, old],
    ['入会キャンペーン', '入会_静止画B', on, from, '個室シャワーと女性専用エリアがあります。', '手ぶらで通えるジム', old],
    ['完成見学会', '見学_カルーセル', on, sl(A(-52)), `${md(A(-58))}から${md(A(-26))}まで、完成見学会を開催します。`, '予約制でゆっくり見学', '詳しくはこちら'],
    ['体験レッスン', '体験_静止画C', on, sl(A(-60)), '平日15時までのご予約で、初回1,000円。', `体験は${md(A(9))}まで`, 'はじめての方も安心'],
    ['新しいお店', '開店_動画', on, sl(A(-45)), `${md(A(-20))}グランドオープン予定。先行入会を受け付けています。`, '駅前に新しいお店', ''],
    ['冬の講座', '講座_静止画', on, sl(A(-15)), '少人数でていねいに教えます。', `申込みは${md(w)}（${WD[new Date(w.getFullYear() - 1, w.getMonth(), w.getDate()).getDay()]}）まで`, '定員6名'],
    ['セール', 'セール_動画', on, sl(A(-150)), sea, '人気のプランを紹介', 'オンラインショップ'],
    ['料金ページ', '料金_検索', on, sl(A(-400)), '料金とプランをまとめて比較できます。', `${b.getFullYear() - 1}年最新版の料金表`, '3分で分かる'],
    ['紹介', '紹介_静止画', on, sl(A(-10)), `お友だちの紹介は${md(A(40))}まで。`, 'ふたりで通う', ''],
    ['通年', '通年_動画', on, sl(A(-90)), 'はじめての方も、スタッフがご案内します。', '見学はいつでも', '予約はウェブから'],
    ['旧キャンペーン', '旧_静止画', '停止中', sl(A(-200)), `${md(A(-120))}までの特典です。`, '終了しました', '']];
}

const cnt = n => (n < 10 ? n + 'つ' : n + '件'), count = (g, ...k) => g.filter(x => k.includes(GRP[x.kind])).length;
const tell = g => { const a = count(g, 'over', 'zure'), b = count(g, 'soon'), c = count(g, 'check'); return [a && `直したい文が${cnt(a)}`, b && `もうすぐ切れる文が${cnt(b)}`, c && `確かめたい文が${cnt(c)}`].filter(Boolean).join('、'); };
/* 入っているもの全部を調べる */
function gather() {
  const o = opts(), pt = $('page').value, r = { sample: isSample(), ads: 0, skipped: 0, items: [], page: null, dates: [] };
  if (pt.trim()) { o.page = K.pageLimits(pt, o); r.page = o.page; }
  const ck = [+o.base, o.soon, o.all, hash(pt)].join();
  const take = c => { r.ads += c.ads.length; r.skipped += c.skipped; r.items.push(...c.items); return c; };
  if (r.sample) take(K.check(sample(o.base), o));
  if ($('src').value.trim()) take(K.check($('src').value, o));
  S.files.forEach(f => {
    if (f.bad) return; // 開けなかったファイル
    if (f.ck !== ck) { f.cr = K.check(f.rows || f.text, o); f.ck = ck; } const c = take(f.cr); c.ads.forEach(a => { a.from = f.name; });
    Object.assign(f, { n: c.ads.length, off: c.skipped, media: c.media, empty: !c.ads.length && !c.skipped && c.rows > 0, tell: tell(K.group(c.items)) });
  });
  S.pics.forEach(p => {
    if (p.state !== 'done') return;
    const ad = { pic: p.id, p, name: [p.name], start: null, stop: null, texts: p.frames.map(f => ({ col: p.mov ? `${f.t}の画面` : '画像の文字', text: f.text, frame: f })) }; let it = K.lookAt(ad, o);
    if (p.mov) { // 同じ期限が何度も映るので、いちばんはっきり読めた画面だけを残す
      const best = new Map(), key = i => i.kind + '|' + (i.date ? +i.date : i.clip.hit), sure = i => Math.min(1, ...p.frames[i.ti].lines.filter(l => l.b > i.pos[0] && l.a < i.pos[1]).map(l => l.conf));
      it.forEach(i => { const k = key(i), s = sure(i); if (!best.has(k) || best.get(k)[1] < s) best.set(k, [i.ti, s]); }); it = it.filter(i => best.get(key(i))[0] === i.ti); K.siblings(it);
    }
    p.tell = tell(K.group(it)); p.lim = it.length; r.items.push(...it);
  });
  if (pt.trim()) { // ページのほうに残っている古い期限も知らせる
    const ad = { isPage: true, name: ['リンク先ページ'], start: null, stop: null, texts: [{ col: 'ページの文', text: pt }] };
    r.items.push(...K.lookAt(ad, { base: o.base, soon: o.soon }).filter(i => (i.kind === 'over' || i.kind === 'wday') && !i.relative));
  }
  return r;
}

/* ---- 直した文 ---- */
const auto = b => { const e = K.endOfMonth(b.getFullYear(), b.getMonth() + 1); return K.days(e, b) >= 7 ? e : K.endOfMonth(b.getFullYear(), b.getMonth() + 2); };
const isDateFix = f => f.fix && ['date', 'month', 'rel'].includes(f.fix.type);
function fixOf(g) {
  const late = ['soon', 'ok', 'gap'].includes(g.kind), use = g.kind === 'check' ? [] : g.finds.filter(f => f.fix && (late ? f.kind === g.kind : !['soon', 'ok', 'check'].includes(f.kind)));
  if (!use.length && g.kind === 'check') use.push(...g.finds.filter(f => f.fix && f.fix.type === 'rel')); // 「今月末まで」は、日付で書いた文を見せる
  if (!use.length) return null;
  const f = use.find(isDateFix), b = base(); let to = null, why = '';
  if (f) {
    const live = f.page && f.page.live.length && +f.page.live[0].date !== +f.date ? f.page.live[0].date : null, sib = !late && !g.ads[0].pic && !g.ads[0].isPage && f.other && f.other.col !== f.col && K.days(b, f.other.date) <= 0 && f.other.date > f.date ? f.other : null;
    if (S.own.has(g.key)) to = S.own.get(g.key);
    else if (S.to) to = S.to;
    else if (live) { to = live; why = 'リンク先ページの期限に合わせました'; }
    else if (sib) { to = sib.date; why = `同じ広告の${cn(sib.col)}に合わせました`; }
    else if (g.kind === 'check') to = K.endOfMonth(b.getFullYear(), b.getMonth() + 1);
    else { to = auto(b); if (to <= f.date) to = K.endOfMonth(f.date.getFullYear(), f.date.getMonth() + 2); }
  }
  const reps = K.fixParts(g.text, use, to), text = K.fixText(g.text, use, to);
  return text == null ? (f ? { same: true, to, why } : null) : { reps, text, to, why };
}
const cutL = (s, n) => { s = s.slice(-n); return /^[\udc00-\udfff]/.test(s) ? s.slice(1) : s; }, cutR = (s, n) => { s = s.slice(0, n); return /[\ud800-\udbff]$/.test(s) ? s.slice(0, -1) : s; };
/* 見つけた所のまわりだけを見せる。marks = [始まり, 終わり, 色, 新しい文字] */
function pieces(text, marks, full) {
  const out = [], W = 28, one = s => (full ? s : s.replace(/\s*\n+\s*/g, ' ')); let at = 0;
  marks.forEach(([a, b, c, v], i) => {
    let pre = text.slice(at, a);
    if (!full && pre.length > (i ? W * 2 : W) + 6) pre = i ? cutR(pre, W) + '…' + cutL(pre, W) : '…' + cutL(pre, W);
    const s = one(v == null ? text.slice(a, b) : v); out.push(one(pre), c == null ? s : el('mark', c, s)); at = b;
  });
  let post = text.slice(at); if (!full && post.length > W + 6) post = cutR(post, W) + '…';
  out.push(one(post)); return out;
}
function spans(g) { // 重なりのない、見つけた所の一覧
  const a = []; g.finds.slice().sort((x, y) => x.pos[0] - y.pos[0]).forEach(f => { if (!a.length || f.pos[0] >= a[a.length - 1].pos[1]) a.push(f); }); return a;
}
const long = g => { const s = spans(g); let at = 0; return s.some((f, i) => { const r = f.pos[0] - at > (i ? 62 : 34); at = f.pos[1]; return r; }) || g.text.length - at > 34; };
const applyIn = (t, reps, a, b) => { let s = '', at = a; reps.filter(r => r[0] >= a && r[1] <= b).forEach(([p, q, v]) => { s += t.slice(at, p) + v; at = q; }); return s + t.slice(at, b); };
const half = s => [...s].reduce((n, c) => n + (/[\x20-\x7e\uff61-\uff9f]/.test(c) ? 1 : 2), 0);
const wide = s => [...s].reduce((n, c) => n + (/[.,:;'|!ijl\s()\-]/.test(c) ? .6 : /[MW%@]/.test(c) ? 1.5 : /[\x20-\x7e\uff61-\uff9f]/.test(c) ? 1.08 : 2), 0); // 文字のおおよその幅
function limit(g) { // Google広告は文字数の上限が決まっている
  if (g.ads[0].media !== 'Google広告') return 0; const c = g.cols[0] || '';
  return /^(?:headline|広告見出し)[\s\d]*$/i.test(c) ? 30 : /^(?:long headline|長い(?:広告)?見出し|description|説明文?)[\s\d]*$/i.test(c) ? 90 : 0;
}

/* ---- 理由 ---- */
const dayText = f => (f.kind === 'season' || f.kind === 'year' || f.kind === 'wday' ? '' : f.days == null ? '' : f.days > 0 ? `${f.days}日すぎ` : f.days === 0 ? '今日まで' : `あと${-f.days}日`);
function reasons(g) {
  const a = [], add = (t, h) => { if (t && !a.some(x => x[0] === t)) a.push([t, h]); }, many = g.ads.length > 1, ad = g.ads[0];
  if (g.after && ['over', 'season'].includes(g.kind)) add(many ? `${g.after}本は、${g.kind === 'season' ? '時期' : '期限'}を過ぎてから出稿` : `${g.kind === 'season' ? '時期' : '期限'}を過ぎてから出稿（掲載開始 ${sl(ad.start)}）`, 1);
  g.finds.forEach(f => {
    if (f.kind === 'wday') { add(`${f.date.getFullYear()}年の${md(f.date)}は${WD[f.wrong.right]}曜日`); if (f.wrong.year && f.wrong.year < f.date.getFullYear()) add(`${WD[f.wrong.wrote]}曜日になるのは${f.wrong.year}年。前の文の使い回しかもしれません`); }
    else if (f.kind === 'plan') add(`${md(f.date)}は過ぎているので、もう予定ではありません`);
    else if (f.kind === 'season') add(`「${f.season}」の時期は${md(f.date)}ごろまで`);
    else if (f.kind === 'year') add(f.wear ? `${f.wear}の時期は${sl(f.date)}ごろまで` : `いまは${f.now}年${f.fy ? '度' : ''}。中身も新しいかを確かめてから直します`);
    else if (f.kind === 'check') add(f.relative ? '出した日が分からないと、過ぎたかどうかを決められません。「掲載開始日」の列があると調べられます' : '年の記載がないので、過ぎたのか来年の期限なのかを決められません');
    if (f.page && f.kind !== 'wday') {
      if (f.page.same) add(f.kind === 'over' ? 'リンク先ページも、同じ期限のまま' : 'リンク先ページの期限と同じ');
      else if (f.page.live.length) add(`リンク先ページには「${uniq(f.page.live.slice(0, 2).map(p => p.clip.hit)).join('」「')}」`, f.kind === 'gap');
      else if (f.page.none) add('リンク先ページには、期限の記載が見つかりません');
      else add('リンク先ページの期限は、もう過ぎています', f.kind === 'gap');
    }
    if (f.relative && f.date && ad.start) add(`出稿した${sl(ad.start)}から数えると、期限は${sl(f.date)}`);
    if (f.other && K.days(f.other.date, f.date) !== 0 && !g.finds.some(x => x.clip.hit === f.other.hit)) add(ad.isPage ? `ページの別の所には「${f.other.hit}」` : `同じ${ad.pic ? '動画' : '広告'}の${cn(f.other.col) || '別の文'}には「${f.other.hit}」`);
    if (f.kind === 'soon' && !many) add(ad.noStop ? '終了日の設定がないので、期限のあとも流れ続けます' : ad.stop ? `配信は${sl(ad.stop)}まで続く設定` : '');
    if (f.kind === 'over' && f.guessed && f.days > 60 && !ad.start && !ad.isPage && !(f.page && (f.page.same || f.page.live.length))) add('年の記載がありません。来年の期限なら「確認済みにする」で消せます');
  });
  return a.slice(0, 5);
}

/* ---- 1件ぶんの表示 ---- */
const one = s => s.replace(/\s*\n+\s*/g, ' ').trim();
const who = a => a.name.join(' ＞ ') + (a.from && S.files.length > 1 ? `　${a.from}` : '');
function picture(g) { // 画像の中の、期限の場所を赤い枠で示す
  const f = g.finds[0].ad.texts[g.finds[0].ti].frame, c = el('canvas'), NS = 'http://www.w3.org/2000/svg', v = document.createElementNS(NS, 'svg');
  c.width = f.small.width; c.height = f.small.height; c.getContext('2d').drawImage(f.small, 0, 0); c.setAttribute('role', 'img'); c.setAttribute('aria-label', `${g.ads[0].name[0]}。赤い枠の中に「${g.top.clip.hit}」`);
  v.setAttribute('viewBox', `0 0 ${f.w} ${f.h}`); v.setAttribute('aria-hidden', 'true');
  g.finds.forEach(x => f.lines.forEach(l => {
    const a = Math.max(x.pos[0], l.a), b = Math.min(x.pos[1], l.b); if (a >= b) return;
    const t = f.text.slice(l.a, l.b), all = wide(t) || 1, x0 = wide(t.slice(0, a - l.a)) / all, x1 = wide(t.slice(0, b - l.a)) / all, tall = l.dv > l.du * 1.6 && !l.th, r = document.createElementNS(NS, 'rect'), pad = Math.min(l.du, l.dv) * .1;
    const q = tall ? { x: l.u0, y: l.v0 + l.dv * x0, width: l.du, height: l.dv * (x1 - x0) } : { x: l.u0 + l.du * x0, y: l.v0, width: l.du * (x1 - x0), height: l.dv };
    Object.entries({ x: q.x - pad, y: q.y - pad, width: q.width + pad * 2, height: q.height + pad * 2, rx: 6, fill: 'none', stroke: '#fff', 'stroke-width': 7, 'vector-effect': 'non-scaling-stroke', transform: l.th ? `rotate(${l.th * 180 / Math.PI})` : '' }).forEach(([k, z]) => z !== '' && r.setAttribute(k, z));
    const r2 = r.cloneNode(); r2.setAttribute('stroke', { soon: '#d18f00', ok: '#138275' }[x.kind] || '#d0390a'); r2.setAttribute('stroke-width', 4); v.append(r, r2);
  }));
  return el('div', 'pic', c, v);
}
function fixed(g, fx, full) { // 直した文と、コピーのボタン
  if (fx.same) return [el('p', 'sm', 'いまの文と同じ期限です。新しい期限を選ぶと、直した文が出ます。')];
  const shot = !!g.ads[0].pic, pic = shot || !!g.ads[0].isPage, out = [], lim = limit(g), n = half(fx.text);
  const marks = spans(g).map(f => { const v = applyIn(g.text, fx.reps, f.pos[0], f.pos[1]); return [f.pos[0], f.pos[1], v !== g.text.slice(...f.pos) ? 'n' : null, v]; });
  if (pic) marks.filter(m => m[2]).forEach(m => out.push(el('p', 'tx', one(g.text.slice(m[0], m[1])), ' → ', el('mark', 'n', one(m[3])))));
  else out.push(el('p', 'tx' + (full ? ' all' : ''), pieces(g.text, marks, full)));
  if (fx.why) out.push(el('p', 'sm', fx.why));
  out.push(el('div', 'ft', btn('bt', pic ? '内容をコピー' : '文をコピー', () => copy(pic ? picNote(g, fx) : fx.text, pic ? '差し替えの内容をコピーしました' : '直した文をコピーしました')),
    pic ? el('span', 'sm', !shot ? 'ページの書きかえが必要です' : g.ads[0].p.mov ? '動画の作り直しが必要です' : '画像の作り直しが必要です') : lim && n > lim ? el('span', 'sm bad', `上限を${n - lim}字こえます（半角${lim}字まで）`) : el('span', 'sm', lim ? `半角${n}字（上限${lim}字）` : `${[...fx.text].length}字`)));
  return out;
}
function card(g) {
  const t = g.top, sp = spans(g), full = S.full.has(g.key), fx = fixOf(g), shot = !!g.ads[0].pic, pic = shot || !!g.ads[0].isPage, li = el('li', g.done ? 'off' : '');
  const lc = el('div', 'lc'); if (t.date && t.kind !== 'season' && t.kind !== 'year') lc.append(el('b', 'dot', dotd(t.date))); else lc.append(el('b', 'dot t', t.season || (t.wear ? t.wear : t.year ? `${t.year}年` : t.clip.hit)));
  lc.append(el('span', 'k ' + g.kind, LAB[g.kind]), el('span', '', dayText(t)));
  const now = el('div', 'nw0'), w = el('p', 'who', who(g.ads[0]) + (g.cols.length ? '　／　' + g.cols.slice(0, 2).map(cn).join('・') : '')); now.append(w);
  if (g.ads.length > 1) { const d = el('details', 'who', el('summary', '', `同じ文の広告がほかに${g.ads.length - 1}本`), el('ul', '', g.ads.slice(1, 60).map(a => el('li', '', who(a))), g.ads.length > 60 ? el('li', '', `ほか${g.ads.length - 60}本`) : null)); now.append(d); }
  if (shot) now.append(picture(g));
  const col = k => ({ soon: 'y', check: 'y', ok: 'g' }[k] || '');
  now.append(el('p', 'tx' + (full ? ' all' : ''), pieces(g.text, sp.map(f => [f.pos[0], f.pos[1], col(f.kind)]), full)), el('ul', 'why', reasons(g).map(([x, h]) => el('li', h ? 'h' : '', x))));
  const box = el('div', 'fx');
  if (fx) {
    const late = g.kind === 'soon' || g.kind === 'ok', hh = el('div', 'hh', el('span', '', g.kind === 'check' ? '日付で書いた文' : g.kind === 'gap' && !pic && fx.why ? 'ページに合わせた文' : late ? `延ばす場合の${pic ? '文字' : '文'}` : pic ? '差し替える文字' : '直した文'));
    if (fx.to) { // 打っている途中で入力欄を作り直さないように、下の文だけを書きかえる
      const i = el('input', 'in'); i.type = 'date'; i.value = iso(fx.to); i.dataset.k = 'dt' + g.id;
      i.onchange = () => { const d = unIso(i.value); if (!d) return; S.own.set(g.key, d); while (hh.nextSibling) hh.nextSibling.remove(); box.append(...fixed(g, fixOf(g), full)); }; hh.append(el('label', '', '新しい期限', i));
    }
    box.append(hh, ...fixed(g, fx, full));
  } else {
    const tip = t.relative && g.kind !== 'check' ? `「${t.clip.hit}」を、日付を書いた文に変えるか、その広告を止めます。` : { season: `「${t.clip.hit}」を外した文に変えるか、その広告を止めます。`, check: t.relative ? '日付を書いた文に変えると、過ぎたことに気づけます。' : '広告に年も書いておくと、次から迷いません。', year: 'いまのシーズンの商品に入れかえるか、その広告を止めます。', ok: '期限の前の日までに、文を入れかえるか止める日を決めておきます。', soon: '期限の日までに、文を入れかえるか、その広告を止めます。' }[g.kind] || '書き方が決まった形ではないので、期限の所を手で書き直してください。';
    box.append(el('div', 'hh', el('span', '', 'どう直すか')), el('p', 'sm', tip));
  }
  const ok = btn('lk', g.done ? '確認済みから戻す' : '確認済みにする', () => { const n = [...$('li').children].indexOf(li); mark(g); ($('li').children[Math.min(n, $('li').children.length - 1)]?.querySelector('.dn button') || $('pick')).focus({ preventScroll: true }); }), dn = el('div', 'dn', ok);
  if (!shot && long(g)) dn.append(btn('lk', full ? '短く見る' : '全文を見る', () => { S.full[full ? 'delete' : 'add'](g.key); const n = card(g); li.replaceWith(n); n.querySelector('.dn button:last-child').focus({ preventScroll: true }); }));
  li.append(lc, now, box, dn); return li;
}
const picNote = (g, fx) => `${g.ads[0].name[0]}\nいまの文字：${spans(g).filter(f => f.fix).map(f => f.clip.hit).join('、')}\n直す文字：${spans(g).filter(f => f.fix).map(f => applyIn(g.text, fx.reps, ...f.pos).replace(/\s*\n\s*/g, ' ')).join('、')}`;
function mark(g) {
  S.done[g.done ? 'delete' : 'add'](g.id); try { localStorage.setItem('kigen.done', JSON.stringify([...S.done].slice(-2000))); } catch {}
  say(g.done ? '一覧に戻しました' : '確認済みにしました。この端末では、次からも出ません'); draw();
}

/* ---- 期限の並び ---- */
function timeline() {
  const by = new Map(), seen = new Set(), b = base();
  R.items.forEach(i => { if (!i.date || i.ad.isPage || !['over', 'gap', 'soon', 'ok', 'wday'].includes(i.kind)) return; const k = +i.date, id = k + '|' + (i.ad.pic || '') + (i.ad.from || '') + i.ad.name.join('>') + i.ad.n; if (seen.has(id)) return; seen.add(id); const x = by.get(k) || { d: i.date, n: 0, hit: i.clip.hit, who: [] }; x.n++; if (x.who.length < 3) x.who.push(i.ad.name[i.ad.name.length - 1]); by.set(k, x); });
  const all = [...by.values()].sort((x, y) => x.d - y.d); $('tl').hidden = !all.length; if (!all.length) return;
  const next = all.find(x => K.days(b, x.d) <= 0), lastOver = all.filter(x => K.days(b, x.d) > 0).length;
  $('tlh').textContent = next ? `次に切れるのは${mdw(next.d)}、${next.n}本` : lastOver ? 'これから切れる期限はありません' : '';
  const box = $('pl'), W = box.clientWidth || 600, off = x => -K.days(b, x), pad = 16, span = Math.max(40, Math.floor((W - pad * 2) / 6));
  let lo = Math.min(-10, off(all[0].d) - 4), hi = Math.max(24, off(all[all.length - 1].d) + 6);
  if (hi - lo > span) { lo = Math.max(lo, -Math.round(span * .45)); hi = Math.min(hi, lo + span); }
  const X = n => pad + (Math.min(hi, Math.max(lo, n)) - lo) / (hi - lo) * (W - pad * 2), kids = [], soon = +$('soon').value;
  const z = el('div', 'z', X(soon) - X(0) > 84 ? el('span', '', `${soon}日以内`) : null); z.style.cssText = `left:${X(0)}px;width:${X(soon) - X(0)}px`; kids.push(z, el('div', 'ax'));
  const st = K.addDays(b, lo); for (let y = st.getFullYear(), m = st.getMonth() + 1; ; m++) { const d = new Date(y, m, 1), n = off(d); if (n > hi) break; const k = el('span', 'tk', `${d.getMonth() + 1}月`); k.style.left = X(n) + 'px'; if (W - X(n) > 34) kids.push(k); }
  if (off(new Date(st.getFullYear(), st.getMonth() + 1, 1)) - lo > 9) { const k = el('span', 'tk', `${st.getMonth() + 1}月`); k.style.cssText = 'left:0;border:0'; kids.push(k); }
  const top = Math.max(...all.map(x => x.n)), place = new Map(); // 端をこえる日は、端に集める
  all.forEach(x => { const n = Math.min(hi, Math.max(lo, off(x.d))), p = place.get(n); if (p) { p.n += x.n; p.more = true; } else place.set(n, { ...x, at: n }); });
  const nums = place.size <= Math.max(6, W / 70);
  place.forEach(p => {
    const h = 10 + (p.n / Math.max(top, 3)) * 50, over = p.at < 0, wd = 24, i = el('i'), t = btn(over ? 'o' : '', i, () => { S.day = S.day === +p.d ? null : +p.d; S.flt = 'all'; S.more = 0; draw(); });
    i.style.height = h + 'px'; t.style.cssText = `left:${X(p.at) - wd / 2}px;width:${wd}px`; t.dataset.k = 'pl' + +p.d; t.setAttribute('aria-pressed', S.day === +p.d); t.setAttribute('aria-label', `${mdw(p.d)}${p.more ? 'ほか' : ''}、${p.n}本。${over ? '過ぎている' : 'これから'}`);
    const show = () => { box.querySelector('.tip')?.remove(); const q = el('div', 'tip', el('b', '', `${mdw(p.d)}${p.more ? 'ほか' : ''}　${p.n}本`), el('span', '', `「${p.hit}」${p.who.join('、')}${p.n > p.who.length ? ' ほか' : ''}`)); box.append(q); q.style.left = Math.max(0, Math.min(W - q.offsetWidth, X(p.at) - q.offsetWidth / 2)) + 'px'; }, hide = () => box.querySelector('.tip')?.remove();
    t.onpointerenter = t.onfocus = show; t.onpointerleave = t.onblur = hide; kids.push(t);
    if (nums && p.n > 1) { const v = el('span', 'v num', p.n); v.style.cssText = `left:${X(p.at)}px;bottom:${24 + h + 2}px`; kids.push(v); }
  });
  const nw = el('div', 'nw' + (X(0) > W * .7 ? ' l' : ''), el('span', '', `今日 ${ms(b)}`)); nw.style.left = X(0) + 'px'; kids.push(nw); box.replaceChildren(...kids);
}

/* ---- 画面全体 ---- */
const pageSize = () => (R.sample ? 5 : 30);
function draw() {
  const at = document.activeElement?.dataset?.k;
  R = gather(); cards = K.group(R.items); cards.forEach(g => { g.grp = GRP[g.kind]; g.id = hash(g.key + '|' + g.kind + '|' + (g.top.date ? iso(g.top.date) : '')); g.done = S.done.has(g.id); });
  const live = cards.filter(g => !g.done), todo = live.filter(g => g.grp !== 'ok'), num = k => (k === 'all' ? todo : k === 'done' ? cards.filter(g => g.done) : live.filter(g => g.grp === k)).length;
  const tabs = TAB.map(([k, t]) => [k, t, num(k)]).filter(([k, , n]) => n || k === 'all' || k === 'over'); if (!tabs.some(t => t[0] === S.flt)) S.flt = 'all';
  $('fl').replaceChildren(...tabs.map(([k, t, n]) => { const b = btn(k === 'over' && n ? 'r' : '', [el('span', '', t), el('b', 'num', n)], () => { S.flt = k; S.day = null; S.more = 0; draw(); }); b.dataset.k = 'fl' + k; b.setAttribute('aria-pressed', S.flt === k); return b; }));
  const pics = S.pics.filter(p => p.state === 'done'), busy = S.pics.some(p => p.state === 'wait' || p.state === 'read'), nP = pics.filter(p => !p.mov).length, nM = pics.length - nP;
  const what = [R.ads ? `${R.sample ? '見本の' : ''}広告${R.ads}本` : '', nP ? `画像${nP}枚` : '', nM ? `動画${nM}本` : '', R.page ? 'リンク先ページ' : ''].filter(Boolean).join('、');
  $('sum').replaceChildren(what ? `${what}を調べました。` : busy ? '画像を読んでいます。' : '', what ? (todo.length ? el('b', '', tell(todo) + 'あります。') : '過ぎた期限は見つかりませんでした。') : '', R.skipped ? `止めている広告${R.skipped}本は除いています。` : '', R.sample ? '広告を入れると、この見本は消えます。' : '');
  let vis = S.flt === 'done' ? cards.filter(g => g.done) : S.flt === 'all' ? (S.day || S.q ? live : todo) : live.filter(g => g.grp === S.flt);
  if (S.day) vis = vis.filter(g => g.finds.some(f => f.date && +f.date === S.day)); if (S.q) { const q = K.norm(S.q).toLowerCase(); vis = vis.filter(g => K.norm(g.text + '\n' + g.ads.map(who).join('\n')).toLowerCase().includes(q)); }
  const cap = pageSize() + S.more; $('li').replaceChildren(...vis.slice(0, cap).map(card)); $('li').hidden = !vis.length;
  $('more').hidden = vis.length <= cap; $('more').textContent = `残りの${vis.length - cap}件も見る`;
  $('nil').hidden = !!vis.length; $('nil').textContent = busy && !cards.length ? '画像の文字を読んでいます。終わると、ここに結果が出ます。' : S.q || S.day || S.flt !== 'all' ? 'あてはまるものはありません。' : cards.some(g => g.grp === 'ok') ? '直す所は見つかりませんでした。「まだ先」に、これから切れる期限があります。' : what ? '過ぎた期限も、もうすぐ切れる期限も見つかりませんでした。' : S.files.length || S.pics.length ? '入れたファイルの中に、調べられる広告の文が見つかりませんでした。' : '広告を入れると、ここに結果が出ます。';
  $('day').hidden = !S.day; if (S.day) $('day').firstElementChild.textContent = `${mdw(new Date(S.day))}の期限だけを表示しています`;
  $('qw').hidden = cards.length < 8 && !S.q; $('note').hidden = !vis.some(g => g.grp === 'over' || g.grp === 'zure'); $('ctl').hidden = !cards.length; $('give').hidden = !cards.length;
  $('o-ics').disabled = !future().length; $('o-rep').disabled = $('o-req').disabled = $('o-csv').disabled = !todo.length;
  $('try').hidden = S.pics.some(p => p.name === DEMO); seg(); timeline(); label(todo[0], what, busy); chips();
  if (at) document.querySelector(`[data-k="${at}"]`)?.focus({ preventScroll: true });
}
const segI = el('input', 'in'); segI.type = 'date'; segI.setAttribute('aria-label', 'ほかの日を選ぶ');
const setTo = d => { S.to = d; S.own.clear(); draw(); };
segI.onchange = () => { const d = unIso(segI.value); if (d) setTo(d); };
function seg() {
  const b = base(), a = K.endOfMonth(b.getFullYear(), b.getMonth() + 1), n = K.endOfMonth(b.getFullYear(), b.getMonth() + 2), cur = S.to || auto(b), typing = document.activeElement === segI;
  segI.classList.toggle('on', +cur !== +a && +cur !== +n); if (!typing) segI.value = iso(cur);
  const bs = [['今月末', a], ['来月末', n]].map(([t, d]) => { const x = btn('', `${t} ${ms(d)}`, () => setTo(d)); x.dataset.k = 'sg' + t; x.setAttribute('aria-pressed', +cur === +d); return x; });
  if (typing) { $('seg').querySelectorAll('button').forEach(x => x.remove()); segI.before(...bs); } else $('seg').replaceChildren(...bs, segI);
}
let stTxt = '';
function label(g, what, busy) {
  const s = $('st'), set = (t, c, n, d, h, y, m) => { s.className = 'st' + c; if (stTxt !== t) { stTxt = t; const k = s.cloneNode(); k.textContent = t; s.replaceWith(k); } $('l-name').textContent = n; $('l-date').textContent = d; $('l-hit').textContent = h; $('l-days').textContent = y; if (!$('mas').src.endsWith(m + '.webp')) $('mas').src = `${ASSET}${m}.webp`; bars(n + h); };
  if (busy && !g) return set('読み取り中', ' s', S.pics.find(p => p.state === 'read' || p.state === 'wait').name, '--.--.--', '画像の文字を読んでいます', 'このまま少し待ってください', 'magnify');
  if (!g) return what ? set('問題なし', ' g', what, '--.--.--', 'なし', '過ぎた期限はありません', 'thumbs') : set('未確認', ' g', '広告を入れてください', '--.--.--', 'なし', '', 'magnify');
  const t = g.top, a = g.ads[0];
  set({ over: '期限切れ', soon: 'まもなく' }[g.kind] || LAB[g.kind], g.kind === 'soon' || g.kind === 'check' ? ' s' : '', a.plain ? g.text.trim().split('\n')[0].slice(0, 40) : a.name[a.name.length - 1], t.date && t.kind !== 'season' && t.kind !== 'year' ? dotd(t.date) : t.year && !t.wear ? `${t.year}年` : '日付なし',
    `${g.cols[0] ? cn(g.cols[0]) + 'に' : ''}「${t.clip.hit}」`, (dayText(t) || LAB[g.kind]) + (g.after ? '。過ぎてから出稿' : g.ads.length > 1 ? `。同じ文が${g.ads.length}本` : ''), 'alert');
}
function bars(t) { let h = 7; for (const c of t) h = (h * 31 + c.codePointAt(0)) >>> 0; let x = 0, p = ''; while (x < 296) { h = (h * 1103515245 + 12345) >>> 0; const a = 1 + (h >>> 16) % 4, g = 1 + (h >>> 20) % 4; p += `M${x} 0h${a}v32h-${a}z`; x += a + g; } $('bar').setAttribute('d', p); }

/* ---- 入れたものの一覧 ---- */
function chips() {
  const X = () => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', 16); s.setAttribute('height', 16); s.setAttribute('viewBox', '0 0 16 16'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<path d="M3 3l10 10M13 3L3 13" stroke="#10201c" stroke-width="2" stroke-linecap="round"/>'; return s; };
  const row = (o, icon, note, bad, prog, del) => { const m = el('div', '', el('b', '', o.name), el('span', 'sm', note)), b = btn('', X(), del); b.setAttribute('aria-label', `${o.name}を外す`); if (prog != null) { const i = el('i'); i.style.transform = `scaleX(${prog})`; m.append(el('div', 'pg', i)); } return el('li', bad ? 'bad' : '', icon, m, b); };
  $('chips').replaceChildren(
    ...S.files.map(f => row(f, el('i', '', (f.name.match(/\.(\w{2,4})(?:（|$)/) || [, 'TXT'])[1].toUpperCase()), f.bad || (f.empty ? '広告の文が入っていないファイルです。下の「CSVのもらい方」を見てください' : `${f.media ? f.media + '、' : ''}${f.n}本${f.off ? `（ほか${f.off}本は停止中）` : ''}。${f.tell || '直す所なし'}`), f.bad || f.empty, null, () => { S.files = S.files.filter(x => x !== f); draw(); })),
    ...S.pics.map(p => { const c = el('canvas'); c.width = c.height = 80; const s = p.frames && p.frames[0] && p.frames[0].small; if (s) { const k = Math.max(80 / s.width, 80 / s.height); c.getContext('2d').drawImage(s, (80 - s.width * k) / 2, (80 - s.height * k) / 2, s.width * k, s.height * k); }
      const note = p.state === 'fail' ? p.why : p.state === 'done' ? (p.tell || (p.lim ? '期限はまだ先' : p.frames.some(f => f.text) ? '期限の文字は見つかりませんでした' : '文字が見つかりませんでした')) : p.state === 'wait' ? '順番を待っています' : Ocr.ready ? (p.mov ? `読み取り中 ${p.at || ''}` : '読み取り中') : Ocr.got >= OCR_ALL && Ocr.got ? '読み取りの準備中' : `読み取りの部品を読み込み中 ${Math.floor(Ocr.got / OCR_ALL * 100) || 0}%（最初だけ、約${Math.round(OCR_ALL / 1e6)}MB）`;
      return row(p, c, note, p.state === 'fail', p.state === 'read' ? (Ocr.ready ? p.prog || .1 : Math.min(1, Ocr.got / OCR_ALL)) : null, () => drop(p)); }));
  const n = S.pics.length, k = S.pics.filter(p => p.state === 'done' || p.state === 'fail').length; $('prog').hidden = n < 4 || k === n; $('prog').textContent = `画像と動画を読んでいます（${n}のうち${k}まで終わりました）`;
  $('clear').hidden = isSample();
}
async function add(list) {
  for (const f of [...list].slice(0, 200)) {
    try { for (const x of await Files.open(f)) { const o = { id: seq++, name: x.name }; if (x.pic || x.mov) S.pics.push(Object.assign(o, { file: x.pic || x.mov, mov: !!x.mov, state: 'wait' })); else S.files.push(Object.assign(o, x)); } }
    catch (e) { S.files.push({ id: seq++, name: f.name, bad: /[ぁ-ん]/.test(e.message) ? e.message : 'このファイルは開けませんでした。' }); }
  }
  S.flt = 'all'; S.day = null; S.more = 0; draw(); pump();
}

/* ---- 画像と動画を読む ---- */
const Ocr = { w: null, got: 0, ready: false, busy: null, wait: null };
function worker() {
  if (Ocr.w) return Ocr.w; const w = Ocr.w = new Worker(OCR, { type: 'module' }); let tick = 0;
  w.onmessage = ({ data: d }) => {
    if (d.type === 'load') { Ocr.got = d.got; if (Date.now() - tick > 150) { tick = Date.now(); chips(); } }
    else if (d.type === 'read') { Ocr.ready = true; chips(); }
    else if ((d.type === 'done' || d.type === 'fail') && Ocr.wait) { const q = Ocr.wait; Ocr.wait = null; if (d.type === 'done') { Ocr.ready = true; q.ok(d); } else q.ng(new Error(d.why)); }
  };
  w.onerror = e => { e.preventDefault?.(); const q = Ocr.wait; Ocr.w = Ocr.wait = null; w.terminate(); q?.ng(new Error('worker')); };
  return w;
}
const ask = bmp => new Promise((ok, ng) => { Ocr.wait = { ok, ng }; worker().postMessage({ id: seq++, img: bmp, all: OCR_ALL }, [bmp]); });
function shrink(src, max) { const w = src.width || src.videoWidth, h = src.height || src.videoHeight, k = Math.min(1, max / Math.max(w, h)), c = el('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height); return c; }
/* 読んだ文字を1つの文につなぐ。どの文字が画像のどこにあるかも持っておく */
function toFrame(d, small, t) {
  let text = ''; const lines = [], b = base();
  d.rows.forEach((r, i) => { if (i) text += '\n'; r.forEach((l, j) => { if (j) text += ' '; const s = repair(l.text, b); lines.push({ ...l, a: text.length, b: text.length + s.length }); text += s; }); });
  return { t, small, w: d.w, h: d.h, text, lines };
}
/* 日付のすぐ隣で起きやすい読みまちがいだけを直す。「1217(月)」→「12/7(月)」は、曜日で裏が取れたときだけ */
const LIKE = { 全: '金', 釜: '金', 士: '土', 上: '土', 未: '木', 本: '木', 目: '日', 曰: '日', 口: '日', 永: '水', 氷: '水' };
function repair(s, b) {
  s = s.replace(/(?<=\d\s*日?\s*)[(（]\s*([^\d()（）]?)\s*[)）]/g, (m, c) => (WD.includes(c) && c ? m : LIKE[c] ? `(${LIKE[c]})` : c ? m : '')).replace(/[^\s\d]切(?=\s*[:：]?\s*\d{1,2}[月\/])/g, '締切').replace(/^\s*[一_ー–-]\s*(?=\d{1,2}[.\/月]\s*\d)/, '〜').replace(/(?<=20\d\d年\s*)(1[0-2]|[1-9])([0-3]\d)日/g, '$1月$2日');
  return s.replace(/(?<!\d)(\d{1,2})[1Il|](\d{1,2})(?=\s*[(（]([日月火水木金土])[)）])/g, (m, a, c, w) => ([0, 1, -1].some(k => { const d = K.mk(b.getFullYear() + k, +a, +c); return d && WD[d.getDay()] === w; }) ? `${a}/${c}` : m)).replace(/(?<=[日末)）\d])まて(?![ぁ-ん])/g, 'まで').replace(/(?<=[\dA-Z)）日]\s*)[一_](?=\s*\d{1,2}[.\/月])/g, '〜');
}
async function movie(p) {
  const v = el('video'), url = URL.createObjectURL(p.file), once = (n, ms) => new Promise((ok, ng) => { const t = setTimeout(() => ng(new Error('video')), ms); v.addEventListener(n, () => { clearTimeout(t); ok(); }, { once: true }); v.addEventListener('error', () => { clearTimeout(t); ng(new Error('video')); }, { once: true }); });
  try {
    v.muted = true; v.playsInline = true; v.preload = 'auto'; const l = once('loadeddata', 20000); v.src = url; v.load(); await l;
    const D = isFinite(v.duration) ? v.duration : 30, n = Math.min(40, Math.max(4, Math.ceil(D / .75))), out = []; let last = null;
    for (let i = 0; i < n && !p.gone; i++) {
      const t = (i + .5) * D / n, s = once('seeked', 8000); v.currentTime = t; await s;
      const g = shrink(v, 32).getContext('2d'), px = g.getImageData(0, 0, g.canvas.width, g.canvas.height).data; let d = 255;
      if (last) { d = 0; for (let k = 0; k < px.length; k += 4) d += Math.abs(px[k] - last[k]) + Math.abs(px[k + 1] - last[k + 1]) + Math.abs(px[k + 2] - last[k + 2]); d /= px.length * .75; }
      p.at = `${Math.floor(t / 60)}:${p2(Math.floor(t % 60))}`; p.prog = (i + 1) / n;
      if (d > 3) { last = px; const small = shrink(v, 640); out.push(toFrame(await ask(await createImageBitmap(shrink(v, 1280))), small, p.at)); p.frames = out; } chips();
    }
    return out;
  } finally { URL.revokeObjectURL(url); v.removeAttribute('src'); }
}
async function pump() {
  if (Ocr.busy) return; const p = S.pics.find(x => x.state === 'wait'); if (!p) return; Ocr.busy = p; p.state = 'read'; draw();
  try {
    if (p.mov) p.frames = await movie(p);
    else { const b = await createImageBitmap(p.file).catch(() => { throw new Error('open'); }), small = shrink(b, 640); p.frames = [{ small, text: '', lines: [] }]; chips(); p.frames = [toFrame(await ask(b), small, '')]; }
    p.state = 'done';
  } catch (e) { p.state = 'fail'; p.why = e.message === 'open' ? 'この形式の画像は開けませんでした。PNGかJPEGで入れ直してください' : e.message === 'video' ? 'この動画は開けませんでした。期限が出ている画面を、画像で入れてください' : 'この端末では読み取れませんでした。新しいChromeかSafariで、もう一度試してください'; }
  (p.frames || []).forEach(f => { if (!/\d\s*[月\/.]\s*\d|\d\s*月|限|締|年/.test(f.text)) f.small = shrink(f.small, 120); });
  if (Ocr.busy === p) Ocr.busy = null; p.file = null; if (!p.gone) draw(); pump();
}
function drop(p) { S.pics = S.pics.filter(x => x !== p); p.gone = true; if (Ocr.busy === p) { Ocr.w?.terminate(); Ocr.w = null; Ocr.ready = false; Ocr.got = 0; const q = Ocr.wait; Ocr.wait = null; q?.ng(new Error('gone')); } draw(); }
/* 見本のバナーを、その場で描く（先月末が期限のまま残っている、という設定） */
const DEMO = '見本のバナー.png';
async function tryPic() {
  const b = base(), le = new Date(b.getFullYear(), b.getMonth(), 0), c = el('canvas'), x = c.getContext('2d'), F = (w, s) => `${w} ${s}px "Noto Sans JP",sans-serif`; c.width = c.height = 1080;
  const T = [['冬の入会キャンペーン', 540, 250, F(700, 64), '#fff'], ['入会金', 300, 560, F(900, 128), '#fff'], ['0', 640, 600, F(900, 380), '#ffd95a'], ['円', 850, 580, F(900, 160), '#ffd95a'], [`${le.getMonth() + 1}/${le.getDate()}(${WD[le.getDay()]})まで`, 540, 838, F(900, 104), '#0e4a63'], ['見学と体験はいつでも受け付けています', 540, 980, F(500, 38), '#fff']];
  await Promise.all(T.map(t => document.fonts.load(t[3], t[0]).catch(() => {})));
  x.fillStyle = '#0e4a63'; x.fillRect(0, 0, 1080, 1080); x.fillStyle = '#17678a'; x.beginPath(); x.moveTo(0, 0); x.lineTo(1080, 0); x.lineTo(1080, 150); x.lineTo(0, 420); x.fill(); x.fillStyle = '#ffd95a'; x.fillRect(120, 740, 840, 150);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; T.forEach(([t, a, y, f, k]) => { x.font = f; x.fillStyle = k; x.fillText(t, a, y); });
  const blob = await new Promise(r => c.toBlob(r, 'image/png')); add([new File([blob], DEMO, { type: 'image/png' })]);
}

/* ---- 渡す ---- */
let tm; const say = t => { $('msg').textContent = t; clearTimeout(tm); tm = setTimeout(() => { $('msg').textContent = ''; }, 5000); };
async function copy(t, done) {
  let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { const a = el('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch {} a.remove(); }
  say(ok ? done : 'コピーできませんでした');
}
async function save(name, data, type, done) {
  const blob = new Blob([data], { type });
  try {
    const d = window.claude?.use ? await window.claude.use('downloads') : null;
    if (d) await d.save({ filename: name, data: blob }); else { const a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
    say(done);
  } catch { say('保存は行われませんでした'); }
}
const todo = () => cards.filter(g => !g.done && g.grp !== 'ok');
const names = g => g.ads.slice(0, 5).map(who).join('、') + (g.ads.length > 5 ? ` ほか${g.ads.length - 5}本` : '');
function report() {
  const L = [`広告の期限チェック（${sl(base())} 時点）`, $('sum').textContent.replace(/広告を入れると、この見本は消えます。/, ''), ''];
  [['over', '過ぎている'], ['zure', 'ずれている'], ['soon', 'まもなく'], ['check', '要確認']].forEach(([k, t]) => {
    const a = todo().filter(g => g.grp === k); if (!a.length) return; L.push(`■ ${t}（${a.length}件）`);
    a.forEach((g, n) => { L.push(`${n + 1}. ${names(g)}`, `   ${g.cols[0] ? cn(g.cols[0]) + '：' : ''}「${g.finds.filter(f => f.kind !== 'ok').map(f => f.clip.hit).join('」「')}」${g.grp === 'zure' || g.kind === 'plan' ? `（${LAB[g.kind]}）` : dayText(g.top) ? `（${dayText(g.top)}）` : ''}`); reasons(g).forEach(r => L.push('   ・' + r[0])); }); L.push('');
  });
  const F = future().filter(x => K.days(base(), x.d) < -opts().soon); if (F.length) L.push(`■ このあと切れる期限`, F.slice(0, 12).map(x => `${mdw(x.d)} ${x.ads.size}本`).join('、') + (F.length > 12 ? ' ほか' : ''));
  return L.join('\n').trim();
}
function request() {
  const G = todo().filter(g => g.grp === 'over' || g.grp === 'zure'), has = (...k) => G.some(g => k.includes(g.kind)), what = [has('over', 'plan') && '過ぎた期限', has('gap') && 'リンク先ページと違う期限', has('wday') && '曜日のまちがい', has('season', 'year') && '時期の合わない言葉'].filter(Boolean);
  const L = ['お疲れさまです。広告の期限の表記で、差し替えをお願いしたいものがあります。', '', `いま流れている広告に、${what.join('、')}が残っていました（${sl(base())} 時点）。下の内容に差し替えをお願いします。`, '特典がもう終わっているものは、差し替えずに広告を止めてください。', '']; let n = 0;
  G.forEach(g => { const fx = fixOf(g); L.push(`${++n}. ${names(g)}${g.cols[0] ? `　${cn(g.cols[0])}` : ''}`); if (fx && fx.text && (g.ads[0].pic || g.ads[0].isPage)) L.push(...picNote(g, fx).split('\n').slice(1)); else if (fx && fx.text) L.push(`いまの文：${one(g.text)}`, `直した文：${one(fx.text)}`); else L.push(`いまの文：${one(g.text)}`, `「${g.top.clip.hit}」を外した文に変えるか、止めてください。`); L.push(''); });
  if (!n) L.splice(2, 2, 'いまの時点で、過ぎた期限はありません。');
  return L.join('\n').trim();
}
function csv() {
  const q = v => { const s = String(v ?? ''); return `"${(typeof v === 'string' && /^[=+\-@\t]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`; };
  const rows = [['状態', '広告', '欄', '見つけた文字', '期限', '日数', 'いまの文', '直した文', '理由', '掲載開始日', 'リンク先', 'ファイル']];
  cards.filter(g => !g.done).forEach(g => { const fx = g.grp === 'ok' ? null : fixOf(g), r = reasons(g).map(x => x[0]).join('／'); g.ads.forEach(a => rows.push([LAB[g.kind], a.name.join(' > '), g.cols.join('・'), g.finds.map(f => f.clip.hit).join('、'), g.top.date ? sl(g.top.date) : '', g.top.days ?? '', g.text, (fx && fx.text) || '', r, a.start ? sl(a.start) : '', a.url || '', a.from || ''])); });
  return '\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n');
}
function future() { const m = new Map(), b = base(); if (!R) return []; R.items.forEach(i => { if (!i.date || i.ad.isPage || !['soon', 'ok', 'gap', 'wday'].includes(i.kind) || K.days(b, i.date) > 0) return; const k = +i.date, x = m.get(k) || { d: i.date, ads: new Set(), hit: i.clip.hit }; x.ads.add(who(i.ad)); m.set(k, x); }); return [...m.values()].sort((a, b) => a.d - b.d); }
function ics() { // 期限の日の予定。前の日の朝9時に知らせる
  const e = s => s.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n'), z = d => iso(d).replace(/-/g, ''), now = new Date().toISOString().replace(/[-:]|\.\d+/g, ''), te = new TextEncoder();
  const fold = l => { const o = []; let s = '', n = 0; for (const c of l) { const k = te.encode(c).length; if (n + k > 73) { o.push(s); s = ' '; n = 1; } s += c; n += k; } o.push(s); return o.join('\r\n'); };
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ad-sheet.com//kigen//JA', 'CALSCALE:GREGORIAN'];
  future().forEach(x => { const a = [...x.ads], t = `広告の期限「${x.hit}」${a.length}本`; L.push('BEGIN:VEVENT', `UID:kigen-${z(x.d)}-${hash(a.join())}@ad-sheet.com`, `DTSTAMP:${now}`, `DTSTART;VALUE=DATE:${z(x.d)}`, `DTEND;VALUE=DATE:${z(K.addDays(x.d, 1))}`, `SUMMARY:${e(t)}`, `DESCRIPTION:${e(`この日で期限が切れます。文を入れかえるか、止めるかを決めてください。\n${a.slice(0, 20).join('\n')}${a.length > 20 ? `\nほか${a.length - 20}本` : ''}`)}`, 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${e(t)}`, 'TRIGGER:-PT15H', 'END:VALARM', 'END:VEVENT'); });
  return L.concat('END:VCALENDAR').map(fold).join('\r\n') + '\r\n';
}
$('o-rep').onclick = () => copy(report(), '報告文をコピーしました');
$('o-req').onclick = () => copy(request(), '差し替えの依頼文をコピーしました');
$('o-csv').onclick = () => save(`期限チェック_${iso(base())}.csv`, csv(), 'text/csv', 'CSVを保存しました');
$('o-ics').onclick = () => save(`広告の期限_${iso(base())}.ics`, ics(), 'text/calendar', 'これから切れる期限を保存しました。開くとカレンダーに入ります');

/* ---- CSVのもらい方 ---- */
const MAIL = 'お世話になっております。\n広告に古い期限が残っていないかを一度点検したく、いま配信中の広告の一覧をいただけないでしょうか。\n\n・配信中のすべての広告を、CSVかExcelでお願いします\n・次の列があると助かります：キャンペーン名、広告の名前、配信ステータス、開始日、終了日、本文、見出し、説明、リンク先\n・Meta広告は、広告マネージャの「すべてをエクスポート」で書き出したままのファイルで大丈夫です（成績の表のほうには、広告の文が入りません）\n・画像や動画に期限を入れている場合は、その画像と動画も一緒にお願いします\n\nお手数をおかけしますが、よろしくお願いいたします。';
const GUIDE = [
  ['Meta広告', 'Meta広告（Facebook・Instagram）', 'パソコンの広告マネージャで書き出します。スマホのアプリではできません。',
    ['広告マネージャを開き、[広告]のタブを選ぶ', '[エクスポート]の横のメニューを開く。見当たらないときは、[その他]の中の[エクスポート]を選ぶ', '[すべてをエクスポート]を選び、できたファイルをこのページに入れる'],
    'まちがえやすい所', ['表の右上の[エクスポート]をそのまま押すと、成績の表が出ます。本文と見出しが入らないので、期限を調べられません。', '一部の広告だけを調べたいときは、先にチェックを付けて[選択されたアイテムをエクスポート]を選びます。'], [['Metaの公式ヘルプ', 'https://www.facebook.com/business/help/849477685213347?locale=ja_JP']]],
  ['Google広告', 'Google広告', '管理画面から書き出せます。広告が多いときは、Google広告エディターでまとめて書き出せます。',
    ['管理画面で[キャンペーン]の[広告]を開く', '表の上の[ダウンロード]のアイコンを押し、[その他のオプション]を選ぶ', '形式を選び、[次を含める]の[一括アップロード対象の編集可能な列]をオンにする', '最後に[ダウンロード]を押し、できたファイルをこのページに入れる'],
    'Google広告エディターを使うとき', ['[アカウント]→[エクスポート]→[アカウント全体をエクスポート]の順に選びます。1つのファイルに、すべての広告が入ります。'], [['管理画面の公式ヘルプ', 'https://support.google.com/google-ads/answer/10702932?hl=ja'], ['エディターの公式ヘルプ', 'https://support.google.com/google-ads/editor/answer/38657?hl=ja']]],
  ['LINEヤフー広告', 'LINEヤフー広告（旧 Yahoo!広告）', 'ディスプレイ広告と検索広告で、書き出す場所が違います。',
    ['ディスプレイ広告は、広告管理ツールの左のメニューで[広告]を選ぶ', '画面中央の[ダウンロード]を押し、[インポート用CSVファイル（UTF-8）]を選ぶ', 'できたファイルをこのページに入れる'],
    '検索広告のとき', ['キャンペーンエディターで、[エクスポート]→[主要なコンポーネントのみ出力]→アカウントを選ぶ→[データのエクスポート]の順に進みます。', 'サイトリンクなどの広告表示アセットは入りません。[ライブラリー]のタブから別に書き出します。', 'ディスプレイ広告は、1回に書き出せるのが10,000件までです。'], [['ディスプレイ広告の公式ヘルプ', 'https://ads-help.yahoo-net.jp/s/article/H000044399?language=ja'], ['検索広告の公式ヘルプ', 'https://ads-help.yahoo-net.jp/s/article/H000044837?language=ja']]],
  ['TikTok広告', 'TikTok広告', 'パソコンのTikTok広告マネージャーで書き出します。',
    ['[キャンペーン]のタブを開き、調べたい広告を選ぶ', '[一括インポート＆エクスポート]を押す', '[広告をエクスポート]のアイコンを押し、できたファイルをこのページに入れる'],
    '動画の中の期限も調べるとき', ['TikTokの広告は動画なので、期限が映像の中に入っていることがあります。動画のファイルも一緒に入れると、映っている文字を読みます。'], [['TikTokの公式ヘルプ', 'https://ads.tiktok.com/resources/help/article/edit-ads-using-bulk-import-export?lang=ja']]],
  ['代理店に頼む', '代理店や担当者に頼むとき', '次の文をそのまま送れます。', null, 'CSVをもらったら', ['加工せずに、そのままこのページに入れます。複数のファイルや、ZIPのままでも大丈夫です。', '画像や動画も、まとめて一緒に入れられます。']],
  ['CSVがないとき', 'CSVを出せないとき', '画面に見えているものだけでも調べられます。',
    ['広告の文をコピーして、「調べたい広告」の枠に貼る', 'バナー画像や、広告のスクリーンショットを入れる。貼り付けでも入ります', 'スプレッドシートやExcelで管理しているなら、表を選んでコピーし、そのまま貼る'],
    '列の名前について', ['1行目に「広告の名前・見出し・本文」などの名前があれば、自動で見分けます。', '「掲載開始日」の列があると、期限を過ぎてから出した広告まで分かります。']]];
const rich = s => s.split(/(\[[^\]]+\])/).filter(Boolean).map(x => (x[0] === '[' ? el('kbd', '', x.slice(1, -1)) : x));
function guide() {
  const show = k => { GUIDE.forEach((_, i) => { $('tb' + i).setAttribute('aria-selected', i === k); $('tb' + i).tabIndex = i === k ? 0 : -1; $('pn' + i).hidden = i !== k; }); };
  $('tabs').append(...GUIDE.map((g, i) => { const b = btn('', g[0], () => show(i)); b.id = 'tb' + i; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'pn' + i); return b; }));
  $('tabs').onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!n) return; e.preventDefault(); const k = (GUIDE.findIndex((_, i) => $('tb' + i).tabIndex === 0) + n + GUIDE.length) % GUIDE.length; show(k); $('tb' + k).focus(); };
  $('pns').append(...GUIDE.map((g, i) => {
    const [, h, lead, steps, th, tips, links = []] = g, body = steps ? el('ol', 'sp', steps.map(s => el('li', '', rich(s)))) : [el('div', 'mail', MAIL), btn('bt p', '文をコピー', e => copy(MAIL, '').then(() => { e.target.textContent = 'コピーしました'; setTimeout(() => { e.target.textContent = '文をコピー'; }, 3000); }))];
    const p = el('div', 'pn', el('div', '', el('h3', '', h), el('p', 'sm', lead), body), el('div', 'tipb', el('b', '', th), tips.map(t => el('p', '', rich(t))), links.length ? el('p', '', links.map(([t, u]) => { const a = el('a', 'lk', t); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.style.marginRight = '16px'; return a; })) : null));
    p.id = 'pn' + i; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', 'tb' + i); return p;
  })); show(0);
}

/* ---- 操作 ---- */
$('pick').onclick = () => $('file').click(); $('file').onchange = e => { add(e.target.files).then(() => { e.target.value = ''; }); };
$('try').onclick = tryPic; $('more').onclick = () => { S.more += 30; draw(); }; $('day').lastElementChild.onclick = () => { S.day = null; draw(); };
$('clear').onclick = () => { S.pics.slice().forEach(drop); S.files = []; S.own.clear(); S.to = null; S.day = null; S.flt = 'all'; S.q = $('q').value = ''; $('src').value = $('page').value = ''; $('page').classList.remove('on'); draw(); $('src').focus({ preventScroll: true }); };
let ti; const later = () => { clearTimeout(ti); ti = setTimeout(() => { S.day = null; S.more = 0; draw(); }, 220); };
$('src').oninput = later; $('page').oninput = () => { $('page').classList.toggle('on', !!$('page').value); later(); }; $('q').oninput = () => { S.q = $('q').value.trim(); clearTimeout(ti); ti = setTimeout(draw, 160); };
$('base').onchange = () => { S.to = null; S.own.clear(); S.day = null; draw(); }; $('soon').onchange = $('all').onchange = draw;
const B = $('box'); addEventListener('dragover', e => { e.preventDefault(); B.classList.add('over'); }); addEventListener('dragleave', e => { if (!e.relatedTarget) B.classList.remove('over'); });
addEventListener('drop', e => { B.classList.remove('over'); const f = e.dataTransfer.files; if (f.length) { e.preventDefault(); add(f); } else if (e.target !== $('src') && e.target !== $('page')) { e.preventDefault(); const t = e.dataTransfer.getData('text'); if (t) { $('src').value += t; later(); } } });
addEventListener('paste', e => { const f = e.clipboardData && e.clipboardData.files; if (f && f.length && !e.clipboardData.getData('text')) { e.preventDefault(); add(f); } });
let rw = innerWidth; addEventListener('resize', () => { if (innerWidth !== rw) { rw = innerWidth; timeline(); } });

const start = d => { $('base').value = d.base || iso(today()); if (d.soon) $('soon').value = d.soon; $('all').checked = !!d.all; $('src').value = d.src || ''; $('page').value = d.page || ''; $('page').classList.toggle('on', !!d.page); if (d.files) S.files = d.files; draw(); };
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ src: $('src').value, page: $('page').value, base: $('base').value, soon: $('soon').value, all: $('all').checked, files: JSON.stringify(S.files).length < 4e5 ? S.files.map(({ id, name, text, rows, bad }) => ({ id, name, text, rows, bad })) : [] }));
if (matchMedia('(pointer:coarse)').matches) $('src').placeholder = 'ここに広告の文や表を貼る';
guide(); start({}); hot?.ready?.(d => { if (d && d.base) start(d); });
})();
