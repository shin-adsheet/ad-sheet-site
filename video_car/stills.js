// ページに置く絵：pose(t) で場面を作ってから、カメラだけ置き直す
const cam = (...a) => { v.cam(...a); v.stage.render(); };
let tealP = null;
window.SHOT = {
  // 1画面目：報告は「好調！」なのに、お客さまの駐車場は「空」（6秒でひと回り）
  hero(t, pc) {
    const q = t / 6, U = v.U; pose(2.6); const L = v.look.set('pale', 'eve', .30, { x: -1, z: -11 }); v.tint(L); v.look.span(13); v.report(U.S0, 1); v.wavef(U.S0, q * P * 2 / 2.6 * 3); U.L0.set(0);
    U.S0.h[0].rotation.z = -q * P * 2 - 1.2; U.S0.h[1].rotation.z = -q * P * 24; U.S0.st.visible = false; U.S0.tt.visible = !!pc; for (const o of U.S0.g.children) if (o.position.z > 9 && o.position.x < 0) o.visible = !pc;
    const r = u01(q, .16, .84); tumble.visible = r > 0 && r < 1; tumble.position.set(lerp(6.2, pc ? -12.5 : -7.2, r), .50 + Math.abs(Math.sin(r * 14)) * .30, -8.6); tumble.rotation.z = r * 34; tumble.scale.setScalar(.85);
    U.L0.sign.position.x = pc ? -4.70 : -4.15; if (pc) cam(-7.0, 2.45, -11.6, .155, .125, 16.3, 30); else cam(-1.95, 1.98, -11.6, .10, .135, 16.4, 30);
  },
  i1() { pose(13.6); v.car.group.position.x = 30.4; v.look.set('day', 'day', 0, { x: 36, z: -4 }); cam(35.9, 4.55, -7.4, .11, .045, 13.9, 30); },
  i2() { pose(18.85); v.car.group.position.x = 200; cam(63.3, .55, -20, .02, .25, 30, 30); },
  i3() { pose(22.4); v.U.mb.forEach((m) => { m.visible = false; }); v.car.group.position.x = 200; v.U.cards.forEach((c, i) => { const f = c.userData.f, w = [.50, .52, .62, .40, .20, .72][i], a = w; f.visible = i < 4; f.position.set(lerp(c.position.x, X.b3 - .8, a), lerp(c.position.y, 1.62, a) + Math.sin(P * a) * .5, -6.3); f.scale.setScalar(.17); f.rotation.y = .2; }); cam(86.0, 2.98, -7.4, -.02, .055, 13.9, 30); },
  seat(bg) {
    const T = LP3D.THREE; pose(29.2); v.U.naviS.userData.draw(1); const S = v.stage.scene; S.add(v.U.navi); v.W.visible = false; if (!tealP) { tealP = new T.Mesh(new T.PlaneGeometry(80, 80), new T.MeshStandardMaterial({ color: bg, roughness: .95 })); tealP.rotation.x = -P / 2; tealP.receiveShadow = true; S.add(tealP); } tealP.position.set(v.car.group.position.x, .001, 0); tealP.material.color.set(bg);
    const g = v.car.group.position; S.fog.near = 200; S.fog.far = 400; v.look.set('day', 'day', 0, { x: g.x, z: LANE }); cam(g.x + .06, .70, LANE - .12, .60, .86, 9.5, 30);
    const at = (o, y) => { o.updateWorldMatrix(true, false); const p = v.stage.project(new T.Vector3(0, y, 0).applyMatrix4(o.matrixWorld)); return [p.x / v.stage.w * 100, p.y / v.stage.h * 100].map((x) => +x.toFixed(1)); };
    return { shin: at(v.U.navi, .34), ag: at(v.U.brief, .22) };
  },
  seatEnd() { v.W.add(v.U.navi); v.W.visible = true; if (tealP) tealP.position.y = -50; v.stage.scene.fog.near = 60; v.stage.scene.fog.far = 190; },
  end(w) { pose(62.6); v.W.traverse((o) => { if (o.isInstancedMesh && o.count === 12) o.visible = !w; }); v.U.conf.im.visible = false; if (w) cam(X.fin - .3, 2.9, -9.5, 0, .16, 20.5, 30); else cam(X.fin + .3, 2.85, -9.5, -.02, .17, 23.0, 30); },
  og() { SHOT.hero(2.6, true); cam(-6.7, 2.40, -11.6, .155, .125, 16.6, 30); }
};
window.READY = (async () => { await document.fonts.load('900 40px LatoV', '0123456789'); await build(); return true; })();
