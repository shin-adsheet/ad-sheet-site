// www.ad-sheet.com を静的サイトとして書き出す
//   node build.js            → dist/ に全ページ（SSR済み）を出力
const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const W = process.env.W || path.resolve(__dirname, '..');
const B = path.join(W, 'site_build');
const SRC = path.join(B, 'src');
const DIST = path.join(B, 'dist');
const ORIGIN = 'https://www.ad-sheet.com';

const LINKEDIN = 'https://www.linkedin.com/in/%E6%85%8E-%E6%9D%BE%E5%B4%8E-8b23803ba/';
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdswC5UjuD4xbpkot6UeyFmtm77O5Uh14fyrtG80Y8fx3Pjcw/viewform';
const BILLING = 'https://billing.stripe.com/p/login/bIY15B23Qe9lf04eUU';

// アップロード画像ID → 公開パス（同じ画像は1つにまとめる）
const BLOB = {
  // セカンドオピニオンLP
  '3c846d0d4f378e42b91b887e37142bf2': 'chars/auto.webp',
  '57ae9add0a8c7f5b18ed39e3952e8d79': 'chars/point_r.webp',
  '6f4c399d8bbd12c7a5f299875d481492': 'chars/tired.webp',
  '9e99daa89bd9b584cdc0f0b84a27d01f': 'chars/point_l.webp',
  'a4ec0ea43cbb84e44281187bad1be94a': 'chars/thumbs.webp',
  'b3d66591b4c5e2c1ff3aeaaccd6c177f': 'chars/typing.webp',
  'd009faf0f2363bdce882360048468aa5': 'chars/present.webp',
  'e4bb0ab360f9562ffbfd5649ead73fae': 'chars/magnify.webp',
  'fc377c8e75ee4f8dd6f56fea7ae316e2': 'chars/alert.webp',
  // アドシートのページ
  '38ca95f3f9a210ea4e85face5c0c6d1b': 'chars/auto.webp',
  'af06ca3af39cf5def27d4cd075011e1e': 'chars/tired.webp',
  'e75bf4817e3ee91217b26f9e29df6ebd': 'chars/thumbs.webp',
  '9735d181bd74249e3a7dd510f323b16d': 'adsheet/hero3d.webp',
  '97dc525440af3ec2fd561a4e3986db0d': 'adsheet/logo_full.png',
  'b0ca86a2f529e86f51eab2b60f3a4d89': 'adsheet/logo_mark.png'
};
// 新車ディーラー版（/lp/car/）の画像・動画
const CAR_BLOBS = JSON.parse(fs.readFileSync(path.join(W, 'carlp', 'blobs.json'), 'utf8'));
for (const [, [id, file, rel]] of Object.entries(CAR_BLOBS)) BLOB[id] = rel;
const IMG_FILES = {
  'chars/auto.webp': W + '/mob/chars/auto.webp',
  'chars/point_r.webp': W + '/mob/chars/point_r.webp',
  'chars/tired.webp': W + '/mob/chars/tired.webp',
  'chars/point_l.webp': W + '/mob/chars/point_l.webp',
  'chars/thumbs.webp': W + '/mob/chars/thumbs.webp',
  'chars/typing.webp': W + '/mob/chars/typing.webp',
  'chars/present.webp': W + '/mob/chars/present.webp',
  'chars/magnify.webp': W + '/mob/chars/magnify.webp',
  'chars/alert.webp': W + '/mob/chars/alert.webp',
  'adsheet/hero3d.webp': W + '/adsheet/sheet.webp',
  'adsheet/logo_full.png': W + '/adsheet/logo_full_web.png', // 640px・減色（元は1280px）
  'adsheet/logo_mark.png': W + '/adsheet/logo_mark_web.png' // 128px・減色（元は381px）
};
for (const [, [id, file, rel]] of Object.entries(CAR_BLOBS)) IMG_FILES[rel] = path.join(W, file);
// 制作サンプル（/samples/〜）の画像
const SAMPLES = [
  { slug: 'dealer', title: '新型HINATA 試乗のご予約｜ひなたモータース みなと店（制作サンプル）', desc: '新車ディーラーの試乗予約LPの制作サンプルです。架空の販売店・架空の車で作っています。', label: '新車ディーラー', cv: '試乗の予約', name: '新型ミニバンの試乗予約', c: '#ff7a2f',
    pts: ['回転台の上の3Dの車。色を選ぶとその場で塗り替わる', '昼と夜を切り替えると、ライトが点いて夜の顔に', '見どころを押すと、カメラがその場所へ移動', '頭金と回数で月々が変わる支払いシミュレーター'],
    rule: '月々の金額のすぐ下に、頭金・回数・金利・支払総額をまとめて表示' },
  { slug: 'clinic', title: 'AGA・薄毛の無料カウンセリング｜ルミエ ヘアクリニック（制作サンプル）', desc: 'クリニックのカウンセリング予約LPの制作サンプルです。架空のクリニックで、医療広告ガイドラインに沿って作っています。', label: '美容クリニック・AGA', cv: 'カウンセリングの予約', name: 'AGAの無料カウンセリング予約', c: '#1f6f66',
    pts: ['気になる場所（生え際・頭頂部・全体）を、立体の頭の模型で示す3D', 'タップで数える6項目のセルフチェック', '治療と期間を選ぶ費用シミュレーター（最大額で表示）', '来院・オンラインを選べる予約'],
    rule: '体験談・ビフォーアフター・最上級の表現は使わず、治療ごとに費用と主なリスクを並べて表示' },
  { slug: 'ec', title: 'ランニング用インソール FOOTFRAME｜AOBA RUN 公式（制作サンプル）', desc: 'EC・スポーツ用品の通販LPの制作サンプルです。架空のブランド・架空の商品で作っています。', label: 'EC・スポーツ用品', cv: '購入', name: 'ランニング用インソールの通販', c: '#7fae00',
    pts: ['4つの層に分けて見られる、インソールの3D', '着地の流れ（体重の移り方）を色で表示', '足の長さを動かすサイズ診断', '注文前の最終確認画面'],
    rule: '最終確認画面に、数量・合計・支払い・お届け・返品・定期購入の有無を一度に表示' },
  { slug: 'moving', title: '引越しの無料見積もり｜ことり引越センター（制作サンプル）', desc: '引越しの見積もり依頼LPの制作サンプルです。架空の引越会社で作っています。', label: '引っ越し', cv: '見積もりの依頼', name: '引越しの見積もり依頼', c: '#1a7fd4',
    pts: ['選んだ家具や段ボールが、3Dの荷台に積まれていく', '荷物の量に合わせて、トラックの大きさと料金の目安が変わる', '月ごとの混み具合が分かるグラフ', '進み具合つきの3ステップ見積もりフォーム'],
    rule: '料金は幅で表示し、エレベーター・階段・時期など金額が変わる条件を同じ画面に表示' },
  { slug: 'recruit', title: '工場・倉庫のお仕事｜ひだまりスタッフ（制作サンプル）', desc: '採用・人材派遣の応募LPの制作サンプルです。架空の会社・架空の求人で作っています。', label: '採用・人材派遣', cv: '応募', name: '工場・倉庫のお仕事の応募', c: '#d9a400',
    pts: ['3つの質問で合いそうな仕事が分かる診断', '倉庫の3D模型。仕事の場所へカメラが移動し、夜勤の様子も見られる', '働き方で変わる月収の目安（深夜の割増つき）', '1分で終わる、かんたん応募'],
    rule: '月収は「税金・社会保険料を引く前の目安」と書き、深夜の割増の条件も表示' }
];
for (const sm of SAMPLES) for (const k of ['sp', 'pc']) IMG_FILES[`samples/${sm.slug}_${k}.webp`] = path.join(B, 'samples_thumbs', `${sm.slug}_${k}.webp`);
for (const sm of SAMPLES) {
  const f = path.join(W, 'samples', sm.slug, 'blobs.json');
  if (!fs.existsSync(f)) continue;
  for (const [, [id, file, rel]] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')))) { BLOB[id] = rel; IMG_FILES[rel] = path.join(W, file); }
}
const assetUrl = (rel) => (rel.endsWith('.mp4') ? '/assets/media/' : rel.endsWith('.js') ? '/assets/js/' : '/assets/img/') + rel;

// ---- 小道具 -----------------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
function write(rel, content) {
  const p = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}
function must(s, from, to, n = 1) {
  const c = s.split(from).length - 1;
  if (c !== n) throw new Error(`置換対象の数が違います（期待${n}・実際${c}）: ${from.slice(0, 90)}`);
  return s.split(from).join(to);
}
function cutLine(s, marker) {
  const i = s.indexOf(marker);
  if (i < 0) throw new Error('見つかりません: ' + marker);
  const a = s.lastIndexOf('\n', i) + 1;
  const b = s.indexOf('\n', i);
  return s.slice(0, a) + s.slice(b + 1);
}
function cutDiv(s, marker) {
  const i = s.indexOf(marker);
  if (i < 0) throw new Error('見つかりません: ' + marker);
  const re = /<\/?div\b[^>]*>/g;
  re.lastIndex = i;
  let depth = 0;
  let m;
  while ((m = re.exec(s))) {
    depth += m[0][1] === '/' ? -1 : 1;
    if (depth === 0) {
      let end = re.lastIndex;
      if (s[end] === '\n') end++;
      return s.slice(0, i) + s.slice(end);
    }
  }
  throw new Error('divの閉じが見つかりません: ' + marker);
}
function blobs(s) {
  return s.replace(/\/_blob\/([0-9a-f]{32})/g, (m, id) => {
    if (!BLOB[id]) throw new Error('未登録の画像ID: ' + id);
    return assetUrl(BLOB[id]);
  });
}
function parseDC(src) {
  const xdc = src.match(/<x-dc>([\s\S]*?)<\/x-dc>/)[1];
  const helmet = xdc.match(/<helmet>([\s\S]*?)<\/helmet>/)[1].trim();
  const body = xdc.replace(/<helmet>[\s\S]*?<\/helmet>/, '').trim();
  const sm = src.match(/<script type="text\/x-dc"([^>]*)>([\s\S]*?)<\/script>/);
  const pm = sm[1].match(/data-props='([^']*)'/);
  const schema = pm ? JSON.parse(pm[1]) : {};
  const props = {};
  for (const [k, v] of Object.entries(schema)) {
    if (k.startsWith('$')) continue;
    props[k] = v && typeof v === 'object' && 'default' in v ? v.default : v;
  }
  return { helmet, body, code: sm[2].trim(), props };
}

