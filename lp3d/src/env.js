// 映り込みのもと（環境マップ）をその場で作る
import * as THREE from 'three';

function skyMat(top, mid, low, ground, sunDir, sunCol, sunPow, sunSize) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { top: { value: new THREE.Color(top) }, mid: { value: new THREE.Color(mid) }, low: { value: new THREE.Color(low) }, gnd: { value: new THREE.Color(ground) }, sd: { value: sunDir.clone().normalize() }, sc: { value: new THREE.Color(sunCol) }, sp: { value: sunPow }, ss: { value: sunSize } },
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 d;uniform vec3 top,mid,low,gnd,sd,sc;uniform float sp,ss;void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(low,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.12,.75,y));c=mix(gnd,c,smoothstep(-.06,.015,y));float s=max(0.,dot(n,sd));c+=sc*(pow(s,ss)*sp+pow(s,8.)*sp*.03);gl_FragColor=vec4(c,1.);}'
  });
}
export function skyEnv(renderer, o) {
  const sc = new THREE.Scene();
  const m = skyMat(o.top, o.mid, o.low, o.ground, new THREE.Vector3(...o.sun), o.sunColor || '#fff2d8', o.sunPower ?? 12, o.sunSize ?? 260);
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 24), m));
  for (const b of (o.boxes || [])) sc.add(softbox(b));
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(sc, o.blur ?? 0.0, 0.1, 50).texture;
  pm.dispose(); m.dispose();
  return t;
}
function softbox({ p, s, c = '#ffffff', i = 6, t = [0, 0, 0] }) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(s[0], s[1]), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
  m.position.set(...p); m.lookAt(new THREE.Vector3(...t));
  return m;
}
// 撮影スタジオ：天井の大きな面の明かり＋左右の細長い明かり
export function studioEnv(renderer, o = {}) {
  const sc = new THREE.Scene();
  const bg = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), skyMat(o.top || '#3a4657', o.mid || '#222b38', o.low || '#151b25', o.ground || '#0b0f16', new THREE.Vector3(0, 1, 0), '#ffffff', 0, 1));
  sc.add(bg);
  const boxes = o.boxes || [
    { p: [0, 9, 0], s: [16, 7], i: 4.2 },
    { p: [0, 3.6, 11], s: [22, 3.2], i: 2.6 },
    { p: [0, 3.6, -11], s: [22, 3.2], i: 2.2 },
    { p: [13, 3, 0], s: [9, 3.4], i: 2.6, c: '#eaf1ff' },
    { p: [-13, 3, 0], s: [9, 3.4], i: 2.2, c: '#ffeeda' }
  ];
  for (const b of boxes) sc.add(softbox(b));
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(sc, o.blur ?? 0.015, 0.1, 60).texture;
  pm.dispose();
  return t;
}
