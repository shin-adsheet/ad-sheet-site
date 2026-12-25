// 無料診断の予約ページ（/shindan/）
//   日時は Google カレンダーの予約ページ（予約スケジュール）を埋め込む。build.js の BOOKING_URL が空のあいだは作らない
//   BOOKING_URL=mock のときは、日時の部分だけ見本の絵にする（見た目の確認用。公開しない）
const LOGO = '<svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true"><g transform="rotate(-90 18 18)" fill="none" stroke-width="5"><circle cx="18" cy="18" r="14" stroke="#EA4335" stroke-dasharray="22 66"></circle><circle cx="18" cy="18" r="14" stroke="#FBBC04" stroke-dasharray="22 66" stroke-dashoffset="-22"></circle><circle cx="18" cy="18" r="14" stroke="#34A853" stroke-dasharray="22 66" stroke-dashoffset="-44"></circle><circle cx="18" cy="18" r="14" stroke="#4285F4" stroke-dasharray="22 66" stroke-dashoffset="-66"></circle></g><rect x="11.5" y="11.5" width="13" height="13" rx="3.5" fill="#34A853"></rect></svg>';
const TALK = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.2c5.3 0 9.4 3.3 9.4 7.6s-4.1 7.6-9.4 7.6c-.9 0-1.8-.1-2.6-.3-.9.9-2.4 2-4.5 2.6.7-1.1 1-2.3 1-3.4-2-1.4-3.3-3.8-3.3-6.5 0-4.3 4.1-7.6 9.4-7.6z" fill="currentColor"></path><path d="M8 10.9h.01M12 10.9h.01M16 10.9h.01" stroke="#06C755" stroke-width="2.6" stroke-linecap="round"></path></svg>';

