/*! sample-ec | ad-sheet.com */
(function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { spot: -1, gait: false, v3d: 'wait', len: 255, size: 1, col: 0, set: 0, qty: 1, confirm: false, done: false, faq: 0 };
  }

  componentDidMount() {
    if (window.__DC_SSR) return;
    const box = document.querySelector('.ec .ins3');
    if (!box) return;
    const cv = box.querySelector('canvas');
    const go = () => {
      try {
        if (!window.LP3D || !window.LP3D.ok()) throw new Error('no webgl');
        this._v = window.LP3D.ec(cv);
        if (this.state.spot >= 0) this._v.focus(this.state.spot);
        this.setState({ v3d: 'on' });
      } catch (e) { this.setState({ v3d: 'off' }); }
    };
    const load = () => {
      if (window.LP3D) { go(); return; }
      const sc = document.createElement('script');
      sc.src = '/assets/js/samples/lp3d.dbe429c1.js';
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
    const F = [
      [50, 66, 'ヒールカップ', '深めのカップが、着地したときのかかとのぶれを受け止めます。'],
      [50, 42, 'アーチサポート', '土ふまずの形に沿って、体重が内側へ流れすぎないように支えます。'],
      [50, 18, '曲がりやすいつま先', 'つま先側は薄く、指の付け根でしなるので、蹴り出しをじゃましません。'],
      [78, 30, 'カットライン', '裏のガイド線に合わせて、はさみでシューズの形に合わせられます。']
    ];
    const spots = F.map((f, i) => ({ n: i + 1, x: f[0], y: f[1], t: f[2], on: s.spot === i && !s.gait ? 'true' : 'false', pick: () => { const v = this.state.spot === i && !this.state.gait ? -1 : i; this.setState({ spot: v, gait: false }); if (this._v) this._v.focus(v); } }));
    const fi = s.spot >= 0 ? F[s.spot] : null;
    const SZ = [['S', 220, 240], ['M', 245, 260], ['L', 265, 280], ['XL', 285, 295]];
    const rec = SZ.find((z) => s.len >= z[1] && s.len <= z[2]) || SZ[1];
    const cm = (v) => (v / 10).toFixed(1).replace('.0', '');
    const sizes = SZ.map((z, i) => ({ t: z[0] + '（' + cm(z[1]) + '〜' + cm(z[2]) + '）', on: s.size === i ? 'true' : 'false', pick: () => this.setState({ size: i }) }));
    const COLS = [['ブラック', '#14171b'], ['ライム', '#9bd400']];
    const cols = COLS.map((c, i) => ({ t: c[0], hex: c[1], on: s.col === i ? 'true' : 'false', pick: () => this.setState({ col: i }) }));
    const SETS = [['1足', '', 4980, 1], ['2足セット', '1足あたり4,480円', 8960, 2]];
    const sets = SETS.map((t, i) => ({ t: t[0], s: t[1], on: s.set === i ? 'true' : 'false', pick: () => this.setState({ set: i }) }));
    const sub = SETS[s.set][2] * s.qty;
    const shipFee = sub >= 8000 ? 0 : 550;
    const fmt = (v) => v.toLocaleString('ja-JP');
    const FQ = [
      ['どのシューズにも入りますか？', 'もとの中敷きを外して入れ替えるタイプです。中敷きが外せないシューズには使えません。'],
      ['サイズが合わなかったら？', '未カットであれば、到着から30日以内に返品できます（返送料はお客様負担）。'],
      ['洗えますか？', '手洗いで、陰干ししてください。洗濯機・乾燥機は使えません。'],
      ['どのくらいで交換するのがいいですか？', '走る距離によりますが、クッションのへたりを感じたら交換の目安です。']
    ];
    const faqs = FQ.map((f, i) => ({ q: f[0], a: f[1], open: s.faq === i, exp: s.faq === i ? 'true' : 'false', sign: s.faq === i ? '−' : '+', toggle: () => this.setState({ faq: this.state.faq === i ? -1 : i }) }));
    return {
      spots: spots, fNo: s.gait ? 'GAIT' : (fi ? '0' + (s.spot + 1) : '3D'), fTitle: s.gait ? '着地の流れ' : (fi ? fi[2] : '4つの層を、分けて見る'), fText: s.gait ? 'かかとで着地して、足の外側から前へ、最後に親指の付け根で蹴り出す。走るときに足裏で体重が移っていく様子を、色の濃さで示しています。' : (fi ? fi[3] : 'ベース、ヒールカップとアーチ、ジェルのクッション、表面の生地。上の4つのボタンで、それぞれの場所を光らせて見られます。'),
      insCls: 'ins3' + (s.v3d === 'on' ? ' on' : ''), gaitOn: s.gait ? 'true' : 'false', gaitLabel: s.gait ? '分解の表示に戻す' : '着地の流れを見る',
      gaitNote: s.gait ? '一般的な着地の流れのイメージです。走り方や足の形によって変わります。' : '図はイメージです。',
      toggleGait: () => { const g = !this.state.gait; this.setState({ gait: g, spot: -1 }); if (this._v) this._v.gait(g); },
      len: s.len, lenS: cm(s.len), setLen: (e) => { const v = Number(e.target.value); const i = SZ.findIndex((z) => v >= z[1] && v <= z[2]); this.setState({ len: v, size: i < 0 ? this.state.size : i }); },
      barW: 30 + Math.round(350 * (s.len - 220) / 75), szRec: rec[0], szRange: '足長 ' + cm(rec[1]) + '〜' + cm(rec[2]) + 'cm 向け',
      sizes: sizes, cols: cols, sets: sets, qty: s.qty,
      qDown: () => this.setState({ qty: Math.max(1, this.state.qty - 1) }), qUp: () => this.setState({ qty: Math.min(5, this.state.qty + 1) }),
      bodyFill: s.col === 0 ? '#14171b' : '#5d7d12',
      subtotal: fmt(sub), ship: shipFee === 0 ? '無料' : fmt(shipFee) + '円', total: fmt(sub + shipFee),
      szT: SZ[s.size][0] + 'サイズ', colT: COLS[s.col][0], setT: SETS[s.set][0],
      confirm: s.confirm, done: s.done,
      openConfirm: () => this.setState({ confirm: true, done: false }), closeConfirm: () => this.setState({ confirm: false }), placeOrder: () => this.setState({ confirm: false, done: true }),
      faqs: faqs
    };
  }
}
window.dcMount({ template: "<div class=\"ec\">\n\n<p class=\"smp\">制作サンプル（架空のブランド・架空の商品です）<a href=\"/samples/\">サンプル一覧へ</a></p>\n\n<header class=\"hd\">\n<div class=\"hdin\">\n<a class=\"logo bc\" href=\"#top\"><i></i>AOBA RUN</a>\n<nav class=\"nav\" aria-label=\"ページ内リンク\"><a href=\"#func\">機能</a><a href=\"#compare\">モデル比較</a><a href=\"#size\">サイズ</a><a href=\"#buy\">購入</a></nav>\n<a class=\"btn\" href=\"#buy\" data-track=\"cta_click\" data-label=\"header\">購入する</a>\n</div>\n</header>\n\n<section id=\"top\" class=\"fv\">\n<div class=\"wrap fvg\">\n<div>\n<p class=\"kick\"><b>NEW</b>ランニング用インソール</p>\n<h1 class=\"fvh\">着地のぐらつきを、<br /><span class=\"hl\">足裏から</span>支える。</h1>\n<p class=\"pname bc\">FOOTFRAME<small>フットフレーム</small></p>\n<p class=\"fvp\">かかとを包むカップと、<wbr />土ふまずを支えるアーチで、<br class=\"pc\" />いつものシューズに入れるだけ。</p>\n<p class=\"price\"><span class=\"bc\">4,980</span><small>円</small><span class=\"tx\">（税込・送料別）</span></p>\n<ul class=\"perks\"><li>30日間 返品OK</li><li>4サイズ・2色</li><li>はさみでカットして調整</li></ul>\n<div class=\"fva\"><a class=\"btn\" href=\"#buy\" data-track=\"cta_click\" data-label=\"fv\">サイズを選んで購入する</a><a class=\"btn gh\" href=\"#size\">サイズを診断する</a></div>\n</div>\n<div class=\"fvv\">\n<div class=\"pshot\"><img src=\"/assets/img/samples/ec/ec_insole.webp\" alt=\"黒い生地にライムグリーンのパーツがついた、左右一対のインソール\" width=\"726\" height=\"726\" fetchpriority=\"high\" /><span class=\"ring\" aria-hidden=\"true\"></span></div>\n<p class=\"lbl a\"><b>01</b>ヒールカップ</p><p class=\"lbl b\"><b>02</b>アーチサポート</p><p class=\"lbl c\"><b>03</b>ジェルのクッション</p>\n<p class=\"pcap\">写真はAIで作成したイメージです</p>\n</div>\n</div>\n</section>\n\n<section id=\"func\" class=\"sec fn\">\n<div class=\"wrap\">\n<p class=\"eb rv\">FUNCTION</p>\n<h2 class=\"h2 rv\">4つの層で、<br class=\"sp\" />足裏を整える。</h2>\n<p class=\"lead rv\">押した場所の層が光ります。<wbr />ドラッグで、裏返して見ることもできます。</p>\n<div class=\"fng\">\n<div class=\"{{insCls}}\"><img class=\"pst\" src=\"/assets/img/samples/ec/ins_poster.webp\" alt=\"\" width=\"960\" height=\"720\" loading=\"lazy\" decoding=\"async\" /><canvas role=\"img\" aria-label=\"インソールを4つの層に分けた3Dモデル\"></canvas><p class=\"drag4\">DRAG TO ROTATE</p></div>\n<div class=\"fpanel rv\" aria-live=\"polite\">\n<div class=\"fbtn\" role=\"group\" aria-label=\"見たい場所を選ぶ\"><sc-for list=\"{{spots}}\" as=\"p\" hint-placeholder-count=\"4\"><button type=\"button\" aria-pressed=\"{{p.on}}\" onClick=\"{{p.pick}}\"><b class=\"bc\">0{{p.n}}</b>{{p.t}}</button></sc-for></div>\n<p class=\"no bc\">{{fNo}}</p><h3>{{fTitle}}</h3><p>{{fText}}</p>\n<button class=\"gbtn\" type=\"button\" aria-pressed=\"{{gaitOn}}\" onClick=\"{{toggleGait}}\"><span class=\"dt\"></span>{{gaitLabel}}</button>\n<p class=\"note\">{{gaitNote}}</p>\n</div>\n</div>\n</div>\n</section>\n\n<section class=\"run\">\n<img src=\"/assets/img/samples/ec/ec_run.webp\" alt=\"夜明け前の街を走るランナーの足元\" width=\"1345\" height=\"896\" loading=\"lazy\" decoding=\"async\" />\n<div class=\"wrap\"><p class=\"eb\">EVERY MORNING</p><h2>いつもの道を、<br />いつものシューズで。</h2><p class=\"t\">今のシューズの中敷きと入れ替えるだけ。<wbr />買い替えなくても始められます。</p></div>\n<p class=\"cap\">写真はAIで作成したイメージです</p>\n</section>\n\n<section class=\"sec\">\n<div class=\"wrap\">\n<p class=\"eb rv\">HOW IT WORKS</p>\n<h2 class=\"h2 rv\">走るとき、<wbr />体重はこう移る。</h2>\n<p class=\"lead rv\">着地から蹴り出しまで、<wbr />足裏で体重が移っていく様子のイメージです。</p>\n<div class=\"gaitw\"><div class=\"rph rv\"><img src=\"/assets/img/samples/ec/ec_runner.webp\" alt=\"川沿いを走る女性ランナー\" width=\"582\" height=\"726\" loading=\"lazy\" decoding=\"async\" /><p>写真はAIで作成したイメージです</p></div>\n<div class=\"gait\">\n<div class=\"gc rv\"><svg viewBox=\"0 0 140 260\" aria-hidden=\"true\"><path d=\"M70 6 C106 6 120 44 116 96 C112 140 106 160 108 206 C110 240 98 254 70 254 C42 254 30 240 32 206 C34 160 28 140 24 96 C20 44 34 6 70 6 Z\" fill=\"#1f242b\"></path><ellipse class=\"heat\" cx=\"70\" cy=\"214\" rx=\"30\" ry=\"30\" fill=\"#c8ff3d\"></ellipse></svg><h3>1　着地</h3><p>かかとから着地。<wbr />ヒールカップが、<wbr />かかとのぶれを受け止めます。</p></div>\n<div class=\"gc rv\"><svg viewBox=\"0 0 140 260\" aria-hidden=\"true\"><path d=\"M70 6 C106 6 120 44 116 96 C112 140 106 160 108 206 C110 240 98 254 70 254 C42 254 30 240 32 206 C34 160 28 140 24 96 C20 44 34 6 70 6 Z\" fill=\"#1f242b\"></path><ellipse class=\"heat h2\" cx=\"78\" cy=\"140\" rx=\"26\" ry=\"44\" fill=\"#c8ff3d\"></ellipse></svg><h3>2　体重が乗る</h3><p>足の外側から中央へ。<wbr />アーチが土ふまずを支えます。</p></div>\n<div class=\"gc rv\"><svg viewBox=\"0 0 140 260\" aria-hidden=\"true\"><path d=\"M70 6 C106 6 120 44 116 96 C112 140 106 160 108 206 C110 240 98 254 70 254 C42 254 30 240 32 206 C34 160 28 140 24 96 C20 44 34 6 70 6 Z\" fill=\"#1f242b\"></path><ellipse class=\"heat h3\" cx=\"62\" cy=\"54\" rx=\"34\" ry=\"28\" fill=\"#c8ff3d\"></ellipse></svg><h3>3　蹴り出し</h3><p>指の付け根で蹴り出し。<wbr />つま先側は薄く、<wbr />曲がりやすい作りです。</p></div>\n</div>\n</div>\n<p class=\"note\">※図はイメージです。走り方や足の形によって異なります。</p>\n</div>\n</section>\n\n<section class=\"sec\" style=\"padding-top: 0\">\n<div class=\"wrap\">\n<p class=\"eb rv\">VOICE ・ DATA</p>\n<h2 class=\"h2 rv\">お客様の声と、<wbr />試験データ</h2>\n<div class=\"slots\">\n<div class=\"slot rv\"><b>お客様の声（素材待ち）</b>実際にいただいたレビューを、掲載の許可をいただいたうえで載せる枠です。</div>\n<div class=\"slot rv\"><b>評価の内訳（素材待ち）</b>ストアの平均評価と件数を、集計した日付と一緒に載せる枠です。</div>\n<div class=\"slot rv\"><b>試験データ（素材待ち）</b>第三者機関などの試験結果を、試験の条件と一緒に載せる枠です。</div>\n</div>\n<p class=\"note\">制作サンプルのため、声や数字は作らずに空けています。</p>\n</div>\n</section>\n\n<section id=\"compare\" class=\"sec fn\">\n<div class=\"wrap\">\n<p class=\"eb rv\">MODELS</p>\n<h2 class=\"h2 rv\">3つのモデルから選べます</h2>\n<div class=\"cmpw rv\">\n<table class=\"cmp\">\n<thead><tr><th scope=\"col\"></th><th scope=\"col\">LIGHT</th><th scope=\"col\" class=\"pick\">FOOTFRAME</th><th scope=\"col\">TRAIL</th></tr></thead>\n<tbody>\n<tr><th scope=\"row\">用途</th><td>ジョギング・普段使い</td><td class=\"pick\">週2〜3回のランニング</td><td>山道・長い距離</td></tr>\n<tr><th scope=\"row\">アーチの高さ</th><td><span class=\"dots\"><i class=\"on\"></i><i></i><i></i></span></td><td class=\"pick\"><span class=\"dots\"><i class=\"on\"></i><i class=\"on\"></i><i></i></span></td><td><span class=\"dots\"><i class=\"on\"></i><i class=\"on\"></i><i class=\"on\"></i></span></td></tr>\n<tr><th scope=\"row\">厚み（かかと）</th><td>4mm</td><td class=\"pick\">6mm</td><td>7mm</td></tr>\n<tr><th scope=\"row\">重さ（Mサイズ・片足）</th><td>38g</td><td class=\"pick\">52g</td><td>61g</td></tr>\n<tr><th scope=\"row\">価格（税込）</th><td>3,480円</td><td class=\"pick\">4,980円</td><td>5,980円</td></tr>\n</tbody>\n</table>\n</div>\n<p class=\"note\">※架空の商品の仕様です。比べているのは、同じブランドの3モデルです。</p>\n</div>\n</section>\n\n<section id=\"size\" class=\"sec\">\n<div class=\"wrap\">\n<p class=\"eb rv\">SIZE</p>\n<h2 class=\"h2 rv\">足の長さから、<br class=\"sp\" />サイズを診断</h2>\n<p class=\"lead rv\">かかとから一番長い指の先まで（足長）を測って、<wbr />動かしてみてください。</p>\n<div class=\"sz-g\">\n<div class=\"szin rv\">\n<label for=\"len\">足長<span class=\"v bc\">{{lenS}}<small style=\"font-size: 16px\"> cm</small></span></label>\n<input id=\"len\" class=\"rng\" type=\"range\" min=\"220\" max=\"295\" step=\"5\" value=\"{{len}}\" onInput=\"{{setLen}}\" />\n<div class=\"foot\" aria-hidden=\"true\"><svg viewBox=\"0 0 400 110\"><rect x=\"10\" y=\"40\" width=\"380\" height=\"30\" rx=\"15\" fill=\"#22262d\"></rect><rect x=\"10\" y=\"40\" width=\"{{barW}}\" height=\"30\" rx=\"15\" fill=\"#c8ff3d\"></rect><g fill=\"#a3abb5\" font-size=\"12\" font-family=\"Barlow Condensed, sans-serif\"><text x=\"10\" y=\"96\">22cm</text><text x=\"190\" y=\"96\">25.5cm</text><text x=\"360\" y=\"96\">29.5cm</text></g></svg></div>\n</div>\n<div class=\"szout rv\" aria-live=\"polite\"><p class=\"k\">おすすめのサイズ</p><p class=\"v bc\">{{szRec}}</p><p>{{szRange}}</p><p style=\"font-weight: 500\">境目のサイズなら、大きい方を選んで、つま先側をカットするのがおすすめです。</p></div>\n</div>\n</div>\n</section>\n\n<section id=\"buy\" class=\"sec buy\">\n<div class=\"wrap\">\n<p class=\"eb rv\">ORDER</p>\n<h2 class=\"h2 rv\">サイズと色を選んで、<br class=\"sp\" />購入する</h2>\n<div class=\"byg\">\n<div class=\"pv rv\" aria-hidden=\"true\"><svg viewBox=\"0 0 200 400\"><path d=\"M100 10 C150 10 170 60 165 130 C160 190 150 220 152 280 C154 340 140 390 100 390 C60 390 46 340 48 280 C50 220 40 190 35 130 C30 60 50 10 100 10 Z\" fill=\"{{bodyFill}}\" stroke=\"#c8ff3d\" stroke-width=\"2\"></path><path d=\"M100 236 C138 236 148 264 148 302 C148 350 134 382 100 382 C66 382 52 350 52 302 C52 264 62 236 100 236 Z\" fill=\"none\" stroke=\"#c8ff3d\" stroke-width=\"3\" opacity=\".6\"></path><text x=\"100\" y=\"200\" text-anchor=\"middle\" fill=\"#c8ff3d\" font-family=\"Barlow Condensed, sans-serif\" font-weight=\"800\" font-size=\"24\" transform=\"rotate(-90 100 200)\">FOOTFRAME</text></svg></div>\n<div class=\"bf rv\">\n<div><p class=\"lb\">サイズ</p><div class=\"row\"><sc-for list=\"{{sizes}}\" as=\"z\" hint-placeholder-count=\"4\"><button class=\"sz\" type=\"button\" aria-pressed=\"{{z.on}}\" onClick=\"{{z.pick}}\">{{z.t}}</button></sc-for></div></div>\n<div><p class=\"lb\">色</p><div class=\"row\"><sc-for list=\"{{cols}}\" as=\"c\" hint-placeholder-count=\"2\"><button class=\"col\" type=\"button\" style=\"--c: {{c.hex}}\" aria-pressed=\"{{c.on}}\" onClick=\"{{c.pick}}\"><i></i>{{c.t}}</button></sc-for></div></div>\n<div><p class=\"lb\">セット</p><div class=\"row\"><sc-for list=\"{{sets}}\" as=\"t\" hint-placeholder-count=\"2\"><button class=\"set\" type=\"button\" aria-pressed=\"{{t.on}}\" onClick=\"{{t.pick}}\"><small>{{t.s}}</small>{{t.t}}</button></sc-for></div></div>\n<div><p class=\"lb\">数量</p><div class=\"qty\"><button class=\"qb\" type=\"button\" aria-label=\"数量を減らす\" onClick=\"{{qDown}}\">−</button><output>{{qty}}</output><button class=\"qb\" type=\"button\" aria-label=\"数量を増やす\" onClick=\"{{qUp}}\">＋</button></div></div>\n<div class=\"sum\"><p><span>商品の合計</span><span>{{subtotal}}円</span></p><p><span>送料</span><span>{{ship}}</span></p><p class=\"t\"><span>お支払い合計（税込）</span><span><span class=\"bc\">{{total}}</span>円</span></p></div>\n<sc-if value=\"{{done}}\" hint-placeholder-val=\"{{false}}\"><div class=\"done\" role=\"status\">これは制作サンプルです。<p>注文は確定していません。本番では、ここから決済に進みます。</p></div></sc-if>\n<button class=\"btn\" type=\"button\" onClick=\"{{openConfirm}}\" data-track=\"cta_click\" data-label=\"buy\">注文内容を確認する</button>\n<p class=\"note\">次の画面で、注文内容・お支払い・お届け・返品の条件を確認してから確定します。</p>\n</div>\n</div>\n</div>\n</section>\n\n<section class=\"sec\">\n<div class=\"wrap\">\n<p class=\"eb rv\">FAQ</p>\n<h2 class=\"h2 rv\">よくある質問</h2>\n<div class=\"fql\"><sc-for list=\"{{faqs}}\" as=\"f\" hint-placeholder-count=\"4\"><div class=\"fqi\"><button class=\"fq\" type=\"button\" aria-expanded=\"{{f.exp}}\" onClick=\"{{f.toggle}}\"><b>Q</b><span>{{f.q}}</span><i aria-hidden=\"true\">{{f.sign}}</i></button><sc-if value=\"{{f.open}}\" hint-placeholder-val=\"{{false}}\"><p class=\"fqa\">{{f.a}}</p></sc-if></div></sc-for></div>\n</div>\n</section>\n\n<footer class=\"ft\"><p>AOBA RUN・FOOTFRAMEは架空のブランド・商品です。<br />特定商取引法に基づく表記／プライバシーポリシー（本番ではここにリンクが入ります）<br />このページは、LP制作の見本として <a href=\"/samples/\">しんのWeb広告セカンドオピニオン</a> が作成しました。</p></footer>\n\n<sc-if value=\"{{confirm}}\" hint-placeholder-val=\"{{false}}\">\n<div class=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"注文内容の確認\">\n<div class=\"mbox\">\n<h3>ご注文内容の確認</h3>\n<dl>\n<dt>商品</dt><dd>FOOTFRAME（{{szT}}・{{colT}}）</dd>\n<dt>数量</dt><dd>{{setT}} × {{qty}}</dd>\n<dt>お支払い合計</dt><dd><b>{{total}}円</b>（税込・送料{{ship}}）</dd>\n<dt>お支払い</dt><dd>クレジットカード（注文の確定時）／コンビニ払い（注文から7日以内）</dd>\n<dt>お届け</dt><dd>ご注文から3〜5日で発送</dd>\n<dt>返品</dt><dd>商品到着から30日以内、未カットのものに限り返品できます（返送料はお客様負担）。カット後・使用後の返品はできません。</dd>\n<dt>定期購入</dt><dd>なし（1回きりのご購入です）</dd>\n</dl>\n<button class=\"btn\" type=\"button\" onClick=\"{{placeOrder}}\">この内容で注文を確定する</button>\n<button class=\"back\" type=\"button\" onClick=\"{{closeConfirm}}\">戻って内容を変える</button>\n</div>\n</div>\n</sc-if>\n\n<div class=\"bar\"><p>FOOTFRAME<b>{{total}}円</b></p><a class=\"btn\" href=\"#buy\" data-track=\"cta_click\" data-label=\"bar\">購入へ進む</a></div>\n\n</div>", props: {}, Component: Component });
})();
