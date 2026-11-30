/*! sample-dealer | ad-sheet.com */
(function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { color: 'sun', prev: '', spinC: 'sun', night: false, spot: -1, v3d: 'wait', down: 30, n: 60, day: -1, slot: -1, nm: '', tel: '', cs: '', tried: false, sent: false, faq: 0 };
  }

  componentDidMount() {
    if (window.__DC_SSR) return;
    const box = document.querySelector('.hm .spst');
    if (!box) return;
    const cv = box.querySelector('canvas');
    const go = () => {
      try {
        if (!window.LP3D || !window.LP3D.ok()) throw new Error('no webgl');
        this._v = window.LP3D.dealer(cv, { color: this.state.spinC });
        if (this.state.night) this._v.setNight(true);
        if (this.state.spot >= 0) this._v.focus(this.state.spot);
        this.setState({ v3d: 'on' });
      } catch (e) { this.setState({ v3d: 'off' }); }
    };
    const load = () => {
      if (window.LP3D) { go(); return; }
      const sc = document.createElement('script');
      sc.src = '/assets/js/samples/lp3d.f52578b3.js';
      sc.async = true;
      sc.onload = go;
      sc.onerror = () => this.setState({ v3d: 'off' });
      document.head.appendChild(sc);
    };
    if ('IntersectionObserver' in window) {
      this._io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { this._io.disconnect(); load(); } }, { rootMargin: '700px' });
      this._io.observe(box);
    } else load();
  }

  componentWillUnmount() {
    if (this._io) this._io.disconnect();
    if (this._v) this._v.dispose();
  }

  renderVals() {
    const s = this.state;
    const COL = [['sun', 'サンライズイエロー', '#f2c14e'], ['mint', 'ミストグリーン', '#9fd3c0'], ['pearl', 'パールホワイト', '#eeeeea'], ['sky', 'スカイブルー', '#8fb8e6']];
    const SRC = { sun: '/assets/img/samples/dealer/hero_sun.webp', mint: '/assets/img/samples/dealer/hero_mint.webp', pearl: '/assets/img/samples/dealer/hero_pearl.webp', sky: '/assets/img/samples/dealer/hero_sky.webp' };
    const name = (id) => (COL.find((c) => c[0] === id) || COL[0])[1];
    const heroes = COL.map((c) => ({ src: SRC[c[0]], cls: s.color === c[0] ? 'on' : (s.prev === c[0] ? 'pv' : '') }));
    const colors = COL.map((c) => ({ name: c[1], hex: c[2], on: s.color === c[0] ? 'true' : 'false', pick: () => { if (this.state.color !== c[0]) this.setState({ prev: this.state.color, color: c[0] }); } }));
    const spinSw = COL.map((c) => ({ name: c[1], hex: c[2], on: s.spinC === c[0] ? 'true' : 'false', pick: () => { if (this.state.spinC === c[0]) return; this.setState({ spinC: c[0] }); if (this._v) this._v.setColor(c[0]); } }));
    const SP = [
      ['1', '両側スライドドア', '狭い駐車場でも', '左右どちらも、スライドドア。となりの車との間がせまい駐車場でも、子どもが乗り降りしやすい。'],
      ['2', 'フラットな荷室', 'ベビーカーも週末の買い物も', '3列目をたためば、荷室は奥までフラット。床が低く、重い荷物も載せやすい高さです。'],
      ['3', '小回り 4.9m', 'Uターンや車庫入れに', '最小回転半径は4.9m（架空の車の仕様）。地面の円は、ハンドルをいっぱいに切って回ったときの大きさのイメージです。'],
      ['4', 'ぶつかる前に知らせる', '前の車や歩行者を見張る', '前方の車や歩行者に近づきすぎると、音と表示でお知らせします。作動には条件があります。過信せず、安全運転を。']
    ];
    const spots = SP.map((p, i) => ({ no: p[0], t: p[1], s: p[2], on: s.spot === i ? 'true' : 'false', pick: () => { const v = this.state.spot === i ? -1 : i; this.setState({ spot: v }); if (this._v) this._v.focus(v); } }));

    // お支払い例（元利均等・実質年率3.9%）
    const price = 2480000;
    const down = s.down * 10000;
    const principal = price - down;
    const r = 0.039 / 12;
    const n = s.n;
    const pay = principal > 0 ? principal * r / (1 - Math.pow(1 + r, -n)) : 0;
    const monthly = Math.floor(pay / 100) * 100;
    const total = principal > 0 ? Math.round(pay * n) : 0;
    const first = principal > 0 ? total - monthly * (n - 1) : 0;
    const fmt = (v) => Math.round(v).toLocaleString('ja-JP');
    const ns = [36, 48, 60, 72].map((v) => ({ label: v + '回', on: s.n === v ? 'true' : 'false', pick: () => this.setState({ n: v }) }));

    // 試乗の予約（今日から10日。水曜は定休日）
    const W = ['日', '月', '火', '水', '木', '金', '土'];
    const base = new Date(); base.setHours(0, 0, 0, 0);
    const days = [];
    for (let i = 1; i <= 10; i++) {
      const d = new Date(base.getTime() + i * 86400000);
      const wd = d.getDay();
      days.push({ date: d, w: W[wd], n: d.getDate(), m: (d.getMonth() + 1) + '月', off: wd === 3, cls: wd === 6 ? 'sat' : (wd === 0 ? 'sun' : ''), i: i - 1 });
    }
    const dayList = days.map((d) => ({ w: d.w, n: d.n, m: d.m, off: d.off, cls: d.cls, on: s.day === d.i ? 'true' : 'false', pick: () => this.setState({ day: d.i, slot: -1, sent: false }) }));
    const times = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    const sel = days[s.day];
    const full = (di, ti) => ((di * 7 + ti * 3 + (sel && sel.date.getDay() === 6 ? 2 : 0)) % 5) === 0;
    const slots = times.map((t, ti) => {
      const off = !sel || full(s.day, ti);
      return { t: t, s: !sel ? '' : (off ? '満席' : '空きあり'), off: off, on: s.slot === ti ? 'true' : 'false', pick: () => this.setState({ slot: ti, sent: false }) };
    });
    const pickText = !sel ? 'まずは日にちを選んでください（水曜は定休日です）' : (s.slot < 0 ? sel.m + sel.n + '日（' + sel.w + '）の、空いている時間を選んでください' : '選んだ日時：' + sel.m + sel.n + '日（' + sel.w + '）' + times[s.slot] + '〜　' + name(s.color));
    const telOk = /^0\d{9,10}$/.test(s.tel.replace(/[‐－ー\-\s]/g, '').replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)));
    const nmOk = s.nm.trim().length > 0;

    const fbase = [
      ['試乗だけでも大丈夫ですか？', 'はい、試乗だけでもお気軽にどうぞ。その場でのご契約をおすすめすることはありません。'],
      ['運転免許証は必要ですか？', '試乗の前に、運転免許証を確認させていただきます。'],
      ['子どもを連れて行っても大丈夫ですか？', 'キッズスペースがあります。チャイルドシートも貸し出していますので、予約の時にお知らせください。'],
      ['予約の変更はできますか？', 'お電話か、予約完了のメールに書かれた連絡先から変更できます。']
    ];
    const faqs = fbase.map((f, i) => ({ q: f[0], a: f[1], open: s.faq === i, exp: s.faq === i ? 'true' : 'false', sign: s.faq === i ? '−' : '+', toggle: () => this.setState({ faq: this.state.faq === i ? -1 : i }) }));

    return {
      heroes: heroes, colors: colors, cname: name(s.color), heroAlt: '架空の車HINATA（' + name(s.color) + '）を斜め前から見た画像',
      spinSw: spinSw, spinName: name(s.spinC), spots: spots, spotText: s.spot >= 0 ? SP[s.spot][3] : '見どころを押すと、カメラがその場所へ移動します。もう一度押すと、全体の眺めに戻ります。',
      spCls: 'sec sp' + (s.night ? ' night' : ''), spStage: 'spst' + (s.v3d === 'on' ? ' on' : ''),
      dayOn: s.night ? 'false' : 'true', nightOn: s.night ? 'true' : 'false',
      setDayV: () => { this.setState({ night: false }); if (this._v) this._v.setNight(false); }, setNightV: () => { this.setState({ night: true }); if (this._v) this._v.setNight(true); },
      downM: s.down, downS: s.down === 0 ? 'なし' : s.down + '万円', downY: fmt(down), setDown: (e) => this.setState({ down: Number(e.target.value) }),
      ns: ns, n: n, nS: n + '回', years: n / 12,
      monthly: fmt(monthly), first: fmt(first), fee: fmt(total - principal), total: fmt(total), grand: fmt(total + down),
      days: dayList, slots: slots, noDay: !sel, hasDay: !!sel, pickText: pickText,
      st1: sel ? 'on' : 'on', st2: sel ? 'on' : '', st3: s.slot >= 0 ? 'on' : '',
      showForm: !!sel && s.slot >= 0 && !s.sent,
      nm: s.nm, tel: s.tel, setNm: (e) => this.setState({ nm: e.target.value }), setTel: (e) => this.setState({ tel: e.target.value }), setCs: (e) => this.setState({ cs: e.target.value }),
      errNm: s.tried && !nmOk, errTel: s.tried && !telOk,
      submit: (e) => { e.preventDefault(); if (!nmOk || !telOk) { this.setState({ tried: true }); return; } this.setState({ sent: true, tried: false }); },
      sent: s.sent, faqs: faqs
    };
  }
}
window.dcMount({ template: "<div class=\"hm\">\n\n<p class=\"smp\">制作サンプル（架空の販売店・架空の車です）<a href=\"/samples/\">サンプル一覧へ</a></p>\n\n<header class=\"hd\">\n<div class=\"hdin\">\n<a class=\"logo\" href=\"#top\" aria-label=\"ひなたモータース みなと店\">\n<svg width=\"36\" height=\"36\" viewBox=\"0 0 36 36\" aria-hidden=\"true\"><circle cx=\"18\" cy=\"18\" r=\"17\" fill=\"#0e2238\"></circle><circle cx=\"18\" cy=\"21\" r=\"7\" fill=\"#ff7a2f\"></circle><path d=\"M6 24h24\" stroke=\"#f6f1e8\" stroke-width=\"2.4\" stroke-linecap=\"round\"></path><path d=\"M18 8v4M9 12l2.6 2.6M27 12l-2.6 2.6\" stroke=\"#ffb489\" stroke-width=\"2.2\" stroke-linecap=\"round\"></path></svg>\n<span><b>ひなたモータース</b><small>みなと店</small></span>\n</a>\n<nav class=\"nav\" aria-label=\"ページ内リンク\"><a href=\"#feat\">特長</a><a href=\"#spin\">3Dで見る</a><a href=\"#pay\">お支払い例</a><a href=\"#shop\">お店</a></nav>\n<a class=\"btn\" href=\"#book\" data-track=\"cta_click\" data-label=\"header\">試乗を予約</a>\n</div>\n</header>\n\n<section id=\"top\" class=\"fv\">\n<img class=\"fvbg\" src=\"/assets/img/samples/dealer/dl_road.webp\" alt=\"\" width=\"1345\" height=\"896\" fetchpriority=\"high\" />\n<div class=\"wrap fvg\">\n<div class=\"fvt\">\n<p class=\"badge\"><i></i>新型 HINATA 試乗車あります</p>\n<h1 class=\"fvh\"><span class=\"ln\"><span>家族5人に、</span></span><span class=\"ln\"><span><em>ちょうどいい</em></span></span><span class=\"ln\"><span>ミニバン。</span></span></h1>\n<p class=\"fvp\">新型HINATAは、小回りがきく<wbr />コンパクトなミニバン。<br class=\"pc\" />まずは30分、<wbr />いつもの道で乗ってみてください。</p>\n<div class=\"fva\">\n<a class=\"btn\" href=\"#book\" data-track=\"cta_click\" data-label=\"fv\">試乗の日時を選ぶ<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></a>\n<a class=\"btn line\" href=\"#pay\">月々の支払い例を見る</a>\n</div>\n<ul class=\"spec\">\n<li><span class=\"v num\">5<small>人乗り</small></span><span class=\"k\">3列目は<br />折りたたみ</span></li>\n<li><span class=\"v num\">4.9<small>m</small></span><span class=\"k\">最小回転<br />半径</span></li>\n<li><span class=\"v num\">2<small>色の内装</small></span><span class=\"k\">汚れに強い<br />シート</span></li>\n</ul>\n<p class=\"note\">※架空の車の仕様です。</p>\n</div>\n<div class=\"fvv\">\n<div class=\"stage\" role=\"img\" aria-label=\"{{heroAlt}}\">\n<sc-for list=\"{{heroes}}\" as=\"h\" hint-placeholder-count=\"4\"><img class=\"hc {{h.cls}}\" src=\"{{h.src}}\" alt=\"\" width=\"1126\" height=\"728\" fetchpriority=\"high\" /></sc-for>\n<p class=\"cname\"><small>BODY COLOR</small>{{cname}}</p>\n</div>\n<div class=\"chips\"><span>色を変える</span><sc-for list=\"{{colors}}\" as=\"c\" hint-placeholder-count=\"4\"><button class=\"cbtn\" type=\"button\" style=\"--c: {{c.hex}}\" aria-label=\"{{c.name}}にする\" aria-pressed=\"{{c.on}}\" onClick=\"{{c.pick}}\"></button></sc-for></div>\n<p class=\"vnote\">画像はイメージです（背景の写真はAIで作成）</p>\n</div>\n</div>\n</section>\n\n<section id=\"feat\" class=\"sec ft\">\n<div class=\"wrap\">\n<p class=\"eb rv\">FEATURES</p>\n<h2 class=\"h2 rv\">毎日の運転で、<br class=\"sp\" />ちょうどいいところ。</h2>\n<div class=\"ftg\">\n<article class=\"fc rv\">\n<div class=\"ill\"><svg viewBox=\"0 0 280 150\" aria-hidden=\"true\"><path d=\"M40 130 L40 60 Q40 40 60 40 L220 40 Q240 40 240 60 L240 130 Z\" fill=\"#f6f1e8\" stroke=\"#0e2238\" stroke-width=\"3\"></path><g class=\"box\"><rect x=\"62\" y=\"92\" width=\"52\" height=\"36\" rx=\"4\" fill=\"#ff7a2f\"></rect></g><g class=\"box b2\"><rect x=\"120\" y=\"96\" width=\"46\" height=\"32\" rx=\"4\" fill=\"#0e2238\"></rect></g><g class=\"box b3\"><rect x=\"172\" y=\"88\" width=\"48\" height=\"40\" rx=\"4\" fill=\"#ffb489\"></rect></g><g class=\"box b4\"><rect x=\"92\" y=\"62\" width=\"70\" height=\"28\" rx=\"4\" fill=\"#8fb8e6\"></rect></g></svg></div>\n<h3>ベビーカーも、<wbr />週末の買い物も</h3>\n<p>3列目をたためば、<wbr />荷室は奥までフラットに。<wbr />床が低く、<wbr />重い荷物も載せやすい高さです。</p>\n</article>\n<article class=\"fc rv\">\n<div class=\"ill\"><svg viewBox=\"0 0 280 150\" aria-hidden=\"true\"><path d=\"M 40 120 L 150 120 C 230 120 230 40 150 40 L 60 40\" fill=\"none\" stroke=\"#d9cfbd\" stroke-width=\"22\" stroke-linecap=\"round\"></path><path d=\"M 40 120 L 150 120 C 230 120 230 40 150 40 L 60 40\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-dasharray=\"8 8\"></path><g class=\"uturn\"><rect x=\"-16\" y=\"-9\" width=\"32\" height=\"18\" rx=\"6\" fill=\"#ff7a2f\"></rect><rect x=\"4\" y=\"-6\" width=\"8\" height=\"12\" rx=\"2\" fill=\"#0e2238\"></rect></g></svg></div>\n<h3>細い道の<wbr />Uターンも</h3>\n<div class=\"big\"><span class=\"num\">4.9</span><small>m（最小回転半径）</small></div>\n<p>狭い駐車場や、<wbr />住宅街の角でも、<wbr />ハンドルの切り返しが少なく済みます。</p>\n</article>\n<article class=\"fc rv\">\n<div class=\"ill\"><svg viewBox=\"0 0 280 150\" aria-hidden=\"true\"><circle class=\"wave\" cx=\"70\" cy=\"75\" r=\"40\" fill=\"none\" stroke=\"#ff7a2f\" stroke-width=\"3\"></circle><circle class=\"wave w2\" cx=\"70\" cy=\"75\" r=\"40\" fill=\"none\" stroke=\"#ff7a2f\" stroke-width=\"3\"></circle><circle class=\"wave w3\" cx=\"70\" cy=\"75\" r=\"40\" fill=\"none\" stroke=\"#ff7a2f\" stroke-width=\"3\"></circle><rect x=\"50\" y=\"62\" width=\"40\" height=\"26\" rx=\"8\" fill=\"#0e2238\"></rect><circle cx=\"210\" cy=\"60\" r=\"10\" fill=\"#0e2238\"></circle><path d=\"M210 72 v26 M210 80 l-12 10 M210 80 l12 10 M210 98 l-10 18 M210 98 l10 18\" stroke=\"#0e2238\" stroke-width=\"5\" stroke-linecap=\"round\"></path></svg></div>\n<h3>見落としを、<wbr />車が知らせる</h3>\n<p>前方の車や歩行者に<wbr />近づきすぎると、<wbr />音と表示でお知らせします。</p>\n<p class=\"note\">※図はイメージです。作動には条件があります。過信せず安全運転を。</p>\n</article>\n</div>\n</div>\n</section>\n\n<div class=\"road\" aria-hidden=\"true\"><p class=\"rtxt\">週末の試乗は、いつもの道で。</p><div class=\"rcar\"><img loading=\"lazy\" decoding=\"async\" src=\"/assets/img/lp-car/side_full_mint.webp\" alt=\"\" width=\"1600\" height=\"660\" /></div></div>\n\n<section id=\"spin\" class=\"{{spCls}}\">\n<div class=\"wrap\">\n<p class=\"eb rv\">3D SHOWROOM</p>\n<h2 class=\"h2 rv\">回して、塗り替えて、<br class=\"sp\" />夜の顔も見られる。</h2>\n<p class=\"lead rv\">色を選ぶと、その場で塗り替わります。<wbr />見どころを押すと、<wbr />カメラがその場所へ移動します。</p>\n<div class=\"spg\">\n<div class=\"{{spStage}}\">\n<img class=\"pst\" src=\"/assets/img/samples/dealer/car_poster.webp\" alt=\"\" width=\"1000\" height=\"640\" loading=\"lazy\" decoding=\"async\" />\n<canvas role=\"img\" aria-label=\"回転台の上の架空の車HINATAを、回して見られる3Dモデル\"></canvas>\n<p class=\"spname\"><small>BODY COLOR</small>{{spinName}}</p>\n<p class=\"drag\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 12h8M5 9l-3 3 3 3M19 9l3 3-3 3\"></path></svg>ドラッグで回せます</p>\n</div>\n<div class=\"spside\">\n<p class=\"lb\">ボディカラー</p>\n<div class=\"spchips\"><sc-for list=\"{{spinSw}}\" as=\"c\" hint-placeholder-count=\"4\"><button class=\"cbtn\" type=\"button\" style=\"--c: {{c.hex}}\" aria-label=\"{{c.name}}にする\" aria-pressed=\"{{c.on}}\" onClick=\"{{c.pick}}\"></button></sc-for></div>\n<p class=\"lb\">時間帯</p>\n<div class=\"dn\" role=\"group\" aria-label=\"時間帯を選ぶ\"><button type=\"button\" aria-pressed=\"{{dayOn}}\" onClick=\"{{setDayV}}\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"></path></svg>昼</button><button type=\"button\" aria-pressed=\"{{nightOn}}\" onClick=\"{{setNightV}}\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z\"></path></svg>夜</button></div>\n<p class=\"lb\">見どころ</p>\n<div class=\"pts3\"><sc-for list=\"{{spots}}\" as=\"p\" hint-placeholder-count=\"4\"><button class=\"pt3\" type=\"button\" aria-pressed=\"{{p.on}}\" onClick=\"{{p.pick}}\"><span class=\"no\">{{p.no}}</span><span><b>{{p.t}}</b><small>{{p.s}}</small></span></button></sc-for></div>\n<div class=\"ptinfo\" aria-live=\"polite\"><p>{{spotText}}</p></div>\n<p class=\"note\">3Dは架空の車のイメージです。安全機能の作動には条件があります。過信せず、安全運転を。</p>\n</div>\n</div>\n</div>\n</section>\n\n<section id=\"pay\" class=\"sec pay\">\n<div class=\"wrap\">\n<p class=\"eb rv\">PAYMENT</p>\n<h2 class=\"h2 rv\">月々いくら？<br class=\"sp\" />条件を変えて試せます。</h2>\n<p class=\"lead rv\">頭金と支払い回数を選ぶと、<wbr />月々の支払い例がその場で変わります。</p>\n<div class=\"payg\">\n<div class=\"pin rv\">\n<label for=\"down\">頭金<span class=\"val num\">{{downS}}</span></label>\n<input id=\"down\" class=\"rng\" type=\"range\" min=\"0\" max=\"100\" step=\"10\" value=\"{{downM}}\" onInput=\"{{setDown}}\" />\n<div class=\"lb\">支払い回数<span class=\"val num\">{{nS}}</span></div>\n<div class=\"seg\"><sc-for list=\"{{ns}}\" as=\"o\" hint-placeholder-count=\"4\"><button type=\"button\" aria-pressed=\"{{o.on}}\" onClick=\"{{o.pick}}\">{{o.label}}</button></sc-for></div>\n<p class=\"note\">車両本体価格 <b>2,480,000円</b>（税込・架空のGグレード）で計算しています。</p>\n</div>\n<div class=\"pout rv\" aria-live=\"polite\">\n<p class=\"k\">月々のお支払い（2回目以降）</p>\n<p class=\"m\"><span class=\"num\">{{monthly}}</span><small>円</small></p>\n<p class=\"f\">初回 {{first}}円</p>\n<dl class=\"cond\">\n<dt>頭金</dt><dd>{{downY}}円</dd>\n<dt>お支払い回数</dt><dd>{{n}}回（{{years}}年）</dd>\n<dt>実質年率</dt><dd>3.9%</dd>\n<dt>分割払手数料</dt><dd>{{fee}}円</dd>\n<dt>分割払支払総額</dt><dd>{{total}}円</dd>\n<dt>お支払い総額</dt><dd>{{grand}}円</dd>\n<dt>ボーナス加算</dt><dd>なし</dd>\n</dl>\n<p class=\"note\" style=\"color: #b8c7d6\">※架空の条件で計算した例です。実際の金額・審査は販売店でご確認ください。</p>\n</div>\n</div>\n</div>\n</section>\n\n<section class=\"fam\">\n<img src=\"/assets/img/samples/dealer/dl_family.webp\" alt=\"販売店のテーブルで、スタッフの説明を笑顔で聞く家族\" width=\"1009\" height=\"672\" loading=\"lazy\" decoding=\"async\" />\n<div class=\"wrap\"><p class=\"eb\">FOR FAMILY</p><h2>家族みんなで、<br />試乗へ。</h2><p class=\"t\">キッズスペースと、<wbr />チャイルドシートの貸し出しがあります。</p></div>\n<p class=\"cap\">写真はAIで作成したイメージです</p>\n</section>\n\n<section id=\"book\" class=\"sec bk\">\n<div class=\"wrap\">\n<p class=\"eb rv\">TEST DRIVE</p>\n<h2 class=\"h2 rv\">空いている日時を選んで、<br class=\"pc\" />試乗の予約。</h2>\n<p class=\"lead rv\">所要時間は30分ほど。<wbr />チャイルドシートの貸し出しもあります。</p>\n<div class=\"bkc rv\">\n<ol class=\"steps\"><li class=\"{{st1}}\"><b>1</b>日にち</li><li class=\"{{st2}}\"><b>2</b>時間</li><li class=\"{{st3}}\"><b>3</b>連絡先</li></ol>\n<div class=\"days\" role=\"group\" aria-label=\"日にちを選ぶ\"><sc-for list=\"{{days}}\" as=\"d\" hint-placeholder-count=\"10\"><button class=\"day {{d.cls}}\" type=\"button\" aria-pressed=\"{{d.on}}\" disabled=\"{{d.off}}\" onClick=\"{{d.pick}}\"><small>{{d.w}}</small><span class=\"num\">{{d.n}}</span><small>{{d.m}}</small></button></sc-for></div>\n<sc-if value=\"{{noDay}}\" hint-placeholder-val=\"{{false}}\"><p class=\"pickhint\">日にちを選ぶと、空いている時間が出ます</p></sc-if>\n<sc-if value=\"{{hasDay}}\" hint-placeholder-val=\"{{true}}\"><div class=\"slots\" role=\"group\" aria-label=\"時間を選ぶ\"><sc-for list=\"{{slots}}\" as=\"t\" hint-placeholder-count=\"8\"><button class=\"slot\" type=\"button\" aria-pressed=\"{{t.on}}\" disabled=\"{{t.off}}\" onClick=\"{{t.pick}}\">{{t.t}}<small>{{t.s}}</small></button></sc-for></div></sc-if>\n<p class=\"pick\">{{pickText}}</p>\n<sc-if value=\"{{showForm}}\" hint-placeholder-val=\"{{true}}\">\n<form class=\"form\" onSubmit=\"{{submit}}\" novalidate=\"\">\n<div><label for=\"nm\">お名前<small>必須</small></label><input id=\"nm\" type=\"text\" autocomplete=\"name\" value=\"{{nm}}\" onInput=\"{{setNm}}\" /><sc-if value=\"{{errNm}}\" hint-placeholder-val=\"{{false}}\"><p class=\"err\">お名前を入れてください</p></sc-if></div>\n<div><label for=\"tel\">電話番号<small>必須</small></label><input id=\"tel\" type=\"tel\" autocomplete=\"tel\" inputmode=\"tel\" value=\"{{tel}}\" onInput=\"{{setTel}}\" /><sc-if value=\"{{errTel}}\" hint-placeholder-val=\"{{false}}\"><p class=\"err\">電話番号を、数字10〜11けたで入れてください（ハイフンはあってもなくても大丈夫です）</p></sc-if></div>\n<div><label for=\"cs\">チャイルドシート<small class=\"opt\">任意</small></label><select id=\"cs\" onChange=\"{{setCs}}\"><option value=\"\">いらない</option><option value=\"baby\">乳児用</option><option value=\"kids\">幼児用</option></select></div>\n<button class=\"btn\" type=\"submit\" data-track=\"cta_click\" data-label=\"book\">この日時で試乗を予約する</button>\n<p class=\"priv\">いただいた情報は、試乗のご連絡だけに使います。</p>\n</form>\n</sc-if>\n<sc-if value=\"{{sent}}\" hint-placeholder-val=\"{{false}}\"><div class=\"done\" role=\"status\">これは制作サンプルです。<p>入力内容はどこにも送信されていません。本番では、ここで予約が完了し、確認のメールやSMSが届く流れになります。</p></div></sc-if>\n</div>\n</div>\n</section>\n\n<section id=\"shop\" class=\"sec shop\">\n<div class=\"wrap\">\n<p class=\"eb rv\">SHOP</p>\n<h2 class=\"h2 rv\">みなと店で、<br class=\"sp\" />お待ちしています</h2>\n<div class=\"shp\">\n<figure class=\"rv\"><img src=\"/assets/img/samples/dealer/dl_showroom.webp\" alt=\"キッズスペースのある、明るい商談スペース\" width=\"1009\" height=\"672\" loading=\"lazy\" decoding=\"async\" /><figcaption>キッズスペースのある商談スペース（写真はAIで作成したイメージです）</figcaption></figure>\n<div class=\"staff rv\"><img src=\"/assets/img/samples/dealer/dl_staff.webp\" alt=\"ネイビーのジャケットを着た男性スタッフ\" width=\"582\" height=\"726\" loading=\"lazy\" decoding=\"async\" /><div class=\"tx\"><p class=\"k\">試乗の担当</p><p class=\"nm\">森 健太<small>架空のスタッフです</small></p><p class=\"q\">乗り心地は、家族で乗ってみるのがいちばんです。チャイルドシートも用意してお待ちしています。</p></div></div>\n</div>\n<div class=\"shg\">\n<div class=\"map rv\"><svg viewBox=\"0 0 560 360\" role=\"img\" aria-label=\"駅からお店までの道のりを示した簡単な地図\"><rect width=\"560\" height=\"360\" fill=\"#eef3f6\"></rect><path d=\"M0 250 H560\" stroke=\"#fff\" stroke-width=\"28\"></path><path d=\"M380 0 V360\" stroke=\"#fff\" stroke-width=\"22\"></path><path d=\"M0 110 H560\" stroke=\"#fff\" stroke-width=\"14\"></path><rect x=\"40\" y=\"40\" width=\"120\" height=\"50\" rx=\"8\" fill=\"#d9e8f5\"></rect><text x=\"100\" y=\"72\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#0e2238\">みなと駅</text><path class=\"route\" d=\"M100 92 V250 H380 V170\" fill=\"none\" stroke=\"#ff7a2f\" stroke-width=\"5\" stroke-linecap=\"round\"></path><g class=\"pin2\"><path d=\"M380 168 c-16 0 -26 -12 -26 -26 c0 -16 12 -26 26 -26 s26 10 26 26 c0 14 -10 26 -26 26 z\" fill=\"#0e2238\"></path><circle cx=\"380\" cy=\"142\" r=\"9\" fill=\"#ff7a2f\"></circle></g><rect x=\"410\" y=\"128\" width=\"130\" height=\"40\" rx=\"8\" fill=\"#fff\"></rect><text x=\"475\" y=\"154\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#0e2238\">ひなたモータース</text><text x=\"230\" y=\"240\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#506070\">徒歩7分</text></svg></div>\n<dl class=\"shl rv\">\n<div><dt>住所</dt><dd>○○県○○市みなと町1-2-3<span class=\"nw\">（架空）</span></dd></div>\n<div><dt>営業時間</dt><dd>10:00〜18:00（水曜定休）</dd></div>\n<div><dt>駐車場</dt><dd>12台</dd></div>\n<div><dt>店内</dt><dd><div class=\"fac\"><span>キッズスペース</span><span>授乳室</span><span>おむつ交換台</span><span>Wi-Fi</span></div></dd></div>\n</dl>\n</div>\n</div>\n</section>\n\n<section class=\"sec\">\n<div class=\"wrap\">\n<p class=\"eb rv\">FAQ</p>\n<h2 class=\"h2 rv\">よくある質問</h2>\n<div class=\"fql\"><sc-for list=\"{{faqs}}\" as=\"f\" hint-placeholder-count=\"4\"><div class=\"fqi\"><button class=\"fq\" type=\"button\" aria-expanded=\"{{f.exp}}\" onClick=\"{{f.toggle}}\"><b>Q</b><span>{{f.q}}</span><i aria-hidden=\"true\">{{f.sign}}</i></button><sc-if value=\"{{f.open}}\" hint-placeholder-val=\"{{false}}\"><p class=\"fqa\">{{f.a}}</p></sc-if></div></sc-for></div>\n</div>\n</section>\n\n<section class=\"sec last\">\n<div class=\"wrap\">\n<h2 class=\"h2\">まずは、<wbr />いつもの道で30分。</h2>\n<p>週末は混み合います。<br />空いている時間を先に<wbr />押さえておくと、<wbr />安心です。</p>\n<a class=\"btn\" href=\"#book\" style=\"margin-top: 24px\" data-track=\"cta_click\" data-label=\"last\">試乗の日時を選ぶ</a>\n</div>\n</section>\n\n<footer class=\"ft2\"><p>ひなたモータース みなと店（架空）／車名「HINATA」も架空のものです。<br />このページは、LP制作の見本として <a href=\"/samples/\">しんのWeb広告セカンドオピニオン</a> が作成しました。</p></footer>\n\n<div class=\"bar\"><p><b>新型HINATAの試乗</b>所要30分・予約は1分</p><a class=\"btn\" href=\"#book\" data-track=\"cta_click\" data-label=\"bar\">試乗を予約</a></div>\n\n</div>", props: {}, Component: Component });
})();
