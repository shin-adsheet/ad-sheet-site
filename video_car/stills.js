// ページに置く絵：pose(t) で場面を作ってから、カメラだけ置き直す
const cam = (...a) => { v.cam(...a); v.stage.render(); };
let tealP = null;
window.SHOT = {
  // 1画面目：ひまなショールーム（6秒でひと回り）
  hero(t, pc) {
    const q = t / 6, U = v.U; pose(2.6); const L = v.look.set('pale', 'eve', .30, { x: -1, z: -9 }); v.tint(L); v.look.span(12); v.report(U.S0, 1); v.wavef(U.S0, q * P * 2 / 2.6 * 3);
    U.S0.h[0].rotation.z = -q * P * 2 - 1.2; U.S0.h[1].rotation.z = -q * P * 24; U.S0.st.visible = false;
    const s = U.staff, u = s.userData; s.position.set(-1.40, .16, -6.35); s.rotation.y = .20; const e = (a, b) => ease(u01(q, a, b)); u.head.rotation.y = .62 * (e(.04, .12) - e(.24, .32)) - .55 * (e(.30, .38) - e(.52, .60)); const h = Math.sin(P * u01(q, .64, .92)); u.body.scale.y = 1 - .04 * h; u.head.rotation.x = .30 * h; v.arm(s, 1, -.06 * h, 0); v.arm(s, -1, -.06 * h, 0);
    const r = u01(q, .30, .86); tumble.visible = r > 0 && r < 1; tumble.position.set(lerp(4.6, -5.4, r), .60 + Math.abs(Math.sin(r * 11)) * .26, -7.6); tumble.rotation.z = r * 26; tumble.scale.setScalar(.72);
    U.staff2.userData.head.rotation.x = .10; for (const o of U.S0.g.children) if (o.position.x < -3.9 && Math.abs(o.position.x) < 8) o.visible = !pc;
    if (pc) { s.position.x = -2.55; cam(-3.45, 1.80, -8.6, .10, .035, 10.4, 30); } else cam(.02, 1.55, -8.6, .16, .03, 9.2, 30);
  },
  i1() { pose(13.6); v.car.group.position.x = 30.4; v.look.set('day', 'day', 0, { x: 36, z: -4 }); cam(35.9, 4.55, -7.4, .11, .045, 13.9, 30); },
  i2() { pose(18.85); v.car.group.position.x = 200; cam(63.3, .55, -20, .02, .25, 30, 30); },
  i3() { pose(22.6); v.U.mb.forEach((m) => { m.visible = false; }); v.car.group.position.x = 200; for (const p of v.U.crowd) p.userData.heart.visible = false; const c = v.U.crowd; c.slice(0, 7).forEach((p, i) => { if (i < 5) { const h = p.userData.heart; h.visible = true; h.position.set(p.position.x + [.1, -.1, .5, -.45, .1][i], [2.35, 2.75, 2.2, 2.2, 2.75][i], p.position.z - .3); h.scale.setScalar([.22, .17, .15, .15, .2][i]); h.rotation.y = .2 - i * .1; } }); cam(86.0, 2.55, -7.4, -.02, .065, 12.4, 30); },
  seat(bg) {
    const T = LP3D.THREE; pose(29.2); const S = v.stage.scene; S.add(v.U.shin); v.W.visible = false; if (!tealP) { tealP = new T.Mesh(new T.PlaneGeometry(80, 80), new T.MeshStandardMaterial({ color: bg, roughness: .95 })); tealP.rotation.x = -P / 2; tealP.receiveShadow = true; S.add(tealP); } tealP.position.set(v.car.group.position.x, .001, 0); tealP.material.color.set(bg);
    const g = v.car.group.position; S.fog.near = 200; S.fog.far = 400; v.look.set('day', 'day', 0, { x: g.x, z: LANE }); cam(g.x + .06, .70, LANE - .12, .60, .86, 9.5, 30);
    const at = (o, y) => { o.updateWorldMatrix(true, false); const p = v.stage.project(new T.Vector3(0, y, 0).applyMatrix4(o.matrixWorld)); return [p.x / v.stage.w * 100, p.y / v.stage.h * 100].map((x) => +x.toFixed(1)); };
    return { shin: at(v.U.shin, 1.18), ag: at(v.U.ag, .74) };
  },
  seatEnd() { v.W.add(v.U.shin); v.W.visible = true; if (tealP) tealP.position.y = -50; v.stage.scene.fog.near = 60; v.stage.scene.fog.far = 190; },
  end(w) { pose(62.6); v.W.traverse((o) => { if (o.isInstancedMesh && o.count === 12) o.visible = !w; }); v.U.conf.im.visible = false; if (w) cam(X.fin + .3, 2.95, -9, 0, .10, 18.0, 30); else cam(X.fin + .25, 3.05, -9, -.03, .115, 24.6, 30); },
  og() { SHOT.hero(2.0, true); cam(-3.05, 1.72, -8.6, .10, .035, 11.2, 30); }
};
window.READY = (async () => { await document.fonts.load('900 40px LatoV', '0123456789'); await build(); return true; })();