const CSS = `*{box-sizing:border-box}
html{scroll-padding-top:52px}
body{margin:0;background:#fff;color:#0f1d1b;font-family:'Noto Sans JP',system-ui,-apple-system,'Hiragino Sans',sans-serif;font-weight:500;font-size:16px;line-height:1.85;letter-spacing:.03em;overflow-x:clip}
h1,h2,h3,p,ul,ol,dl,dd{margin:0}ul,ol{padding:0;list-style:none}
h1,h2,h3,p,li,dt,dd,a,span{word-break:keep-all;overflow-wrap:anywhere}
h1,h2,h3{font-weight:900;font-feature-settings:"palt"}
a{color:#0b5a50}
:focus-visible{outline:3px solid #FBBC04;outline-offset:2px}
.w{max-width:1080px;margin:0 auto;padding:0 20px}
.hd{background:#fff}
.hd .w{display:flex;align-items:center;gap:10px;min-height:58px}
.br{display:flex;align-items:center;gap:10px;color:#0f1d1b;text-decoration:none;font-weight:900;font-size:16px;line-height:1.3;min-height:48px}
.br small{display:block;font-size:11px;font-weight:700;color:#4b5b58;letter-spacing:.02em}
.fx{position:sticky;top:0;z-index:9;background:#fff;border-top:1px solid #cfd9d6;border-bottom:1px solid #cfd9d6;font-family:'IBM Plex Mono','Noto Sans JP',monospace;font-size:13px;font-weight:600}
.fx .w{display:flex;align-items:center;min-height:34px;padding-left:0}
.fx b{flex:none;width:64px;text-align:center;font-weight:600}.fx i{flex:none;width:40px;text-align:center;color:#5f6d6a;border-left:1px solid #cfd9d6;border-right:1px solid #cfd9d6}
.fx span{padding-left:14px;color:#0b5a50;white-space:nowrap}
.bg{background-image:linear-gradient(#eef3f1 1px,transparent 1px),linear-gradient(90deg,#eef3f1 1px,transparent 1px);background-size:120px 36px}
.top{display:grid;gap:18px;padding-top:22px;padding-bottom:44px}
.hero{position:relative;min-height:150px}
.hero h1{font-size:clamp(27px,7.4vw,46px);line-height:1.42;letter-spacing:.01em}
.hero h1 em{font-style:normal;background:linear-gradient(transparent 62%,#b7dad5 62%)}
.hero .ld{margin-top:10px;max-width:250px;font-size:14px;font-weight:700;line-height:1.8;color:#2c3b38}
.hero img{position:absolute;right:-2px;bottom:-22px;width:88px;height:auto}
.ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;max-width:236px}
.ch li{padding:3px 11px;border:1.5px solid #138275;border-radius:999px;background:#fff;color:#0b5a50;font-size:12.5px;font-weight:900;line-height:1.7;white-space:nowrap}
.cal{position:relative;background:#fff;border:2px solid #138275;border-radius:20px;overflow:hidden;box-shadow:0 30px 60px -40px rgba(15,29,27,.5)}
.cal h2{display:flex;align-items:center;gap:9px;padding:11px 16px;background:#138275;color:#fff;font-size:16px;line-height:1.5}
.cal iframe{display:block;width:100%;height:760px;border:0;background:#fff}
.alt{margin-top:10px;font-size:13px;color:#4b5b58;text-align:center}
.alt a{display:inline-block;padding:6px 4px;font-weight:700}
section.bl{padding:48px 0}
.bl h2{font-size:clamp(22px,5.6vw,32px);line-height:1.5}
.bl .nt{margin-top:14px;font-size:14px;color:#4b5b58}
.g4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:20px}
.g4 li{display:flex;align-items:center;gap:10px;min-height:62px;padding:8px 12px;border:1px solid #cfd9d6;border-radius:14px;background:#fff;font-size:14.5px;font-weight:900;line-height:1.5}
.g4 li small{display:block;font-size:12px;font-weight:700;color:#4b5b58}
.n{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#0f1d1b;color:#fff;font-family:'Lato','Noto Sans JP',sans-serif;font-size:15px;font-weight:900}
.st{display:grid;gap:0;margin-top:22px}
.st li{position:relative;display:grid;grid-template-columns:40px minmax(0,1fr);gap:12px;padding-bottom:24px}
.st li:not(:last-child)::before{content:"";position:absolute;left:19px;top:42px;bottom:2px;width:2px;background:#cfd9d6}
.st .n{width:40px;height:40px;border-radius:12px;background:#138275;font-size:19px}
.st h3{font-size:17px;line-height:1.6;padding-top:5px}
.st p{margin-top:4px;font-size:14.5px;line-height:1.85;color:#2c3b38}
.ln{display:grid;gap:14px;padding:24px 20px 26px;border:2px solid #06C755;border-radius:20px;background:#fff;text-align:center}
.ln h2{font-size:19px;line-height:1.6}.ln p{font-size:14.5px;line-height:1.9}
.lb{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:58px;padding:0 22px;border-radius:999px;background:#06C755;color:#fff;font-size:17px;font-weight:900;text-decoration:none}
.qa{display:grid;gap:12px;margin-top:20px}
.qa div{padding:16px 18px;border:1px solid #cfd9d6;border-radius:14px;background:#fff}
.qa dt{font-weight:900;line-height:1.6}.qa dd{margin-top:6px;font-size:14.5px;line-height:1.9;color:#2c3b38}
.up{display:flex;align-items:center;justify-content:center;gap:10px;margin:30px auto 0;max-width:420px;min-height:62px;border-radius:999px;background:#138275;color:#fff;font-size:17px;font-weight:900;text-decoration:none}
footer{padding:34px 0 38px;background:#0f1d1b;color:#e6eeec;font-size:13px}
footer a{color:#e6eeec;display:inline-block;padding:4px 0}footer .lk{display:flex;flex-wrap:wrap;gap:4px 20px}footer .op{margin-top:10px;font-size:12px;color:#9fb0ac}
@media (max-width:359px){.br{font-size:13.5px}.br small{font-size:10.5px}}
@media (min-width:860px){
.top{grid-template-columns:minmax(0,400px) minmax(0,1fr);gap:44px;padding-top:56px;padding-bottom:72px;align-items:start}
.hero{padding-bottom:230px}.hero .ld{max-width:none;font-size:16px;margin-top:18px}.ch{margin-top:20px;max-width:none}.ch li{font-size:14px;padding:4px 14px}
.hero img{right:auto;left:6px;bottom:0;width:128px}
.cal iframe{height:680px}
.g4{grid-template-columns:repeat(4,minmax(0,1fr))}
.st{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.st li{display:block;padding:0}.st li:not(:last-child)::before{left:52px;right:-12px;top:19px;bottom:auto;width:auto;height:2px}.st h3{margin-top:12px}
.qa{grid-template-columns:repeat(2,minmax(0,1fr))}
}
/* 見本のカレンダー（確認用だけに出る） */
.mk{padding:12px 14px 18px}
.mk .tag{display:inline-block;padding:1px 10px;border-radius:6px;background:#FBBC04;color:#0f1d1b;font-size:12px;font-weight:900}
.mk .mo{display:flex;align-items:center;justify-content:space-between;margin:6px 4px 4px;font-weight:900;font-size:16px}
.mk .mo span{color:#5f6d6a;font-size:20px}
.mk .gd{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-family:'Lato','Noto Sans JP',sans-serif}
.mk .gd b{font-size:11.5px;font-weight:700;color:#5f6d6a;line-height:2}
.mk .gd span{display:grid;place-items:center;height:38px}
.mk .gd i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;font-style:normal;font-size:15px;font-weight:700;color:#aab5b2}
.mk .gd i.on{background:#e8f3f1;color:#0b5a50;font-weight:900}.mk .gd i.sl{background:#138275;color:#fff;font-weight:900}
.mk .dy{margin:10px 4px 8px;font-size:14px;font-weight:900}
.mk .tm{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.mk .tm span{display:grid;place-items:center;height:44px;border:1.5px solid #138275;border-radius:10px;color:#0b5a50;font-family:'Lato','Noto Sans JP',sans-serif;font-weight:900}
.mk .tm .sl{background:#138275;color:#fff}
@media (min-width:860px){.mk{display:grid;grid-template-columns:minmax(0,1fr) 210px;gap:0 26px;padding:18px 22px 24px}.mk .tag{grid-column:1/-1;justify-self:start}.mk .gd span{height:48px}.mk .gd i{width:42px;height:42px;font-size:17px}.mk .tm{grid-template-columns:1fr}}`;

