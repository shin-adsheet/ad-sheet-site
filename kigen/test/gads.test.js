// Google広告スクリプトの動きを、まねた環境で確かめる
const vm = require('vm'), fs = require('fs');
const code = fs.readFileSync(require('path').join(__dirname, '../out/Google広告_期限の見張り.js'), 'utf8');
function run({ now = '2026-12-27T23:31:00Z', mcc = false, settings = {}, failType = null, empty = false } = {}) {
  const mails = [], logs = [], queries = [];
  const iter = a => { let i = 0; return { hasNext: () => i < a.length, next: () => a[i++] }; };
  const C = (id, name) => ({ id, name });
  const T = (...a) => a.map(text => ({ text }));
  const data = q => {
    queries.push(q);
    if (failType && q.includes(failType)) throw new Error('Unrecognized field in the query');
    if (empty) return /serving_status/.test(q) ? [{ campaign: { id: 1, servingStatus: 'SERVING' } }] : /RESPONSIVE_SEARCH_AD/.test(q) ? [{ campaign: C(1, '通年'), adGroup: { name: '一般' }, adGroupAd: { ad: { id: 11, finalUrls: ['https://ok.example/a'], responsiveSearchAd: { headlines: T('公式サイト'), descriptions: T('いつでも見学できます') } } } }] : [];
    if (/serving_status/.test(q)) return [{ campaign: { id: 1, servingStatus: 'SERVING' } }, { campaign: { id: 2, servingStatus: 'ENDED' } }];
    if (/cost_micros FROM ad_group_ad/.test(q)) return [{ adGroupAd: { ad: { id: 11 } }, metrics: { costMicros: '7000000000' } }, { adGroupAd: { ad: { id: 11 } }, metrics: { costMicros: '5340000000' } }];
    if (/cost_micros FROM asset_group /.test(q)) return [{ assetGroup: { id: 31 }, metrics: { costMicros: '98000000000' } }];
    if (/'RESPONSIVE_SEARCH_AD'/.test(q)) return [
      { campaign: C(1, '冬の入会'), adGroup: { name: '駅前' }, adGroupAd: { ad: { id: 11, finalUrls: ['https://ok.example/ekimae?utm_source=g&utm_term={keyword}'], responsiveSearchAd: { headlines: T('公式サイト', '11/30まで入会金0円', '１２月３１日まで月会費０円', '1/15(木)まで受付', '12月1日オープン予定'), descriptions: T('24時間営業。駅から3分') } } } },
      { campaign: C(2, '終わったキャンペーン'), adGroup: { name: 'x' }, adGroupAd: { ad: { id: 12, finalUrls: ['https://ok.example/old'], responsiveSearchAd: { headlines: T('10月31日まで半額'), descriptions: [] } } } }];
    if (/'RESPONSIVE_DISPLAY_AD'/.test(q)) return [{ campaign: C(1, 'リタゲ'), adGroup: { name: '全体' }, adGroupAd: { ad: { id: 13, finalUrls: ['https://ng.example/404'], responsiveDisplayAd: { headlines: T('見学受付中'), longHeadline: { text: 'サマーセール開催中' }, descriptions: T('お気軽に') } } } }];
    if (/'DEMAND_GEN_CAROUSEL_AD'/.test(q)) return [{ campaign: C(1, 'DG'), adGroup: { name: 'カルーセル' }, adGroupAd: { ad: { id: 14, finalUrls: ['https://deny.example/403'], demandGenCarouselAd: { headline: { text: '年内納車のご相談' }, description: { text: '2027年11月30日まで有効' } } } } }];
    if (/asset_group_asset/.test(q)) return [{ campaign: C(1, 'P-MAX'), assetGroup: { id: 31, name: '車種A', finalUrls: ['https://ok.example/pmax'] }, assetGroupAsset: { fieldType: 'DESCRIPTION' }, asset: { textAsset: { text: 'フェアは12/1(火)〜12/20(日)' } } }];
    if (/FROM campaign_asset/.test(q)) return [
      { campaign: C(1, '冬の入会'), asset: { id: 41, finalUrls: ['https://ok.example/s'], sitelinkAsset: { linkText: '11月入会キャンペーン', description1: '入会金0円', description2: '予約はこちら' } } },
      { campaign: C(1, '冬の入会'), asset: { id: 42, calloutAsset: { calloutText: '11月30日まで', endDate: '2026-11-30' } } }];
    return [];
  };
  let current = { n: 'テスト店', id: '111-111-1111' };
  const account = () => ({ getTimeZone: () => 'Asia/Tokyo', getName: () => current.n, getCustomerId: () => current.id, getCurrencyCode: () => 'JPY' });
  const RealDate = Date; class FakeDate extends RealDate { constructor(...a) { a.length ? super(...a) : super(now); } }
  const box = {
    console: { log: s => logs.push(s) }, Date: FakeDate,
    AdsApp: { currentAccount: account, search: q => iter(data(q)) },
    Utilities: { formatDate: (d, tz) => new Intl.DateTimeFormat('sv-SE', { timeZone: tz }).format(d) },
    UrlFetchApp: { fetch: u => { if (/down/.test(u)) throw new Error('DNS'); const c = /404/.test(u) ? 404 : /403/.test(u) ? 403 : 200; return { getResponseCode: () => c, getContentText: () => '<html><script>"1月1日まで"</script><body><h1>オープン記念</h1>　12月31日<b>まで</b>入会金0円。10月1日から11月30日までの企画は終了しました</body></html>' }; } },
    MailApp: { sendEmail: (to, s, b) => mails.push([to, s, b]) }
  };
  if (mcc) { const list = [{ n: 'A店', id: '1' }, { n: 'B店', id: '2' }]; const sel = { withIds: () => sel, withLimit: () => sel, get: () => iter(list) }; box.AdsManagerApp = { accounts: () => sel, select: a => { current = a; } }; }
  vm.createContext(box);
  vm.runInContext(code + '\nObject.assign(SETTINGS, ' + JSON.stringify(Object.assign({ MAIL: 'test@example.com' }, settings)) + ');main();', box);
  return { mails, logs, queries };
}
const a = run(); console.log('件名:', a.mails[0][1]); console.log(a.mails[0][2]);
const has = (s, x) => console.log((s ? 'OK  ' : 'NG  ') + x);
const t = a.mails[0][2];
has(/11\/30まで入会金0円/.test(t) && /12,340円/.test(t), '期限切れの見出しと、7日の費用の合計');
has(!/終わったキャンペーン/.test(t), '終わったキャンペーンは出さない');
has(!/2027年11月30日/.test(t), '来年の期限は出さない');
has(!/コールアウト/.test(t), '掲載期間が終わったアセットは出さない');
has(/404/.test(t) && !/403/.test(t), '404だけを「開けない」とする');
has(/リンク先には「12月31日」/.test(t), 'リンク先の今の期限を添える');
has(!/「1月1日」/.test(t), 'スクリプトの中の文字は見ない');
has(/曜日のまちがい】1件/.test(t) && /直す例：1\/15\(金\)まで受付/.test(t), '曜日のまちがいと、直す例');
has(/予定のまま過ぎている】1件/.test(t) && /直す例：12月1日オープン(?!予定)/.test(t), '予定のまま過ぎた文');
has(/直す例：12\/31まで入会金0円/.test(t), 'リンク先の期限に合わせた例');
const b = run({ failType: 'demand_gen_video_responsive_ad' }); has(/読めなかったもの：デマンドジェネレーション（動画）/.test(b.mails[0][2]), '1種類が読めなくても続ける');
const c = run({ empty: true }); has(c.mails.length === 0, '何もない日は送らない（日本時間の月曜）');
const d = run({ empty: true, now: '2027-01-07T23:31:00Z' }); has(d.mails.length === 1 && /直したい所なし（1月8日）/.test(d.mails[0][1]), '何もない金曜は本数だけ送る：' + (d.mails[0] || [])[1]);
const e = run({ mcc: true }); has(/■ A店/.test(e.mails[0][2]) && /■ B店/.test(e.mails[0][2]), 'MCCでアカウントごとに分ける');
const f = run({ settings: { MAIL: '' } }); has(f.mails.length === 0 && f.logs.length === 1, '届け先が空ならログだけ');
const g = run({ settings: { IGNORE: ['入会金0円'] } }); has(!/11\/30まで入会金0円/.test(g.mails[0][2]), '無視する言葉');
console.log('クエリ', a.queries.length, '本。例:\n', a.queries.slice(3, 5).join('\n '), '\n ', a.queries[9]);
