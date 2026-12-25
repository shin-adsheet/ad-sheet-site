const DAY = 86400000;
const WD = '日月火水木金土';
const mk = (y, m, d) => {
  const t = new Date(y, m - 1, d);
  return t.getFullYear() === y && t.getMonth() === m - 1 && t.getDate() === d ? t : null;
};
const days = (a, b) => Math.round((mk(a.getFullYear(), a.getMonth() + 1, a.getDate()) - mk(b.getFullYear(), b.getMonth() + 1, b.getDate())) / DAY);
const endOfMonth = (y, m) => new Date(y, m, 0);
const nth = (y, m, wd, n) => { const f = new Date(y, m - 1, 1).getDay(); return mk(y, m, 1 + ((wd - f + 7) % 7) + (n - 1) * 7); };

function norm(s) {
  return String(s == null ? '' : s).normalize('NFKC').replace(/[\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/g, '').replace(/\r\n?/g, '\n');
}

/* 日付の書き方：2026年11月30日(月) 23:59 / 11/30 / 2026.11.30 / 令和8年11月30日 */
const DATE = /(?:(20\d{2})\s*[年\/.\-]\s*|(?:令和|R)\s*(\d{1,2})\s*[年.\/]\s*)?(\d{1,2})\s*(?:(月)\s*(\d{1,2})\s*日?|([\/.\-])\s*(\d{1,2})(?![\d%]))(?:\s*[(\[【]\s*([日月火水木金土])(?:曜日?)?(?:[・･,、\/]?\s*祝日?|・休)?\s*[)\]】])?(?:\s*(?:午前|午後|深夜|朝|夜|正午)?\s*\d{1,2}\s*(?::\s*\d{2}(?::\d{2})?|時(?:\s*\d{1,2}\s*分)?))?/g;
const RANGE_BEFORE = /(?:~|〜|から|→|[-–—―−ー])\s*$/;
const RANGE_AFTER = /^\s*(?:~|〜|から|→|[-–—―−ー](?=\s*(?:20\d{2}|令和|\d{1,2}\s*[月\/.])))/;
const END_AFTER = /^\s*(?:\)|」|』)?\s*(?:の\s*)?(?:まで|迄|〆切?|締切|締め切り|締切り|必着|限り|受付終了|で終了|に終了|終了)/;
const NOT_LIMIT = /^\s*(?:まで|迄)\s*(?:減|削|圧縮|縮|カット|短縮|下が|拡大|延長し|延長いた|延長と)/;
const LABEL_BEFORE = /(?:有効期限|利用期限|使用期限|申込期限|応募期限|適用期限|期限|募集締切|応募締切|申込締切|締切日?|〆切|締め切り|最終日|終了日)\s*[:は]?\s*$/;

/* 年が書かれていないときに、どの年かを決める */
function pickYear(m, d, wd, start, base) {
  const ref = start || base;
  const y0 = ref.getFullYear();
  let c = [y0 - 2, y0 - 1, y0, y0 + 1, y0 + 2].map(y => mk(y, m, d)).filter(Boolean);
  let sure = false;
  if (wd != null) {
    const w = c.filter(t => t.getDay() === wd);
    if (w.length) { c = w; sure = true; }
  }
  // 掲載開始日が分かるときは「少し前に切れた期限」を重く見すぎないように差をつける
  const cost = t => { const n = days(t, ref); return n >= 0 ? n : -n * (start ? 6 : 1); };
  c.sort((a, b) => cost(a) - cost(b));
  const best = c[0], next = c[1];
  // 開始日が分からず、去年か来年か決めきれないときだけ「確認」に回す
  const far = !sure && !start && (cost(best) > 150 || !!(next && cost(next) < cost(best) * 1.25));
  return { date: best, sure, far };
}

