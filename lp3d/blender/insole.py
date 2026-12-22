"""ランニング用インソール FOOTFRAME（架空の商品）の3Dモデル。単位はメートル、かかとが原点側、つま先が +X"""
import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
from lib import *
from surf import *
LEN = .265
TT = [0, .012, .03, .08, .15, .25, .35, .45, .55, .65, .72, .80, .88, .94, .98, .994, 1]
MED = [0, 9.5, 16.5, 25, 30, 30.2, 28, 27.5, 31, 38.5, 42.5, 42.5, 36.5, 27, 15.5, 8, 0]      # 内側（親指側）
LAT = [0, 9.5, 16.5, 25.5, 31, 33, 34.5, 37.5, 41.5, 45, 45.5, 42.5, 35.5, 26, 15, 8, 0]       # 外側
AX = [0, 0, 0, 0, 0, 0, 0, 0, 0, .5, 1.5, 3, 5, 6.5, 7.5, 7.8, 8]       # つま先は内側へ寄る
from numpy import interp
def cub(x, xs, ys):
    # なめらかな補間（モノトーン3次）
    xs, ys = np.asarray(xs, float), np.asarray(ys, float); x = np.asarray(x, float); h = np.diff(xs); d = np.diff(ys) / h; m = np.zeros_like(ys); m[1:-1] = np.where(d[:-1] * d[1:] > 0, 2 * d[:-1] * d[1:] / (d[:-1] + d[1:] + 1e-12), 0); m[0], m[-1] = d[0], d[-1]
    i = np.clip(np.searchsorted(xs, x, 'right') - 1, 0, len(xs) - 2); t = (x - xs[i]) / h[i]; t2, t3 = t * t, t * t * t
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * m[i + 1]
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def edge(t, side): return cub(t, TT, MED if side > 0 else LAT) * 1e-3     # +側＝内側
def ax(t): return cub(t, TT, AX) * 1e-3
def ztop(t, v):
    """上の面の高さ（v: -1 外側 〜 +1 内側）"""
    t, v = np.asarray(t, float), np.asarray(v, float); tc = .125; pb = np.clip((tc - t) / tc, 0, 1)
    a = np.minimum(1.0, (np.abs(v) ** 2.4 * (1 - pb ** 3) + pb ** 2.0) ** (1 / 2.2))      # かかとは、後ろのふちまで同じ高さで包む
    cup = 13.0 * a ** 3.4 * (1 - ss(.20, .42, t))
    arch = 11.5 * np.exp(-((t - .41) / .135) ** 2) * np.clip(v * .62 + .38, 0, 1) ** 1.9
    lat = 4.2 * np.exp(-((t - .40) / .14) ** 2) * np.clip(-v, 0, 1) ** 2.4
    met = 1.7 * np.exp(-((t - .615) / .055) ** 2 - (v / .42) ** 2)
    toe = 26 * np.clip(t - .74, 0, 1) ** 2
    return (6.2 - 2.4 * ss(.45, .75, t) + cup + arch + lat + met + toe) * 1e-3
def pos(t, v, inset=0.0):
    e = np.where(np.asarray(v) >= 0, edge(t, 1), edge(t, -1)); e = np.maximum(e - inset, 0)
    return np.asarray(t) * LEN, ax(t) + np.asarray(v) * e
def grid(nt=72, nv=29, t0=0.0, t1=1.0):
    # かかと・つま先の丸いところを細かく
    q = np.linspace(0, 1, nt); t = t0 + (t1 - t0) * (.5 - .5 * np.cos(q * math.pi)) if (t0 == 0 and t1 == 1) else t0 + (t1 - t0) * q
    v = np.sin(np.linspace(-1, 1, nv) * math.pi / 2); return t, v
