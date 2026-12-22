"""インソールのフレーム（かかと〜土ふまずの殻）を、式と三角形分割でつくる。穴とふちがきれいに丸い。 → models/shell.json（three の座標、メートル）"""
import numpy as np, json, math, triangle
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
from scipy.interpolate import PchipInterpolator
LEN = .265
OM, OL = json.load(open('/home/claude/work/lp3d/models/insole_outline.json'))
U = np.linspace(0, 1, 49); uf = lambda t: np.arccos(np.clip(1 - 2 * np.asarray(t, float), -1, 1)) / np.pi
from scipy.interpolate import CubicSpline
_m, _l = CubicSpline(U, OM), CubicSpline(U, OL); ym = lambda t: _m(uf(t)) * 1e-3; yl = lambda t: _l(uf(t)) * 1e-3
T_ = [0, .012, .03, .08, .15, .25, .35, .45, .55, .65, .72, .80, .88, .94, .98, .994, 1]; AXC = [0, 0, 0, 0, 0, 0, 0, 0, 0, .5, 1.5, 3, 5, 6.5, 7.5, 7.8, 8]; _ax = PchipInterpolator(T_, AXC); ax = lambda t: _ax(np.clip(t, 0, 1)) * 1e-3
ss = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
def ztop(t, v):
    pb = np.clip((.125 - t) / .125, 0, 1); a = np.minimum(1, (np.abs(v) ** 2.4 * (1 - pb ** 3) + pb ** 2) ** (1 / 2.2))
    return (6.2 - 2.4 * ss(.45, .75, t) + 13 * a ** 3.4 * (1 - ss(.20, .42, t)) + 11.5 * np.exp(-((t - .41) / .135) ** 2) * np.clip(v * .62 + .38, 0, 1) ** 1.9 + 4.2 * np.exp(-((t - .40) / .14) ** 2) * np.clip(-v, 0, 1) ** 2.4 + 1.7 * np.exp(-((t - .615) / .055) ** 2 - (v / .42) ** 2) + 26 * np.clip(t - .74, 0, 1) ** 2) * 1e-3
def tv(x, y):
    t = np.clip(x / LEN, 1e-5, .999); a = ax(t); e = np.where(y >= a, np.maximum(ym(t) - a, 1e-4), np.maximum(a - yl(t), 1e-4)); return t, np.clip((y - a) / e, -1.12, 1.12)
R = .00105
def zmid(x, y):
    t, v = tv(x, y); lift = (1.5 * np.abs(v) ** 6 * (1 - ss(.30, .55, t)) + 1.9 * np.clip(v, 0, 1) ** 6 * np.exp(-((t - .42) / .12) ** 2)) * 1e-3
    return ztop(t, np.clip(v, -1, 1)) - .0013 - (4.6 - 1.7 * ss(.45, .72, t)) * 1e-3 + lift - R
def nrm(x, y, h=2e-4):
    dx = (zmid(x + h, y) - zmid(x - h, y)) / (2 * h); dy = (zmid(x, y + h) - zmid(x, y - h)) / (2 * h); n = np.stack([-dx, -dy, np.ones_like(dx)], -1); return n / np.linalg.norm(n, axis=-1)[..., None]
# 外形：インソールの外形を、つま先側のゆるい曲線で切る
q = np.linspace(0, 1, 400); t = .5 - .5 * np.cos(np.pi * q); out = np.concatenate([np.stack([t * LEN, ym(t)], 1), np.stack([t * LEN, yl(t)], 1)[::-1][1:-1]]); P = Polygon(out).buffer(0).buffer(-.0006)
yy = np.linspace(-.06, .06, 121); fx = (.632 - .080 * np.sin(np.clip((yy + .045) / .09, 0, 1) * np.pi)) * LEN; cut = Polygon(np.concatenate([[(-.02, -.06)], np.stack([fx, yy], 1), [(-.02, .06)]])); P = P.intersection(cut).buffer(-.0035).buffer(.0035, 24)
# 六角の穴（角を少し丸める）
s = .0088; holes = []; r3 = math.sqrt(3)
for rx in range(-2, 24):
    for rz in range(-14, 14):
        cx, cy = 1.5 * rx * s, r3 * (rz + rx / 2) * s; tt, vv = tv(np.array(cx), np.array(cy))
        if .285 < tt < .545 and abs(vv) < .80: h = Polygon([(cx + s * .665 * math.cos(math.radians(60 * k)), cy + s * .665 * math.sin(math.radians(60 * k))) for k in range(6)]); holes.append(h.buffer(-.0011).buffer(.0011, 8))
