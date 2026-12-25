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
// LINE公式アカウントの友だち追加URL（https://lin.ee/… の形）。空のあいだは、公開サイトにLINEの部分を出さない
//   入れると、追従フッター・トップの2つ目のボタン・LINEのブロック（QRつき）・よくある質問が出る
const LINE_URL = process.env.LINE_URL || '';
// 無料診断の予約：Googleカレンダーの予約ページのURL（https://calendar.google.com/calendar/appointments/schedules/… の形）
//   入れると、/shindan/ ができて、「無料診断を予約」のボタンがすべてそこへ直接進む。空のあいだは、これまでどおりお問い合わせフォームへ
//   BOOKING_URL=mock で、日時の部分だけ見本にして書き出せる（確認用。公開しない）
const BOOKING_URL = process.env.BOOKING_URL || '';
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
// トップの1分の動画（元は video_lp/）。キャンバスに上げた番号 → 公開パス
const TOPMOV = JSON.parse(fs.readFileSync(path.join(B, 'top', 'blobs.json'), 'utf8'));
for (const [id, f] of Object.entries(TOPMOV)) { BLOB[id] = 'top/' + f; IMG_FILES['top/' + f] = path.join(B, 'top', f); }
// 制作サンプル（/samples/〜）の画像
const SAMPLES = [
  { slug: 'dealer', title: '新型HINATA 試乗のご予約｜ひなたモータース みなと店（制作サンプル）', desc: '新車ディーラーの試乗予約LPの制作サンプルです。架空の販売店・架空の車で作っています。', label: '新車ディーラー', cv: '試乗の予約', name: '1日を、車と走るLP', c: '#ff6a2b', fg: '#14233a', bg: '#ffc93c',
    read: 'スクロールすると、朝の送り迎えから夜の帰り道まで、車が3Dの街を走ります。スライドドア、荷室、小回りを、使う場面の中で見せる作りです。', play: ['色を変えると、背景まで変わる', '頭金と回数で、月々が変わる', '試乗コースを、地図で選ぶ'],
    rule: '月々の金額と同じ欄に、回数・頭金・割賦手数料（実質年率）・支払総額を表示' },
  { slug: 'clinic', title: 'AGA・薄毛の無料カウンセリング｜ルミエ ヘアクリニック（制作サンプル）', desc: 'クリニックのカウンセリング予約LPの制作サンプルです。架空のクリニックで、医療広告ガイドラインに沿って作っています。', label: '美容クリニック・AGA', cv: 'カウンセリングの予約', name: '髪のことを、静かに話すLP', c: '#1f4d3d', fg: '#f6f1e6', bg: '#1d3b30',
    read: '髪を1本ずつ植えた頭の3Dで、気になる場所と様子を選べます。皮膚の断面では、毛が伸びて抜けて生え変わる流れを、時間を進めて見られます。', play: ['つまみを動かすと、髪がうすくなっていく', '毛の一生を、早送りで見る', '薬と期間を選ぶと、総額が出る'],
    rule: '体験談・ビフォーアフター・最上級の表現は使わず、治療ごとに期間・費用・主なリスクを並べて表示' },
  { slug: 'ec', title: 'ランニング用インソール FOOTFRAME｜AOBA RUN 公式（制作サンプル）', desc: 'EC・スポーツ用品の通販LPの制作サンプルです。架空のブランド・架空の商品で作っています。', label: 'EC・スポーツ用品', cv: '購入', name: '中身を、分解して見せるLP', c: '#7fa800', fg: '#0f1215', bg: '#b7f000',
    read: 'インソールが4つの層に分かれ、裏返り、靴の中に入り、足の体重を受けるところまでを、1本の流れで見せます。', play: ['足の長さで、サイズと切る量が出る', '表・裏・分解の写真を切り替える', '注文の前に、最終確認の画面が出る'],
    rule: '最終確認画面に、数量・合計・支払い・お届け・返品・定期購入の有無を一度に表示' },
  { slug: 'moving', title: '部屋の家具を押すと、引っ越し料金の目安がわかる｜ことり引越センター（制作サンプル）', desc: '引っ越しの見積もり依頼LPの制作サンプルです。架空の引越会社で作っています。', label: '引っ越し', cv: '見積もりの依頼', name: '部屋で遊ぶと、見積もりになるLP', c: '#1c86c9', fg: '#12304a', bg: '#a9def8',
    read: '3Dの部屋で家具を押すと、ことりが荷台まで運びます。荷物の量でトラックが大きくなり、料金の目安も変わります。', play: ['押した家具が、そのまま見積もりに入る', '準備の道のりを、トラックが走る', '月を選ぶと、混み具合と料金が変わる'],
    rule: '料金は幅で表示し、時期・距離・階段作業など、金額が変わる条件を同じ場所に表示' },
  { slug: 'recruit', title: '30秒だけ、倉庫で働いてみる｜ひだまりスタッフ 求人（制作サンプル）', desc: '採用・人材派遣の応募LPの制作サンプルです。架空の会社・架空の求人で作っています。', label: '採用・人材派遣', cv: '応募', name: '応募の前に、働いてみるLP', c: '#c99700', fg: '#14161c', bg: '#ffe014',
    read: '伝票の商品を棚から箱に入れる、30秒のピッキング体験から始まります。1日の流れは、写真のまんがで見せます。', play: ['棚の商品を押すと、箱に飛んでいく', '曜日と時間で、給与明細が変わる', '聞きにくい質問に、会話で答える'],
    rule: '支給額は「税金・社会保険料を引く前の目安」と書き、時給・時間・深夜の割増を明細で表示' }
];
for (const sm of SAMPLES) { for (const k of ['sp', 'pc']) IMG_FILES[`samples/${sm.slug}_${k}.webp`] = path.join(B, 'samples_thumbs', `${sm.slug}_${k}.webp`); for (const k of ['', '_sp']) { IMG_FILES[`samples/${sm.slug}${k}.mp4`] = path.join(B, 'samples_film', `${sm.slug}${k}.mp4`); IMG_FILES[`samples/${sm.slug}_film${k}.webp`] = path.join(B, 'samples_film', `${sm.slug}${k}.webp`); } }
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