const FONT_DOC = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@500;700;900&display=swap">';

function headCommon({ title, desc, url, og, site, robots }) {
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${esc(title)}</title>`,
    desc ? `<meta name="description" content="${esc(desc)}">` : '',
    robots ? `<meta name="robots" content="${robots}">` : '',
    url ? `<link rel="canonical" href="${url}">` : '',
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${esc(site || 'アドシート')}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    desc ? `<meta property="og:description" content="${esc(desc)}">` : '',
    url ? `<meta property="og:url" content="${url}">` : '',
    `<meta property="og:image" content="${ORIGIN}/assets/img/${og || 'og-tool.png'}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:locale" content="ja_JP">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:site" content="@Shin_Adg">',
    '<link rel="icon" href="/favicon.ico" sizes="any">',
    '<link rel="icon" href="/assets/img/favicon.png" type="image/png">',
    '<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">',
    '<meta name="theme-color" content="#ffffff">'
  ].filter(Boolean).join('\n');
}

// ---- 2つのメインページ（x-dc から変換） ---------------------------------------
const MAIN = [
  {
    key: 'top',
    out: 'index.html',
    src: W + '/lp2/project/Main.dc.html',
    url: ORIGIN + '/',
    site: 'しんのWeb広告セカンドオピニオン',
    title: 'しんのWeb広告セカンドオピニオン｜代理店のレポートを第三者が無料診断',
    desc: '大手代理店に広告を任せている会社へ。代理店は替えずに、運用の現場を知る第三者がレポートと広告アカウントをチェックして、ムダと伸びしろを見つけます。診断は無料、オンラインで60分。',
    og: 'og-top.png',
    fix(s) {
      s = cutLine(s, '<a class="fv2" href="#s-dl">'); // 無料資料ボタン（資料の準備ができるまで隠す）
      s = cutDiv(s, '<div id="s-dl" '); // 無料資料ブロック
      s = must(s, 'href="https://www.linkedin.com/"', `href="${LINKEDIN}"`, 2);
      s = must(s, 'href="https://workspace.google.com/marketplace/app/%F0%9F%9F%A9%E3%82%A2%E3%83%89%E3%82%B7%E3%83%BC%E3%83%88%E5%BA%83%E5%91%8A%E8%87%AA%E5%8B%95%E6%9B%B8%E3%81%8D%E5%87%BA%E3%81%97%E3%83%84%E3%83%BC%E3%83%AB/761670620603" target="_blank" rel="noopener"', 'href="/tool/"');
      s = must(s, '<a class="cta" href="#s-booking" style="margin-top: 36px;', '<a class="cta" href="/inquiry/?type=shindan" style="margin-top: 36px;');
      s = must(s,
        '<a href="#s-top" style="color: #e6eeec">特定商取引法に基づく表記</a><a href="#s-top" style="color: #e6eeec">プライバシーポリシー</a><a href="#s-booking" style="color: #e6eeec">お問い合わせ</a>',
        '<a href="/tokusho/" style="color: #e6eeec">特定商取引法に基づく表記</a><a href="/privacy/" style="color: #e6eeec">プライバシーポリシー</a><a href="/inquiry/?type=shindan" style="color: #e6eeec">お問い合わせ</a><a href="/lp/car/" style="color: #e6eeec">新車ディーラーの方へ</a><a href="/samples/" style="color: #e6eeec">LP制作サンプル</a><a href="/tool/" style="color: #e6eeec">広告レポート自動化ツール「アドシート」</a>');
      // 顧問の解約条件は未確定のため、仮置きの文字を出さない
      s = s.replace(/\u200b?\[更新・解約の条件\]/, () => '');
      if (s.includes('更新・解約の条件]')) throw new Error('仮置きの文字が残っています');
      // アドシートの対応媒体を最新に（/tool/ と合わせる）
      s = must(s, '公開版の対象は、<wbr />Google広告です。', 'Google・LINEヤフー・Meta・<wbr />Microsoft・TikTokの広告に対応しています。');
      if (s.includes('#s-dl')) throw new Error('#s-dl への参照が残っています');
      return s;
    }
  },
  {
    key: 'tool',
    out: 'tool/index.html',
    src: W + '/adsheet/project/Main.dc.html',
    url: ORIGIN + '/tool/',
    site: 'アドシート',
    title: 'アドシート｜広告レポートを、スプレッドシートに自動で。',
    desc: 'アドシートは、Google広告・LINEヤフー広告・Meta広告・Microsoft広告・TikTok広告の数字を、Googleスプレッドシートに自動で書き出すアドオンです。無料プランあり。画面も設定もぜんぶ日本語です。',
    og: 'og-tool.png',
    fix(s) {
      s = must(s, 'href="https://www.ad-sheet.com/how-to-use" target="_blank" rel="noopener"', 'href="/how-to-use/"', 2);
      s = must(s, 'href="https://www.ad-sheet.com/faq" target="_blank" rel="noopener"', 'href="/faq/"', 2);
      s = must(s, 'href="https://www.ad-sheet.com/inquiry" target="_blank" rel="noopener"', 'href="/inquiry/"', 1);
      s = must(s, 'href="https://www.ad-sheet.com/tos"', 'href="/tos/"');
      s = must(s, 'href="https://www.ad-sheet.com/privacy"', 'href="/privacy/"');
      s = must(s, 'href="https://www.ad-sheet.com/tokusho"', 'href="/tokusho/"');
      s = must(s, 'href="https://www.ad-sheet.com/inquiry"', 'href="/inquiry/"');
      s = must(s, '<a href="{{so}}" target="_blank" rel="noopener">', '<a href="{{so}}">');
      s = must(s, "so: 'https://claude.ai/artifact/2LWyDGDEwQvFM3YHB33TFR',", "so: '/',");
      s = must(s, "const url = 'https://www.ad-sheet.com/';", "const url = 'https://www.ad-sheet.com/tool/';");
      s = must(s, "'PCで www.ad-sheet.com を開いてください。'", "'PCで www.ad-sheet.com/tool を開いてください。'");
      if (/ad-sheet\.com\/(tos|privacy|tokusho|inquiry|faq|how-to-use)/.test(s)) throw new Error('旧URLが残っています');
      return s;
    }
  },
  {
    key: 'car',
    out: 'lp/car/index.html',
    src: W + '/carlp/project/Main.dc.html',
    url: ORIGIN + '/lp/car/',
    site: 'しんのWeb広告セカンドオピニオン',
    title: '新車ディーラーのWeb広告セカンドオピニオン｜代理店の広告を、来店につながる数字で無料点検',
    desc: '新車ディーラーの広告を5年以上運用している担当者が、代理店のレポートと広告アカウントを点検します。配信面・計測・自動の設定など8か所をチェック。代理店はそのままで、まずは無料点検から。',
    og: 'og-car.png',
    fix(s) { return s; }
  }
];

