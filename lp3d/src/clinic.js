// クリニック：気になる場所（生え際・頭頂部・全体）を、立体の頭で示す説明用の模型
import { THREE, Stage, addLights, softShadow, smooth, clamp, rng, easeOut } from './core.js';

const CROWN = new THREE.Vector3(0, 0.8, -0.6).normalize();

// 頭の形（単位球の方向 → 少し人の頭らしく変形した位置）
function deform(dx, dy, dz) {
  let x = dx * 0.86, y = dy * 1.13, z = dz * 0.98;
  if (dz < 0) z *= 1 + 0.1 * smooth(0, -0.8, dz) * smooth(-0.6, 0.4, dy);
  const t = smooth(0.15, -1.0, dy);
  x *= 1 - 0.2 * t;
  z *= dz > 0 ? 1 - 0.08 * t : 1 - 0.4 * t;
  const f = smooth(0.35, 0.8, dz);
  const ny = clamp((0.16 - dy) / 0.36, 0, 1);
  const ridge = Math.exp(-Math.pow(dx / (0.065 + 0.07 * ny), 2)) * smooth(0.22, 0.12, dy) * smooth(-0.3, -0.2, dy);
  z += f * ridge * (0.025 + 0.085 * ny * ny);
  z += f * 0.035 * Math.exp(-Math.pow((dy - 0.22) / 0.06, 2)) * Math.exp(-Math.pow(dx / 0.45, 2));
  for (const sx of [-1, 1]) z -= f * 0.055 * Math.exp(-(Math.pow((dx - sx * 0.3) / 0.12, 2) + Math.pow((dy - 0.08) / 0.07, 2)));
  z += f * 0.022 * Math.exp(-(Math.pow(dx / 0.15, 2) + Math.pow((dy + 0.45) / 0.045, 2)));
  z += f * 0.04 * Math.exp(-(Math.pow(dx / 0.3, 2) + Math.pow((dy + 0.8) / 0.14, 2)));
  return [x, y, z];
}

// 髪の生えている範囲（方向で判定）。戻り値：生え際からの高さ（0より大きいと髪）
function hairline(dx, dy, dz) {
  const front = smooth(-0.55, 0.75, dz);
  const temple = smooth(0.35, 0.8, Math.abs(dx)) * smooth(0, 0.6, dz);
  const h = -0.55 + 0.9 * front - 0.04 * temple;
  return dy - h;
}

function buildBust(mat) {
  const g = new THREE.Group();
  const sg = new THREE.SphereGeometry(1, 128, 96);
  const p = sg.attributes.position;
  const dir = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const dx = p.getX(i), dy = p.getY(i), dz = p.getZ(i);
    dir[i * 3] = dx; dir[i * 3 + 1] = dy; dir[i * 3 + 2] = dz;
    const [x, y, z] = deform(dx, dy, dz);
    p.setXYZ(i, x, y, z);
  }
  sg.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
  sg.computeVertexNormals();
  sg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3));
  const hmat = mat.clone();
  hmat.vertexColors = true;
  const head = new THREE.Mesh(sg, hmat);
  g.add(head);
  // 耳
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mat);
    ear.scale.set(0.09, 0.22, 0.15);
    ear.position.set(s * 0.8, -0.02, -0.06);
    ear.rotation.set(0, s * 0.35, s * -0.08);
    g.add(ear);
  }
  // 首と胸像
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.47, 1.2, 64, 1, true), mat);
  neck.position.y = -1.3;
  g.add(neck);
  const prof = [[0.47, -1.85], [0.62, -2.02], [1.05, -2.18], [1.38, -2.33], [1.58, -2.52], [1.66, -2.78], [1.68, -3.0], [0.0, -3.0]].map((a) => new THREE.Vector2(a[0], a[1]));
  const bust = new THREE.Mesh(new THREE.LatheGeometry(prof, 96), mat);
  bust.scale.set(1, 1, 0.56);
  g.add(bust);
  return { group: g, headGeo: sg, head };
}

