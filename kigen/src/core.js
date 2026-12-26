/* 文から「期限」を読み取り、直した文を作る部分。チェッカーと Google広告スクリプトで同じものを使う */
const DAY = 86400000;
const WD = '日月火水木金土';
const WDE = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const mk = (y, m, d) => {
  const t = new Date(y, m - 1, d);
  return t.getFullYear() === y && t.getMonth() === m - 1 && t.getDate() === d ? t : null;
};
const days = (a, b) => Math.round((mk(a.getFullYear(), a.getMonth() + 1, a.getDate()) - mk(b.getFullYear(), b.getMonth() + 1, b.getDate())) / DAY);
const endOfMonth = (y, m) => new Date(y, m, 0);
const addDays = (t, n) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + n);
const nth = (y, m, wd, n) => { const f = new Date(y, m - 1, 1).getDay(); return mk(y, m, 1 + ((wd - f + 7) % 7) + (n - 1) * 7); };

/* 全角・半角をそろえる。元の文のどこに当たるかも覚えておく（直した文を、元の書き方のまま作るため） */
function fold(v) {
  const s = String(v == null ? '' : v); let t = ''; const map = [];
  for (let i = 0; i < s.length;) {
    let c = String.fromCodePoint(s.codePointAt(i)), n = c.length;
    if (/[\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff\r]/.test(c)) { i += n; continue; }
    if (/[\uff9e\uff9f\u3099\u309a]/.test(s[i + n] || '')) { c += s[i + n]; n++; }
    // 丸数字などは数字に変えない（「①11月」が「111月」になるため）
    const f = /[\u00b2\u00b3\u00b9\u2070-\u209f\u2460-\u24ff\u2776-\u2793\u3251-\u325f\u32b1-\u32bf]/.test(c) ? c : c.normalize('NFKC');
    for (let k = 0; k < f.length; k++) { t += f[k]; map.push(i); }
    i += n;
  }
  map.push(s.length);
  return { s, t, map };
}
const norm = v => fold(v).t;

