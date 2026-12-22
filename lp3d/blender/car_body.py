"""架空の車 HINATA（2代目の3Dモデル）: 車体の面づくり"""
import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
from lib import *

def I(x, tab):
    xs, ys = zip(*sorted(tab)); return float(np.interp(x, xs, ys))
def ss(a, b, x):
    t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t)

NF, NR = 4.6, 6.2
LF = [(.20, 1.96), (.30, 2.055), (.42, 2.10), (.62, 2.105), (.80, 2.08), (.90, 2.045), (.955, 2.0), (1.1, 1.98)]
LR = [(.20, 1.99), (.30, 2.08), (.42, 2.125), (.62, 2.12), (.84, 2.105), (1.05, 2.08), (1.30, 2.045), (1.555, 1.985), (1.615, 1.95), (1.66, 1.885)]
WW = [(.20, .80), (.30, .842), (.42, .855), (.62, .865), (.84, .858), (1.02, .84), (1.08, .83), (1.30, .79), (1.555, .725), (1.615, .698), (1.66, .655)]
CF, CR = .5 ** (1 / NF), .5 ** (1 / NR)

def yw(x, z):
    W = I(z, WW)
    if x >= 0: L, n = I(z, LF), NF
    else: L, n = I(z, LR), NR
    t = min(1, abs(x) / L)
    return W * (1 - t ** n) ** (1 / n)
def xf(y, z): L, W = I(z, LF), I(z, WW); return L * (1 - min(1, abs(y) / W) ** NF) ** (1 / NF)
def xr(y, z): L, W = I(z, LR), I(z, WW); return -L * (1 - min(1, abs(y) / W) ** NR) ** (1 / NR)

def zbelt(x): return I(x, [(-1.95, 1.115), (-1.0, 1.095), (0, 1.075), (1.02, 1.05), (1.32, 1.03), (1.68, .985), (1.85, .95)])

# 横の列（前の角 → 後ろの角）
COLS = ['cf', 1.66, 1.34, 1.02, .62, .20, -.22, -.64, -1.04, -1.40, -1.70, 'cr']
NC = len(COLS); CA = 3   # CA: Aピラーの付け根の列
def rowz(x):
    zb = zbelt(x)
    return [.20, .30, .42, .62, .62 + (zb - .04 - .62) * .56, zb - .04, zb]
KT = [1.30, 1.555, 1.615, 1.655]    # 窓まわりの高さ
APX = [.80, .555, .492, .435]        # Aピラーの前縁

def side_pt(ci, k):
    c = COLS[ci]
    if k <= 6:
        x0 = 1.85 if c == 'cf' else -1.93 if c == 'cr' else c
        z = rowz(x0)[k]
        roll = (0, 0, 0, 0, 0, .006, .034)[k]
        if c == 'cf':
            r = (0, 0, 0, 0, 0, .004, .018)[k]
            return (I(z, LF) * CF - r, I(z, WW) * CF - r, z + (.012 if k == 6 else 0))
        if c == 'cr':
            r = 0
            return (-I(z, LR) * CR + r, I(z, WW) * CR - r, z)
        if c > 1.03: return (c, yw(c, z) - roll * ss(1.02, 1.32, c), z)
        return (c, yw(c, z), z)
    z = KT[k - 7]
    if c == 'cr': return (-I(z, LR) * CR, I(z, WW) * CR, z - (.018 if k >= 9 else 0))
    # 前の列は、フロントガラスの傾きに合わせて後ろへずらす
    fall = 1 - ss(0.0, 1.02, 1.02 - c) if c > 0 else 0
    shift = (1.02 - APX[k - 7]) * fall
    if c < -1.3: shift = (abs(-1.93) - I(z, LR) * CR) * -ss(-1.3, -1.93, c) * 1.0
    x = c - shift
    dz = -.012 * ss(-1.2, -1.9, c) if k >= 9 else 0
    return (x, yw(x, z), z + dz)

