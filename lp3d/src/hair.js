// 髪を1本ずつ描く仕組み（クリニックの頭の模型用）
import * as THREE from 'three';
import { rng, clamp, lerp, smooth } from './core.js';

const D2R = Math.PI / 180;
// 生え際の線：向き（正面0度〜後ろ180度）ごとの高さ（度）
const HL = [[0, 37], [14, 38], [27, 41.5], [38, 39], [50, 31], [60, 20], [70, 5], [76, -10], [82, -9], [87, 6], [92, 15], [104, 17], [114, 9], [126, -12], [142, -29], [162, -38], [180, -40]];
export function hairline(phiDeg) {
  const a = Math.min(180, Math.abs(phiDeg));
  for (let i = 1; i < HL.length; i++) if (a <= HL[i][0]) { const [x0, y0] = HL[i - 1], [x1, y1] = HL[i]; let t = (a - x0) / (x1 - x0); t = t * t * (3 - 2 * t); return y0 + (y1 - y0) * t; }
  return HL[HL.length - 1][1];
}
// 生え際（M字）が後ろへ下がる量（度）
const REC = [[0, 6], [12, 9], [26, 25], [36, 25], [48, 14], [62, 5], [74, 0], [180, 0]];
function rec(phiDeg) { const a = Math.min(180, Math.abs(phiDeg)); for (let i = 1; i < REC.length; i++) if (a <= REC[i][0]) { const [x0, y0] = REC[i - 1], [x1, y1] = REC[i]; let t = (a - x0) / (x1 - x0); t = t * t * (3 - 2 * t); return y0 + (y1 - y0) * t; } return 0; }
export const WHORL = new THREE.Vector3(0.10, Math.sin(57 * D2R), -Math.cos(57 * D2R)).normalize();
const CROWN_R = 36 * D2R;

export function hairTex() {
  const N = 256, d = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) { const phi = (i / (N - 1) - 0.5) * 360; d[i * 4] = hairline(phi) * D2R; d[i * 4 + 1] = rec(phi) * D2R; d[i * 4 + 3] = 1; }
  const t = new THREE.DataTexture(d, N, 1, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.wrapS = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t;
}
// なめらかな雑音
function vnoise(seed) {
  const r = rng(seed), P = new Float32Array(4096).map(() => r() * 2 - 1);
  const h = (x, y, z) => P[((x * 73856093) ^ (y * 19349663) ^ (z * 83492791)) & 4095];
  return (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z); let u = x - X, v = y - Y, w = z - Z; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); w = w * w * (3 - 2 * w); const L = lerp; return L(L(L(h(X, Y, Z), h(X + 1, Y, Z), u), L(h(X, Y + 1, Z), h(X + 1, Y + 1, Z), u), v), L(L(h(X, Y, Z + 1), h(X + 1, Y, Z + 1), u), L(h(X, Y + 1, Z + 1), h(X + 1, Y + 1, Z + 1), u), v), w); };
}

export const HAIR_UNIFORMS = () => ({ uS: { value: new THREE.Vector3(0, 0, 0) }, uZone: { value: 0 }, uGlow: { value: 0 }, uTime: { value: 0 }, uHL: { value: null } });

