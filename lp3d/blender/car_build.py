"""架空の車 HINATA：車体を部品に分けて、ライト・ホイール・内装をつける"""
import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
from lib import *
from surf import *
import car_body as B

reset()

B.FY[:] = [0, .28, .55, .78, .93, 1.0]; B.NJ = 6
LV = int(os.environ.get('LV', '2'))
WHF, WHR, WZ_, WR = 1.32, -1.38, .32, .32
RARCH = .372

PAINT = mat('paint', '#f0b83c', .32, coat=1.0)
ROOF = mat('roof', '#f4f2ec', .3, coat=1.0)
GLOSS = mat('gloss', '#0b0d10', .12, coat=1.0)
MATTE = mat('matte', '#23262b', .72)
GLASS = mat('glass', '#0d1418', .04, alpha=.42)
DARK = mat('dark', '#0b0c0e', .9)
CHROME = mat('chrome', '#dfe3e6', .16, 1.0)
SILVER = mat('silver', '#c3c8cc', .32, 1.0)
RUBBER = mat('rubber', '#17181a', .85)
LENS = mat('lens', '#ffffff', .03, alpha=.16)
DRL = mat('drl', '#ffffff', .3, emit='#fff6e4', emit_strength=6)
TAIL = mat('tail', '#c4161c', .18, emit='#ff1a1a', emit_strength=.9)
TRIM = mat('trim', '#d9d2c4', .85)
SEAT = mat('seat', '#c9bda6', .9)
SEAT2 = mat('seat2', '#5b6672', .9)
DASH = mat('dash', '#2f343a', .8)
SCREEN = mat('screen', '#0a1c2c', .2, emit='#4bb6ff', emit_strength=.7)
PLATE = mat('plate', '#f7f7f2', .5)

OUT = []
def add(ob, group):
    ob['grp'] = group; OUT.append(ob); return ob

XA = lambda z: np.interp(z, [.9, 1.05, 1.30, 1.555, 1.615, 1.655], [1.03, 1.02, .80, .555, .492, .435])   # Aピラーの線
ZB = np.vectorize(B.zbelt)
XD = .885                      # 前のドアの前の線
XS = -.93                      # スライドドアの後ろの線
HL = dict(y=.548, z=.775, a=.150, b=.112, n=2.9)
TL = dict(z=.90, a=.105, b=.20, n=3.2)