FY = [0, .30, .58, .80, 1.0]       # 前面・ボンネット・屋根の横方向の割合
NJ = len(FY)
def front_pt(j, k):
    p = side_pt(0, k)
    if j == NJ - 1: return p
    y = p[1] * FY[j]; f = FY[j]
    z = p[2] - (0.012 * (1 - f * f) if k >= 5 else 0)
    return (xf(y, z) - (0, 0, 0, 0, 0, .006, .034)[k], y, z)
HX = [1.985, 1.835, 1.54, 1.262]; HZ = [.938, 1.012, 1.078, 1.125]
def hood_pt(i, j):
    p = side_pt(i, 6)
    if j == NJ - 1: return p
    if i == 0: return front_pt(j, 6)
    f = FY[j]
    return (p[0] + (HX[i] - p[0]) * (1 - f ** 2.3), p[1] * f, p[2] + (HZ[i] - p[2]) * (1 - f ** 2.2))
WX = [.962, .665, .588, .515]; WZ = [1.348, 1.592, 1.652, 1.70]
def wind_pt(k, j):
    if k == 6: return hood_pt(CA, j)
    p = side_pt(CA, k)
    if j == NJ - 1: return p
    f = FY[j]
    return (p[0] + (WX[k - 7] - p[0]) * (1 - f ** 2.3), p[1] * f, p[2] + (WZ[k - 7] - p[2]) * (1 - f ** 2.2))
def zroof(x): return I(x, [(.52, 1.70), (.2, 1.728), (-.3, 1.745), (-.9, 1.742), (-1.4, 1.725), (-1.75, 1.70), (-1.95, 1.668)])
def roof_pt(i, j):
    if i == CA: return wind_pt(10, j)
    p = side_pt(i, 10)
    if j == NJ - 1: return p
    f = FY[j]
    x = p[0] + (-.055 * (1 - f * f) if i == NC - 1 else (.515 - .435) * (1 - f ** 2.3) * (1 - ss(0, 1.02, 1.02 - (COLS[i] if not isinstance(COLS[i], str) else -1)) if i < 6 else 0))
    return (x, p[1] * f, p[2] + (zroof(x) - p[2]) * (1 - f ** 2.4))
def tail_pt(j, k):
    if k == 10: return roof_pt(NC - 1, j)
    p = side_pt(NC - 1, k)
    if j == NJ - 1: return p
    y = p[1] * FY[j]
    return (xr(y, p[2]) , y, p[2] + (.006 * (1 - FY[j] ** 2) if k >= 6 else 0))
def bot_pt(i, j):
    p = side_pt(i, 0)
    if j == NJ - 1: return p
    if i == 0: return front_pt(j, 0)
    if i == NC - 1: return tail_pt(j, 0)
    return (p[0], p[1] * FY[j], .19)

def build_cage():
    key, V = {}, []
    def vid(p, tag=None):
        q = (round(p[0], 5), round(p[1], 5), round(p[2], 5))
        if q not in key: key[q] = len(V); V.append(p)
        return key[q]
    F, T = [], []   # 面と、面の名札
    def quad(a, b, c, d, tag):
        F.append((a, b, c, d)); T.append(tag)
    for s in (1, -1):
        def P(p): return vid((p[0], p[1] * s, p[2]))
        def Q(a, b, c, d, tag):
            ids = [P(a), P(b), P(c), P(d)]
            if s < 0: ids = ids[::-1]
            quad(*ids, (tag[0], s) + tuple(tag[1:]))
        for i in range(NC - 1):
            for k in range(6): Q(side_pt(i + 1, k), side_pt(i, k), side_pt(i, k + 1), side_pt(i + 1, k + 1), ('side', i, k))
            if i >= CA:
                for k in range(6, 10): Q(side_pt(i + 1, k), side_pt(i, k), side_pt(i, k + 1), side_pt(i + 1, k + 1), ('side', i, k))
        for j in range(NJ - 1):
            for k in range(6): Q(front_pt(j + 1, k), front_pt(j, k), front_pt(j, k + 1), front_pt(j + 1, k + 1), ('front', j, k))
            for i in range(CA): Q(hood_pt(i, j + 1), hood_pt(i, j), hood_pt(i + 1, j), hood_pt(i + 1, j + 1), ('hood', i, j))
            for k in range(6, 10): Q(wind_pt(k, j + 1), wind_pt(k, j), wind_pt(k + 1, j), wind_pt(k + 1, j + 1), ('wind', j, k))
            for i in range(CA, NC - 1): Q(roof_pt(i, j + 1), roof_pt(i, j), roof_pt(i + 1, j), roof_pt(i + 1, j + 1), ('roof', i, j))
            for k in range(10): Q(tail_pt(j, k), tail_pt(j + 1, k), tail_pt(j + 1, k + 1), tail_pt(j, k + 1), ('tail', j, k))
            for i in range(NC - 1): Q(bot_pt(i, j), bot_pt(i, j + 1), bot_pt(i + 1, j + 1), bot_pt(i + 1, j), ('bot', i, j))
    return np.array(V, float), F, T

