/*! 日本語を文節で折り返すための小さな部品（Safari・Firefox 用。Chrome は word-break:auto-phrase で同じことができる）
 *  文節の切れ目の判定は BudouX（Copyright 2021 Google LLC, Apache License 2.0, https://github.com/google/budoux）のモデルを使用 */
import { model as M } from './vendor/budoux-ja.js';
const Z = '\u200b', JA = /[぀-ヿ㐀-鿿々]/, OPEN = /[（「『【〈《〔(\[]$/, NOHEAD = /^[、。，．・：；？！）」』】〉》〕)\]ーぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ々〜％%…]/, AN = /[0-9０-９A-Za-zＡ-Ｚａ-ｚ.,:/%+\-]$/, AN0 = /^[0-9０-９A-Za-zＡ-Ｚａ-ｚ.,:/%+\-]/;
const G = (k, s) => (M[k] && M[k][s]) || 0, BASE = -Object.values(M).reduce((a, g) => a + Object.values(g).reduce((x, y) => x + y, 0), 0), memo = new Map();
// 文を文節に分ける（まわりの3文字ずつを見て点数をつけ、0より大きい所で切る）
function chunks(s) {
  const c = [...s], out = ['']; for (let i = 0; i < c.length; i++) {
    if (i) { const a = c[i - 3] || '', b = c[i - 2] || '', d = c[i - 1], e = c[i], f = c[i + 1] || '', g = c[i + 2] || ''; let v = 0; if (a) v += G('UW1', a) + G('TW1', a + b + d); if (b) v += G('UW2', b) + G('BW1', b + d) + G('TW2', b + d + e); v += G('UW3', d) + G('UW4', e) + G('BW2', d + e); if (f) v += G('UW5', f) + G('BW3', e + f) + G('TW3', d + e + f); if (g) v += G('UW6', g) + G('TW4', e + f + g); if (BASE + 2 * v > 0) out.push(''); }
    out[out.length - 1] += c[i];
  }
  return out;
}
// 文節の切れ目に、見えない切れ目（幅0の空白）を入れて返す。もとの文に入っている切れ目は残す
function phrase(s) {
  if (s.length < 4 || !JA.test(s)) return s; let r = memo.get(s); if (r !== undefined) return r;
  const src = s.split(Z).join(''), cut = new Set(); let n = 0; for (const c of s) if (c === Z) cut.add(n); else n += c.length;
  const L = []; for (const c of chunks(src)) { const a = L[L.length - 1]; if (a !== undefined && (/\u2060$/.test(a) || /^\u2060/.test(c) || (/[0-9０-９]か$/.test(a) && /^月/.test(c)) || OPEN.test(a) || NOHEAD.test(c) || (AN.test(a) && AN0.test(c)) || /\s$/.test(a) || /^\s/.test(c))) L[L.length - 1] = a + c; else L.push(c); }
  n = 0; for (const c of L) { if (n) cut.add(n); if (c.length > 7) c.replace(/・(?!$)/g, (m, k) => cut.add(n + k + 1)); n += c.length; }
  r = ''; for (let k = 0; k < src.length; k++) r += (k && cut.has(k) ? Z : '') + src[k]; if (cut.has(src.length)) r += Z;
  r = r.replace(/([、。！？])(?![\s\u200b」』）)。、！？]|$)/g, '$1' + Z); if (memo.size > 3000) memo.clear(); memo.set(s, r); return r;
}
// できあがっているHTMLの文字に、まとめて入れる
function dom(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), T = []; while (w.nextNode()) { const n = w.currentNode, e = n.parentElement; if (e && !e.closest('script,style,select,textarea,pre,code,svg')) T.push(n); }
  for (const n of T) { const v = phrase(n.data); if (v !== n.data) n.data = v; }
}
window.adPhrase = phrase;
// 静的なページ（一覧・使い方など）は、読み込みが終わったら自分で入れる。x-dc のページは dc-lite.js が使う
const run = () => { if (document.getElementById('dc-root')) { if (window.__phraseReady) window.__phraseReady(); return; } dom(document.body); document.documentElement.classList.add('ad-phrase'); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
