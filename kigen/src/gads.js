/**
 * 広告の期限の見張り（Google広告スクリプト）
 *
 * 毎朝動かすと、次のものを見つけてメールで知らせます。広告は読むだけで、変更も停止もしません。
 *   ・期限が過ぎた文、予定のまま過ぎた文、曜日のまちがい、季節外れの言葉、古い年号
 *   ・リンク先のページに新しい期限が出ていれば、それに合わせた文の例
 *   ・もうすぐ切れる期限
 *   ・開けないリンク先
 *   ・期限切れの広告に、直近7日で使った費用
 *
 * 使い方
 *   1. すぐ下の MAIL に、届け先のメールアドレスを入れる
 *   2. Google広告の「ツール」→「一括操作」→「スクリプト」で新しく作り、この全文を貼る
 *   3. 承認して「プレビュー」で動かし、ログの内容を見る
 *   4. よければ保存して、頻度を「毎日」、時間を「午前7時〜8時」にする
 *
 * 作った人：Shin（アドシート） https://www.ad-sheet.com/
 */
const SETTINGS = {
  MAIL: '',             // 届け先。空のままなら、ログに出すだけ
  SOON_DAYS: 7,         // 何日前から知らせるか
  CHECK_PAGES: true,    // リンク先のページも開いて見る
  MAX_PAGES: 80,        // 1回に開くページの数
  FRIDAY_REPORT: true,  // 何もない週も、金曜に確認した本数を知らせる
  IGNORE: [],           // 知らせなくてよい言葉。例：['通年', '2027年カタログ']
  ACCOUNT_IDS: []       // MCCに置くとき、見るアカウントのID。空なら全部（50まで）
};

function main() {
  const results = [];
  if (typeof AdsManagerApp !== 'undefined') {
    let accounts = AdsManagerApp.accounts();
    if (SETTINGS.ACCOUNT_IDS.length) accounts = accounts.withIds(SETTINGS.ACCOUNT_IDS);
    const it = accounts.withLimit(50).get();
    while (it.hasNext()) { AdsManagerApp.select(it.next()); results.push(watch()); }
  } else {
    results.push(watch());
  }
  report(results);
}