export function makeHair(headMesh, U, o = {}) {
  const COUNT = o.count || 14500, SEG = o.seg || 5, r = rng(11), n1 = vnoise(3), n2 = vnoise(9), n3 = vnoise(21);
  // 頭の表面から、髪が生える場所をえらぶ
  const g = headMesh.geometry, pa = g.attributes.position, na = g.attributes.normal, ix = g.index, m = headMesh.matrixWorld, nm = new THREE.Matrix3().getNormalMatrix(m);
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), e1 = new THREE.Vector3(), e2 = new THREE.Vector3();
  const tri = [], cum = []; let tot = 0;
  const get = (i, t) => t.fromBufferAttribute(pa, i).applyMatrix4(m);
  const inScalp = (p, pad = 0) => { const l = p.length(); const phi = Math.atan2(p.x, p.z) / D2R, th = Math.asin(p.y / l) / D2R; return th > hairline(phi) - pad; };
  for (let i = 0; i < ix.count; i += 3) {
    const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2); get(a, A); get(b, B); get(c, C);
    if (A.y < -0.09) continue; if (!inScalp(A, 6) && !inScalp(B, 6) && !inScalp(C, 6)) continue;
    const ar = e1.subVectors(B, A).cross(e2.subVectors(C, A)).length() / 2; tot += ar; tri.push(a, b, c); cum.push(tot);
  }
  const root = new Float32Array(COUNT * 4), nor = new Float32Array(COUNT * 4), dir = new Float32Array(COUNT * 4), loss = new Float32Array(COUNT * 4);
  const P = new THREE.Vector3(), N = new THREE.Vector3(), D = new THREE.Vector3(), Nt = new THREE.Vector3(), T = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  let k = 0, guard = 0;
  while (k < COUNT && guard++ < COUNT * 6) {
    const q = r() * tot; let lo = 0, hi = cum.length - 1; while (lo < hi) { const md = (lo + hi) >> 1; if (cum[md] < q) lo = md + 1; else hi = md; }
    const a = tri[lo * 3], b = tri[lo * 3 + 1], c = tri[lo * 3 + 2]; let u = r(), v = r(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const w = 1 - u - v;
    get(a, A); get(b, B); get(c, C); P.set(0, 0, 0).addScaledVector(A, w).addScaledVector(B, u).addScaledVector(C, v);
    const L = P.length(), phi = Math.atan2(P.x, P.z) / D2R, th = Math.asin(P.y / L) / D2R, hl = hairline(phi);
    const edge = th - hl + n1(P.x * 160, P.y * 160, P.z * 160) * 1.6; // 生え際は少しばらける
    if (edge < 0) continue; if (edge < 4 && r() > 0.35 + edge * 0.16) continue;
    // 耳には生やさない
    if (Math.abs(P.x) > 0.0885 || (Math.abs(P.x) > 0.0765 && P.y < 0.030 && P.y > -0.045 && P.z < 0.022 && P.z > -0.034)) continue;
    N.set(0, 0, 0).addScaledVector(Nt.fromBufferAttribute(na, a), w).addScaledVector(Nt.fromBufferAttribute(na, b), u).addScaledVector(Nt.fromBufferAttribute(na, c), v).applyMatrix3(nm).normalize();
    // 流れ：つむじから外へ、少し渦をまく
    const wd = Math.acos(clamp(P.dot(WHORL) / L, -1, 1));
    D.copy(P).addScaledVector(WHORL, -L); D.addScaledVector(N, -D.dot(N)).normalize();
    T.crossVectors(N, D); const sw = 0.95 * Math.exp(-wd * 2.2); D.addScaledVector(T, sw).normalize();
    const front = smooth(62, 18, Math.abs(phi)) * smooth(34, 6, th - hl);       // 前髪のあたり
    const top = smooth(20, 46, th), side = 1 - top;
    // 前髪は、上げて横へ流す
    if (front > 0) { T.set(-0.55, 0.62, -0.42); T.addScaledVector(N, -T.dot(N)).normalize(); D.lerp(T, front * 0.88).normalize(); }
    if (side > 0.2) { T.set(0, -1, -0.45); T.addScaledVector(N, -T.dot(N)).normalize(); D.lerp(T, 0.55 * side).normalize(); }
    const cx = n1(P.x * 90, P.y * 90, P.z * 90), cy = n2(P.x * 90, P.y * 90, P.z * 90); T.crossVectors(N, D); D.addScaledVector(T, cx * 0.38 + (r() - 0.5) * 0.26).normalize();
    const fade = smooth(-40, 26, th); // 横と後ろは短く
    let len = lerp(0.0065, 0.024, Math.pow(fade, 1.4)) * side + top * (0.030 + 0.006 * cy); len = lerp(len, 0.034 + 0.005 * cy, front);
    len *= 0.82 + r() * 0.36; if (edge < 5) len *= 0.55 + edge * 0.09;
    const lift = lerp(lerp(0.16, 0.34, top), 0.74, front) + cy * 0.08 + (r() - 0.5) * 0.10;
    const i4 = k * 4;
    root[i4] = P.x; root[i4 + 1] = P.y; root[i4 + 2] = P.z; root[i4 + 3] = len;
    nor[i4] = N.x; nor[i4 + 1] = N.y; nor[i4 + 2] = N.z; nor[i4 + 3] = clamp(lift, 0.05, 0.95);
    dir[i4] = D.x; dir[i4 + 1] = D.y; dir[i4 + 2] = D.z; dir[i4 + 3] = r();
    // どの段階で細くなるか（0=早い、2=ならない）
    const rc = rec(phi), rn = r(), rn2 = r();
    loss[i4] = rc > 0.5 && edge < rc * 1.25 ? clamp(edge / rc, 0, 1.25) * 0.86 + (rn - 0.5) * 0.30 : 2;
    const cd = wd / CROWN_R; loss[i4 + 1] = cd < 1.15 ? (rn2 < 0.90 ? cd * 0.86 + (rn - 0.5) * 0.36 : 1.5) : 2;
    const tp = smooth(24, 44, th - Math.max(0, (Math.abs(phi) - 90) * 0.02)) * smooth(2, 9, edge); loss[i4 + 2] = tp > 0.05 && rn2 < 0.74 * tp ? 0.10 + rn * 0.85 : (tp > 0.05 ? 1.5 : 2);
    loss[i4 + 3] = rn;
    k++;
  }
  const geo = new THREE.InstancedBufferGeometry();
  const vs = [], id = []; for (let s = 0; s <= SEG; s++) { vs.push(-1, s / SEG, 0, 1, s / SEG, 0); if (s < SEG) { const b = s * 2; id.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vs, 3)); geo.setIndex(id);
  geo.setAttribute('aR', new THREE.InstancedBufferAttribute(root, 4)); geo.setAttribute('aN', new THREE.InstancedBufferAttribute(nor, 4)); geo.setAttribute('aD', new THREE.InstancedBufferAttribute(dir, 4)); geo.setAttribute('aL', new THREE.InstancedBufferAttribute(loss, 4));
  geo.instanceCount = k; geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 0.2);
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: Object.assign(U, { uW: { value: o.width || 0.00043 }, cR: { value: new THREE.Color(o.root || '#060505') }, cT: { value: new THREE.Color(o.tip || '#15100d') }, cS: { value: new THREE.Color('#d9cfc4') }, uKey: { value: new THREE.Vector3(0.5, 0.75, 0.6).normalize() }, uRim: { value: new THREE.Vector3(-0.7, 0.35, -0.6).normalize() }, cGlow: { value: new THREE.Color('#e5a35a') } }),
    vertexShader: `
      attribute vec4 aR, aN, aD, aL; uniform vec3 uS; uniform float uW, uTime; varying vec3 vT, vN, vV; varying float vt, vr, vk, vz; 
      vec3 curve(float t, float L, float lift){ float l = L * t; float bend = t * t; vec3 N = aN.xyz, D = aD.xyz;
        float up = sin(lift * 1.5708), al = cos(lift * 1.5708);
        // はじめは立ち上がり、先へ行くほど流れにそって寝る
        vec3 p = aR.xyz + N * (up * l * (1. - .42 * bend)) + D * (al * l + up * l * .55 * bend) - N * (al * al * l * l * 4.6);
        return p; }
      void main(){ float t = position.y; float s = 0.; float keep = 1.;
        vec3 q = vec3(smoothstep(aL.x - .14, aL.x + .14, uS.x), smoothstep(aL.y - .16, aL.y + .16, uS.y), smoothstep(aL.z - .2, aL.z + .2, uS.z));
        q = mix(q, vec3(0.), step(1.6, vec3(aL.xyz))); float lost = max(q.x, max(q.y, q.z));
        float zn = max(uS.x * (1. - smoothstep(.0, 1.5, aL.x)), max(uS.y * (1. - step(1.9, aL.y)) * .9, uS.z * (1. - step(1.9, aL.z))));
        float L = aR.w * mix(1., .30, lost) * (1. - zn * .22), w = uW * mix(1., .05, lost) * (.75 + aD.w * .5) * (1. - zn * .34);
        if (lost > .97) w = 0.;
        vec3 p = curve(t, L, aN.w), p2 = curve(min(1., t + .08), L, aN.w), p1 = curve(max(0., t - .08), L, aN.w); vec3 T = normalize(p2 - p1 + 1e-7);
        vec4 mv = modelViewMatrix * vec4(p, 1.); vec3 Tv = normalize(mat3(modelViewMatrix) * T); vec3 V = normalize(-mv.xyz); vec3 S = normalize(cross(Tv, V) + 1e-6);
        float tp = mix(1., .28, pow(t, 1.6)); mv.xyz += S * position.x * w * tp;
        vT = normalize(mat3(modelMatrix) * T); vN = normalize(mat3(modelMatrix) * aN.xyz); vV = normalize(cameraPosition - (modelMatrix * vec4(p, 1.)).xyz); vt = t; vr = aD.w; vk = lost;
        vz = max(max(step(aL.x, 1.6) * step(.001, uS.x), step(aL.y, 1.6) * step(.001, uS.y)), step(aL.z, 1.6) * step(.001, uS.z));
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `
      uniform vec3 cR, cT, cS, uKey, uRim, cGlow; uniform float uGlow; varying vec3 vT, vN, vV; varying float vt, vr, vk, vz;
      float kk(vec3 T, vec3 V, vec3 L, float p){ vec3 H = normalize(L + V); float d = dot(T, H); return pow(max(0., sqrt(max(0., 1. - d * d))), p); }
      void main(){ vec3 T = normalize(vT), N = normalize(vN), V = normalize(vV);
        vec3 base = mix(cR, cT, smoothstep(.0, 1., vt) * (.45 + vr * .55));
        float dl = dot(T, uKey); float dif = sqrt(max(0., 1. - dl * dl)) * (.42 + .58 * smoothstep(-.35, .9, dot(N, uKey)));
        float ao = mix(.38, 1., smoothstep(0., .62, vt));
        vec3 sh = normalize(T + N * (.10 + (vr - .5) * .22)), s2 = normalize(T - N * (.12 + (vr - .5) * .2));
        float sp = kk(sh, V, uKey, 120.) * .15 + kk(s2, V, uKey, 26.) * .035; sp *= smoothstep(-.2, .7, dot(N, uKey));
        float rim = kk(sh, V, uRim, 26.) * .10 * smoothstep(-.1, .8, dot(N, uRim));
        vec3 c = base * (dif * 1.9 + .50 + .35 * N.y) * ao + cS * sp * ao + vec3(.72, .86, .92) * rim * ao;
        c = mix(c, cGlow * (.35 + .65 * dif) , uGlow * vz * .0);
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false;
  return mesh;
}

