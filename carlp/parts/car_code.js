class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {};
  }

  componentDidMount() {
    this._alive = true;
    this._tries = 0;
    this.boot();
  }

  componentWillUnmount() {
    this._alive = false;
    (this._off || []).forEach((f) => f());
    if (this._pit) this._pit.dispose();
  }

  // 画面ができてから、押したときの動きをつける
  boot() {
    if (!this._alive || this._root) return;
    const root = document.querySelector('.lp');
    if (!root || !root.querySelector('.ftb')) {
      if (this._tries++ < 40) setTimeout(() => this.boot(), 120);
      return;
    }
    this._root = root;
    this._off = [];
    root.classList.add('js');
    const on = (el, type, fn, opt) => { el.addEventListener(type, fn, opt); this._off.push(() => el.removeEventListener(type, fn, opt)); };
    const see = (els, fn, opt) => {
      if (!('IntersectionObserver' in window)) { els.forEach((el) => fn(el, true)); return; }
      const io = new IntersectionObserver((es) => es.forEach((e) => fn(e.target, e.isIntersecting, e)), opt || {});
      els.forEach((el) => io.observe(el));
      this._off.push(() => io.disconnect());
    };
    const $$ = (q) => Array.prototype.slice.call(root.querySelectorAll(q));
    const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // 図が動き出すところ
    see($$('.grow'), (el, hit) => { if (hit) el.classList.add('on'); }, { threshold: 0.6 });
    // 追従ボタン：最初の画面のボタンが見えなくなったら出す
    const bar = root.querySelector('.ftb');
    see($$('.acts'), (el, hit, e) => { bar.classList.toggle('hide', hit || (!!e && e.boundingClientRect.top > 0)); }, {});
    // 1画面目が出たあとで、下の絵も先に読んでおく（スクロールしたときに白いままにならない）
    const early = setTimeout(() => $$('img[loading=lazy]').forEach((im) => { im.loading = 'eager'; }), 1200);
    this._off.push(() => clearTimeout(early));
    // 短い動画：見えているあいだだけ流す
    // （動き出すまでは、下に置いた絵を見せておく。Safari は、形がわかる前の動画をつぶして出すことがある）
    $$('.hv, .adg video').forEach((v) => { v.muted = true; v.defaultMuted = true; v.playsInline = true; on(v, 'playing', () => v.classList.add('on')); });
    // 1画面目：絵の上に、動く絵を重ねる（スマホとPCで形がちがう）
    const hv = root.querySelector('.hv'), wide = window.matchMedia && window.matchMedia('(min-width: 1000px)');
    if (!calm) see($$('.hv, .adg video'), (v, hit) => { if (hit) { if (v === hv && !v.src) v.src = v.getAttribute(wide && wide.matches ? 'data-pc' : 'data-src'); const p = v.play(); if (p && p.catch) p.catch(() => {}); } else if (!v.paused) v.pause(); }, { threshold: 0.25 });

    on(root, 'click', (e) => {
      const t = e.target.closest ? e.target : e.target.parentElement;
      const at = (q) => t.closest(q);
      const ck = at('.ck');
      if (ck) {
        const v = ck.getAttribute('aria-pressed') !== 'true';
        ck.setAttribute('aria-pressed', v ? 'true' : 'false');
        const lp = root.querySelector('.lps li[data-l="' + ck.getAttribute('data-l') + '"]');
        if (lp) lp.classList.toggle('on', v);
        const n = $$('.ck[aria-pressed=true]').length, m = root.querySelector('.ckm');
        root.querySelector('.dash').style.setProperty('--n', n);
        m.textContent = n ? '1つでもあれば、点検のタイミングです。' : '当てはまるものを、押してみてください';
        m.classList.toggle('hit', n > 0);
        return;
      }
      const pb = at('.plb');
      if (pb) { const o = pb.closest('.pl').classList.toggle('open'); pb.setAttribute('aria-expanded', o ? 'true' : 'false'); return; }
      if (at('[data-allfaq]')) { root.querySelector('.fqs').classList.add('all'); return; }
      const pin = at('.pn');
      if (pin) { this.spot(Number(pin.getAttribute('data-i'))); return; }
      if (at('.pcb .nx')) { this.spot((this._i + 1) % 8); return; }
      if (at('.pcb .pv')) { this.spot((this._i + 7) % 8); return; }
      const sh = at('[data-sheet]');
      if (sh) { this.openSheet(root.querySelector('#' + sh.getAttribute('data-sheet')), sh); return; }
      if (at('.shx') || (t.classList && t.classList.contains('sheet'))) { this.closeSheet(); return; }
      const inner = at('.sheet a[href^="#"]');
      if (inner) { this.closeSheet(true); }
    });
    $$('.sheet').forEach((d) => { on(d, 'cancel', (e) => { e.preventDefault(); this.closeSheet(); }); });
    on(window, 'popstate', () => { if (this._sheet) this.hideSheet(); });
    this.movie(root, on, see);
    this.pit(root, see);
  }

  // 点検する8か所。3Dが使えないときは、絵の上の印だけが動く
  pit(root, see) {
    this._i = 0;
    const box = root.querySelector('.pit'), cv = box.querySelector('canvas');
    const pins = Array.prototype.slice.call(box.querySelectorAll('.pn'));
    const home = pins.map((b) => [b.style.left, b.style.top]);
    // 3Dが途中で止まったら（スマホの電池や重さで起きる）、絵にもどす
    cv.addEventListener('webglcontextlost', () => { if (this._pit) { this._pit.onFrame = null; this._pit = null; } box.setAttribute('data-on3d', '0'); pins.forEach((b, i) => { b.style.cssText = 'left: ' + home[i][0] + '; top: ' + home[i][1]; }); });
    const start = async () => {
      try {
        if (!window.LP3D || !window.LP3D.carPit) {
          await new Promise((ok, ng) => { const s = document.createElement('script'); s.src = '%JS3D%'; s.async = true; s.onload = ok; s.onerror = ng; document.head.appendChild(s); });
        }
        if (!this._alive || !window.LP3D.ok()) return;
        const p = await window.LP3D.carPit(cv, { color: 'sun' });
        if (!this._alive) { p.dispose(); return; }
        this._pit = p;
        p.onFrame = () => { p.pins().forEach((q, i) => { const s = pins[i].style; s.left = q.x.toFixed(1) + 'px'; s.top = q.y.toFixed(1) + 'px'; const near = i === this._i || q.on > 0.5; s.opacity = i === this._i ? 1 : (0.12 + 0.88 * q.on).toFixed(2); s.pointerEvents = near ? '' : 'none'; s.zIndex = i === this._i ? '' : near ? 2 : 1; }); };
        p.go(this._i || -1, true);
        box.setAttribute('data-on3d', '1');
        if (this._i) { box.setAttribute('data-z', '1'); return; }
        // はじめは車の全体を見せて、画面に入ったら1か所目へ寄る
        let near = false;
        see([box], (el, hit) => { if (hit && !near) { near = true; setTimeout(() => { if (this._alive && !this._i) this.spot(0, true); }, 750); } }, { threshold: 0.55 });
      } catch (err) { /* 絵のまま使う */ }
    };
    let done = false;
    see([box], (el, hit) => { if (hit && !done) { done = true; start(); } }, { rootMargin: '900px 0px' });
  }

  spot(i, quiet) {
    const D = %SPOTS%;
    const box = this._root.querySelector('.pit'), q = (s) => box.querySelector(s), d = D[i];
    this._i = i;
    Array.prototype.forEach.call(box.querySelectorAll('.pn'), (b, k) => { if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    q('.pch em').textContent = i + 1;
    q('.pch b').textContent = d[0];
    q('.pcp span').textContent = d[1];
    q('.pcx span').textContent = d[2];
    q('.pcb b').textContent = i + 1;
    if (!quiet) { const c = q('.pcd'); c.classList.remove('sw'); void c.offsetWidth; c.classList.add('sw'); }
    if (this._pit) { this._pit.go(i); box.setAttribute('data-z', '1'); }
  }

  // 下から出る「くわしく」。スマホの「戻る」でも閉じる
  openSheet(d, from) {
    if (!d || this._sheet) return;
    this._sheet = d;
    document.documentElement.style.overflow = 'hidden';
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    d.querySelector('.shb').scrollTop = 0;
    // キャンバスの上（枠がページの長さいっぱい）では、押したボタンの近くに出す
    if (window.innerHeight > 2400 && from) { d.style.height = '820px'; d.style.top = Math.max(0, from.getBoundingClientRect().top - 420) + 'px'; d.style.bottom = 'auto'; d.style.marginTop = '0'; }
    if (/(^|\.)ad-sheet\.com$|^127\.|^localhost$/.test(location.hostname)) { try { history.pushState({ sheet: d.id }, ''); this._pushed = true; } catch (err) { this._pushed = false; } }
  }

%SHARED%

  renderVals() {
    return { accent: this.props.accent ?? '#138275' };
  }
}