// 光る範囲（シェーダー）
function zoneMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    uniforms: { uMode: { value: -1 }, uMix: { value: 0 }, uTime: { value: 0 }, uColor: { value: new THREE.Color('#e0954f') }, uCrown: { value: CROWN } },
    vertexShader: `attribute vec3 aDir; varying vec3 vDir; varying vec3 vN; varying vec3 vV;
      void main(){ vDir=aDir; vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform int uMode; uniform float uMix; uniform float uTime; uniform vec3 uColor; uniform vec3 uCrown; varying vec3 vDir; varying vec3 vN; varying vec3 vV;
      float sm(float a,float b,float x){ return smoothstep(a,b,x); }
      float hl(vec3 d){ float front=sm(-0.55,0.75,d.z); float temple=sm(0.35,0.8,abs(d.x))*sm(0.,0.6,d.z); return d.y-(-0.55+0.9*front-0.04*temple); }
      void main(){
        float w=0.;
        float h=hl(vDir);
        if(uMode==0){ w=sm(0.28,0.0,abs(h-0.06))*sm(0.1,0.55,vDir.z); }
        else if(uMode==1){ w=sm(0.62,0.12,distance(normalize(vDir),uCrown)); }
        else if(uMode==2){ w=sm(-0.05,0.2,h)*0.75; }
        float rim=pow(1.-max(dot(vN,vV),0.),2.);
        float pulse=0.6+0.4*sin(uTime*2.6);
        float lines=0.75+0.25*sin((vDir.y*38.)-uTime*3.);
        float a=w*uMix*(0.42*pulse*lines+0.25*rim);
        gl_FragColor=vec4(uColor*a,a);
      }`
  });
}