def slab(name, m, top, thick, inset=0.0, nt=76, nv=31, rnd=.0008, t0=0.0, t1=1.0):
    """上の面 top(t,v) と厚み thick(t,v) から、閉じた板をつくる（ふちは丸い）"""
    t, v = grid(nt, nv, t0, t1); T, V = np.meshgrid(t, v, indexing='ij'); X, Y = pos(T, V, inset); Zt = top(T, V); Zb = Zt - thick(T, V)
    vs = np.concatenate([np.stack([X, Y, Zt], -1).reshape(-1, 3), np.stack([X, Y, Zb], -1).reshape(-1, 3)]); n = nt * nv; f = []
    I = lambda i, j, b: i * nv + j + (n if b else 0)
    for i in range(nt - 1):
        for j in range(nv - 1): f.append((I(i, j, 0), I(i + 1, j, 0), I(i + 1, j + 1, 0), I(i, j + 1, 0))); f.append((I(i, j, 1), I(i, j + 1, 1), I(i + 1, j + 1, 1), I(i + 1, j, 1)))
        f.append((I(i, 0, 0), I(i, 0, 1), I(i + 1, 0, 1), I(i + 1, 0, 0))); f.append((I(i, nv - 1, 0), I(i + 1, nv - 1, 0), I(i + 1, nv - 1, 1), I(i, nv - 1, 1)))
    for j in range(nv - 1): f.append((I(0, j, 0), I(0, j + 1, 0), I(0, j + 1, 1), I(0, j, 1))); f.append((I(nt - 1, j, 0), I(nt - 1, j, 1), I(nt - 1, j + 1, 1), I(nt - 1, j + 1, 0)))
    ob = mesh_obj(name, vs, f, [m]); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-5); bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free()
    if rnd: bevel(ob, rnd, 3, 40); apply_mods(ob); weighted(ob)
    return ob
def uv_planar(ob, s=1.0):
    uv = ob.data.uv_layers.get('UVMap') or ob.data.uv_layers.new(name='UVMap'); me = ob.data
    li = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', li); co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    q = co[li][:, :2] * s; uv.data.foreach_set('uv', q.ravel()); return ob

COVER = lambda t, v: np.full_like(t, .0013)
def foam_t(t, v): return (4.6 - 1.7 * ss(.45, .72, t)) * 1e-3 * np.ones_like(v)
def shell_top(t, v): return ztop(t, v) - .0013 - foam_t(t, v)