// 見本：2027年1月（1日は金曜）。6日から、平日で祝日（11日）でない日を「空き」にする
function mock() {
  const lead = new Date(2027, 0, 1).getDay(), last = 31, cells = [];
  for (let i = 0; i < lead; i++) cells.push('<span></span>');
  for (let d = 1; d <= last; d++) {
    const w = new Date(2027, 0, d).getDay(), open = d >= 6 && w > 0 && w < 6 && d !== 11;
    cells.push(`<span><i class="${d === 13 ? 'sl' : open ? 'on' : ''}">${d}</i></span>`);
  }
  if (new Date(2027, 0, 13).getDay() !== 3) throw new Error('見本の曜日がちがいます');
  return `<div class="mk" role="img" aria-label="日時を選ぶ画面の見本"><span class="tag">見本</span>
<div><p class="mo"><span>‹</span>2027年1月<span>›</span></p><div class="gd">${['日', '月', '火', '水', '木', '金', '土'].map((x) => `<b>${x}</b>`).join('')}${cells.join('')}</div></div>
<div><p class="dy">1月13日（水）</p><div class="tm">${['10:00', '11:00', '14:00', '18:00', '19:00', '20:00'].map((t) => `<span class="${t === '19:00' ? 'sl' : ''}">${t}</span>`).join('')}</div></div></div>`;
}