def fit_subsurf(V, F, creases=None, it=8):
    """細分割したあとの面が、決めた点をちょうど通るように元の点を直す"""
    ob = mesh_obj('cage', V, F)
    if creases:
        me = ob.data
        a = me.attributes.new('crease_edge', 'FLOAT', 'EDGE')
        em = {tuple(sorted(e.vertices)): e.index for e in me.edges}
        for (p, q), c in creases.items():
            e = em.get(tuple(sorted((p, q))))
            if e is not None: a.data[e].value = c
    m = ob.modifiers.new('s', 'SUBSURF'); m.levels = 1; m.render_levels = 1; m.use_limit_surface = True
    n = len(V); C = V.copy(); co = np.empty(n * 3)
    # 面が3つ集まる角は、無理に通すとへこむので、自然に丸まるのに任せる
    val = np.zeros(n, int); nb = {}
    for e in ob.data.edges:
        a, b = e.vertices; val[a] += 1; val[b] += 1; nb.setdefault(a, []).append(b); nb.setdefault(b, []).append(a)
    w = np.ones(n)
    for v in np.nonzero(val == 3)[0]:
        for q in nb[v]:
            w[q] = min(w[q], .45)
    for v in np.nonzero(val == 3)[0]: w[v] = 0
    w = w[:, None]
    for _ in range(it):
        ob.data.vertices.foreach_set('co', C.ravel()); ob.data.update()
        me = evaluated_mesh(ob)
        buf = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', buf)
        L = buf.reshape(-1, 3)[:n]
        bpy.data.meshes.remove(me)
        C += (V - L) * w
    ob.data.vertices.foreach_set('co', C.ravel()); ob.data.update()
    print('fit err', np.abs(V - L).max())
    return ob, m

if __name__ == '__main__':
    reset()
    V, F, T = build_cage()
    print('cage', len(V), len(F))
    ob, m = fit_subsurf(V, F)
    m.levels = 3; m.render_levels = 3
    ob.data.materials.append(mat('paint', '#f0b93a', 0.35, coat=1.0))
    studio(world='#cfd8e2', strength=.7, floor='#b9c1ca', key=700)
    shoot('/tmp/car_a.png', (5.2, -5.2, 2.0), (0, 0, .85), 60, (900, 520), 16)
    shoot('/tmp/car_b.png', (.0, -9, 1.2), (0, 0, .85), 75, (900, 520), 16)
    shoot('/tmp/car_c.png', (-5.2, -5.2, 2.2), (0, 0, .85), 60, (900, 520), 16)
    shoot('/tmp/car_d.png', (9, 0.0, 1.2), (0, 0, .85), 90, (900, 520), 16)
    sheet(['/tmp/car_a.png', '/tmp/car_b.png', '/tmp/car_c.png', '/tmp/car_d.png'], '/tmp/car_sheet.jpg')