def build(preview=False):
    fabric = mat('fabric', '#1b1e22', .92); foam = mat('foam', '#3a4048', .85); lime = mat('lime', '#b9f21c', .42); gel = mat('gel', '#d8ff5a', .18, alpha=.72); ink = mat('ink', '#0e1012', .6)
    out = []
    cover = slab('cover', fabric, ztop, COVER, 0, 88, 35, .0005); out.append(uv_planar(cover, 1 / .265))
    fm = slab('foam', foam, lambda t, v: ztop(t, v) - .0013, foam_t, .0004, 80, 31, .0014); out.append(uv_planar(fm, 1 / .265))
    # サポート（かかとのカップ＋アーチ）：六角の穴をあけた殻
    t, v = .66 * (np.linspace(0, 1, 130) ** 1.35), np.sin(np.linspace(-1, 1, 71) * math.pi / 2); T, V = np.meshgrid(t, v, indexing='ij'); X, Y = pos(T, V, .0002)
    # ふちは、かかとと土ふまずで立ち上がる
    lift = (2.2 * np.abs(V) ** 6 * (1 - ss(.30, .55, T)) + 2.6 * np.clip(V, 0, 1) ** 6 * np.exp(-((T - .42) / .12) ** 2)) * 1e-3
    Z = shell_top(T, V) + lift; P = np.stack([X, Y, Z], -1).reshape(-1, 3); nv = 71; F = []
    for i in range(129):
        for j in range(nv - 1): a = i * nv + j; F += [(a, a + nv, a + nv + 1), (a, a + nv + 1, a + 1)]
    F = np.array(F); fn = np.zeros_like(P); f_ = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    for k in range(3): np.add.at(fn, F[:, k], f_)
    N = fn / np.linalg.norm(fn, axis=1)[:, None]
    if N[:, 2].mean() < 0: F = F[:, ::-1]; N = -N
    S = Surf(P, N, F, np.zeros(len(F), int)).weld(2e-5)
    # つま先側のふちは、ゆるい曲線
    front = lambda Q: (.640 - .075 * np.sin(np.clip((Q[:, 1] + .045) / .09, 0, 1) * math.pi) ** 1.0 - .02) * LEN - Q[:, 0]
    S = S.refine(front, .0022, 2).clip(front)
    def tv(Q):
        t = np.clip(Q[:, 0] / LEN, 0, 1); y = Q[:, 1] - ax(t); e = np.where(y >= 0, edge(t, 1), edge(t, -1)); return t, y / np.maximum(e, 1e-6), y
    def hexd(Q):  # 六角の格子：穴の中が負
        s = .0088; x, y = Q[:, 0] / s, Q[:, 1] / s; r3 = math.sqrt(3); q = x * 2 / 3; r = (-x / 3 + r3 / 3 * y); cx, cz = q, r; cy = -cx - cz; rx, ry, rz = np.round(cx), np.round(cy), np.round(cz); dx, dy, dz = abs(rx - cx), abs(ry - cy), abs(rz - cz)
        rx = np.where((dx > dy) & (dx > dz), -ry - rz, rx); rz = np.where(~((dx > dy) & (dx > dz)) & ~(dy > dz), -rx - ry, rz); hx = 1.5 * rx; hy = r3 * (rz + rx / 2)
        ux, uy = np.abs(x - hx), np.abs(y - hy); d = np.maximum(uy, ux * r3 / 2 + uy / 2) - .60       # 六角の中心からの距離
        # 穴をあける場所：中央の帯だけ（ふち・かかとの中心は残す）
        ctx, cty = 1.5 * rx * s, r3 * (rz + rx / 2) * s; C = np.stack([ctx, cty], 1); t, vv, yy = tv(C); ok = (t > .285) & (t < .545) & (np.abs(vv) < .80)
        return np.where(ok, d * s, .003)
    S = S.refine(hexd, .0011, 2).clip(hexd)
    sh = S.obj('shell', lime); mm = sh.modifiers.new('sol', 'SOLIDIFY'); mm.thickness = .0021; mm.offset = -1; mm.use_even_offset = False; apply_mods(sh); bevel(sh, .00045, 2, 50); apply_mods(sh); shade_smooth(sh, 50); out.append(sh)
    # ジェル：かかとと、指の付け根
    def pad(name, cx, cy, rx, ry, h, rot=0.0):
        v_, f_ = [], []; R, SG = 12, 56; a0 = math.radians(rot); PW = 2.15
        def zb(x, y):
            t = np.clip(x / LEN, 0, 1); e = edge(t, 1 if y - ax(t) >= 0 else -1); vv = np.clip((y - ax(t)) / max(1e-6, e), -1, 1); return float(shell_top(np.array(t), np.array(vv)))
        for side in (0, 1):
            for i in range(R + 1):
                r = i / R
                for k in range(SG):
                    a = 2 * math.pi * k / SG; q = (abs(math.cos(a)) ** PW + abs(math.sin(a)) ** PW) ** (-1 / PW); lx, ly = r * q * math.cos(a) * rx, r * q * math.sin(a) * ry; x, y = cx + lx * math.cos(a0) - ly * math.sin(a0), cy + lx * math.sin(a0) + ly * math.cos(a0)
                    z = zb(x, y) - .0002 if side == 0 else zb(x, y) - .0002 - h * (1 - r ** 6) ** .5
                    v_.append((x, y, z))
        n = (R + 1) * SG
        for side in (0, 1):
            for i in range(R):
                for k in range(SG): k2 = (k + 1) % SG; q = (side * n + i * SG + k, side * n + (i + 1) * SG + k, side * n + (i + 1) * SG + k2, side * n + i * SG + k2); f_.append(q if side == 0 else q[::-1])
        ob = mesh_obj(name, v_, f_, [gel]); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=3e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free(); shade_smooth(ob, 60); return uv_planar(ob, 1 / .01)
    out.append(pad('gelH', .034, .0, .024, .0205, .0034)); out.append(pad('gelF', .176, .001, .021, .035, .0030, 12))
    return out

