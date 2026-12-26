// よくある書き方と、間違えやすい文でのテスト（会社が分かる言葉は変えてある）
const { Kigen } = require('../out/engine.node.js');
const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const base = D('2026-12-26'), f = d => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : null;
let ok = 0, ng = 0;
const eq = (label, got, want) => { const g = JSON.stringify(got), w = JSON.stringify(want); if (g === w) ok++; else { ng++; console.log('NG', label, '\n   期待:', w, '\n   結果:', g); } };
function t(text, start, want, b) {
  const r = Kigen.scan(text, { base: b ? D(b) : base, start: start ? D(start) : null, soon: 14 });
  eq(text.slice(0, 60), r.filter(x => x.kind !== 'ok').map(x => [x.kind, f(x.date), x.after ? 'after' : ''].filter(Boolean).join(' ')).join(' | ') || '-', want);
}
// ---- 実際の広告でよく見る書き方
t('11月30日まで、すべての機能を無料でお試しいただけます。', '2026-12-03', 'over 2026-11-30 after');
t('いま入会するとギフト券をプレゼント。※Web入会限定・11月30日まで', '2026-12-01', 'over 2026-11-30 after');
t('12月31日まで「入会金」0円！11月30日までのご入会で特典、11月分の月会費も無料。', '2026-11-30', 'soon 2026-12-31 | over 2026-11-30');
t('【記念キャンペーン】10月31日までのご契約で特別価格！', '2026-12-10', 'over 2026-10-31 after');
t('抽選で5名様｜11月30日まで', '2026-11-24', 'over 2026-11-30');
t('10月28日から11月30日まで完成見学会を開催します', '2026-12-01', 'over 2026-11-30 after');
t('クーポンコード：ABC123 有効期限：2027年11月30日まで', '2026-10-22', '-');
t('▫️期間\n　2025年11月30日まで', '2026-12-06', 'over 2025-11-30 after');
t('全室が個室。2026年11月4日グランドオープン。', '2026-11-30', '-');
t('ブラックフライデーは11/30まで、サイバーマンデーは12/2まで。', '2026-12-08', 'season 2026-12-07 after | over 2026-11-30 after | over 2026-12-02 after');
t('11/27(金)〜12/7(月) 限定 26%OFF', '2026-11-25', 'over 2026-12-07');
t('11/27(金)~「ブラックフライデー」最大20%OFF', '2026-12-12', 'season 2026-12-07 after');
t('10/1(木)〜12/27(日)期間中のご契約でギフトカードをプレゼント', '2026-12-14', 'soon 2026-12-27');
t('11月入会キャンペーン 11月30日まで', '2026-11-20', 'over 2026-11-30 | over 2026-11-30');
t('📅 2027/2/18までの期間限定！', '2026-12-10', '-');
// ---- 新しく読めるようになった書き方
t('2026年12月27日のご契約まで', '2026-12-10', 'soon 2026-12-27');
t('11月30日ご成約分まで', null, 'over 2026-11-30');
t('11/30ご予約締切', null, 'over 2026-11-30');
t('11月1日〜30日まで', null, 'over 2026-11-30');
t('11/1(日)〜30(月)', null, 'over 2026-11-30');
t('11/1〜3名様限定', null, '-');
t('11.27 FRI - 12.7 MON', null, 'over 2026-12-07');
t('11.27-12.13 WINTER SALE', null, 'over 2026-12-13');
t("'26.11.30まで", null, 'over 2026-11-30');
t('12月中旬まで', null, 'over 2026-12-20');
t('クリスマスまでの限定', null, 'over 2026-12-25');
t('年末まで受付', null, 'soon 2026-12-31');
t('年度末まで', null, '-');
t('①11月30日まで', null, 'over 2026-11-30');
t('ｷｬﾝﾍﾟｰﾝは１１月３０日㈪まで', null, 'over 2026-11-30');
t('12月末\nまで', null, 'soon 2026-12-31');
// 曜日ちがい
t('12月31日(水)まで', null, 'wday 2026-12-31');
t('12月31日(木)まで', null, 'soon 2026-12-31');
t('2026年12月31日(水)まで', null, 'wday 2026-12-31');
t('11月30日(日)まで', null, 'over 2026-11-30');
t('1/10(土)・11(日)の2日間', null, 'wday 2027-01-10');
t('1/10(日)・11(月)の2日間', null, '-');
t('6/30(火)まで', null, 'over 2026-06-30');
// 予定のまま
t('11月4日グランドオープン予定！', null, 'plan 2026-11-04');
t('まもなく12月1日オープン', null, 'plan 2026-12-01');
t('2027年2月オープン予定', null, '-');
t('11月下旬発売予定', null, 'plan 2026-11-30');
t('2026年秋オープン予定', null, 'plan 2026-11-30');
t('1月15日発売予定', null, '-');
// 残り日数など
t('残り3日！', '2026-12-01', 'over 2026-12-04');
t('残り3日！', null, 'check');
t('3日間限定セール', '2026-12-20', 'over 2026-12-22');
t('30日間保証つき', '2026-01-01', '-');
t('今週末まで', '2026-12-15', 'over 2026-12-20');
// 季節・年度
t('夏休み特別プラン', null, 'season 2026-08-31');
t('新生活応援キャンペーン', null, 'season 2026-05-10');
t('おせち予約受付中', null, '-');
t('2025年度 補助金のご案内', null, 'year');
t('2026年度 補助金のご案内', null, '-');
t('2026年度の募集', null, '-', '2027-02-10');
t('25SS 新作', null, 'year 2025-08-31');
t('26AW 新作', null, '-');
// ---- 日付の書き方いろいろ
t('令和8年11月30日締切', null, 'over 2026-11-30');
t('2026.10.1〜2026.12.27', null, 'soon 2026-12-27');
t('期間：12/1〜12/25', null, 'over 2026-12-25');
t('〜12/31まで', null, 'soon 2026-12-31');
t('１２月３１日（木）２３：５９まで', null, 'soon 2026-12-31');
t('応募締切：2027年1月5日', null, 'soon 2027-01-05');
t('1月31日まで', null, '-');
t('11月末まで', null, 'over 2026-11-30');
t('2027年1月末まで', null, '-');
t('12/15(火)〜1/11(月・祝)', '2026-12-10', '-');
t('12/28(月)〜1/4(月)', null, 'soon 2027-01-04');
t('6月30日まで', null, 'check 2026-06-30');
t('12月31日まで', '2026-03-01', 'soon 2026-12-31');
t('年内納車', '2026-12-01', 'over 2026-12-31', '2027-01-08');
t('本日限り！半額', '2026-12-01', 'over 2026-12-01');
t('今月末まで入会金0円', '2026-11-10', 'over 2026-11-30');
t('今月末まで入会金0円', null, 'check');
t('クリスマスディナー予約受付中', '2026-12-01', 'season 2026-12-25');
t('サマーセール開催中', null, 'season 2026-09-10');
t('母の日ギフト', null, 'season 2026-05-10');
t('2025年最新版ランキング', null, 'year');
t('初売り・福袋', null, '-');
t('初売り・福袋', null, 'season 2027-01-20', '2027-02-05');
t('年末年始も休まず営業', null, 'season 2027-01-07', '2027-01-15');
// ---- 拾ってはいけない文
['ムダ毛を1/2まで減らす', '9/10人が満足と回答', '24時間365日受付、9:00〜18:00', '10〜20代の女性に人気', 'お電話は03-1234-5678まで', '口コミ4.8の人気店', '最大12.5%還元', '月々17,200円（ハイブリッド）', '荷室容量は369L※。小回りのきくサイズ', '年末調整の書類はお早めに', 'クリスマスローズの苗', '新年度の入会受付中', '駅から徒歩3〜5分', '2025年創業の老舗', '12/1からスタート', '全国1/3の店舗で導入', '1.5〜2.5倍に', '厚さ1.2-1.8cm', '容量2.5-3.5L', '3/4サイズ', '満足度98.5%', '1日3回まで', '月2回まで無料', '10日間返金保証', '最短3日でお届け', '11月16日発売の新型車', '24/7サポート', '創業2019.10.1', '第1/2/3回', '平日10:00-19:00', '1F/2F', 'A4 1/3サイズ', '2026年12月1日時点', '営業は12/29から'].forEach(s => t(s, null, '-'));

