// 書体を読み込んでから組み立てる（文字の幅を正しく測るため）
let MO; window.READY = (async () => {
  await Promise.all([document.fonts.load('900 40px LatoV', '0123456789¥,.%'), document.fonts.load('600 40px PlexV', 'ABCDEFGH=()0123456789¥,"')]);
  await new Promise((ok, ng) => { const s = document.createElement('script'); s.src = STORY; s.onload = ok; s.onerror = ng; document.body.appendChild(s); });
  finish(); seek(+(new URLSearchParams(location.search).get('t') || 0)); await Promise.all([...document.images].map((i) => i.decode()));
  MO = new MutationObserver(() => {}); MO.observe(document.body, { attributes: true, childList: true, characterData: true, subtree: true });
  if (new URLSearchParams(location.search).has('play')) { document.body.style.zoom = Math.min(1, innerHeight / 1920); const z = performance.now() - 1000 * +(new URLSearchParams(location.search).get('t') || 0); (function f(n) { seek(((n - z) / 1000) % window.TOTAL); requestAnimationFrame(f); })(performance.now()); }
  return true;
})();