def shoe():
    """靴（中が透けて見える模型にする）：本体・ミッドソール・靴底"""
    ub = mat('upper', '#cfd6dc', .6, alpha=.35); mid = mat('mid', '#eef1f3', .5); os_ = mat('outs', '#23272d', .8); out = []
    TS = [0, .04, .12, .25, .38, .50, .62, .75, .87, .95, 1.0]
    HW = [0, 24, 36, 39, 38, 41, 48, 52, 46, 30, 0]; HT = [70, 88, 92, 88, 85, 76, 65, 56, 47, 38, 22]; CY = [0, 0, 0, 0, 0, 0, .5, 2, 5, 7.5, 8.5]
    x0, L = -.017, .302
    nt, na = 64, 45; t = .5 - .5 * np.cos(np.linspace(0, 1, nt) * math.pi); a = np.linspace(-.10, math.pi + .10, na)
    w, h, cy = cub(t, TS, HW) * 1e-3, cub(t, TS, HT) * 1e-3, cub(t, TS, CY) * 1e-3; P = []
    for i in range(nt):
        for k in range(na):
            c, s_ = math.cos(a[k]), math.sin(a[k]); y = np.sign(c) * abs(c) ** .72 * w[i]; z = max(-.004, np.sign(s_) * abs(s_) ** .86 * h[i])
            narrow = 1 - .30 * ss(.35, 1.0, s_) * (1 - ss(.55, .8, t[i])); P.append((x0 + t[i] * L, cy[i] + y * narrow, .004 + z))
    P = np.array(P); F = []
    for i in range(nt - 1):
        for k in range(na - 1): q = i * na + k; F += [(q, q + na, q + na + 1), (q, q + na + 1, q + 1)]
    F = np.array(F); fn = np.zeros_like(P); f_ = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    for k in range(3): np.add.at(fn, F[:, k], f_)
    N = fn / np.maximum(1e-12, np.linalg.norm(fn, axis=1))[:, None]
    if (N[:, 2] * P[:, 2]).mean() < 0: F = F[:, ::-1]; N = -N
    S = Surf(P, N, F, np.zeros(len(F), int)).weld(2e-5)
    op = lambda Q: np.where(Q[:, 2] > .045, (np.sqrt(((Q[:, 0] - .060) / .058) ** 2 + ((Q[:, 1]) / .030) ** 2) - 1) * .03, .02)    # 履き口
    S = S.refine(op, .004, 2).clip(op); u = S.obj('shoeU', ub); out.append(u)
    # 履き口のふち
    E = {a_: b_ for a_, b_ in S.boundary() if S.P[a_][2] > .045}; st = next(iter(E)); lp = [st]
    while E.get(lp[-1]) not in (None, st) and len(lp) < 4000: lp.append(E[lp[-1]])
    C = S.P[lp]
    for _ in range(8): C = C * .5 + (np.roll(C, 1, 0) + np.roll(C, -1, 0)) * .25
    out.append(tube('shoeR', C[::3], .0032, 8, mat('lime'), closed=True))
    # ミッドソール：横から見て、つま先が上がる
    def msl(z0f, z1f, grow, name, m, rnd):
        q = .5 - .5 * np.cos(np.linspace(0, 1, 56) * math.pi); vv = np.sin(np.linspace(-1, 1, 21) * math.pi / 2); vs, f = [], []
        for side in (0, 1):
            for tt in q:
                ww, cc = float(cub(tt, TS, HW)) * 1e-3 + grow * math.sin(math.pi * min(1, max(0, tt))) ** .5, float(cub(tt, TS, CY)) * 1e-3
                for y in vv: vs.append((x0 - .004 + tt * (L + .010), cc + y * ww, z1f(tt) if side == 0 else z0f(tt)))
        n = 56 * 21; I = lambda i, j, b: i * 21 + j + (n if b else 0)
        for i in range(55):
            for j in range(20): f.append((I(i, j, 0), I(i + 1, j, 0), I(i + 1, j + 1, 0), I(i, j + 1, 0))); f.append((I(i, j, 1), I(i, j + 1, 1), I(i + 1, j + 1, 1), I(i + 1, j, 1)))
            f.append((I(i, 0, 0), I(i, 0, 1), I(i + 1, 0, 1), I(i + 1, 0, 0))); f.append((I(i, 20, 0), I(i + 1, 20, 0), I(i + 1, 20, 1), I(i, 20, 1)))
        ob = mesh_obj(name, vs, f, [m]); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=3e-5); bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free()
        shade_smooth(ob); bevel(ob, rnd, 5, 40); apply_mods(ob); weighted(ob); return ob
    bot = lambda t: -.0225 + .006 * ss(.35, .75, np.array(t)) + .30 * max(0, t - .70) ** 2.2 + 1.1 * max(0, .11 - t) ** 2
    topm = lambda t: .009 + .9 * max(0, .16 - t) ** 2 + .016 * ss(.30, .42, np.array(t)) * (1 - ss(.42, .58, np.array(t))) * .35 + .24 * max(0, t - .74) ** 2.0
    out.append(msl(lambda t: float(bot(t)), lambda t: float(topm(t)), .0075, 'shoeM', mid, .0085)); out.append(msl(lambda t: float(bot(t)) - .0045, lambda t: float(bot(t)) + .001, .0035, 'shoeO', os_, .0016))
    return out

