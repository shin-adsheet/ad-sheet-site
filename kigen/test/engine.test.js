// よくある書き方と、間違えやすい文章でのテスト
const { Kigen } = require('../out/engine.node.js');
const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const base = D('2026-12-26');
const f = d => d ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` : null;
let ok = 0, ng = 0;
function t(text, start, want, b) {
  const r = Kigen.scan(text, { base: b ? D(b) : base, start: start ? D(start) : null, soon: 14 });
  const got = r.filter(x => x.kind !== 'ok').map(x => [x.kind, f(x.date), x.after ? 'after' : ''].filter(Boolean).join(' ')).join(' | ') || '-';
  const all = r.map(x => x.kind + ' ' + f(x.date)).join(' | ');
  if (got === want) ok++; else { ng++; console.log('NG', JSON.stringify(text.slice(0, 60)), '\n   期待:', want, '\n   結果:', got, '  (', all, ')'); }
}
// ---- 実際の広告でよく見る書き方（会社が分かる言葉は変えてある）
t('11月30日まで、すべての機能を無料でお試しいただけます。', '2026-12-03', 'over 2026-11-30 after');
t('いま入会するとギフト券をプレゼント。※Web入会限定・11月30日まで', '2026-12-01', 'over 2026-11-30 after');
t('12月31日まで「入会金」0円！11月30日までのご入会で特典、11月分の月会費も無料。', '2026-11-30', 'soon 2026-12-31 | over 2026-11-30');
t('【記念キャンペーン】10月31日までのご契約で特別価格！', '2026-12-10', 'over 2026-10-31 after');
t('会員さまにおトクなチャンス 10月31日までの期間限定', '2026-11-26', 'over 2026-10-31 after');
t('抽選で5名様｜11月30日まで', '2026-11-24', 'over 2026-11-30');
t('～【入会キャンペーン】11月30日までの入会で特典あり～', '2026-12-09', 'over 2026-11-30 after');
t('10月28日から11月30日まで完成見学会を開催します', '2026-12-01', 'over 2026-11-30 after');
t('クーポンコード：ABC123 有効期限：2027年11月30日まで', '2026-10-22', '-');
t('▫️期間\n　2025年11月30日まで', '2026-12-06', 'over 2025-11-30 after');
t('有効期限：2026年11月30日まで', '2026-11-20', 'over 2026-11-30');
t('早割リフト券は11月30日まで', '2026-12-20', 'over 2026-11-30 after');
t('全室が個室。2026年11月4日グランドオープン。', '2026-11-30', '-');
t('ブラックフライデーは11/30まで、サイバーマンデーは12/2まで。', '2026-12-08', 'season 2026-12-07 after | over 2026-11-30 after | over 2026-12-02 after');
t('今だけブラックフライデーセール中【最大30%オフ】', '2025-12-01', 'season 2026-12-07');
t('11/27(金)〜12/7(月) 限定 26%OFF', '2026-11-25', 'over 2026-12-07');
t('11/27(金)~「ブラックフライデー」最大20%OFF', '2026-12-12', 'season 2026-12-07 after');
t('10/1(木)〜12/27(日)期間中のご契約でギフトカードをプレゼント', '2026-12-14', 'soon 2026-12-27');
t('11月入会キャンペーン 11月30日まで', '2026-11-20', 'over 2026-11-30 | over 2026-11-30');
t('※対象：10月31日までに新規でご来店の方', '2026-12-18', 'over 2026-10-31 after');
t('📅 2027/2/18までの期間限定！', '2026-12-10', '-');
t('2026年12月27日のご契約まで', '2026-12-10', '-'); // 「のご契約まで」は別枠で見る
// ---- 日付の書き方いろいろ
t('令和8年11月30日締切', null, 'over 2026-11-30');
t('2026.10.1〜2026.12.27', null, 'soon 2026-12-27');
t('期間：12/1〜12/25', null, 'over 2026-12-25');
t('〜12/31まで', null, 'soon 2026-12-31');
t('１２月３１日（木）２３：５９まで', null, 'soon 2026-12-31');
t('応募締切：2027年1月5日', null, 'soon 2027-01-05');
t('1月31日まで', null, '-');
t('11月末まで', null, 'over 2026-11-30');
t('12月末まで受付', null, 'soon 2026-12-31');
t('2027年1月末まで', null, '-');
t('12/15(火)〜1/11(月・祝)', '2026-12-10', '-');
t('12/28(月)〜1/4(月)', null, 'soon 2027-01-04');
t('6月30日まで', null, 'check 2026-06-30');
t('12月31日まで', '2026-03-01', 'soon 2026-12-31');
t('年内納車', '2026-12-01', 'soon 2026-12-31');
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
t('年末年始も休まず営業', null, '-');
t('年末年始も休まず営業', null, 'season 2027-01-07', '2027-01-15');
// ---- 間違えて拾ってはいけない文章
t('ムダ毛を1/2まで減らす', null, '-');
t('9/10人が満足と回答', null, '-');
t('24時間365日受付、9:00〜18:00', null, '-');
t('10〜20代の女性に人気', null, '-');
t('お電話は03-1234-5678まで', null, '-');
t('口コミ4.8の人気店', null, '-');
t('最大12.5%還元', null, '-');
t('11月16日発売の新型車', '2026-11-26', '-');
t('月々17,200円（ハイブリッド）', '2026-12-11', '-');
t('荷室容量は369L※。小回りのきくサイズ', '2026-12-11', '-');
t('年末調整の書類はお早めに', '2026-12-11', '-');
t('クリスマスローズの苗', '2026-02-11', '-');
t('新年度の入会受付中', '2026-03-01', '-');
t('駅から徒歩3〜5分', null, '-');
t('2025年創業の老舗', null, '-');
t('12/1からスタート', null, '-');
t('全国1/3の店舗で導入', null, '-');
console.log(`${ok} 件OK / ${ng} 件NG`);
// ---- 表の読み込み
const eq = (label, got, want) => { const g = JSON.stringify(got), w = JSON.stringify(want); if (g === w) ok++; else { ng++; console.log('NG', label, '\n   期待:', w, '\n   結果:', g); } };
const brief = r => r.items.map(i => [i.kind, i.col, i.clip.hit, i.days, i.after, i.name.join('>')].join('/'));
const o = { base, soon: 14 };
const csv = 'キャンペーン名,広告セット名,広告の名前,配信ステータス,掲載開始日,メインテキスト,見出し,リンクの説明,リンク\n"入会,冬",札幌,広告A,アクティブ,2026/12/09,"24時間営業。\n駅から3分","12月31日まで入会金0円","11月30日までのご入会で無料",https://example.com/a\n入会,札幌,広告B,停止中,2026/10/01,"10月31日まで",x,y,https://example.com/b\n';
let r = Kigen.check(csv, o);
eq('日本語の表', [r.ads, r.skipped, r.columns.text, brief(r)], [1, 1, ['メインテキスト', '見出し', 'リンクの説明'], ['over/リンクの説明/11月30日まで/26/true/入会,冬>札幌>広告A', 'soon/見出し/12月31日まで/-5/false/入会,冬>札幌>広告A']]);
eq('停止中も調べる', Kigen.check(csv, Object.assign({ all: true }, o)).items.length, 3);
const meta = 'Campaign ID\tCampaign Name\tCampaign Status\tAd Set Name\tAd Set Run Status\tAd Set Time Start\tAd Set Time Stop\tAd Name\tAd Status\tTitle\tBody\tLink Description\tLink\tImage Hash\n'
  + '1\tC1\tACTIVE\tS1\tACTIVE\t12/03/2026 10:00:00 am\t\tA1\tACTIVE\t11月30日まで\t12月31日まで0円\t\thttps://example.com\tabc\n'
  + '1\tC1\tACTIVE\tS2\tACTIVE\t12/14/2026 10:00:00 am\t12/31/2026 11:59:00 pm\tA2\tACTIVE\t冬のフェア\t12月31日まで0円\t\thttps://example.com\tabc\n'
  + '1\tC2\tPAUSED\tS3\tACTIVE\t10/01/2026 10:00:00 am\t\tA3\tACTIVE\t10月31日まで\tx\t\thttps://example.com\tabc\n'
  + '1\tC1\tACTIVE\tS4\tACTIVE\t10/01/2026 10:00:00 am\t11/30/2026 11:59:00 pm\tA4\tACTIVE\t11月30日まで\tx\t\thttps://example.com\tabc\n';
r = Kigen.check(meta, o);
eq('Metaの書き出し', [r.ads, r.skipped, r.items.map(i => [i.kind, i.col, i.after, i.days, i.noStop])], [2, 2, [['over', 'Title', true, 26, true], ['soon', 'Body', false, -5, true]]]);
const gads = 'Campaign\tAd Group\tKeyword\tHeadline 1\tHeadline 2\tDescription 1\tFinal URL\tCampaign Status\tAd Group Status\tStatus\nG\tAG\t入会 11月30日まで\t\t\t\t\tEnabled\tEnabled\tEnabled\nG\tAG\t\t公式サイト\t11月30日まで半額\t初回体験1,000円\thttps://example.com\tEnabled\tEnabled\tEnabled\nG\tAG2\t\t公式サイト\t11月30日まで半額\t初回体験1,000円\thttps://example.com\tEnabled\tPaused\tEnabled\n';
r = Kigen.check(gads, o);
eq('Google広告エディター', [r.ads, r.skipped, brief(r)], [1, 1, ['over/Headline 2/11月30日まで/26/false/G>AG']]);
eq('文章だけ', Kigen.check('広告文1 11月30日まで\n広告文2 1月31日まで', o).items.length, 1);
eq('読点の入った文章だけ', Kigen.check('入会金0円,11月30日まで\n体験は1月5日まで', o).items.length, 2);
eq('空', Kigen.check('', o).ads, 0);
console.log(`${ok} 件OK / ${ng} 件NG`);
process.exit(ng ? 1 : 0);