export function clinic(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 28, az: 0.55, el: 0.16, dist: 11.8, target: [0, -1.15, 0], minEl: -0.1, maxEl: 1.35, auto: 0.18, env: 0.75, exposure: 1.02 });
  const sc = st.scene;
  addLights(sc, { hemi: 0.45, key: 1.25, keyColor: 0xfff1e2, keyPos: [3, 6, 5], rim: 0.9, rimColor: 0xbfe0dc, rimPos: [-5, 3, -5] });
  const mat = new THREE.MeshPhysicalMaterial({ color: '#efe6da', roughness: 0.52, clearcoat: 0.2, clearcoatRoughness: 0.4, sheen: 0.4, sheenColor: new THREE.Color('#fff4e6'), sheenRoughness: 0.6 });
  const { group, headGeo } = buildBust(mat);
  // 頭の地肌の色（髪の範囲は濃い色。うすくなる場所は地肌の色に近づける）
  const cAttr = headGeo.attributes.color, dAttr = headGeo.attributes.aDir;
  const SKIN = new THREE.Color('#ffffff'), HAIRC = new THREE.Color('#2b2019').multiplyScalar(1 / 0.94);
  const vInfo = [];
  for (let i = 0; i < cAttr.count; i++) {
    const dx = dAttr.getX(i), dy = dAttr.getY(i), dz = dAttr.getZ(i);
    const h = hairline(dx, dy, dz);
    const ear = Math.abs(dx) > 0.7 && dy < 0.22 && dz < 0.35 && dz > -0.55 ? 1 : 0;
    const base = smooth(-0.03, 0.07, h) * (1 - ear);
    const fz = smooth(0.1, 0.55, dz);
    const zHair = fz > 0.01 && h < 0.3 && h > -0.05 ? smooth(0.3, 0.0, h) * fz : 0;
    const zCrown = smooth(0.62, 0.1, new THREE.Vector3(dx, dy, dz).distanceTo(CROWN));
    vInfo.push({ base, zHair, zCrown, cur: base, tgt: base });
  }
  const tc = new THREE.Color();
  const paintScalp = () => { for (let i = 0; i < vInfo.length; i++) { tc.copy(SKIN).lerp(HAIRC, vInfo[i].cur); cAttr.setXYZ(i, tc.r, tc.g, tc.b); } cAttr.needsUpdate = true; };
  paintScalp();
  sc.add(group);
  // 台
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.52, 0.3, 96), new THREE.MeshPhysicalMaterial({ color: '#1f4b4a', roughness: 0.35, clearcoat: 0.6 }));
  base.position.y = -3.17;
  sc.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.018, 12, 120), new THREE.MeshStandardMaterial({ color: '#c8935f', metalness: 0.9, roughness: 0.3 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = -3.02;
  sc.add(ring);
  const sh = softShadow(5.2, 5.2, 0.45);
  sh.position.y = -3.3;
  sc.add(sh);

  // 光る範囲
  const zm = zoneMaterial();
  const zmesh = new THREE.Mesh(headGeo, zm);
  zmesh.scale.setScalar(1.004);
  zmesh.renderOrder = 3;
  group.add(zmesh);

  // 髪（細い円柱をたくさん並べる）
  const N = 11000;
  const sg = new THREE.CylinderGeometry(0.003, 0.0068, 1, 5, 1);
  sg.translate(0, 0.5, 0);
  const hm = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.48, metalness: 0.0, sheen: 0.25, sheenColor: new THREE.Color('#5a4535') });
  const hair = new THREE.InstancedMesh(sg, hm, N);
  hair.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const R = rng(7);
  const info = [];
  const tmp = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), m4 = new THREE.Matrix4(), col = new THREE.Color();
  let n = 0, guard = 0;
  while (n < N && guard < 200000) {
    guard++;
    const u = R() * 2 - 1, th = R() * Math.PI * 2, rr = Math.sqrt(1 - u * u);
    const dx = rr * Math.cos(th), dy = u, dz = rr * Math.sin(th);
    const h = hairline(dx, dy, dz);
    if (h < 0) continue;
    if (Math.abs(dx) > 0.7 && dy < 0.22 && dz < 0.35 && dz > -0.55) continue; // 耳のまわり
    const [x, y, z] = deform(dx, dy, dz);
    const pos = new THREE.Vector3(x, y, z).multiplyScalar(0.992);
    const nrm = new THREE.Vector3(dx / 0.86, dy / 1.13, dz / 0.98).normalize();
    const comb = new THREE.Vector3(dx * 0.25, -0.45, -0.75);
    const dir = nrm.clone().multiplyScalar(0.55).add(comb).add(new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.22)).normalize();
    const len = 0.06 + R() * 0.035 + 0.035 * smooth(0, 0.5, h);
    const d = new THREE.Vector3(dx, dy, dz);
    const fz = smooth(0.1, 0.55, dz);
    const zHair = fz > 0.01 && h < 0.3 ? (1 - h / 0.3) * fz : 0; // 生え際に近いほど 1
    const zCrown = smooth(0.62, 0.1, d.distanceTo(CROWN));
    info.push({ pos, dir, len, zHair, zCrown, r: R(), s: 1, ts: 1, light: 0, tl: 0 });
    n++;
  }
  hair.count = n;
  const shade = (i) => { const k = info[i]; col.setRGB(0.032 + 0.02 * k.r, 0.022 + 0.013 * k.r, 0.016 + 0.008 * k.r).lerp(new THREE.Color('#c98a56'), k.light * 0.85); hair.setColorAt(i, col); };
  const place = (i) => {
    const k = info[i];
    q.setFromUnitVectors(up, k.dir);
    const s = Math.max(0.0001, k.s);
    m4.compose(k.pos, q, tmp.set(s * 0.8 + 0.2 * (s > 0.01 ? 1 : 0), k.len * s, s * 0.8 + 0.2 * (s > 0.01 ? 1 : 0)));
    hair.setMatrixAt(i, m4);
  };
  for (let i = 0; i < n; i++) { place(i); shade(i); }
  hair.instanceMatrix.needsUpdate = true;
  if (hair.instanceColor) hair.instanceColor.needsUpdate = true;
  group.add(hair);

  // 目印の輪
  const mk = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.15, 48), new THREE.MeshBasicMaterial({ color: '#e0954f', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
  mk.renderOrder = 5;
  group.add(mk);
  const mk2 = mk.clone(); mk2.material = mk.material.clone(); group.add(mk2);

  const VIEWS = [
    { az: 0.28, el: 0.42, dist: 7.0, ty: -0.05 },
    { az: Math.PI - 0.25, el: 1.0, dist: 7.2, ty: -0.15 },
    { az: 0.75, el: 0.62, dist: 8.2, ty: -0.25 }
  ];
  const HOME = { az: 0.55, el: 0.16, dist: 11.8, ty: -1.15 };
  const MARK = [new THREE.Vector3(0, 0.42, 0.8).normalize(), CROWN, new THREE.Vector3(0.0, 1, 0.05).normalize()];
  let mode = -1, anim = 0;
  const zs = { mix: 0 };

  function setArea(i) {
    mode = i;
    zm.uniforms.uMode.value = i;
    zs.mix = 0;
    st.tw.to(zs, 'mix', i < 0 ? 0 : 1, 0.9);
    for (let j = 0; j < n; j++) {
      const k = info[j];
      let keep = 1, light = 0;
      if (i === 0) { const w = k.zHair; if (w > 0) { keep = k.r < 1 - w * 0.95 ? 1 : 0; light = w; } }
      else if (i === 1) { const w = k.zCrown; if (w > 0) { keep = k.r < 1 - w * 0.9 ? (1 - w * 0.35) : 0; light = w; } }
      else if (i === 2) { keep = k.r < 0.7 ? 0.85 : 0; light = 0.2; }
      k.ts = keep; k.tl = light;
    }
    for (const v of vInfo) {
      let thin = 0;
      if (i === 0) thin = v.zHair * 0.9; else if (i === 1) thin = v.zCrown * 0.85; else if (i === 2) thin = 0.3;
      v.tgt = v.base * (1 - thin);
    }
    anim = 1.2;
    if (i >= 0) {
      const p = MARK[i];
      const [x, y, z] = deform(p.x, p.y, p.z);
      const pos = new THREE.Vector3(x, y, z).multiplyScalar(1.12);
      mk.position.copy(pos); mk2.position.copy(pos);
      mk.lookAt(pos.clone().multiplyScalar(2)); mk2.lookAt(pos.clone().multiplyScalar(2));
      st.go(VIEWS[i], 1.2);
    } else st.go(HOME, 1.2);
    st.idle = -4;
    st.start();
  }

  st.updaters.push((dt, t) => {
    zm.uniforms.uTime.value = t;
    zm.uniforms.uMix.value = zs.mix;
    if (anim > 0) {
      anim -= dt;
      const a = 1 - Math.pow(0.002, dt);
      let any = false;
      for (let j = 0; j < n; j++) {
        const k = info[j];
        const ds = k.ts - k.s, dl = k.tl - k.light;
        if (Math.abs(ds) > 0.002 || Math.abs(dl) > 0.002) {
          k.s += ds * a * (0.6 + k.r * 0.8 > 1 ? 1 : 0.6 + k.r * 0.8);
          k.light += dl * a;
          place(j); shade(j); any = true;
        }
      }
      if (any) { hair.instanceMatrix.needsUpdate = true; if (hair.instanceColor) hair.instanceColor.needsUpdate = true; }
      let anyV = false;
      for (const v of vInfo) { const d = v.tgt - v.cur; if (Math.abs(d) > 0.002) { v.cur += d * a; anyV = true; } }
      if (anyV) paintScalp();
    }
    const on = mode >= 0 ? 1 : 0;
    const ph = (t * 0.9) % 1, ph2 = (t * 0.9 + 0.5) % 1;
    mk.scale.setScalar(1 + ph * 2.2); mk.material.opacity = on * (1 - easeOut(ph)) * 0.9;
    mk2.scale.setScalar(1 + ph2 * 2.2); mk2.material.opacity = on * (1 - easeOut(ph2)) * 0.9;
  });
  // 登場のときに少し寄る
  if (!st.reduced) { st.view.dist = 15; st.go({ dist: HOME.dist }, 1.6); }
  st.start();
  return { setArea, reset: () => setArea(-1), stage: st, dispose: () => st.dispose() };
}