def foot():
    from human import body, MALE, compact
    P, F = body(MALE); u = np.unique(np.concatenate([np.array(f) for f in F])); zb = P[u][:, 2].min()
    F2 = [f for f in F if P[f][:, 2].mean() < zb + .235 and P[f][:, 0].mean() > 0]; p, f = compact(P, F2); p = p - np.array([0, 0, zb]); lo = p[p[:, 2] < .1]
    # 顔が -Y 向き → つま先が +X 向きへ。長さをインソールに合わせる
    q = np.stack([-p[:, 1], -p[:, 0], p[:, 2]], 1); f = [x[::-1] for x in f]; a, b = q[q[:, 2] < .1].min(0), q[q[:, 2] < .1].max(0); sc = .250 / (b[0] - a[0])
    # 足の向きのねじれをまっすぐにする
    low = q[q[:, 2] < .03]; hc = low[low[:, 0] < a[0] + .05].mean(0); fc = low[(low[:, 0] > b[0] - .09) & (low[:, 0] < b[0] - .05)].mean(0); an = math.atan2(fc[1] - hc[1], fc[0] - hc[0]); R = np.array([[math.cos(-an), -math.sin(-an), 0], [math.sin(-an), math.cos(-an), 0], [0, 0, 1]])
    q = (q - hc) @ R.T; q = q * sc; q[:, 0] -= q[q[:, 2] < .09][:, 0].min(); q[:, 0] += .007; ff = q[(q[:, 2] < .05) & (q[:, 0] > .06) & (q[:, 0] < .22)]; q[:, 1] -= (ff[:, 1].min() + ff[:, 1].max()) / 2 - .002; q[:, 2] += .0185
    ob = mesh_obj('foot', q, f, [mat('skin', '#e3c4ae', .6)]); m = ob.modifiers.new('s', 'SUBSURF'); m.levels = 1; m.render_levels = 1; apply_mods(ob); shade_smooth(ob); print('foot', q.min(0).round(3), q.max(0).round(3)); return ob

if __name__ == '__main__' and 'export' in sys.argv:
    reset(); obs = build(); sh = shoe(); ft = foot(); bpy.context.scene.world = bpy.data.worlds.new('w')
    for o in sh + [ft]: o.hide_render = True
    bake_ao([o for o in obs if o.name in ('cover', 'foam', 'shell')], 48, .012)
    for o in obs: o.hide_render = True
    for o in sh + [ft]: o.hide_render = False
    ft.hide_render = True; bake_ao([o for o in sh if o.name in ('shoeM', 'shoeO')], 32, .02)
    for o in obs: o.hide_render = False
    ft.hide_render = False
    export_glb('/home/claude/work/lp3d/models/insole_raw.glb', [o for o in obs + sh + [ft] if o.name not in ('cover', 'foam', 'shell', 'shoeM', 'shoeO')]); sys.exit()
if __name__ == '__main__':
    reset(); obs = build(); print([(o.name, tri_count([o])) for o in obs])
    sh = shoe(); ft = foot()
    for o in sh + [ft]: o.location.z = 0
    for o in sh + [ft]: o.hide_render = True
    studio(world='#8d99a6', strength=.6, floor='#5d6670', key=4.2, size=.35, floor_z=-.0)
    for l in ('_key', '_rim', '_top'): o = bpy.data.objects[l]; o.location = Vector(o.location) * .07 + Vector((.13, 0, 0))
    bpy.data.lights['_rim'].size = .25; bpy.data.lights['_top'].size = .4
    ps = []
    Q = 'quick' in sys.argv
    if not Q: shoot('/tmp/i0.png', (.38, -.26, .20), (.128, 0, .008), 55, (900, 560), 32); ps.append('/tmp/i0.png')
    gap = dict(cover=.085, foam=.052, shell=.018, gelH=-.012, gelF=-.012)
    for o in obs: o.location.z = gap[o.name] + .03
    shoot('/tmp/i1.png', (.42, -.34, .20), (.128, 0, .062), 55, (900, 560), 32); ps.append('/tmp/i1.png')
    bpy.data.objects['_floor'].hide_render = True
    for o in obs: o.location.z = 0
    shoot('/tmp/i2.png', (.36, -.22, -.24), (.128, 0, .0), 55, (900, 560), 32); ps.append('/tmp/i2.png')
    shoot('/tmp/i3.png', (-.22, .30, .12), (.12, 0, .01), 55, (900, 560), 32); ps.append('/tmp/i3.png')
    for o in sh: o.hide_render = False
    shoot('/tmp/i4.png', (.36, -.42, .16), (.128, 0, .02), 50, (900, 560), 32); ps.append('/tmp/i4.png')
    for o in sh: o.hide_render = True
    ft.hide_render = False; ft.location.z = .0095
    shoot('/tmp/i5.png', (.36, -.42, .16), (.128, 0, .05), 50, (900, 560), 32); ps.append('/tmp/i5.png')
    sheet(ps, '/tmp/ins.jpg', 2, 900)
