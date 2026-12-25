// 1分の旅：seek(t) で、車・人・カメラ・光を、その時刻の形にする（64秒・120BPM＝1小節2秒）
window.__T = true; window.TOTAL = 64;
const { clamp, lerp, smooth, ease, easeOut, easeBack, rng, X } = LP3D; const P = Math.PI;
const u01 = (t, a, b) => clamp((t - a) / (b - a), 0, 1), S = (t, a, b) => smooth(a, b, t), io = (t, a, b) => ease(u01(t, a, b));
// なめらかな折れ線（行きすぎない3次）
function track(K) { const n = K.length, h = [], d = [], m = []; for (let i = 0; i < n - 1; i++) { h[i] = K[i + 1][0] - K[i][0]; d[i] = (K[i + 1][1] - K[i][1]) / h[i]; } m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i]); return (t) => { if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++; const s = (t - K[i][0]) / h[i], a = s * s, b = a * s; return (2 * b - 3 * a + 1) * K[i][1] + (b - 2 * a + s) * h[i] * m[i] + (3 * a - 2 * b) * K[i + 1][1] + (b - a) * h[i] * m[i + 1]; }; }
const LANE = -1.9;
const carX = track([[10.5, 11], [12.6, 28], [14.8, 41], [18.8, 66], [22.8, 91], [25.0, X.stop], [28.7, X.stop], [30.2, X.stop + 6], [33.7, X.pit], [41.0, X.pit], [42.4, X.pit + 10], [48.8, 221], [50.0, 235], [51.2, 247], [53.6, 257], [56.0, 267.5], [57.4, 283], [59.5, X.fin - 2.25], [64, X.fin - 2.25]]);
// ショールームから道へ出るところ
const OUT = [[0, -10.8], [2.6, -9.2], [4.6, -5.6], [7.2, -2.7], [11, LANE]];
function outPos(k) { const n = OUT.length - 1, q = clamp(k, 0, .99999) * n, i = Math.floor(q), s = q - i, g = (j) => OUT[clamp(j, 0, n)], a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); return [0, 1].map((e) => .5 * (2 * b[e] + (c[e] - a[e]) * s + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * s * s + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * s * s * s)); }
function carAt(t) { if (t < 8.6) return [0, .311, -10.8, -.5]; if (t < 10.5) { const k = u01(t, 8.6, 10.5), e = k * k * (1.55 - .55 * k), p = outPos(e), q = outPos(Math.min(1, e + .01)); const r = e < .08 ? lerp(-.5, -Math.atan2(q[1] - p[1], q[0] - p[0]), e / .08) : -Math.atan2(q[1] - p[1], q[0] - p[0]); return [p[0], lerp(.311, 0, S(e, .30, .52)), p[1], r]; } const x = carX(t); return [x, x > X.pit - 5 && x < X.pit + 5 ? .125 * Math.min(S(x, X.pit - 5, X.pit - 4), 1 - S(x, X.pit + 4, X.pit + 5)) : 0, LANE, 0]; }
const numX = track([[40.9, 158], [42.9, X.n1 - .2], [44.7, X.n1 + .4], [45.7, X.n2 - .1], [46.8, X.n2 + .3], [47.8, X.n3 - .1], [50.6, X.n3 + 2]]);
// カメラ：場面ごとの置き方。となりの場面へは d 秒でつなぐ  [始まり, つなぎ秒, (t)=>[tx,ty,tz,向き,高さの角,距離,画角]]
const CAMS = [
  [-9, 0, (t) => [lerp(.1, -.2, S(t, 0, 4)), 3.35, -10, .10, .095, lerp(24.4, 22.2, S(t, 0, 4)), 30]],
  [3.7, 1.0, (t) => [lerp(-.85, -1.05, S(t, 4, 8)), 3.30, -9.6, lerp(.10, .17, S(t, 4, 8.4)), .075, lerp(17.2, 16.2, S(t, 4, 8)), 30]],
  [8.35, 1.3, (t) => { const c = carAt(t); return [lerp(1.8, c[0] + 1.5, S(t, 8.6, 10.2)), 3.75, -6.4, .30, .10, 20, 30]; }],
  [10.7, 1.3, (t) => [lerp(33.4, 37.4, S(t, 11, 15)), 4.25, -6.6, lerp(.16, .02, S(t, 11, 15.2)), .075, 21.4, 30]],
  [14.8, 1.1, (t) => [lerp(60.4, 62.2, S(t, 15, 19)), 3.1, -17, lerp(.10, .0, S(t, 15, 19)), .235, lerp(33, 30.5, S(t, 15, 19)), 30]],
  [18.8, 1.1, (t) => [lerp(X.b3 - .9, X.b3 + .5, S(t, 19, 23)), 3.15, -8, lerp(.07, -.05, S(t, 19, 23)), .085, lerp(20.4, 18.8, S(t, 19, 23)), 30]],
  [22.9, 1.2, (t) => [X.stop + .9, 2.45, -2.9, lerp(.40, .50, S(t, 23, 26)), .13, 15.4, 30]],
  [25.3, 1.5, (t) => { const c = carAt(t); const q = S(t, 28.5, 29.7); return [c[0] + lerp(.42, .50, q), .95, lerp(-2.2, -2.75, q), lerp(.62, .60, q), lerp(.88, .84, q), lerp(9.9, 13.4, q), 30]; }],
  [31.7, 1.9, (t) => [lerp(carAt(t)[0] + 1.6, X.pit + .1, S(t, 32.6, 34)), 2.72, -2.0, lerp(.60, -.36, (t - 32.6) / 8.6), lerp(.14, .12, S(t, 33, 41)), 15.0, 30]],
  [40.9, 1.7, (t) => [numX(t), 4.15, -6.0, .06, .065, 22.0, 30]],
  [48.8, 1.7, (t) => { const c = carAt(t); return [c[0] + 4.3, 5.1, -1.35, -1.50, .048, 26.5, 32]; }],
  [57.0, 2.0, (t) => [X.fin + lerp(.1, -.42, S(t, 58.6, 64)), lerp(4.1, 3.75, S(t, 58, 64)), -9, lerp(-.10, .02, S(t, 58.6, 64)), lerp(.17, .125, S(t, 58, 62)), lerp(28.6, 27.3, S(t, 58.5, 64)), 30]]
];
function camAt(t) { let i = 0; while (i < CAMS.length - 1 && t >= CAMS[i + 1][0]) i++; const [a, d, f] = CAMS[i], b = f(t); if (!i || t >= a + d) return b; const p = camPrev(i - 1, t), e = ease(u01(t, a, a + d)); return b.map((v, k) => lerp(p[k], v, e)); }
function camPrev(i, t) { const [a, d, f] = CAMS[i], b = f(t); if (!i || t >= a + d) return b; const p = camPrev(i - 1, t), e = ease(u01(t, a, a + d)); return b.map((v, k) => lerp(p[k], v, e)); }
// 光： [時刻, 光]
const SUN = [[0, 'pale'], [8.4, 'pale'], [11.4, 'day'], [40.8, 'day'], [41.9, 'night'], [48.95, 'night'], [49.75, 'dawn'], [56.6, 'dawn'], [59.0, 'day'], [64, 'day']];
let v, PINS, tumble, car2, arrows, leafs;
// 点検する8か所（車の上の位置）
const SPOT = [[2.02, .80, .52], [1.02, 1.36, 0], [.62, .98, .38], [1.32, .42, .76], [-.55, .82, .84], [-.55, 1.74, 0], [-1.35, .90, .84], [-2.05, 1.05, .30]];
async function build() {
  v = await LP3D.carTown(document.getElementById('c'), { map: 3072 }); const { U, K, W } = v, T = LP3D.THREE;
  car2 = await v.mk('mint'); car2.group.position.set(X.fin, .311, -10.8); car2.group.rotation.y = -.5; W.add(car2.group);
  // ころがる草
  tumble = new T.Group(); { const m = new T.MeshStandardMaterial({ color: '#b98a52', roughness: 1 }), r = rng(3); for (let i = 0; i < 13; i++) { const q = new T.Mesh(new T.TorusGeometry(.34 + r() * .08, .017, 6, 30, P * (1.2 + r())), m); q.rotation.set(r() * 6, r() * 6, r() * 6); q.castShadow = true; tumble.add(q); } } W.add(tumble);
  // 道の上の矢印（しんが示す道）
  arrows = new T.Group(); { const s = new T.Shape(); s.moveTo(-.55, -.80); s.lineTo(.10, 0); s.lineTo(-.55, .80); s.lineTo(.02, .80); s.lineTo(.68, 0); s.lineTo(.02, -.80); s.closePath(); const g = new T.ShapeGeometry(s).rotateX(-P / 2); for (let i = 0; i < 9; i++) { const q = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#c9fff0', transparent: true, depthWrite: false, toneMapped: false })); q.position.set(i * 1.75, .03, 0); arrows.add(q); } } W.add(arrows);
  U.staff.userData.tieOk = 1; await new Promise((r) => setTimeout(r, 500));
}
function sit(p) { const u = p.userData; for (const l of u.leg) { l.rotation.x = -1.42; l.position.y = .44; } }
function stand(p) { const u = p.userData; for (const l of u.leg) { l.rotation.x = 0; l.position.y = .42; } }
let lastK = -1, lastC = -1;
function pose(t) {
  const { U, car, arm } = v; let i = 0; while (i < SUN.length - 2 && t >= SUN[i + 1][0]) i++; const c = carAt(t), cm = camAt(t);
  let L; if (t > 3.9 && t < 8.6) { const k = Math.sin(P * u01(t, 4.2, 8.4)) * .55; L = v.look.set('pale', 'eve', k, { x: cm[0], z: cm[2] }); } else L = v.look.set(SUN[i][1], SUN[i + 1][1], S(t, SUN[i][0], SUN[i + 1][0]), { x: cm[0] + (t > 49 && t < 58 ? 5 : 0), z: cm[2] + 2 }); v.tint(L); v.look.span(cm[5] > 26 ? 21 : 17);
  // 車
  const g = car.group; g.position.set(c[0], c[1], c[2]); g.rotation.y = c[3]; const a = carAt(t - .05), sp = Math.hypot(c[0] - a[0], c[2] - a[2]) / .05, b = carAt(t - .15), acc = (sp - Math.hypot(a[0] - b[0], a[2] - b[2]) / .10) / .1; g.rotation.z = clamp(acc * .0011, -.022, .022); g.position.y += Math.sin(t * 17) * .004 * Math.min(1, sp / 5);
  if (t < 10.5) { let d = 0, p = carAt(8.6); for (let q = 8.6; q < t; q += .05) { const n = carAt(q); d += Math.hypot(n[0] - p[0], n[2] - p[2]); p = n; } car.spin(-d / .32); } else car.spin(-(c[0] + 6) / .32);
  car.steer(t < 10.5 ? clamp((c[3] - carAt(t + .12)[3]) * -2.4, -.5, .5) : 0); const nt = S(t, 41.2, 42.0) * (1 - S(t, 50.0, 51)); car.lights(Math.max(nt, t > 7.9 && t < 8.7 && Math.sin((t - 7.9) * P * 5) > 0 ? 1 : 0, t > 59.8 && t < 60.8 && Math.sin((t - 59.8) * P * 4) > 0 ? .8 : 0));
  // 1 ショールーム
  const k = lerp(.42, 1, S(t, .1, 1.9)); if (t < 12 && Math.abs(k - lastK) > .001) { v.report(U.S0, k); lastK = k; } v.clock(U.S0, 9.8 + t * .02 + 8.2 * io(t, 4.1, 8.2)); if (t < 13) v.wavef(U.S0, t); if (t > 54) { v.wavef(U.S1, t); v.clock(U.S1, 10.1 + t * .02); }
  { const s = U.staff, q = s.userData, z = t > 8.55; s.position.set(-3.3, .16 + (z ? Math.abs(Math.sin(clamp((t - 8.55) * 4.2, 0, P))) * .22 : 0), -8.9); q.head.rotation.y = z ? .55 : .55 * Math.sin(clamp((t - 4.4) * 1.9, 0, P * 2)); const h = Math.sin(P * u01(t, 6.9, 8.0)); q.body.scale.y = 1 - .035 * h; q.head.rotation.x = .28 * h; arm(s, 1, z ? -2.5 * easeOut(u01(t, 8.55, 8.8)) : -.05 * h, z ? .25 : 0); arm(s, -1, z ? -2.5 * easeOut(u01(t, 8.55, 8.8)) : -.05 * h, z ? .25 : 0); U.staff2.userData.head.rotation.x = .10 + .16 * Math.sin(t * 1.3); }
  { const q = u01(t, 4.7, 8.1); tumble.visible = q > 0 && q < 1; tumble.position.set(lerp(8.4, -9.5, q), .50 + Math.abs(Math.sin(q * 15)) * .34, -5.4); tumble.rotation.z = q * 40; }
  // 2-1 看板
  if (t > 9 && t < 17) U.b1s.userData.draw(t);
  // 2-2 ふえる看板
  U.mb.forEach((m, j) => { const t0 = j === 0 ? 14.9 : 15.75 + (j - 1) * .235, e = u01(t, t0, t0 + .32); m.visible = e > 0; m.scale.setScalar(m.userData.s * Math.max(.001, easeBack(e))); });
  // 2-3 社内の人
  { const n = Math.round(12 + 116 * io(t, 19.3, 21.4)); if (t > 17 && t < 25 && n !== lastC) { U.phs.userData.draw((n - 12) / 116); lastC = n; } }
  U.crowd.forEach((p, j) => { const q = p.userData, tr = easeBack(u01(t, 21.25 + j * .045, 21.75 + j * .045)), r0 = P + [.75, .45, .15, -.15, -.45, -.8, 1.1][j] * .55; p.rotation.y = lerp(r0, [.16, .10, .04, -.03, -.10, -.16, .2][j], tr); p.position.y = .08 + Math.abs(Math.sin(t * P * 2 + j * .9)) * .07 * (1 - tr) + Math.sin(P * u01(t, 21.25 + j * .045, 21.75 + j * .045)) * .30; const up = 1 - tr; arm(p, 1, -2.7 * up + tr * -.1, .1 * up + .06 * Math.sin(t * 7 + j) * up); arm(p, -1, -2.7 * up * (j % 2) + tr * -.1, .1); const h = q.heart, f = ((t * .95 + j * .37) % 1.3) / 1.3; h.visible = t > 19.2 && t < 23.6 && up > .02; h.position.set(p.position.x + Math.sin(f * 6 + j) * .22, 1.9 + f * 2.3, p.position.z + .1); h.scale.setScalar(.21 * Math.min(1, f * 5) * (1 - smooth(.75, 1, f)) * up + .0001); h.rotation.y = Math.sin(t * 3 + j) * .5; });
  // 3 助手席
  { const on = t > 25.0 && t < 33.2, ag = U.ag, sh = U.shin; U.lift(t < 29 ? ease(u01(t, 25.55, 26.75)) : 1 - easeOut(u01(t, 31.45, 32.35))); ag.visible = t > 22.5 && t < 34; ag.position.set(.28, .42, .38); ag.rotation.y = P / 2; sit(ag); const big = lerp(.77, 1, easeBack(u01(t, 25.95, 26.55))) - .23 * S(t, 31.35, 31.75); ag.scale.setScalar(t < 25.95 ? .77 : big); sh.scale.setScalar(t > 31 ? big : 1); arm(ag, 1, -1.05 + Math.sin(t * 3) * .05, -.05); arm(ag, -1, -1.05 - Math.sin(t * 3) * .05, -.05); ag.userData.head.rotation.y = -.42 * S(t, 28.1, 28.5) * (1 - S(t, 29.6, 30));
    sh.visible = t > 17 && t < 34; const h = u01(t, 27.15, 28.0), G = v.car.group.position, s0 = [X.stop + 2.0, .08, -5.0], s1 = [G.x + .28, G.y + .42, G.z - .38]; const e = h; if (h < 1) { sh.position.set(lerp(s0[0], s1[0], e), lerp(s0[1], s1[1], e) + Math.sin(P * e) * 1.9, lerp(s0[2], s1[2], e)); sh.rotation.y = lerp(-.25, P / 2, ease(e)); if (h > .35) sit(sh); else stand(sh); arm(sh, 1, h > 0 ? -2.6 : -2.75, h > 0 ? .2 : .25 + Math.sin(t * 9) * .22); arm(sh, -1, h > 0 ? -2.4 : -.9, .05); } else { sh.position.set(...s1); sh.rotation.y = P / 2; sit(sh); arm(sh, -1, -.95, -.05); arm(sh, 1, t > 28.9 && t < 31.4 ? -1.62 : -.85, -.05); }
    U.sheet.position.set(-.06, .74, .36); U.sheet.rotation.set(-.42, 0, 0); sh.userData.head.rotation.x = h >= 1 ? .06 : 0; sh.userData.head.rotation.y = h >= 1 ? .30 * S(t, 28.1, 28.5) * (1 - S(t, 29.4, 29.8)) : 0;
    const q = S(t, 28.9, 29.5) * (1 - S(t, 31.5, 32.1)); arrows.visible = q > 0; arrows.position.set(G.x + 3.0, 0, LANE); arrows.children.forEach((m, j) => { m.material.opacity = q * (.25 + .75 * Math.max(0, Math.sin((t * 1.5 - j * .16) * P * 2)) ** 2) * (1 - j / 11) * S(t, 28.9 + j * .06, 29.1 + j * .06); }); }
  // 4 点検ピット
  { const q = u01(t, 34.2, 37.9), r = U.ring; r.visible = q > 0 && q < 1; r.position.x = X.pit + lerp(2.75, -2.75, q); r.children[0].material.opacity = Math.min(1, Math.sin(P * q) * 6); }
  // 5 数字
  U.numM.forEach((m) => { m.emissiveIntensity = .55 * S(t, 41.4, 43); }); U.num.forEach((n, j) => { const t0 = [42.95, 45.45, 47.45][j], e = u01(t, t0, t0 + .5); n.visible = e > 0; n.scale.set(2.45, 2.45 * Math.max(.001, easeBack(e)), 2.2); n.position.y = 2.0 + Math.sin(P * u01(t, t0, t0 + .5)) * .5; });
  // 6 料金
  U.sg.forEach((s, j) => { const t0 = [50.05, 51.45, 52.85][j], e = u01(t, t0, t0 + .45); s.visible = e > 0; s.rotation.z = (1 - easeOut(e)) * 0; s.scale.set(1, Math.max(.001, easeBack(e)), 1); }); U.gan.visible = t > 45;
  // 7 にぎやかなショールーム
  U.live.forEach((p, j) => { const q = p.userData, h = Math.abs(Math.sin((t * 2 + j * .37) * P)) * .10 * S(t, 59, 60); p.position.y = .16 + h - (p.position.z > -6.7 ? .08 : 0); if (j === 2 || j === 3 || j === 0 || j === 10) { arm(p, 1, -2.75, .22 + Math.sin(t * 9 + j) * .22); } else if (j === 4 || j === 9) { arm(p, 1, -1.15, .35); } else arm(p, 1, -.15 + Math.sin(t * 2 + j) * .1, 0); q.head.rotation.z = Math.sin(t * 2.2 + j) * .06; });
  U.bal.forEach((b, j) => { const p = b.userData.p; b.position.set(p.x + Math.sin(t * .9 + j) * .16, p.y + Math.sin(t * 1.3 + j * 2) * .12, p.z); b.rotation.z = Math.sin(t * .9 + j) * .10; });
  { const { im, d } = U.conf, q = t - 59.3, T = LP3D.THREE, m = new T.Matrix4(), e = new T.Euler(), qn = new T.Quaternion(), s = new T.Vector3(1, 1, 1), p = new T.Vector3(); im.visible = q > 0; if (q > 0) { d.forEach((f, j) => { const a = q - f[4] * .6, sd = j % 2 ? 1 : -1; if (a < 0) { s.setScalar(.0001); p.set(0, -5, 0); } else { s.setScalar(1.5); const w = 1 - Math.exp(-a * 1.6); p.set(X.fin + sd * (9.2 - w * (2 + 9.5 * f[0])), 1 + w * (4.5 + 6 * f[1]) - 1.05 * a * a - a * .4, -5.2 + (f[2] - .5) * 5 + Math.sin(a * 3 + j) * .25); } m.compose(p, qn.setFromEuler(e.set(a * (3 + f[3] * 5), a * 4 + j, a * 2)), s); im.setMatrixAt(j, m); }); im.instanceMatrix.needsUpdate = true; } }
  U.clouds.position.x = t * .25; v.cam(...cm);
}
// 速い動きのぶれ：1コマを何枚に分けるか（3Dは1枚ずつが重いので、多くて5枚）
window.mb = (t) => { const a = camAt(t), b = camAt(t + .5 / 30), f = (c) => { const ce = Math.cos(c[4]); return [c[0] + Math.sin(c[3]) * ce * c[5], c[1] + Math.sin(c[4]) * c[5], c[2] + Math.cos(c[3]) * ce * c[5]]; }, p = f(a), q = f(b); const mv = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) / a[5] + Math.abs(a[3] - b[3]) + Math.abs(a[4] - b[4]); return Math.max(1, Math.min(5, Math.ceil(mv * 2350 / 16))); };
