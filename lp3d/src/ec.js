// EC：インソールを4つの層に分けて見せる。押した場所を光らせる。着地の流れ（圧のかかり方のイメージ）も表示
import { THREE, Stage, addLights, softShadow, clamp, lerp, easeOut } from './core.js';

const S = 0.0028; // 図面の単位 → 3Dの単位
function outline(sh, inset = 0) {
  // 右足のインソールの輪郭（つま先が y=0、かかとが y=400 付近）
  const k = inset;
  sh.moveTo(92, 8 + k);
  sh.bezierCurveTo(140 - k, 4 + k, 172 - k, 40, 170 - k, 100);
  sh.bezierCurveTo(168 - k, 150, 152 - k, 190, 150 - k, 240);
  sh.bezierCurveTo(148 - k, 300, 156 - k, 340, 140 - k, 372 - k * 0.3);
  sh.bezierCurveTo(126 - k * 0.5, 396 - k, 74 + k * 0.5, 396 - k, 60 + k, 372 - k * 0.3);
  sh.bezierCurveTo(46 + k, 346, 54 + k, 300, 50 + k, 250);
  sh.bezierCurveTo(46 + k, 200, 22 + k, 160, 24 + k, 100);
  sh.bezierCurveTo(26 + k, 40, 52 + k, 12 + k, 92, 8 + k);
  return sh;
}
function geo(shape, depth, bevel = 2.2, segs = 3) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.9, bevelSegments: segs, curveSegments: 40 });
  // 図面は y 下向き → 3D では x=幅, z=長さ（つま先が -z）, y=厚み
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    p.setXYZ(i, (x - 97) * S, z * S, (y - 200) * S);
  }
  g.computeVertexNormals();
  return g;
}
function knitTex() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d');
  g.fillStyle = '#2a3039'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) for (let x = 0; x < 256; x += 4) { const v = 40 + ((x * 7 + y * 13) % 12); g.fillStyle = `rgb(${v},${v + 2},${v + 5})`; g.fillRect(x + ((y / 4) % 2) * 2, y, 2, 3); }
  g.fillStyle = '#05070a';
  for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 16) { g.beginPath(); g.arc(x + 8 + ((y / 16) % 2) * 8, y + 8, 1.6, 0, Math.PI * 2); g.fill(); }
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(0.012, 0.012); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function ec(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 28, az: 0.75, el: 0.62, dist: 2.85, target: [0, 0.3, 0], minEl: 0.1, maxEl: 1.4, auto: 0.22, env: 1.0, exposure: 1.15 });
  const sc = st.scene;
  addLights(sc, { hemi: 0.7, key: 2.2, keyPos: [2, 6, 3], rim: 1.8, rimColor: 0xc8ff3d, rimPos: [-4, 2, -3] });
  const sh = softShadow(2.2, 2.6, 0.5);
  sh.position.y = -0.02;
  sc.add(sh);

  const root = new THREE.Group();
  sc.add(root);
  const insole = new THREE.Group();
  root.add(insole);

  // 1. ベース
  const baseM = new THREE.MeshPhysicalMaterial({ color: '#4a525e', roughness: 0.6, transparent: true });
  const base = new THREE.Mesh(geo(outline(new THREE.Shape()), 9, 2.5), baseM);
  // 2. ヒールカップ（かかと部分）
  const heel = new THREE.Shape();
  heel.moveTo(50, 262); heel.bezierCurveTo(48, 300, 54, 340, 62, 372); heel.bezierCurveTo(76, 394, 124, 394, 138, 372); heel.bezierCurveTo(154, 340, 148, 300, 150, 262); heel.bezierCurveTo(130, 250, 70, 250, 50, 262);
  const hole = new THREE.Path(); hole.absellipse(100, 322, 30, 42, 0, Math.PI * 2, true); heel.holes.push(hole);
  const limeM = new THREE.MeshPhysicalMaterial({ color: '#9fdc00', roughness: 0.45, clearcoat: 0.3, emissive: '#7aa800', emissiveIntensity: 0.0, transparent: true });
  const cup = new THREE.Mesh(geo(heel, 6, 2), limeM);
  // 2b. アーチサポート（内側）
  const arch = new THREE.Shape();
  arch.moveTo(28, 150); arch.bezierCurveTo(60, 140, 92, 150, 104, 190); arch.bezierCurveTo(108, 226, 86, 262, 52, 266); arch.bezierCurveTo(44, 230, 34, 190, 28, 150);
  const archM = limeM.clone();
  const archMesh = new THREE.Mesh(geo(arch, 7, 2), archM);
  // 3. クッション（かかとと前足のジェル）
  const gelM = new THREE.MeshPhysicalMaterial({ color: '#d9ff7a', roughness: 0.15, transmission: 0.0, transparent: true, opacity: 0.88, emissive: '#557a00', emissiveIntensity: 0.25 });
  const gh = new THREE.Shape(); gh.absellipse(100, 322, 34, 48, 0, Math.PI * 2, false);
  const gf = new THREE.Shape(); gf.absellipse(104, 92, 46, 34, 0, Math.PI * 2, false);
  const gel = new THREE.Group();
  gel.add(new THREE.Mesh(geo(gh, 5, 3, 4), gelM));
  gel.add(new THREE.Mesh(geo(gf, 4, 3, 4), gelM));
  // 4. 表面の生地
  const topM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: knitTex(), roughness: 0.9, sheen: 0.5, sheenColor: new THREE.Color('#3a4250'), transparent: true });
  const top = new THREE.Mesh(geo(outline(new THREE.Shape(), 0.5), 2.5, 1.2), topM);
  // 着地の流れ（圧のかかり方）を表示する面
  const heatM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uT: { value: 0 }, uA: { value: 0 } },
    vertexShader: 'varying vec2 vP; void main(){ vP=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float uT; uniform float uA; varying vec2 vP;
      vec3 cmap(float v){ v=clamp(v,0.,1.); vec3 a=vec3(0.05,0.08,0.12), b=vec3(0.55,0.85,0.1), c=vec3(1.,0.85,0.2), d=vec3(1.,0.35,0.15); return v<0.4? mix(a,b,v/0.4) : (v<0.75? mix(b,c,(v-0.4)/0.35) : mix(c,d,(v-0.75)/0.25)); }
      float blob(vec2 p, vec2 c, vec2 r){ vec2 d=(p-c)/r; return exp(-dot(d,d)); }
      void main(){
        float t=fract(uT); vec2 p=vP/0.0028;
        // かかと → 外側 → 前足 → 親指へ
        vec2 c1=vec2(0.,122.), c2=vec2(22.,30.), c3=vec2(4.,-108.), c4=vec2(-30.,-172.);
        float w1=smoothstep(0.,0.08,t)*(1.-smoothstep(0.25,0.4,t));
        float w2=smoothstep(0.15,0.3,t)*(1.-smoothstep(0.45,0.6,t));
        float w3=smoothstep(0.38,0.55,t)*(1.-smoothstep(0.75,0.88,t));
        float w4=smoothstep(0.62,0.78,t)*(1.-smoothstep(0.9,1.,t));
        float v=w1*blob(p,c1,vec2(36.,44.))+w2*blob(p,c2,vec2(30.,58.))*0.8+w3*blob(p,c3,vec2(58.,34.))+w4*blob(p,c4,vec2(22.,22.))*1.1;
        float a=uA*smoothstep(0.03,0.25,v)*0.92;
        gl_FragColor=vec4(cmap(v*1.25),a);
      }`
  });
  const heat = new THREE.Mesh(geo(outline(new THREE.Shape(), 3), 0.2, 0.0001, 1), heatM);
  // カットライン（裏面）
  const cutM = new THREE.LineDashedMaterial({ color: '#c8ff3d', dashSize: 0.012, gapSize: 0.008, transparent: true, opacity: 0 });
  const cuts = new THREE.Group();
  for (const k of [10, 20, 30]) {
    const pts = outline(new THREE.Path(), k).getPoints(80).filter((p) => p.y < 210).map((p) => new THREE.Vector3((p.x - 97) * S, -0.008, (p.y - 200) * S));
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cutM); l.computeLineDistances(); cuts.add(l);
  }

  const layers = [base, cup, archMesh, gel, top];
  layers.forEach((l) => insole.add(l));
  base.add(cuts);
  top.add(heat); heat.position.y = 0.012;
  // 曲がるつま先：目印の光
  const flexM = new THREE.MeshBasicMaterial({ color: '#c8ff3d', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const flexS = new THREE.Shape(); flexS.absellipse(100, 130, 70, 16, 0, Math.PI * 2, false);
  const flex = new THREE.Mesh(geo(flexS, 0.2, 0.0001, 1), flexM);
  top.add(flex); flex.position.y = 0.014;

  const base0 = [0, 0.026, 0.026, 0.045, 0.06];
  const gap = [0, 0.16, 0.16, 0.3, 0.46];
  const P = { ex: 1, heat: 0, flip: 0, focus: -1, foc: 0 };
  const mats = [baseM, limeM, archM, gelM, topM];
  // 見どころ → どの層を光らせるか
  const FOCUS = [[1], [2], [4], [0]];
  const VIEWS = [
    { az: 2.4, el: 0.5, dist: 2.35 },
    { az: -1.0, el: 0.45, dist: 2.3 },
    { az: 0.35, el: 0.85, dist: 2.3 },
    { az: 0.6, el: 0.8, dist: 2.6 }
  ];
  function focus(i) {
    P.focus = i;
    st.tw.to(P, 'foc', i >= 0 ? 1 : 0, 0.6);
    st.tw.to(P, 'flip', i === 3 ? 1 : 0, 1.1);
    st.tw.to(P, 'heat', 0, 0.4);
    st.tw.to(P, 'ex', i === 2 ? 0.25 : 1, 0.9);
    if (i >= 0) st.go(VIEWS[i], 1.1); else st.go({ az: 0.75, el: 0.62, dist: 2.75 }, 1.1);
    st.idle = -5; st.start();
  }
  function gait(on) {
    P.focus = -1;
    st.tw.to(P, 'foc', 0, 0.4);
    st.tw.to(P, 'flip', 0, 0.8);
    st.tw.to(P, 'heat', on ? 1 : 0, 0.8, easeOut, on ? 0.4 : 0);
    st.tw.to(P, 'ex', on ? 0 : 1, 0.9);
    st.go(on ? { az: 0.15, el: 1.2, dist: 2.6 } : { az: 0.75, el: 0.62, dist: 2.75 }, 1.1);
    st.idle = -8; st.start();
  }

  st.updaters.push((dt, t) => {
    const breathe = st.reduced ? 0 : Math.sin(t * 1.2) * 0.012;
    layers.forEach((l, i) => { l.position.y = base0[i] + gap[i] * P.ex + (i ? breathe * i : 0); });
    root.rotation.z = P.flip * Math.PI;
    root.position.y = 0.18 + P.flip * 0.5;
    const hl = FOCUS[P.focus] || [];
    mats.forEach((m, i) => {
      const li = i === 4 ? 4 : i; // index into layers
      const on = hl.includes(li);
      const dim = P.foc * (on ? 0 : 1);
      m.opacity = lerp(1, P.focus === 3 && li === 0 ? 1 : 0.18, dim) * (m === gelM ? 0.88 : 1);
      m.depthWrite = m.opacity > 0.9;
    });
    limeM.emissiveIntensity = (FOCUS[P.focus] || []).includes(1) ? P.foc * (0.45 + 0.35 * Math.sin(t * 4)) : 0;
    archM.emissiveIntensity = (FOCUS[P.focus] || []).includes(2) ? P.foc * (0.45 + 0.35 * Math.sin(t * 4)) : 0;
    flexM.opacity = P.focus === 2 ? P.foc * (0.35 + 0.25 * Math.sin(t * 4)) : 0;
    cutM.opacity = P.focus === 3 ? P.foc : 0;
    heatM.uniforms.uA.value = P.heat;
    heatM.uniforms.uT.value = t * 0.42;
  });
  if (!st.reduced) { P.ex = 0; st.tw.to(P, 'ex', 1, 1.6, easeOut, 0.3); st.view.az = -0.4; st.go({ az: 0.75 }, 1.8); }
  st.start();
  return { focus, gait, stage: st, dispose: () => st.dispose() };
}
