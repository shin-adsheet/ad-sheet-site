// クルマ特化のページ（/lp/car/）の世界：ミニチュアの街を、HINATAが走る。動画と、ページの絵に使う（ページで動くのは pitcar.js）
import * as THREE from 'three';
import { Stage, clamp, lerp, smooth, ease, easeOut, easeBack, rng } from './core.js';
import { loadGlb, parts } from './glb.js';
import { makeHinata, innerCovers } from './hinata.js';
import { Kit, clay, walk } from './toy.js';
import streetBytes from '../models/street.glb';
import movingBytes from '../models/moving.glb';
import dealBytes from '../models/deal.glb';
import pitBytes from '../models/pit.glb';

export { THREE, clamp, lerp, smooth, ease, easeOut, easeBack, rng };
const C = (h) => new THREE.Color(h), V = (x, y, z) => new THREE.Vector3(x, y, z);
// 空と光の組。値は混ぜて使う
export const LOOK = {
  pale: { top: '#b9cfcc', mid: '#dfe9e7', low: '#f1f5f4', gnd: '#c3cfcb', sun: [0.42, 0.78, 0.62], sc: '#fff4e4', si: 1.75, hs: '#eef5f3', hg: '#aab8b3', hi: 1.35, env: 0.85, grass: '#c6d9cd', road: '#84918e', walk: '#eef0ec', sea: '#b4cfd0', win: 0, sky: '#bfd6d6' },
  day: { top: '#7fd0ca', mid: '#cdeee7', low: '#f8fffc', gnd: '#b9d8cb', sun: [0.40, 0.82, 0.55], sc: '#fff5de', si: 2.9, hs: '#fffdf6', hg: '#9db8a8', hi: 1.1, env: 1.0, grass: '#9fdcae', road: '#71827e', walk: '#f7f4ea', sea: '#66c3cf', win: 0, sky: '#a8dcec' },
  eve: { top: '#2c7d86', mid: '#f3c98d', low: '#ffdfa6', gnd: '#8f8a72', sun: [-0.62, 0.34, 0.6], sc: '#ffb765', si: 2.3, hs: '#ffe9cf', hg: '#7c7a68', hi: 1.0, env: 0.85, grass: '#93b985', road: '#5e6663', walk: '#efe0c6', sea: '#5a9ca6', win: 0.6, sky: '#ffd9a0' },
  night: { top: '#061a17', mid: '#0f3833', low: '#27675d', gnd: '#0a1c19', sun: [-0.35, 0.8, 0.55], sc: '#cdf5ea', si: 1.25, hs: '#7fc9bd', hg: '#1c3a35', hi: 1.25, env: 0.55, grass: '#2f7563', road: '#354a45', walk: '#5b8278', sea: '#1c5b57', win: 1, sky: '#ffcf87' },
  dawn: { top: '#5fbfc9', mid: '#ffe6bd', low: '#fff5dc', gnd: '#b9c9b0', sun: [0.66, 0.5, 0.6], sc: '#ffe0a8', si: 2.6, hs: '#fff6e6', hg: '#a5ae95', hi: 1.15, env: 0.98, grass: '#a6dba6', road: '#77837f', walk: '#fbf1dc', sea: '#6fc6cd', win: 0.1, sky: '#cfeaf0' }
};
const CK = ['top', 'mid', 'low', 'gnd', 'sc', 'hs', 'hg', 'grass', 'road', 'walk', 'sea', 'sky'], NK = ['si', 'hi', 'env', 'win'];
for (const k in LOOK) { const L = LOOK[k]; L._ = {}; for (const c of CK) L._[c] = C(L[c]); }
export function mixLook(a, b, k, out = {}) { const A = LOOK[a], B = LOOK[b]; for (const c of CK) { out[c] = out[c] || C('#fff'); out[c].copy(A._[c]).lerp(B._[c], k); } for (const n of NK) out[n] = lerp(A[n], B[n], k); out.sun = V(...A.sun).lerp(V(...B.sun), k).normalize(); return out; }

const skyFS = `varying vec3 d;uniform vec3 top,mid,low,gnd,sd,sc;uniform float st;
  float h(vec3 p){return fract(sin(dot(floor(p),vec3(12.9,78.2,37.7)))*43758.5);}
  void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(low,mid,smoothstep(0.,.16,y));c=mix(c,top,smoothstep(.10,.60,y));c=mix(gnd,c,smoothstep(-.10,-.01,y));
  float s=max(0.,dot(n,sd));c+=sc*(pow(s,500.)*3.+pow(s,30.)*.12)*(1.-st);
  if(st>.01&&y>.02){vec3 q=n*90.;float r=h(q);float g=length(fract(q)-.5);c+=vec3(.8,1.,.95)*step(.988,r)*smoothstep(.40,.05,g)*st*smoothstep(.03,.25,y);}
  gl_FragColor=vec4(c,1.);
  #ifdef VIEW
  #include <colorspace_fragment>
  #endif
  }`;

