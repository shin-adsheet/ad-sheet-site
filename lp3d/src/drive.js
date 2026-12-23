// 新車ディーラー：HINATAと走る1日（スクロールで進む）
import * as THREE from 'three';
import { Stage, clamp, lerp, smooth, ease, easeOut, easeBack, rng } from './core.js';
import { loadGlb, parts } from './glb.js';
import { makeHinata, CAR_COLORS } from './hinata.js';
import { Kit, clay, walk, wave } from './toy.js';
import streetBytes from '../models/street.glb';

const C = (h) => new THREE.Color(h);
// 時刻ごとの空と光
const DAY = [
  { t: 6.4, top: '#4f7fc6', mid: '#f3c8a6', low: '#ffb98a', gnd: '#6b6f78', sun: [-0.62, 0.20, -0.76], sc: '#ffb673', si: 2.6, hs: '#ffe6d2', hg: '#8b7d70', hi: 1.2, env: 0.95, grass: '#8fae7f', road: '#6a6870', sea: '#6fa3cf', win: 0.7, ex: 1.02 },
  { t: 7.7, top: '#4c9ae6', mid: '#b9e0fb', low: '#ffecd2', gnd: '#8d9aa0', sun: [0.52, 0.55, 0.62], sc: '#ffe3b6', si: 2.7, hs: '#fff4e4', hg: '#a29c88', hi: 1.05, env: 0.95, grass: '#a4cf8a', road: '#74767d', sea: '#5fb4e6', win: 0.05, ex: 1.0 },
  { t: 11.4, top: '#2f8fe8', mid: '#9fd8fb', low: '#e6f7ff', gnd: '#96a3a6', sun: [0.30, 0.86, 0.46], sc: '#fff5e2', si: 3.0, hs: '#fff8ec', hg: '#a8a894', hi: 1.05, env: 1.0, grass: '#a9d98a', road: '#7d7f86', sea: '#4db2ea', win: 0.0, ex: 1.0 },
  { t: 16.2, top: '#5c8bd2', mid: '#ffd8a8', low: '#ffb777', gnd: '#8f8578', sun: [-0.55, 0.42, 0.62], sc: '#ffbf7a', si: 2.7, hs: '#fff3e6', hg: '#a5977f', hi: 1.5, env: 0.9, grass: '#aeca7c', road: '#8c8c8c', sea: '#7fa9d4', win: 0.15, ex: 1.08 },
  { t: 17.9, top: '#2b3f7c', mid: '#c9748a', low: '#ff9a6a', gnd: '#4f4a5c', sun: [-0.8, 0.16, 0.35], sc: '#ff9560', si: 1.4, hs: '#a8a4d8', hg: '#5d5060', hi: 0.9, env: 0.65, grass: '#6f7f6b', road: '#464a5a', sea: '#586fa8', win: 0.8, ex: 1.0 },
  { t: 18.9, top: '#081230', mid: '#16264f', low: '#33457c', gnd: '#0d1424', sun: [0.35, 0.8, 0.45], sc: '#9db8ff', si: 0.65, hs: '#5068a8', hg: '#1c2338', hi: 0.75, env: 0.36, grass: '#2c4048', road: '#262d3d', sea: '#1d2f5c', win: 1.0, ex: 1.05 }
];
function dayAt(t, out) {
  let i = 0; while (i < DAY.length - 2 && t > DAY[i + 1].t) i++;
  const a = DAY[i], b = DAY[i + 1], k = clamp((t - a.t) / (b.t - a.t), 0, 1);
  for (const n of ['top', 'mid', 'low', 'gnd', 'sc', 'hs', 'hg', 'grass', 'road', 'sea']) { out[n] = out[n] || new THREE.Color(); out[n].copy(a['_' + n] || (a['_' + n] = C(a[n]))).lerp(b['_' + n] || (b['_' + n] = C(b[n])), k); }
  for (const n of ['si', 'hi', 'env', 'win', 'ex']) out[n] = lerp(a[n], b[n], k);
  out.sun = out.sun || new THREE.Vector3(); out.sun.set(lerp(a.sun[0], b.sun[0], k), lerp(a.sun[1], b.sun[1], k), lerp(a.sun[2], b.sun[2], k)).normalize();
  return out;
}
// 章：[はじまり, 終わり]（スクロールの割合）
export const CH = [[0, 0.09], [0.20, 0.36], [0.46, 0.62], [0.70, 0.83], [0.90, 1.0]];
const POS = [0, 62, 104, 146, 127];     // 止まる場所（道のり m）
const TIME = [6.5, 7.7, 11.4, 16.2, 18.9];

const skyVS = 'varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}';
const skyFS = `varying vec3 d;uniform vec3 top,mid,low,gnd,sd,sc;uniform float sp,st;
  float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.9,78.2,37.7)))*43758.5);}
  void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(low,mid,smoothstep(0.,.13,y));c=mix(c,top,smoothstep(.07,.44,y));c=mix(gnd,c,smoothstep(-.10,-.01,y));
  float s=max(0.,dot(n,sd));c+=sc*(pow(s,900.)*6.*sp+pow(s,40.)*.30*sp+pow(s,6.)*.16*sp);
  if(st>.01&&y>.02){vec3 q=n*110.;float r=h(q);float g=length(fract(q)-.5);c+=vec3(.9,.95,1.)*step(.9925,r)*smoothstep(.42,.05,g)*st*smoothstep(.02,.3,y);}
  gl_FragColor=vec4(c,1.);
  #ifdef VIEW
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #endif
  }`;