// 頭の地肌：髪の根元の色と、範囲の印を重ねる
export function scalpMaterial(U, o = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: o.color || '#efece5', roughness: 0.62, vertexColors: true, side: THREE.DoubleSide, sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color('#fff6ea') });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uS: U.uS, uHL: U.uHL, uGlow: U.uGlow, uTime: U.uTime, uZone: U.uZone, uWh: { value: WHORL } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLoc;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLoc = (modelMatrix * vec4(position, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vLoc; uniform vec3 uS, uWh; uniform sampler2D uHL; uniform float uGlow, uTime, uZone;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 pl = vLoc; float ll = length(pl); float phi = atan(pl.x, pl.z), th = asin(clamp(pl.y / ll, -1., 1.));
      float fx = (phi / 6.2831853 + .5) * 255.; vec2 h0 = texture2D(uHL, vec2((floor(fx) + .5) / 256., .5)).rg, h1 = texture2D(uHL, vec2((floor(fx) + 1.5) / 256., .5)).rg; vec2 hh = mix(h0, h1, fract(fx));
      float ed = th - hh.x; float mask = smoothstep(-.02, .10, ed) * step(-.075, pl.y);
      if (abs(pl.x) > .0885) mask = 0.;
      float cd = acos(clamp(dot(pl / ll, uWh), -1., 1.)) / ${CROWN_R.toFixed(4)};
      float rc = max(hh.y, .001);
      float lA = uS.x * smoothstep(1.25, .35, ed / rc / max(.05, uS.x)) * step(.01, hh.y);
      float lB = smoothstep(1.15, .1, cd / max(.05, uS.y * 1.1)) * smoothstep(0., .2, uS.y);
      float lC = uS.z * .62 * smoothstep(.42, .77, th);
      float thin = clamp(max(lA, max(lB, lC)), 0., 1.);
      float hairShade = mask * (1. - thin * .93);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.030, .022, .018), hairShade * .93);
      // もとの生え際・つむじのまわりの印
      float rg = uGlow;
      float aa = fwidth(ed) * 1.6 + .006; float dash = smoothstep(.30, .36, abs(fract(phi * 9.) - .5));
      float line = smoothstep(aa, 0., abs(ed + .004)) * step(abs(phi), 1.15) * dash * step(.001, uS.x);
      float ra = 1.0, ab = fwidth(cd) * 1.6 + .022; vec3 wx = normalize(cross(uWh, vec3(1., 0., 0.))), wy = cross(uWh, wx); float an = atan(dot(pl, wx), dot(pl, wy));
      float ring = smoothstep(ab, 0., abs(cd - ra)) * smoothstep(.30, .36, abs(fract(an * 3.1831) - .5)) * step(.001, uS.y);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.78, .36, .10), clamp(line + ring, 0., 1.) * rg);
      float tint = thin * mask * rg; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.0, .80, .58) + vec3(.05, .015, 0.), tint * .55);`);
  };
  return m;
}