// 検索エンジン向けの構造化データ（ページに書いてある事実だけ）
const PERSON = { '@type': 'Person', '@id': ORIGIN + '/#shin', name: '松崎 慎', jobTitle: 'Web広告アドバイザー', url: ORIGIN + '/', sameAs: ['https://x.com/Shin_Adg', LINKEDIN] };
const OFFERS = [
  { '@type': 'Offer', name: '無料診断', price: '0', priceCurrency: 'JPY' },
  { '@type': 'Offer', name: 'セカンドオピニオン監査', price: '100000', priceCurrency: 'JPY', valueAddedTaxIncluded: false },
  { '@type': 'Offer', name: 'Web広告アドバイザー（月額・6か月から）', price: '400000', priceCurrency: 'JPY', valueAddedTaxIncluded: false }
];
const LD = {
  top: { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': ORIGIN + '/#website', url: ORIGIN + '/', name: 'しんのWeb広告セカンドオピニオン', inLanguage: 'ja' },
    PERSON,
    { '@type': 'Service', '@id': ORIGIN + '/#service', name: 'しんのWeb広告セカンドオピニオン', serviceType: 'Web広告のセカンドオピニオン', url: ORIGIN + '/', provider: { '@id': ORIGIN + '/#shin' }, areaServed: { '@type': 'Country', name: '日本' }, offers: OFFERS }
  ] },
  tool: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'アドシート', url: ORIGIN + '/tool/', applicationCategory: 'BusinessApplication', operatingSystem: 'Google スプレッドシート', inLanguage: 'ja', offers: { '@type': 'Offer', price: '0', priceCurrency: 'JPY' }, author: { '@type': 'Person', name: '松崎 慎', url: ORIGIN + '/' } },
  car: { '@context': 'https://schema.org', '@graph': [
    PERSON,
    { '@type': 'Service', name: '新車ディーラーのWeb広告セカンドオピニオン', serviceType: 'Web広告のセカンドオピニオン', url: ORIGIN + '/lp/car/', audience: { '@type': 'BusinessAudience', name: '新車ディーラーの販促・Web担当' }, provider: { '@id': ORIGIN + '/#shin' }, areaServed: { '@type': 'Country', name: '日本' }, offers: OFFERS },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'しんのWeb広告セカンドオピニオン', item: ORIGIN + '/' },
      { '@type': 'ListItem', position: 2, name: '新車ディーラー版', item: ORIGIN + '/lp/car/' }
    ] }
  ] }
};
const ldTag = (o) => o ? `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>` : '';

for (const sm of SAMPLES) {
  MAIN.push({ key: 'sample-' + sm.slug, out: 'samples/' + sm.slug + '/index.html', src: W + '/samples/' + sm.slug + '/project/Main.dc.html', url: ORIGIN + '/samples/' + sm.slug + '/', site: 'しんのWeb広告セカンドオピニオン（制作サンプル）', title: sm.title, desc: sm.desc, og: 'og-samples.png', robots: 'noindex', fix(s) { return s; } });
}

function mainShell(p, helmet, ssr, v) {
  return `<!doctype html>
<html lang="ja">
<head>
${headCommon(p)}
${ldTag(LD[p.key])}
${helmet}
</head>
<body>
<div id="dc-root">${ssr}</div>
<script src="/assets/js/dc-lite.js?v=${v.rt}" defer></script>
<script src="/assets/js/${p.key}.js?v=${v.page}" defer></script>
</body>
</html>
`;
}