/* 1つのアカウントを見る */
function watch() {
  const account = AdsApp.currentAccount();
  const [y, m, d] = Utilities.formatDate(new Date(), account.getTimeZone(), 'yyyy-MM-dd').split('-').map(Number);
  const base = Kigen.mk(y, m, d);
  const failed = [], texts = [];
  const read = (name, query, each) => {
    try { const rows = AdsApp.search(query); while (rows.hasNext()) each(rows.next()); }
    catch (e) { failed.push(name + '（' + String(e.message || e).slice(0, 120) + '）'); }
  };

  // 期間が終わったキャンペーンは、有効のままでも配信されないので外す
  const ended = {};
  read('キャンペーンの状態', "SELECT campaign.id, campaign.serving_status FROM campaign WHERE campaign.status = 'ENABLED'",
    r => { if (r.campaign.servingStatus === 'ENDED') ended[r.campaign.id] = true; });

  // 直近7日の費用
  const cost = {};
  const addCost = (key, metrics) => { cost[key] = (cost[key] || 0) + Number(metrics.costMicros || 0) / 1e6; };
  read('広告の費用', 'SELECT ad_group_ad.ad.id, metrics.cost_micros FROM ad_group_ad WHERE segments.date DURING LAST_7_DAYS AND metrics.cost_micros > 0',
    r => addCost('ad' + r.adGroupAd.ad.id, r.metrics));
  read('P-MAXの費用', 'SELECT asset_group.id, metrics.cost_micros FROM asset_group WHERE segments.date DURING LAST_7_DAYS AND metrics.cost_micros > 0',
    r => addCost('group' + r.assetGroup.id, r.metrics));

  // 広告の文
  const AD_TYPES = [
    ['検索広告', 'RESPONSIVE_SEARCH_AD', 'responsive_search_ad', ['headlines', 'descriptions']],
    ['ディスプレイ広告', 'RESPONSIVE_DISPLAY_AD', 'responsive_display_ad', ['headlines', 'long_headline', 'descriptions']],
    ['デマンドジェネレーション（画像）', 'DEMAND_GEN_MULTI_ASSET_AD', 'demand_gen_multi_asset_ad', ['headlines', 'descriptions']],
    ['デマンドジェネレーション（動画）', 'DEMAND_GEN_VIDEO_RESPONSIVE_AD', 'demand_gen_video_responsive_ad', ['headlines', 'long_headlines', 'descriptions']],
    ['デマンドジェネレーション（カルーセル）', 'DEMAND_GEN_CAROUSEL_AD', 'demand_gen_carousel_ad', ['headline', 'description']],
    ['動画広告', 'VIDEO_RESPONSIVE_AD', 'video_responsive_ad', ['headlines', 'long_headlines', 'descriptions']]
  ];
  AD_TYPES.forEach(([name, type, field, parts]) => read(name,
    'SELECT campaign.id, campaign.name, ad_group.name, ad_group_ad.ad.id, ad_group_ad.ad.final_urls, '
    + parts.map(p => 'ad_group_ad.ad.' + field + '.' + p).join(', ')
    + " FROM ad_group_ad WHERE campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED' AND ad_group_ad.status = 'ENABLED'"
    + " AND ad_group_ad.ad.type = '" + type + "'",
    r => {
      if (ended[r.campaign.id]) return;
      const ad = r.adGroupAd.ad, body = ad[camel(field)] || {};
      parts.forEach(p => add(texts, body[camel(p)], {
        key: 'ad' + ad.id, name, part: /head/.test(p) ? '見出し' : '説明', where: r.campaign.name + ' ＞ ' + r.adGroup.name + '（広告ID ' + ad.id + '）', urls: ad.finalUrls
      }));
    }));

  read('P-MAX', 'SELECT campaign.id, campaign.name, asset_group.id, asset_group.name, asset_group.final_urls, asset_group_asset.field_type, asset.text_asset.text'
    + " FROM asset_group_asset WHERE campaign.status = 'ENABLED' AND asset_group.status = 'ENABLED' AND asset_group_asset.status = 'ENABLED'"
    + " AND asset_group_asset.field_type IN ('HEADLINE', 'LONG_HEADLINE', 'DESCRIPTION')",
    r => {
      if (ended[r.campaign.id] || !r.asset.textAsset) return;
      add(texts, r.asset.textAsset.text, {
        key: 'group' + r.assetGroup.id, name: 'P-MAX', part: r.assetGroupAsset.fieldType === 'DESCRIPTION' ? '説明' : '見出し', where: r.campaign.name + ' ＞ ' + r.assetGroup.name, urls: r.assetGroup.finalUrls
      });
    });

  // サイトリンク、コールアウト、プロモーションなど
  const ASSET = 'asset.id, asset.final_urls, asset.sitelink_asset.link_text, asset.sitelink_asset.description1, asset.sitelink_asset.description2, asset.sitelink_asset.end_date,'
    + ' asset.callout_asset.callout_text, asset.callout_asset.end_date, asset.structured_snippet_asset.values, asset.promotion_asset.promotion_target, asset.promotion_asset.end_date';
  [['アカウント', 'customer_asset', '', ''],
   ['キャンペーン', 'campaign_asset', 'campaign.id, campaign.name, ', " AND campaign.status = 'ENABLED'"],
   ['広告グループ', 'ad_group_asset', 'campaign.id, campaign.name, ad_group.name, ', " AND campaign.status = 'ENABLED' AND ad_group.status = 'ENABLED'"]
  ].forEach(([level, from, extra, where]) => read('アセット（' + level + '）',
    'SELECT ' + extra + ASSET + ' FROM ' + from + ' WHERE ' + from + ".status = 'ENABLED'" + where,
    r => {
      if (r.campaign && ended[r.campaign.id]) return;
      const a = r.asset, s = a.sitelinkAsset || {}, c = a.calloutAsset || {}, p = a.promotionAsset || {}, v = a.structuredSnippetAsset || {};
      const end = Kigen.toDay(s.endDate || c.endDate || p.endDate);
      if (end && Kigen.days(base, end) > 0) return;
      const place = [r.campaign && r.campaign.name, r.adGroup && r.adGroup.name].filter(Boolean).join(' ＞ ') || 'アカウント全体';
      const put = (part, text) => add(texts, text, { key: 'asset' + a.id, name: 'アセット', part, where: place, urls: a.finalUrls });
      put('サイトリンク', [s.linkText, s.description1, s.description2]); put('コールアウト', c.calloutText); put('構造化スニペット', v.values); put('プロモーション', p.promotionTarget);
    }));

  // 期限を調べる
  const items = [], seen = {};
  texts.forEach(t => Kigen.scan(t.text, { base, start: null, soon: SETTINGS.SOON_DAYS }).forEach(f => {
    if (f.kind === 'ok' || SETTINGS.IGNORE.some(w => t.text.indexOf(w) >= 0)) return;
    const id = t.key + '|' + t.part + '|' + t.text + '|' + f.at;
    if (seen[id]) return; seen[id] = true;
    items.push(Object.assign({}, t, f, { cost: cost[t.key] || 0 }));
  }));

  // リンク先を開く。所見のある広告から先に見る
  const broken = [], pages = {};
  if (SETTINGS.CHECK_PAGES) {
    const urls = [];
    items.concat(texts).forEach(t => (t.urls || []).forEach(u => { const v = clean(u); if (v && urls.indexOf(v) < 0) urls.push(v); }));
    urls.slice(0, SETTINGS.MAX_PAGES).forEach(u => {
      try {
        const res = UrlFetchApp.fetch(u, { muteHttpExceptions: true, followRedirects: true });
        const code = res.getResponseCode();
        if (code === 404 || code === 410 || code >= 500) { broken.push(u + '（' + code + '）'); return; }
        if (code >= 400) return; // 機械の閲覧を断るページ。壊れているとは限らない
        const text = res.getContentText().replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
        pages[u] = Kigen.scan(text, { base, start: null, soon: 400 }).filter(f => f.date && (f.kind === 'soon' || f.kind === 'ok')).map(f => f.date);
      } catch (e) { broken.push(u + '（開けませんでした）'); }
    });
    items.forEach(i => {
      const dates = [].concat.apply([], (i.urls || []).map(u => pages[clean(u)] || []));
      i.page = dates.filter((x, n) => dates.findIndex(d => +d === +x) === n && !(i.date && +x === +i.date)).slice(0, 3);
    });
  }
  // 直した文の例。日付を延ばす例は、リンク先のページに新しい期限が出ているときだけ作る
  items.forEach(i => {
    const to = i.page && i.page[0], dated = i.fix && (i.fix.type === 'date' || i.fix.type === 'month');
    if (i.fix && (!dated || to) && i.kind !== 'soon' && i.kind !== 'check') i.fixed = Kigen.fixText(i.text, [i], to);
  });
  const order = { over: 0, plan: 1, wday: 2, season: 3, year: 4, check: 5, soon: 6 };
  items.sort((a, b) => order[a.kind] - order[b.kind] || b.cost - a.cost);
  return { name: account.getName() || account.getCustomerId(), base, items, broken, failed, ads: count(texts), currency: account.getCurrencyCode() };
}