/** 土台：空・光・影 */
export class Look {
  constructor(st, o = {}) {
    this.st = st; const { scene, renderer } = st; renderer.toneMapping = THREE.NeutralToneMapping; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.setClearColor(0xffffff, 1);
    const U = this.U = { sd: { value: V(0, 1, 0) }, st: { value: 0 } }; for (const c of ['top', 'mid', 'low', 'gnd', 'sc']) U[c] = { value: C('#fff') };
    const dome = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, toneMapped: false, vertexShader: 'varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: '#define VIEW\n' + skyFS })); dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome); this.dome = dome;
    this.envS = new THREE.Scene(); this.envS.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: skyFS })));
    for (const b of [[0, 12, 6, 12, 5, 1.6], [12, 5, 9, 5, 7, 1.0]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(b[3], b[4]), this.box = new THREE.MeshBasicMaterial({ color: C('#fff').multiplyScalar(b[5]), side: THREE.DoubleSide })); m.position.set(b[0], b[1], b[2]); m.lookAt(0, 0, 0); this.envS.add(m); }
    this.pm = new THREE.PMREMGenerator(renderer); this.key = '';
    scene.fog = new THREE.Fog('#ffffff', o.near || 60, o.far || 190); this.hemi = new THREE.HemisphereLight('#fff', '#888', 1); scene.add(this.hemi);
    const s = this.sun = new THREE.DirectionalLight('#fff', 2); s.castShadow = true; s.shadow.mapSize.set(o.map || 2048, o.map || 2048); this.span(o.span || 16); s.shadow.bias = -0.0005; s.shadow.normalBias = 0.035; s.shadow.radius = 4; scene.add(s, s.target);
    this.L = {};
  }
  span(r) { if (this._r === r) return; this._r = r; const S = this.sun.shadow.camera; S.left = S.bottom = -r; S.right = S.top = r; S.near = 1; S.far = 140; S.updateProjectionMatrix(); }
  set(a, b, k, focus) {
    const L = mixLook(a, b, k, this.L), U = this.U; for (const c of ['top', 'mid', 'low', 'gnd', 'sc']) U[c].value.copy(L[c]); U.sd.value.copy(L.sun); U.st.value = L.win > .6 ? (L.win - .6) / .4 : 0;
    this.hemi.color.copy(L.hs); this.hemi.groundColor.copy(L.hg); this.hemi.intensity = L.hi; this.sun.color.copy(L.sc); this.sun.intensity = L.si; this.st.scene.fog.color.copy(L.low).lerp(L.mid, .35); this.st.scene.environmentIntensity = L.env;
    if (focus) { const t = this.sun.target.position, g = this._r / 40; t.set(Math.round(focus.x / g) * g, 0, Math.round(focus.z / g) * g); this.sun.position.copy(t).addScaledVector(L.sun, 60); }
    const key = a + b + Math.round(k * 24); if (key !== this.key) { this.key = key; const n = this.pm.fromScene(this.envS, 0, 0.1, 60, { size: 128 }); if (this.rt) this.rt.dispose(); this.rt = n; this.st.scene.environment = n.texture; }
    return L;
  }
}
// 絵や文字の板（キャンバスに描く）
export function panel(w, h, px, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); const g = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, o.seg || 1, 1), o.basic ? new THREE.MeshBasicMaterial({ map: t, side: o.side || THREE.FrontSide, toneMapped: false }) : new THREE.MeshStandardMaterial({ map: t, roughness: .7, side: o.side || THREE.FrontSide, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: o.glow ?? .25 }));
  m.userData = { g, t, w: c.width, h: c.height, draw(k) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height, k); t.needsUpdate = true; } }; m.userData.draw(o.k ?? 1); return m;
}
export const F = (w, s) => `${w} ${s}px "Noto Sans CJK JP","Noto Sans JP",sans-serif`;
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

export async function kits() { const [a, b, c, d] = await Promise.all([streetBytes, movingBytes, dealBytes, pitBytes].map(loadGlb)); return new Kit(Object.assign({}, parts(b), parts(a), parts(c), parts(d))); }
// 人：スーツの営業さん／しん（緑のパーカー・めがね）／お客さん
export function actor(K, kind, o = {}) {
  const P = { staff: { hair: 'M', top: '#22364f', leg: '#22364f', shoe: '#1b2230', hairColor: '#2c211b', hairTop: '#1c1512' }, staffF: { hair: 'F', top: '#22364f', leg: '#22364f', shoe: '#1b2230' }, shin: { hair: 'M', hairColor: '#a9cf9f', hairTop: '#b7dcab', top: '#2c7a55', sleeve: '#f1ebe2', leg: '#3b3a3f', shoe: '#f3f6ef' }, dad: { hair: 'M', hairTop: '#1c1512', top: '#4c86c6', leg: '#d9c7a3', shoe: '#7a5a43' }, mom: { hair: 'F', top: '#f3efe6', leg: '#6f8f7b', shoe: '#c98a6b' }, boy: { hair: 'M', hairTop: '#1c1512', top: '#ff8a5c', leg: '#3f6db0', shoe: '#ffffff', scale: .72 }, girl: { hair: 'F', top: '#ffd257', leg: '#e98ba0', shoe: '#ffffff', scale: .68 }, gran: { hair: 'F', hairColor: '#ffffff', hairTop: '#e6e2dc', top: '#b98ad0', leg: '#5a6470', shoe: '#6b5a50' } }[kind];
  const p = K.person(Object.assign({}, P, o)), u = p.userData, hin = u.head.children[0];
  const swap = (n) => { hin.children[0].visible = false; const h = K.get(n); hin.add(h); return h; };
  if (/staff/.test(kind)) { u.tie = K.get('p_tie'); u.body.add(u.tie); }
  if (kind === 'shin') { hin.add(K.get('p_glasses')); const hp = K.get('p_hpin'); hp.position.set(.115, 1.355, .15); hp.rotation.set(-.5, .35, -.5); hin.add(hp); }
  if (o.face) swap(o.face); u.swap = swap; u.kind = kind; return p;
}
// 腕を上げる・手に表を持つ・首をかしげる
export const arm = (p, s, rx, rz = 0) => { const a = p.userData.arm[s > 0 ? 1 : 0]; a.rotation.x = rx; a.rotation.z = s * (.10 + rz); };
export { Stage, makeHinata, innerCovers, Kit, clay, walk, C, V };
