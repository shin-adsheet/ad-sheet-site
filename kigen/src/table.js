/* 表（CSV・TSV・スプレッドシートの貼り付け）を読む */
function parseTable(txt) {
  const t = String(txt).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
  const some = t.split('\n').slice(0, 12).join('\n'), n = c => some.split(c).length - 1;
  const sep = n('\t') >= 1 && n('\t') >= n(',') / 3 ? '\t' : n(',') ? ',' : null;
  if (!sep) return t.split('\n').map(l => [l]);
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"' && cell === '') q = true;
    else if (c === sep) { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function toDate(v) {
  const s = norm(v).trim();
  let m = s.match(/^(20\d{2})\s*[年\/.\-]\s*(\d{1,2})\s*[月\/.\-]\s*(\d{1,2})/);
  if (m) return mk(+m[1], +m[2], +m[3]);
  m = s.match(/^(20\d{2})(\d{2})(\d{2})(?:\s|$)/); // 20261130
  if (m) return mk(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(20\d{2})/); // Meta の書き出し（月/日/年）
  if (m) return mk(+m[3], +m[1], +m[2]);
  if (/^\d{5}(?:\.\d+)?$/.test(s) && +s > 40000 && +s < 60000) { const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(+s) * DAY); return mk(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()); } // Excel の日付
  return null;
}

const H = {
  ad: /^(?:ad name|広告の名前|広告名|広告|名前|ad)$/i,
  set: /^(?:ad set name|ad ?group(?: name)?|広告セットの名前|広告セット名?|広告グループ名?|asset group(?: name)?|アセット ?グループ名?)$/i,
  camp: /^(?:campaign(?: name)?|キャンペーンの名前|キャンペーン名?|広告主)$/i,
  start: /^(?:(?:ad set|campaign|ad ?group)?[ _]*(?:time start|start time|start ?date)|(?:キャンペーン|広告セット|広告グループ|広告)?の?(?:掲載|配信)?開始(?:日時?|日付|時間|時刻)?|出稿日)$/i,
  stop: /^(?:(?:ad set|campaign|ad ?group)?[ _]*(?:time stop|stop time|end time|end ?date)|(?:キャンペーン|広告セット|広告グループ|広告)?の?(?:掲載|配信)?終了(?:日時?|日付|時間|時刻)?)$/i,
  pstat: /^(?:campaign|ad ?group|ad ?set)(?: run)? status$|^(?:キャンペーン|広告グループ|広告セット)の?(?:配信)?(?:ステータス|設定|状態)$/i,
  text: /^(?:additional )?(?:title|body|headline|long headline|description|text|メインテキスト|本文|見出し|長い見出し|説明|説明文|広告文|タイトル|キャッチコピー|link description|リンクの説明|広告見出し|短い見出し|広告テキスト|callout|sitelink|コールアウト|サイトリンク|リンクの内容|追加の(?:タイトル|本文|リンクの説明|見出し)|promotion|プロモーション)(?:[\s_]*(?:text|line|テキスト|文言|見出し|説明|\(.*\)))*[\s_#]*\d*$/i,
  status: /^(?:(?:ad|primary)? ?status|(?:広告の?)?(?:配信)?(?:ステータス|設定|状態|状況)|(?:広告の?)?配信)$/i,
  url: /^(?:link|url|リンク|final url|最終(?:ページ|リンク先)\s*url|リンク先(?:\s*url)?|ウェブサイトの?url|飛び先|landing page url)$/i,
  skip: /(?:^|[\s_])id$|ID$|番号$|url|リンク$|image|hash|video|permalink|pixel|keyword|キーワード|検索語句|label|ラベル|match type|マッチ|locale|言語|language|地域|location|target|ターゲ|audience|オーディエンス|currency|通貨|time ?zone|objective|目的|buying|status|ステータス|予算|費用|budget|入札|単価|クリック|表示回数|impression|消化|結果|備考|メモ|コメント|担当|作成[日者]|更新[日者]|time stop|stop time|終了日|end ?date|開始日|start ?date|コンポーネント|審査|position|path ?\d|パス ?\d|call to action|行動/i
};
const OFF = /^(?:paused|removed|archived|deleted|off|disabled?|停止|一時停止|停止中|オフ|削除済み|アーカイブ済み|配信停止|inactive|完了|無効)$/i;
const MEDIA = [
  ['Meta広告', /^(?:ad set name|ad set run status|広告セットの?(?:名前|名|ステータス|開始日時)|title|body|link description|story id|記事ID|リンクの説明)$/i],
  ['Google広告', /^(?:final url|最終ページ ?url|headline \d+|広告見出し ?\d+|asset group|アセット ?グループ|ad group status)$/i],
  ['LINEヤフー広告', /^(?:コンポーネントの種類|タイトル ?\d+|説明文 ?\d+|配信設定|広告タイプ|キャンペーンタイプ)$/i]
];

/* 表の見出しの行をさがす（先頭に説明の行が付いた書き出しがあるため、8行目まで見る） */
function findHead(rows) {
  const roles = ['ad', 'set', 'camp', 'start', 'stop', 'status', 'url', 'pstat', 'text'];
  let best = -1, top = 0;
  rows.slice(0, 8).forEach((r, i) => { if (r.length < 2) return; const n = r.filter(c => { const h = norm(c).trim(); return h && roles.some(k => H[k].test(h)); }).length; if (n > top) { top = n; best = i; } });
  if (best >= 0 || rows.length < 2) return best;
  // 社内の表によくある見出し（見出し案、コピー、訴求など）
  const r = rows[0].map(c => norm(c).trim()).filter(Boolean);
  return r.length > 1 && r.every(c => c.length <= 14) && r.filter(c => /案$|名$|文$|文言|見出し|コピー|訴求|キャッチ|媒体|種類|内容|^no\.?$|番号|備考|メモ|担当|期限|日$|url/i.test(c)).length * 2 >= r.length ? 0 : -1;
}

/* 表ではない、ふつうの文。空の行で区切って、ひとかたまりを1本として扱う（区切りがなく行が多いときは1行ずつ） */
function blocks(txt) {
  const t = String(txt).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n').replace(/^\s*\n|\s+$/g, ''), b = t.split(/\n[ \t　]*\n+/).filter(x => x.trim());
  return b.length > 1 || t.split('\n').length <= 12 ? b : t.split('\n').filter(x => x.trim());
}
const isTable = rows => { const w = rows.filter(r => r.length > 1); return w.length && (findHead(rows) >= 0 || (w.length === rows.length && rows.length > 1 && new Set(rows.map(r => r.length)).size === 1)); };

/* 表や文を受け取り、広告ごとの中身と所見を返す */
function check(input, opt) {
  opt = Object.assign({ memo: new Map() }, opt);
  const full = r => r.some(c => String(c == null ? '' : c).trim() !== '');
  const rows = (Array.isArray(input) ? input : parseTable(input)).filter(full);
  if (!rows.length) return { ads: [], skipped: 0, items: [], columns: null, media: null, rows: 0 };
  if (!Array.isArray(input) && !isTable(rows)) {
    const ads = blocks(input).map((t, i, a) => ({ n: i + 1, plain: true, name: [a.length > 1 ? `貼った文 ${i + 1}` : '貼った文'], start: null, stop: null, noStop: false, url: '', texts: [{ col: '', text: t }] })).filter(a => /[ぁ-んァ-ヶ一-龠A-Za-z\d]/.test(norm(a.texts[0].text)));
    return { ads, skipped: 0, items: order([].concat(...ads.map(a => lookAt(a, opt)))), columns: null, media: null, rows: ads.length };
  }
  const hi = findHead(rows), hd = hi < 0 ? null : rows[hi].map(c => norm(c).trim());
  const roles = ['ad', 'set', 'camp', 'start', 'stop', 'status', 'url'], c = {}, at = k => (hd ? hd.map((h, i) => i).filter(i => H[k].test(hd[i])) : []);
  roles.forEach(k => { c[k] = hd ? hd.findIndex(h => H[k].test(h)) : -1; });
  const parents = at('pstat').concat(at('status')), begins = at('start'), stops = at('stop'), taken = roles.map(k => c[k]).concat(parents, begins, stops);
  const width = Math.max(...rows.slice(0, 50).map(r => r.length));
  const cols = Array.from({ length: width }, (_, i) => i).filter(i => !hd || (hd[i] && !taken.includes(i) && (H.text.test(hd[i]) || !H.skip.test(hd[i]))));
  const media = hd ? (MEDIA.map(([n, re]) => [n, hd.filter(h => re.test(h)).length]).sort((a, b) => b[1] - a[1]).find(x => x[1] > 0) || [null])[0] : null;
  const ads = [], items = []; let skipped = 0;
  (hd ? rows.slice(hi + 1) : rows).forEach((r, n) => {
    const g = i => (i >= 0 && r[i] != null ? String(r[i]).trim() : '');
    if (hd && /^(?:合計|total)/i.test(norm(r[0]).trim())) return;
    const texts = cols.map(i => ({ col: hd ? hd[i] : '文', text: r[i] == null ? '' : String(r[i]) })).filter(x => /[ぁ-んァ-ヶ一-龠A-Za-z]/.test(norm(x.text)));
    if (!texts.length) return;
    // キャンペーンと広告セットの両方に日付があるときは、遅いほうの開始日と、早いほうの終了日を使う
    const pick = (a, sg) => a.map(i => toDate(g(i))).filter(Boolean).sort((x, y) => sg * (x - y))[0] || null, start = pick(begins, -1), stop = pick(stops, 1);
    const off = parents.some(i => OFF.test(norm(g(i)).trim())) || (stop && days(opt.base, stop) > 0);
    if (off && !opt.all) { skipped++; return; }
    const name = [g(c.camp), g(c.set), g(c.ad)].filter(Boolean);
    const ad = { n: n + 1, media, name: name.length ? name : [`${hi + 2 + n}行目`], plain: !name.length, start, stop, noStop: c.stop >= 0 && !stop, url: g(c.url), texts };
    ads.push(ad); lookAt(ad, opt).forEach(f => items.push(f));
  });
  return { ads, skipped, items: order(items), media, rows: rows.length - (hi + 1), columns: hd ? { text: cols.map(i => hd[i]), start: c.start >= 0 ? hd[c.start] : null, stop: c.stop >= 0 ? hd[c.stop] : null, status: c.status >= 0 ? hd[c.status] : null } : null };
}

/* 同じ広告の中に、別の期限が書かれていないか */
function siblings(list) {
  const ends = list.filter(f => f.date && !f.relative && ['over', 'soon', 'ok', 'wday'].includes(f.kind));
  ends.forEach(f => { const o = ends.filter(e => e !== f && days(e.date, f.date) !== 0).sort((a, b) => b.date - a.date)[0]; f.other = o ? { date: o.date, col: o.col, hit: o.clip.hit } : null; });
  return ends;
}
/* 1本の広告を調べる。ad = {name:[], texts:[{col,text}], start, stop} */
function lookAt(ad, opt) {
  const list = [], seen = new Set();
  ad.texts.forEach((x, ti) => {
    // 同じ文が何百本もの広告で使われることが多いので、読んだ結果を使い回す
    const k = opt.memo && (ad.start ? +ad.start : '') + '|' + x.text;
    x.found = (k && opt.memo.get(k)) || scan(x.text, { base: opt.base, soon: opt.soon, start: ad.start }); if (k) opt.memo.set(k, x.found);
    x.found.forEach(f => {
      const key = x.col.replace(/[\s\d]+$/, '') + '|' + f.clip.hit + '|' + f.clip.pre.slice(-6);
      if (seen.has(key)) return; seen.add(key);
      list.push(Object.assign({ ad, ti, col: x.col, text: x.text }, f));
    });
  });
  siblings(list);
  // リンク先ページの期限とくらべる
  if (opt.page) list.filter(f => f.date && ['over', 'soon', 'ok', 'wday'].includes(f.kind)).forEach(f => {
    const same = opt.page.some(p => days(p.date, f.date) === 0);
    f.page = { same, none: !opt.page.length, live: opt.page.filter(p => days(opt.base, p.date) <= 0) };
    if (!same && !f.relative && opt.page.length && (f.kind === 'soon' || f.kind === 'ok')) f.kind = 'gap';
  });
  // 期限までに配信が終わる設定なら、もうすぐでも知らせない
  return list.filter(f => !(f.kind === 'soon' && ad.stop && days(ad.stop, f.date) <= 0));
}

/* リンク先ページの文から、期限だけを取り出す（同じ日は1つにする） */
function pageLimits(text, opt) {
  const seen = new Set();
  return scan(text, { base: opt.base, soon: opt.soon }).filter(f => f.date && !f.relative && !f.far && ['over', 'soon', 'ok', 'wday'].includes(f.kind)).filter(f => { const k = +f.date; if (seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => a.date - b.date);
}

/* 同じ文を使っている広告を、1つにまとめる */
function group(items) {
  const m = new Map();
  items.forEach(i => {
    const key = (i.ad.pic ? i.ad.pic + '|' : i.ad.isPage ? 'page|' : '') + i.text; let g = m.get(key);
    if (!g) m.set(key, g = { key, text: i.text, finds: [], ads: [], cols: [] });
    if (!g.finds.some(f => f.at === i.at && f.kind === i.kind)) g.finds.push(i);
    if (!g.ads.includes(i.ad)) g.ads.push(i.ad);
    if (i.col && !g.cols.includes(i.col)) g.cols.push(i.col);
    if (i.after) (g.after = g.after || new Set()).add(i.ad);
  });
  return [...m.values()].map(g => {
    g.finds.sort((a, b) => RANK[a.kind] - RANK[b.kind] || (b.days || 0) - (a.days || 0)); g.top = g.finds[0]; g.kind = g.top.kind; g.after = g.after ? g.after.size : 0;
    return g;
  }).sort((a, b) => RANK[a.kind] - RANK[b.kind] || (b.top.after - a.top.after) || (b.top.days || 0) - (a.top.days || 0) || b.ads.length - a.ads.length);
}
const RANK = { over: 0, gap: 1, wday: 2, plan: 3, season: 4, year: 5, check: 6, soon: 7, ok: 8 };
const order = items => items.sort((a, b) => RANK[a.kind] - RANK[b.kind] || (b.after - a.after) || (b.days || 0) - (a.days || 0) || (a.ad.n || 0) - (b.ad.n || 0));