/* 結果を文にして送る */
function report(results) {
  const LABEL = { over: '期限が過ぎている', plan: '予定のまま過ぎている', wday: '曜日のまちがい', season: '季節外れ', year: '古い年号', check: '期限かどうか確認', soon: 'もうすぐ切れる' };
  const day = results.length ? results[0].base : new Date();
  const total = results.reduce((n, r) => n + r.items.length + r.broken.length, 0);
  const lines = [];
  results.forEach(r => {
    if (!r.items.length && !r.broken.length && !r.failed.length && results.length > 1) return;
    lines.push('■ ' + r.name + '（確認した広告 ' + r.ads + '本）');
    Object.keys(LABEL).forEach(k => {
      const list = r.items.filter(i => i.kind === k);
      if (!list.length) return;
      lines.push('', '【' + LABEL[k] + '】' + list.length + '件');
      list.slice(0, 60).forEach(i => {
        lines.push('・' + i.name + '　' + i.where, '　' + i.part + '：' + i.text);
        const more = [];
        if (i.kind === 'soon') more.push(i.days === 0 ? '今日まで' : 'あと' + -i.days + '日');
        else if (i.days > 0) more.push(i.days + '日すぎ');
        if (i.guessed && (i.kind === 'check' || (i.kind === 'over' && i.days > 60))) more.push('年の記載なし。来年の期限でないかも確認');
        if (i.page && i.page.length) more.push('リンク先には「' + i.page.map(md).join('」「') + '」までの表示');
        if (i.cost) more.push((/^group/.test(i.key) ? 'アセットグループ' : 'この広告') + 'の直近7日の費用 ' + yen(i.cost, r.currency));
        if (more.length) lines.push('　' + more.join('　／　'));
        if (i.fixed) lines.push('　直す例：' + i.fixed + (i.part === '見出し' && half(i.fixed) > (i.name === 'P-MAX' ? 90 : 30) && half(i.text) <= 30 ? '（半角30字をこえます）' : ''));
      });
      if (list.length > 60) lines.push('　ほかに' + (list.length - 60) + '件');
    });
    if (r.broken.length) lines.push('', '【開けないリンク先】' + r.broken.length + '件', ...r.broken.map(u => '・' + u));
    if (!r.items.length && !r.broken.length) lines.push('直したい所は見つかりませんでした。');
    if (r.failed.length) lines.push('', '読めなかったもの：' + r.failed.join('、'));
    lines.push('');
  });
  lines.push('画像や動画の中の文字は見ていません。直すかどうかは、広告とリンク先を開いて確かめてください。');
  const body = lines.join('\n');
  console.log(body);
  const friday = day.getDay() === 5;
  if (!SETTINGS.MAIL || (!total && !(friday && SETTINGS.FRIDAY_REPORT))) return;
  MailApp.sendEmail(SETTINGS.MAIL, '【広告の期限】' + (total ? '直したい所 ' + total + '件' : '直したい所なし') + '（' + md(day) + '）', body);
}

const camel = s => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
const add = (list, value, info) => [].concat(value || []).forEach(v => { const text = v && typeof v === 'object' ? v.text : v; if (text) list.push(Object.assign({ text: String(text) }, info)); });
const count = texts => Object.keys(texts.reduce((o, t) => { if (!/^asset/.test(t.key)) o[t.key] = 1; return o; }, {})).length;
const clean = u => /^https?:\/\//.test(u || '') ? u.split('#')[0].replace(/[?&][^=&]+=\{[^}]*\}/g, '') : '';
const md = d => (d.getMonth() + 1) + '月' + d.getDate() + '日';
const half = s => Array.from(s).reduce((n, c) => n + (/[\x20-\x7e\uff61-\uff9f]/.test(c) ? 1 : 2), 0);
const yen = (n, code) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ',') + (code === 'JPY' ? '円' : ' ' + code);

/* ここから下は、文から期限を読み取る部分。変えなくて大丈夫です */
const Kigen = (function () {
/*CORE*/
const toDay = v => { const t = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return t ? mk(+t[1], +t[2], +t[3]) : null; };
return { scan, fixText, norm, days, mk, toDay };
})();