t('11月30日までの見学会は終了しました', null, '-');
t('11月30日で受付を終了しました', null, '-');
t('11月30日で終了', null, 'over 2026-11-30');
t('ご好評につき11月30日まで延長しました', null, 'over 2026-11-30');
t('SALE UNTIL 12.25', null, 'over 2026-12-25');
t('LAST DAY 12/25', null, 'over 2026-12-25');
// ---- 直した文（12月31日に直す）
const to = D('2026-12-31'), fx = (s, want, o = {}) => { const a = Kigen.scan(s, { base, start: o.start ? D(o.start) : null, soon: 14 }).filter(x => o.all || x.kind !== 'ok'); eq('直し ' + s, Kigen.fixText(s, a, o.to || to), want); };
fx('11月30日までのご入会で、入会金0円', '12月31日までのご入会で、入会金0円');
fx('１１月３０日（月）まで！', '１２月３１日（木）まで！');
fx('2026/11/30(月) 23:59まで', '2026/12/31(木) 23:59まで');
fx('11/05まで', '01/05まで', { to: D('2027-01-05') });
fx('12/1〜12/20まで', '12/1〜12/31まで');
fx('11月末まで', '12月末まで');
fx('11月末まで', '1月15日まで', { to: D('2027-01-15') });
fx('11月限定 特別価格', '12月限定 特別価格');
fx('令和8年11月30日締切', '令和9年1月31日締切', { to: D('2027-01-31') });
fx('11.27 FRI - 12.7 MON', '11.27 FRI - 12.31 THU');
fx('2025年最新版の料金表', '2026年最新版の料金表');
fx('2025年度の補助金', '2026年度の補助金');
fx('12月31日(水)まで', '12月31日(木)まで');
fx('11月4日オープン予定', '11月4日オープン');
fx('①１１／３０（月）まで ②ﾌﾟﾚｾﾞﾝﾄ', '①１２／３１（木）まで ②ﾌﾟﾚｾﾞﾝﾄ');
fx('サマーセール開催中', null);
fx('本日限り', null, { start: '2026-12-01' });

