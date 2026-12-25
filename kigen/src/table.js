/* 表（CSV・TSV）を読む */
function parseTable(txt) {
  const t = txt.replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
  const head = t.split('\n', 1)[0];
  const tab = (head.match(/\t/g) || []).length, com = (head.match(/,/g) || []).length;
  const sep = tab >= com && tab > 0 ? '\t' : com > 0 ? ',' : null;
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
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(20\d{2})/); // Meta の英語の書き出し（月/日/年）
  if (m) return mk(+m[3], +m[1], +m[2]);
  return null;
}

const H = {
  ad: /^(?:ad name|広告の名前|広告名|広告|名前)$/i,
  set: /^(?:ad set name|ad ?group(?: name)?|広告セットの名前|広告セット名?|広告グループ名?)$/i,
  camp: /^(?:campaign(?: name)?|キャンペーンの名前|キャンペーン名?|広告主)$/i,
  start: /^(?:ad set time start|ad set start time|campaign start time|start ?date|start time|掲載開始日|配信開始日|開始日時?|開始|作成日)$/i,
  stop: /^(?:ad set time stop|ad set end time|campaign stop time|end ?date|end time|stop time|掲載終了日|配信終了日|終了日時?|終了)$/i,
  pstat: /^(?:campaign|ad ?group|ad ?set)(?: run)? status$|^(?:キャンペーン|広告グループ|広告セット)の?(?:配信)?(?:ステータス|設定|状態)$/i,
  text: /^(?:title|body|headline|long headline|description|メインテキスト|本文|見出し|長い見出し|説明|説明文|広告文|タイトル|link description|リンクの説明|広告見出し|短い見出し|callout|sitelink|コールアウト|サイトリンク|promotion|プロモーション)(?:[\s_]*(?:text|line|テキスト|文言|見出し|説明|\(.*\)))*[\s_#]*\d*$/i,
  status: /^(?:ad status|status|配信ステータス|ステータス|配信設定|配信状況|広告ステータス)$/i,
  url: /^(?:link|url|リンク|final url|最終(?:ページ|リンク先)\s*url|リンク先(?:\s*url)?|ウェブサイトの?url|飛び先)$/i,
  skip: /(?:^|[\s_])id$|ID$|番号$|url|リンク$|image|hash|video|permalink|pixel|keyword|キーワード|検索語句|label|ラベル|match type|マッチ|locale|言語|language|地域|location|target|ターゲ|audience|オーディエンス|currency|通貨|time ?zone|objective|目的|buying|status|ステータス|予算|費用|budget|入札|単価|クリック|表示回数|impression|消化|結果|time stop|stop time|終了日|end ?date/i
};
const OFF = /^(?:paused|removed|archived|deleted|off|停止|一時停止|停止中|オフ|削除済み|アーカイブ済み|配信停止|inactive|完了)$/i;

/* 表か文章のかたまりを受け取り、広告ごとの所見を返す */
function check(txt, opt) {
  const rows = parseTable(txt).filter(r => r.some(c => String(c).trim() !== ''));
  if (!rows.length) return { ads: 0, skipped: 0, items: [], columns: null };
  const hd = rows[0].map(c => norm(c).trim());
  const roles = ['ad', 'set', 'camp', 'start', 'stop', 'status', 'url'];
  const hasHead = hd.length > 1 && hd.some(h => H.text.test(h) || H.pstat.test(h) || roles.some(k => H[k].test(h)));
  const c = {}; roles.forEach(k => { c[k] = hasHead ? hd.findIndex(h => H[k].test(h)) : -1; });
  const parents = hasHead ? hd.map((h, i) => i).filter(i => H.pstat.test(hd[i])) : [];
  const taken = roles.map(k => c[k]).concat(parents);
  const cols = rows[0].map((_, i) => i).filter(i => !hasHead || (!taken.includes(i) && (H.text.test(hd[i]) || !H.skip.test(hd[i]))));
  const items = []; let ads = 0, skipped = 0;
  (hasHead ? rows.slice(1) : rows).forEach((r, n) => {
    const g = i => (i >= 0 && r[i] != null ? String(r[i]).trim() : '');
    const texts = cols.map(i => [hasHead ? hd[i] : '文章', r[i]]).filter(x => x[1] != null && /[ぁ-んァ-ヶ一-龠A-Za-z]/.test(norm(x[1])));
    if (!texts.length) return;
    const start = toDate(g(c.start)), stop = toDate(g(c.stop));
    const off = [c.status].concat(parents).some(i => OFF.test(norm(g(i)).trim())) || (stop && days(opt.base, stop) > 0);
    if (off && !opt.all) { skipped++; return; }
    ads++;
    const name = [g(c.camp), g(c.set), g(c.ad)].filter(Boolean);
    const seen = new Set();
    texts.forEach(([col, v]) => scan(v, Object.assign({}, opt, { start })).forEach(f => {
      if (f.kind === 'ok') return;
      if (f.kind === 'soon' && stop && days(stop, f.date) <= 0) return; // 期限までに配信が終わる設定
      const key = col.replace(/[\s\d]+$/, '') + '|' + f.clip.hit + '|' + f.clip.pre.slice(-6);
      if (seen.has(key)) return; seen.add(key);
      items.push(Object.assign({ row: n + 1, name: name.length ? name : [norm(v).split('\n')[0].slice(0, 28)], col, start, stop, noStop: c.stop >= 0 && !stop, url: g(c.url) }, f));
    }));
  });
  const rank = { over: 0, season: 1, year: 2, check: 3, soon: 4 };
  items.sort((a, b) => rank[a.kind] - rank[b.kind] || (b.after - a.after) || (b.days || 0) - (a.days || 0) || a.row - b.row);
  return { ads, skipped, items, columns: hasHead ? { text: cols.map(i => hd[i]), start: c.start >= 0 ? hd[c.start] : null, stop: c.stop >= 0 ? hd[c.stop] : null, status: c.status >= 0 ? hd[c.status] : null } : null };
}