/* 季節の言葉：[見つける言葉, 名前, 始まり(月,日), 終わり(年)=>日付] */
const SEASONS = [
  [/初売り|福袋|お年玉|新春|謹賀新年|あけまして|新年(?!度)(?=[^、。\n]{0,8}(?:キャンペーン|セール|フェア|特典|限定|会))/, '新年', [12, 1], y => mk(y, 1, 20)],
  [/バレンタイン/, 'バレンタイン', [1, 5], y => mk(y, 2, 14)],
  [/ホワイトデー/, 'ホワイトデー', [2, 10], y => mk(y, 3, 14)],
  [/母の日/, '母の日', [4, 1], y => nth(y, 5, 0, 2)],
  [/父の日/, '父の日', [5, 10], y => nth(y, 6, 0, 3)],
  [/ゴールデンウィーク|(?<![A-Za-z])GW(?![A-Za-z])/, 'ゴールデンウィーク', [4, 1], y => mk(y, 5, 8)],
  [/サマーセール|サマーキャンペーン|夏の?(?:セール|キャンペーン|フェア|特典)|SUMMER\s*SALE/i, '夏', [6, 1], y => mk(y, 9, 10)],
  [/お盆(?:休み)?(?=[^、。\n]{0,8}(?:キャンペーン|セール|フェア|限定|特典|も|営業))/, 'お盆', [7, 10], y => mk(y, 8, 17)],
  [/お中元/, 'お中元', [6, 1], y => mk(y, 8, 15)],
  [/ハロウィ[ンー]|Halloween/i, 'ハロウィン', [9, 10], y => mk(y, 10, 31)],
  [/ブラックフライデー|BLACK\s*FRIDAY|サイバーマンデー|CYBER\s*MONDAY/i, 'ブラックフライデー', [11, 1], y => mk(y, 12, 7)],
  [/クリスマス(?!ローズ)|X['’]?mas|Christmas/i, 'クリスマス', [11, 1], y => mk(y, 12, 25)],
  [/お歳暮/, 'お歳暮', [11, 1], y => mk(y, 12, 31)],
  [/年末(?!調整)(?:年始|大|セール|感謝|ジャンボ|キャンペーン|特別|の)|歳末/, '年末年始', [11, 15], y => mk(y + 1, 1, 7)]
];

const clip = (s, i, len) => {
  const a = Math.max(0, i - 22), b = Math.min(s.length, i + len + 16);
  return { pre: (a > 0 ? '…' : '') + s.slice(a, i).replace(/\n+/g, ' '), hit: s.slice(i, i + len).replace(/\n+/g, ' '), post: s.slice(i + len, b).replace(/\n+/g, ' ') + (b < s.length ? '…' : '') };
};

/* 1つの文章を調べる。opt = {base:Date, start:Date|null, soon:日数} */
function scan(text, opt) {
  const s = norm(text), base = opt.base, start = opt.start || null, soon = opt.soon == null ? 14 : opt.soon;
  const out = [], used = [];
  const overlap = (i, l) => used.some(u => i < u[0] + u[1] && u[0] < i + l);
  const push = (o, i, l) => { used.push([i, l]); out.push(Object.assign({ at: i, clip: clip(s, i, l) }, o)); };
  const judge = (dl, i, l, extra) => {
    const n = days(base, dl);
    const after = !!(start && days(start, dl) > 0);
    const kind = extra && extra.far ? 'check' : n > 0 ? 'over' : -n <= soon ? 'soon' : 'ok';
    push(Object.assign({ kind, date: dl, days: n, after }, extra), i, l);
  };

  // 1. 日付
  const toks = [];
  DATE.lastIndex = 0;
  let m;
  while ((m = DATE.exec(s))) {
    const y = m[1] ? +m[1] : m[2] ? 2018 + +m[2] : null;
    const mo = +m[3], d = +(m[5] || m[7]);
    const sep = m[4] ? '月' : m[6];
    const prev = s[m.index - 1] || '';
    if (mo < 1 || mo > 12 || d < 1 || d > 31 || !mk(2024, mo, d)) { DATE.lastIndex = m.index + 1; continue; }
    if (!y && sep === '-') { DATE.lastIndex = m.index + 1; continue; }
    if (!y && sep === '.' && !m[8]) { DATE.lastIndex = m.index + 1; continue; }
    if (/[\d.\/]/.test(prev) && !y) { DATE.lastIndex = m.index + 1; continue; }
    toks.push({ i: m.index, l: m[0].length, y, mo, d, wd: m[8] ? WD.indexOf(m[8]) : null, slash: sep !== '月' });
  }
  toks.forEach((t, k) => {
    const bef = s.slice(Math.max(0, t.i - 24), t.i), aft = s.slice(t.i + t.l, t.i + t.l + 24);
    const p = toks[k - 1];
    const rangeEnd = RANGE_BEFORE.test(bef);
    const paired = rangeEnd && p && /^[^。\n]{0,14}$/.test(s.slice(p.i + p.l, t.i));
    const isEnd = (END_AFTER.test(aft) && !NOT_LIMIT.test(aft)) || (rangeEnd && (paired || !t.slash || /^[^\d%]/.test(aft) || !aft)) || LABEL_BEFORE.test(bef);
    if (!isEnd || (RANGE_AFTER.test(aft) && !END_AFTER.test(aft))) return;
    let dl, extra = {};
    if (t.y) dl = mk(t.y, t.mo, t.d);
    else if (paired && p.y) dl = mk(p.mo > t.mo ? p.y + 1 : p.y, t.mo, t.d);
    else {
      const r = pickYear(t.mo, t.d, t.wd, start, base);
      dl = r.date; extra = { guessed: !r.sure, far: r.far };
    }
    if (dl) judge(dl, t.i, t.l + ((aft.match(/^\s*(?:まで|迄|締切|〆切?)/) || [''])[0].length), extra);
  });

  // 2. 月末・月だけの期限
  const rx = (re, f) => { re.lastIndex = 0; let q; while ((q = re.exec(s))) { if (!overlap(q.index, q[0].length)) f(q); if (!q[0].length) re.lastIndex++; } };
  rx(/(?:(20\d{2})年)?(?<!\d)(\d{1,2})月(?:末日?|中)?\s*(?:まで|迄|締切|限り)/g, q => {
    const mo = +q[2]; if (mo < 1 || mo > 12) return;
    if (/^(?:まで|迄)\s*(?:減|延長し)/.test(s.slice(q.index + q[0].length - 2))) return;
    let dl, extra = {};
    if (q[1]) dl = endOfMonth(+q[1], mo);
    else { const r = pickYear(mo, 1, null, start ? mk(start.getFullYear(), start.getMonth() + 1, 1) : null, mk(base.getFullYear(), base.getMonth() + 1, 1)); dl = endOfMonth(r.date.getFullYear(), mo); extra = { guessed: true, far: r.far }; }
    judge(dl, q.index, q[0].length, extra);
  });
  rx(/(?:(20\d{2})年)?(?<!\d)(\d{1,2})月(?:の|度)?\s*(?:限定|(?:ご?(?:入会|入学|入塾|来店|成約|契約|予約|新規|限定)|お得な|特別|スペシャル)?\s*(?:キャンペーン|セール|フェア|特典|特価|割引))/g, q => {
    const mo = +q[2]; if (mo < 1 || mo > 12) return;
    let dl, extra = { month: true };
    if (q[1]) dl = endOfMonth(+q[1], mo);
    else { const r = pickYear(mo, 1, null, start ? mk(start.getFullYear(), start.getMonth() + 1, 1) : null, mk(base.getFullYear(), base.getMonth() + 1, 1)); dl = endOfMonth(r.date.getFullYear(), mo); extra = { month: true, guessed: true, far: r.far }; }
    judge(dl, q.index, q[0].length, extra);
  });
  rx(/年内(?:まで|限定|限り|受付|いっぱい|納車|最終)/g, q => judge(mk((start || base).getFullYear(), 12, 31), q.index, q[0].length, { guessed: true }));

  // 3. 「本日限り」「今月末まで」：掲載開始日が分かるときだけ、過ぎたかを決められる
  rx(/(?:本日|今日)(?:まで|限り|限定|最終日|のみ|締切)|本日最終日|明日まで/g, q => {
    if (start) judge(new Date(+start + (/明日/.test(q[0]) ? DAY : 0)), q.index, q[0].length, { relative: true });
    else push({ kind: 'check', date: null, days: null, after: false, relative: true }, q.index, q[0].length);
  });
  rx(/今月(?:末|中|いっぱい)?(?:まで|限り|限定|のみ|締切)|(?<!\d月|\d)月末まで/g, q => {
    if (start) judge(endOfMonth(start.getFullYear(), start.getMonth() + 1), q.index, q[0].length, { relative: true });
    else push({ kind: 'check', date: null, days: null, after: false, relative: true }, q.index, q[0].length);
  });

  // 4. 季節の言葉
  SEASONS.forEach(([re, name, from, end]) => {
    const q = re.exec(s);
    if (!q || overlap(q.index, q[0].length)) return;
    const y = base.getFullYear();
    const ends = [y - 2, y - 1, y].map(end).filter(e => e && days(base, e) > 0).sort((a, b) => b - a);
    const last = ends[0];
    if (!last) return;
    const opens = [y - 1, y, y + 1].map(v => mk(v, from[0], from[1])).filter(o => o > last).sort((a, b) => a - b)[0];
    if (opens && base >= opens) return; // いまがその季節
    push({ kind: 'season', season: name, date: last, days: days(base, last), after: !!(start && days(start, last) > 0) }, q.index, q[0].length);
  });

  // 5. 古い年号（2025年版 など）
  rx(/(20\d{2})年(?:度)?(?=\s*(?:最新|版|モデル|新作|トレンド|春|夏|秋|冬|新春|福袋|限定|キャンペーン))/g, q => {
    const y = +q[1], n = base.getFullYear() - y;
    if (n >= 1 && n <= 5) push({ kind: 'year', date: null, days: null, year: y, after: false }, q.index, q[0].length);
  });

  return out.sort((a, b) => a.at - b.at);
}
