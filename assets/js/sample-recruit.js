/*! sample-recruit | ad-sheet.com */
(function () {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { q: 0, ans: [], job: 0, zone: -1, v3d: 'wait', hrs: 8, dys: 5, night: false, flt: [false, false, false, false], wish: [false, false, false, false, false], nm: '', tel: '', err: false, sent: false, faq: 0 };
  }

  componentDidMount() {
    if (window.__DC_SSR) return;
    const box = document.querySelector('.rc .wh3');
    if (!box) return;
    const cv = box.querySelector('canvas');
    const go = () => {
      try {
        if (!window.LP3D || !window.LP3D.ok()) throw new Error('no webgl');
        this._v = window.LP3D.recruit(cv);
        if (this.state.night) this._v.setNight(true);
        if (this.state.zone >= 0) this._v.setZone(this.state.zone);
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
    const Q = [['体を動かすのは好き？', 'けっこう好き', '動くのは苦手'], ['細かい作業は得意？', '得意なほう', '苦手かも'], ['夜の時間帯も働ける？', '働ける', '日中だけがいい']];
    const R = {
      pick: ['ピッキング・仕分け', '倉庫の中を歩いて、リストの商品を集めるお仕事。体を動かすのが好きな方に向いています。', 'M6 14h28v20H6zM6 14l4-8h20l4 8M16 22h8'],
      check: ['検品・梱包', '商品に傷がないかを確かめて、箱に詰めるお仕事。座ってできる作業もあります。', 'M8 8h24v24H8zM14 20l4 4 8-8'],
      build: ['部品の組み立て', 'ラインで、決まった手順どおりに部品を取りつけるお仕事。細かい作業が得意な方に。', 'M20 6l12 7v14l-12 7-12-7V13zM20 20v14M20 20l12-7M20 20L8 13'],
      fork: ['フォークリフト（夜勤あり）', '荷物をフォークリフトで運ぶお仕事。資格取得の支援があるお仕事もあります。', 'M6 30h18V14h-8l-6 8v8zM24 8v22M24 26h10M10 34m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M20 34m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0']
    };
    const a = s.ans;
    const res = a.length < 3 ? null : (a[2] === 0 && a[0] === 0 ? 'fork' : (a[0] === 0 ? 'pick' : (a[1] === 0 ? 'build' : 'check')));
    const answer = (v) => () => { const n = this.state.ans.concat([v]); this.setState({ ans: n, q: Math.min(3, this.state.q + 1) }); };
    const ZB = [
      ['ピッキング', '棚から商品を集める', '端末に出たリストを見ながら、棚の間を歩いて商品を集めます。台車を押して歩くので、体を動かすのが好きな方に。'],
      ['検品・梱包', '確かめて、箱に詰める', '作業台で、商品に傷がないかを確かめて箱に詰めます。立ったままの作業が中心ですが、座ってできる台もあります。'],
      ['組み立て', 'ラインで部品をつける', 'ベルトで流れてくる製品に、決まった手順で部品を取りつけます。手順は最初に先輩が教えます。'],
      ['フォークリフト', '荷物をパレットごと運ぶ', 'パレットに載った荷物を、トラックや棚へ運びます。フォークリフトの資格が必要です（取得の支援があるお仕事もあります）。']
    ];
    const JW = [['ピッキング', 1350], ['検品・梱包', 1300], ['組み立て', 1400], ['フォークリフト', 1550]];
    const wageJobs = JW.map((j, i) => ({ t: j[0], w: j[1].toLocaleString('ja-JP'), on: s.job === i ? 'true' : 'false', pick: () => this.setState({ job: i }) }));
    const wage = JW[s.job][1];
    const monthHrs = Math.round(s.hrs * s.dys * 4.3);
    const nightHrs = s.night ? Math.round(Math.min(s.hrs, 7) * s.dys * 4.3) : 0;
    const monthly = Math.round((wage * monthHrs + wage * 0.25 * nightHrs) / 100) * 100;
    const FL = ['日勤のみ', '寮あり', '未経験OK', '週3日からOK'];
    const filters = FL.map((t, i) => ({ t: t, on: s.flt[i] ? 'true' : 'false', toggle: () => { const f = this.state.flt.slice(); f[i] = !f[i]; this.setState({ flt: f }); } }));
    const JOBS = [
      ['○○市・物流センター', '通販商品のピッキング', 1350, ['日勤のみ', '未経験OK', '週3日からOK']],
      ['○○町・食品工場', 'お弁当の検品・梱包', 1300, ['日勤のみ', '未経験OK']],
      ['○○市・部品工場', '車の部品の組み立て', 1400, ['寮あり', '未経験OK']],
      ['○○港・倉庫', 'フォークリフトでの荷物の運搬', 1550, ['寮あり']],
      ['○○市・家電の倉庫', '入荷した商品の仕分け', 1350, ['日勤のみ', '週3日からOK']]
    ];
    const act = FL.filter((t, i) => s.flt[i]);
    const jobList = JOBS.filter((j) => act.every((t) => j[3].indexOf(t) >= 0)).map((j) => ({ area: j[0], t: j[1], w: j[2].toLocaleString('ja-JP'), tags: j[3].map((t) => ({ t: t, cls: t === '未経験OK' ? 'g' : '' })) }));
    const WI = ['ピッキング', '検品・梱包', '組み立て', 'フォークリフト', 'まだ決めていない'];
    const wish = WI.map((t, i) => ({ t: t, on: s.wish[i] ? 'true' : 'false', toggle: () => { const w = this.state.wish.slice(); w[i] = !w[i]; this.setState({ wish: w }); } }));
    const telOk = /^0\d{9,10}$/.test(s.tel.replace(/[‐－ー\-\s]/g, '').replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)));
    const okWish = s.wish.some(Boolean), okNm = s.nm.trim().length > 0;
    const FQ = [
      ['未経験でも大丈夫ですか？', 'はい。最初は先輩と一緒に作業し、手順を覚えてから一人で担当します。'],
      ['お給料はいつもらえますか？', '月末締めの翌月払いのほか、条件によっては週払いの制度も使えます（お仕事によります）。'],
      ['面談はどこでしますか？', 'お近くの事業所か、スマホのビデオ通話で行います。'],
      ['寮の費用は？', '寮費はお仕事によって異なります。面談のときに、金額と条件をくわしくお伝えします。']
    ];
    const faqs = FQ.map((f, i) => ({ q: f[0], a: f[1], open: s.faq === i, exp: s.faq === i ? 'true' : 'false', sign: s.faq === i ? '−' : '+', toggle: () => this.setState({ faq: this.state.faq === i ? -1 : i }) }));
    const qi = Math.min(2, s.q);
    return {
      inQuiz: !res, showResult: !!res, qNo: qi + 1, qText: Q[qi][0], qA: Q[qi][1], qB: Q[qi][2], ansA: answer(0), ansB: answer(1),
      qDots: [0, 1, 2].map((i) => ({ cls: i <= qi ? 'on' : '' })),
      resName: res ? R[res][0] : '', resText: res ? R[res][1] : '', resIcon: res ? R[res][2] : '',
      restart: () => this.setState({ q: 0, ans: [] }),
      showMatch: () => { const map = { pick: 0, check: 1, build: 2, fork: 3 }; if (res) { const z = map[res]; this.setState({ job: z, zone: z, night: res === 'fork' ? this.state.night : this.state.night }); if (this._v) this._v.setZone(z); } },
      zbs: ZB.map((z, i) => ({ n: i + 1, t: z[0], s: z[1], on: s.zone === i ? 'true' : 'false', pick: () => { const v = this.state.zone === i ? -1 : i; this.setState({ zone: v, job: v >= 0 ? v : this.state.job }); if (this._v) this._v.setZone(v); } })),
      zInfo: s.zone >= 0 ? ZB[s.zone][2] : 'お仕事を選ぶと、その場所へカメラが移動します。もう一度押すと、倉庫全体に戻ります。',
      whCls: 'wh3' + (s.v3d === 'on' ? ' on' : '') + (s.night ? ' night' : ''),
      dayOn3: s.night ? 'false' : 'true',
      setDay3: () => { this.setState({ night: false }); if (this._v) this._v.setNight(false); }, setNight3: () => { this.setState({ night: true }); if (this._v) this._v.setNight(true); },
      wageJobs: wageJobs, wage: wage.toLocaleString('ja-JP'), hrs: s.hrs, dys: s.dys, setHrs: (e) => this.setState({ hrs: Number(e.target.value) }), setDys: (e) => this.setState({ dys: Number(e.target.value) }),
      nightOn: s.night ? 'true' : 'false', toggleNight: () => { const n = !this.state.night; this.setState({ night: n }); if (this._v) this._v.setNight(n); },
      monthly: monthly.toLocaleString('ja-JP'), monthHrs: monthHrs, nightNote: s.night ? '深夜 約' + nightHrs + '時間 × 25%' : 'なし',
      filters: filters, jobList: jobList, noJob: jobList.length === 0,
      wish: wish, nm: s.nm, tel: s.tel, setNm: (e) => this.setState({ nm: e.target.value }), setTel: (e) => this.setState({ tel: e.target.value }),
      err: s.err && !(okWish && okNm && telOk), errText: !okWish ? '気になるお仕事を1つ以上選んでください' : (!okNm ? 'お名前を入れてください' : '電話番号を、数字10〜11けたで入れてください'),
      submit: () => { if (!(okWish && okNm && telOk)) { this.setState({ err: true }); return; } this.setState({ sent: true, err: false }); },
      showForm: !s.sent, sent: s.sent, faqs: faqs
    };
  }
}
window.dcMount({ template: "<div class=\"rc\">\n\n<p class=\"smp\">制作サンプル（架空の会社・架空の求人です）<a href=\"/samples/\">サンプル一覧へ</a></p>\n\n<header class=\"hd\">\n<div class=\"hdin\">\n<a class=\"logo dg\" href=\"#top\"><svg width=\"34\" height=\"34\" viewBox=\"0 0 34 34\" aria-hidden=\"true\"><circle cx=\"17\" cy=\"17\" r=\"15\" fill=\"#ffd23f\" stroke=\"#1f2328\" stroke-width=\"2.5\"></circle><path d=\"M17 4v4M17 26v4M4 17h4M26 17h4M8 8l3 3M23 23l3 3M26 8l-3 3M11 23l-3 3\" stroke=\"#1f2328\" stroke-width=\"2.2\" stroke-linecap=\"round\"></path></svg>ひだまりスタッフ</a>\n<nav class=\"nav\" aria-label=\"ページ内リンク\"><a href=\"#quiz\">お仕事診断</a><a href=\"#pay\">月収の目安</a><a href=\"#jobs\">お仕事一覧</a><a href=\"#apply\">応募</a></nav>\n<a class=\"btn\" href=\"#apply\" data-track=\"cta_click\" data-label=\"header\">応募する</a>\n</div>\n</header>\n\n<section id=\"top\" class=\"fv\">\n<div class=\"wrap fvg\">\n<div>\n<h1 class=\"fvh dg\"><span>週3日から</span><br /><span class=\"b\">はじめる</span><br />倉庫のお仕事</h1>\n<p class=\"fvp\">未経験の方も、<wbr />まずは軽作業から。<wbr />工場・倉庫のお仕事を紹介する派遣会社です。</p>\n<ul class=\"stats\"><li><b>1,350<small>円〜</small></b><span>時給の例</span></li><li><b>週3<small>日〜</small></b><span>シフト相談</span></li><li><b>寮<small>あり</small></b><span>一部のお仕事</span></li></ul>\n<div class=\"fva\"><a class=\"btn\" href=\"#apply\" data-track=\"cta_click\" data-label=\"fv\">かんたん応募（1分）</a><a class=\"btn ln\" href=\"#apply\" data-track=\"line_add\" data-label=\"fv\">LINEで相談</a></div>\n<p class=\"note\">※時給・条件はお仕事によって異なります（架空の例です）。</p>\n</div>\n<div class=\"ill\"><div class=\"frm\"><img src=\"/assets/img/samples/recruit/rc_team.webp\" alt=\"黄色いベストを着て、倉庫の棚の前で笑顔で話す2人\" width=\"1009\" height=\"672\" fetchpriority=\"high\" /></div><p class=\"stk s1\">未経験<br />OK</p><p class=\"stk s2\">週3日<br />から</p><p class=\"cap\">写真はAIで作成したイメージです</p></div>\n</div>\n<div class=\"tick\" aria-hidden=\"true\"><div><span>ピッキング</span><span>検品</span><span>梱包</span><span>部品の組み立て</span><span>フォークリフト</span><span>仕分け</span><span>日勤のみ</span><span>寮あり</span><span>ピッキング</span><span>検品</span><span>梱包</span><span>部品の組み立て</span><span>フォークリフト</span><span>仕分け</span><span>日勤のみ</span><span>寮あり</span></div></div>\n</section>\n\n<section id=\"quiz\" class=\"sec qz\">\n<div class=\"wrap\">\n<p class=\"eb rv\">お仕事診断</p>\n<h2 class=\"h2 dg rv\">3つの質問で、<br class=\"sp\" />合いそうな仕事がわかる</h2>\n<div class=\"qbox rv\" aria-live=\"polite\">\n<sc-if value=\"{{inQuiz}}\" hint-placeholder-val=\"{{true}}\">\n<p class=\"qn\">質問 <b>{{qNo}}</b> / 3</p>\n<div class=\"qdots\"><sc-for list=\"{{qDots}}\" as=\"d\" hint-placeholder-count=\"3\"><i class=\"{{d.cls}}\"></i></sc-for></div>\n<h3 class=\"qq\">{{qText}}</h3>\n<div class=\"qas\"><button class=\"qa\" type=\"button\" onClick=\"{{ansA}}\">{{qA}}</button><button class=\"qa\" type=\"button\" onClick=\"{{ansB}}\">{{qB}}</button></div>\n</sc-if>\n<sc-if value=\"{{showResult}}\" hint-placeholder-val=\"{{false}}\">\n<div class=\"qr\">\n<p class=\"k\">あなたに合いそうなのは</p>\n<div class=\"ico\"><svg width=\"54\" height=\"54\" viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"#1f2328\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"{{resIcon}}\"></path></svg></div>\n<h3 class=\"dg\">{{resName}}</h3>\n<p>{{resText}}</p>\n<div class=\"row\"><a class=\"btn\" href=\"#inside\" onClick=\"{{showMatch}}\" data-track=\"cta_click\" data-label=\"quiz\">職場を3Dで見る</a><button class=\"again\" type=\"button\" onClick=\"{{restart}}\">もう一度</button></div>\n</div>\n</sc-if>\n</div>\n</div>\n</section>\n\n<section id=\"inside\" class=\"sec ins\">\n<div class=\"wrap\">\n<p class=\"eb rv\">倉庫の中</p>\n<h2 class=\"h2 dg rv\">はたらく場所を、<br class=\"sp\" />のぞいてみる</h2>\n<p class=\"lead rv\">お仕事を選ぶと、<wbr />その場所へカメラが移動します。<wbr />夜勤の時間帯の様子も見られます。</p>\n<div class=\"insg\">\n<div class=\"{{whCls}}\"><img class=\"pst\" src=\"/assets/img/samples/recruit/wh_poster.webp\" alt=\"\" width=\"1000\" height=\"700\" loading=\"lazy\" decoding=\"async\" /><canvas role=\"img\" aria-label=\"倉庫の中の様子を表した3Dの模型\"></canvas><p class=\"hint\">ドラッグで回せます</p></div>\n<div>\n<div class=\"zb\" role=\"group\" aria-label=\"お仕事を選ぶ\"><sc-for list=\"{{zbs}}\" as=\"z\" hint-placeholder-count=\"4\"><button type=\"button\" aria-pressed=\"{{z.on}}\" onClick=\"{{z.pick}}\"><i>{{z.n}}</i><span>{{z.t}}<small>{{z.s}}</small></span></button></sc-for></div>\n<div class=\"zinf\" aria-live=\"polite\"><p>{{zInfo}}</p></div>\n<div class=\"dnt\" role=\"group\" aria-label=\"時間帯\"><button type=\"button\" aria-pressed=\"{{dayOn3}}\" onClick=\"{{setDay3}}\">日勤</button><button type=\"button\" aria-pressed=\"{{nightOn}}\" onClick=\"{{setNight3}}\">夜勤</button></div>\n<p class=\"note\" style=\"color: #aab0b8\">3Dは架空の倉庫のイメージです。</p>\n</div>\n</div>\n</div>\n</section>\n\n<section id=\"pay\" class=\"sec pay\">\n<div class=\"wrap\">\n<p class=\"eb rv\">月収の目安</p>\n<h2 class=\"h2 dg rv\">働き方を選ぶと、<br class=\"sp\" />月収の目安が出ます</h2>\n<div class=\"pg\">\n<div class=\"pin rv\">\n<p class=\"lb\">お仕事</p>\n<div class=\"jobsel\"><sc-for list=\"{{wageJobs}}\" as=\"j\" hint-placeholder-count=\"4\"><button type=\"button\" aria-pressed=\"{{j.on}}\" onClick=\"{{j.pick}}\">{{j.t}}<small>時給 {{j.w}}円</small></button></sc-for></div>\n<label class=\"lb\" for=\"hrs\">1日の勤務<span class=\"v\">{{hrs}}時間</span></label>\n<input id=\"hrs\" class=\"rng\" type=\"range\" min=\"4\" max=\"8\" step=\"1\" value=\"{{hrs}}\" onInput=\"{{setHrs}}\" />\n<label class=\"lb\" for=\"dys\">週の日数<span class=\"v\">{{dys}}日</span></label>\n<input id=\"dys\" class=\"rng\" type=\"range\" min=\"2\" max=\"5\" step=\"1\" value=\"{{dys}}\" onInput=\"{{setDys}}\" />\n<div class=\"night\"><span>夜勤（22時〜5時）も入る</span><button class=\"sw\" type=\"button\" aria-pressed=\"{{nightOn}}\" aria-label=\"夜勤も入る\" onClick=\"{{toggleNight}}\"><i></i></button></div>\n</div>\n<div class=\"pout rv\" aria-live=\"polite\">\n<p class=\"k\">月収の目安（税金・社会保険料を引く前）</p>\n<p class=\"v\"><span class=\"dg\">{{monthly}}</span><small>円</small></p>\n<div class=\"calc\"><p><span>時給</span><span>{{wage}}円</span></p><p><span>1か月の勤務</span><span>{{monthHrs}}時間（4.3週で計算）</span></p><p><span>深夜の割増</span><span>{{nightNote}}</span></p></div>\n<p class=\"w\">あくまで目安です。実際のお給料は、勤務日数・残業・交通費の有無などで変わります。深夜（22時〜5時）の時間は、時給が25%以上増えます。</p>\n</div>\n</div>\n</div>\n</section>\n\n<section id=\"jobs\" class=\"sec jobs\">\n<div class=\"wrap\">\n<p class=\"eb rv\">お仕事一覧</p>\n<h2 class=\"h2 dg rv\">条件で、しぼりこみ</h2>\n<div class=\"flt\" role=\"group\" aria-label=\"条件でしぼる\"><sc-for list=\"{{filters}}\" as=\"f\" hint-placeholder-count=\"4\"><button class=\"fc\" type=\"button\" aria-pressed=\"{{f.on}}\" onClick=\"{{f.toggle}}\">{{f.t}}</button></sc-for></div>\n<div class=\"jl\"><sc-for list=\"{{jobList}}\" as=\"j\" hint-placeholder-count=\"4\"><article class=\"job\"><p class=\"area\">{{j.area}}</p><h3>{{j.t}}</h3><p class=\"wage\">時給 <b>{{j.w}}</b> 円〜</p><ul class=\"tags\"><sc-for list=\"{{j.tags}}\" as=\"g\" hint-placeholder-count=\"3\"><li class=\"{{g.cls}}\">{{g.t}}</li></sc-for></ul></article></sc-for></div>\n<sc-if value=\"{{noJob}}\" hint-placeholder-val=\"{{false}}\"><p class=\"empty\">この条件のお仕事は、いまありません。条件を減らしてみてください。</p></sc-if>\n<p class=\"note\">※架空の求人です。</p>\n</div>\n</section>\n\n<section class=\"sec day\">\n<div class=\"wrap\">\n<p class=\"eb rv\">1日の流れ</p>\n<h2 class=\"h2 dg rv\">ピッキングの1日（例）</h2>\n<div class=\"dph\"><figure class=\"rv\"><img src=\"/assets/img/samples/recruit/rc_worker.webp\" alt=\"段ボールを抱えて笑顔の男性\" width=\"567\" height=\"710\" loading=\"lazy\" decoding=\"async\" /><figcaption>写真はイメージ（AIで作成）</figcaption></figure><figure class=\"rv\"><img src=\"/assets/img/samples/recruit/rc_worker2.webp\" alt=\"検品台の前で微笑む女性\" width=\"567\" height=\"710\" loading=\"lazy\" decoding=\"async\" /><figcaption>写真はイメージ（AIで作成）</figcaption></figure></div>\n<ol class=\"dl\">\n<li class=\"rv\"><span class=\"t\">8:45</span><h3>出勤・朝礼</h3><p>その日の作業量と、担当を確認します。</p></li>\n<li class=\"rv\"><span class=\"t\">9:00</span><h3>ピッキング</h3><p>端末に出たリストを見て、商品を棚から集めます。</p></li>\n<li class=\"rv\"><span class=\"t\">12:00</span><h3>お昼休憩</h3><p>休憩室で60分。電子レンジもあります。</p></li>\n<li class=\"rv\"><span class=\"t\">13:00</span><h3>検品・梱包</h3><p>集めた商品を確認して、箱に詰めます。</p></li>\n<li class=\"rv\"><span class=\"t\">17:30</span><h3>終業</h3><p>残業は少なめ。日によってはあります。</p></li>\n</ol>\n<div class=\"voice\">\n<div class=\"vs rv\"><b>働く人の声（素材待ち）</b>実際に働いている方へのインタビューを、ご本人の了承を得て載せる枠です。</div>\n<div class=\"vs rv\"><b>職場の写真（素材待ち）</b>実際の職場の写真を載せる枠です。人が写る場合は掲載の了承を得ます。</div>\n<div class=\"coord rv\"><img src=\"/assets/img/samples/recruit/rc_coord.webp\" alt=\"笑顔の女性コーディネーター\" width=\"567\" height=\"710\" loading=\"lazy\" decoding=\"async\" /><div><b>担当コーディネーター</b><small>写真はAIで作成した架空の人物です</small><p>面談では、通勤のしかたや働ける曜日をゆっくり伺います。気になることは、なんでも聞いてください。</p></div></div>\n</div>\n</div>\n</section>\n\n<section id=\"apply\" class=\"sec ap\">\n<div class=\"wrap\">\n<p class=\"eb rv\">かんたん応募</p>\n<h2 class=\"h2 dg rv\">応募は1分。<br class=\"sp\" />面談で、くわしく相談</h2>\n<div class=\"af rv\">\n<sc-if value=\"{{showForm}}\" hint-placeholder-val=\"{{true}}\">\n<p class=\"lb\">気になるお仕事（いくつでも）<small>必須</small></p>\n<div class=\"tgs\"><sc-for list=\"{{wish}}\" as=\"w\" hint-placeholder-count=\"5\"><button class=\"tg\" type=\"button\" aria-pressed=\"{{w.on}}\" onClick=\"{{w.toggle}}\">{{w.t}}</button></sc-for></div>\n<div class=\"fld\"><label for=\"rnm\">お名前<small>必須</small></label><input id=\"rnm\" type=\"text\" autocomplete=\"name\" value=\"{{nm}}\" onInput=\"{{setNm}}\" /></div>\n<div class=\"fld\"><label for=\"rtel\">電話番号<small>必須</small></label><input id=\"rtel\" type=\"tel\" autocomplete=\"tel\" inputmode=\"tel\" value=\"{{tel}}\" onInput=\"{{setTel}}\" /></div>\n<sc-if value=\"{{err}}\" hint-placeholder-val=\"{{false}}\"><p class=\"err\">{{errText}}</p></sc-if>\n<button class=\"btn\" type=\"button\" onClick=\"{{submit}}\" data-track=\"cta_click\" data-label=\"apply\">この内容で応募する</button>\n<p class=\"note\">応募のあと、担当者から面談の日程をご連絡します。いただいた情報は、お仕事の紹介のためだけに使います。</p>\n</sc-if>\n<sc-if value=\"{{sent}}\" hint-placeholder-val=\"{{false}}\"><div class=\"done\" role=\"status\">これは制作サンプルです。<p>入力内容はどこにも送信されていません。本番では、ここで応募が完了し、担当者から連絡が届きます。</p></div></sc-if>\n</div>\n</div>\n</section>\n\n<section class=\"sec\" style=\"background: #fff\">\n<div class=\"wrap\">\n<p class=\"eb rv\">よくある質問</p>\n<h2 class=\"h2 dg rv\">気になることQ&amp;A</h2>\n<div class=\"fql\"><sc-for list=\"{{faqs}}\" as=\"f\" hint-placeholder-count=\"4\"><div class=\"fqi\"><button class=\"fq\" type=\"button\" aria-expanded=\"{{f.exp}}\" onClick=\"{{f.toggle}}\"><b>Q</b><span>{{f.q}}</span><i aria-hidden=\"true\">{{f.sign}}</i></button><sc-if value=\"{{f.open}}\" hint-placeholder-val=\"{{false}}\"><p class=\"fqa\">{{f.a}}</p></sc-if></div></sc-for></div>\n<dl class=\"co rv\">\n<div><dt>会社名</dt><dd>株式会社ひだまりスタッフ<span class=\"nw\">（架空）</span></dd></div>\n<div><dt>許可番号</dt><dd>労働者派遣事業（本番では許可番号を記載します）</dd></div>\n<div><dt>所在地</dt><dd>○○県○○市○○町1-2-3<span class=\"nw\">（架空）</span></dd></div>\n</dl>\n</div>\n</section>\n\n<footer class=\"ft\"><p>ひだまりスタッフは架空の会社です。求人・時給は制作サンプル用の例です。<br />このページは、LP制作の見本として <a href=\"/samples/\">しんのWeb広告セカンドオピニオン</a> が作成しました。</p></footer>\n\n<div class=\"bar\"><p><b>応募は1分</b>面談で条件を相談</p><a class=\"btn\" href=\"#apply\" data-track=\"cta_click\" data-label=\"bar\">応募する</a></div>\n\n</div>", props: {}, Component: Component });
})();