// ---- 表
const o = { base, soon: 14 }, brief = r => r.items.filter(i => i.kind !== 'ok').map(i => [i.kind, i.col, i.clip.hit, i.days, i.after, i.ad.name.join('>')].join('/'));
const csv = 'キャンペーン名,広告セット名,広告の名前,配信ステータス,掲載開始日,メインテキスト,見出し,リンクの説明,リンク\n"入会,冬",札幌,広告A,アクティブ,2026/12/09,"24時間営業。\n駅から3分","12月31日まで入会金0円","11月30日までのご入会で無料",https://example.com/a\n入会,札幌,広告B,停止中,2026/10/01,"10月31日まで",x,y,https://example.com/b\n';
let r = Kigen.check(csv, o);
eq('日本語の表', [r.ads.length, r.skipped, r.columns.text, brief(r)], [1, 1, ['メインテキスト', '見出し', 'リンクの説明'], ['over/リンクの説明/11月30日まで/26/true/入会,冬>札幌>広告A', 'soon/見出し/12月31日まで/-5/false/入会,冬>札幌>広告A']]);
eq('同じ広告の別の期限', [r.items[0].other.col, r.items[0].other.hit], ['見出し', '12月31日まで']);
eq('停止中も調べる', Kigen.check(csv, Object.assign({ all: true }, o)).ads.length, 2);
const meta = 'Campaign ID\tCampaign Name\tCampaign Status\tAd Set Name\tAd Set Run Status\tAd Set Time Start\tAd Set Time Stop\tAd Name\tAd Status\tTitle\tBody\tLink Description\tLink\tImage Hash\tCall to Action\n'
  + '1\tC1\tACTIVE\tS1\tACTIVE\t12/03/2026 10:00:00 am\t\tA1\tACTIVE\t11月30日まで\t12月31日まで0円\t\thttps://example.com\tabc\tLEARN_MORE\n'
  + '1\tC1\tACTIVE\tS2\tACTIVE\t12/14/2026 10:00:00 am\t12/31/2026 11:59:00 pm\tA2\tACTIVE\t冬のフェア\t12月31日まで0円\t\thttps://example.com\tabc\t\n'
  + '1\tC2\tPAUSED\tS3\tACTIVE\t10/01/2026 10:00:00 am\t\tA3\tACTIVE\t10月31日まで\tx\t\thttps://example.com\tabc\t\n'
  + '1\tC1\tACTIVE\tS4\tACTIVE\t10/01/2026 10:00:00 am\t11/30/2026 11:59:00 pm\tA4\tACTIVE\t11月30日まで\tx\t\thttps://example.com\tabc\t\n';