function headCommon({ title, desc, url, og, site, robots, theme }) {
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    // iPhone：数字を電話番号のリンクに変えない／横向きで文字を勝手に大きくしない／押したときの見た目（:active）を効かせる
    '<meta name="format-detection" content="telephone=no,date=no,address=no,email=no">',
    '<style>html{-webkit-text-size-adjust:100%;text-size-adjust:100%}</style>',
    "<script>document.addEventListener('touchstart',function(){},{passive:true})</script>",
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
    `<meta name="theme-color" content="${theme || '#ffffff'}">`
  ].filter(Boolean).join('\n');
}

// ---- LINE（友だち追加のURLが決まるまで隠す） -----------------------------------
// data-on="line"（LINEがあるとき）／ data-on="noline"（ないとき）の要素を、まるごと外す
function cutOn(s, which) {
  for (let i; (i = s.indexOf(`data-on="${which}"`)) >= 0;) {
    const a = s.lastIndexOf('<', i), tag = s.slice(a + 1).match(/^[a-z0-9]+/)[0], re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g');
    re.lastIndex = a;
    let depth = 0, m;
    while ((m = re.exec(s))) { depth += m[1] ? -1 : 1; if (depth === 0) break; }
    if (!m) throw new Error('閉じが見つかりません: ' + s.slice(a, a + 80));
    let end = re.lastIndex;
    if (s[end] === '\n') end++;
    s = s.slice(0, a) + s.slice(end);
  }
  return s;
}
function qrSvg() {
  const svg = execFileSync('python3', ['-c', 'import segno,sys; segno.make(sys.argv[1], error="m").save(sys.stdout.buffer, kind="svg", border=2, xmldecl=False, svgns=True, dark="#0f1d1b")', LINE_URL]).toString().trim();
  const w = svg.match(/width="(\d+)"/)[1];
  return `<span class="lnqb" style="border: 0" role="img" aria-label="LINEの友だち追加のQRコード">${svg.replace(/ (width|height)="(\d+)"/g, '').replace('<svg ', `<svg viewBox="0 0 ${w} ${w}" `)}</span>`;
}
// トップ（/）・「自分で見る」（/check/）・新車ディーラー版（/lp/car/）に共通の直し：LINEの有無、ボタンの行き先、下の帯のリンク
function common(s, page) {
  const self = page !== 'top', from = page === 'car' ? 'from=car' : '';
  if (LINE_URL) {
    s = cutOn(s, 'noline');
    s = s.replace(/href="#s-line"/g, `href="${LINE_URL}" target="_blank" rel="noopener"`);
    if (page !== 'car') s = must(s, '<span class="lnqb">QR</span>', qrSvg());
  } else {
    s = cutOn(s, 'line');
    s = must(s, '[data-on=noline]{display:none!important}', '');
    s = s.split('\n').filter((l) => !/^(\.(lnc|lnbtn|lnqr|lnqb|fv2|fbt\.ln)\b|\/\* LINE)/.test(l)).join('\n');
    const left = s.match(page === 'car' ? /.{0,40}(s-line|LINEで|lin\.ee).{0,20}/ : /.{0,40}(s-line|LINE|lin\.ee).{0,20}/); // クルマのページは「LINEの数え方」のように、媒体の名前としてのLINEが出てくる
    if (left) throw new Error('LINEの部分が残っています: ' + left[0]);
  }
  const book = BOOKING_URL ? '/shindan/' + (from && '?' + from) : '/inquiry/?type=shindan' + (from && '&amp;' + from), ask = '/inquiry/?type=soudan' + (from && '&amp;' + from);
  s = s.replace(/href="[^"]*" data-go="book"/g, `href="${book}" data-go="book"`).replace(/href="[^"]*" data-go="ask"/g, `href="${ask}" data-go="ask"`);
  s = s.replace(/<p class="lk">.*?<\/p>/, () => '<p class="lk">' + [['/tokusho/', '特定商取引法に基づく表記'], ['/privacy/', 'プライバシーポリシー'], [ask, 'お問い合わせ'], ...(self ? [['/', 'トップページ']] : []), ...(page !== 'check' ? [['/check/', '自分で見る方法']] : []), ...(page !== 'car' ? [['/lp/car/', '新車ディーラーの方へ']] : []), ['/samples/', 'LP制作サンプル'], ['/tool/', '広告レポート自動化ツール「アドシート」']].map(([u, t]) => `<a href="${u}">${t}</a>`).join('') + '</p>');
  if (!s.includes('href="/tokusho/"')) throw new Error('下の帯のリンクが入っていません');
  return s;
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
      if (process.env.CANVAS) return s; // 確認用：キャンバスと同じ中身で書き出す
      s = common(s, 'top');
      s = must(s, 'href="https://www.linkedin.com/"', `href="${LINKEDIN}"`);
      s = must(s, 'href="https://workspace.google.com/marketplace/app/%F0%9F%9F%A9%E3%82%A2%E3%83%89%E3%82%B7%E3%83%BC%E3%83%88%E5%BA%83%E5%91%8A%E8%87%AA%E5%8B%95%E6%9B%B8%E3%81%8D%E5%87%BA%E3%81%97%E3%83%84%E3%83%BC%E3%83%AB/761670620603" target="_blank" rel="noopener"', 'href="/tool/"');
      s = must(s, '<a class="self" href="Check.dc.html">', '<a class="self" href="/check/">');
      s = must(s, '<a href="#s-me">新車ディーラー向けのページ</a>', '<a href="/lp/car/">新車ディーラー向けのページ</a>');
      return s;
    }
  },
  {
    key: 'check',
    out: 'check/index.html',
    src: W + '/lp2/project/Check.dc.html',
    url: ORIGIN + '/check/',
    site: 'しんのWeb広告セカンドオピニオン',
    title: '広告の管理画面を、自分で見てみる｜しんのWeb広告セカンドオピニオン',
    desc: '検索広告・ディスプレイ広告・YouTube広告・Meta広告の管理画面で、広告主が見ておきたい所を、画面つきで説明します。見るだけで、設定は変えません。',
    og: 'og-top.png',
    fix(s) {
      if (process.env.CANVAS) return s;
      s = common(s, 'check');
      return must(s, '<a class="brand" href="Main.dc.html">', '<a class="brand" href="/">');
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
    fix(s) {
      if (process.env.CANVAS) return s;
      s = common(s, 'car');
      s = must(s, 'href="https://www.linkedin.com/"', `href="${LINKEDIN}"`);
      s = must(s, 'href="https://www.ad-sheet.com/samples/dealer/"', 'href="/samples/dealer/"');
      return must(s, '<a class="brand" href="https://www.ad-sheet.com/">', '<a class="brand" href="/">');
    }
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
  check: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'しんのWeb広告セカンドオピニオン', item: ORIGIN + '/' },
    { '@type': 'ListItem', position: 2, name: '自分で見てみる', item: ORIGIN + '/check/' }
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
  MAIN.push({ key: 'sample-' + sm.slug, out: 'samples/' + sm.slug + '/index.html', src: W + '/samples/' + sm.slug + '/project/Main.dc.html', url: ORIGIN + '/samples/' + sm.slug + '/', site: 'しんのWeb広告セカンドオピニオン（制作サンプル）', theme: { dealer: '#0d1a2b', clinic: '#12291f', ec: '#000000', moving: '#12304a', recruit: '#14161c' }[sm.slug], title: sm.title, desc: sm.desc, og: 'og-samples.png', robots: 'noindex', fix(s) { return s; } });
}