def build():
    V, F, T = B.build_cage()
    cage, m = B.fit_subsurf(V, F)
    a = cage.data.attributes.new('src', 'INT', 'FACE'); a.data.foreach_set('value', np.arange(len(F), dtype=np.int32))
    m.levels = 4; m.render_levels = 4
    me = evaluated_mesh(cage); bvh = BVHTree.FromPolygons([v.co[:] for v in me.vertices], [p.vertices[:] for p in me.polygons])
    m.levels = LV; m.render_levels = LV
    S = Surf.from_obj(cage)
    a_, b_, c_ = S.P[S.T[:, 0]], S.P[S.T[:, 1]], S.P[S.T[:, 2]]
    vol = np.einsum('ij,ij->i', a_, np.cross(b_, c_)).sum()
    if vol < 0: S.T = S.T[:, ::-1].copy()      # 面の向きを外側にそろえる
    fn = np.zeros_like(S.N); f_ = np.cross(S.P[S.T[:, 1]] - S.P[S.T[:, 0]], S.P[S.T[:, 2]] - S.P[S.T[:, 0]])
    for k in range(3): np.add.at(fn, S.T[:, k], f_)
    if np.einsum('ij,ij->i', fn, S.N).sum() < 0: S.N = -S.N
    bpy.data.objects.remove(cage)
    def sel(fn_):
        ok = np.array([bool(fn_(t)) for t in T] + [False]); return ok[S.G]
    J = B.NJ - 2; LS = B.NC - 2
    def cut(q, *fs, l=.026):
        for f in fs: q = q.refine(f, l).clip(f)
        return q
    xz = lambda f: (lambda P: f(P[:, [0, 2]]))
    yz = lambda f: (lambda P: f(np.stack([np.abs(P[:, 1]), P[:, 2]], 1)))
    neg = lambda f: (lambda P: -f(P))
    arch = lambda r: (lambda P: np.minimum(np.hypot(P[:, 0] - WHF, P[:, 2] - WZ_), np.hypot(P[:, 0] - WHR, P[:, 2] - WZ_)) - r)
    ARC = arch(RARCH)
    def hl_f(P):   # ライトの外側が正（だいたいの距離）
        d = (np.abs((np.abs(P[:, 1]) - HL['y']) / HL['a']) ** HL['n'] + np.abs((P[:, 2] - HL['z']) / HL['b']) ** HL['n']) ** (1 / HL['n']) - 1
        return np.where(P[:, 0] > 1.2, d * .12, .3)
    def tl_u(P): return (np.abs(P[:, 1]) - .735) + (P[:, 0] + 1.965) * .9
    def tl_f(P):
        d = (np.abs(tl_u(P) / TL['a']) ** TL['n'] + np.abs((P[:, 2] - TL['z']) / TL['b']) ** TL['n']) ** (1 / TL['n']) - 1
        return np.where(P[:, 0] < -1.4, d * .13, .3)
    # 横から見た形（x, z）
    zz = [1.06, 1.20, 1.32, 1.45, 1.55, 1.64]
    doorF = xz(sdf_poly([(.0, .42), (XD, .42), (XD, 1.0), (.90, 1.052)] + [(XA(z) - .070, z) for z in zz] + [(.0, 1.64)], .03))
    doorS = xz(sdf_poly([(.0, .42), (.0, 1.64), (XS, 1.64), (XS, .42)], .03))
    paneF = xz(sdf_poly([(.048, 1.104), (.800, 1.096), (.790, 1.130)] + [(XA(z) - .145, z) for z in (1.20, 1.32, 1.45, 1.553)] + [(.048, 1.553)], .045))
    paneS = xz(sdf_poly([(-.048, 1.106), (-.048, 1.553), (-.880, 1.550), (-.880, 1.122)], .045))
    paneQ = xz(sdf_poly([(-.985, 1.128), (-.985, 1.548), (-1.60, 1.535), (-1.650, 1.146)], .06))
    belt = lambda P: P[:, 2] - ZB(P[:, 0]) + .004
    top = lambda P: 1.613 - P[:, 2]
    sillz = lambda P: P[:, 2] - .42
    fen = lambda P: np.where(P[:, 0] < 1.32, .3, np.minimum(P[:, 2] - (.72 - (1.87 - P[:, 0]) * .14), np.abs(P[:, 1]) - .640))
    # 前面（y の絶対値, z）
    intake = yz(sdf_poly([(-.5, .372), (.44, .372), (.47, .505), (-.5, .520)], .035))
    skid = yz(sdf_poly([(-.5, .310), (.47, .310), (.44, .345), (-.5, .345)], .014))
    band = yz(sdf_poly([(-.5, .742), (.352, .742), (.352, .812), (-.5, .812)], .034))
    FX = lambda f: (lambda P: np.where(P[:, 0] > 1.2, f(P), -.3))
    RX = lambda f: (lambda P: np.where(P[:, 0] < -1.4, f(P), -.3))
    gateP = RX(yz(sdf_poly([(-.6, .62), (.655, .62), (.655, 1.06), (.628, 1.60), (-.6, 1.60)], .05)))
    paneG = RX(yz(sdf_poly([(-.6, 1.172), (.588, 1.162), (.545, 1.540), (-.6, 1.548)], .06)))
    lowR = lambda P: .62 - P[:, 2]

    # ---- 外板 ----
    add(S.pick(sel(lambda t: t[0] == 'hood' and t[3] < J)).panel().obj('hood', PAINT), 'body')
    fb = S.pick(sel(lambda t: (t[0] == 'front' and 1 <= t[3] <= 5) or (t[0] == 'side' and t[2] == 0 and 1 <= t[3] <= 5) or (t[0] == 'side' and t[2] == 1 and 1 <= t[3] <= 5)))
    fb = cut(fb, ARC, hl_f)
    bump = cut(fb, neg(fen), neg(FX(intake)), neg(FX(band)), neg(FX(skid))); add(bump.panel().obj('bumperF', PAINT), 'body')
    it = S.pick(sel(lambda t: t[0] == 'front' and 1 <= t[3] <= 5)); it2 = cut(it, FX(intake)); add(it2.offset(-.028).obj('intake', DARK), 'body')
    add(cut(it, FX(skid)).panel(gap=.0008).obj('skid', SILVER), 'body')
    bd = cut(it, FX(band)); add(bd.panel(gap=.0008).obj('band', GLOSS), 'body')
    for s in (1, -1):
        n = 'L' if s > 0 else 'R'
        fe = S.pick(sel(lambda t: t[1] == s and ((t[0] == 'side' and t[2] <= 3 and 1 <= t[3] <= 5) or (t[0] == 'hood' and t[3] == J) or (t[0] == 'front' and t[2] >= 2 and 3 <= t[3] <= 5))))
        fe = cut(fe, ARC, hl_f, fen, neg(doorF), lambda P: np.where(P[:, 0] > 1.1, 1, P[:, 2] - .42), lambda P: P[:, 0] - .30); add(fe.panel().obj('fender' + n, PAINT), 'body')
        sd = S.pick(sel(lambda t: t[0] == 'side' and t[1] == s and 1 <= t[3] <= 9)); lo = cut(sd, neg(belt), sillz, ARC); hi = cut(sd, belt, top)
        add(cut(lo, doorF).panel().obj('doorF' + n, PAINT), 'body')
        add(cut(lo, doorS).panel().obj('doorS' + n, PAINT), 'slide' + n)
        qu = S.pick(sel(lambda t: t[1] == s and ((t[0] == 'side' and t[2] >= 7 and 1 <= t[3] <= 6) or (t[0] == 'tail' and t[2] >= 2 and 2 <= t[3] <= 6))))
        qu = cut(qu, ARC, neg(belt), sillz, lambda P: XS - P[:, 0], neg(lambda P: np.where(P[:, 0] < -1.5, lowR(P), -.3)), neg(gateP), tl_f); add(qu.panel().obj('quarter' + n, PAINT), 'body')
        # 窓まわりの黒い帯
        add(cut(hi, doorF, neg(paneF)).panel(gap=.0015).obj('frameF' + n, GLOSS), 'body')
        add(cut(hi, doorS, neg(paneS)).panel(gap=.0015).obj('frameS' + n, GLOSS), 'slide' + n)
        pa = cut(hi, lambda P: P[:, 0] - .3, neg(doorF), lambda P: 1.025 - P[:, 0]); add(pa.panel(gap=.0008).obj('pillarA' + n, GLOSS), 'body')
        pd = S.pick(sel(lambda t: t[1] == s and ((t[0] == 'side' and t[2] >= 7 and 5 <= t[3] <= 9) or (t[0] == 'tail' and t[2] >= 2 and 5 <= t[3] <= 9))))
        pd = cut(pd, belt, top, lambda P: XS - P[:, 0], neg(paneQ) if True else None, neg(gateP)); add(pd.panel(gap=.0008).obj('pillarD' + n, GLOSS), 'body')
        for nm, pf, g in (('F', paneF, 'body'), ('S', paneS, 'slide' + n), ('Q', paneQ, 'body')):
            add(cut(hi, pf).offset(-.005).obj('glass' + nm + n, GLASS), g)
        cl = S.pick(sel(lambda t: t[0] == 'side' and t[1] == s and t[3] <= 2)); cl = cut(cl, neg(sillz), ARC, lambda P: 1.5 - np.abs(P[:, 0])); add(cl.panel(gap=.001).obj('sill' + n, MATTE), 'body')
    wa = S.pick(sel(lambda t: t[0] == 'wind' and t[3] <= 8 and t[2] == J)); add(wa.panel(gap=.0005).obj('pillarW', GLOSS), 'body')
    ws = S.pick(sel(lambda t: t[0] == 'wind' and t[3] <= 8 and t[2] < J)); add(ws.offset(-.003).obj('glassW', GLASS), 'body')
    rf = S.pick(sel(lambda t: t[0] == 'roof' or (t[0] in ('side', 'wind', 'tail') and t[3] >= 8))); rf = cut(rf, lambda P: np.where(P[:, 0] > .52, 1, P[:, 2] - 1.613), lambda P: np.where((P[:, 0] > .3), P[:, 2] - np.interp(P[:, 0], [.3, .47, .62], [1.60, 1.613, 1.64]), 1)); add(rf.panel(gap=.0015).obj('roof', ROOF), 'body')
    tl = S.pick(sel(lambda t: t[0] == 'tail' or (t[0] == 'side' and t[2] == LS)))
    g0 = cut(tl, gateP); add(cut(g0, neg(belt), tl_f).panel().obj('gate', PAINT), 'gate')
    add(cut(g0, belt, neg(paneG)).panel(gap=.0015).obj('gateF', GLOSS), 'gate')
    add(cut(g0, paneG).offset(-.005).obj('glassG', GLASS), 'gate')
    rb = S.pick(sel(lambda t: (t[0] == 'tail' and t[3] in (1, 2, 3)) or (t[0] == 'side' and t[2] >= LS - 1 and t[3] in (1, 2, 3))))
    rb = cut(rb, ARC, lowR, lambda P: -1.5 - P[:, 0]); add(rb.panel().obj('bumperR', PAINT), 'body')
    un = S.pick(sel(lambda t: t[0] == 'bot' or (t[0] in ('front', 'tail') and t[3] == 0) or (t[0] == 'side' and t[2] in (0, 1, LS - 1, LS) and t[3] == 0)))
    un = cut(un, ARC); un = un.clip(lambda P: np.where((P[:, 2] < .23) & (np.abs(P[:, 1]) > .50), np.minimum(np.abs(P[:, 0] - WHF), np.abs(P[:, 0] - WHR)) - .37, 1)); add(un.obj('under', MATTE), 'body')
    # 内側の殻（室内の壁）。開くところは、部品ごとに分ける
    ins = S.pick(sel(lambda t: t[0] != 'bot' and not (t[0] == 'wind' and t[3] <= 8) and not (t[0] == 'side' and t[3] == 0) and not (t[0] in ('front', 'tail') and t[3] == 0)))
    sideonly = lambda f: (lambda P: np.where(np.abs(P[:, 1]) > .5, f(P), -.3))
    ins = cut(ins, arch(.40), hl_f, tl_f, neg(FX(intake)), neg(FX(band)), neg(sideonly(paneF)), neg(sideonly(paneQ)), l=.07)
    body_in = cut(ins, neg(sideonly(doorS)), neg(gateP), l=.05); add(body_in.offset(-.022).flip().obj('inner', TRIM), 'body')
    for s in (1, -1):
        n = 'L' if s > 0 else 'R'
        q = cut(ins.pick((ins.P[ins.T].mean(1)[:, 1] * s) > .5), sideonly(doorS), neg(sideonly(paneS)), l=.05); add(q.offset(-.030).flip().obj('innerS' + n, TRIM), 'slide' + n)
    add(cut(ins, gateP, neg(paneG), l=.05).offset(-.030).flip().obj('innerG', TRIM), 'gate')
    return S, bvh, dict(HL=HL, TL=TL, intake=intake)

