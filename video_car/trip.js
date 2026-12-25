// 1分の旅：seek(t) で、車・物・カメラ・光を、その時刻の形にする（64秒・120BPM＝1小節2秒）。人は出さず、駐車場の「空」「満」や社員証で伝える
window.__T = true; window.TOTAL = 64;
const { clamp, lerp, smooth, ease, easeOut, easeBack, rng, X, BAYS, BAYZ } = LP3D; const P = Math.PI;
const u01 = (t, a, b) => clamp((t - a) / (b - a), 0, 1), S = (t, a, b) => smooth(a, b, t), io = (t, a, b) => ease(u01(t, a, b));
// なめらかな折れ線（行きすぎない3次）
function track(K) { const n = K.length, h = [], d = [], m = []; for (let i = 0; i < n - 1; i++) { h[i] = K[i + 1][0] - K[i][0]; d[i] = (K[i + 1][1] - K[i][1]) / h[i]; } m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]); return (t) => { if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++; const s = (t - K[i][0]) / h[i], a = s * s, b = a * s; return (2 * b - 3 * a + 1) * K[i][1] + (b - 2 * a + s) * h[i] * m[i] + (3 * a - 2 * b) * K[i + 1][1] + (b - a) * h[i] * m[i + 1]; }; }
const LANE = -1.9;
const carX = track([[10.8, 13.5], [11.6, 23.2], [12.6, 31], [14.8, 41], [18.8, 66], [19.9, 78], [21.2, 94.5], [22.9, 100.5], [25.0, X.stop], [28.7, X.stop], [30.2, X.stop + 6], [33.7, X.pit], [41.0, X.pit], [42.4, X.pit + 10], [48.8, 221], [50.0, 235], [51.2, 247], [53.6, 257], [56.0, 268], [57.2, 286], [58.4, X.fin + 2.3], [58.72, X.fin + 3.3], [64, X.fin + 3.3]]);
// ショールームから、だれもいない駐車場をぬけて、道へ出るところ
const OUT = [[0, -16.4], [2.5, -15.0], [4.7, -11.5], [6.4, -7.0], [9.2, -3.4], [13.5, LANE]];
function outPos(k) { const n = OUT.length - 1, q = clamp(k, 0, .99999) * n, i = Math.floor(q), s = q - i, g = (j) => OUT[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1].map((e) => .5 * (2 * b[e] + (c[e] - a[e]) * s + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * s * s + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * s * s * s)); }
// さいごのあいている枠へ、バックで入る（58.8→60.0）
const BX = X.fin + BAYS[2], BK = [58.78, 59.98];
function carAt(t) {
  if (t < 8.6) return [0, .311, -16.4, -.5];
  if (t < 10.8) { const k = u01(t, 8.6, 10.8), e = k * k * (2.05 - 1.05 * k), p = outPos(e), q = outPos(Math.min(1, e + .01)), r = e > .985 ? 0 : -Math.atan2(q[1] - p[1], q[0] - p[0]); return [p[0], lerp(lerp(.311, .155, S(e, .05, .18)), .006, S(e, .26, .38)), p[1], e < .06 ? lerp(-.5, r, e / .06) : r]; }
  if (t > BK[0]) { const s = ease(u01(t, ...BK)), x0 = X.fin + 3.3, d = x0 - BX, h = BAYZ - LANE; return [(1 - s) * (1 - s) * x0 + 2 * s * (1 - s) * BX + s * s * BX, .012 * s, LANE + s * s * h, -Math.atan2(s * -h, (1 - s) * d)]; }
  const x = carX(t); return [x, x > X.pit - 5 && x < X.pit + 5 ? .125 * Math.min(S(x, X.pit - 5, X.pit - 4), 1 - S(x, X.pit + 4, X.pit + 5)) : 0, LANE, 0];
}
const numX = track([[40.9, 158], [42.9, X.n1 - .2], [44.7, X.n1 + .4], [45.7, X.n2 - .1], [46.8, X.n2 + .3], [47.8, X.n3 - .1], [50.6, X.n3 + 2]]);
// カメラ：場面ごとの置き方。となりの場面へは d 秒でつなぐ  [始まり, つなぎ秒, (t)=>[tx,ty,tz,向き,高さの角,距離,画角]]
const CAMS = [
  [-9, 0, (t) => [-.75, 3.55, -17.2, .10, .075, lerp(17.6, 16.2, S(t, 0, 4)), 30]],
  [3.75, 1.25, (t) => [lerp(-.95, -1.15, S(t, 4.6, 8.4)), 3.55, -11.2, lerp(.05, .085, S(t, 4, 8.4)), .138, lerp(26.6, 25.2, S(t, 4.6, 8.4)), 30]],
  [8.35, 1.3, (t) => { const c = carAt(t); return [lerp(1.8, c[0] + 1.5, S(t, 8.6, 10.4)), 3.75, lerp(-9.5, -6.4, S(t, 8.6, 10.4)), .30, .10, 20, 30]; }],
  [10.7, 1.3, (t) => [lerp(33.4, 37.4, S(t, 11, 15)), 4.25, -6.6, lerp(.16, .02, S(t, 11, 15.2)), .075, 21.4, 30]],
  [14.8, 1.1, (t) => [lerp(60.4, 62.2, S(t, 15, 19)), 3.1, -17, lerp(.10, .0, S(t, 15, 19)), .235, lerp(33, 30.5, S(t, 15, 19)), 30]],
  [18.8, 1.1, (t) => [lerp(X.b3 - .55, X.b3 + .10, S(t, 19, 23)), 3.15, -8, lerp(.05, -.03, S(t, 19, 23)), .085, lerp(20.4, 18.8, S(t, 19, 23)), 30]],
  [22.9, 1.2, (t) => [X.stop + .9, 2.45, -2.9, lerp(.40, .50, S(t, 23, 26)), .13, 15.4, 30]],
  [25.3, 1.5, (t) => { const c = carAt(t); const q = S(t, 28.5, 29.7); return [c[0] + lerp(.42, 1.15, q), .95, lerp(-2.2, -2.7, q), lerp(.62, .56, q), lerp(.88, .80, q), lerp(9.9, 13.6, q), 30]; }],
  [31.7, 1.9, (t) => [lerp(carAt(t)[0] + 1.6, X.pit + .1, S(t, 32.6, 34)), 2.72, -2.0, lerp(.60, -.36, (t - 32.6) / 8.6), lerp(.14, .12, S(t, 33, 41)), 15.0, 30]],
  [40.9, 1.7, (t) => [numX(t), 4.15, -6.0, .06, .065, 22.0, 30]],
  [48.8, 1.7, (t) => { const c = carAt(t); return [c[0] + 4.3, 5.1, -1.35, -1.50, .048, 26.5, 32]; }],
  [56.6, 1.9, (t) => [X.fin + lerp(.62, .42, S(t, 58.4, 64)), lerp(5.0, 4.72, S(t, 58, 64)), -9, lerp(-.10, .015, S(t, 58.2, 64)), lerp(.20, .168, S(t, 58, 62)), lerp(29.4, 27.9, S(t, 58.4, 64)), 30]]
];
function camAt(t) { let i = 0; while (i < CAMS.length - 1 && t >= CAMS[i + 1][0]) i++; const [a, d, f] = CAMS[i], b = f(t); if (!i || t >= a + d) return b; const p = camPrev(i - 1, t), e = ease(u01(t, a, a + d)); return b.map((v, k) => lerp(p[k], v, e)); }
function camPrev(i, t) { const [a, d, f] = CAMS[i], b = f(t); if (!i || t >= a + d) return b; const p = camPrev(i - 1, t), e = ease(u01(t, a, a + d)); return b.map((v, k) => lerp(p[k], v, e)); }
// 光： [時刻, 光]
const SUN = [[0, 'pale'], [8.4, 'pale'], [11.4, 'day'], [40.8, 'day'], [41.9, 'night'], [48.95, 'night'], [49.75, 'dawn'], [56.6, 'dawn'], [59.0, 'day'], [64, 'day']];
let v, tumble, car2, fleet, arrows;
// 点検する8か所（車の上の位置）
const SPOT = [[2.02, .80, .52], [1.02, 1.36, 0], [.62, .98, .38], [1.32, .42, .76], [-.55, .82, .84], [-.55, 1.74, 0], [-1.35, .90, .84], [-2.05, 1.05, .30]];
async function build() {
  v = await LP3D.carTown(document.getElementById('c'), { map: 3072 }); const { U, K, W } = v, T = LP3D.THREE;
  car2 = await v.mk('mint'); car2.group.position.set(X.fin, .311, -16.4); car2.group.rotation.y = -.5; W.add(car2.group);
  // お客さまの車：駐車場にならぶ  [枠, 色, 入りはじめる時刻]
  fleet = []; for (const [b, c, t0] of [[1, '#78aee6', 57.35], [3, '#ee8467', 57.60], [0, '#efeee8', 57.85], [4, '#b7a5e4', 58.10]]) { const q = await v.mk('pearl'); q.setColor(c); q.group.rotation.y = -P / 2; W.add(q.group); fleet.push({ q, x: X.fin + BAYS[b], t0 }); }
  U.L0.stops.children.forEach((m, i) => { m.userData.go = i > 5; });
  // ころがる草
  tumble = new T.Group(); { const m = new T.MeshStandardMaterial({ color: '#b98a52', roughness: 1 }), r = rng(3); for (let i = 0; i < 13; i++) { const q = new T.Mesh(new T.TorusGeometry(.34 + r() * .08, .017, 6, 30, P * (1.2 + r())), m); q.rotation.set(r() * 6, r() * 6, r() * 6); q.castShadow = true; tumble.add(q); } } W.add(tumble);
  // 道の上の矢印（しんが示す道）
  arrows = new T.Group(); { const s = new T.Shape(); s.moveTo(-.55, -.80); s.lineTo(.10, 0); s.lineTo(-.55, .80); s.lineTo(.02, .80); s.lineTo(.68, 0); s.lineTo(.02, -.80); s.closePath(); const g = new T.ShapeGeometry(s).rotateX(-P / 2); for (let i = 0; i < 9; i++) { const q = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#c9fff0', transparent: true, depthWrite: false, toneMapped: false })); q.position.set(i * 1.75, .03, 0); arrows.add(q); } } W.add(arrows);
  await new Promise((r) => setTimeout(r, 300));
}
let lastK = -1, lastC = -1, lastN = -1; const nq = (() => { const o = new LP3D.THREE.Object3D(); o.rotation.set(0, P / 2 - .42, 0); o.rotateX(-.26); return o.quaternion.clone(); })(), cD = new LP3D.THREE.Color('#3f659c'), cP = new LP3D.THREE.Color('#ffc53d');
const UP = new LP3D.THREE.Vector3(0, 1, 0), tmp = new LP3D.THREE.Vector3();
function pose(t) {
  const { U, car } = v; let i = 0; while (i < SUN.length - 2 && t >= SUN[i + 1][0]) i++; const c = carAt(t), cm = camAt(t);
  let L; if (t > 3.9 && t < 8.6) { const k = Math.sin(P * u01(t, 4.2, 8.4)) * .55; L = v.look.set('pale', 'eve', k, { x: cm[0], z: cm[2] }); } else L = v.look.set(SUN[i][1], SUN[i + 1][1], S(t, SUN[i][0], SUN[i + 1][0]), { x: cm[0] + (t > 49 && t < 58 ? 5 : 0), z: cm[2] + 2 }); v.tint(L); v.look.span(cm[5] > 26 ? 21 : 17);
  // 車
  const g = car.group; g.position.set(c[0], c[1], c[2]); g.rotation.y = c[3]; const a = carAt(t - .05), sp = Math.hypot(c[0] - a[0], c[2] - a[2]) / .05, b = carAt(t - .15), acc = (sp - Math.hypot(a[0] - b[0], a[2] - b[2]) / .10) / .1; g.rotation.z = clamp(acc * .0011, -.022, .022); g.position.y += Math.sin(t * 17) * .004 * Math.min(1, sp / 5);
  if (t < 10.8) { let d = 0, p = carAt(8.6); for (let q = 8.6; q < t; q += .05) { const n = carAt(q); d += Math.hypot(n[0] - p[0], n[2] - p[2]); p = n; } car.spin(-d / .32); } else if (t > BK[0]) { let d = 0, p = carAt(BK[0]); for (let q = BK[0]; q < Math.min(t, BK[1]); q += .04) { const n = carAt(q); d += Math.hypot(n[0] - p[0], n[2] - p[2]); p = n; } car.spin(d / .32); } else car.spin(-(c[0] + 6) / .32);
  car.steer(t < 10.8 ? clamp((c[3] - carAt(t + .12)[3]) * -2.4, -.5, .5) : t > BK[0] - .15 ? -.55 * Math.sin(P * u01(t, BK[0] - .15, BK[1] - .1)) : 0); const nt = S(t, 41.2, 42.0) * (1 - S(t, 50.0, 51)); car.lights(Math.max(nt, t > 7.9 && t < 8.7 && Math.sin((t - 7.9) * P * 5) > 0 ? 1 : 0, t > 60.0 && t < 61.2 && Math.sin((t - 60) * P * 4) > 0 ? .8 : 0));
  // 1 ショールーム
  const k = lerp(.42, 1, S(t, .1, 1.9)); if (t < 12 && Math.abs(k - lastK) > .001) { v.report(U.S0, k); lastK = k; } v.clock(U.S0, 9.8 + t * .02 + 8.2 * io(t, 4.1, 8.2)); if (t < 13) v.wavef(U.S0, t); if (t > 54) { v.wavef(U.S1, t); v.clock(U.S1, 10.1 + t * .02); }
  // だれも来ない駐車場：「空」が光る
  { const S0 = U.L0; S0.set(0); S0.led.material.color.setScalar(t > 4.9 && t < 6.7 ? .42 + .58 * (Math.sin((t - 4.9) * P * 3.33 - P / 2) > -.2 ? 1 : 0) : 1); S0.stops.children.forEach((m) => { m.visible = !m.userData.go || t < 8.7; }); }
  { const q = u01(t, 4.7, 8.1); tumble.visible = q > 0 && q < 1; tumble.position.set(lerp(7.6, -9.5, q), .50 + Math.abs(Math.sin(q * 15)) * .34, -8.7); tumble.rotation.z = q * 40; }
  // 2-1 看板
  if (t > 9 && t < 17) U.b1s.userData.draw(t);
  // 2-2 ふえる看板
  U.mb.forEach((m, j) => { const t0 = j === 0 ? 14.9 : 15.75 + (j - 1) * .235, e = u01(t, t0, t0 + .32); m.visible = e > 0; m.scale.setScalar(m.userData.s * Math.max(.001, easeBack(e))); });
  // 2-3 “いいね”の札 → くるっと回ると、社員証
  { const n = Math.round(12 + 116 * io(t, 19.8, 21.2)); if (t > 17 && t < 25 && n !== lastC) { U.phs.userData.draw((n - 12) / 116); lastC = n; } }
  U.cards.forEach((p, j) => { const q = p.userData, t0 = 19.42 + [0, 1, 2, 3, 1.5, 2.5][j] * .22, e = u01(t, t0, t0 + .42), f0 = 21.28 + [0, .06, .12, .18, .1, .16][j], tr = easeBack(u01(t, f0, f0 + .55)); p.visible = e > 0 && t < 25.5; p.scale.setScalar(q.k * Math.max(.001, easeBack(e))); p.position.y = q.y + Math.sin(t * 2.1 + j * 1.3) * .07 + Math.sin(P * u01(t, f0, f0 + .55)) * .32; q.g.rotation.y = P * tr + Math.sin(t * 1.7 + j) * .07 + (q.x < X.b3 ? .10 : -.10); const b = Math.max(0, Math.sin((t * 2 + j * .5) * P)) ** 6; q.h.scale.set(.50 + .07 * b, .50 + .07 * b, .42);
    // 札から出たハートが、画面の「いいね」に入る
    const w = ((t - t0 - .3) * 1.55 + j * .13) % 1, h = q.f, on = t > t0 + .3 && t < 21.35; h.visible = on; if (on) { const a = ease(w); h.position.set(lerp(q.x, X.b3 - .80, a), lerp(p.position.y, 1.62, a) + Math.sin(P * a) * 1.05, lerp(q.z + .35, -9.1, a)); h.scale.setScalar(.20 * Math.min(1, w * 6) * (1 - smooth(.86, 1, w)) + .0001); h.rotation.z = Math.sin(t * 6 + j) * .25; } });
  // 3 運転席＝いまの代理店（仕事かばん）、助手席＝しん（道案内の画面）
  { const G = v.car.group.position; U.lift(t < 29 ? ease(u01(t, 25.55, 26.75)) : 1 - easeOut(u01(t, 31.45, 32.35))); const on = t > 25.5; U.seatD.visible = U.seatP.visible = on; const a = u01(t, 26.55, 26.95), b = u01(t, 28.0, 28.35); U.seatD.userData.m.color.set('#cbbfa8').lerp(cD, a); U.seatP.userData.m.color.set('#cbbfa8').lerp(cP, b); const pu = (g, q) => { const k = 1.05 * (1 + .10 * Math.sin(P * q)); g.scale.setScalar(k); }; pu(U.seatD, a); pu(U.seatP, b);
    const br = U.brief, e = easeBack(u01(t, 26.55, 26.95)); br.visible = on && t > 26.55; br.position.set(.215, .70, .36); br.rotation.set(0, 0, .16); br.scale.setScalar(Math.max(.001, e) * 1.02);
    const nv = U.navi; nv.visible = t > 17; const h = u01(t, 27.15, 28.0), s0 = [X.stop + 2.0, .08, -5.0], s1 = [G.x + .27, G.y + 1.10, G.z - .34]; const sq = Math.sin(P * u01(t, 28.0, 28.3)) * .12, bob = Math.abs(Math.sin((t - 23) * P * 1.0)); if (h < 1) { nv.position.set(lerp(s0[0], s1[0], h), lerp(s0[1] + .62 + .20 * bob * (h > 0 ? 0 : 1), s1[1], h) + Math.sin(P * h) * 1.15, lerp(s0[2], s1[2], h)); nv.rotation.set(0, lerp(.30 + Math.sin(t * 3.2) * .10, P / 2 - .42 + P * 2, ease(h)), Math.sin(t * 6.3) * .06 * (1 - h)); nv.scale.setScalar(lerp(1.5, 1.08, h)); } else { nv.position.set(.27, 1.10, -.34).applyQuaternion(v.car.group.quaternion).add(G); nv.quaternion.copy(v.car.group.quaternion).multiply(nq);  nv.scale.set(1.08 * (1 + sq), 1.08 * (1 - sq), 1.08); }
    const k = Math.round(60 * (h > 0 ? io(t, 28.9, 30.1) : (t * .55) % 1)) / 60; if (t > 22 && t < 33 && k !== lastN) { U.naviS.userData.draw(k); lastN = k; }
    const q = S(t, 28.9, 29.5) * (1 - S(t, 31.5, 32.1)); arrows.visible = q > 0; arrows.position.set(G.x + 3.0, 0, LANE); arrows.children.forEach((m, j) => { m.material.opacity = q * (.42 + .58 * Math.max(0, Math.sin((t * 1.5 - j * .16) * P * 2)) ** 2) * (1 - j / 11) * S(t, 28.9 + j * .06, 29.1 + j * .06); }); }
  // 4 点検ピット
  { const q = u01(t, 34.2, 37.9), r = U.ring; r.visible = q > 0 && q < 1; r.position.x = X.pit + lerp(2.75, -2.75, q); r.children[0].material.opacity = Math.min(1, Math.sin(P * q) * 6); }
  // 5 数字
  U.numM.forEach((m) => { m.emissiveIntensity = .55 * S(t, 41.4, 43); }); U.num.forEach((n, j) => { const t0 = [42.95, 45.45, 47.45][j], e = u01(t, t0, t0 + .5); n.visible = e > 0; n.scale.set(2.45, 2.45 * Math.max(.001, easeBack(e)), 2.2); n.position.y = 2.0 + Math.sin(P * u01(t, t0, t0 + .5)) * .5; });
  // 6 料金
  U.sg.forEach((s, j) => { const t0 = [50.05, 51.45, 52.85][j], e = u01(t, t0, t0 + .45); s.visible = e > 0; s.rotation.z = (1 - easeOut(e)) * 0; s.scale.set(1, Math.max(.001, easeBack(e)), 1); }); U.gan.visible = t > 45;
  // 7 にぎやかなショールーム
  // お客さまの車がバックで入り、駐車場がうまる → さいごの1台で「満」
  fleet.forEach(({ q, x, t0 }, j) => { const e = u01(t, t0, t0 + 1.15), a = easeOut(e), g = q.group; g.visible = e > 0; g.position.set(x, .012, lerp(7.5, BAYZ, a)); q.spin((1 - a) * -(7.5 - BAYZ) / .32); g.rotation.z = Math.sin(P * u01(t, t0 + .75, t0 + 1.35)) * .035; q.lights(e > 0 && e < 1 ? .9 : t > 60 && t < 61.2 && Math.sin((t - 60) * P * 4 + j) > 0 ? .8 : 0); });
  { const f = t >= 60 ? 1 : 0, b = Math.sin(P * u01(t, 60, 60.4)) * .10; U.L1.set(f); U.L1.sign.scale.set(1 + b, 1 + b * 1.2, 1 + b); }
  U.bal.forEach((b, j) => { const p = b.userData.p; b.position.set(p.x + Math.sin(t * .9 + j) * .16, p.y + Math.sin(t * 1.3 + j * 2) * .12, p.z); b.rotation.z = Math.sin(t * .9 + j) * .10; const a = b.userData.a, l = b.userData.s; l.position.copy(a); tmp.copy(b.position); tmp.y -= .40 * b.scale.y; tmp.sub(a); l.scale.y = tmp.length(); l.quaternion.setFromUnitVectors(UP, tmp.normalize()); });
  { const { im, d } = U.conf, q = t - 60.0, T = LP3D.THREE, m = new T.Matrix4(), e = new T.Euler(), qn = new T.Quaternion(), s = new T.Vector3(1, 1, 1), p = new T.Vector3(); im.visible = q > 0; if (q > 0) { d.forEach((f, j) => { const a = q - f[4] * .6, sd = j % 2 ? 1 : -1; if (a < 0) { s.setScalar(.0001); p.set(0, -5, 0); } else { s.setScalar(1.5); const w = 1 - Math.exp(-a * 1.6); p.set(X.fin + sd * (9.2 - w * (2 + 9.5 * f[0])), 1 + w * (4.5 + 6 * f[1]) - 1.05 * a * a - a * .4, -6.0 + (f[2] - .5) * 6 + Math.sin(a * 3 + j) * .25); } m.compose(p, qn.setFromEuler(e.set(a * (3 + f[3] * 5), a * 4 + j, a * 2)), s); im.setMatrixAt(j, m); }); im.instanceMatrix.needsUpdate = true; } }
  U.clouds.position.x = t * .25; v.cam(...cm);
}
// 速い動きのぶれ：1コマを何枚に分けるか（3Dは1枚ずつが重いので、多くて5枚）
window.mb = (t) => { const a = camAt(t), b = camAt(t + .5 / 30), f = (c) => { const ce = Math.cos(c[4]); return [c[0] + Math.sin(c[3]) * ce * c[5], c[1] + Math.sin(c[4]) * c[5], c[2] + Math.cos(c[3]) * ce * c[5]]; }, p = f(a), q = f(b); const mv = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / a[5] + Math.abs(a[3] - b[3]) + Math.abs(a[4] - b[4]); return Math.max(1, Math.min(5, Math.ceil(mv * 2350 / 16))); };