export async function dealerDrive(canvas, opts = {}) {
  const small = Math.min(window.innerWidth, 9999) < 700;
  const st = new Stage(canvas, { fov: 30, drag: false, env: 1, exposure: 1, pixelRatio: small ? 1.8 : 1.6, shadows: true, dist: 9 });
  const { scene, renderer, camera } = st; renderer.setClearColor(0x9cc4e8, 1); renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.type = THREE.PCFShadowMap;
  const D = dayAt(TIME[0], {});
  // 空
  const SU = { top: { value: C('#fff') }, mid: { value: C('#fff') }, low: { value: C('#fff') }, gnd: { value: C('#fff') }, sd: { value: new THREE.Vector3() }, sc: { value: C('#fff') }, sp: { value: 1 }, st: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(120, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: SU, vertexShader: skyVS, fragmentShader: '#define VIEW\n' + skyFS })); dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);
  const envScene = new THREE.Scene(); envScene.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: SU, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: skyFS })));
  const pm = new THREE.PMREMGenerator(renderer); let envRT = null, envT = -9;
  const refreshEnv = (t) => { const n = pm.fromScene(envScene, 0, 0.1, 60, { size: 128 }); if (envRT) envRT.dispose(); envRT = n; scene.environment = n.texture; envT = t; };
  scene.fog = new THREE.Fog('#cfe3f5', 40, 135);
  const hemi = new THREE.HemisphereLight('#fff', '#888', 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff', 2); sun.castShadow = true; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); const S = sun.shadow.camera; S.left = -13; S.right = 13; S.top = 11; S.bottom = -11; S.near = 1; S.far = 60; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3; scene.add(sun, sun.target);

  const [car, sroot] = await Promise.all([makeHinata({ color: opts.color || 'sun', shadow: 0.62 }), loadGlb(streetBytes)]);
  const K = new Kit(parts(sroot)); scene.add(car.group);
  car.group.traverse((o) => { if (o.isMesh && o.castShadow) o.receiveShadow = false; });

  // ---- 道と地面 ----
  const world = new THREE.Group(); scene.add(world);                      // 車から見て流れていく世界
  const gmat = new THREE.MeshStandardMaterial({ color: '#a9d98a', roughness: 1 }), rmat = new THREE.MeshStandardMaterial({ color: '#747b88', roughness: 0.92 }), wmat = new THREE.MeshStandardMaterial({ color: '#e9e6dc', roughness: 0.95 }), lmat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8 });
  const flat = (w, d, m, x, y, z, p = world) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); q.rotation.x = -Math.PI / 2; q.position.set(x, y, z); q.receiveShadow = true; p.add(q); return q; };
  const ground = new THREE.Group(); scene.add(ground);                     // 動かない（くり返しに見えない）面
  flat(400, 46, gmat, 0, -0.05, 26, ground); flat(400, 8, rmat, 0, 0, 0, ground);
  // 海（奥）と、町側の芝生
  const seaMat = new THREE.ShaderMaterial({ uniforms: { c: { value: C('#5fb4e6') }, l: { value: C('#fff') }, sd: SU.sd, sc: SU.sc, t: { value: 0 }, sp: { value: 1 }, ox: { value: 0 }, fc: { value: C('#fff') } }, vertexShader: 'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}', fragmentShader: `varying vec3 w;uniform vec3 c,l,sd,sc,fc;uniform float t,sp,ox;
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 k=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.5);return mix(mix(k.x,k.y,f.x),mix(k.z,k.w,f.x),f.y);}
    void main(){vec2 p=w.xz+vec2(ox,0.);float d=length(w-cameraPosition);vec3 v=normalize(w-cameraPosition);float a=n(p*vec2(.55,1.5)+t*.5)+n(p*vec2(1.1,2.8)-t*.6);vec3 nn=normalize(vec3((a-1.)*.20,1.,(n(p*vec2(.7,1.9)-t*.45)-.5)*.30));
    vec3 r=reflect(v,nn);float f=pow(1.-max(0.,dot(-v,nn)),3.);vec3 q=mix(c*.82,l,clamp(f*.9+.10,0.,1.));float g=pow(max(0.,dot(normalize(r),sd)),60.);q+=sc*g*1.5*sp;q=mix(q,fc,smoothstep(50.,150.,d)*.85);gl_FragColor=vec4(q,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(420, 130), seaMat); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.9, -72); scene.add(sea);
  const land = new THREE.Group(); world.add(land); const LX = 150, L0 = 44;  // 町の始まり
  const lawn = flat(LX, 17, gmat, L0 + LX / 2, -0.04, -12.6, land); const bank = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.4, 1.2, 40, 1, false, 0, Math.PI), gmat); bank.rotation.y = -Math.PI; bank.position.set(L0, -0.64, -12.6); land.add(bank); const wallB = new THREE.Mesh(new THREE.BoxGeometry(LX, 1.2, 0.5), wmat); wallB.position.set(L0 + LX / 2, -0.62, -21.0); land.add(wallB);
  const seawall = new THREE.Mesh(new THREE.BoxGeometry(400, 1.2, 0.6), wmat); seawall.position.set(0, -0.58, -5.6); seawall.receiveShadow = true; ground.add(seawall); flat(400, 1.6, wmat, 0, 0.02, -4.8, ground); flat(400, 1.4, wmat, 0, 0.02, 4.7, ground);
  // くり返す物：車線・ガードレール・こちら側の植え込み
  const rep = new THREE.Group(); scene.add(rep); const dash = []; for (let i = -12; i <= 12; i++) dash.push(i * 4);
  const dashM = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 0.13).rotateX(-Math.PI / 2), lmat, dash.length); { const m = new THREE.Matrix4(); dash.forEach((x, i) => dashM.setMatrixAt(i, m.makeTranslation(x, 0.006, 0))); } dashM.receiveShadow = true; dashM.frustumCulled = false; rep.add(dashM);
  for (const z of [-3.75, 3.75]) flat(400, 0.12, lmat, 0, 0.006, z, ground);
  const rails = K.many('rail', dash.map((x) => [x, 0.02, -5.15, 0, 1]), { recv: false }); rep.add(rails);
  // 町
  const glow = new THREE.MeshStandardMaterial({ color: '#bcd9ea', roughness: 0.25, emissive: '#ffc873', emissiveIntensity: 0 });
  const put = (n, x, z, r = 0, s = 1, p = world, y = 0) => { const g = K.get(n, null, { recv: true }); g.position.set(x, y, z); g.rotation.y = r; g.scale.setScalar(s); p.add(g); if (K.has(n + '_win')) { const w = K.get(n + '_win', null, { mat: glow, cast: false }); g.add(w); } return g; };
  put('nursery', POS[1] + 1.5, -10.8); put('market', POS[2] + 3.5, -13.2); put('houseA', 82.5, -10.2); put('houseB', 91, -10); put('houseB', 121, -10.2); put('houseA', 129.5, -10.2); put('houseA', 140, -10.4, 0, 1); put('houseB', 149, -10.2); put('houseA', 158, -10.2); put('houseB', 50, -11.2, 0, 0.94);
  world.add(K.many('tree', [[47, 0, -7, 0, 1.5], [55, 0, -6.6, 1, 1.15], [70, 0, -7, 2, 1.5], [74.5, 0, -8.6, 0, 1.8], [87, 0, -7.2, 1, 1.2], [95.5, 0, -7.4, 2, 1.5], [114, 0, -8, 0.4, 1.7], [117, 0, -6.9, 1, 1.15], [125.4, 0, -7, 2, 1.2], [135, 0, -7.4, 0, 1.6], [144.5, 0, -7.4, 1, 1.35], [153.6, 0, -7.2, 2, 1.3], [165, 0, -8, 0, 1.7], [170, 0, -9, 1, 2.0], [52, 0, -17, 0, 2.2], [60, 0, -18, 1, 2.3], [69, 0, -17.6, 2, 2.5], [79, 0, -17.6, 0, 2.2], [97, 0, -18.4, 1, 2.6], [112, 0, -17.6, 2, 2.3], [135, 0, -18, 0, 2.6], [146, 0, -17.6, 1, 2.3], [155, 0, -18, 2, 2.4]]));
  world.add(K.many('hedge', [[85.5, 0, -6.6], [93.4, 0, -6.6], [123, 0, -6.6], [131.8, 0, -6.6], [138, 0, -6.6], [147, 0, -6.6], [156, 0, -6.6]].map((a) => [...a, 0, 0.85])));
  world.add(K.many('bush', Array.from({ length: 34 }, (_, i) => { const r = rng(i + 5); return [40 + i * 4.1 + r() * 2, 0, 7.2 + r() * 5, r() * 6, 0.8 + r() * 0.9]; })));
  // 街灯（夜に光る）
  const LAMPS = [57, 76, 96, 111, 119.5, 127.5, 136, 152].map((x) => [x, 0, -5.4, 0, 1.75]); world.add(K.many('streetlamp', LAMPS));
  const lampTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,226,170,1)'); r.addColorStop(.25, 'rgba(255,206,130,.45)'); r.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const lampSp = [], poolM = new THREE.MeshBasicMaterial({ map: lampTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false }), haloM = new THREE.SpriteMaterial({ map: lampTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false });
  for (const [x, , z] of LAMPS) { const s = new THREE.Sprite(haloM); s.position.set(x, 4.5, z + 0.75); s.scale.setScalar(2.4); world.add(s); const p = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), poolM); p.rotation.x = -Math.PI / 2; p.position.set(x, 0.03, z + 1.6); world.add(p); lampSp.push(s); }
  // 遠くの島と雲
  const isl = new THREE.MeshStandardMaterial({ color: '#7fa3b8', roughness: 1 }); const far = new THREE.Group(); scene.add(far);
  for (const [x, w, h, z] of [[-52, 22, 5, -96], [-24, 15, 3.4, -104], [30, 30, 6.5, -108], [62, 18, 4.2, -100]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), isl); m.scale.set(w, h, 6); m.position.set(x, -1, z); far.add(m); }
  const cloudM = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.18, fog: false }); const clouds = new THREE.Group(); scene.add(clouds); { const r = rng(9); for (let i = 0; i < 7; i++) { const g = new THREE.Group(); for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), cloudM); b.position.set((k - 2) * 1.5, Math.sin(k * 1.6) * 0.45, r() * 0.8); b.scale.set(1.5 + r(), 0.75 + r() * 0.55, 1); g.add(b); } g.position.set(-66 + i * 21 + r() * 6, 21 + r() * 14, -84 - r() * 16); g.scale.setScalar(1.3 + r() * 1.3); clouds.add(g); } }

  const wmats = [];
  // 駐車スペース・回転場・横断歩道
  const line = (x0, z0, x1, z1, w = 0.12) => { const l = Math.hypot(x1 - x0, z1 - z0); const q = flat(l, w, lmat, (x0 + x1) / 2, 0.022, (z0 + z1) / 2); q.rotation.z = -Math.atan2(z1 - z0, x1 - x0); return q; };
  for (const cx of [POS[1], POS[2]]) { flat(20, 6.4, rmat, cx, 0.012, 1.4); for (const dx of [-3.1, 3.1]) line(cx + dx, -1.6, cx + dx, 1.6); line(cx - 3.1, 1.6, cx + 3.1, 1.6); line(cx - 3.1, -1.6, cx + 3.1, -1.6); }
  const UC = [POS[3] + 1.4, 2.35], UR = 4.05, ZL = -1.7;      // Uターンの中心と半径
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(6.6, 60), rmat); plaza.rotation.x = -Math.PI / 2; plaza.position.set(UC[0], 0.030, UC[1]); plaza.receiveShadow = true; world.add(plaza);
  const arcMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 }); const arcs = new THREE.Group(); world.add(arcs); { const R = 4.9, n = 46; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const m = new THREE.Mesh(new THREE.RingGeometry(R - 0.06, R + 0.06, 8, 1, a, Math.PI * 2 / n * 0.58), arcMat); m.rotation.x = -Math.PI / 2; m.position.set(UC[0], 0.045, UC[1]); arcs.add(m); } }
  const trail = new THREE.Mesh(new THREE.RingGeometry(UR - 0.85, UR + 0.85, 60, 1, Math.PI / 2, -Math.PI), new THREE.MeshBasicMaterial({ color: '#ff8a3d', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); trail.rotation.x = -Math.PI / 2; trail.position.set(UC[0], 0.040, UC[1]); world.add(trail);
  // 行き止まりの広場：縁石、植え込み、まん中の花だんとねこ、円の半径をしめす線
  const end = new THREE.Group(); world.add(end); end.position.set(UC[0], 0, UC[1]);
  const sm = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8 }, o)), ring = (pts, m, a0 = 0, al = Math.PI * 2, seg = 90) => { const q = new THREE.Mesh(new THREE.LatheGeometry(pts.map((v) => new THREE.Vector2(...v)), seg, a0, al), m); q.receiveShadow = true; q.castShadow = true; return q; };
  const rad = Math.PI / 180, on = (deg, r) => [Math.cos(deg * rad) * r, -Math.sin(deg * rad) * r];     // 0度＝右、90度＝奥
  { const lawnE = flat(80, 12.4, gmat, 3.0 + 40, 0.026, -0.17, end); lawnE.renderOrder = 0; const pave = sm('#ece3d2', { side: THREE.DoubleSide }), pr = ring([[6.58, 0], [6.58, 0.11], [6.62, 0.14], [8.1, 0.14], [8.14, 0.1], [8.14, -0.05]], pave, 284.3 * rad, 237 * rad); pr.castShadow = false; end.add(pr); wmats.push(pave); }
  const HG = [206, 221, 236, 251, 283, 298, 327, 356, 371, 386, 401, 416].map((d) => { const [x, z] = on(d, 9.0); return [x, 0, z, (d + 90) * rad, 0.85]; }); end.add(K.many('hedge', HG, { recv: true }));
  end.add(K.many('tree', [[-7.4, 0, 10.2, 0, 1.5], [3.4, 0, 11.4, 1, 1.75], [10.6, 0, 7.4, 2, 1.6], [12.2, 0, -4.2, 0.6, 1.9], [9.8, 0, -8.4, 1, 1.5], [13.4, 0, 2.6, 2, 1.3]])); end.add(K.many('bush', [[-4.4, 0, 10.4, 0, 1.1], [6.6, 0, 9.6, 1, 1.2], [10.8, 0, -1.4, 2, 1.1], [9.6, 0, 4.6, 3, 1.0], [0.4, 0, 10.8, 0, 0.9]]));
  put('houseA', 17.2, -0.6, -Math.PI / 2, 1, end); put('houseB', -9.5, 15.6, Math.PI, 1, end); put('houseA', 1.2, 16.4, Math.PI, 1, end); put('streetlamp', ...on(334, 7.7), 2.1, 1.75, end);
  // 花だん
  const isle = new THREE.Group(); end.add(isle); isle.add(ring([[1.22, 0], [1.22, 0.2], [1.17, 0.25], [1.04, 0.25], [1.0, 0.2]], sm('#d8b79a'), 0, Math.PI * 2, 48)); { const q = new THREE.Mesh(new THREE.CircleGeometry(1.05, 40), gmat); q.rotation.x = -Math.PI / 2; q.position.y = 0.2; q.receiveShadow = true; isle.add(q); }
  { const r = rng(21), n = 46, im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 12, 8), sm('#ffffff'), n), m = new THREE.Matrix4(), PC = ['#ff7f9d', '#ffffff', '#ffd23f', '#ff9a5c', '#c79bff'].map(C); for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = 0.52 + r() * 0.42, k = 0.8 + r() * 0.7; m.makeScale(k, k * 0.8, k).setPosition(Math.cos(a) * d, 0.27 + r() * 0.05, Math.sin(a) * d); im.setMatrixAt(i, m); im.setColorAt(i, PC[i % 5]); } im.castShadow = true; isle.add(im); }
  // ねこ（車を目で追う）
  const cat = new THREE.Group(), catH = new THREE.Group(); { const w = sm('#fffaf0'), o = sm('#f0a04b'), k = sm('#2b2320'), pk = sm('#ff9c9c'); const ball = (m, x, y, z, a, b, c, g = cat) => { const q = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), m); q.position.set(x, y, z); q.scale.set(a, b, c); q.castShadow = true; g.add(q); return q; };
    ball(w, 0, 0.2, -0.02, 0.17, 0.2, 0.2); ball(o, 0, 0.23, -0.07, 0.165, 0.185, 0.17); ball(w, 0, 0.27, 0.05, 0.13, 0.19, 0.12); for (const x of [-0.065, 0.065]) ball(w, x, 0.07, 0.15, 0.048, 0.07, 0.06); const tl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.08, -0.18], [0.16, 0.05, -0.22], [0.28, 0.05, -0.06], [0.24, 0.05, 0.12], [0.13, 0.06, 0.2]].map((v) => new THREE.Vector3(...v))), 24, 0.04, 8), o); tl.castShadow = true; cat.add(tl);
    catH.position.set(0, 0.47, 0.05); cat.add(catH); ball(w, 0, 0.03, 0, 0.175, 0.15, 0.155, catH); ball(o, 0.07, 0.085, -0.03, 0.12, 0.105, 0.13, catH); for (const x of [-1, 1]) { const e = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 12), x > 0 ? o : w); e.position.set(x * 0.1, 0.18, 0); e.rotation.z = -x * 0.28; e.castShadow = true; catH.add(e); ball(k, x * 0.065, 0.045, 0.135, 0.022, 0.03, 0.02, catH); } ball(pk, 0, 0.012, 0.155, 0.018, 0.013, 0.012, catH); }
  cat.position.y = 0.24; cat.scale.setScalar(1.5); isle.add(cat);
  // チョークの落書き
  { const c = document.createElement('canvas'); c.width = c.height = small ? 512 : 1024; const g = c.getContext('2d'), k = c.width / 1024, r = rng(4); g.scale(k, k); g.lineCap = g.lineJoin = 'round'; const chalk = (col, pts, w = 9, close) => { for (let j = 0; j < 3; j++) { g.globalAlpha = 0.5; g.strokeStyle = col; g.lineWidth = w * (0.55 + r() * 0.5); g.beginPath(); pts.forEach(([x, y], i) => { const u = x + (r() - 0.5) * 4, v = y + (r() - 0.5) * 4; if (i) g.lineTo(u, v); else g.moveTo(u, v); }); if (close) g.closePath(); g.stroke(); } }; const cir = (x, y, q, n = 22, a0 = 0, a1 = Math.PI * 2) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
    const flower = (x, y, q, col) => { for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; chalk(col, cir(x + Math.cos(a) * q * 0.72, y + Math.sin(a) * q * 0.72, q * 0.42, 12)); } chalk('#ffe27a', cir(x, y, q * 0.3, 10)); };
    flower(512, 838, 74, '#ffb3cf'); flower(772, 742, 54, '#ffffff'); flower(700, 236, 52, '#ffd9a0'); chalk('#fff2a8', cir(836, 470, 40)); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; chalk('#fff2a8', [[836 + Math.cos(a) * 58, 470 + Math.sin(a) * 58], [836 + Math.cos(a) * 82, 470 + Math.sin(a) * 82]], 8); }
    chalk('#ffd54a', [[262, 770], [262, 726], [292, 718], [312, 684], [386, 684], [404, 726], [404, 770]], 9, true); chalk('#ffffff', cir(296, 774, 17, 12)); chalk('#ffffff', cir(372, 774, 17, 12)); chalk('#ffd54a', [[348, 690], [348, 764]], 7); chalk('#ffd54a', [[296, 720], [398, 720]], 7); chalk('#a9e0ff', [[560, 178], [590, 150], [620, 176], [560, 236], [500, 176], [530, 150], [560, 178]], 9);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const q = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 1, depthWrite: false, opacity: 0.92 })); q.rotation.x = -Math.PI / 2; q.position.y = 0.036; q.receiveShadow = true; end.add(q); }
  // 半径の線と「4.9m」
  const radM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false }), rl = new THREE.Group(); rl.position.y = 0.05; end.add(rl); const bar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.012, 0.075).translate(-0.5, 0, 0), radM); rl.add(bar); const tick = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.012, 0.62), radM); rl.add(tick); bar.renderOrder = tick.renderOrder = 3;
  const lab = (() => { const c = document.createElement('canvas'); c.width = 320; c.height = 144; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.beginPath(); if (g.roundRect) g.roundRect(6, 6, 308, 132, 44); else g.rect(6, 6, 308, 132); g.fill(); g.fillStyle = '#14213d'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const f = opts.font || getComputedStyle(canvas).fontFamily; g.font = `900 96px ${f}`; g.fillText('4.9', 128, 106); g.font = `900 52px ${f}`; g.fillText('m', 242, 106); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: 0, depthTest: false, toneMapped: false, fog: false })); q.scale.set(1.78, 0.8, 1); q.renderOrder = 4; return q; })(); rl.add(lab);
  // 手をふるおばあちゃん、ポスト
  const gran = K.person({ hair: 'F', hairColor: '#e6e3de', hairTop: '#d9d5cf', top: '#b99bd8', leg: '#6d6276', shoe: '#8a5a44', scale: 0.92 }); end.add(gran); { const [x, z] = on(312, 7.35); gran.position.set(x, 0.14, z); gran.rotation.y = Math.atan2(-x, -z); }
  { const g = new THREE.Group(), red = sm('#e2432f', { roughness: 0.5 }), dk = sm('#2b2320'); const add = (geo, m, y, z = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(0, y, z); q.castShadow = true; g.add(q); }; add(new THREE.CylinderGeometry(0.24, 0.26, 0.16, 28), red, 0.08); add(new THREE.CylinderGeometry(0.22, 0.22, 0.92, 28), red, 0.6); add(new THREE.CylinderGeometry(0.27, 0.27, 0.07, 28), red, 1.08); add(new THREE.SphereGeometry(0.25, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.6, 1), red, 1.11); add(new THREE.BoxGeometry(0.26, 0.035, 0.03), dk, 0.94, 0.215); add(new THREE.BoxGeometry(0.2, 0.22, 0.02), sm('#fff6e6'), 0.68, 0.215); const [x, z] = on(18, 7.4); g.position.set(x, 0.14, z); g.rotation.y = -Math.PI / 2; g.scale.setScalar(1.15); end.add(g); }

  const CW = POS[4] - 7.4; for (let i = 0; i < 8; i++) flat(3.0, 0.52, lmat, CW, 0.02, -3.3 + i * 0.95); put('signal', CW + 2.0, -4.7, Math.PI / 2);

  // ---- 人 ----
  const boy = K.person({ hair: 'M', cap: '#ffcf33', top: '#7fc4ea', leg: '#3e5a7a', shoe: '#ff8a5c', scale: 0.62 }), mom = K.person({ hair: 'F', top: '#fff3df', leg: '#7a8f6d', shoe: '#d9b48a', scale: 0.98 }), tea = K.person({ hair: 'F', hairColor: '#6b4a38', top: '#ffb1a0', leg: '#4a6b8a', scale: 0.96 });
  for (const p of [boy, mom, tea]) world.add(p); tea.position.set(POS[1] + 3.2, 0, -5.6); tea.rotation.y = -0.4;
  const dad = K.person({ hair: 'M', top: '#4d7fb0', leg: '#c9b48c', shoe: '#ffffff', scale: 1.06 }), girl = K.person({ hair: 'F', top: '#ff9f8a', leg: '#5a6f9a', shoe: '#ffffff', scale: 0.74 }); world.add(dad, girl); dad.position.set(POS[2] - 4.4, 0, 1.5); dad.rotation.y = 1.9; girl.position.set(POS[2] - 4.9, 0, 0.45); girl.rotation.y = 1.6;
  put('cart', POS[2] - 5.9, 1.0, -0.4);
  const ped = K.person({ hair: 'M', top: '#8b7fd0', leg: '#2e3b55', scale: 1.0 }); world.add(ped); const pedM = []; ped.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); pedM.push([o.material, o.material.color.clone()]); } });   // 夜は、ヘッドライトに照らされて見えるように明るくする
  // 荷物
  const load = [['stroller', [-1.42, 0.55, -0.32], 0, 0.88], ['box', [-1.62, 0.55, 0.42], 0.2, 1.05], ['cooler', [-1.12, 0.55, 0.40], 0.1, 1.0], ['box', [-1.60, 0.90, 0.40], -0.2, 0.95], ['bag', [-1.92, 0.55, 0.06], 0.3, 1.0]].map(([n, p, r, s], i) => { const g = K.get(n); g.scale.setScalar(s); scene.add(g); return { g, p: new THREE.Vector3(...p), r, from: new THREE.Vector3(-4.0 - (i % 3) * 0.55, 0, 2.6 - i * 0.62) }; });

  // ---- 夜のライト・検知 ----
  const beamM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { o: { value: 0 } }, vertexShader: 'varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}', fragmentShader: 'varying vec2 u;varying vec3 n,v;uniform float o;void main(){float a=o*pow(u.y,2.4)*pow(abs(dot(n,v)),1.6);gl_FragColor=vec4(vec3(1.,.93,.78)*a,a);}' });
  // ぼかしは、小さく描いてから段階的に拡大して作る（iPhone の Safari は canvas の filter に対応していないため）
  const spotTex = (() => {
    const mk = (n) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; return [c, g]; };
    let [a, g] = mk(14); g.scale(14 / 256, 14 / 256); const r = g.createLinearGradient(0, 0, 256, 0); r.addColorStop(0, 'rgba(255,240,205,.95)'); r.addColorStop(.5, 'rgba(255,236,196,.42)'); r.addColorStop(1, 'rgba(255,230,180,0)'); g.fillStyle = r; g.beginPath(); g.moveTo(14, 108); g.lineTo(244, 36); g.lineTo(244, 220); g.lineTo(14, 148); g.fill();
    for (const n of [28, 56, 112, 224]) { const [b, q] = mk(n); q.drawImage(a, 0, 0, n, n); a = b; }
    const t = new THREE.CanvasTexture(a); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const night = new THREE.Group(); car.group.add(night); const poolN = new THREE.MeshBasicMaterial({ map: spotTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false });
  for (const z of [-0.55, 0.55]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 1.15, 7, 32, 1, true), beamM); b.rotation.z = Math.PI / 2; b.rotation.y = 0; b.position.set(2.0 + 3.5, 0.70, z); b.rotation.set(0, 0, Math.PI / 2 + 0.035); night.add(b); const p = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), poolN); p.rotation.x = -Math.PI / 2; p.position.set(2.0 + 5, 0.035, z); night.add(p); const h = new THREE.Sprite(haloM.clone()); h.scale.setScalar(0.9); h.position.set(2.12, 0.78, z); night.add(h); night.userData['h' + (z > 0 ? 1 : 0)] = h; }
  const waves = []; const wvM = (i) => new THREE.MeshBasicMaterial({ color: '#7fe0ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(0.94, 1.0, 48, 1, -0.42, 0.84), wvM(i)); m.rotation.x = -Math.PI / 2; m.position.set(1.9, 0.06, 0); car.group.add(m); waves.push(m); }
  const mark = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.54, 40), new THREE.MeshBasicMaterial({ color: '#7fe0ff', transparent: true, opacity: 0, depthWrite: false, fog: false })); mark.rotation.x = -Math.PI / 2; world.add(mark);

  // ---- 進みぐあい → 車の位置・時刻・動き ----
  const s = { p: opts.p || 0, pp: opts.p || 0, drift: 0, spin: 0, lastP: null, cat: 3 };
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  function travel(p) { // [道のり, 章の中の割合…]
    let P = 0; P = lerp(0, POS[1], ease(seg(p, CH[0][1], CH[1][0]))); if (p > CH[1][1]) P = lerp(POS[1], POS[2], ease(seg(p, CH[1][1], CH[2][0]))); if (p > CH[2][1]) P = lerp(POS[2], POS[3], ease(seg(p, CH[2][1], CH[3][0]))); if (p > CH[3][1]) P = lerp(POS[3] + 0, POS[4], ease(seg(p, CH[3][1] - 0.0, CH[4][0] + 0.035))); return P;
  }
  function hour(p) { const k = [[0, TIME[0]], [CH[0][1], 6.6], [CH[1][0], TIME[1]], [CH[1][1], 8.0], [CH[2][0], TIME[2]], [CH[2][1], 11.9], [CH[3][0], TIME[3]], [CH[3][1], 16.7], [CH[4][0], 18.75], [1, 18.95]]; for (let i = 1; i < k.length; i++) if (p <= k[i][0]) return lerp(k[i - 1][1], k[i][1], (p - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return 18.95; }
  // カメラ：[az, el, 距離, tx, ty, tz, 画角]（車から見た位置）
  const CAMS = { land: [[1.04, 0.085, 8.3, 0.1, 0.92, 0], [0.40, 0.14, 9.0, 0.0, 1.0, 0], [-0.80, 0.22, 9.4, -0.9, 1.02, 0], [0.02, 1.08, 25.0, 0, 0, 0], [-1.24, 0.13, 13.4, -3.4, 0.92, 0]], port: [[0.98, 0.13, 13.4, 0.1, 0.80, 0], [0.38, 0.17, 17.7, 0.28, 0.86, 0], [-0.80, 0.27, 17.0, -1.0, 0.95, 0], [0.02, 1.10, 36.5, 0, 0, 0], [-1.40, 0.17, 18.5, -3.2, 0.5, 0.3]] };
  const cv = { az: 1, el: .1, d: 9, x: 0, y: 1, z: 0 };
  // 歩行者が止まる位置。横幅がせまい横長の画面では、左の説明カードに隠れないよう右へ寄せる
  const pedZ = () => { const a = st.w / st.h; return a < 0.95 ? 1.4 : lerp(3.0, 1.2, clamp((a - 1.3) / 0.35, 0, 1)); };
  function camAt(p) {
    const port = st.w / st.h < 0.95, L = port ? CAMS.port : CAMS.land; const k = [[0, 0], [CH[0][1], 0], [CH[1][0] + 0.01, 1], [CH[1][1], 1], [CH[2][0] + 0.01, 2], [CH[2][1], 2], [CH[3][0] + 0.005, 3], [CH[3][1] - 0.01, 3], [CH[4][0] + 0.01, 4], [1, 4]];
    let a = L[4], b = L[4], t = 0; for (let i = 1; i < k.length; i++) if (p <= k[i][0]) { a = L[k[i - 1][1]]; b = L[k[i][1]]; t = ease((p - k[i - 1][0]) / Math.max(1e-6, k[i][0] - k[i - 1][0])); break; }
    cv.i = L.indexOf(a); cv.j = L.indexOf(b); cv.t = t;
    cv.az = lerp(a[0], b[0], t); cv.el = lerp(a[1], b[1], t); cv.d = lerp(a[2], b[2], t); cv.x = lerp(a[3], b[3], t); cv.y = lerp(a[4], b[4], t); cv.z = lerp(a[5], b[5], t);
    // 章の間は、少し引いて走りを見せる
    for (const [i, j] of [[0, 1], [1, 2]]) { const q = seg(p, CH[i][1], CH[j][0]); cv.d += Math.sin(q * Math.PI) * 3.2; cv.el += Math.sin(q * Math.PI) * 0.05; }
    // 画面の縦横比が変わっても、車の大きさ（横幅に対する割合）は同じにする
    if (port) cv.d = lerp(a[2] * fitK(cv.i), b[2] * fitK(cv.j), t) * clamp(st.h / st.w / 2.164, 0.62, 1.12);
    return port;
  }
  // 章ごとの、文字のない所の真ん中（画面の上からの割合）。ページから setFree で受け取る
  // 空いている所の高さが足りない画面（小さいスマホ）では、その分だけ引いて写す。NEED は幅390の画面で要る高さ
  const NEED = [212, 236, 240, 352, 290], fitK = (i) => { const f = s.free && s.free[i]; return f ? Math.max(1, NEED[i] * st.w / 390 / Math.max(60, f[1] - f[0])) : 1; };
  const mid = (i) => { const f = s.free && s.free[i]; return f ? (f[0] + f[1]) / 2 / st.h : i ? 0.345 : 0.56; };
  const v0 = new THREE.Vector3(), tmp = {};
  st._applyView = () => {
    const c = camera; const ce = Math.cos(cv.el), sway = st.reduced ? 0 : 1; const az = cv.az + Math.sin(st.time * 0.25) * 0.018 * sway + (s.mx || 0) * 0.10, el = Math.max(0.03, cv.el + (s.my || 0) * 0.03);
    c.position.set(cv.x + s.cx + Math.sin(az) * Math.cos(el) * cv.d, cv.y + Math.sin(el) * cv.d, cv.z + s.cz + Math.cos(az) * ce * cv.d); c.lookAt(cv.x + s.cx, cv.y, cv.z + s.cz);
    const f = st.w / st.h < 0.95 ? 34 : 30; if (c.fov !== f) { c.fov = f; }
    // 文字を置く場所をあけるため、絵を上（スマホ）か右（PC）へずらす
    const port = st.w / st.h < 0.95, hero = 1 - seg(s.pp, CH[0][1], CH[1][0]); const ox = port ? 0 : lerp(-0.17, -0.19, hero) * st.w, oy = port ? (0.5 - lerp(mid(cv.i || 0), mid(cv.j || 0), cv.t || 0)) * st.h : lerp(0.0, 0.02, hero) * st.h; c.setViewOffset(st.w, st.h, ox, oy, st.w, st.h); c.updateProjectionMatrix();
    dome.position.copy(c.position);
  };
  s.cx = 0; s.cz = 0;
  const hop = (g, a, b, k, h) => { g.position.lerpVectors(a, b, k); g.position.y += Math.sin(Math.PI * k) * h; };
  const va = new THREE.Vector3(), vb = new THREE.Vector3();
  function update(dt, time) {
    s.pp += (s.p - s.pp) * Math.min(1, dt * (st.reduced ? 60 : 7)); if (Math.abs(s.p - s.pp) < 1e-5) s.pp = s.p; const p = s.pp;
    const heroK = 1 - seg(p, 0.0, CH[0][1] + 0.03); if (!st.reduced) s.drift += dt * 7.5 * heroK;
    const P = travel(p); const k1 = seg(p, CH[1][0], CH[1][1]), k2 = seg(p, CH[2][0], CH[2][1]), k3 = seg(p, CH[3][0] + 0.012, CH[3][1] - 0.005), k4 = seg(p, CH[4][0], CH[4][1]);
    if (s.lastP !== null) s.spin += (P - s.lastP + dt * 7.5 * heroK * (st.reduced ? 0 : 1)) * (p > CH[3][1] ? -1 : 1) / 0.32; s.lastP = P;
    world.position.x = -P; rep.position.x = -(((P + s.drift) % 4) + 4) % 4; seaMat.uniforms.ox.value = P + s.drift; far.position.x = -P * 0.10 - s.drift * 0.0; clouds.position.x = -P * 0.05 - (time * 0.15) % 20;
    rails.visible = P < 66 || true;
    // 車の位置と向き
    const g = car.group; let x = 0, z = ZL * seg(p, 0, 0.0001) || ZL, yaw = 0, steer = 0; const inP = Math.max(smooth(CH[1][0] - 0.05, CH[1][0], p) * (1 - smooth(CH[1][1], CH[1][1] + 0.05, p)), smooth(CH[2][0] - 0.05, CH[2][0], p) * (1 - smooth(CH[2][1], CH[2][1] + 0.05, p))); z = lerp(ZL, 0, inP);
    if (p > CH[3][0]) { const a = ease(k3) * Math.PI; x = 1.4 + Math.sin(a) * UR; z = UC[1] - Math.cos(a) * UR; yaw = -a; steer = -Math.sin(Math.min(1, k3 * 1.0) * Math.PI) * 0.55; s.spin += 0; if (s.lk3 !== undefined) s.spin += (a - s.la) * UR / 0.32; s.la = a; s.lk3 = k3; if (p > CH[3][1]) { const q = seg(p, CH[3][1], CH[4][0]); x = lerp(1.4, 0, ease(q)); z = lerp(UC[1] + UR, 1.7, ease(q)); yaw = -Math.PI + Math.sin(q * Math.PI) * 0.14; } } else s.la = 0;
    const bob = st.reduced ? 0 : Math.sin(time * 9) * 0.004 * heroK + Math.sin(time * 5.3) * 0.005 * heroK; g.position.set(x, bob, z); g.rotation.y = yaw; car.spin(-s.spin); car.steer(steer);
    // Uターンのときは、円の中心を写す
    const uc = smooth(CH[3][0] - 0.05, CH[3][0] + 0.004, p) * (1 - smooth(CH[3][1] - 0.01, CH[4][0], p)); s.cx = lerp(x, 1.4, uc); s.cz = lerp(z, UC[1], uc);
    // 1：スライドドア
    const op = smooth(0.04, 0.30, k1) * (1 - smooth(0.80, 0.98, k1)); car.slide('R', op);
    const hk = smooth(0.34, 0.62, k1); va.set(P + 0.55, 0, 3.6); vb.set(P - 0.62, 0.42, 0.42); boy.visible = k1 > 0.001 && k1 < 0.999 || (p > CH[1][0] - 0.06 && p < CH[1][1] + 0.02); mom.visible = tea.visible = p > CH[0][1] && p < CH[2][0]; const wk = smooth(0.0, 0.34, k1);
    if (hk <= 0) { boy.position.set(POS[1] + 2.4 - 1.85 * wk, 0, 3.9 - 0.3 * wk); boy.rotation.y = -2.2 - wk * 0.9; walk(boy, time, k1 > 0 && k1 < 0.34 ? 1 : 0.15); } else { va.x = POS[1] + 0.55; vb.set(POS[1] - 0.44, 0.42, 0.44); hop(boy, va, vb, hk, 0.42); boy.rotation.y = lerp(-3.1, Math.PI / 2 - Math.PI * 2, hk); walk(boy, 0, 0); const sit = smooth(0.55, 1, hk); boy.userData.leg[0].rotation.x = boy.userData.leg[1].rotation.x = -1.45 * sit; }
    if (hk > 0.98) boy.position.x = POS[1] - 0.44 + (p > CH[1][1] ? P - POS[1] : 0);
    mom.position.set(POS[1] + 2.75, 0, 2.5); mom.rotation.y = -1.25; wave(mom, time, 0); wave(tea, time, 1);
    // 2：荷室
    const go = smooth(0.03, 0.22, k2) * (1 - smooth(0.90, 1.0, k2)); car.gate(easeOut(go)); dad.visible = girl.visible = p > CH[1][1] && p < CH[3][1]; wave(girl, time, 1); dad.userData.arm[1].rotation.x = -1.2 - Math.sin(time * 3) * 0.12 * (k2 > 0.2 && k2 < 0.85 ? 1 : 0); dad.userData.arm[0].rotation.x = -1.1;
    load.forEach((L, i) => { const t0 = 0.22 + i * 0.115, k = clamp((k2 - t0) / 0.15, 0, 1); L.g.visible = p > CH[1][1] + 0.02 && p < CH[3][0]; va.copy(L.from); va.x += POS[2] - P; va.z += 0; vb.copy(L.p); vb.x += x; vb.z += z; const e = ease(k); L.g.position.lerpVectors(va, vb, e); L.g.position.y += Math.sin(Math.PI * e) * 0.95; L.g.rotation.y = L.r + (1 - e) * (0.8 + i); });
    // 3：小回り
    const ak = smooth(CH[3][0] - 0.01, CH[3][0] + 0.02, p) * (1 - smooth(CH[3][1], CH[3][1] + 0.03, p)); arcMat.opacity = ak * 0.95; arcs.visible = ak > 0.01; arcs.rotation.y = 0; trail.material.opacity = ak * 0.62; trail.visible = ak > 0.01; trail.geometry.setDrawRange(0, Math.floor(ease(k3) * 60) * 6);
    const rk = easeOut(smooth(CH[3][0] - 0.004, CH[3][0] + 0.035, p)) * (1 - smooth(CH[3][1], CH[3][1] + 0.02, p)); radM.opacity = ak; bar.scale.x = Math.max(0.001, 4.9 * rk); tick.position.x = -4.9 * rk; lab.position.set(-3.1 * rk, 0.02, 0); lab.material.opacity = ak * smooth(0.5, 0.95, rk); rl.visible = ak > 0.01; gran.visible = cat.visible = p > CH[2][1]; if (gran.visible) wave(gran, time, 1);
    { const dx = x - 1.4, dz = z - UC[1], want = Math.atan2(dx, dz); let e = want - s.cat; e = Math.atan2(Math.sin(e), Math.cos(e)); s.cat += e * Math.min(1, dt * 5); cat.rotation.y = s.cat * 0.55 + 0.5; catH.rotation.y = clamp(s.cat - cat.rotation.y, -1.2, 1.2); catH.rotation.z = Math.sin(time * 1.3) * 0.04; }
    // 4：夜
    const T = opts.hour !== undefined ? opts.hour : hour(p); dayAt(T, D); const nk = smooth(17.2, 18.6, T); ped.visible = p > CH[3][1]; const pk = smooth(0.0, 0.62, k4); ped.position.set(CW, 0, lerp(-5.2, pedZ(), pk)); ped.rotation.y = 0; for (const [m, c] of pedM) m.color.copy(c).multiplyScalar(1 + nk * 1.7); walk(ped, time, k4 > 0 && pk < 1 ? 0.9 : 0.05, 6);
    beamM.uniforms.o.value = nk * 0.30; poolN.opacity = nk * 0.75; car.lights(nk); night.visible = nk > 0.01; night.userData.h0.material.opacity = night.userData.h1.material.opacity = nk * 0.9;
    const det = smooth(0.12, 0.3, k4) * nk; waves.forEach((m, i) => { const q = ((time * 0.42 + i / 5) % 1); m.scale.setScalar(1.2 + q * 8.2); m.material.opacity = det * (1 - q) * 0.75; m.visible = det > 0.01; }); mark.position.set(ped.position.x, 0.05, ped.position.z); mark.material.opacity = det * (0.65 + 0.35 * Math.sin(time * 6)); mark.scale.setScalar(1 + 0.12 * Math.sin(time * 6));
    // 空と光
    SU.top.value.copy(D.top); SU.mid.value.copy(D.mid); SU.low.value.copy(D.low); SU.gnd.value.copy(D.gnd); SU.sd.value.copy(D.sun); SU.sc.value.copy(D.sc); SU.sp.value = 1 - nk * 0.93; SU.st.value = nk; hemi.color.copy(D.hs); hemi.groundColor.copy(D.hg); hemi.intensity = D.hi; sun.color.copy(D.sc); sun.intensity = D.si; v0.copy(D.sun).multiplyScalar(26); sun.position.set(s.cx + v0.x, v0.y, s.cz + v0.z); sun.target.position.set(s.cx, 0, s.cz); scene.environmentIntensity = D.env; renderer.toneMappingExposure = D.ex * 1.12; scene.fog.color.copy(D.low).lerp(D.mid, 0.5); gmat.color.copy(D.grass); rmat.color.copy(D.road); seaMat.uniforms.c.value.copy(D.sea); seaMat.uniforms.l.value.copy(D.low).lerp(D.mid, 0.5); seaMat.uniforms.t.value = time; seaMat.uniforms.sp.value = 1 - nk * 0.8; seaMat.uniforms.fc.value.copy(D.low).lerp(D.mid, 0.35); isl.color.copy(D.mid).multiplyScalar(0.62); cloudM.color.copy(D.low).lerp(C('#ffffff'), 0.5 - nk * 0.5).multiplyScalar(1 - nk * 0.7); cloudM.emissiveIntensity = 0.18 * (1 - nk); glow.emissiveIntensity = D.win * 1.5; glow.color.copy(D.mid).multiplyScalar(1 - nk * 0.8); poolM.opacity = nk * 0.55; haloM.opacity = nk * 0.95; lmat.color.setScalar(1 - nk * 0.45); wmat.color.set('#e9e6dc').multiplyScalar(1 - nk * 0.45); wmats[0].color.set('#ece3d2').multiplyScalar(1 - nk * 0.45);
    if (Math.abs(T - envT) > 0.22) refreshEnv(T);
    s.port = camAt(p);
  }
  st.updaters.push(update); update(0.001, 0); st.resize();
  if (matchMedia('(pointer:fine)').matches) canvas.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); s.mx = ((e.clientX - r.left) / r.width - 0.5) * -1; s.my = (e.clientY - r.top) / r.height - 0.5; });
  return { stage: st, car, CAMS, setProgress(p) { s.p = clamp(p, 0, 1); st.start(); }, setFree(f) { s.free = f; st.start(); }, jump(p) { s.p = s.pp = clamp(p, 0, 1); }, setColor(k) { car.M.paint.color.set(CAR_COLORS[k] || k); st.start(); }, chapterAt(p) { let c = 0; for (let i = 1; i < CH.length; i++) if (p > (CH[i - 1][1] + CH[i][0]) / 2) c = i; return c; }, hourAt: hour, dispose() { st.dispose(); } };
}