// ---- 移した各ページ（旧Googleサイト） ------------------------------------------
const NAV = [
  ['/how-to-use/', '使い方'],
  ['/faq/', 'よくある質問'],
  ['/inquiry/', 'お問い合わせ']
];
function docShell({ path: p, title, desc, h1, body, robots, extra }) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${href === p ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="ja">
<head>
${headCommon({ title, desc, url: p ? ORIGIN + p : '', og: 'og-tool.png', site: 'アドシート', robots })}
${FONT_DOC}
<link rel="stylesheet" href="/assets/css/doc.css?v=${DOC_CSS_V}">
${h1 && p ? ldTag({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'アドシート', item: ORIGIN + '/tool/' }, { '@type': 'ListItem', position: 2, name: h1, item: ORIGIN + p }] }) : ''}
</head>
<body>
<header class="hd"><div class="wrap">
<a class="logo" href="/tool/"><img src="/assets/img/adsheet/logo_full.png" alt="アドシート" width="101" height="30"></a>
<nav aria-label="サイト内リンク">${nav}</nav>
<a class="cta" href="/tool/">アドシートとは</a>
</div></header>
${h1 ? `<div class="ttl"><div class="wrap"><p class="eb"><a href="/tool/">アドシート</a></p><h1>${esc(h1)}</h1></div></div>` : ''}
<main class="${h1 ? 'doc' : 'nf'}">
${body}
</main>
<footer class="ft"><div class="wrap">
<p class="nm">アドシート</p>
<p class="lk"><a href="/tos/">利用規約</a><a href="/privacy/">プライバシーポリシー</a><a href="/tokusho/">特定商取引法に基づく表記</a><a href="/inquiry/">お問い合わせ</a><a href="/">広告のセカンドオピニオン</a></p>
<p class="tm">Google 広告、Google スプレッドシートは Google LLC の商標です。その他の会社名・サービス名は、各社の商標または登録商標です。　© アドシート</p>
</div></footer>
${extra || ''}
</body>
</html>
`;
}

function docify(html) {
  let h = html;
  h = h.replace(/https:\/\/www\.ad-sheet\.com\/%E3%83%9B%E3%83%BC%E3%83%A0/g, '/tool/');
  h = h.replace(/https:\/\/www\.ad-sheet\.com\/(inquiry|how-to-use|faq|tos|privacy|tokusho)(?![\w-])/g, '/$1/');
  // Googleサイトのボタン（リンクの中に段落）
  h = h.replace(/<a href="([^"]+)"><p>([\s\S]*?)<\/p>\s*<\/a>/g, (m, href, text) => `<p class="bt"><a class="btn" href="${href}">${text.trim()}</a></p>`);
  h = h.replace(/<a [^>]*><\/a>/g, '');
  // 外部リンクは新しいタブ
  h = h.replace(/<a (class="[^"]*" )?href="(https?:\/\/[^"]+)"/g, (m, cls, href) => `<a ${cls || ''}href="${href}" target="_blank" rel="noopener"`);
  // 余分な改行タグ
  h = h.replace(/(?:<br \/>)+<\/a>/g, '</a><br />');
  h = h.replace(/(?:<br \/>)+<\/li>/g, '</li>');
  h = h.replace(/(?:<br \/>)+<\/strong>/g, '</strong><br />');
  h = h.replace(/<br \/><\/p>/g, '</p>');
  h = h.replace(/^(?:<br \/>)+/gm, '');
  h = h.replace(/(?:<br \/>)+$/gm, '');
  h = h.replace(/<p><strong><br \/>/g, '<p><strong>');
  // よくある質問の見出し
  h = h.replace(/<h4>💬\s*/g, '<h4 class="q">');
  // 画像
  h = h.replace(/<img /g, '<img decoding="async" ');
  h = h.replace(/\n{3,}/g, '\n\n').trim();
  return h;
}

function tokushoDl(html) {
  const chunks = html.split(/<br \/>/).map((c) => c.trim()).filter(Boolean);
  const rows = chunks.map((c) => {
    const m = c.match(/^<p><strong>([\s\S]*?)<\/strong><\/p>\s*([\s\S]*)$/);
    if (!m) throw new Error('特商法の形が想定と違います: ' + c.slice(0, 60));
    return `<div><dt>${m[1]}</dt><dd>${m[2].trim()}</dd></div>`;
  });
  return `<dl class="tk">\n${rows.join('\n')}\n</dl>`;
}

const DOCS = {
  tos: { title: '利用規約｜アドシート', h1: '利用規約', desc: 'アドシート（Googleスプレッドシート用アドオン）の利用規約です。' },
  privacy: { title: 'プライバシーポリシー｜アドシート', h1: 'プライバシーポリシー', desc: 'アドシートのプライバシーポリシーです。収集する情報、利用目的、第三者への提供、データの削除について説明しています。' },
  tokusho: { title: '特定商取引法に基づく表記｜アドシート', h1: '特定商取引法に基づく表記', desc: 'アドシートの特定商取引法に基づく表記です。' },
  faq: { title: 'よくあるご質問｜アドシート', h1: 'よくあるご質問', desc: 'アドシートの料金、プラン変更、対応している広告媒体、自動更新、導入方法、解約についてのよくあるご質問です。' },
  'how-to-use': { title: 'アドシートの使い方｜アドシート', h1: 'アドシートの使い方', desc: 'アドシートのインストール方法、起動のしかた、レポートの書き出し方、保存と自動更新の設定方法を画像つきで説明します。' }
};

function docBody(key) {
  let raw = fs.readFileSync(path.join(B, '..', 'site_src', 'pages', key + '.html'), 'utf8');
  if (key === 'tokusho') {
    raw = must(raw, '<p>https://www.ad-sheet.com/</p>', '<p><a href="https://www.ad-sheet.com/tool/">https://www.ad-sheet.com/tool/</a></p>');
    raw = tokushoDl(raw);
    return raw.replace('<a href="https://www.ad-sheet.com/tool/">', '<a href="/tool/">');
  }
  if (key === 'faq') {
    // 対応媒体の回答だけ最新にする（ベータ版の記述が残っていたため）
    raw = must(raw,
      '<p><strong>ベータ版ではGoogle広告のみ連携可能</strong>です。リリース後Yahoo広告、Meta広告、Microsoft広告等対応予定です。</p>',
      '<p><strong>Google広告・LINEヤフー広告（旧Yahoo!広告）・Meta広告・Microsoft広告・TikTok広告</strong>に対応しています。</p>');
    raw = must(raw, '詳細は<a href="https://www.ad-sheet.com/%E3%83%9B%E3%83%BC%E3%83%A0">ホームページ</a>を参照ください。', '詳細は<a href="/tool/#price">料金プラン</a>を参照ください。');
    raw = must(raw, 'ホームページのプラン一覧の『利用開始する』', '<a href="/tool/#price">料金プラン</a>の『利用開始する』');
  }
  if (key === 'privacy') {
    raw = must(raw, '<li>お問い合わせ</li>', '<li><a href="/inquiry/">お問い合わせ</a></li>');
  }
  if (key === 'tos') {
    raw = must(raw, 'お問い合わせフォームよりご連絡ください。', '<a href="/inquiry/">お問い合わせフォーム</a>よりご連絡ください。');
  }
  return addToc(docify(raw));
}

// 見出し（h3）が3つ以上あるページに「このページの内容」を入れる
function addToc(html) {
  const heads = [];
  let n = 0;
  const out = html.replace(/<h3>([\s\S]*?)<\/h3>/g, (m, inner) => {
    n += 1;
    const id = 'sec' + n;
    const label = inner.replace(/<[^>]+>/g, '').replace(/[\s\u3000]+/g, ' ').replace(/ ・ /g, '・').replace(/ (?=[\u3040-\u30ff\u4e00-\u9fff])/g, '').trim();
    heads.push({ id, label });
    return `<h3 id="${id}">${inner}</h3>`;
  });
  if (heads.length < 3) return html;
  const items = heads.map((h) => `<li><a href="#${h.id}">${h.label}</a></li>`).join('');
  const many = heads.length > 6;
  const toc = many
    ? `<details class="toc many"><summary>このページの内容<span>${heads.length}項目</span></summary><ol>${items}</ol></details>`
    : `<nav class="toc" aria-label="このページの内容"><p class="tch">このページの内容</p><ol>${items}</ol></nav>`;
  const i3 = out.indexOf('<h3 id="sec1"');
  const iq = out.indexOf('<h4 class="q"');
  const at = iq >= 0 && iq < i3 ? iq : i3;
  return out.slice(0, at) + toc + '\n' + out.slice(at);
}

function samplesIndex() {
  const ICON = {
    phone: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    tap: '<path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5a1.5 1.5 0 0 1 3 0V12"/><path d="M15 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5.2-3l-1.6-2.8a1.5 1.5 0 0 1 2.6-1.5L9 15"/>',
    form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/><path d="m14 16 1.5 1.5L19 14"/>',
    rule: '<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    motion: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    blank: '<rect x="4" y="4" width="16" height="16" rx="2" stroke-dasharray="3 3"/><path d="M9 12h6"/>'
  };
  const ic = (k) => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
  const cards = SAMPLES.map((sm, i) => `<article class="card rv" id="s-${sm.slug}" style="--c:${sm.c}">
