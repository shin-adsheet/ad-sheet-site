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

    // 図が動き出すところ
    see($$('.s75, .half'), (el, hit) => { if (hit) el.classList.add('on'); }, { threshold: 0.35 });
    // 追従ボタン：最初の画面のボタンが見えなくなったら出す
    const bar = root.querySelector('.ftb');
    see($$('.acts'), (el, hit, e) => { bar.classList.toggle('hide', hit || (!!e && e.boundingClientRect.top > 0)); }, {});

    on(root, 'click', (e) => {
      const t = e.target.closest ? e.target : e.target.parentElement;
      const at = (q) => t.closest(q);
      const ck = at('.ck');
      if (ck) {
        ck.setAttribute('aria-pressed', ck.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        const n = $$('.ck[aria-pressed=true]').length, m = root.querySelector('.ckm');
        m.textContent = n ? '1つでもあれば、一度見せてください。' : '当てはまるものを、押してみてください';
        m.classList.toggle('hit', n > 0);
        return;
      }
      const pb = at('.plb');
      if (pb) { const o = pb.closest('.pl').classList.toggle('open'); pb.setAttribute('aria-expanded', o ? 'true' : 'false'); return; }
      if (at('[data-allfaq]')) { root.querySelector('.fqs').classList.add('all'); return; }
      const sh = at('[data-sheet]');
      if (sh) { this.openSheet(root.querySelector('#' + sh.getAttribute('data-sheet')), sh); return; }
      if (at('.shx') || (t.classList && t.classList.contains('sheet'))) { this.closeSheet(); return; }
      const inner = at('.sheet a[href^="#"]');
      if (inner) { this.closeSheet(true); }
    });
    $$('.sheet').forEach((d) => { on(d, 'cancel', (e) => { e.preventDefault(); this.closeSheet(); }); });
    on(window, 'popstate', () => { if (this._sheet) this.hideSheet(); });
    this.movie(root, on, see);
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

  closeSheet(stay) {
    if (!this._sheet) return;
    const back = this._pushed && !stay;
    this.hideSheet();
    if (back) { try { history.back(); } catch (err) { /* 何もしない */ } }
  }

  hideSheet() {
    const d = this._sheet;
    this._sheet = null;
    this._pushed = false;
    document.documentElement.style.overflow = '';
    if (d.close && d.open) d.close(); else d.removeAttribute('open');
  }

  // 1分の動画：見えているあいだだけ、音なしで流す
  movie(root, on, see) {
    const box = root.querySelector('.mvf'), v = box && box.querySelector('video');
    if (!v) return;
    const chs = Array.prototype.slice.call(root.querySelectorAll('.mvc button'));
    const T = chs.map((b) => Number(b.getAttribute('data-t'))), end = Number(root.querySelector('.mvc').getAttribute('data-len'));
    const label = root.querySelector('.mvt b'), link = root.querySelector('.mvt a'), snd = root.querySelector('.mvs');
    const calm = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || !!(navigator.connection && navigator.connection.saveData);
    let cur = -1, asked = false, held = false, ready = document.readyState === 'complete', hit = false, raf = 0;
    v.muted = true;
    v.playsInline = true;
    const paint = () => {
      const t = box.classList.contains('end') ? end : v.currentTime || 0;
      let k = 0;
      T.forEach((s, i) => { if (t >= s - 0.05) k = i; });
      chs.forEach((b, i) => {
        const a = T[i], z = i + 1 < T.length ? T[i + 1] : end;
        b.querySelector('.b i').style.transform = 'scaleX(' + Math.max(0, Math.min(1, (t - a) / (z - a))).toFixed(3) + ')';
      });
      if (k !== cur) {
        cur = k;
        chs.forEach((b, i) => { if (i === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
        const tx = chs[k].querySelector('.t').textContent;
        if (label.textContent !== tx) label.textContent = tx;
        link.setAttribute('href', chs[k].getAttribute('data-to'));
      }
    };
    const loop = () => { paint(); raf = v.paused ? 0 : requestAnimationFrame(loop); };
    const play = () => { const p = v.play(); if (p && p.catch) p.catch(() => box.classList.add('stop')); };
    const auto = () => { if (hit && ready && !held && !(calm && !asked) && v.paused && !box.classList.contains('end')) play(); };
    on(v, 'play', () => { box.classList.remove('stop', 'end'); if (!raf) raf = requestAnimationFrame(loop); });
    on(v, 'pause', () => { if (!v.ended && (held || calm)) box.classList.add('stop'); });
    on(v, 'ended', () => { box.classList.add('end'); paint(); });
    on(v, 'seeked', paint);
    on(v, 'click', () => { asked = true; if (v.paused) { held = false; play(); } else { held = true; v.pause(); } });
    on(box.querySelector('.mvpl'), 'click', () => { asked = true; held = false; play(); });
    on(box.querySelector('.mvre'), 'click', () => { box.classList.remove('end'); v.currentTime = 0; held = false; asked = true; play(); });
    on(snd, 'click', () => { v.muted = !v.muted; snd.setAttribute('aria-pressed', v.muted ? 'false' : 'true'); if (v.paused && !box.classList.contains('end')) { asked = true; held = false; play(); } });
    chs.forEach((b, i) => on(b, 'click', () => { box.classList.remove('end'); asked = true; held = false; v.currentTime = T[i] + 0.02; play(); }));
    if (!ready) on(window, 'load', () => { ready = true; auto(); });
    see([box], (el, h) => { hit = h; if (h) auto(); else if (!v.paused) v.pause(); }, { threshold: 0.4 });
    paint();
  }

  renderVals() {
    let idx = 0;
    const split = (str) => Array.from(str).map((ch) => ({ ch: ch, i: idx++ }));
    return { accent: this.props.accent ?? '#138275', h1a: split('“好調です”は、'), h1c: split('本当'), h1d: split('ですか？') };
  }
}