r = Kigen.check(meta, o);
eq('Metaの書き出し', [r.media, r.ads.length, r.skipped, r.items.map(i => [i.kind, i.col, i.after, i.days, i.ad.noStop])], ['Meta広告', 2, 2, [['over', 'Title', true, 26, true], ['soon', 'Body', false, -5, true]]]);
const gads = 'Campaign\tAd Group\tKeyword\tHeadline 1\tHeadline 2\tDescription 1\tFinal URL\tCampaign Status\tAd Group Status\tStatus\nG\tAG\t入会 11月30日まで\t\t\t\t\tEnabled\tEnabled\tEnabled\nG\tAG\t\t公式サイト\t11月30日まで半額\t初回体験1,000円\thttps://example.com\tEnabled\tEnabled\tEnabled\nG\tAG2\t\t公式サイト\t11月30日まで半額\t初回体験1,000円\thttps://example.com\tEnabled\tPaused\tEnabled\n';
r = Kigen.check(gads, o);
eq('Google広告エディター', [r.media, r.ads.length, r.skipped, brief(r)], ['Google広告', 1, 1, ['over/Headline 2/11月30日まで/26/false/G>AG']]);
const web = '広告レポート\n2026年12月1日～2026年12月26日\n広告のステータス,最終ページ URL,広告見出し 1,広告見出し 1 の表示位置,説明文 1,キャンペーン,広告グループ,ステータス,クリック数\n有効,https://example.com,11/30まで半額,1,公式サイト,検索,一般,有効,"1,200"\n合計,,,,,,,,"1,200"\n';
r = Kigen.check(web, o);
eq('Google管理画面（前置きと合計の行つき）', [r.media, r.ads.length, brief(r)], ['Google広告', 1, ['over/広告見出し 1/11/30まで/26/false/検索>一般']]);
const ly = 'キャンペーン名,広告グループ名,コンポーネントの種類,配信設定,広告名,タイトル1,タイトル2,説明文1,最終リンク先URL\nY,G,広告,オン,広告1,12/20まで送料無料,公式,お得な特集,https://example.com\nY,G,キーワード,オン,,,,,\nY,G,広告,オフ,広告2,11/30まで,公式,お得な特集,https://example.com\n';
r = Kigen.check(ly, o);
eq('LINEヤフー', [r.media, r.ads.length, r.skipped, brief(r)], ['LINEヤフー広告', 1, 1, ['over/タイトル1/12/20まで/6/false/Y>G>広告1']]);
eq('文だけ', Kigen.check('広告文1 11月30日まで\n広告文2 1月31日まで', o).items.filter(i => i.kind !== 'ok').length, 1);
eq('カンマの入った文だけ', Kigen.check('入会金0円,11月30日まで\n体験は1月5日まで', o).items.length, 2);
r = Kigen.check('冬の入会受付中\n11月30日まで入会金0円\n\n体験は1月5日まで\n手ぶらで通えます', o);
eq('空の行で区切った文', [r.ads.map(a => a.name[0]), r.items.map(i => i.text.split('\n').length)], [['貼った文 1', '貼った文 2'], [2, 2]]);
eq('行の多い文は1行ずつ', Kigen.check(Array.from({ length: 20 }, (_, i) => `見出し${i} 11月${i + 1}日まで`).join('\n'), o).ads.length, 20);
r = Kigen.check('キャンペーン名\t広告の名前\t結果\t消化金額\nA\tB\t10\t2000\n', o);
eq('広告の文が入っていない表', [r.ads.length, r.skipped, r.rows], [0, 0, 1]);
r = Kigen.check('見出し案\tコピー案\n11月30日まで\t送料無料\n12月31日まで\t半額\n', o);
eq('見出しだけの表', brief(r), ['over/見出し案/11月30日まで/26/false/2行目', 'soon/見出し案/12月31日まで/-5/false/3行目']);
const pg = t => Kigen.pageLimits(t, o), op = t => Object.assign({ page: pg(t) }, o);
eq('ページの期限', pg('冬の入会 12月31日まで入会金0円\n友だち紹介は1月15日まで。12/31まで').map(x => f(x.date)), ['2026-12-31', '2027-01-15']);
r = Kigen.check('11月30日まで入会金0円', op('入会金0円は1月15日まで')); eq('ページだけ延びている', [r.items[0].kind, r.items[0].page.same, f(r.items[0].page.live[0].date)], ['over', false, '2027-01-15']);
r = Kigen.check('1月31日まで入会金0円', op('入会金0円は1月15日まで')); eq('ページと違う', r.items[0].kind, 'gap');
r = Kigen.check('1月15日まで入会金0円', op('入会金0円は1月15日まで')); eq('ページと同じ', [r.items[0].kind, r.items[0].page.same], ['ok', true]);
r = Kigen.check('掲載開始日,見出し\n2026/12/03,今月末まで入会金0円', op('入会金0円は1月15日まで')); eq('今月末と、ページの期限', [r.items[0].kind, f(r.items[0].page.live[0].date)], ['soon', '2027-01-15']);
r = Kigen.check('1月15日まで入会金0円', op('いつでも入会できます')); eq('ページに期限がない', [r.items[0].kind, r.items[0].page.none], ['ok', true]);
{ const g = Kigen.group(Kigen.check('広告の名前,掲載開始日,見出し\nA,2026/12/10,11月30日まで半額\nB,2026/11/10,11月30日まで半額\nC,2026/11/10,12月31日まで。11月30日までのご入会で特典\n', o).items);
  eq('同じ文をまとめる', g.map(x => [x.kind, x.ads.length, x.after, x.finds.length]), [['over', 2, 1, 1], ['over', 1, 0, 2]]);
  eq('元の文での位置', g[1].text.slice(...g[1].top.pos), '11月30日まで'); }
{ const s = 'いま　１１／３０（月）　まで！', a = Kigen.scan(s, { base, soon: 14 }); eq('直す場所', [s.slice(...a[0].pos), Kigen.fixParts(s, a, to).map(x => x[2])], ['１１／３０（月）　まで', ['１２', '３１', '木']]); }
eq('Excelの日付', f(Kigen.toDate('46357')), '2026-12-01');
eq('空', Kigen.check('', o).ads.length, 0);
fx('今月末まで初月無料', '12月31日まで初月無料', { start: '2026-11-20' });
r = Kigen.check('Campaign Name\tCampaign Start Time\tAd Set Name\tAd Set Time Start\tAd Set Time Stop\tCampaign Stop Time\tAd Name\tTitle\nC\t11/20/2026 10:00:00 am\tS\t12/03/2026 10:00:00 am\t\t02/28/2027 10:00:00 am\tA\t11月30日まで\n', o);
eq('広告セットの開始日を使う', [f(r.ads[0].start), f(r.ads[0].stop), r.items[0].after], ['2026-12-03', '2027-02-28', true]);
r = Kigen.check('キャンペーンID,キャンペーン名,キャンペーンのステータス,広告セット名,広告セットステータス,広告セットの開始日時,広告セットの終了日時,広告名,広告のステータス,本文,タイトル,リンク,リンクの説明,ディスプレイリンク,記事ID,追加のタイトル1\n1,C,ACTIVE,S,ACTIVE,2026/12/03 10:00,,A,ACTIVE,駅から3分,11月30日まで,https://example.com/11/30,1月31日まで,example.com,9,10月31日まで\n1,C,ACTIVE,S,ACTIVE,2026/12/03 10:00,,B,PAUSED,x,11月30日まで,https://example.com,,,,\n1,C,ACTIVE,S,PAUSED,2026/12/03 10:00,,D,ACTIVE,x,11月30日まで,https://example.com,,,,\n', o);
eq('Metaの日本語の列名', [r.media, r.ads.length, r.skipped, r.columns.text, brief(r), f(r.ads[0].start)], ['Meta広告', 1, 2, ['本文', 'タイトル', 'リンクの説明', '追加のタイトル1'], ['over/追加のタイトル1/10月31日まで/56/true/C>S>A', 'over/タイトル/11月30日まで/26/true/C>S>A'], '2026-12-03']);
eq('メモの列は調べない', Kigen.check('広告の名前,見出し,備考\nA,公式サイト,11月30日まで確認\n', o).items.length, 0);
let big = ['キャンペーン名,広告の名前,掲載開始日,メインテキスト,見出し']; for (let i = 0; i < 5000; i++) big.push(`C${i % 40},A${i},2026/12/0${1 + i % 9},"冬の入会受付中。11月30日までのご入会で特典。初回体験1,000円、9:00〜18:00","12月31日まで0円"`);
const t0 = Date.now(); Kigen.check(big.join('\n'), o); const ms = Date.now() - t0;
console.log(`${ok} 件OK / ${ng} 件NG　5,000本で ${ms}ms`);
process.exit(ng ? 1 : 0);