module.exports = function shindanPage({ head, booking, line, origin }) {
  const isMock = booking === 'mock';
  const src = booking + (booking.includes('?') ? '&' : '?') + 'gv=true';
  const cal = isMock ? mock() : `<iframe src="${src}" title="空いている日時を選ぶ画面"></iframe>`;
  return `<!doctype html>
<html lang="ja">
<head>
${head}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@600&family=Lato:wght@900&family=Noto+Sans+JP:wght@500;700;900&display=swap">
<style>${CSS}</style>
</head>
<body>
<header class="hd"><div class="w"><a class="br" id="home" href="/">${LOGO}<span>しんのWeb広告セカンドオピニオン<small>Web広告アドバイザー｜アドシート</small></span></a></div></header>
<div class="fx" aria-hidden="true"><div class="w"><b>O1</b><i>fx</i><span>=無料診断("予約")</span></div></div>
<main>
<div class="bg"><div class="w top">
<div class="hero">
<h1>空いている日時を、<br><em>選ぶだけ。</em></h1>
<p class="ld">代理店のレポートと<wbr>広告の画面を見て、<br>見直す点を<wbr>3つお伝えします。</p>
<ul class="ch"><li>0円</li><li>オンライン60分</li><li>代理店はそのまま</li></ul>
<img src="/assets/img/chars/present.webp" width="413" height="640" alt="">
</div>
<div>
<div class="cal" id="cal"><h2><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"></path></svg>無料診断の日時を選ぶ</h2>
${cal}</div>
${isMock ? '' : `<p class="alt">うまく出ないときは、<a href="${booking}" target="_blank" rel="noopener">予約の画面をそのまま開く</a></p>`}
</div>
</div></div>

<section class="bl"><div class="w">
<h2>書くのは、<wbr>4つだけ。</h2>
<ul class="g4">
<li><span class="n">1</span><span>お名前</span></li>
<li><span class="n">2</span><span>メール<wbr>アドレス</span></li>
<li><span class="n">3</span><span>見てほしい<wbr>広告<small>Google、<wbr>Metaなど</small></span></li>
<li><span class="n">4</span><span>月の広告費<small>だいたいで<wbr>大丈夫です</small></span></li>
</ul>
<p class="nt">会社名は、<wbr>書かなくても<wbr>大丈夫です。</p>
</div></section>

<section class="bl" style="background:#f4f8f7"><div class="w">
<h2>予約のあとは</h2>
<ol class="st">
<li><span class="n">1</span><div><h3>確認のメールが届く</h3><p>当日の会議のURLも、<wbr>いっしょに届きます。</p></div></li>
<li><span class="n">2</span><div><h3>見るだけの権限を用意する</h3><p>Google広告なら<wbr>「読み取り専用」です。<br>難しいときは、<wbr>代理店のレポートだけでも<wbr>見られます。</p></div></li>
<li><span class="n">3</span><div><h3>当日、オンラインで60分</h3><p>見直す点を3つ、<wbr>シート1枚にして<wbr>お伝えします。</p></div></li>
</ol>
</div></section>

<section class="bl"><div class="w">
${line ? `<div class="ln"><h2>LINEで決めたい方は、<wbr>「診断」と送ってください。</h2><p>曜日と時間を、<wbr>トークで決められます。<br>気になる画面のスクショも、<wbr>送れます。</p><p><a class="lb" href="${line}" target="_blank" rel="noopener">${TALK}LINEで相談</a></p></div>` : ''}
<h2${line ? ' style="margin-top:48px"' : ''}>予約の前に</h2>
<dl class="qa">
<div><dt>代理店を替える必要はありますか？</dt><dd>いいえ。今の代理店と<wbr>契約のままで<wbr>大丈夫です。</dd></div>
<div><dt>しつこく営業されませんか？</dt><dd>無理な営業はしません。<wbr>続けるかどうかは、<wbr>診断のあとに<wbr>決めてください。</dd></div>
</dl>
<a class="up" href="#cal">日時を選ぶ<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg></a>
</div></section>
</main>
<footer><div class="w"><p class="lk"><a id="back" href="/">トップページに戻る</a><a href="/tokusho/">特定商取引法に基づく表記</a><a href="/privacy/">プライバシーポリシー</a></p><p class="op">運営：アドシート（松崎 慎）</p></div></footer>
<script>(function(){if(new URLSearchParams(location.search).get('from')!=='car')return;document.getElementById('home').href='/lp/car/';var b=document.getElementById('back');b.href='/lp/car/';b.textContent='新車ディーラー版のページに戻る';var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (/無料診断/.test(n.nodeValue) && !/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) n.nodeValue = n.nodeValue.replace(/無料診断/g, '無料点検'); document.title = document.title.replace(/無料診断/g, '無料点検');})();</script>
</body>
</html>
`;
};