/* 日付：2026年11月30日(月) 23:59 / 11/30 / 2026.11.30 / '26.11.30 / 令和8年11月30日 / 11.27 FRI */
const DATE = /(?:(20\d{2})\s*[年\/.\-]\s*|(?:令和|R)\s*(\d{1,2})\s*[年.\/]\s*|['’](\d{2})\s*[.\/]\s*)?(\d{1,2})\s*(?:(月)\s*(\d{1,2})\s*日?|([\/.\-])\s*(\d{1,2})(?![\d%]))(?:\s*[(\[【〈<]\s*([日月火水木金土])(?:曜日?)?(?:[・･,、\/]?\s*(?:祝日?|休))?\s*[)\]】〉>]|\s*[(\[]?(SUN|MON|TUE|WED|THU|FRI|SAT)\b[.)\]]*)?(?:\s*(?:午前|午後|深夜|朝|夜|正午)?\s*\d{1,2}\s*(?::\s*\d{2}(?::\d{2})?|時(?:\s*\d{1,2}\s*分)?))?/g;
const JOIN = '(?:~|〜|から|→|▶|⇒|[-–—―−ー])';
const RANGE_BEFORE = new RegExp(JOIN + '\\s*$');
const RANGE_AFTER = /^\s*(?:~|〜|から|→|▶|⇒|[-–—―−ー](?=\s*(?:20\d{2}|令和|\d{1,2}\s*[月\/.])))/;
const END_AFTER = /^\s*(?:[)」』]\s*)?(?:の\s*)?(?:いっぱい|正午)?\s*(?:まで|迄|〆切?|締切|締め切り|締切り|必着|限り|受付終了|で終了|に終了|終了)/;
const END_VIA = /^\s*(?:の|に)?\s*(?:ご|お)?(?:契約|成約|注文|来店|来場|来院|予約|申込み?|申し込み|入会|入学|入居|登録|購入|納車|出荷|発送|到着|消印|受付|応募|利用)(?:分|有効)?\s*(?:まで|迄|締切|有効|限り)/;
const NOT_LIMIT = /^\s*(?:まで|迄)\s*(?:減|削|圧縮|縮|カット|短縮|下が|拡大)/;
/* 「11月30日までの見学会は終了しました」のように、終わったと書いてある文は知らせない */
const DONE_AFTER = /^[^。\n]{0,24}?(?:(?:は|が|を)\s*(?:終了|締め?切)|(?:終了|締め?切り?|完売)\s*(?:しました|いたしました|致しました|ました|しています|しております|済))/;
const LABEL_BEFORE = /(?:有効期限|利用期限|使用期限|申込期限|応募期限|適用期限|期限|募集締切|応募締切|申込締切|締切日?|〆切|締め切り|最終日|終了日|\b(?:until|till|thru|last\s*day|ends?(?:\s*on)?))\s*[:は]?\s*$/i;
const UNIT_AFTER = /^\s*(?:倍|割|畳|LDK|[cmk]m|kg|km|ml|L\b|万|円|点|時間|分|秒|インチ|型|GHz|℃|度|リットル|名|人|歳|代|本|個|台|坪|㎡|m2|cm|mm|%)/i;
const START_WORD = '(?:グランドオープン|リニューアルオープン|オープン|OPEN|発売|開催|スタート|開始|公開|リリース|入荷|解禁|開幕|デビュー|開業|開店|開校|再開)';

/* 年が書かれていないときに、どの年かを決める */
function pickYear(m, d, start, base) {
  const ref = start || base, y0 = ref.getFullYear();
  const c = [y0 - 1, y0, y0 + 1].map(y => mk(y, m, d) || (m === 2 && d === 29 ? mk(y, 2, 28) : null)).filter(Boolean);
  // 掲載開始日が分かるときは「少し前に切れた期限」を重く見すぎないように差をつける
  const cost = t => { const n = days(t, ref); return n >= 0 ? n : -n * (start ? 6 : 1); };
  c.sort((a, b) => cost(a) - cost(b));
  // 開始日が分からず、去年か来年か決めきれないときだけ「要確認」に回す
  return { date: c[0], far: !start && (cost(c[0]) > 150 || !!(c[1] && cost(c[1]) < cost(c[0]) * 1.25)) };
}

/* 季節の言葉：[見つける言葉, 名前, 始まり(月,日), 終わり(年)=>日付] */
const SALE = '(?:キャンペーン|セール|フェア|特典|限定|特集|ギフト|プラン|企画|SALE)';
const SEASONS = [
  [/初売り|福袋|お年玉|新春|謹賀新年|あけまして|新年(?!度)(?=[^、。\n]{0,8}(?:キャンペーン|セール|フェア|特典|限定|会))/, '新年', [12, 1], y => mk(y, 1, 20)],
  [/冬休み/, '冬休み', [11, 20], y => mk(y, 1, 10)],
  [/バレンタイン/, 'バレンタイン', [1, 5], y => mk(y, 2, 14)],
  [/ひな祭り|ひなまつり|雛祭り/, 'ひな祭り', [1, 10], y => mk(y, 3, 3)],
  [/ホワイトデー/, 'ホワイトデー', [2, 10], y => mk(y, 3, 14)],
  [/春休み/, '春休み', [2, 10], y => mk(y, 4, 8)],
  [new RegExp('新生活(?:応援)?(?=[^、。\\n]{0,6}' + SALE + ')'), '新生活', [1, 15], y => mk(y, 5, 10)],
  [/こどもの日|端午の節句/, 'こどもの日', [3, 20], y => mk(y, 5, 5)],
  [/ゴールデンウィーク|(?<![A-Za-z])GW(?![A-Za-z])/, 'ゴールデンウィーク', [4, 1], y => mk(y, 5, 8)],
  [/母の日/, '母の日', [4, 1], y => nth(y, 5, 0, 2)],
  [/父の日/, '父の日', [5, 10], y => nth(y, 6, 0, 3)],
  [/七夕/, '七夕', [6, 1], y => mk(y, 7, 7)],
  [/お中元/, 'お中元', [6, 1], y => mk(y, 8, 15)],
  [/お盆(?:休み)?(?=[^、。\n]{0,8}(?:キャンペーン|セール|フェア|限定|特典|も|営業))/, 'お盆', [7, 10], y => mk(y, 8, 17)],
  [/夏休み/, '夏休み', [6, 20], y => mk(y, 8, 31)],
  [/サマーセール|サマーキャンペーン|夏の?(?:大)?(?:セール|キャンペーン|フェア|特典)|SUMMER\s*SALE/i, '夏', [6, 1], y => mk(y, 9, 10)],
  [/敬老の日/, '敬老の日', [8, 10], y => nth(y, 9, 1, 3)],
  [/ハロウィ[ンー]|Halloween/i, 'ハロウィン', [9, 10], y => mk(y, 10, 31)],
  [/七五三/, '七五三', [7, 1], y => mk(y, 11, 30)],
  [/ブラックフライデー|BLACK\s*FRIDAY|サイバーマンデー|CYBER\s*MONDAY/i, 'ブラックフライデー', [11, 1], y => mk(y, 12, 7)],
  [/クリスマス(?!ローズ)|X['’]?mas|Christmas/i, 'クリスマス', [11, 1], y => mk(y, 12, 25)],
  [/お歳暮/, 'お歳暮', [11, 1], y => mk(y, 12, 31)],
  [/おせち/, 'おせち', [9, 1], y => mk(y, 12, 31)],
  [/忘年会/, '忘年会', [10, 10], y => mk(y, 12, 31)],
  [/年末(?!調整)(?:年始|大|セール|感謝|ジャンボ|キャンペーン|特別|の)|歳末/, '年末年始', [11, 15], y => mk(y + 1, 1, 7)]
];
/* 「クリスマスまで」のように、日の名前で書いた期限 */
const NAMED = [[/クリスマスイブ/, 12, 24], [/クリスマス/, 12, 25], [/大[晦みそか]+日?|年末/, 12, 31], [/年度末/, 3, 31], [/バレンタイン(?:デー)?/, 2, 14], [/ホワイトデー/, 3, 14], [/ハロウィ[ンー]/, 10, 31], [/お盆/, 8, 16], [/夏休み/, 8, 31], [/春休み/, 4, 7], [/冬休み/, 1, 7]];

const clip = (F, i, len) => {
  const a0 = Math.max(0, i - 24), b0 = Math.min(F.t.length, i + len + 22), a = F.map[a0], p = F.map[i], q = F.map[i + len], b = F.map[b0];
  const one = s => s.replace(/\s*\n+\s*/g, ' ');
  return { pre: (a0 > 0 ? '…' : '') + one(F.s.slice(a, p)), hit: one(F.s.slice(p, q)), post: one(F.s.slice(q, b)) + (b0 < F.t.length ? '…' : '') };
};

/* 1つの文を調べる。opt = {base:Date, start:Date|null, soon:日数} */
function scan(text, opt) {
  const F = fold(text), s = F.t, base = opt.base, start = opt.start || null, soon = opt.soon == null ? 14 : opt.soon;
  const out = [], used = [];
  const overlap = (i, l) => used.some(u => i < u[0] + u[1] && u[0] < i + l);
  const push = (o, i, l) => { used.push([i, l]); out.push(Object.assign({ date: null, days: null, after: false, fix: null }, o, { at: i, len: l, pos: [F.map[i], F.map[i + l]], clip: clip(F, i, l) })); };
  const judge = (dl, i, l, extra) => {
    const n = days(base, dl);
    push(Object.assign({ kind: extra && extra.far ? 'check' : n > 0 ? 'over' : -n <= soon ? 'soon' : 'ok', date: dl, days: n, after: !!(start && days(start, dl) > 0) }, extra), i, l);
  };
  const each = (re, f) => { re.lastIndex = 0; let q; while ((q = re.exec(s))) { if (!overlap(q.index, q[0].length)) f(q); if (!q[0].length) re.lastIndex++; } };
  const monthRef = [start ? mk(start.getFullYear(), start.getMonth() + 1, 1) : null, mk(base.getFullYear(), base.getMonth() + 1, 1)];

  // 1. 日付を拾う
  const toks = []; let m;
  DATE.lastIndex = 0;
  while ((m = DATE.exec(s))) {
    const skip = () => { DATE.lastIndex = m.index + 1; };
    const y = m[1] ? +m[1] : m[2] ? 2018 + +m[2] : m[3] ? 2000 + +m[3] : null;
    const mo = +m[4], d = +(m[6] || m[8]), sep = m[5] ? '月' : m[7], prev = s[m.index - 1] || '';
    if (mo < 1 || mo > 12 || d < 1 || d > 31 || !mk(2024, mo, d)) { skip(); continue; }
    if (!y && (sep === '-' || /[\d.\/]/.test(prev))) { skip(); continue; }
    if (UNIT_AFTER.test(s.slice(m.index + m[0].length)) && sep !== '月') { skip(); continue; }
    toks.push({ i: m.index, l: m[0].length, y, mo, d, wd: m[9] ? WD.indexOf(m[9]) : m[10] ? WDE.indexOf(m[10]) : null, sep });
  }
  const isRange = (a, b) => /^[^。\n]{0,14}$/.test(s.slice(a.i + a.l, b.i)) && RANGE_BEFORE.test(s.slice(a.i + a.l, b.i));
  toks.forEach((t, k) => {
    const bef = s.slice(Math.max(0, t.i - 24), t.i), aft = s.slice(t.i + t.l, t.i + t.l + 30), p = toks[k - 1], nx = toks[k + 1];
    const paired = p && isRange(p, t), lead = nx && isRange(t, nx);
    if (t.sep === '.' && !t.y && t.wd == null && !END_AFTER.test(aft) && !LABEL_BEFORE.test(bef) && !((paired && p.sep === '.' && (p.d > 9 || t.d > 9)) || (lead && nx.sep === '.' && (nx.d > 9 || t.d > 9)))) return;
    // どの年の話かを決める
    let dl, guessed = false, far = false;
    if (t.y) dl = mk(t.y, t.mo, t.d);
    else if (paired && p.y) dl = mk(p.y + (p.mo > t.mo ? 1 : 0), t.mo, t.d);
    else if (lead) { // 期間の始まりは、終わりの年に合わせる
      const r = nx.y ? { date: mk(nx.y, nx.mo, nx.d) } : pickYear(nx.mo, nx.d, start, base);
      dl = r.date && mk(r.date.getFullYear() - (t.mo > nx.mo ? 1 : 0), t.mo, t.d); guessed = !nx.y; far = !!r.far;
    } else { const r = pickYear(t.mo, t.d, start, base); dl = r.date; guessed = true; far = r.far; }
    if (!dl) return;
    // 曜日が合っているか
    let wrong = null;
    if (t.wd != null && dl.getDay() !== t.wd) {
      const ys = [dl.getFullYear() - 1, dl.getFullYear() - 2, dl.getFullYear() + 1].filter(y => { const x = mk(y, t.mo, t.d); return x && x.getDay() === t.wd; });
      if (guessed && far && ys.length && Math.abs(days(mk(ys[0], t.mo, t.d), base)) < 330) { dl = mk(ys[0], t.mo, t.d); far = false; guessed = false; }
      else wrong = { wrote: t.wd, right: dl.getDay(), year: ys[0] || null };
    } else if (t.wd != null) { far = false; guessed = false; }
    t.date = dl;
    const isEnd = !lead && ((END_AFTER.test(aft) && !NOT_LIMIT.test(aft)) || END_VIA.test(aft) || (RANGE_BEFORE.test(bef) && (paired || t.sep !== '月' || !aft || /^[^\d%]/.test(aft))) || LABEL_BEFORE.test(bef));
    const tail = isEnd ? (aft.match(/^\s*(?:まで|迄|締切|〆切?)/) || [''])[0].length : 0;
    const info = { guessed, far, wrong, fix: { type: 'date' } };
    if (isEnd) {
      if (DONE_AFTER.test(aft)) return;
      if (wrong && days(base, dl) <= 0) push({ kind: 'wday', date: dl, days: days(base, dl), wrong, fix: { type: 'wday' } }, t.i, t.l + tail);
      else judge(dl, t.i, t.l + tail, info);
      return;
    }
    // 「11/1〜30」のように、終わりの月を省いた書き方
    const sh = aft.match(new RegExp('^\\s*' + JOIN + '\\s*(\\d{1,2})\\s*(日)?(?:\\s*\\(([日月火水木金土])[^)]*\\))?\\s*(まで|迄)?(?![\\d月\\/.:時%])'));
    if (sh && +sh[1] > t.d && (t.sep === '月' ? sh[2] : true) && (sh[2] || sh[3] || sh[4] || !UNIT_AFTER.test(aft.slice(sh[0].length)))) {
      const e = mk(dl.getFullYear(), t.mo, +sh[1]);
      if (e) { judge(e, t.i, t.l + sh[0].length, { guessed, far, wrong: null, fix: null }); return; }
    }
    // 予定のまま過ぎている（「11月4日オープン予定」）
    const pl = aft.match(new RegExp('^\\s*(?:に|から|より)?\\s*[^\\d、。\\n]{0,8}?' + START_WORD + '\\s*予定')), soonWord = /(?:まもなく|近日|もうすぐ|いよいよ)[^\d。\n]{0,10}$/.exec(bef);
    if ((pl || (soonWord && new RegExp('^\\s*[^\\d、。\\n]{0,8}' + START_WORD).test(aft))) && days(base, dl) > 0 && !far) {
      push({ kind: 'plan', date: dl, days: days(base, dl), guessed, fix: pl ? { type: 'plan' } : null }, pl ? t.i : t.i - soonWord[0].length, pl ? t.l + pl[0].length : t.l + soonWord[0].length); return;
    }
    if (wrong && !far) push({ kind: 'wday', date: dl, days: days(base, dl), wrong, fix: { type: 'wday' } }, t.i, t.l);
  });

  // 2. 月だけの期限
  each(/(?:(20\d{2})年)?(?<!\d)(\d{1,2})月(末日?|中|上旬|初旬|中旬|下旬)?\s*(?:まで|迄|締切|限り)/g, q => {
    const mo = +q[2]; if (mo < 1 || mo > 12 || /^(?:まで|迄)\s*減/.test(s.slice(q.index + q[0].length - 2)) || DONE_AFTER.test(s.slice(q.index + q[0].length))) return;
    const y = q[1] ? +q[1] : null, r = y ? null : pickYear(mo, 1, monthRef[0], monthRef[1]), yy = y || r.date.getFullYear();
    judge(/[上初]旬/.test(q[3] || '') ? mk(yy, mo, 10) : q[3] === '中旬' ? mk(yy, mo, 20) : endOfMonth(yy, mo), q.index, q[0].length, { guessed: !y, far: !!(r && r.far), fix: { type: 'month', full: !/[上初中下]旬/.test(q[3] || '') } });
  });
  each(/(?:(20\d{2})年)?(?<!\d)(\d{1,2})月(?:の|度)?\s*(?:限定|(?:ご?(?:入会|入学|入塾|来店|成約|契約|予約|新規|限定)|お得な|特別|スペシャル|大)?\s*(?:キャンペーン|セール|フェア|特典|特典付|特価|割引|イベント))/g, q => {
    const mo = +q[2]; if (mo < 1 || mo > 12) return;
    const y = q[1] ? +q[1] : null, r = y ? null : pickYear(mo, 1, monthRef[0], monthRef[1]);
    judge(endOfMonth(y || r.date.getFullYear(), mo), q.index, q[0].length, { month: true, guessed: !y, far: !!(r && r.far), fix: { type: 'month' } });
  });
  each(/年内(?:まで|限定|限り|受付|いっぱい|納車|最終|入居|契約)/g, q => judge(mk((start || base).getFullYear(), 12, 31), q.index, q[0].length, { guessed: true }));
  NAMED.forEach(([re, mo, d]) => each(new RegExp('(?:' + re.source + ')\\s*(?:まで|迄|締切|限り)(?!に?\\s*(?:お届け|間に合))', 'g'), q => { const r = pickYear(mo, d, start, base); judge(r.date, q.index, q[0].length, { guessed: true, far: r.far }); }));

  // 3. 「本日限り」「今月末まで」「残り3日」：掲載開始日が分かるときだけ、過ぎたかを決められる
  const rel = (re, f, fix) => each(re, q => { const dl = start && f(q), x = { relative: true, fix: fix ? { type: 'rel' } : null }; if (dl) judge(dl, q.index, q[0].length, x); else push(Object.assign({ kind: 'check' }, x), q.index, q[0].length); });
  rel(/(?:本日|今日)(?:まで|限り|限定|最終日|のみ|締切)|本日最終日|明日まで/g, q => addDays(start, /明日/.test(q[0]) ? 1 : 0));
  rel(/今週(?:末|いっぱい)?(?:まで|限り|限定|のみ)/g, () => addDays(start, (7 - start.getDay()) % 7));
  rel(/今月(?:末|中|いっぱい)?(?:まで|限り|限定|のみ|締切)|(?<!\d月|\d)月末まで/g, () => endOfMonth(start.getFullYear(), start.getMonth() + 1), true);
  rel(/来月(?:末|中|いっぱい)?(?:まで|限り|限定)/g, () => endOfMonth(start.getFullYear(), start.getMonth() + 2), true);
  rel(/(?:残り|あと)\s*(\d{1,2})\s*日(?!間?保証|分|以上|連続)/g, q => addDays(start, +q[1]));
  rel(/(\d{1,2})\s*日間\s*(?:限定|限り|だけ|のみ)/g, q => addDays(start, +q[1] - 1));

  // 4. 予定のまま（月・季節で書いたもの）
  each(new RegExp('(?:(20\\d{2})年)?\\s*(?:(\\d{1,2})月(上旬|中旬|下旬|末)?|(春|夏|秋|冬))\\s*[^\\d、。\\n]{0,6}?' + START_WORD + '\\s*予定', 'g'), q => {
    if (!q[2] && !q[1]) return;
    const y = q[1] ? +q[1] : pickYear(+q[2], 1, monthRef[0], monthRef[1]).date.getFullYear();
    const e = q[2] ? (q[3] === '上旬' ? mk(y, +q[2], 10) : q[3] === '中旬' ? mk(y, +q[2], 20) : endOfMonth(y, +q[2])) : { 春: mk(y, 5, 31), 夏: mk(y, 8, 31), 秋: mk(y, 11, 30), 冬: mk(y + 1, 2, 28) }[q[4]];
    if (e && days(base, e) > 0) push({ kind: 'plan', date: e, days: days(base, e), guessed: !q[1], fix: { type: 'plan' } }, q.index, q[0].length);
  });

  // 5. 季節の言葉
  SEASONS.forEach(([re, name, from, end]) => {
    const q = re.exec(s);
    if (!q || overlap(q.index, q[0].length)) return;
    const y = base.getFullYear();
    const last = [y - 2, y - 1, y].map(end).filter(e => e && days(base, e) > 0).sort((a, b) => b - a)[0];
    if (!last) return;
    const opens = [y - 1, y, y + 1].map(v => mk(v, from[0], from[1])).filter(o => o > last).sort((a, b) => a - b)[0];
    if (opens && base >= opens) return; // いまがその季節
    push({ kind: 'season', season: name, date: last, days: days(base, last), after: !!(start && days(start, last) > 0) }, q.index, q[0].length);
  });

  // 6. 古い年号・年度・シーズン
  each(/(20\d{2})年(?:度)?(?=\s*(?:最新|版|モデル|新作|トレンド|春|夏|秋|冬|新春|福袋|限定|キャンペーン|ランキング|おすすめ))|(20\d{2})年度(?!末)/g, q => {
    const fy = /度/.test(q[0]), y = +(q[1] || q[2]), n = (fy && base.getMonth() < 3 ? base.getFullYear() - 1 : base.getFullYear()) - y;
    if (n >= 1 && n <= 6) push({ kind: 'year', year: y, now: y + n, fy, fix: { type: 'year', to: y + n } }, q.index, q[0].length);
  });
  each(/(?<![\dA-Za-z])(?:20)?(\d{2})\s?(SS|AW|FW)(?![A-Za-z])/g, q => {
    const y = 2000 + +q[1], e = q[2] === 'SS' ? mk(y, 8, 31) : mk(y + 1, 2, 28);
    if (y >= 2018 && days(base, e) > 0) push({ kind: 'year', year: y, wear: q[0], date: e, days: days(base, e) }, q.index, q[0].length);
  });

  return out.sort((a, b) => a.at - b.at);
}

/* 直した文を作る。元の書き方（全角・0付き・スラッシュなど）はそのまま、日付と曜日だけを差し替える。
   fixParts は [始まり, 終わり, 新しい文字] の一覧、fixText は直した文（直す所がなければ null） */
function fixParts(text, findings, to) {
  const F = fold(text), reps = [];
  const put = (a, b, v) => { // a〜b は、そろえた文での位置
    const p = F.map[a], q = F.map[b], old = F.s.slice(p, q);
    if (/[０-９]/.test(old)) v = v.replace(/\d/g, c => String.fromCharCode(c.charCodeAt(0) + 0xfee0));
    if (old !== v) reps.push([p, q, v]);
  };
  const week = (f, hit, wd) => {
    const w = /[(\[【〈<]\s*([日月火水木金土])/.exec(hit), e = /(SUN|MON|TUE|WED|THU|FRI|SAT)/.exec(hit);
    if (w) { const a = f.at + w.index + w[0].length - 1; put(a, a + 1, WD[wd]); } else if (e) put(f.at + e.index, f.at + e.index + 3, WDE[wd]);
  };
  findings.forEach(f => {
    if (!f.fix) return;
    const hit = F.t.slice(f.at, f.at + f.len), runs = []; let q; const re = /\d+/g; while ((q = re.exec(hit))) runs.push([f.at + q.index, q[0]]);
    const zero = runs.some(r => /^0\d$/.test(r[1])); // 「01/05」のような0付きの書き方
    const run = (r, n) => put(r[0], r[0] + r[1].length, (zero && n < 10 ? '0' : '') + n);
    const ty = f.fix.type;
    if (ty === 'wday') return week(f, hit, f.wrong.right);
    if (ty === 'plan') { const k = hit.lastIndexOf('予定'); return put(f.at + k, f.at + k + 2, ''); }
    if (ty === 'year') return run(runs[0], f.fix.to);
    if (!to) return;
    if (ty === 'rel') return put(f.at, f.at + f.len, `${to.getMonth() + 1}月${to.getDate()}日まで`); // 「今月末まで」→ 日付で書く
    const era = /^\s*(?:令和|R)/.test(hit), hasY = era || /^\s*(?:20\d{2}\s*[年\/.\-]|['’])/.test(hit);
    if (hasY) { const r = runs.shift(); put(r[0], r[0] + r[1].length, era ? String(to.getFullYear() - 2018) : r[1].length === 2 ? String(to.getFullYear() % 100) : String(to.getFullYear())); }
    if (ty === 'date') { run(runs[0], to.getMonth() + 1); run(runs[1], to.getDate()); week(f, hit, to.getDay()); }
    else if (ty === 'month') {
      const last = to.getDate() === endOfMonth(to.getFullYear(), to.getMonth() + 1).getDate(), e = /月(末日?|中|上旬|初旬|中旬|下旬)?/.exec(hit);
      if (f.month || (f.fix.full && last)) run(runs[0], to.getMonth() + 1);
      else put(runs[0][0], f.at + e.index + e[0].length, (to.getMonth() + 1) + '月' + to.getDate() + '日');
    }
  });
  return reps.sort((a, b) => a[0] - b[0]);
}
function fixText(text, findings, to) {
  const reps = fixParts(text, findings, to); if (!reps.length) return null;
  let t = String(text); reps.slice().reverse().forEach(([a, b, v]) => { t = t.slice(0, a) + v + t.slice(b); });
  return t;
}
