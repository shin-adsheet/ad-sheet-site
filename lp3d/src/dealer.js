// 新車ディーラー：回転台の上の架空の車「HINATA」。色・昼夜・見どころ（スライドドア／荷室／小回り／安全）
import { THREE, Stage, addLights, clamp, easeOut, lerp } from './core.js';
import { buildCar, COLORS } from './car_model.js';

const BODY = { sun: '#e9b84a', mint: '#8fbfaa', pearl: '#efeee8', sky: '#86aed3' };
const ROOF = { sun: '#1f2427', mint: '#1f2427', pearl: '#1f2427', sky: '#f3f2ee' };

function radialTex(stops, size = 256) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, c] of stops) grd.addColorStop(o, c);
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function dealer(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 26, az: 0.95, el: 0.18, dist: 10.4, target: [0, 0.62, 0], minEl: 0.02, maxEl: 1.3, auto: 0.16, env: 0.95, exposure: 1.0 });
  const sc = st.scene;
  const L = addLights(sc, { hemi: 0.5, key: 1.6, keyPos: [5, 8, 6], rim: 0.8, rimPos: [-6, 4, -5] });

  const car = buildCar(opts.color || 'sun');
  const m = car.userData.mats;
  sc.add(car);
  car.position.y = 0.075;

  // 回転台
  const table = new THREE.Group();
  sc.add(table);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.25, 0.075, 160), new THREE.MeshPhysicalMaterial({ color: '#1b2a3d', metalness: 0.5, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }));
  disc.position.y = 0.0375;
  table.add(disc);
  const ringMat = new THREE.MeshStandardMaterial({ color: '#ff8a3d', emissive: '#ff7a2f', emissiveIntensity: 0.35, roughness: 0.4 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.23, 0.022, 10, 200), ringMat);
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.06;
  table.add(ring);
  // 台の上の細い線（回っているのが分かるように）
  const lines = new THREE.Group();
  for (let i = 0; i < 24; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.004, 0.012), new THREE.MeshBasicMaterial({ color: '#41566e' }));
    const a = (i / 24) * Math.PI * 2;
    b.position.set(Math.cos(a) * 2.95, 0.078, Math.sin(a) * 2.95);
    b.rotation.y = -a;
    lines.add(b);
  }
  table.add(lines);
  // 床（まわりに向かって消える）
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(255,255,255,0.55)'], [0.35, 'rgba(255,255,255,0.18)'], [1, 'rgba(255,255,255,0)']]), transparent: true, depthWrite: false, opacity: 0.5 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.001;
  sc.add(floor);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 2.6), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(0,0,0,0.75)'], [0.5, 'rgba(0,0,0,0.35)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.078;
  sc.add(shadow);

  // 夜：ライトの光の筋と路面の明かり
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { opacity: { value: 0 }, uColor: { value: new THREE.Color('#fff0d0') } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
    fragmentShader: 'uniform float opacity; uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float along=pow(vUv.y,2.2); float edge=pow(abs(dot(vN,vV)),1.5); float a=opacity*along*edge; gl_FragColor=vec4(uColor*a,a); }'
  });
  const beams = new THREE.Group();
  for (const z of [0.53, -0.53]) {
    const cg = new THREE.ConeGeometry(0.9, 5.5, 32, 1, true);
    cg.translate(0, -2.75, 0);
    const cone = new THREE.Mesh(cg, beamMat);
    cone.rotation.z = Math.PI / 2 + 0.08;
    cone.position.set(2.12, 0.78, z);
    beams.add(cone);
  }
  sc.add(beams);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.4), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(255,240,210,0.9)'], [0.5, 'rgba(255,230,190,0.35)'], [1, 'rgba(255,230,190,0)']]), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  pool.rotation.x = -Math.PI / 2; pool.position.set(5.2, 0.085, 0);
  sc.add(pool);
  const tailPool = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.6), new THREE.MeshBasicMaterial({ map: radialTex([[0, 'rgba(255,40,50,0.8)'], [1, 'rgba(255,40,50,0)']]), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  tailPool.rotation.x = -Math.PI / 2; tailPool.position.set(-2.8, 0.086, 0);
  sc.add(tailPool);

  // 見どころの印（光る点）
  const dotTex = radialTex([[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,170,110,0.95)'], [0.6, 'rgba(255,122,47,0.35)'], [1, 'rgba(255,122,47,0)']], 128);
  const dot = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, transparent: true, depthTest: false, opacity: 0 }));
  dot.scale.setScalar(0.55);
  dot.renderOrder = 10;
  sc.add(dot);

  // 小回り：地面に描く円
  const turnR = 4.9;
  const arcPts = [];
  for (let i = 0; i <= 200; i++) { const a = (i / 200) * Math.PI * 2; arcPts.push(new THREE.Vector3(Math.sin(a) * turnR, 0.09, -turnR + 0.85 + Math.cos(a) * turnR - 0)); }
  // 円の中心は車の左横（-z 側）。円は車の右前輪のあたりを通る
  const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPts.map((p) => new THREE.Vector3(p.x, p.y, p.z)));
  const arcMat = new THREE.LineDashedMaterial({ color: '#ff7a2f', dashSize: 0.28, gapSize: 0.18, transparent: true, opacity: 0 });
  const arc = new THREE.Line(arcGeo, arcMat);
  arc.computeLineDistances();
  sc.add(arc);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arcPts, true), 240, 0.035, 8, true), new THREE.MeshBasicMaterial({ color: '#ff7a2f', transparent: true, opacity: 0 }));
  sc.add(tube);
  tube.geometry.setDrawRange(0, 0);
  const center = new THREE.Mesh(new THREE.CircleGeometry(0.12, 32), new THREE.MeshBasicMaterial({ color: '#ff7a2f', transparent: true, opacity: 0 }));
  center.rotation.x = -Math.PI / 2; center.position.set(0, 0.09, -turnR + 0.85);
  sc.add(center);

  // 安全：前方へ広がる波と、歩行者
  const waves = [];
  for (let i = 0; i < 4; i++) {
    const w = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 64, 1, -0.7, 1.4), new THREE.MeshBasicMaterial({ color: '#ffb07a', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
    w.rotation.x = -Math.PI / 2; w.position.set(2.1, 0.1, 0);
    sc.add(w); waves.push(w);
  }
  const ped = new THREE.Group();
  const pm = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.6, transparent: true, opacity: 0 });
  const pb = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.75, 6, 16), pm); pb.position.y = 0.62; ped.add(pb);
  const ph = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 16), pm); ph.position.y = 1.32; ped.add(ph);
  ped.position.set(6.4, 0.08, 0.7);
  sc.add(ped);

  // 状態
  const S = { night: 0, focus: -1, fx: { turn: 0, safe: 0, dot: 0 }, col: 0 };
  let colFrom = new THREE.Color(BODY[opts.color || 'sun']), colTo = colFrom.clone(), roofFrom = new THREE.Color(ROOF[opts.color || 'sun']), roofTo = roofFrom.clone();
  m.body.color.copy(colFrom);
  const baseLamp = m.lamp.emissiveIntensity, baseTail = m.tail.emissiveIntensity;

  const VIEWS = {
    door: { az: 0.1, el: 0.12, dist: 10.2, ty: 0.8, tx: -0.2 },
    cargo: { az: -1.05, el: 0.24, dist: 8.6, ty: 0.85, tx: -0.6 },
    turn: { az: 0.6, el: 1.18, dist: 21, ty: 0.0, tx: 0, tz: -1.6 },
    safe: { az: 1.15, el: 0.22, dist: 13, ty: 0.7, tx: 2.4 }
  };
  const DOTS = { door: [-0.25, 0.95, 0.88], cargo: [-2.15, 1.05, 0.0], turn: [1.37, 0.4, 0.85], safe: [2.15, 0.62, 0.0] };
  const HOME = { az: 0.95, el: 0.18, dist: 10.4, ty: 0.62, tx: 0, tz: 0 };
  const KEYS = ['door', 'cargo', 'turn', 'safe'];

  function setColor(k) {
    colFrom = m.body.color.clone(); roofFrom = m.roof.color.clone();
    colTo.set(BODY[k] || BODY.sun); roofTo.set(ROOF[k] || ROOF.sun);
    S.col = 0; st.tw.to(S, 'col', 1, 0.9);
    if (S.focus < 0) st.go({ az: st.view.az + 0.9 }, 1.2);
    st.idle = 0;
    st.start();
  }
  function setNight(on) { st.tw.to(S, 'night', on ? 1 : 0, 1.0); st.start(); }
  function focus(i) {
    S.focus = i;
    const k = KEYS[i];
    st.tw.to(S.fx, 'turn', k === 'turn' ? 1 : 0, k === 'turn' ? 1.6 : 0.4);
    st.tw.to(S.fx, 'safe', k === 'safe' ? 1 : 0, 0.5);
    S.fx.dot = 0; st.tw.to(S.fx, 'dot', k && k !== 'turn' ? 1 : 0, 0.6, easeOut, 0.6);
    if (k) { dot.position.set(...DOTS[k]); st.go(Object.assign({ tz: 0, tx: 0 }, VIEWS[k]), 1.3); }
    else st.go(HOME, 1.3);
    st.idle = -6;
    st.start();
  }

  const c1 = new THREE.Color();
  st.updaters.push((dt, t) => {
    // 色
    m.body.color.copy(colFrom).lerp(colTo, S.col);
    m.roof.color.copy(roofFrom).lerp(roofTo, S.col);
    m.body.clearcoatRoughness = 0.05 + 0.25 * Math.sin(S.col * Math.PI);
    // 昼と夜
    const n = S.night;
    sc.environmentIntensity = lerp(0.95, 0.16, n);
    L.hemi.intensity = lerp(0.5, 0.06, n);
    L.key.intensity = lerp(1.6, 0.25, n);
    L.key.color.set(n > 0.5 ? '#9fb6ff' : '#ffffff');
    L.rim.intensity = lerp(0.8, 0.5, n);
    L.rim.color.set(n > 0.5 ? '#6f8cff' : '#ffffff');
    m.lamp.emissiveIntensity = lerp(baseLamp, 9, n);
    m.tail.emissiveIntensity = lerp(baseTail, 6, n);
    beamMat.uniforms.opacity.value = 0.55 * n;
    pool.material.opacity = 0.75 * n;
    tailPool.material.opacity = 0.5 * n;
    ringMat.emissiveIntensity = lerp(0.35, 2.2, n);
    floor.material.opacity = lerp(0.5, 0.12, n);
    // 回転台は、自動で回るときだけ少し回す
    if (!st.reduced && S.focus < 0) { table.rotation.y += dt * 0.25; }
    // 見どころの点
    dot.material.opacity = S.fx.dot * (0.75 + 0.25 * Math.sin(t * 4));
    dot.scale.setScalar(0.5 + 0.08 * Math.sin(t * 4));
    // 小回り
    const tv = S.fx.turn;
    arcMat.opacity = 0.0;
    tube.material.opacity = Math.min(1, tv * 1.5);
    center.material.opacity = tv;
    const cnt = tube.geometry.index ? tube.geometry.index.count : tube.geometry.attributes.position.count;
    tube.geometry.setDrawRange(0, Math.floor(cnt * clamp(tv, 0, 1)));
    // 安全
    const sv = S.fx.safe;
    for (let i = 0; i < waves.length; i++) {
      const ph = ((t * 0.7) + i / waves.length) % 1;
      const w = waves[i];
      w.scale.setScalar(0.6 + ph * 4.2);
      w.material.opacity = sv * (1 - ph) * 0.8;
    }
    pm.opacity = sv;
    ped.visible = sv > 0.01;
    pb.material.color.copy(c1.set('#ffffff').lerp(new THREE.Color('#ff7a2f'), 0.5 + 0.5 * Math.sin(t * 5)));
  });
  if (!st.reduced) { st.view.az = -0.6; st.view.dist = 16; st.go({ az: HOME.az, dist: HOME.dist }, 1.8); }
  st.start();
  return { setColor, setNight, focus, stage: st, dispose: () => st.dispose() };
}
