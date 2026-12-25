// 枠ごとに作り分けた、8秒の動画広告の見本（縦・四角・横）。文字は車に掛けない
const M0 = location.hash.slice(1) || 'v', film = document.getElementById('film'); film.className = M0;
const TX = [['NEW HINATA', '家族で、<br><em>ひなたへ</em>'], ['', '大きくひらく<br><em>スライドドア</em>'], ['', '荷物も、<br><em>そのまま</em>'], ['', '試乗、<br>できます<br><span class="b">予約する</span>', 'e']];
TX.forEach(([a, b, c]) => { const d = document.createElement('div'); d.className = 't ' + (c || ''); d.innerHTML = (a ? `<small>${a}</small>` : '') + b; film.appendChild(d); }); const EL = [...film.querySelectorAll('.t')];
const BG = ['#ffd65c', '#ffb99a', '#a9def2', '#bdeedd'], COLS = ['mint', 'pearl', 'sun', 'sky']; let cars, str, cool, bag, ball;
const SH = { // [車の向き, カメラ(向き, 高さの角, 距離), 見る所の高さ]   縦・四角・横で、車の置き場所を変える
  v: [[0, .72, .10, 15.0], [0, .24, .10, 15.6], [0, -.72, .12, 15.8], [0, .95, .09, 15.0]], s: [[0, .72, .10, 11.8], [0, .24, .10, 11.8], [0, -.72, .12, 12.0], [0, .95, .09, 12.4]], h: [[0, .72, .10, 9.6], [0, .24, .10, 10.5], [0, -.72, .12, 9.8], [0, .95, .09, 9.6]] };
const OFF = { v: [0, 1.15], s: [0, 1.02], h: [-1.95, .12] };
window.READY = (async () => {
  await document.fonts.load('900 40px LatoV', 'NEWHINATA'); v = await LP3D.carTown(document.getElementById('c'), { map: 2048 }); const T = LP3D.THREE, S = v.stage.scene, K = v.K; v.W.visible = false; v.car.group.visible = false; v.look.dome.visible = false; S.fog.near = 300; S.fog.far = 600; const bgc = new T.Color('#fff'); v.look.span(6);
  const fl = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .20 })); fl.rotation.x = -P / 2; fl.receiveShadow = true; S.add(fl); cars = []; for (const c of COLS) { const q = await v.mk(c); S.add(q.group); cars.push(q); }
  str = K.get('stroller'); cool = K.get('cooler'); bag = K.get('bag'); S.add(str, cool, bag);
  ball = LP3D.beachBall(.19); S.add(ball);
  // 荷物が、ぴょんと自分でのりこむ  a→b、k 0→1
  const hop = (m, a, b, k, up, s = 1) => { const e = ease(k), z = Math.sin(P * u01(k, .90, 1)) * .10; m.position.set(lerp(a[0], b[0], e), lerp(a[1], b[1], e) + Math.sin(P * k) * up, lerp(a[2], b[2], e)); m.scale.set(s * (1 + z), s * (1 - z), s * (1 + z)); };
  window.seek = (t) => {
    const i = Math.min(3, Math.floor(t / 2)), q = (t - i * 2) / 2, e = easeOut(u01(q, 0, .42)), s = SH[M0][i], c = cars[i]; cars.forEach((k, j) => { k.group.visible = j === i; }); const slide = (1 - e) * (i % 2 ? 7 : -7); c.group.position.set(i === 1 || i === 2 ? 0 : slide, 0, 0); c.spin(-(slide) / .32); c.slide('R', i === 1 ? ease(u01(q, .16, .62)) : 0); c.gate(i === 2 ? ease(u01(q, .10, .52)) : 0); c.lights(i === 3 && q > .5 ? .8 : 0);
    ball.visible = i === 1; str.visible = cool.visible = bag.visible = i === 2;
    if (i === 1) { const a = u01(q, .30, .62), b = u01(q, .62, .86); if (b <= 0) { ball.position.set(lerp(1.5, -.15, a), .19 + Math.abs(Math.sin(a * P * 2)) * .42, lerp(3.4, 1.55, a)); } else ball.position.set(lerp(-.15, -.42, b), lerp(.19, .86, b) + Math.sin(P * b) * .30, lerp(1.55, .30, b)); ball.rotation.set(-(a * 5 + b * 3), 0, a * 4); }
    if (i === 2) { { const k = u01(q, .30, .56); hop(str, [-3.75, 0, .42], [-1.42, .565, .26], k, 0, .90); str.position.y = .565 * smooth(.04, .42, k) + Math.sin(P * u01(k, .05, .60)) * .20; str.rotation.z = Math.sin(P * u01(k, .05, .6)) * .16; } hop(cool, [-3.55, 0, -.55], [-1.30, .565, -.42], u01(q, .44, .68), .60, 1.05); hop(bag, [-3.05, 0, -1.15], [-1.80, .565, -.36], u01(q, .58, .80), .60, 1.05); str.rotation.y = 0; cool.rotation.y = P / 2; bag.rotation.y = -1.2; }
    v.look.set('day', 'day', 0, { x: 0, z: 0 }); S.background = bgc.set(BG[i]); S.environmentIntensity = .95; const az = s[1] + (q - .5) * .12, [dx, dy] = OFF[M0], w = i === 2 ? (M0 === 'v' ? -.75 : -1.1) : i === 1 ? (M0 === 'v' ? .05 : -.3) : 0, k = s[3] / 10; v.cam(w + Math.cos(az) * dx, .85 + dy * k * .92, -Math.sin(az) * dx, az, s[2], s[3], 30); v.stage.render();
    EL.forEach((d, j) => { const on = j === i, u = easeOut(u01(q, .04, .24)), z = 1 - u01(q, .95, 1); d.style.opacity = on ? (Math.min(u, z)).toFixed(3) : 0; const y = M0 === 'h' ? 'calc(-50% + ' : '('; d.style.transform = `translateY(calc(${M0 === 'h' ? '-50%' : '0px'} + ${((1 - u) * 40).toFixed(1)}px))`; });
    const f = document.getElementById('fx'), p = u01(q, 0, .16); f.style.background = p < 1 ? BG[(i + 3) % 4] : 'none'; f.style.clipPath = `inset(0 0 0 ${(easeOut(p) * 100).toFixed(1)}%)`; return t; };
  return true;
})();