def project(bvh, o, d):
    h = bvh.ray_cast(Vector(o), Vector(d).normalized())
    return h[0], h[1]

def patch(name, bvh, m, fn, d, back=2.0, rings=5, seg=44, off=.002, dome=0.0, group='body', inner=0.0):
    """面に貼りつける小さな部品。fn(r,a)->3D空間の点（投影前）"""
    v, nn, f = [], [], []
    d = Vector(d).normalized()
    ro = [inner + (1 - inner) * i / rings for i in range(rings + 1)]
    for ri, r in enumerate(ro):
        for s in range(seg):
            p = Vector(fn(r, 2 * math.pi * s / seg)); q, n = project(bvh, p - d * back, d)
            if q is None: q, n = p, -d
            if n.dot(d) > 0: n = -n
            v.append(q + n * (off + dome * math.sqrt(max(0, 1 - r * r))))
    for ri in range(rings):
        for s in range(seg):
            t = (s + 1) % seg
            f.append((ri * seg + s, (ri + 1) * seg + s, (ri + 1) * seg + t, ri * seg + t))
    ob = mesh_obj(name, v, f, [m])
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    s_ = sum((fc.normal.dot(d) for fc in bm.faces))
    if s_ > 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(ob.data); bm.free()
    ob.data.polygons.foreach_set('use_smooth', np.ones(len(ob.data.polygons), dtype=bool))
    return add(ob, group)