// 文節での改行（auto-phrase）に対応していない Safari・Firefox だけ、文節に切る部品を読み込む
let PHRASE_V = '';
const phraseTag = () => `<script>if(!(window.CSS&&CSS.supports('word-break','auto-phrase'))){var s=document.createElement('script');s.src='/assets/js/phrase.js?v=${PHRASE_V}';document.head.appendChild(s)}</script>`;

function mainShell(p, helmet, ssr, v) {
  return `<!doctype html>
<html lang="ja">
<head>
${headCommon(p)}
${ldTag(LD[p.key])}
${helmet}${/^sample-/.test(p.key) ? '' : '\n<style>\n' + PHONE_CSS + '</style>'}${/^(sample-|tool)/.test(p.key) ? '\n' + phraseTag() : ''}
</head>
<body>
<div id="dc-root" data-k="${p.key}">${ssr}</div>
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
${phraseTag()}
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
  const bands = SAMPLES.map((sm, i) => `<section class="bd${i % 2 ? ' rv' : ''}" id="s-${sm.slug}" style="--bg:${sm.bg};--fg:${sm.fg}">
<div class="hdg"><p class="kd">${esc(sm.label)}</p><h2>${esc(sm.name)}</h2><p class="rd">${esc(sm.read)}</p></div>
<div class="fm"><a href="/samples/${sm.slug}/" data-track="sample_open" data-label="${sm.slug}_film" aria-label="${esc(sm.label)}のサンプルを開く"><video muted loop playsinline preload="none" width="1040" height="650" data-po="/assets/img/samples/${sm.slug}_film.webp" data-src="/assets/media/samples/${sm.slug}.mp4" data-posp="/assets/img/samples/${sm.slug}_film_sp.webp" data-srcsp="/assets/media/samples/${sm.slug}_sp.mp4"></video></a><button type="button" class="ps" aria-label="動画を止める"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path class="a" d="M5 3h4v14H5zM11 3h4v14h-4z"/><path class="b" d="M5 3l12 7-12 7z"/></svg></button></div>
<div class="mo"><h3>触ってほしいところ</h3><ul>${sm.play.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="ru"><b>表示の決めごと</b>${esc(sm.rule)}</p><a class="op" href="/samples/${sm.slug}/" data-track="sample_open" data-label="${sm.slug}">このLPを開く</a></div>
</section>`).join('\n');
  const RULES = [
    ['スマホの画面から作る', '幅390pxで組んでから、PCに広げています。押しやすい大きさと、文の切れ目まで見ています。'],
    ['3Dが動かない端末でも使える', '静止画に切り替わります。選ぶ、計算する、申し込むは、そのまま使えます。'],
    ['動きを止められる', '端末で「視差効果を減らす」を入れている人には、アニメーションを止めて見せます。'],
    ['業種ごとの表示ルールを確認する', '景品表示法、医療広告ガイドライン、特定商取引法などを確認しながら作っています。'],
    ['数字と口コミは作らない', '実績の数字やお客様の声は載せていません。人物や商品の写真は、AIで作成した架空のものです。']
  ].map(([h, t]) => `<div><dt>${h}</dt><dd>${t}</dd></div>`).join('');
  const css = `*{box-sizing:border-box}
html{scroll-padding-top:62px}
body{margin:0;background:#fff;color:#0f1d1b;font-family:'Noto Sans JP',system-ui,sans-serif;font-weight:500;font-size:16px;line-height:1.85;letter-spacing:.02em;-webkit-text-size-adjust:100%;line-break:strict;overflow-x:clip}
h1,h2,h3,p,ul,dl,dd{margin:0}ul{padding:0;list-style:none}
h1,h2,h3{word-break:keep-all;overflow-wrap:anywhere;font-weight:900;font-feature-settings:"palt"}
@supports (word-break:auto-phrase){p,li,dd{word-break:auto-phrase}}
.ad-phrase :is(p,li,dd,dt,a,h1,h2,h3){word-break:keep-all;overflow-wrap:anywhere}p,li,dd{text-wrap-style:balance;text-wrap-style:pretty}h1,h2,h3{text-wrap-style:balance}
a{color:inherit}
.w{max-width:1160px;margin:0 auto;padding:0 clamp(18px,4vw,40px)}
.hd{position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid #dfe6e4}
.hd .w{display:flex;align-items:center;gap:12px;min-height:62px;max-width:none}
.brand{display:flex;align-items:center;gap:10px;padding:5px 0;text-decoration:none;line-height:1.3}
.brand img{width:34px;height:34px}.brand b{display:block;font-size:15px;font-weight:900}.brand small{display:block;font-size:11px;font-weight:700;color:#4b5b58}
.hd .q{margin-left:auto;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:8px;background:#0f1d1b;color:#fff;text-decoration:none;font-size:14px;font-weight:700;white-space:nowrap}
@media (max-width:520px){.brand small{display:none}.brand b{font-size:13px}}
@media (min-width:521px){.brand br{display:none}}
.hero{position:relative;padding:clamp(44px,6vw,84px) 0 0;overflow:hidden}
.hero h1{font-size:clamp(42px,8.2vw,124px);line-height:1.12;letter-spacing:-.045em}
.hero .lead{max-width:36em;margin-top:20px;font-size:clamp(15px,1.3vw,18px)}
.row{display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(8px,1.6vw,24px);max-width:1160px;height:clamp(230px,27vw,400px);margin:clamp(30px,4vw,56px) auto 0;padding:0 clamp(18px,4vw,40px)}
.row a{display:block;height:max-content;overflow:hidden;border-radius:clamp(12px,2vw,26px) clamp(12px,2vw,26px) 0 0;transition:transform .35s cubic-bezier(.2,.8,.2,1)}.row a:nth-child(1),.row a:nth-child(5){margin-top:clamp(34px,5vw,72px)}.row a:nth-child(2),.row a:nth-child(4){margin-top:clamp(14px,2.2vw,32px)}@media (hover:hover){.row a:hover{transform:translateY(-14px)}}
.row img{display:block;width:100%;height:auto}
@media (max-width:620px){.row{grid-template-columns:repeat(5,38vw);gap:10px;height:290px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none}.row::-webkit-scrollbar{display:none}.row a{margin-top:0 !important;border-radius:16px 16px 0 0}}
.bd{--m:max(40px,calc((100vw - 1160px)/2));position:relative;display:grid;grid-template-columns:var(--m) minmax(0,320px) minmax(0,1fr);grid-template-rows:auto auto;gap:0 clamp(24px,4vw,60px);column-gap:0;align-items:center;padding:clamp(64px,8vw,120px) 0;background:var(--bg);color:var(--fg)}
.bd.rv{grid-template-columns:minmax(0,1fr) minmax(0,320px) var(--m)}
.hdg{grid-column:1/4;grid-row:1;margin:0 var(--m) clamp(24px,3vw,44px)}
.kd{font-weight:900;font-size:clamp(15px,1.3vw,18px)}
.hdg h2{margin-top:2px;font-size:clamp(32px,5.2vw,80px);line-height:1.2;letter-spacing:-.04em}
.rd{max-width:44em;margin-top:14px;font-size:clamp(15px,1.25vw,17px)}
.fm{position:relative;grid-column:3;grid-row:2;margin-left:clamp(28px,4.4vw,64px);max-width:1200px}.bd.rv .fm{grid-column:1;margin:0 clamp(28px,4.4vw,64px) 0 0}
.fm video{display:block;width:100%;height:auto;aspect-ratio:8/5;object-fit:cover;background:var(--bg);border-radius:18px 0 0 18px;outline:1px solid color-mix(in srgb,var(--fg) 22%,transparent)}.bd.rv .fm video{border-radius:0 18px 18px 0}
.ps{position:absolute;right:26px;bottom:18px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:#0f1d1b;color:#fff;cursor:pointer}.ps svg{fill:currentColor}.ps .b,.ps.off .a{display:none}.ps.off .b{display:block}
.mo{grid-column:2;grid-row:2}
.mo h3{font-size:16px}.mo li{padding:12px 0;border-bottom:1px solid color-mix(in srgb,var(--fg) 32%,transparent);font-weight:700;font-size:clamp(16px,1.35vw,19px);line-height:1.6}
.ru{margin-top:18px;font-size:13px;line-height:1.8}.ru b{display:block;font-weight:900}
.op{display:flex;align-items:center;justify-content:center;min-height:62px;margin-top:22px;border-radius:10px;background:var(--fg);color:var(--bg);text-decoration:none;font-weight:900;font-size:18px;transition:opacity .2s}@media (hover:hover){.op:hover{opacity:.82}}
@media (max-width:900px){.bd,.bd.rv{display:block;padding:60px 18px 64px}.hdg{margin:0 0 24px}.bd .fm,.bd.rv .fm{display:flex;justify-content:center;margin:0 0 30px}.bd .fm video,.bd.rv .fm video{width:min(66vw,290px);aspect-ratio:390/664;border:7px solid #0f1d1b;border-radius:28px;outline:0}.ps{right:0;bottom:6px}.hdg h2{font-size:clamp(33px,9.4vw,52px)}}
.cm{padding:clamp(64px,8vw,120px) 0}
.cm h2,.ct h2{font-size:clamp(25px,7.6vw,30px);line-height:1.32;letter-spacing:-.03em}
.cm dl{margin-top:clamp(22px,3vw,40px);border-top:3px solid #0f1d1b}.cm dl div{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:4px 32px;padding:18px 0;border-bottom:1px solid #c9d3d0}.cm dt{font-weight:900;font-size:clamp(17px,1.5vw,20px);line-height:1.6}
@media (min-width:701px){.cm h2,.ct h2{font-size:clamp(28px,4vw,56px)}}
@media (max-width:700px){.cm dl div{grid-template-columns:minmax(0,1fr)}}
.ct{padding:clamp(56px,7vw,100px) 0;background:#0f1d1b;color:#fff}
.ct p{margin-top:12px}.bt{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}.bt a{display:inline-flex;align-items:center;justify-content:center;min-height:60px;padding:0 30px;border:2px solid #fff;border-radius:10px;text-decoration:none;font-weight:900}.bt a.m{background:#fff;color:#0f1d1b}
.ft{padding:26px 0 40px;font-size:12px;line-height:1.8;color:#4b5b58}.ft .lk{display:flex;flex-wrap:wrap;gap:0 18px;margin-top:6px}.ft .lk a{padding:10px 0;white-space:nowrap}
@media (max-width:620px){.bt{display:grid}.bt a{padding:0 12px;font-size:clamp(14px,4.1vw,16px);white-space:nowrap}}
a,button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}@media (hover:none){a:active,button:active{opacity:.7}}
a:focus-visible,button:focus-visible{outline:3px solid #2f6fd0;outline-offset:3px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none !important;transition:none !important}}`;
  const LD = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'LP制作サンプル', url: ORIGIN + '/samples/', isPartOf: { '@type': 'WebSite', name: 'しんのWeb広告セカンドオピニオン', url: ORIGIN + '/' } };
  return `<!doctype html>
<html lang="ja">
<head>
${headCommon({ title: 'LP制作サンプル（ジャンル別に5つ）｜しんのWeb広告セカンドオピニオン', desc: '新車ディーラー・美容クリニック・EC・引っ越し・採用の5ジャンルで作った、LPの制作サンプルです。3Dやシミュレーター、予約フォームを実際に操作できます。', url: ORIGIN + '/samples/', og: 'og-samples.png', site: 'しんのWeb広告セカンドオピニオン' })}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&display=swap">
<style>${css}</style>
${phraseTag()}
${ldTag(LD)}
</head>
<body>
<header class="hd"><div class="w">
<a class="brand" href="/"><img src="/assets/img/adsheet/logo_mark.png" alt="" width="34" height="34"><span><b>しんのWeb広告<br>セカンドオピニオン</b><small>Web広告アドバイザー｜アドシート</small></span></a>
<a class="q" href="/inquiry/" data-track="cta_click" data-label="samples_header">お問い合わせ</a>
</div></header>
<main>
<section class="hero"><div class="w"><h1>触れるLPを、<br>5つ作りました。</h1><p class="lead">架空の会社と商品で作った、制作サンプルです。3Dも、シミュレーターも、フォームも、そのまま触れます。入力した内容は、どこにも送信されません。</p></div>
<nav class="row" aria-label="サンプルの一覧">${SAMPLES.map((sm, i) => `<a href="#s-${sm.slug}" aria-label="${esc(sm.label)}"><img src="/assets/img/samples/${sm.slug}_sp.webp" alt="" width="540" height="1169"${i < 3 ? '' : ' loading="lazy"'} decoding="async"></a>`).join('')}</nav></section>
${bands}
<section class="cm"><div class="w"><h2>5つとも、<br>同じ決めごとで<wbr>作っています。</h2><dl>${RULES}</dl></div></section>
<section class="ct"><div class="w"><h2>広告やLPのご相談は、こちらから</h2><p>お問い合わせフォームから受け付けています。</p><div class="bt"><a class="m" href="/inquiry/" data-track="cta_click" data-label="samples_last">お問い合わせ</a><a href="/">広告のセカンドオピニオンについて</a></div></div></section>
</main>
<footer class="ft"><div class="w">
<p>このページのサンプルに出てくる会社・店舗・商品・人物・金額は、すべて架空のものです。実在の企業・商品とは関係ありません。</p>
<p class="lk"><a href="/">トップページ</a><a href="/tool/">アドシート</a><a href="/privacy/">プライバシーポリシー</a><a href="/inquiry/">お問い合わせ</a></p>
</div></footer>
<script>(function(){document.addEventListener('click',function(e){var el=e.target.closest('[data-track]');if(!el)return;(window.dataLayer=window.dataLayer||[]).push({event:el.dataset.track,label:el.dataset.label||''});});
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,vs=[].slice.call(document.querySelectorAll('video[data-src]')),sp=window.matchMedia&&matchMedia('(max-width: 900px)').matches;vs.forEach(function(v){v.poster=sp?v.dataset.posp:v.dataset.po;});function set(v,on){v._want=on;var b=v.closest('.fm').querySelector('.ps');if(on){if(!v.src)v.src=sp?v.dataset.srcsp:v.dataset.src;var p=v.play();if(p&&p.catch)p.catch(function(){b.classList.add('off')});}else v.pause();b.classList.toggle('off',!on);b.setAttribute('aria-label',on?'動画を止める':'動画を再生する');}
vs.forEach(function(v){v._stop=rm;var b=v.closest('.fm').querySelector('.ps');if(rm)b.classList.add('off');b.addEventListener('click',function(){v._stop=!v.paused;set(v,v.paused);});});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!v._stop)set(v,true);else if(!e.isIntersecting&&!v.paused)v.pause();});},{threshold:.35});vs.forEach(function(v){io.observe(v);});}})();</script>
</body>
</html>
`;
}

function inquiryPage() {
  const prefillCar = new URLSearchParams({
    embedded: 'true',
    usp: 'pp_url',
    'entry.1674989680': '__other_option__',
    'entry.1674989680.other_option_response': '無料点検（新車ディーラー版セカンドオピニオン）の予約',
    'entry.1665734970': '【無料点検の予約（新車ディーラー）】\n見てほしい広告媒体：\n月の広告費（だいたい）：\n店舗の数：\n気になっていること：\nご都合のよい日時（候補を2〜3つ）：'
  }).toString();
  const prefill = new URLSearchParams({
    embedded: 'true',
    usp: 'pp_url',
    'entry.1674989680': '__other_option__',
    'entry.1674989680.other_option_response': '無料診断（セカンドオピニオン）の予約',
    'entry.1665734970': '【無料診断の予約】\n見てほしい広告媒体：\n月の広告費（だいたい）：\n気になっていること：\nご都合のよい日時（候補を2〜3つ）：'
  }).toString();
  const prefillAsk = new URLSearchParams({
    embedded: 'true',
    usp: 'pp_url',
    'entry.1674989680': '__other_option__',
    'entry.1674989680.other_option_response': '広告の相談・質問（セカンドオピニオン）',
    'entry.1665734970': '【広告の相談・質問】\n使っている広告媒体：\n気になっていること：'
  }).toString();
  const body = `<div class="callout" id="soudan" hidden>
<h2>気になることだけでも、どうぞ</h2>
<p>「代理店のレポートのここが分からない」「この数字は普通なの？」といった質問だけでも大丈夫です。</p>
<ol>
<li>メールアドレスを入れる</li>
<li>「お問い合わせ項目」は、そのままでOK（相談用の内容が入っています）</li>
<li>「お問い合わせ内容」に、気になっていることを書いて送信</li>
</ol>
<p class="small">お返事は、メールでお送りします。会社名や金額は、書かなくても大丈夫です。</p>
<a class="back" href="/">セカンドオピニオンのページに戻る</a>
</div>
<div class="callout" id="shindan" hidden>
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
  var ask = q.get('type') === 'soudan';
  if (!ask && q.get('type') !== 'shindan') return;
  ${BOOKING_URL ? "if (!ask) { location.replace('/shindan/' + (q.get('from') === 'car' ? '?from=car' : '')); return; }" : ''}
  var c = document.getElementById(ask ? 'soudan' : 'shindan');
  c.hidden = false;
  document.getElementById('tool-info').hidden = true;
  var h = document.querySelector('.ttl h1');
  if (h) h.textContent = ask ? '広告のご相談・ご質問' : '無料診断のご予約';
  var eb = document.querySelector('.ttl .eb a');
  if (eb) { eb.textContent = 'しんのWeb広告セカンドオピニオン'; eb.setAttribute('href', '/'); }
  var car = q.get('from') === 'car';
  var f = document.getElementById('gform');
  var pre = ask ? ${JSON.stringify(prefillAsk)} : car ? ${JSON.stringify(prefillCar)} : ${JSON.stringify(prefill)};
  f.src = ${JSON.stringify(FORM + '?')} + pre;
  document.getElementById('gform-open').href = ${JSON.stringify(FORM + '?')} + pre.replace('embedded=true&', '');
  if (car) { var back = c.querySelector('.back'); if (back) { back.setAttribute('href', '/lp/car/'); back.textContent = '新車ディーラー版のページに戻る'; } }
  document.title = (ask ? '広告のご相談・ご質問' : '無料診断のご予約') + '｜しんのWeb広告セカンドオピニオン';
  // 新車ディーラー版から来た人には、ページと同じ「無料点検」という言葉で見せる
  if (car) { var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (/無料診断/.test(n.nodeValue) && !/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) n.nodeValue = n.nodeValue.replace(/無料診断/g, '無料点検'); document.title = document.title.replace(/無料診断/g, '無料点検'); }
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
const PHONE_CSS = fs.readFileSync(path.join(__dirname, 'src', 'phone.css'), 'utf8');
(async () => {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  // 画像
  for (const [rel, file] of Object.entries(IMG_FILES)) {
    const dest = path.join(DIST, assetUrl(rel).slice(1));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(file, dest);
  }
  // 広告の消費期限（/lp/kigen/ と /lp/kigen/check/）：できあがったHTMLをそのまま置く
  execFileSync('python3', [path.join(W, 'kigen', 'build.py')]);
  fs.cpSync(path.join(W, 'kigen', 'site'), path.join(DIST, 'lp', 'kigen'), { recursive: true });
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
  const ph = fs.readFileSync(path.join(SRC, 'phrase.js'), 'utf8'); PHRASE_V = hash(ph); write('assets/js/phrase.js', ph);
  const docCss = fs.readFileSync(path.join(SRC, 'doc.css'), 'utf8') + '\n' + PHONE_CSS;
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
  if (BOOKING_URL) write('shindan/index.html', require('./shindan.js')({
    booking: BOOKING_URL, line: LINE_URL, origin: ORIGIN,
    head: headCommon({ title: '無料診断の予約｜しんのWeb広告セカンドオピニオン', desc: '空いている日時を選ぶだけで、広告の無料診断（オンライン60分）を予約できます。今の代理店は、そのままで大丈夫です。', url: ORIGIN + '/shindan/', og: 'og-top.png', site: 'しんのWeb広告セカンドオピニオン' })
  }));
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
  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const urls = ['/', '/check/', ...(BOOKING_URL ? ['/shindan/'] : []), '/lp/car/', '/lp/kigen/', '/lp/kigen/check/', '/samples/', '/tool/', '/how-to-use/', '/faq/', '/inquiry/', '/tos/', '/privacy/', '/tokusho/'];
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
