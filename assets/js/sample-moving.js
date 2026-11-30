/*! sample-moving | ad-sheet.com */
(function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { picked: [true, true, false, true, false, true, false, false, false, false, false, false], box: 20, dist: 0, season: 0, step: 1, mo: '', pp: '', fr: '', to: '', nm: '', tel: '', err: false, sent: false, faq: 0, v3d: 'wait' };
  }

  componentDidMount() {
    if (window.__DC_SSR) return;
    const box = document.querySelector('.mv .tk3');
    if (!box) return;
    const cv = box.querySelector('canvas');
    const go = () => {
      try {
        if (!window.LP3D || !window.LP3D.ok()) throw new Error('no webgl');
        this._v = window.LP3D.moving(cv, { picked: this.state.picked, box: this.state.box, truck: this._ti || 0 });
        this._sig = this.sig();
        this.setState({ v3d: 'on' });
      } catch (e) { this.setState({ v3d: 'off' }); }
    };
    const load = () => {
      if (window.LP3D) { go(); return; }
      const sc = document.createElement('script');
      sc.src = '/assets/js/samples/lp3d.7a64b996.js';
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

  sig() { return this.state.picked.join(',') + '|' + this.state.box + '|' + (this._ti || 0); }

  componentDidUpdate() {
    if (!this._v) return;
    const g = this.sig();
    if (g !== this._sig) { this._sig = g; this._v.update({ picked: this.state.picked, box: this.state.box, truck: this._ti || 0 }); }
  }

  componentWillUnmount() {
    if (this._io) this._io.disconnect();
    if (this._v) this._v.dispose();
  }

  renderVals() {
    const s = this.state;
    const IT = [
      ['冷蔵庫', 'M12 4h16v32H12zM12 16h16M16 9v3M16 21v5', 6],
      ['洗濯機', 'M9 6h22v28H9zM9 12h22M20 23m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0', 5],
      ['ベッド', 'M4 30V12M4 22h32v8M36 30v-6M8 22v-5h10v5', 8],
      ['テレビ', 'M5 8h30v20H5zM14 34h12M20 28v6', 2],
      ['ソファ', 'M6 18v-6h28v6M4 18h32v10H4zM8 28v4M32 28v4', 6],
      ['食器棚', 'M9 4h22v32H9zM9 18h22M20 4v14M14 26h12', 6],
      ['机', 'M4 14h32M8 14v20M32 14v20M8 22h24', 3],
      ['本棚', 'M10 4h20v32H10zM10 12h20M10 20h20M10 28h20', 4],
      ['自転車', 'M10 28m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M30 28m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M10 28l7-12h9l4 12M17 16l-2-5h-3', 3],
      ['電子レンジ', 'M5 10h30v20H5zM9 14h16v12H9zM30 15v2M30 21v2', 1],
      ['エアコン', 'M5 10h30v12H5zM9 26l-2 6M20 26v6M31 26l2 6', 3],
      ['衣装ケース', 'M7 8h26v10H7zM7 22h26v10H7zM17 13h6M17 27h6', 2]
    ];
    const items = IT.map((it, i) => ({ t: it[0], d: it[1], on: s.picked[i] ? 'true' : 'false', toggle: () => { const a = this.state.picked.slice(); a[i] = !a[i]; this.setState({ picked: a }); } }));
    const pts = IT.reduce((a, it, i) => a + (s.picked[i] ? it[2] : 0), 0) + s.box * 0.25;
    const TR = [[12, '軽トラック', 'スタッフ1〜2名', 1], [26, '2tショート', 'スタッフ2名', 1.6], [40, '2tロング', 'スタッフ2〜3名', 2.1], [60, '3tトラック', 'スタッフ3名', 2.8], [999, '4tトラック', 'スタッフ3〜4名', 3.6]];
    const ti = TR.findIndex((t) => pts <= t[0]);
    this._ti = ti;
    const tr = TR[ti];
    const prevCap = ti === 0 ? 0 : TR[ti - 1][0];
    const cap = tr[0] === 999 ? 90 : tr[0];
    const load = Math.max(8, Math.min(100, Math.round(pts / cap * 100)));
    const D = [['同じ市内', '〜15km', 1], ['県内', '〜50km', 1.35], ['県外', '50km〜', 2.2]];
    const SE = [['通常期', '5〜2月', 1], ['やや混む', '2月末・5月', 1.15], ['繁忙期', '3〜4月', 1.5]];
    const baseLo = 22000 * tr[3] * D[s.dist][2] * SE[s.season][2];
    const r100 = (v) => Math.round(v / 1000) * 1000;
    const lo = r100(baseLo), hi = r100(baseLo * 1.45);
    const dists = D.map((d, i) => ({ t: d[0], s: d[1], on: s.dist === i ? 'true' : 'false', pick: () => this.setState({ dist: i }) }));
    const seasons = SE.map((d, i) => ({ t: d[0], s: d[1], on: s.season === i ? 'true' : 'false', pick: () => this.setState({ season: i }) }));
    const MH = [[1, 46, ''], [2, 60, ''], [3, 100, 'hi'], [4, 88, 'hi'], [5, 52, ''], [6, 34, 'lo'], [7, 38, 'lo'], [8, 44, ''], [9, 50, ''], [10, 40, 'lo'], [11, 32, 'lo'], [12, 48, '']];
    const months = MH.map((m) => ({ t: m[0] + '月', h: m[1], cls: m[2] }));

    const now = new Date();
    const moOpts = [];
    for (let i = 0; i < 6; i++) { const d = new Date(now.getFullYear(), now.getMonth() + i, 1); const v = d.getFullYear() + '-' + (d.getMonth() + 1); moOpts.push({ v: v, t: d.getFullYear() + '年' + (d.getMonth() + 1) + '月', sel: s.mo === v }); }
    const ppOpts = ['単身', '2人', '3〜4人', '5人以上'].map((t) => ({ v: t, t: t, sel: s.pp === t }));
    const PREF = ['北海道', '宮城県', '東京都', '神奈川県', '愛知県', '大阪府', '広島県', '福岡県', 'そのほか'];
    const frOpts = PREF.map((t) => ({ v: t, t: t, sel: s.fr === t }));
    const toOpts = PREF.map((t) => ({ v: t, t: t, sel: s.to === t }));
    const telOk = /^0\d{9,10}$/.test(s.tel.replace(/[‐－ー\-\s]/g, '').replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)));
    const ok = [s.mo && s.pp, s.fr && s.to, s.nm.trim() && telOk];
    const FQ = [
      ['見積もりのあとに、断っても大丈夫ですか？', 'はい。見積もりは無料で、ご契約いただかなくても費用はかかりません。'],
      ['追加料金がかかるのはどんなときですか？', '見積もりのときになかった荷物が増えた場合や、エレベーターのない建物で階段作業が必要な場合などです。見積もりの時点で、条件を書面でお伝えします。'],
      ['キャンセル料はかかりますか？', '引越し日の前々日・前日・当日のキャンセルは、標準引越運送約款に基づくキャンセル料がかかります。'],
      ['エアコンの取り外しもできますか？', 'オプションで承ります（別料金）。見積もりのときにお知らせください。']
    ];
    const faqs = FQ.map((f, i) => ({ q: f[0], a: f[1], open: s.faq === i, exp: s.faq === i ? 'true' : 'false', sign: s.faq === i ? '−' : '+', toggle: () => this.setState({ faq: this.state.faq === i ? -1 : i }) }));
    const step = s.step;
    return {
      items: items, boxN: s.box, setBox: (e) => this.setState({ box: Number(e.target.value) }),
      dists: dists, seasons: seasons,
      loadW: Math.round(192 * load / 100), loadPct: load, tkCls: 'tk3' + (s.v3d === 'on' ? ' on' : ''), truck: tr[1], crew: tr[2],
      priceRange: lo.toLocaleString('ja-JP') + '〜' + hi.toLocaleString('ja-JP'),
      cond: '平日・午前便・スタンダードプランの目安です。エレベーターの有無、階段作業、エアコンの取り外しなどで変わります。正式な金額は、訪問かオンラインのお見積もりでお伝えします。',
      months: months,
      step: step, stepPct: Math.round(step / 3 * 100), s1: !s.sent && step === 1, s2: !s.sent && step === 2, s3: !s.sent && step === 3,
      moOpts: moOpts, ppOpts: ppOpts, frOpts: frOpts, toOpts: toOpts,
      setMo: (e) => this.setState({ mo: e.target.value }), setPp: (e) => this.setState({ pp: e.target.value }), setFr: (e) => this.setState({ fr: e.target.value }), setTo: (e) => this.setState({ to: e.target.value }),
      nm: s.nm, tel: s.tel, setNm: (e) => this.setState({ nm: e.target.value }), setTel: (e) => this.setState({ tel: e.target.value }),
      err1: s.err && step === 1, err2: s.err && step === 2, err3: s.err && step === 3,
      sent: s.sent, showNav: !s.sent, canBack: step > 1,
      back: () => this.setState({ step: Math.max(1, this.state.step - 1), err: false }),
      nextLabel: step < 3 ? '次へ進む' : '無料で見積もりを依頼する', nextTrack: step < 3 ? 'form_next' : 'cta_click',
      next: () => { if (!ok[step - 1]) { this.setState({ err: true }); return; } if (step < 3) this.setState({ step: step + 1, err: false }); else this.setState({ sent: true, err: false }); },
      faqs: faqs
    };
  }
}
window.dcMount({ template: "<div class=\"mv\">\n\n<p class=\"smp\">制作サンプル（架空の引越会社です）<a href=\"/samples/\">サンプル一覧へ</a></p>\n\n<header class=\"hd\">\n<div class=\"hdin\">\n<a class=\"logo\" href=\"#top\" aria-label=\"ことり引越センター\">\n<svg width=\"38\" height=\"38\" viewBox=\"0 0 40 40\" aria-hidden=\"true\"><circle cx=\"20\" cy=\"20\" r=\"19\" fill=\"#1a7fd4\"></circle><path d=\"M10 24 C12 15 20 11 27 14 C30 15 32 13 33 12 C33 17 31 21 27 23 C23 28 15 29 10 24 Z\" fill=\"#fff\"></path><circle cx=\"25\" cy=\"17\" r=\"1.6\" fill=\"#152a43\"></circle><path d=\"M33 12 l4 -1 -3 3 z\" fill=\"#ffcc33\"></path></svg>\n<span><b>ことり引越センター</b><small>全国対応のお引越し</small></span>\n</a>\n<p class=\"tel\">お電話でも見積もりOK<b>0120-XXX-XXX</b></p>\n<a class=\"btn\" href=\"#estimate\" data-track=\"cta_click\" data-label=\"header\">無料見積もり</a>\n</div>\n</header>\n\n<section id=\"top\" class=\"fv\">\n<div class=\"wrap fvt\">\n<div class=\"fvtx\">\n<p class=\"eb\">単身から家族まで　全国対応</p>\n<h1 class=\"fvh\">引越し料金の<wbr />目安が、<br /><span class=\"y\">その場で</span>わかる。</h1>\n<p class=\"fvp\">荷物を選ぶだけで、<wbr />トラックの大きさと料金の目安を表示します。<wbr />見積もりは無料です。</p>\n<ul class=\"pills\"><li>見積もり無料</li><li>土日・祝日もOK</li><li>段ボールお届け</li></ul>\n<div class=\"fva\"><a class=\"btn\" href=\"#sim\" data-track=\"cta_click\" data-label=\"fv\">料金の目安を見てみる</a><a class=\"btn bl\" href=\"#estimate\" data-track=\"cta_click\" data-label=\"fv2\">見積もりを依頼する</a></div>\n</div>\n<div class=\"fvph\"><div class=\"ph\"><img src=\"/assets/img/samples/moving/mv_staff.webp\" alt=\"水色のポロシャツのスタッフが、新しい部屋に段ボールを運び入れている様子\" width=\"1009\" height=\"672\" fetchpriority=\"high\" /></div><p class=\"tag1\"><b>見積もり無料</b>訪問・オンライン</p><p class=\"tag2\"><b>土日・祝日も</b>作業できます</p><p class=\"cap\">写真はAIで作成したイメージです</p></div>\n</div>\n<div class=\"city\" aria-hidden=\"true\">\n<svg viewBox=\"0 0 1200 240\" preserveAspectRatio=\"xMidYMax slice\"><g class=\"sky\"><g fill=\"#fff\" opacity=\".9\"><ellipse cx=\"150\" cy=\"50\" rx=\"60\" ry=\"18\"></ellipse><ellipse cx=\"520\" cy=\"34\" rx=\"80\" ry=\"20\"></ellipse><ellipse cx=\"900\" cy=\"60\" rx=\"70\" ry=\"18\"></ellipse><ellipse cx=\"1350\" cy=\"50\" rx=\"60\" ry=\"18\"></ellipse><ellipse cx=\"1720\" cy=\"34\" rx=\"80\" ry=\"20\"></ellipse><ellipse cx=\"2100\" cy=\"60\" rx=\"70\" ry=\"18\"></ellipse></g></g><g fill=\"#b9d6ee\"><rect x=\"40\" y=\"110\" width=\"90\" height=\"100\"></rect><rect x=\"150\" y=\"70\" width=\"70\" height=\"140\"></rect><rect x=\"240\" y=\"120\" width=\"110\" height=\"90\"></rect><rect x=\"380\" y=\"90\" width=\"60\" height=\"120\"></rect><rect x=\"470\" y=\"130\" width=\"120\" height=\"80\"></rect><rect x=\"620\" y=\"60\" width=\"80\" height=\"150\"></rect><rect x=\"730\" y=\"110\" width=\"100\" height=\"100\"></rect><rect x=\"860\" y=\"80\" width=\"70\" height=\"130\"></rect><rect x=\"960\" y=\"120\" width=\"120\" height=\"90\"></rect><rect x=\"1100\" y=\"96\" width=\"80\" height=\"114\"></rect></g><g fill=\"#e2eef8\"><rect x=\"160\" y=\"84\" width=\"12\" height=\"12\"></rect><rect x=\"184\" y=\"84\" width=\"12\" height=\"12\"></rect><rect x=\"160\" y=\"108\" width=\"12\" height=\"12\"></rect><rect x=\"634\" y=\"76\" width=\"12\" height=\"12\"></rect><rect x=\"660\" y=\"76\" width=\"12\" height=\"12\"></rect><rect x=\"634\" y=\"100\" width=\"12\" height=\"12\"></rect><rect x=\"872\" y=\"96\" width=\"12\" height=\"12\"></rect><rect x=\"896\" y=\"96\" width=\"12\" height=\"12\"></rect></g></svg>\n<div class=\"ground\"></div>\n<div class=\"truck\"><svg viewBox=\"0 0 220 110\"><g class=\"bump\"><rect x=\"4\" y=\"14\" width=\"140\" height=\"70\" rx=\"8\" fill=\"#fff\" stroke=\"#152a43\" stroke-width=\"3\"></rect><path d=\"M30 46 C34 36 44 32 52 36 C55 37 57 35 58 34 C58 39 56 42 52 44 C48 50 38 51 30 46 Z\" fill=\"#1a7fd4\"></path><text x=\"96\" y=\"56\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#152a43\" font-family=\"M PLUS Rounded 1c, sans-serif\">ことり</text><path d=\"M144 34 H182 L210 60 V84 H144 Z\" fill=\"#1a7fd4\" stroke=\"#152a43\" stroke-width=\"3\" stroke-linejoin=\"round\"></path><path d=\"M154 42 H178 L198 60 H154 Z\" fill=\"#d9eefc\"></path></g><g class=\"wh\"><circle cx=\"44\" cy=\"88\" r=\"14\" fill=\"#152a43\"></circle><circle cx=\"44\" cy=\"88\" r=\"5\" fill=\"#fff\"></circle><rect x=\"42\" y=\"76\" width=\"4\" height=\"8\" fill=\"#fff\"></rect></g><g class=\"wh\"><circle cx=\"176\" cy=\"88\" r=\"14\" fill=\"#152a43\"></circle><circle cx=\"176\" cy=\"88\" r=\"5\" fill=\"#fff\"></circle><rect x=\"174\" y=\"76\" width=\"4\" height=\"8\" fill=\"#fff\"></rect></g></svg></div>\n</div>\n</section>\n\n<section id=\"sim\" class=\"sec sim\">\n<div class=\"wrap\">\n<p class=\"eb rv\">料金シミュレーター</p>\n<h2 class=\"h2 rv\">運ぶ荷物を、<br class=\"sp\" />タップしてください。</h2>\n<p class=\"lead rv\">大きな家具・家電を選んで、<wbr />段ボールの数と距離を合わせると、<wbr />トラックと料金の目安が出ます。</p>\n<div class=\"simg\">\n<div class=\"rv\">\n<div class=\"items\"><sc-for list=\"{{items}}\" as=\"it\" hint-placeholder-count=\"12\"><button class=\"it\" type=\"button\" aria-pressed=\"{{it.on}}\" onClick=\"{{it.toggle}}\"><svg viewBox=\"0 0 40 40\" aria-hidden=\"true\"><path d=\"{{it.d}}\" fill=\"none\" stroke=\"#152a43\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>{{it.t}}</button></sc-for></div>\n<div class=\"boxes\"><label for=\"bx\">段ボール<span>{{boxN}}箱</span></label><input id=\"bx\" class=\"rng\" type=\"range\" min=\"0\" max=\"80\" step=\"5\" value=\"{{boxN}}\" onInput=\"{{setBox}}\" /></div>\n<p class=\"lb\">運ぶ距離</p>\n<div class=\"seg\"><sc-for list=\"{{dists}}\" as=\"o\" hint-placeholder-count=\"3\"><button type=\"button\" aria-pressed=\"{{o.on}}\" onClick=\"{{o.pick}}\">{{o.t}}<small>{{o.s}}</small></button></sc-for></div>\n<p class=\"lb\">引越しの時期</p>\n<div class=\"seg\"><sc-for list=\"{{seasons}}\" as=\"o\" hint-placeholder-count=\"3\"><button type=\"button\" aria-pressed=\"{{o.on}}\" onClick=\"{{o.pick}}\">{{o.t}}<small>{{o.s}}</small></button></sc-for></div>\n</div>\n<div class=\"out rv\" aria-live=\"polite\">\n<p class=\"k\">あなたの荷物に合うトラック</p>\n<div class=\"{{tkCls}}\"><img class=\"pst\" src=\"/assets/img/samples/moving/truck_poster.webp\" alt=\"\" width=\"900\" height=\"640\" loading=\"lazy\" decoding=\"async\" /><canvas role=\"img\" aria-label=\"選んだ荷物を荷台に積んだトラックの3D\"></canvas><p class=\"drag3\">ドラッグで回せます</p></div>\n<div class=\"lbar\"><span>荷台の使い方（目安）</span><b>{{loadPct}}%</b><i><em style=\"width: {{loadPct}}%\"></em></i></div>\n<p class=\"tname\">{{truck}}<small>{{crew}}</small></p>\n<div class=\"pr\"><p class=\"k\">料金の目安（税込）</p><p class=\"v\">{{priceRange}}<small> 円</small></p></div>\n<p class=\"cnd\">{{cond}}</p>\n<a class=\"btn\" href=\"#estimate\" data-track=\"cta_click\" data-label=\"sim\">この内容で見積もりを依頼</a>\n</div>\n</div>\n</div>\n</section>\n\n<section class=\"sec\" style=\"padding-top: 0\">\n<div class=\"wrap\">\n<p class=\"eb rv\">時期のめやす</p>\n<h2 class=\"h2 rv\">3月・4月は、<br class=\"sp\" />早めの予約がおすすめ</h2>\n<p class=\"lead rv\">新生活が始まる時期は予約が集中し、<wbr />料金も上がりやすくなります。</p>\n<div class=\"cal rv\">\n<div class=\"bars\"><sc-for list=\"{{months}}\" as=\"m\" hint-placeholder-count=\"12\"><div><i class=\"{{m.cls}}\" style=\"height: {{m.h}}%\"></i><span>{{m.t}}</span></div></sc-for></div>\n<div class=\"leg\"><span><i style=\"background: #e8513d\"></i>とても混み合う</span><span><i style=\"background: #f0b400\"></i>やや混み合う</span><span><i style=\"background: #7cc0ef\"></i>予約が取りやすい</span></div>\n<p class=\"note\">※一般的な傾向をまとめた目安です。地域や曜日によって変わります。</p>\n</div>\n</div>\n</section>\n\n<section class=\"sec\" style=\"background: #f5f8fb\">\n<div class=\"wrap\">\n<p class=\"eb rv\">プラン</p>\n<h2 class=\"h2 rv\">どこまで任せるかで、<br class=\"sp\" />選べる3つのプラン</h2>\n<div class=\"plans\">\n<article class=\"pl rv\"><h3>節約プラン</h3><p class=\"who\">荷造りも荷ほどきも自分で</p><ul class=\"jobs\"><li><span>荷造り</span><b class=\"u\">お客様</b></li><li><span>運搬・家具の設置</span><b>スタッフ</b></li><li><span>荷ほどき</span><b class=\"u\">お客様</b></li></ul></article>\n<article class=\"pl rec rv\"><p class=\"tag\">おすすめ</p><h3>スタンダードプラン</h3><p class=\"who\">割れ物の梱包だけおまかせ</p><ul class=\"jobs\"><li><span>荷造り（食器・割れ物）</span><b>スタッフ</b></li><li><span>運搬・家具の設置</span><b>スタッフ</b></li><li><span>荷ほどき</span><b class=\"u\">お客様</b></li></ul></article>\n<article class=\"pl rv\"><h3>おまかせプラン</h3><p class=\"who\">荷造りから荷ほどきまで全部</p><ul class=\"jobs\"><li><span>荷造り</span><b>スタッフ</b></li><li><span>運搬・家具の設置</span><b>スタッフ</b></li><li><span>荷ほどき・収納</span><b>スタッフ</b></li></ul></article>\n</div>\n</div>\n</section>\n\n<section class=\"sec\">\n<div class=\"wrap\">\n<p class=\"eb rv\">ご依頼の流れ</p>\n<h2 class=\"h2 rv\">見積もりから当日まで</h2>\n<ol class=\"flow\" style=\"padding: 0\">\n<li class=\"rv\"><h3>Webで依頼</h3><p>この下のフォームから。<wbr />1分ほどで終わります。</p></li>\n<li class=\"rv\"><h3>お見積もり</h3><p>訪問か、<wbr />スマホのビデオ通話で荷物を確認します。</p></li>\n<li class=\"rv\"><h3>段ボールお届け</h3><p>ご契約後、<wbr />段ボールとテープをお届けします。</p></li>\n<li class=\"rv\"><h3>引越し当日</h3><p>家具の設置まで、<wbr />スタッフが行います。</p></li>\n</ol>\n</div>\n</section>\n\n<section class=\"fam\">\n<img src=\"/assets/img/samples/moving/mv_family.webp\" alt=\"新居のリビングで、段ボールを開けながら笑う家族\" width=\"1009\" height=\"672\" loading=\"lazy\" decoding=\"async\" />\n<div class=\"wrap\"><p class=\"eb\">NEW LIFE</p><h2>新しい暮らしを、<br />気持ちよく。</h2><p class=\"t\">家具の設置まで、スタッフが行います。<wbr />荷ほどきから始められます。</p></div>\n<p class=\"cap\">写真はAIで作成したイメージです</p>\n</section>\n\n<section id=\"estimate\" class=\"sec est\">\n<div class=\"wrap\">\n<p class=\"eb rv\">無料見積もり</p>\n<h2 class=\"h2 rv\">かんたん3ステップで、<br class=\"sp\" />見積もりを依頼</h2>\n<div class=\"ef rv\">\n<div class=\"prog\"><div class=\"tr\"><i style=\"width: {{stepPct}}%\"></i></div><b>{{step}} / 3</b></div>\n<sc-if value=\"{{s1}}\" hint-placeholder-val=\"{{true}}\">\n<h3 class=\"stt\">引越しの時期と人数</h3>\n<div class=\"fld two\"><div><label for=\"mo\">引越し予定<small>必須</small></label><select id=\"mo\" onChange=\"{{setMo}}\"><option value=\"\">選択</option><sc-for list=\"{{moOpts}}\" as=\"o\" hint-placeholder-count=\"6\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.t}}</option></sc-for></select></div><div><label for=\"pp\">人数<small>必須</small></label><select id=\"pp\" onChange=\"{{setPp}}\"><option value=\"\">選択</option><sc-for list=\"{{ppOpts}}\" as=\"o\" hint-placeholder-count=\"4\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.t}}</option></sc-for></select></div></div>\n<sc-if value=\"{{err1}}\" hint-placeholder-val=\"{{false}}\"><p class=\"err\">引越し予定と人数を選んでください</p></sc-if>\n</sc-if>\n<sc-if value=\"{{s2}}\" hint-placeholder-val=\"{{false}}\">\n<h3 class=\"stt\">今の住まいと、新しい住まい</h3>\n<div class=\"fld two\"><div><label for=\"fr\">今の都道府県<small>必須</small></label><select id=\"fr\" onChange=\"{{setFr}}\"><option value=\"\">選択</option><sc-for list=\"{{frOpts}}\" as=\"o\" hint-placeholder-count=\"8\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.t}}</option></sc-for></select></div><div><label for=\"to\">新しい都道府県<small>必須</small></label><select id=\"to\" onChange=\"{{setTo}}\"><option value=\"\">選択</option><sc-for list=\"{{toOpts}}\" as=\"o\" hint-placeholder-count=\"8\"><option value=\"{{o.v}}\" selected=\"{{o.sel}}\">{{o.t}}</option></sc-for></select></div></div>\n<sc-if value=\"{{err2}}\" hint-placeholder-val=\"{{false}}\"><p class=\"err\">今の都道府県と、新しい都道府県を選んでください</p></sc-if>\n</sc-if>\n<sc-if value=\"{{s3}}\" hint-placeholder-val=\"{{false}}\">\n<h3 class=\"stt\">ご連絡先</h3>\n<div class=\"fld\"><label for=\"enm\">お名前<small>必須</small></label><input id=\"enm\" type=\"text\" autocomplete=\"name\" value=\"{{nm}}\" onInput=\"{{setNm}}\" /></div>\n<div class=\"fld\"><label for=\"etel\">電話番号<small>必須</small></label><input id=\"etel\" type=\"tel\" autocomplete=\"tel\" inputmode=\"tel\" value=\"{{tel}}\" onInput=\"{{setTel}}\" /></div>\n<sc-if value=\"{{err3}}\" hint-placeholder-val=\"{{false}}\"><p class=\"err\">お名前と、電話番号（数字10〜11けた）を入れてください</p></sc-if>\n<p class=\"note\">いただいた情報は、お見積もりのご連絡だけに使います。営業のお電話はしません。</p>\n</sc-if>\n<sc-if value=\"{{sent}}\" hint-placeholder-val=\"{{false}}\"><div class=\"done\" role=\"status\">これは制作サンプルです。<p>入力内容はどこにも送信されていません。本番では、ここで見積もりの依頼が完了します。</p></div></sc-if>\n<sc-if value=\"{{showNav}}\" hint-placeholder-val=\"{{true}}\"><div class=\"navb\"><sc-if value=\"{{canBack}}\" hint-placeholder-val=\"{{false}}\"><button class=\"back\" type=\"button\" onClick=\"{{back}}\">戻る</button></sc-if><button class=\"btn bl\" type=\"button\" onClick=\"{{next}}\" data-track=\"{{nextTrack}}\">{{nextLabel}}</button></div></sc-if>\n</div>\n</div>\n</section>\n\n<section class=\"sec\" style=\"padding-top: 0\">\n<div class=\"wrap\">\n<p class=\"eb rv\">よくある質問</p>\n<h2 class=\"h2 rv\">気になることQ&amp;A</h2>\n<div class=\"fql\"><sc-for list=\"{{faqs}}\" as=\"f\" hint-placeholder-count=\"4\"><div class=\"fqi\"><button class=\"fq\" type=\"button\" aria-expanded=\"{{f.exp}}\" onClick=\"{{f.toggle}}\"><b>Q</b><span>{{f.q}}</span><i aria-hidden=\"true\">{{f.sign}}</i></button><sc-if value=\"{{f.open}}\" hint-placeholder-val=\"{{false}}\"><p class=\"fqa\">{{f.a}}</p></sc-if></div></sc-for></div>\n<dl class=\"co rv\">\n<div><dt>会社名</dt><dd>ことり引越センター株式会社<span class=\"nw\">（架空）</span></dd></div>\n<div><dt>許可</dt><dd>一般貨物自動車運送事業（本番では許可番号を記載します）</dd></div>\n<div><dt>約款</dt><dd>標準引越運送約款に基づいてお引き受けします</dd></div>\n</dl>\n</div>\n</section>\n\n<footer class=\"ft\"><p>ことり引越センターは架空の会社です。料金・内容は制作サンプル用の例です。<br />このページは、LP制作の見本として <a href=\"/samples/\">しんのWeb広告セカンドオピニオン</a> が作成しました。</p></footer>\n\n<div class=\"bar\"><p><b>見積もりは無料</b>入力は1分ほど</p><a class=\"btn\" href=\"#estimate\" data-track=\"cta_click\" data-label=\"bar\">見積もりを依頼</a></div>\n\n</div>", props: {}, Component: Component });
})();