D = P.difference(unary_union(holes)); D = max(D.geoms, key=lambda g: g.area) if D.geom_type != 'Polygon' else D; print('穴', len(D.interiors))
IN = D.buffer(-R, 12); IN = max(IN.geoms, key=lambda g: g.area) if IN.geom_type != 'Polygon' else IN
def loop(ring, step):
    L = ring.length; n = max(12, int(round(L / step))); p = np.array([ring.interpolate(i / n, normalized=True).coords[0] for i in range(n)]); a = .5 * np.sum(p[:, 0] * np.roll(p[:, 1], -1) - np.roll(p[:, 0], -1) * p[:, 1]); return p, a
rings = []; 
for i, r in enumerate([IN.exterior] + list(IN.interiors)):
    p, a = loop(r, .0021 if i == 0 else .0013); p = p if (a > 0) == (i == 0) else p[::-1]; rings.append(p)       # 外は反時計回り、穴は時計回り → 材料は左側
vs, sg, off = [], [], 0
for p in rings: n = len(p); vs.append(p); sg += [(off + k, off + (k + 1) % n) for k in range(n)]; off += n
vs = np.concatenate(vs); hs = [list(Polygon(p).representative_point().coords[0]) for p in rings[1:]]
tri = triangle.triangulate(dict(vertices=vs, segments=np.array(sg), holes=np.array(hs)), 'pq28a%.9fY' % (6.5e-6)); V, F = tri['vertices'], tri['triangles']; print('面', len(F), '点', len(V), '輪の点が保たれている', np.allclose(V[:len(vs)], vs))
x, y = V[:, 0], V[:, 1]; Z = zmid(x, y); N = nrm(x, y); C = np.stack([x, y, Z], 1); pos, nor, idx = [C + N * R, C - N * R], [N, -N], [F, F[:, ::-1] + len(V)]; o = 2 * len(V)
K = 5
for p in rings:
    n = len(p); tg = np.roll(p, -1, 0) - np.roll(p, 1, 0); tg /= np.linalg.norm(tg, axis=1)[:, None]; nx = np.stack([tg[:, 1], -tg[:, 0]], 1)      # 材料の外側
    c = np.stack([p[:, 0], p[:, 1], zmid(p[:, 0], p[:, 1])], 1); nn = nrm(p[:, 0], p[:, 1]); b = np.concatenate([nx, np.zeros((n, 1))], 1); b -= nn * np.sum(b * nn, 1)[:, None]; b /= np.linalg.norm(b, axis=1)[:, None]
    for k in range(K + 1): f = math.pi * (.5 - k / K); d = b * math.cos(f) + nn * math.sin(f); pos.append(c + d * R); nor.append(d)
    I = np.arange(n); J = (I + 1) % n
    for k in range(K): A, B = o + k * n, o + (k + 1) * n; idx.append(np.stack([A + I, B + I, A + J], 1)); idx.append(np.stack([A + J, B + I, B + J], 1))
    o += (K + 1) * n
pos, nor, idx = np.concatenate(pos), np.concatenate(nor), np.concatenate(idx)
e = np.cross(pos[idx[:, 1]] - pos[idx[:, 0]], pos[idx[:, 2]] - pos[idx[:, 0]]); d = np.sum(e * nor[idx[:, 0]], 1); print('向きが逆の面', int((d < 0).sum()), '/', len(idx)); idx[d < 0] = idx[d < 0][:, ::-1]
q3 = lambda a: np.stack([a[:, 0], a[:, 2], -a[:, 1]], 1); P3, N3 = q3(pos), q3(nor); lo, hi = P3.min(0), P3.max(0)
import base64
b = lambda a: base64.b64encode(a.tobytes()).decode()
dl = lambda a, t, st: np.concatenate([a[:st], a[st:] - a[:-st]]).astype(t)     # 前の値との差にして、圧縮を効かせる
Q = np.round((P3 - lo) / (hi - lo) * 16383).astype(np.int64).reshape(-1); Nq = np.round(N3 * 100).astype(np.int64).reshape(-1); I_ = idx.astype(np.int64).reshape(-1)
pl = lambda a: b(np.concatenate([(a.astype('<u2') & 255).astype('u1'), (a.astype('<u2') >> 8).astype('u1')]))    # 下位と上位のバイトを分ける
json.dump(dict(n=len(P3), m=len(I_), lo=[round(float(v), 6) for v in lo], hi=[round(float(v), 6) for v in hi], p=pl(dl(Q, '<i2', 3)), nm=b(dl(Nq, 'i1', 3)), i=pl(dl(I_, '<i2', 3))), open('/home/claude/work/lp3d/models/shell.json', 'w'))
print('点', len(P3), '面', len(idx), __import__('os').path.getsize('/home/claude/work/lp3d/models/shell.json') // 1024, 'KB'); import gzip; print('gz', len(gzip.compress(open('/home/claude/work/lp3d/models/shell.json','rb').read())) // 1024, 'KB')
