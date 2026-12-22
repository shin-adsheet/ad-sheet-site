// クリニック：毛の根元の断面。生えかわり（成長期 → 退行期 → 休止期）を、時間で動かして見せる
import * as THREE from 'three';
import { Stage, clamp, lerp, smooth, rng } from './core.js';
import { studioEnv } from './env.js';

export async function clinicSkin(canvas, opts = {}) {
  const st = new Stage(canvas, { fov: 22, az: -0.42, el: 0.24, dist: 12.6, target: [0, -0.1, 0], minEl: 0.0, maxEl: 0.7, env: 0.8, exposure: 1.05, pixelRatio: 1.9 });
  st.renderer.toneMapping = THREE.NeutralToneMapping; st.renderer.localClippingEnabled = true;
  st.scene.environment = studioEnv(st.renderer, { top: '#ffffff', mid: '#e9e2d3', low: '#c9c0ae', ground: '#a59b86', boxes: [{ p: [4, 8, 6], s: [9, 5], i: 2.4 }, { p: [-9, 3, 4], s: [3, 8], i: 1.4, c: '#eaf5ef' }] });
  const key = new THREE.DirectionalLight('#fff3e2', 1.5); key.position.set(4, 7, 6); st.scene.add(key);
  const G = new THREE.Group(); st.scene.add(G);
  const W = 5.0, H = 3.2, D = 1.5, X = [-1.65, 0, 1.65], r = rng(7);
  // 表面のゆるい凹凸と、毛穴のくぼみ
  const top = (x, z) => 1.15 + 0.035 * Math.sin(x * 2.1 + 0.6) + 0.03 * Math.sin(x * 4.7 + z * 2) - X.reduce((a, c) => a + 0.11 * Math.exp(-(((x - c) / 0.13) ** 2) - (((z - D / 2) / 0.22) ** 2)), 0);
  const L1 = (x) => 0.87 + 0.075 * Math.sin(x * 9.5) + 0.03 * Math.sin(x * 3.1), L2 = (x) => -1.02 + 0.10 * Math.sin(x * 2.4 + 1) + 0.04 * Math.sin(x * 6.1), bot = -1.75;
  // 前の断面：層を頂点の色ではなく、シェーダーで描く（毛穴の管もここに描く）
  const FU = { t: { value: 0 }, dep: { value: [1, 1, 1] }, act: { value: [1, 1, 1] }, hi: { value: -1 }, time: { value: 0 } };
  const front = new THREE.Mesh(new THREE.PlaneGeometry(W, H + 0.4, 1, 1), new THREE.ShaderMaterial({
    transparent: true, uniforms: FU, vertexShader: 'varying vec2 p;varying vec3 vw;void main(){p=position.xy+vec2(0.,-.3);vec4 w=modelMatrix*vec4(position,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec2 p;varying vec3 vw;uniform float dep[3];uniform float act[3];uniform float time;uniform float hi;
      float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}
      float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
      float topf(float x){float y=1.15+.035*sin(x*2.1+.6)+.03*sin(x*4.7+${(D).toFixed(2)});for(int i=0;i<3;i++){float c=float(i-1)*1.65;y-=.11*exp(-pow((x-c)/.13,2.));}return y;}
      void main(){float x=p.x,y=p.y;float ty=topf(x);if(y>ty||y<${bot.toFixed(2)})discard;
        float l1=.87+.075*sin(x*9.5)+.03*sin(x*3.1),l2=-1.02+.10*sin(x*2.4+1.)+.04*sin(x*6.1);
        vec3 c; float n=vn(p*vec2(9.,14.)),f=vn(vec2(p.x*3.+p.y*1.5,p.y*26.+vn(p*4.)*6.));
        vec3 epi=vec3(.93,.70,.56)-.05*n, der=mix(vec3(.965,.80,.73),vec3(.93,.72,.66),f*.55);
        c=mix(der,epi,smoothstep(-.012,.012,y-l1)); c=mix(vec3(.97,.90,.80),c,smoothstep(.085,.050,ty-y)*0.+step(.055,ty-y)); 
        // 皮下組織：まるい粒
        vec2 g=p*4.4;g.x+=step(1.,mod(floor(g.y),2.))*.5;vec2 id=floor(g),q=fract(g)-.5;q+=(vec2(h2(id),h2(id+7.))-.5)*.16;float d=length(q);vec3 fat=mix(vec3(.985,.86,.50),vec3(.93,.74,.36),smoothstep(.30,.50,d));fat+=.10*smoothstep(.22,.0,length(q-vec2(-.10,.12)));
        c=mix(fat,c,smoothstep(-.02,.02,y-l2)); c*=1.-.10*smoothstep(.06,.0,abs(y-l2));
        for(int i=0;i<3;i++){float cx=float(i-1)*1.65;float dp=dep[i];float a=act[i];float yb=mix(.05,-1.12,dp);
          // 毛を包む管（毛包）と、その先のふくらみ（毛球）
          float w=mix(.145,.170,smoothstep(ty,yb,y));float tube=abs(x-cx-.02*sin(y*3.))-w;float bl=length((p-vec2(cx,yb+.10))*vec2(1.,.82))-mix(.17,.30,a);float s=min(max(tube,yb+.06-y),bl);
          float aa=.012;c=mix(c,vec3(.86,.55,.48),smoothstep(aa,-aa,s-.035));c=mix(c,vec3(.985,.86,.80),smoothstep(aa,-aa,s));float s3=min(max(abs(x-cx-.02*sin(y*3.))-w*.62,yb+.10-y),length((p-vec2(cx,yb+.10))*vec2(1.,.82))-mix(.11,.22,a));c=mix(c,mix(vec3(.95,.76,.68),vec3(.90,.60,.50),a*.7),smoothstep(aa,-aa,s3));
          // 皮脂腺
          vec2 sq=p-vec2(cx+.25,.44);float sb=min(length(sq*vec2(1.,.85))-.115,min(length(sq-vec2(.10,-.13))-.085,length(sq-vec2(-.04,-.17))-.08));c=mix(c,vec3(.97,.80,.46),smoothstep(aa,-aa,sb));c=mix(c,vec3(.99,.90,.64),smoothstep(aa,-aa,sb+.045));
          // 毛乳頭と、そこへ来る血管（成長期は赤く、にぎやか）
          vec2 dq=p-vec2(cx,yb+.02);float dpap=length(dq*vec2(1.,.75))-.075;
          float vA=abs(x-cx+.10*sin(y*6.+1.)*smoothstep(yb,yb-.4,y)-.03)-.018;float vB=abs(x-cx+.12*sin(y*5.+3.)*smoothstep(yb,yb-.5,y)+.05)-.016;float below=step(y,yb+.03);
          float pulse=.5+.5*sin(y*14.+time*4.);c=mix(c,mix(vec3(.80,.30,.28),vec3(.95,.45,.36),pulse*a),smoothstep(aa,-aa,vA)*below*(.25+.75*a));c=mix(c,vec3(.36,.42,.66),smoothstep(aa,-aa,vB)*below*(.25+.65*a));
          c=mix(c,mix(vec3(.84,.58,.52),vec3(.86,.28,.26),a),smoothstep(aa,-aa,dpap));
          // 選んでいない場所は、少しうすく
          if(hi>-.5){float me=1.-step(.5,abs(hi-float(i)));float zone=smoothstep(.86,.70,abs(x-cx));c=mix(c,mix(c,vec3(.97,.94,.88),.62),zone*(1.-me));}
        }
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` }));
  front.position.set(0, -0.3, D / 2 + 0.001); G.add(front);
  // 上の面・横の面
  const nx = 150, nz = 24, tg = new THREE.PlaneGeometry(W, D, nx, nz); { const a = tg.attributes.position; const cl = []; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = -a.getY(i); a.setXYZ(i, x, top(x, z), z); const n = 0.97 + r() * 0.05; cl.push(0.955 * n, 0.80 * n, 0.70 * n); } tg.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3)); tg.computeVertexNormals(); }
  G.add(new THREE.Mesh(tg, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide })));
  const side = (x, sgn) => { const n = 40, g = new THREE.BufferGeometry(), v = [], c = [], ix = []; const col = [['#efc0a2', 0], ['#efc0a2', 1], ['#eec1b2', 1], ['#e6b0a2', 2], ['#f3d384', 2], ['#e8bd62', 3]]; for (let i = 0; i <= n; i++) { const z = -D / 2 + D * i / n; const ys = [top(x, z), L1(x) + 0.05 * Math.sin(z * 8), L1(x) + 0.05 * Math.sin(z * 8), L2(x) + 0.06 * Math.sin(z * 5), L2(x) + 0.06 * Math.sin(z * 5), bot]; ys.forEach((y, k) => { v.push(x, y, z); const q = new THREE.Color(col[k][0]).multiplyScalar(sgn > 0 ? 0.80 : 0.88); c.push(q.r, q.g, q.b); }); } for (let i = 0; i < n; i++) for (const k of [0, 2, 4]) { const a = i * 6 + k, b = a + 6; if (sgn > 0) ix.push(a, b, a + 1, b, b + 1, a + 1); else ix.push(a, a + 1, b, b, a + 1, b + 1); } g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); G.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, toneMapped: false }))); }; side(-W / 2, 1); side(W / 2, -1);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ color: '#d9ac50' })); under.rotation.x = Math.PI / 2; under.position.y = bot; G.add(under);
  // 毛：根元（断面の前）から外へのびる
  const hairMat = new THREE.MeshPhysicalMaterial({ color: '#1d1512', roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 });
  const mk = () => { const m = new THREE.Mesh(new THREE.BufferGeometry(), hairMat); G.add(m); return m; };
  const shape = (m, cx, y0, len, rad, club) => { // 根元 y0 から、長さ len。club=根元のふくらみ
    const N = 40, S = 12, v = [], n = [], ix = []; const at = (t) => { const s = len * t; const out = Math.max(0, y0 + s - 1.0); return [cx + 0.02 * Math.sin((y0 + s) * 3) * (out > 0 ? 0 : 1) + out * out * 0.10, y0 + s - out * out * 0.035, D / 2 + 0.03 + Math.min(1, out * 1.5) * 0.02]; };
    for (let i = 0; i <= N; i++) { const t = i / N, p = at(t), q = at(Math.min(1, t + 0.01)), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1; const tx = dx / l, ty = dy / l; const rr = rad * (1 - 0.55 * Math.pow(t, 3)) * (1 + club * Math.exp(-(((t * len) / 0.10) ** 2))) * (i === 0 ? 0.35 : 1); for (let k = 0; k < S; k++) { const a = k / S * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); v.push(p[0] + ty * c * rr, p[1] - tx * c * rr, p[2] + s * rr); n.push(ty * c, -tx * c, s); } }
    for (let i = 0; i < N; i++) for (let k = 0; k < S; k++) { const a = i * S + k, b = i * S + (k + 1) % S; ix.push(a, a + S, b, b, a + S, b + S); }
    m.geometry.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); m.geometry.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); m.geometry.setIndex(ix); m.geometry.computeBoundingSphere();
  };
  const A = X.map(mk), B = X.map(mk); const falling = mk(); falling.visible = false;
  const s = { t: 0, thin: 0, thinT: 0, hi: -1, play: false };
  // 1つの毛の一生：t 0〜1（0-.62 成長期 / .62-.72 退行期 / .72-1 休止期、終わりに抜けて次の毛）
  function life(i, t) {
    const cx = X[i], thin = s.thin; let dep, act, y0, len, rad = lerp(0.066, 0.030, thin), club = 0.0, fall = 0; const gEnd = lerp(0.62, 0.30, thin);
    if (t < gEnd) { const k = t / gEnd; dep = smooth(0, 0.22, k); act = smooth(0.02, 0.2, k) * 1; y0 = lerp(0.05, -1.12, dep) + 0.10; len = 0.55 + (0.35 + 1.0) * dep + lerp(1.25, 0.45, thin) * k; club = 0.75 * act; } else if (t < gEnd + 0.12) { const k = (t - gEnd) / 0.12; dep = 1 - smooth(0, 1, k); act = 1 - smooth(0, 0.7, k); y0 = lerp(0.05, -1.12, dep) + 0.10; len = 0.55 + 1.35 + lerp(1.25, 0.45, thin) - (1 - dep) * 1.17 * 1; club = 0.55; } else { const k = (t - gEnd - 0.12) / (1 - gEnd - 0.12); dep = 0; act = 0; y0 = 0.15; len = 0.55 + 1.35 + lerp(1.25, 0.45, thin) - 1.17; club = 0.55; fall = smooth(0.80, 1.0, k); }
    return { cx, dep, act, y0, len, rad, club, fall };
  }
  const OFFS = () => { const g = lerp(0.62, 0.30, s.thin); return [g * 0.55, g + 0.055, g + 0.12 + (0.88 - g) * 0.30]; };       // 左＝成長期、中＝退行期、右＝休止期
  st.updaters.push((dt, time) => {
    s.thin += (s.thinT - s.thin) * Math.min(1, dt * 3); const OFF = OFFS(); if (s.play) s.t += dt / 20; FU.time.value = time; FU.hi.value = s.hi;
    X.forEach((cx, i) => { const t = (OFF[i] + s.t) % 1, q = life(i, t); FU.dep.value[i] = q.dep; FU.act.value[i] = q.act; shape(A[i], q.cx, q.y0 + q.fall * 1.6, q.len, q.rad, q.club); A[i].visible = q.fall < 0.98; A[i].material = hairMat; A[i].position.set(q.fall * q.fall * 0.5, -q.fall * q.fall * 0.2, q.fall * 0.25); B[i].visible = q.fall > 0.05; if (B[i].visible) shape(B[i], q.cx, 0.15 - 0.0, 0.45 * q.fall + 0.05, q.rad * 0.7, 0.4); });
  });
  st.onResize = (w, h) => { const a = w / h; st.view.dist = a > 1.6 ? 13.2 : a > 1.1 ? 16 : 20.5; }; st.onResize(st.w, st.h);
  return { stage: st, state: s, root: G, thin(on) { s.thinT = on ? 1 : 0; st.start(); }, focus(i) { s.hi = i; st.go({ tx: i < 0 ? 0 : X[i] * 0.45, az: i < 0 ? -0.42 : -0.42 + i * 0.30 }, 1.0); }, play(on) { s.play = on; if (!on) { const r0 = s.t; st.tw.to(s, 't', Math.ceil(r0 - 1e-6), 1.6); } st.start(); }, phaseOf(i) { const t = (OFFS()[i] + s.t) % 1, g = lerp(0.62, 0.30, s.thin); return t < g ? 0 : t < g + 0.12 ? 1 : 2; }, dispose() { st.dispose(); } };
}