def sell(r, a, A, Bz, n):
    c, s = math.cos(a), math.sin(a)
    k = (abs(c / 1) ** n + abs(s / 1) ** n) ** (-1 / n)
    return r * k * c * A, r * k * s * Bz

def outline_tube(name, bvh, m, fn, d, back=2.0, seg=64, r=.004, off=.002, group='body', closed=True, a0=0, a1=2 * math.pi):
    pts = []; d = Vector(d).normalized()
    N = seg if closed else seg + 1
    for s in range(N):
        a = a0 + (a1 - a0) * s / seg
        p = Vector(fn(1.0, a)); q, n = project(bvh, p - d * back, d)
        if q is None: q, n = p, -d
        if n.dot(d) > 0: n = -n
        pts.append(q + n * off)
    return add(tube(name, pts, r, 6, m, closed), group)

def details(S, bvh, I_):
    for s in (1, -1):
        n = 'L' if s > 0 else 'R'
        dH = Vector((-1, 0, 0))
        def hl(r, a, k=1.0):
            y, z = sell(r, a, HL['a'] * k, HL['b'] * k, HL['n']); return (2.4, s * HL['y'] + y, HL['z'] + z)
        # ライトの奥のうつわ
        v, f = [], []; seg = 40
        prof = [(1.0, .000), (.97, -.02), (.90, -.045), (.55, -.052), (0.0, -.052)]
        for (r, dp) in prof:
            for k in range(seg):
                p = Vector(hl(r, 2 * math.pi * k / seg)); q, nn = project(bvh, p, dH)
                q = q or p; v.append(Vector((q.x + dp, q.y, q.z)))
        for i in range(len(prof) - 1):
            for k in range(seg):
                t = (k + 1) % seg; f.append((i * seg + k, (i + 1) * seg + k, (i + 1) * seg + t, i * seg + t))
        bowl = mesh_obj('hlBowl' + n, v, f, [GLOSS]); add(bowl, 'body')
        # 朝日の形の光：上半分の輪と、水平の線
        cx = project(bvh, (2.4, s * HL['y'], HL['z']), dH)[0].x - .024
        slope = (project(bvh, (2.4, s * (HL['y'] + .08), HL['z']), dH)[0].x - project(bvh, (2.4, s * (HL['y'] - .08), HL['z']), dH)[0].x) / .16
        P = lambda y, z: Vector((cx + (abs(y) - HL['y']) * slope, y, z))
        yc, zc = s * HL['y'], HL['z'] - .030
        arc = [P(yc + math.cos(a) * .098, zc + math.sin(a) * .098) for a in np.linspace(math.radians(8), math.radians(172), 22)]
        add(tube('drlArc' + n, arc, .0085, 8, DRL), 'body')
        add(tube('drlLine' + n, [P(yc - .112, zc - .020), P(yc, zc - .020), P(yc + .112, zc - .020)], .0065, 8, DRL), 'body')
        pr = lathe('proj' + n, [(0, .034), (.018, .031), (.034, .020), (.042, 0), (.050, .002), (.054, -.012)], 28, 'X', CHROME); pr.location = P(yc, zc + .034) + Vector((-.028, 0, 0)); add(bake_xf(pr), 'body')
        patch('hlLens' + n, bvh, LENS, lambda r, a: hl(r, a, 1.0), dH, back=0, rings=6, seg=44, off=.0015, dome=.006)
        outline_tube('hlRim' + n, bvh, GLOSS, lambda r, a: hl(r, a, 1.0), dH, back=0, r=.0045, off=.0005)
        # 後ろのライト
        dT = Vector((1, -s * .9, 0)).normalized()
        base = Vector((-1.965, s * .735, 0)); tang = Vector((.9 / (1 + .81) , s * 1 / (1 + .81), 0))  # tl_u が r になる向き
        def tl(r, a, k=1.0):
            u, z = sell(r, a, TL['a'] * k, TL['b'] * k, TL['n']); return base + tang * u + Vector((0, 0, TL['z'] + z)) - dT * .5
        patch('tlLens' + n, bvh, TAIL, lambda r, a: tl(r, a), dT, back=.5, rings=6, seg=44, off=.001, dome=.007)
        outline_tube('tlRim' + n, bvh, GLOSS, lambda r, a: tl(r, a), dT, back=.5, r=.004, off=.0005)
        arc = []
        for a in np.linspace(math.radians(5), math.radians(175), 18):
            p = base + tang * (math.cos(a) * .062) + Vector((0, 0, TL['z'] + math.sin(a) * .062)) - dT * .5
            q, nn = project(bvh, p - dT * .5, dT); arc.append(q + (nn if nn.dot(dT) < 0 else -nn) * .0095)
        add(tube('tlArc' + n, arc, .006, 6, mat('tailhot', '#ffb0a0', .3, emit='#ff5a3a', emit_strength=5)), 'body')
        # タイヤまわりの縁どり
        for wn, wx in (('F', WHF), ('R', WHR)):
            zmin = .205
            a0 = math.asin((zmin - WZ_) / (RARCH + .03)); a1 = math.pi - a0
            prof = [(-.012, -.060), (-.012, .002), (-.004, .012), (.030, .013), (.044, .007), (.050, -.006)]
            seg = 40; v, f = [], []
            for k in range(seg + 1):
                a = a0 + (a1 - a0) * k / seg
                for (dr, dy) in prof:
                    r = RARCH + dr; x, z = wx + math.cos(a) * r, WZ_ + math.sin(a) * r
                    zq = max(z, .235); q, nn = project(bvh, (x, s * 2, zq), (0, -s, 0)); yb = q.y if q else s * .84
                    v.append((x, yb + s * dy, z))
            np_ = len(prof)
            for k in range(seg):
                for j in range(np_ - 1): f.append((k * np_ + j, (k + 1) * np_ + j, (k + 1) * np_ + j + 1, k * np_ + j + 1))
            ob = mesh_obj('arch' + wn + n, v, f, [MATTE])
            bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            if sum(fc.normal.y * s for fc in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
            bm.to_mesh(ob.data); bm.free(); add(ob, 'body')
            # タイヤハウスの中
            v, f = [], []; seg = 20
            for k in range(seg + 1):
                a = -.35 + (math.pi + .7) * k / seg
                for y in (.80, .50): v.append((wx + math.cos(a) * .395, s * y, WZ_ + math.sin(a) * .395))
            for k in range(seg): f.append((2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2))
            c = len(v); v.append((wx, s * .50, WZ_)); f += [(c, 2 * k + 1, 2 * k + 3) for k in range(seg)]
            add(mesh_obj('well' + wn + n, v, f, [DARK]), 'body')
        # ドアの取っ手
        for hn, hx, g in (('F', .19, 'body'), ('S', -.19, 'slide' + n)):
            q, nn = project(bvh, (hx, s * 2, .905), (0, -s, 0))
            patch('cup' + hn + n, bvh, DARK, lambda r, a, hx=hx: ((hx + sell(r, a, .072, .021, 3)[0]), s * 2, .905 + sell(r, a, .072, .021, 3)[1]), (0, -s, 0), back=0, rings=2, seg=28, off=.0012, group=g)
            h = rbox('handle' + hn + n, (.150, .016, .020), (hx, q.y + s * .020, .907), .008, 3, CHROME); add(bake_xf(h), g)
        # スライドドアのレール
        pts = []
        for x in np.linspace(-1.0, -1.70, 14):
            q, nn = project(bvh, (x, s * 2, .905), (0, -s, 0)); pts.append(q + Vector((0, s * .0005, 0)))
        add(tube('rail' + n, pts, .0065, 6, GLOSS), 'body')
        # ドアミラー
        q, _ = project(bvh, (.88, s * 2, 1.085), (0, -s, 0))
        arm = rbox('mirArm' + n, (.075, .10, .030), (.875, q.y + s * .035, 1.082), .012, 3, GLOSS); add(bake_xf(arm), 'body')
        cap = rbox('mirror' + n, (.105, .195, .135), (.865, q.y + s * .155, 1.150), .050, 5, PAINT, rot=(0, 0, s * 8)); add(bake_xf(cap), 'body')
        gl = rbox('mirGlass' + n, (.010, .160, .100), (.812, q.y + s * .150, 1.150), .004, 2, CHROME, rot=(0, 0, s * 8)); add(bake_xf(gl), 'body')
    dH = Vector((-1, 0, 0))
    # 前のマーク
    q, nn = project(bvh, (2.4, 0, HL['z']), dH); ex = q.x + .004
    add(tube('emArc', [(ex, math.cos(a) * .034, HL['z'] - .012 + math.sin(a) * .034) for a in np.linspace(math.radians(0), math.pi, 18)], .0052, 8, CHROME), 'body')
    add(tube('emLine', [(ex, -.052, HL['z'] - .018), (ex, .052, HL['z'] - .018)], .0042, 8, CHROME), 'body')
    # 下の空気の取り入れ口（奥まった面の前に、横の羽根）
    for i, z in enumerate((.405, .445, .485)):
        pts = []
        for y in np.linspace(-.455, .455, 19):
            q, nn = project(bvh, (2.4, y, z), dH); pts.append(q + Vector((-.014, 0, 0)))
        add(tube('slat%d' % i, pts, .0075, 6, GLOSS), 'body')
    # ナンバープレート（車名）
    for nm, z, x0, dd, g in (('plateF', .455, 2.4, dH, 'body'), ('plateR', .735, -2.6, Vector((1, 0, 0)), 'gate')):
        q, nn = project(bvh, (x0, 0, z), dd); sg = 1 if x0 > 0 else -1
        pl = rbox(nm, (.010, .330, .165), (q.x + sg * .010, 0, z), .006, 2, PLATE); add(bake_xf(pl), g)
    gar = lambda r, a: (-2.6, sell(r, a, .30, .016, 5)[0], .855 + sell(r, a, .30, .016, 5)[1])
    patch('garnish', bvh, CHROME, gar, (1, 0, 0), back=0, rings=2, seg=44, off=.004, group='gate')
    rin = lambda r, a: (-2.6, sell(r, a, .46, .040, 5)[0], .400 + sell(r, a, .46, .040, 5)[1])
    patch('rearLow', bvh, MATTE, rin, (1, 0, 0), back=0, rings=6, seg=60, off=.003)
    # ワイパー
    for y0, y1 in ((-.58, .02), (.04, .60)):
        pts = []
        for t in np.linspace(0, 1, 9):
            y = y0 + (y1 - y0) * t; h = bvh.ray_cast(Vector((1.35 - .02 * t, y, 2.5)), Vector((-.06, 0, -1)).normalized()); pts.append(h[0] + h[1] * .012)
        add(tube('wiper%d' % (y0 > 0), pts, .006, 6, MATTE), 'body')
    h = bvh.ray_cast(Vector((-1.55, 0, 3)), Vector((0, 0, -1))); ant = rbox('fin', (.17, .045, .060), (-1.55, 0, h[0].z + .022), .020, 4, GLOSS); add(bake_xf(ant), 'body')

def wheel():
    """朝日の光をかたどった8本スポーク"""
    parts = []
    tire = lathe('tire', [(.232, -.082), (.262, -.094), (.298, -.092), (.314, -.078), (.3185, -.060), (.3185, -.046), (.312, -.043), (.312, -.037), (.3185, -.034), (.3185, -.004), (.312, -.002), (.312, .002), (.3185, .004), (.3185, .034), (.312, .037), (.312, .043), (.3185, .046), (.3185, .060), (.314, .078), (.298, .092), (.262, .094), (.232, .082)], 72, 'Y', RUBBER)
    shade_smooth(tire, 40); parts.append(tire)
    barrel = lathe('barrel', [(.236, -.080), (.238, -.074), (.226, -.066), (.214, -.02), (.206, .06), (.232, .078)], 64, 'Y', SILVER); parts.append(barrel)
    lip = lathe('lip', [(.2385, -.070), (.2385, -.080), (.234, -.085), (.226, -.084), (.219, -.076), (.214, -.064)], 72, 'Y', CHROME); parts.append(lip)
    back = lathe('back', [(0, -.030), (.210, -.030)], 40, 'Y', DARK); parts.append(back)
    disc = lathe('disc', [(.05, -.040), (.150, -.040), (.150, -.034), (.05, -.034)], 48, 'Y', SILVER); parts.append(disc)
    # スポーク：外へ行くほど広がる
    N = 8
    for i in range(N):
        a = 2 * math.pi * i / N
        v = []; prof = [(.030, .030), (.075, .021), (.150, .024), (.219, .046)]
        for r, w in prof:
            yy = -.074 + (.010 if r < .06 else 0) + .012 * math.sin((r - .03) / .19 * math.pi)
            for (sx, dy) in ((-1, 0), (1, 0), (1, .022), (-1, .022)):
                v.append((r, sx * w * (1.0 if dy == 0 else .82), yy + dy))
        f = []
        for k in range(len(prof) - 1):
            b = k * 4; c = b + 4
            for j in range(4): f.append((b + j, b + (j + 1) % 4, c + (j + 1) % 4, c + j))
        f.append((3, 2, 1, 0)); e = (len(prof) - 1) * 4; f.append((e, e + 1, e + 2, e + 3))
        sp = mesh_obj('sp', v, f, [CHROME, GLOSS])
        bm = bmesh.new(); bm.from_mesh(sp.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(sp.data); bm.free()
        for p in sp.data.polygons:
            if p.normal.z > -.5: p.material_index = 1
        # (x=r, y=横, z=奥行き) → ホイールの向き（Yが車軸）へ
        sp.data.transform(Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))); sp.data.transform(Matrix.Rotation(a, 4, 'Y'))
        bm = bmesh.new(); bm.from_mesh(sp.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(sp.data); bm.free()
        mb = sp.modifiers.new('b', 'BEVEL'); mb.width = .0035; mb.segments = 2; mb.limit_method = 'ANGLE'; mb.angle_limit = math.radians(30); apply_mods(sp); shade_smooth(sp, 50)
        parts.append(sp)
    hub = lathe('hub', [(0, -.079), (.020, -.079), (.026, -.075), (.028, -.066), (.048, -.064), (.050, -.050)], 36, 'Y', CHROME); shade_smooth(hub, 40); parts.append(hub)
    for i in range(5):
        a = 2 * math.pi * (i + .5) / 5
        nut = lathe('nut', [(0, -.071), (.0055, -.071), (.0065, -.069), (.0065, -.060)], 8, 'Y', DARK); nut.location = (math.cos(a) * .038, 0, math.sin(a) * .038); parts.append(bake_xf(nut))
    w = join(parts, 'wheel')
    return w

def interior():
    def seat(x, y, w=.46, m1=SEAT, m2=SEAT2, back=.62, name='s'):
        obs = [rbox(name + 'c', (.50, w, .15), (x, y, .600), .055, 4, m1), rbox(name + 'b', (.13, w * .96, back), (x - .255, y, .600 + back / 2 + .02), .055, 4, m1, rot=(0, -10, 0)), rbox(name + 'h', (.085, w * .55, .15), (x - .335, y, .600 + back + .135), .040, 4, m2, rot=(0, -8, 0)), rbox(name + 'l', (.42, w * .8, .20), (x, y, .43), .03, 2, DASH)]
        for o in obs: bake_xf(o)
        return obs
    obs = []
    obs += seat(.36, .36, name='fl'); obs += seat(.36, -.36, name='fr')
    obs += seat(-.52, .44, .44, name='rl'); obs += seat(-.52, 0, .34, name='rc'); obs += seat(-.52, -.44, .44, name='rr')
    fl = rbox('floor', (2.35, 1.46, .05), (-.05, 0, .335), .01, 1, DASH); obs.append(bake_xf(fl))
    cg = rbox('cargo', (1.02, 1.40, .05), (-1.48, 0, .52), .015, 2, mat('carpet', '#3a4048', .95)); obs.append(bake_xf(cg))
    st = rbox('dashB', (.30, 1.36, .28), (.96, 0, .880), .07, 4, DASH); obs.append(bake_xf(st))
    d2 = rbox('dashT', (.24, 1.32, .04), (.95, 0, 1.020), .018, 3, TRIM); obs.append(bake_xf(d2))
    sc = rbox('screen', (.012, .30, .15), (.825, 0, 1.060), .005, 2, SCREEN, rot=(0, -10, 0)); obs.append(bake_xf(sc))
    ring = tube('steer', [(.0, math.cos(a) * .175, math.sin(a) * .175) for a in np.linspace(0, 2 * math.pi, 33)[:-1]], .014, 8, DASH, closed=True); ring.location = (.70, -.36, .985); ring.rotation_euler = (0, math.radians(-24), 0); obs.append(bake_xf(ring))
    hub = rbox('steerH', (.03, .16, .07), (.72, -.36, .98), .012, 2, DASH, rot=(0, -24, 0)); obs.append(bake_xf(hub))
    for o in obs: add(o, 'inside')

def make():
    S, bvh, I_ = build()
    details(S, bvh, I_)
    interior()
    w = wheel(); add(w, 'wheel')
    return S, bvh

def place_wheels():
    w = next(o for o in OUT if o.name == 'wheel'); res = []
    for wx in (WHF, WHR):
        for s in (1, -1):
            o = bpy.data.objects.new('_w', w.data); link(o); o.location = (wx, s * .745, WZ_)
            if s > 0: o.rotation_euler = (0, 0, math.pi)
            res.append(o)
    w.hide_render = True
    return res

if __name__ == '__main__':
    t = time.time(); make(); place_wheels()
    cnt = sorted(((tri_count([o]), o.name) for o in OUT), reverse=True); print(cnt[:26])
    print('objects', len(OUT), 'tris', tri_count(OUT), 'time', round(time.time() - t, 1))
    studio(world='#c9d3de', strength=.75, floor='#aeb7c1', key=650)
    v = sys.argv[1:] or ['a', 'c', 'd', 'e']
    if 'open' in v:
        v.remove('open')
        for o in OUT:
            if o['grp'] == 'slideR': o.location = (-.80, -.075, 0)
            if o['grp'] == 'gate':
                piv = Vector((-1.86, 0, 1.63)); o.matrix_world = Matrix.Translation(piv) @ Matrix.Rotation(math.radians(82), 4, 'Y') @ Matrix.Translation(-piv)
    cams = dict(a=((5.4, -4.6, 1.7), (0.05, 0, .80), 58), b=((0, -9, 1.2), (0, 0, .85), 78), c=((-5.2, -4.8, 1.9), (0, 0, .82), 58), d=((8, 0.0, 1.0), (0, 0, .82), 88), e=((4.4, -2.2, 1.15), (1.55, -.35, .62), 85), f=((-4.6, 1.8, 1.4), (-1.6, .3, .8), 80), g=((2.2, -5, 4.2), (0, 0, .8), 55), w=((1.7, -3.2, .6), (1.32, -.8, .34), 120), h=((2.9, -2.2, 1.7), (1.0, -.6, 1.0), 85), i=((-3.2, -2.4, 1.9), (-1.7, -.5, 1.1), 85))
    ps = []
    for k in v:
        c = cams[k]; shoot(f'/tmp/cb_{k}.png', c[0], c[1], c[2], (900, 540), 20); ps.append(f'/tmp/cb_{k}.png')
    sheet(ps, '/tmp/cb_sheet.jpg', 2 if len(ps) > 1 else 1)