<a class="shot" href="/samples/${sm.slug}/" aria-label="${esc(sm.label)}のサンプルを開く">
<span class="pc"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="/assets/img/samples/${sm.slug}_pc.webp" alt="" width="1200" height="750"${i ? ' loading="lazy"' : ''} decoding="async"></span>
<span class="sp"><img src="/assets/img/samples/${sm.slug}_sp.webp" alt="" width="540" height="1169" loading="lazy" decoding="async"></span>
</a>
<div class="info">
<p class="no"><b>${String(i + 1).padStart(2, '0')}</b><span>${esc(sm.label)}</span></p>
<h2>${esc(sm.name)}</h2>
<p class="cv">ゴール：<b>${esc(sm.cv)}</b></p>
<ul class="pts">${sm.pts.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
<p class="rule"><span>表示のルール</span>${esc(sm.rule)}</p>
<a class="open" href="/samples/${sm.slug}/" data-track="sample_open" data-label="${sm.slug}">サンプルを開く<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M5 10h9M10 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
</div>
</article>`).join('\n');
  const common = [
    ['phone', 'スマホから作る', '幅390pxの画面で組んでから、PCに広げています。指で押しやすいボタンの大きさ、文字の改行まで確認しています。'],
    ['tap', '触って分かる3D', 'Three.jsで作ったリアルタイムの3Dを、ジャンルごとに入れています。シミュレーターや診断と連動して動きます。'],
    ['form', '入力でつまずかない', 'エラーはその場で日本語で表示。全角の数字や、ハイフンのある電話番号もそのまま受け付けます。'],
    ['rule', '表示ルールの一次チェック', '景品表示法・医療広告ガイドライン・特定商取引法など、ジャンルごとのルールを確認しながら作っています。'],
    ['motion', '動きは控えめにもできる', '端末で「視差効果を減らす」をオンにしている人には、アニメーションを止めて表示します。'],
    ['blank', '数字や口コミは作らない', '実績・お客様の声は「素材待ち」の枠にしています。人物や商品の写真は、AIで作った架空のものです。']
  ].map(([k, h, t]) => `<li class="rv">${ic(k)}<h3>${h}</h3><p>${t}</p></li>`).join('');
  const css = `*{box-sizing:border-box}
body{margin:0;background:#fff;color:#0f1d1b;font-family:'Noto Sans JP',system-ui,sans-serif;font-weight:500;font-size:16px;line-height:1.85;letter-spacing:.03em;-webkit-text-size-adjust:100%;line-break:strict}
h1,h2,h3{word-break:keep-all;overflow-wrap:anywhere}
p,li{overflow-wrap:anywhere}
@supports (word-break:auto-phrase){p,li{word-break:auto-phrase}}
a{color:inherit}
.w{max-width:1120px;margin:0 auto;padding:0 20px}
.hd{position:sticky;top:0;z-index:20;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid #dfe6e4}
.hd .w{display:flex;align-items:center;gap:12px;min-height:62px}
.brand{display:flex;align-items:center;gap:10px;text-decoration:none;line-height:1.3}
.brand img{width:34px;height:34px}
.brand b{display:block;font-size:15px;font-weight:900}
.brand small{display:block;font-size:11px;font-weight:700;color:#4b5b58}
.hd .q{margin-left:auto;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;background:#0f1d1b;color:#fff;text-decoration:none;font-size:14px;font-weight:700;white-space:nowrap}
@media (max-width:520px){.brand small{display:none}.brand b{font-size:13px}}
@media (min-width:521px){.brand br{display:none}}
.hero{position:relative;overflow:hidden;padding:clamp(48px,8vw,104px) 0 clamp(40px,6vw,72px);background-image:linear-gradient(#eef3f1 1px,transparent 1px),linear-gradient(90deg,#eef3f1 1px,transparent 1px);background-size:96px 32px;background-position:center top}
.hero .w{position:relative}
.fan{position:absolute;right:20px;top:50%;width:440px;height:420px;transform:translateY(-50%);pointer-events:none}
.fan span{position:absolute;top:40px;width:128px;overflow:hidden;border:4px solid #0f1d1b;border-radius:20px;background:#0f1d1b;box-shadow:0 18px 32px -14px rgba(15,29,27,.45);animation:fan .9s cubic-bezier(.2,.9,.3,1.2) both}
.fan img{display:block;width:100%;height:auto;border-radius:15px}
@keyframes fan{from{opacity:0;transform:translateY(40px) rotate(0)}}
@media (max-width:1060px){.fan{display:none}}
.hero::after{content:"";position:absolute;inset:auto 0 0;height:80px;background:linear-gradient(transparent,#fff)}
.eb{display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 14px;border:1.5px solid #cfd9d6;border-radius:999px;background:#fff;font-size:13px;font-weight:700}
.eb i{display:flex;gap:3px}.eb i span{width:8px;height:8px;border-radius:50%}
.hero h1{margin:18px 0 0;font-size:clamp(32px,5.6vw,60px);line-height:1.3;font-weight:900;letter-spacing:-.01em}
.hero h1 em{font-style:normal;color:#138275}
.hero .lead{max-width:640px;margin:18px 0 0;color:#4b5b58}
.jump{position:relative;z-index:1;margin:26px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px}
.jump a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1.5px solid #dfe6e4;border-radius:999px;background:#fff;text-decoration:none;font-size:14px;font-weight:700;transition:border-color .2s,transform .2s}
.jump a::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--c)}
.jump a:hover{border-color:var(--c);transform:translateY(-2px)}
.list{display:grid;gap:clamp(64px,9vw,120px);padding-top:clamp(24px,4vw,48px);padding-bottom:clamp(72px,10vw,128px)}
.card{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(28px,5vw,64px);align-items:center;scroll-margin-top:84px}
.card:nth-child(even) .shot{order:2}
@media (max-width:860px){.card{grid-template-columns:minmax(0,1fr)}.card:nth-child(even) .shot{order:0}}
.shot{position:relative;display:block;padding:0 9% 7% 0;text-decoration:none}
.shot::before{content:"";position:absolute;left:6%;right:2%;top:12%;bottom:0;border-radius:28px;background:color-mix(in srgb,var(--c) 14%,#fff);z-index:-1;transition:transform .35s}
.pc{display:block;overflow:hidden;border:1px solid #dfe6e4;border-radius:14px;background:#fff;box-shadow:0 24px 48px -24px rgba(15,29,27,.35);transition:transform .35s}
.pc .bar{display:flex;gap:6px;padding:9px 12px;background:#f4f8f7;border-bottom:1px solid #dfe6e4}
.pc .bar i{width:9px;height:9px;border-radius:50%;background:#cfd9d6}
.pc img{display:block;width:100%;height:auto}
.sp{position:absolute;right:0;bottom:0;width:27%;overflow:hidden;border:5px solid #0f1d1b;border-radius:22px;background:#0f1d1b;box-shadow:0 20px 40px -16px rgba(15,29,27,.5);transition:transform .35s}
.sp img{display:block;width:100%;height:auto;border-radius:16px}
.shot:hover .pc{transform:translateY(-4px)}
.shot:hover .sp{transform:translateY(-10px) rotate(-2deg)}
.shot:hover::before{transform:scale(1.02)}
.no{display:flex;align-items:center;gap:12px;margin:0;font-size:14px;font-weight:700}
.no b{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:30px;padding:0 8px;border-radius:8px;background:var(--c);color:#fff;font-family:Lato,'Noto Sans JP',sans-serif;font-weight:900;font-size:15px;letter-spacing:.04em}
.info h2{margin:12px 0 0;font-size:clamp(24px,3vw,32px);line-height:1.4;font-weight:900}
.cv{margin:6px 0 0;font-size:14px;color:#4b5b58}
.cv b{color:#0f1d1b}
.pts{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.pts li{position:relative;padding-left:26px;font-size:15px;line-height:1.7}
.pts li::before{content:"";position:absolute;left:2px;top:.45em;width:14px;height:14px;border-radius:4px;background:color-mix(in srgb,var(--c) 18%,#fff);box-shadow:inset 0 0 0 2px var(--c)}
.rule{margin:18px 0 0;padding:12px 14px;border-radius:12px;background:#f4f8f7;font-size:13px;line-height:1.75;color:#4b5b58}
.rule span{display:block;margin-bottom:2px;font-size:12px;font-weight:900;color:#138275}
.open{display:inline-flex;align-items:center;gap:10px;margin-top:20px;min-height:56px;padding:0 26px;border-radius:14px;background:#0f1d1b;color:#fff;text-decoration:none;font-weight:700;transition:background .2s,transform .2s}
.open:hover{background:var(--c);transform:translateY(-2px)}
.open svg{transition:transform .2s}.open:hover svg{transform:translateX(4px)}
.cm{padding:clamp(64px,9vw,112px) 0;background:#f4f8f7}
.cm h2,.ct h2{margin:0;font-size:clamp(26px,3.6vw,38px);line-height:1.4;font-weight:900}
.cm .lead,.ct p{margin:12px 0 0;color:#4b5b58}
.cg{margin:clamp(28px,4vw,44px) 0 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
@media (max-width:900px){.cg{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){.cg{grid-template-columns:minmax(0,1fr)}}
.cg li{padding:22px;border:1px solid #dfe6e4;border-radius:18px;background:#fff}
.cg svg{color:#138275}
.cg h3{margin:10px 0 0;font-size:17px;line-height:1.5}
.cg p{margin:6px 0 0;font-size:14px;line-height:1.8;color:#4b5b58}
.ct{padding:clamp(64px,9vw,112px) 0;text-align:center}
.ct .bt{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:24px}
.ct .bt a{display:inline-flex;align-items:center;min-height:56px;padding:0 26px;border-radius:14px;border:1.5px solid #0f1d1b;text-decoration:none;font-weight:700}
.ct .bt a.m{background:#138275;border-color:#138275;color:#fff}
.ft{padding:28px 0 36px;border-top:1px solid #dfe6e4;font-size:12px;line-height:1.8;color:#4b5b58}
.ft .lk{display:flex;flex-wrap:wrap;gap:6px 18px;margin:10px 0 0}
.ft .lk a{white-space:nowrap}
a:focus-visible{outline:3px solid #2f6fd0;outline-offset:3px}
@supports (animation-timeline: view()){.rv{animation:rv linear both;animation-timeline:view();animation-range:entry 0% entry 28%}}
@keyframes rv{from{opacity:0;transform:translateY(28px)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none !important;transition:none !important}}`;
  const dots = SAMPLES.map((sm) => `<span style="background:${sm.c}"></span>`).join('');
  const LD = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'LP制作サンプル', url: ORIGIN + '/samples/', isPartOf: { '@type': 'WebSite', name: 'しんのWeb広告セカンドオピニオン', url: ORIGIN + '/' } };
  return `<!doctype html>
<html lang="ja">
<head>
${headCommon({ title: 'LP制作サンプル（ジャンル別に5つ）｜しんのWeb広告セカンドオピニオン', desc: '新車ディーラー・美容クリニック・EC・引っ越し・採用の5ジャンルで作った、LPの制作サンプルです。シミュレーターや予約フォームを実際に操作できます。', url: ORIGIN + '/samples/', og: 'og-samples.png', site: 'しんのWeb広告セカンドオピニオン' })}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lato:wght@900&family=Noto+Sans+JP:wght@500;700;900&display=swap">
<style>${css}</style>
${ldTag(LD)}
</head>
<body>
<header class="hd"><div class="w">
<a class="brand" href="/"><img src="/assets/img/adsheet/logo_mark.png" alt="" width="34" height="34"><span><b>しんのWeb広告<br>セカンドオピニオン</b><small>Web広告アドバイザー｜アドシート</small></span></a>
<a class="q" href="/inquiry/" data-track="cta_click" data-label="samples_header">お問い合わせ</a>
</div></header>
<main>
<section class="hero"><div class="w">
<p class="eb"><i>${dots}</i>LP制作サンプル</p>
<h1>ジャンル別に、<br><em>5つのLP</em>を作りました。</h1>
<p class="lead">架空の会社・架空の商品で作った制作サンプルです。3Dやシミュレーター、予約フォームは実際に操作できます。入力した内容は、どこにも送信されません。</p>
<div class="fan" aria-hidden="true">${SAMPLES.map((sm, i) => `<span style="left:${i * 78}px;top:${[56, 26, 8, 26, 56][i]}px;transform:rotate(${(i - 2) * 5}deg);z-index:${i === 2 ? 3 : (i % 4 ? 2 : 1)};animation-delay:${i * 0.08}s"><img src="/assets/img/samples/${sm.slug}_sp.webp" alt="" width="540" height="1169"></span>`).join('')}</div>
<ul class="jump">${SAMPLES.map((sm) => `<li><a href="#s-${sm.slug}" style="--c:${sm.c}">${esc(sm.label)}</a></li>`).join('')}</ul>
</div></section>
<div class="w list">
${cards}
</div>
<section class="cm"><div class="w">
<h2>どのサンプルにも、入れていること</h2>
<p class="lead">見た目だけでなく、広告から来た人が迷わず申し込めるかを基準に作っています。</p>
<ul class="cg">${common}</ul>
</div></section>
<section class="ct"><div class="w">
<h2>広告やLPのご相談は、こちらから</h2>
<p>お問い合わせフォームから受け付けています。</p>
<div class="bt"><a class="m" href="/inquiry/" data-track="cta_click" data-label="samples_last">お問い合わせ</a><a href="/">広告のセカンドオピニオンについて</a></div>
</div></section>
</main>
<footer class="ft"><div class="w">
<p>このページのサンプルに出てくる会社・店舗・商品・人物・金額は、すべて架空のものです。実在の企業・商品とは関係ありません。</p>
<p class="lk"><a href="/">トップページ</a><a href="/tool/">アドシート</a><a href="/privacy/">プライバシーポリシー</a><a href="/inquiry/">お問い合わせ</a></p>
</div></footer>
<script>document.addEventListener('click',function(e){var el=e.target.closest('[data-track]');if(!el)return;(window.dataLayer=window.dataLayer||[]).push({event:el.dataset.track,label:el.dataset.label||''});});</script>
</body>
</html>
`;
}

function inquiryPage() {
  const prefillCar = new URLSearchParams({
    embedded: 'true',
    usp: 'pp_url',
    'entry.1674989680': '__other_option__',
    'entry.1674989680.other_option_response': '無料診断（セカンドオピニオン）の予約',
    'entry.1665734970': '【無料診断の予約（新車ディーラー）】\n見てほしい広告媒体：\n月の広告費（だいたい）：\n店舗の数：\n気になっていること：\nご都合のよい日時（候補を2〜3つ）：'
  }).toString();
  const prefill = new URLSearchParams({
    embedded: 'true',
    usp: 'pp_url',
    'entry.1674989680': '__other_option__',
    'entry.1674989680.other_option_response': '無料診断（セカンドオピニオン）の予約',
    'entry.1665734970': '【無料診断の予約】\n見てほしい広告媒体：\n月の広告費（だいたい）：\n気になっていること：\nご都合のよい日時（候補を2〜3つ）：'
  }).toString();
  const body = `<div class="callout" id="shindan" hidden>
<h2>ご予約の流れ</h2>
<p>下のフォームから、広告の無料診断（セカンドオピニオン）の予約を受け付けています。</p>
<ol>
<li>メールアドレスを入れる</li>
<li>「お問い合わせ項目」は、そのままでOK（予約用の内容が入っています）</li>
<li>「お問い合わせ内容」に、見てほしい媒体や月の広告費、ご都合のよい日時を書いて送信</li>
</ol>
<p class="small">日程は、折り返しメールでご連絡します。</p>
<a class="back" href="/">セカンドオピニオンのページに戻る</a>
</div>
<div id="tool-info">
<p>お問い合わせはフォームにてよろしくお願いいたします。<br />お問い合わせ前に、まずは<a href="/faq/">よくある質問</a>をご確認いただけますと幸いです。</p>
<p class="bt"><a class="btn ghost" href="/faq/">よくある質問はこちら</a></p>
<p>請求関連(請求書、明細書のダウンロード・キャンセル・プランの変更等)はまず、お客様の<a href="${BILLING}" target="_blank" rel="noopener">請求書ページ</a>から登録中のメールアドレスをご記入し、ご確認ください</p>
<p class="bt"><a class="btn ghost" href="${BILLING}" target="_blank" rel="noopener">請求書ページはこちら</a></p>
</div>
<div class="form"><iframe id="gform" src="${FORM}?embedded=true" title="お問い合わせフォーム" loading="lazy">読み込んでいます…</iframe></div>
<p class="small">フォームが表示されない場合は、<a id="gform-open" href="${FORM}" target="_blank" rel="noopener">こちらから開いてください</a>。</p>`;
  const extra = `<script>
(function () {
  var q = new URLSearchParams(location.search);
  if (q.get('type') !== 'shindan') return;
  var c = document.getElementById('shindan');
  c.hidden = false;
  document.getElementById('tool-info').hidden = true;
  var h = document.querySelector('.ttl h1');
  if (h) h.textContent = '無料診断のご予約';
  var eb = document.querySelector('.ttl .eb a');
  if (eb) { eb.textContent = 'しんのWeb広告セカンドオピニオン'; eb.setAttribute('href', '/'); }
  var car = q.get('from') === 'car';
  var f = document.getElementById('gform');
  var pre = car ? ${JSON.stringify(prefillCar)} : ${JSON.stringify(prefill)};
  f.src = ${JSON.stringify(FORM + '?')} + pre;
  document.getElementById('gform-open').href = ${JSON.stringify(FORM + '?')} + pre.replace('embedded=true&', '');
  if (car) { var back = c.querySelector('.back'); if (back) { back.setAttribute('href', '/lp/car/'); back.textContent = '新車ディーラー版のページに戻る'; } }
  document.title = '無料診断のご予約｜しんのWeb広告セカンドオピニオン';
})();
</script>`;
  return docShell({ path: '/inquiry/', title: 'お問い合わせ｜アドシート', desc: 'アドシートと、Web広告のセカンドオピニオン（無料診断）へのお問い合わせはこちらのフォームからどうぞ。', h1: 'お問い合わせ', body, extra });
}

// ---- 配信用のローカルサーバー（SSRと撮影に使う） -------------------------------
function serve() {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain' };
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(DIST, p);
    if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end('404'); return; }
    res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r(srv)));
}

const LOCAL_FONTS = `@font-face{font-family:'Noto Sans JP';font-weight:400;src:local('Noto Sans CJK JP')}
@font-face{font-family:'Noto Sans JP';font-weight:500;src:local('Noto Sans CJK JP Medium')}
@font-face{font-family:'Noto Sans JP';font-weight:700;src:local('Noto Sans CJK JP Bold')}
@font-face{font-family:'Noto Sans JP';font-weight:900;src:local('Noto Sans CJK JP Black')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:400;src:local('Noto Sans CJK JP')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:500;src:local('Noto Sans CJK JP Medium')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:700;src:local('Noto Sans CJK JP Bold')}
@font-face{font-family:'Zen Kaku Gothic New';font-weight:900;src:local('Noto Sans CJK JP Black')}`;

async function newPage(browser, base, opts) {
  const page = await browser.newPage(opts);
  await page.route('**/*', (route) => (route.request().url().startsWith(base) ? route.continue() : route.abort()));
  return page;
}

// ---- 本体 -------------------------------------------------------------------
let DOC_CSS_V = '';
(async () => {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  // 画像
  for (const [rel, file] of Object.entries(IMG_FILES)) {
    const dest = path.join(DIST, assetUrl(rel).slice(1));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(file, dest);
  }
  execFileSync('python3', ['-c', `
from PIL import Image
m = Image.open('${W}/adsheet/logo_mark.png').convert('RGBA')
d = '${DIST}'
m.resize((64, 64), Image.LANCZOS).save(d + '/assets/img/favicon.png', optimize=True)
bg = Image.new('RGBA', (180, 180), (255, 255, 255, 255))
s = m.resize((150, 150), Image.LANCZOS)
bg.alpha_composite(s, (15, 15))
bg.convert('RGB').save(d + '/assets/img/apple-touch-icon.png', optimize=True)
m.save(d + '/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
`]);

  // 実行環境とCSS
  const rt = fs.readFileSync(path.join(SRC, 'dc-lite.js'), 'utf8');
  write('assets/js/dc-lite.js', rt);
  const docCss = fs.readFileSync(path.join(SRC, 'doc.css'), 'utf8');
  DOC_CSS_V = hash(docCss);
  write('assets/css/doc.css', docCss);

  // メイン2ページ：まずは空のルートで書き出す
  const built = [];
  for (const p of MAIN) {
    const src = blobs(p.fix(fs.readFileSync(p.src, 'utf8')));
    const dc = parseDC(src);
    const js = `/*! ${p.key} | ad-sheet.com */\n(function () {\n${dc.code}\nwindow.dcMount({ template: ${JSON.stringify(dc.body)}, props: ${JSON.stringify(dc.props)}, Component: Component });\n})();\n`;
    write(`assets/js/${p.key}.js`, js);
    const v = { rt: hash(rt), page: hash(js) };
    write(p.out, mainShell(p, dc.helmet, '', v));
    built.push({ p, dc, v });
  }

  // 移したページ
  for (const [key, meta] of Object.entries(DOCS)) {
    write(`${key}/index.html`, docShell({ path: `/${key}/`, title: meta.title, desc: meta.desc, h1: meta.h1, body: docBody(key) }));
  }
  write('inquiry/index.html', inquiryPage());
  write('ホーム/index.html', `<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><title>アドシート</title><meta name="robots" content="noindex"><link rel="canonical" href="${ORIGIN}/tool/"><meta http-equiv="refresh" content="0; url=/tool/"></head>
<body><p><a href="/tool/">アドシートのページへ移動します</a></p><script>location.replace('/tool/' + location.hash);</script></body></html>
`);
  write('404.html', docShell({ path: '', title: 'ページが見つかりません｜アドシート', robots: 'noindex', h1: '', body: `<h1>ページが見つかりませんでした</h1>
<p>URLが変わったか、ページが移動した可能性があります。</p>
<div class="bt"><a class="btn" href="/">トップページへ</a><a class="btn ghost" href="/tool/">アドシートのページへ</a></div>` }));
  write('samples/index.html', samplesIndex());
  write('CNAME', 'www.ad-sheet.com\n');
  write('.nojekyll', '');
  write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  const today = new Date().toISOString().slice(0, 10);
  const urls = ['/', '/lp/car/', '/samples/', '/tool/', '/how-to-use/', '/faq/', '/inquiry/', '/tos/', '/privacy/', '/tokusho/'];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${ORIGIN}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);

  // SSR：ブラウザで初回描画した結果をHTMLに焼き込む
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}`;
  const browser = await chromium.launch();
  for (const b of built) {
    const page = await newPage(browser, base, { viewport: { width: 1440, height: 900 } });
    const errs = [];
    page.on('pageerror', (e) => errs.push(String(e)));
    await page.addInitScript(() => { window.__DC_SSR = true; });
    await page.goto(base + '/' + b.p.out.replace('index.html', ''), { waitUntil: 'load' });
    await page.waitForSelector('#dc-root[data-dc="ssr"]', { timeout: 15000 });
    const html = await page.evaluate(() => document.getElementById('dc-root').innerHTML);
    if (errs.length) throw new Error(b.p.key + ' SSRでエラー: ' + errs.join(' / '));
    write(b.p.out, mainShell(b.p, b.dc.helmet, html, b.v));
    console.log('SSR', b.p.key, Math.round(html.length / 1024) + 'KB');
    await page.close();
  }

  // OGP画像（og/*.html を撮影した専用カード）
  execFileSync('node', [path.join(B, 'og', 'render.js')]);
  for (const f of ['og-top.png', 'og-tool.png', 'og-car.png', 'og-samples.png']) fs.copyFileSync(path.join(B, 'og', f), path.join(DIST, 'assets/img', f));

  await browser.close();
  srv.close();

  // リンク切れチェック（サイト内）
  const missing = [];
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  for (const f of walk(DIST).filter((x) => /\.(html|css|js)$/.test(x))) {
    const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/(?:href|src)="(\/[^"#?]*)|url\((\/[^)#?]*)\)|'(\/assets\/[^'#?]*)'/g)) {
      const u = decodeURIComponent(m[1] || m[2] || m[3]);
      let t = path.join(DIST, u);
      if (u.endsWith('/')) t = path.join(t, 'index.html');
      if (!fs.existsSync(t)) missing.push(path.relative(DIST, f) + ' → ' + u);
    }
  }
  if (missing.length) { console.log('リンク切れ:\n' + [...new Set(missing)].join('\n')); process.exitCode = 1; }
  else console.log('サイト内リンク: すべてOK');
})().catch((e) => { console.error(e); process.exit(1); });
