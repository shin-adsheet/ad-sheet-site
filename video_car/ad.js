// 枠ごとに作り分けた、8秒の動画広告の見本（縦・四角・横）。文字は車に掛けない
const M0 = location.hash.slice(1) || 'v', film = document.getElementById('film'); film.className = M0;
const TX = [['NEW HINATA', '家族で、<br><em>ひなたへ</em>'], ['', '大きくひらく<br><em>スライドドア</em>'], ['', '荷物も、<br><em>そのまま</em>'], ['', '試乗、<br>できます<br><span class="b">予約する</span>', 'e']];
TX.forEach(([a, b, c]) => { const d = document.createElement('div'); d.className = 't ' + (c || ''); d.innerHTML = (a ? `<small>${a}</small>` : '') + b; film.appendChild(d); }); const EL = [...film.querySelectorAll('.t')];
const BG = ['#ffd65c', '#ffb99a', '#a9def2', '#bdeedd'], COLS = ['mint', 'pearl', 'sun', 'sky']; let cars, mom, boy, dad, str, bag;
const SH = { // [車の向き, カメラ(向き, 高さの角, 距離), 見る所の高さ]   縦・四角・横で、車の置き場所を変える
  v: [[0, .72, .10, 15.0], [0, .24, .10, 15.6], [0, -.72, .12, 15.8], [0, .95, .09, 15.0]], s: [[0, .72, .10, 11.8], [0, .24, .10, 11.8], [0, -.72, .12, 12.0], [0, .95, .09, 12.4]], h: [[0, .72, .10, 9.6], [0, .24, .10, 9.6], [0, -.72, .12, 9.8], [0, .95, .09, 9.6]] };
const OFF = { v: [0, 1.15], s: [0, 1.02], h: [-1.95, .12] };
window.READY = (async () => {
  await document.fonts.load('900 40px LatoV', 'NEWHINATA'); v = await LP3D.carTown(document.getElementById('c'), { map: 2048 }); const T = LP3D.THREE, S = v.stage.scene, K = v.K; v.W.visible = false; v.car.group.visible = false; v.look.dome.visible = false; S.fog.near = 300; S.fog.far = 600; const bgc = new T.Color('#fff'); v.look.span(6);
  const fl = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ opacity: .20 })); fl.rotation.x = -P / 2; fl.receiveShadow = true; S.add(fl); cars = []; for (const c of COLS) { const q = await v.mk(c); S.add(q.group); cars.push(q); }
  mom = v.actor(K, 'mom', { face: 'p_headJ' }); boy = v.actor(K, 'boy', { face: 'p_headJ' }); dad = v.actor(K, 'dad', { face: 'p_headJ' }); str = K.get('stroller'); bag = K.get('bag'); S.add(mom, boy, dad, str, bag);
  window.seek = (t) => {
    const i = Math.min(3, Math.floor(t / 2)), q = (t - i * 2) / 2, e = easeOut(u01(q, 0, .42)), s = SH[M0][i], c = cars[i]; cars.forEach((k, j) => { k.group.visible = j === i; }); const slide = (1 - e) * (i % 2 ? 7 : -7); c.group.position.set(i === 1 || i === 2 ? 0 : slide, 0, 0); c.spin(-(slide) / .32); c.slide('R', i === 1 ? ease(u01(q, .16, .62)) : 0); c.gate(i === 2 ? ease(u01(q, .10, .52)) : 0); c.lights(i === 3 && q > .5 ? .8 : 0);
    boy.visible = i === 1; mom.visible = i === 1 && M0 !== 'v'; dad.visible = str.visible = i === 2; bag.visible = false; if (i === 1) { mom.position.set(-1.9, 0, 2.05); mom.rotation.y = 2.4; v.arm(mom, 1, -1.5 * ease(u01(q, .1, .4)), .2); const h = ease(u01(q, .45, .95)); boy.position.set(lerp(-1.0, -.62, h), Math.abs(Math.sin(h * P * 3)) * .10, lerp(2.5, 1.45, h)); boy.rotation.y = P; walk2(boy, t); } if (i === 2) { dad.position.set(-3.35, 0, 1.35); dad.rotation.y = 1.9; v.arm(dad, 1, -1.35, -.1); v.arm(dad, -1, -1.35, -.1); const h = ease(u01(q, .30, .75)); str.position.set(lerp(-3.4, -2.25, h), lerp(0, .62, Math.min(1, h * 1.5)), .1); str.rotation.y = 0; bag.position.set(-2.9, 0, -.75); }
    v.look.set('day', 'day', 0, { x: 0, z: 0 }); S.background = bgc.set(BG[i]); S.environmentIntensity = .95; const az = s[1] + (q - .5) * .12, [dx, dy] = OFF[M0], w = i === 2 ? (M0 === 'v' ? -.75 : -1.1) : i === 1 ? (M0 === 'v' ? .05 : -.3) : 0, k = s[3] / 10; v.cam(w + Math.cos(az) * dx, .85 + dy * k * .92, -Math.sin(az) * dx, az, s[2], s[3], 30); v.stage.render();
    EL.forEach((d, j) => { const on = j === i, u = easeOut(u01(q, .04, .24)), z = 1 - u01(q, .95, 1); d.style.opacity = on ? (Math.min(u, z)).toFixed(3) : 0; const y = M0 === 'h' ? 'calc(-50% + ' : '('; d.style.transform = `translateY(calc(${M0 === 'h' ? '-50%' : '0px'} + ${((1 - u) * 40).toFixed(1)}px))`; });
    const f = document.getElementById('fx'), p = u01(q, 0, .16); f.style.background = p < 1 ? BG[(i + 3) % 4] : 'none'; f.style.clipPath = `inset(0 0 0 ${(easeOut(p) * 100).toFixed(1)}%)`; return t; };
  return true;
})();
function walk2(p, t) { const u = p.userData, s = Math.sin(t * 16); u.leg[0].rotation.x = s * .6; u.leg[1].rotation.x = -s * .6; u.arm[0].rotation.x = -s * .5; u.arm[1].rotation.x = s * .5; }
