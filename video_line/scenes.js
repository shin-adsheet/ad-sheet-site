// 1本目「広告の管理画面、見るのはこの5か所だけ」 1080×1920・30fps・91秒。上下の枠と章の時刻
const LEN = 91, CH = [[4, 20], [20, 36], [36, 48], [48, 62], [62, 76]];
// ---- 上下の枠 -----------------------------------------------------------------
add(stage, `<div id="fx"><div class="a mono"></div><div class="b mono">fx</div><div class="f mono"><b></b><i></i></div></div>`);
const TABS = ['検索語句', '出た場所', 'YouTube', 'Meta', '変更履歴'];
add(stage, `<div id="tabs">${TABS.map((t, i) => `<div><div class="bg"></div><div class="pg"></div><span class="num">${i + 1}</span><span class="tx">${t}</span></div>`).join('')}</div>`);
show('#fx', 3.7, 82); show('#tabs', 3.7, 82); an('#fx', 3.72, .4, { y: [-110, 0] }, 'out3'); an('#tabs', 3.72, .4, { y: [120, 0] }, 'out3'); an('#fx', 81.7, .3, { y: [0, -110] }, 'in3'); an('#tabs', 81.7, .3, { y: [0, 120] }, 'in3');
$$('#tabs>div').forEach((d, i) => { const [a, b] = CH[i]; show($('.bg', d), a, b); an($('.bg', d), a, .22, { sy: [0, 1] }, 'out3'); $('.bg', d).style.transformOrigin = '50% 100%'; hook('#tabs', 0, LEN, (u, t) => { const on = t >= a && t < b, p = Math.max(0, Math.min(1, (t - a) / (b - a))); $('.pg', d).style.width = on ? p * 100 + '%' : '0'; d.classList.toggle('on', on); $('.num', d).textContent = t >= b ? '済' : i + 1; $('.num', d).style.cssText = t >= b ? 'font-size:22px;background:#138275;color:#fff;border-radius:8px;padding:2px 6px;font-family:inherit' : ''; }); });
// 数式バーの文字
const FX = [[4, 'A1', '=見る("検索語句")'], [18, 'A1', '=聞く("除外できますか？")'], [20, 'B1', '=見る("広告が出た場所")'], [34, 'B1', '=聞く("外せますか？")'], [36, 'C1', '=見る("YouTubeの配信面")'], [45.5, 'C1', '=聞く("絞れますか？")'], [48, 'D1', '=見る("Metaの自動設定")'], [59, 'D1', '=聞く("意図したもの？")'], [62, 'E1', '=見る("変更履歴")'], [73, 'E1', '=聞く("その理由は？")'], [76, 'F1', '=まとめ(A1:E1)']];
hook('#fx', 0, LEN, (u, t) => { let k = FX[0]; for (const f of FX) if (t >= f[0]) k = f; put2($('#fx .a'), k[1]); put2($('#fx .f b'), k[2].slice(0, Math.max(0, Math.floor((t - k[0] - .1) * 24)))); $('#fx .f i').style.opacity = Math.floor(t * 2.4) % 2 ? 0 : 1; });

