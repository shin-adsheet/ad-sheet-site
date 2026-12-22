"""引っ越し・採用のページ用：おもちゃのような質感の家具・トラック・人・倉庫の部品"""
import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
from lib import *
from surf import *

PARTS = []        # (名前, メッシュ) 組み立て中の部品
def srgb(h): return hexrgb(h)[:3]
def paint(ob, color):
    """部品の色を頂点に書く"""
    me = ob.data; a = me.color_attributes.get('Base') or me.color_attributes.new('Base', 'FLOAT_COLOR', 'POINT'); c = np.tile(np.array([*srgb(color), 1.0], np.float32), len(me.vertices)); a.data.foreach_set('color', c); return ob
class Item:
    def __init__(s, name): s.name, s.obs = name, []
    def put(s, ob, color, loc=None, rot=None, scale=None):
        if loc is not None: ob.location = Vector(ob.location) + Vector(loc)
        if rot is not None: ob.rotation_euler = Euler([math.radians(a) for a in rot])
        if scale is not None: ob.scale = scale
        bake_xf(ob); paint(ob, color); s.obs.append(ob); return ob
    def box(s, size, at, color, r=.02, seg=3, rot=None): return s.put(rbox('b', size, at, r, seg, None, rot), color)
    def cyl(s, r, h, at, color, seg=28, axis='Z', bev=.01, r2=None):
        r2 = r if r2 is None else r2; bev = min(bev, h * .45, max(.0005, min(r, r2) * .6) if min(r, r2) > 0 else .001)
        c = lathe('c', [(0, -h/2), (r - bev, -h/2), (r - bev * .3, -h/2 + bev * .3), (r, -h/2 + bev), (r2, h/2 - bev), (r2 - bev * .3, h/2 - bev * .3), (max(0, r2 - bev), h/2), (0, h/2)], seg, axis); shade_smooth(c, 50); return s.put(c, color, at)
    def ball(s, r, at, color, seg=28, sc=None):
        n = seg // 2; c = lathe('s', [(r * math.sin(math.pi * i / n), -r * math.cos(math.pi * i / n)) for i in range(n + 1)], seg, 'Z'); return s.put(c, color, at, None, sc)
    def pipe(s, pts, r, color, seg=8, closed=False): return s.put(tube('t', pts, r, seg, None, closed), color)
    def rod(s, a, b, r, color, seg=10): return s.pipe([a, b], r, color, seg)
    def surf(s, S, color, name='q'): return s.put(S.obj(name, None), color)
    def done(s):
        o = join(s.obs, s.name) if len(s.obs) > 1 else s.obs[0]; o.name = s.name; o.data.name = s.name
        if not o.data.materials: o.data.materials.append(mat('clay', '#cccccc', .6))
        else: o.data.materials.clear(); o.data.materials.append(mat('clay', '#cccccc', .6))
        o.data.polygons.foreach_set('material_index', np.zeros(len(o.data.polygons), dtype=np.int32)); return o

def loft(zs, A, B, CX, CY=None, n=5.0, seg=56, cap_top=True, cap_bot=False, rcap=5, N2=None):
    """高さごとの角丸の輪を積んだ形（キャブや体など）。返り値は Surf"""
    P, F = [], []; m = len(zs); CY = CY or [0] * m; ns = n if isinstance(n, (list, tuple)) else [n] * m
    ang = [2 * math.pi * k / seg for k in range(seg)]
    def ring(z, a, b, cx, cy, e):
        out = []
        for t in ang:
            c, s = math.cos(t), math.sin(t); q = (abs(c) ** e + abs(s) ** e) ** (-1 / e); out.append((cx + a * q * c, cy + b * q * s, z))
        return out
    R = [ring(zs[i], A[i], B[i], CX[i], CY[i], ns[i]) for i in range(m)]
    for r in R: P += r
    for i in range(m - 1):
        for k in range(seg): k2 = (k + 1) % seg; F += [(i * seg + k, i * seg + k2, (i + 1) * seg + k2), (i * seg + k, (i + 1) * seg + k2, (i + 1) * seg + k)]
    def cap(i, up):
        base = len(P); c = np.mean(R[i], 0); last = i * seg
        for j in range(1, rcap): P.extend([tuple(c + (np.array(p) - c) * (1 - j / rcap)) for p in R[i]])
        P.append(tuple(c)); ids = [last] + [base + (j - 1) * seg for j in range(1, rcap)]
        for j in range(len(ids) - 1):
            for k in range(seg): k2 = (k + 1) % seg; q = [(ids[j] + k, ids[j] + k2, ids[j + 1] + k2), (ids[j] + k, ids[j + 1] + k2, ids[j + 1] + k)]; F.extend(q if up else [x[::-1] for x in q])
        for k in range(seg): k2 = (k + 1) % seg; q = (ids[-1] + k, ids[-1] + k2, len(P) - 1); F.append(q if up else q[::-1])
    if cap_top: cap(m - 1, True)
    if cap_bot: cap(0, False)
    P, F = np.array(P, float), np.array(F); fn = np.zeros_like(P); f_ = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
    for k in range(3): np.add.at(fn, F[:, k], f_)
    return Surf(P, fn / np.maximum(1e-12, np.linalg.norm(fn, axis=1))[:, None], F, np.zeros(len(F), int))

WOOD, WOOD2, WOOD3 = '#d9a871', '#b98450', '#f0d2a6'
WHITE, OFF, GREY, DARK, NAVY = '#f7f6f1', '#ece8de', '#c9cfd4', '#2a323c', '#1c3a5e'
BLUE, SKY, YEL, RED, MINT, PINK = '#1a7fd4', '#8cc8f2', '#ffcc2e', '#ee6a50', '#7fcfb0', '#f5a9a0'

# ---- 家具（原点は床の中心、正面は -Y） ------------------------------------------------
def fridge():
    i = Item('fridge'); i.box((.66, .64, 1.02), (0, 0, .56), WHITE, .045, 4); i.box((.66, .64, .66), (0, 0, 1.42), WHITE, .045, 4)
    i.box((.022, .035, .46), (-.24, -.335, .74), GREY, .009, 2); i.box((.022, .035, .28), (-.24, -.335, 1.30), GREY, .009, 2); i.box((.58, .56, .05), (0, 0, .03), DARK, .01, 1)
    i.box((.07, .008, .09), (.12, -.322, 1.52), YEL, .003, 1, (0, 8, 0)); i.box((.09, .008, .07), (.02, -.322, 1.38), SKY, .003, 1, (0, -6, 0)); return i.done()
def washer():
    i = Item('washer'); i.box((.62, .60, .90), (0, 0, .47), WHITE, .05, 4); i.cyl(.20, .03, (0, -.30, .44), GREY, 40, 'Y', .012); i.cyl(.155, .036, (0, -.305, .44), '#5f7f98', 40, 'Y', .010); i.box((.56, .02, .10), (0, -.297, .84), OFF, .008, 2); i.cyl(.028, .03, (.20, -.312, .84), BLUE, 20, 'Y', .006); i.box((.16, .012, .045), (-.14, -.308, .84), DARK, .004, 1); return i.done()
def bed():
    i = Item('bed'); i.box((1.02, 2.02, .20), (0, 0, .22), WOOD, .03, 3); i.box((1.04, .07, .82), (0, 1.0, .46), WOOD, .03, 3); i.box((.96, 1.92, .20), (0, -.01, .40), WHITE, .07, 5); i.box((1.02, 1.34, .13), (0, -.30, .50), SKY, .06, 5); i.box((1.02, .24, .10), (0, .42, .535), WHITE, .045, 4)
    i.box((.60, .36, .15), (0, .74, .545), WHITE, .07, 5)
    for x in (-.44, .44):
        for y in (-.92, .92): i.box((.07, .07, .14), (x, y, .07), WOOD2, .012, 2)
    return i.done()
def tv():
    i = Item('tv'); i.box((1.36, .40, .36), (0, 0, .24), WOOD, .02, 3); i.box((.42, .02, .26), (-.44, -.20, .24), WOOD3, .008, 2); i.box((.42, .02, .26), (.44, -.20, .24), WOOD3, .008, 2); i.box((.40, .30, .02), (0, -.03, .20), WOOD2, .004, 1)
    for x in (-.60, .60): i.box((.05, .30, .08), (x, 0, .04), WOOD2, .01, 1)
    i.box((1.16, .045, .67), (0, .04, .83), DARK, .018, 3); i.box((1.10, .01, .61), (0, .015, .835), '#3f6f96', .006, 1); i.box((.36, .18, .02), (0, .04, .43), DARK, .008, 2); i.box((.07, .04, .10), (0, .05, .48), DARK, .01, 1); return i.done()
def sofa():
    i = Item('sofa'); c, d = '#5fa8a0', '#4c938b'; i.box((1.80, .84, .26), (0, 0, .24), d, .06, 4); i.box((1.80, .24, .56), (0, .31, .50), c, .10, 5)
    for x in (-.81, .81): i.box((.20, .84, .46), (x, 0, .36), c, .09, 5)
    for x in (-.36, .36): i.box((.70, .62, .17), (x, -.08, .44), c, .065, 5); i.box((.66, .18, .38), (x, .18, .66), c, .08, 5, (-10, 0, 0))
    i.box((.36, .14, .34), (-.52, .00, .66), YEL, .065, 5, (-18, 8, 0))
    for x in (-.78, .78):
        for y in (-.32, .32): i.cyl(.026, .12, (x, y, .06), WOOD2, 12)
    return i.done()
def cupboard():
    i = Item('cupboard'); i.box((.92, .44, .86), (0, 0, .45), WOOD, .02, 3); i.box((.92, .40, .06), (0, .02, 1.78), WOOD, .015, 2); i.box((.05, .38, .92), (-.435, .02, 1.32), WOOD, .012, 2); i.box((.05, .38, .92), (.435, .02, 1.32), WOOD, .012, 2); i.box((.86, .03, .92), (0, .20, 1.32), WOOD3, .006, 1)
    for z in (1.16, 1.46): i.box((.84, .34, .025), (0, .02, z), WOOD3, .006, 1)
    for x in (-.225, .225): i.box((.42, .022, .74), (x, -.224, .45), WOOD3, .012, 2); i.cyl(.016, .03, (x * .22, -.245, .52), DARK, 14, 'Y', .005)
    for k, (x, z, col) in enumerate([(-.28, .93, SKY), (-.12, .93, WHITE), (.08, .93, PINK), (.27, .93, YEL), (-.24, 1.225, WHITE), (.0, 1.225, MINT), (.24, 1.225, WHITE), (-.14, 1.525, RED), (.18, 1.525, SKY)]): i.cyl(.052, .085, (x, -.02, z + .02), col, 20, 'Z', .012, .060)
    return i.done()
def desk():
    i = Item('desk'); i.box((1.20, .60, .045), (0, 0, .715), WOOD3, .012, 3); i.box((.36, .52, .52), (.38, .01, .43), WHITE, .02, 3)
    for z in (.28, .43, .58): i.box((.32, .012, .13), (.38, -.256, z), OFF, .01, 2); i.box((.10, .016, .016), (.38, -.268, z + .02), GREY, .005, 1)
    for y in (-.24, .24): i.box((.045, .045, .70), (-.55, y, .35), WOOD2, .01, 2)
    i.box((.38, .26, .018), (-.14, -.02, .748), GREY, .006, 2); i.box((.38, .016, .25), (-.14, .13, .868), GREY, .006, 2, (-14, 0, 0)); i.box((.34, .012, .21), (-.14, .118, .870), '#4a86b8', .003, 1, (-14, 0, 0)); i.cyl(.034, .085, (.24, -.12, .782), RED, 18, 'Z', .008); return i.done()
def shelf():
    i = Item('shelf')
    for x in (-.385, .385): i.box((.035, .30, 1.78), (x, 0, .90), WOOD, .008, 2)
    i.box((.76, .02, 1.74), (0, .135, .90), WOOD3, .004, 1); ZS = (.045, .47, .90, 1.33, 1.77)
    for z in ZS: i.box((.76, .28, .035), (0, 0, z), WOOD, .008, 2)
    import random; rd = random.Random(4); cols = [RED, BLUE, YEL, MINT, WHITE, NAVY, PINK, SKY]
    for r_, z in enumerate(ZS[:4]):
        x = -.35
        while x < (.30 if r_ != 1 else .04):
            w = rd.uniform(.034, .060); h = rd.uniform(.24, .33); i.box((w, .19, h), (x + w / 2, -.01, z + .018 + h / 2), rd.choice(cols), .005, 1); x += w + .003
    i.ball(.085, (.21, -.01, .575), MINT, 20); return i.done()
def bike():
    i = Item('bike')
    for x in (-.50, .50):
        i.pipe([(x + math.cos(a) * .31, 0, .335 + math.sin(a) * .31) for a in np.linspace(0, 2 * math.pi, 33)[:-1]], .024, DARK, 8, True); i.pipe([(x + math.cos(a) * .284, 0, .335 + math.sin(a) * .284) for a in np.linspace(0, 2 * math.pi, 33)[:-1]], .010, GREY, 6, True); i.cyl(.028, .07, (x, 0, .335), GREY, 14, 'Y')
        for k in range(6): a = math.pi * k / 6; i.rod((x + math.cos(a) * .28, 0, .335 + math.sin(a) * .28), (x - math.cos(a) * .28, 0, .335 - math.sin(a) * .28), .0035, GREY, 4)
    S_, H_, C_, R_, F_ = (-.20, 0, .72), (.33, 0, .78), (-.06, 0, .33), (-.50, 0, .335), (.50, 0, .335)
    for a, b in ((C_, S_), (C_, (.35, 0, .70)), ((-.18, 0, .66), H_), (R_, C_), (R_, (-.18, 0, .66)), (H_, F_)): i.rod(a, b, .020, RED, 10)
    i.rod(S_, (-.235, 0, .84), .013, GREY); i.box((.26, .13, .05), (-.24, 0, .865), DARK, .024, 3); i.rod(H_, (.305, 0, .93), .014, GREY); i.pipe([(.30, -.27, .95), (.34, -.18, .95), (.30, -.06, .93), (.30, .06, .93), (.34, .18, .95), (.30, .27, .95)], .013, GREY); 
    for y in (-.25, .25): i.cyl(.019, .10, (.30, y, .95), DARK, 12, 'Y')
    i.box((.24, .30, .19), (.47, 0, .92), WOOD2, .03, 2); i.cyl(.075, .02, (-.06, -.03, .33), GREY, 20, 'Y'); i.rod((-.06, -.05, .33), (.05, -.05, .22), .010, GREY); i.box((.09, .07, .02), (.05, -.09, .215), DARK, .006, 1); return i.done()
def microwave():
    i = Item('microwave'); i.box((.52, .40, .74), (0, 0, .39), WOOD3, .02, 3); i.box((.44, .02, .30), (0, -.196, .22), WOOD, .01, 2); i.box((.44, .30, .26), (0, -.03, .56), '#8a6238', .004, 1); i.box((.48, .36, .29), (0, 0, .915), WHITE, .03, 3); i.box((.30, .012, .20), (-.05, -.180, .915), '#33505f', .008, 2); i.box((.018, .025, .20), (.115, -.186, .915), GREY, .006, 1); i.cyl(.024, .02, (.185, -.182, .96), GREY, 18, 'Y'); i.cyl(.024, .02, (.185, -.182, .88), GREY, 18, 'Y')
    i.cyl(.055, .12, (-.10, -.08, .50), MINT, 18); i.cyl(.045, .10, (.08, -.08, .49), YEL, 18); return i.done()
def aircon():
    i = Item('aircon'); i.box((.82, .23, .28), (0, 0, .14), WHITE, .06, 5); i.box((.70, .05, .03), (0, -.098, .035), GREY, .01, 2); i.box((.12, .01, .03), (.28, -.114, .10), SKY, .004, 1); return i.done()
def cases():
    i = Item('cases')
    for k, z in enumerate((.0, .25, .50)): i.box((.44, .42, .235), (0, 0, z + .12), '#e9f1f6', .025, 3); i.box((.38, .012, .15), (0, -.208, z + .12), ('#bcdcf0', '#ffe39a', '#f7c3bc')[k], .012, 2); i.box((.12, .02, .025), (0, -.218, z + .165), WHITE, .006, 1)
    return i.done()
def table():
    i = Item('table'); i.cyl(.48, .045, (0, 0, .69), WOOD3, 48, 'Z', .018); i.cyl(.045, .64, (0, 0, .35), WOOD2, 20); i.cyl(.26, .035, (0, 0, .02), WOOD2, 36, 'Z', .012)
    for a in (35, 145, 270):
        x, y = math.cos(math.radians(a)) * .66, math.sin(math.radians(a)) * .66; r = math.radians(a - 90)
        def L(px, py): return (x + px * math.cos(r) - py * math.sin(r), y + px * math.sin(r) + py * math.cos(r))
        i.box((.38, .38, .045), (*L(0, 0), .42), YEL, .02, 3, (0, 0, a - 90)); i.box((.36, .035, .24), (*L(0, .18), .70), WOOD, .015, 3, (0, 0, a - 90))
        for px in (-.15, .15):
            for py in (-.15, .16): X = L(px, py); i.rod((X[0], X[1], 0), (X[0], X[1], .42 if py < 0 else .80), .015, WOOD, 8)
    i.cyl(.06, .12, (0, 0, .77), WHITE, 20, 'Z', .02, .045)
    for k in range(7): a = k * 51; i.ball(.035, (math.cos(math.radians(a)) * .045, math.sin(math.radians(a)) * .045, .88 + (k % 3) * .02), (PINK, RED, MINT)[k % 3], 12)
    return i.done()
def plant():
    i = Item('plant'); i.cyl(.15, .28, (0, 0, .15), WHITE, 28, 'Z', .03, .17); i.cyl(.15, .02, (0, 0, .285), '#6b4a30', 24)
    i.rod((0, 0, .28), (.02, 0, .85), .016, '#8a6238', 8)
    import random; rd = random.Random(2)
    for k in range(15):
        a, z, l = k * 2.4, .52 + k * .036, .27 - k * .007; el = .35 + .035 * k; v = [(0, 0, 0)]; dx, dy = math.cos(a), math.sin(a); cp = np.array([.015, 0, z]); pts = []
        n = 7; w = .075; vs, f = [], []
        for q in range(n + 1):
            t = q / n; c = cp + np.array([dx * l * t, dy * l * t, l * (t * math.sin(el) * 1.2 - t * t * .55)]); ww = w * math.sin(math.pi * min(1, t * .92 + .08)) ** .8; s_ = np.array([-dy, dx, 0]) * ww; vs += [c - s_ + np.array([0, 0, .012 * ww / w]), c, c + s_ + np.array([0, 0, .012 * ww / w])]
        for q in range(n): b = q * 3; f += [(b, b + 3, b + 4, b + 1), (b + 1, b + 4, b + 5, b + 2)]
        ob = mesh_obj('leaf', vs, f); m = ob.modifiers.new('s', 'SOLIDIFY'); m.thickness = .008; apply_mods(ob); shade_smooth(ob); i.put(ob, '#4fa56b' if k % 2 else '#3c8f5a')
    return i.done()
def lamp():
    i = Item('lamp'); i.cyl(.14, .03, (0, 0, .015), DARK, 28); i.rod((0, 0, 0), (0, 0, 1.30), .012, DARK); i.cyl(.19, .26, (0, 0, 1.40), '#fff0c9', 32, 'Z', .012, .12); return i.done()
def box_():
    i = Item('box'); i.box((.44, .34, .32), (0, 0, .16), '#d8a56a', .012, 2); i.box((.445, .055, .325), (0, 0, .1605), '#f0d9a8', .012, 1); i.box((.10, .003, .07), (.11, -.171, .20), WHITE, .001, 1); i.box((.13, .003, .018), (-.11, -.171, .24), '#a8743c', .001, 1); return i.done()
def rug():
    i = Item('rug'); i.box((1.9, 1.35, .018), (0, 0, .009), '#fbe9c4', .008, 2); i.box((1.66, 1.11, .020), (0, 0, .010), '#fff7e4', .008, 2); return i.done()

# ---- トラック（前は +X、床は z=0） ------------------------------------------------------
def truck_cab():
    """小鳥の顔をしたトラックのキャブ：丸い目のライトと、黄色いくちばしのマーク"""
    i = Item('cab'); H = 2.02
    zs = [.40, .46, .60, .80, 1.00, 1.16, 1.30, 1.50, 1.72, 1.88, 1.97, H]
    fx = [1.52, 1.585, 1.62, 1.63, 1.625, 1.60, 1.55, 1.455, 1.335, 1.23, 1.13, 1.00]      # 前の面の位置
    A = [(f - .0) / 2 for f in fx]; CX = [f / 2 for f in fx]; Bw = [.86, .895, .915, .92, .92, .915, .90, .875, .845, .81, .76, .68]
    from surf import Surf as _S
    # 途中をなめらかに補う
    q = np.linspace(0, len(zs) - 1, 40); I_ = lambda a: list(np.interp(q, range(len(zs)), a)); S = loft(I_(zs), I_(A), I_(Bw), I_(CX), None, 6.5, 88, True, True, 6)
    side = lambda f: (lambda P: np.where(np.abs(P[:, 1]) > .55, f(P[:, [0, 2]]), -.3)); front = lambda f: (lambda P: np.where(P[:, 0] > .95, f(np.stack([np.abs(P[:, 1]), P[:, 2]], 1)), -.3)); neg = lambda f: (lambda P: -f(P))
    win = side(sdf_poly([(.30, 1.12), (1.36, 1.12), (1.355, 1.24), (1.17, 1.76), (.30, 1.76)], .07)); ws = front(sdf_poly([(-.5, 1.10), (.80, 1.10), (.735, 1.80), (-.5, 1.80)], .09))
    band = lambda P: P[:, 2] - (1.02 - .22 * np.clip((P[:, 0] - .2) / 1.4, 0, 1) ** 1.5)       # 白と青の境目（翼のような曲線）
    cut = lambda q_, *fs: __import__('functools').reduce(lambda a_, f: a_.refine(f, .035, 2).clip(f), fs, q_)
    body = cut(S, neg(win), neg(ws)); up = cut(body, band); lo = cut(body, neg(band)); i.surf(up, WHITE); i.surf(lo, SKY)
    ye = cut(body, band, lambda P: .055 - band(P)); i.surf(ye.offset(.003), YEL)
    for f in (win, ws): i.surf(cut(S, f).offset(-.018), '#2c4a60')
    bvh = BVHTree.FromPolygons([tuple(p) for p in S.P], [tuple(t) for t in S.T])
    for y in (-.62, .62):       # 目のライト
        i.cyl(.155, .05, (1.625, y, .78), WHITE, 36, 'X', .02); i.cyl(.115, .06, (1.632, y, .78), '#fff4cf', 32, 'X', .02); i.cyl(.055, .07, (1.636, y * .985, .79), NAVY, 24, 'X', .012)
        i.box((.05, .20, .05), (1.60, y, .52), '#ffb03a', .015, 2)
    v = [(1.63, 0, .86), (1.63, -.13, .775), (1.63, .13, .775), (1.63, 0, .70), (1.76, 0, .775)]; bk = mesh_obj('beak', v, [(0, 4, 1), (0, 2, 4), (3, 1, 4), (3, 4, 2), (0, 1, 3, 2)]); bevel(bk, .018, 3, 20); apply_mods(bk); shade_smooth(bk, 60); i.put(bk, YEL)
    i.box((.12, 1.80, .20), (1.565, 0, .40), DARK, .05, 4); i.box((.02, .34, .17), (1.63, 0, .41), WHITE, .008, 2)
    for y in (-1, 1):
        i.box((.08, .05, .02), (1.30, y * .93, 1.30), DARK, .008, 1); i.box((.09, .15, .30), (1.33, y * 1.03, 1.30), WHITE, .035, 4); i.box((.012, .12, .25), (1.283, y * 1.03, 1.30), '#a9c4d6', .004, 1)
        i.box((.15, .02, .03), (.45, y * .925, .98), GREY, .008, 2)
    # 頭のひと房
    for k, (dx, h, w) in enumerate([(.0, .20, .05), (-.14, .15, .045), (-.26, .10, .04)]): i.ball(1.0, (.72 + dx, 0, H + h * .45), SKY if k else YEL, 16, (w * 1.5, w, h * .75))
    return i.done()
def wheel_t():
    i = Item('wheel'); t = lathe('t', [(.20, -.10), (.30, -.115), (.345, -.09), (.36, -.055), (.36, .055), (.345, .09), (.30, .115), (.20, .10)], 44, 'Y'); shade_smooth(t, 40); i.put(t, '#23272d'); i.cyl(.225, .17, (0, 0, 0), WHITE, 36, 'Y', .02); i.cyl(.15, .19, (0, 0, 0), SKY, 32, 'Y', .02); i.cyl(.06, .215, (0, 0, 0), WHITE, 20, 'Y', .015)
    for k in range(6): a = k * math.pi / 3; i.cyl(.016, .20, (math.cos(a) * .185, 0, math.sin(a) * .185), GREY, 8, 'Y', .004)
    return i.done()

def brim(r0, ln, z0, th=.014, cy=0, spread=64, drop=.030, lift=.026):
    """帽子のつば。頭に沿った半円から前へのびて、左右が少し下がる"""
    nu, nt = 7, 25; V, F = [], []
    for side in (1, 0):
        for i in range(nu):
            u = i / (nu - 1)
            for k in range(nt):
                t = math.radians(-spread + 2 * spread * k / (nt - 1)); ext = ln * max(0, math.cos(t * 90 / (spread + 4))) ** .75; rho = r0 - .012 + u * (ext + .012); edge = 1 - max(0, (u - .72) / .28) ** 2 * .85
                V.append((rho * math.sin(t), cy - rho * math.cos(t), z0 + lift * u * math.cos(t) - drop * math.sin(t) ** 2 + (th / 2 if side else -th / 2) * edge))
    at = lambda s_, i, k: s_ * nu * nt + i * nt + k
    for i in range(nu - 1):
        for k in range(nt - 1): F.append((at(0, i, k), at(0, i + 1, k), at(0, i + 1, k + 1), at(0, i, k + 1))); F.append((at(1, i, k), at(1, i, k + 1), at(1, i + 1, k + 1), at(1, i + 1, k)))
    for k in range(nt - 1): F.append((at(0, nu - 1, k), at(1, nu - 1, k), at(1, nu - 1, k + 1), at(0, nu - 1, k + 1))); F.append((at(0, 0, k), at(0, 0, k + 1), at(1, 0, k + 1), at(1, 0, k)))
    for i in range(nu - 1): F.append((at(0, i, 0), at(1, i, 0), at(1, i + 1, 0), at(0, i + 1, 0))); F.append((at(0, i, nt - 1), at(0, i + 1, nt - 1), at(1, i + 1, nt - 1), at(1, i, nt - 1)))
    o = mesh_obj('brim', V, F); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); shade_smooth(o, 70); return o

# ---- 人（おもちゃの体形。原点は足もと、正面は -Y） ------------------------------------------
def person_parts():
    out = []; SKIN = '#f6cfae'
    h = Item('p_head'); h.surf(loft(*zip(*[(z, r * 1.02, r * .98, 0) for z, r in [(1.02 + .40 * (1 - math.cos(math.pi * k / 16)) / 2, .215 * math.sin(math.pi * k / 16) ** .82) for k in range(1, 16)]]), None, 2.3, 40, True, True, 3), SKIN)
    for x in (-.075, .075): h.ball(1, (x, -.208, 1.215), '#2a211c', 14, (.021, .012, .029))
    for x in (-.125, .125): h.ball(1, (x, -.185, 1.150), '#f4a58e', 14, (.030, .010, .018))
    h.pipe([(-.040, -.214, 1.142), (-.022, -.219, 1.130), (0, -.221, 1.126), (.022, -.219, 1.130), (.040, -.214, 1.142)], .0065, '#a4503c', 6); h.ball(.020, (0, -.218, 1.175), '#eebb98', 12)
    for x in (-.212, .212): h.ball(1, (x, .0, 1.185), SKIN, 14, (.026, .035, .045))
    h.cyl(.062, .16, (0, .004, .985), '#efc29d', 20, 'Z', .02)
    out.append(h.done())
    zz = [.40, .44, .54, .66, .78, .88, .95, .985]; t = Item('p_torso'); t.surf(loft(zz, [.155, .172, .178, .172, .168, .160, .125, .075], [.112, .126, .132, .128, .122, .112, .088, .06], [0] * 8, None, 3.0, 36, True, True, 3), WHITE); out.append(t.done())     # 色はJSで変える
    v = Item('p_vest'); L = loft([.47, .52, .62, .74, .85, .93], [.186, .190, .187, .182, .174, .150], [.139, .144, .141, .136, .127, .108], [0] * 6, None, 3.0, 36, False, False, 1); v.surf(L, '#ffd23a')
    v.surf(loft([.585, .625], [.1905, .190], [.1445, .1440], [0] * 2, None, 3.0, 36, False, False, 1), '#f4f6f4'); v.surf(loft([.70, .735], [.187, .185], [.141, .139], [0] * 2, None, 3.0, 36, False, False, 1), '#f4f6f4'); out.append(v.done())
    a = Item('p_arm'); a.pipe([(0, 0, 0), (0, 0, -.09), (0, -.006, -.20), (0, -.016, -.275)], [.052, .056, .050, .046], WHITE, 14); a.ball(.053, (0, 0, .0), WHITE, 16); out.append(a.done())
    hd = Item('p_hand'); hd.ball(.052, (0, -.018, -.315), SKIN, 16); out.append(hd.done())
    l = Item('p_leg'); l.pipe([(0, 0, .02), (0, 0, -.10), (0, 0, -.30)], [.078, .078, .066], WHITE, 16); out.append(l.done())
    sh = Item('p_shoe'); sh.box((.125, .215, .095), (0, -.030, -.375), WHITE, .042, 4); sh.box((.130, .222, .030), (0, -.030, -.412), OFF, .012, 2); out.append(sh.done())
    cp = Item('p_cap'); cp.surf(loft([1.268, 1.305, 1.352, 1.400, 1.434, 1.453], [.227, .231, .218, .181, .119, .05], [.223, .227, .214, .177, .115, .05], [0] * 6, None, 2.2, 40, True, False, 3), WHITE); cp.put(brim(.222, .150, 1.292), WHITE); cp.ball(.018, (0, 0, 1.460), WHITE, 12); out.append(cp.done())
    hm = Item('p_helmet'); hm.surf(loft([1.265, 1.30, 1.36, 1.42, 1.465, 1.49], [.240, .244, .232, .190, .122, .05], [.240, .244, .232, .190, .122, .05], [0] * 6, None, 2.1, 40, True, False, 3), YEL); hm.surf(loft([1.255, 1.268], [.262, .256], [.275, .268], [0] * 2, [-.012] * 2, 2.1, 40, False, False, 1), YEL); hm.box((.05, .40, .04), (0, 0, 1.462), WHITE, .018, 3); out.append(hm.done())
    h1 = Item('p_hairM'); h1.surf(loft([1.17, 1.20, 1.27, 1.31], [.212, .221, .224, .200], [.186, .196, .208, .19], [0] * 4, [.036, .030, .020, .015], 2.3, 40, True, False, 2), '#2c211b'); out.append(h1.done())
    ht = Item('p_hairTop'); ht.surf(loft([1.255, 1.29, 1.34, 1.40, 1.435, 1.45], [.226, .230, .220, .175, .110, .04], [.214, .220, .214, .176, .112, .04], [0] * 6, [.022, .014, .006, 0, 0, 0], 2.3, 40, True, False, 3), WHITE)
    ht.ball(1, (-.05, -.165, 1.335), WHITE, 18, (.13, .055, .060)); ht.ball(1, (.085, -.160, 1.340), WHITE, 18, (.10, .055, .050)); out.append(ht.done())
    h2 = Item('p_hairF'); h2.surf(loft([1.02, 1.04, 1.10, 1.20, 1.27, 1.31], [.185, .205, .226, .230, .225, .200], [.105, .125, .150, .188, .208, .19], [0] * 6, [.090, .085, .068, .042, .022, .015], 2.3, 40, True, True, 2), '#4a3326'); h2.ball(.070, (0, .235, 1.17), '#4a3326', 18); out.append(h2.done())
    return out

# ---- 小鳥のマスコット（原点は体の中心、正面は -Y） ------------------------------------------
def bird():
    out = []; b = Item('bird'); n = 18; prof = [(-.30 + .60 * k / n, max(.02, .30 * math.sin(math.pi * min(1, max(0, (k / n) ** .92))) ** .80)) for k in range(n + 1)]
    S = loft([z for z, r in prof], [r * 1.0 for z, r in prof], [r * 1.02 for z, r in prof], [0] * (n + 1), [.02 * (1 - (z + .3) / .6) for z, r in prof], 2.0, 44, True, True, 3); belly = lambda P: .205 - np.sqrt((P[:, 0] / 1.02) ** 2 + ((P[:, 2] + .085) / .98) ** 2) + np.where(P[:, 1] < 0, 0, -9)
    b.surf(S.refine(belly, .02, 2).clip(lambda P: -belly(P)), '#3f9fe6'); b.surf(S.refine(belly, .02, 2).clip(belly), '#fffaf0')
    for x in (-.115, .115): b.ball(1, (x, -.272, .085), '#1c2430', 18, (.032, .018, .038)); b.ball(.010, (x + .010, -.289, .100), '#ffffff', 10); b.ball(1, (x * 1.62, -.236, .015), '#ffb3a0', 14, (.036, .014, .024))
    v = [(0, -.262, .078), (-.052, -.262, .040), (.052, -.262, .040), (0, -.262, .012), (0, -.365, .036)]; bk = mesh_obj('bk', v, [(0, 1, 4), (0, 4, 2), (3, 4, 1), (3, 2, 4), (0, 2, 3, 1)]); bevel(bk, .009, 3, 20); apply_mods(bk); shade_smooth(bk, 60); b.put(bk, '#ffb52e')
    for x in (-.075, .075):
        b.rod((x, -.01, -.27), (x, -.02, -.345), .011, '#ffa22a', 8)
        for a in (-28, 0, 28): b.rod((x, -.02, -.342), (x + math.sin(math.radians(a)) * .062, -.02 - math.cos(math.radians(a)) * .062, -.350), .0095, '#ffa22a', 8)
    for k, a in enumerate((-16, 0, 16)): b.ball(1, (math.sin(math.radians(a)) * .06, .315, -.10), '#2f86cf', 14, (.034, .135, .020))
    out.append(b.done())
    w = Item('bird_wing'); w.ball(1, (0, .02, -.105), '#2f86cf', 20, (.030, .092, .150)); w.ball(1, (.004, .05, -.165), '#1f6fb6', 16, (.026, .055, .100)); out.append(w.done())
    c = Item('bird_cap'); c.surf(loft([.165, .19, .235, .275, .305, .32], [.232, .236, .214, .165, .10, .04], [.236, .240, .218, .168, .10, .04], [0] * 6, [.01] * 6, 2.1, 40, True, False, 3), WHITE); c.put(brim(.232, .130, .190, cy=.01, lift=.006), BLUE); c.surf(loft([.168, .194], [.2365, .2400], [.2405, .2440], [0] * 2, [.01] * 2, 2.1, 40, False, False, 1), BLUE); out.append(c.done())
    return out

# ---- 街なみ ---------------------------------------------------------------------------------
def tree():
    i = Item('tree'); i.cyl(.07, .9, (0, 0, .45), WOOD2, 12, 'Z', .01, .05)
    for (x, y, z, r, c) in [(0, 0, 1.35, .55, '#66bd7c'), (.28, .10, 1.05, .38, '#57ae6e'), (-.28, -.06, 1.08, .40, '#74c98a'), (.05, -.12, 1.72, .36, '#7fd095')]: i.ball(r, (x, y, z), c, 20)
    return i.done()
def bush():
    i = Item('bush')
    for (x, y, r, c) in [(0, 0, .28, '#66bd7c'), (.26, .03, .21, '#74c98a'), (-.25, -.02, .22, '#57ae6e')]: i.ball(r, (x, y, r * .72), c, 16)
    return i.done()
def streetlamp():
    i = Item('streetlamp'); i.cyl(.06, .10, (0, 0, .05), DARK, 16); i.rod((0, 0, 0), (0, 0, 2.5), .030, DARK, 10); i.pipe([(0, 0, 2.5), (0, -.10, 2.62), (0, -.30, 2.66)], .024, DARK); i.box((.16, .30, .06), (0, -.42, 2.64), DARK, .02, 2); i.box((.12, .24, .02), (0, -.42, 2.605), '#fff2c4', .006, 1); return i.done()


# ---- 部屋（引っ越し） -----------------------------------------------------------------------
def room():
    """幅6.4 × 奥行4.6。床は板張り、奥と左の壁。原点は床の中心"""
    import random; rd = random.Random(8); i = Item('room'); W_, D_ = 6.4, 4.6; cols = ['#e3b983', '#dcb078', '#e8c18f', '#d8aa70', '#e0b57d']
    y = -D_ / 2 + .10
    while y < D_ / 2 - .05:
        x = -W_ / 2; off = rd.uniform(.3, 1.4); first = True
        while x < W_ / 2 - .01:
            l = min(off if first else rd.uniform(1.1, 1.9), W_ / 2 - x); first = False
            if l > .02: i.box((l - .006, .194, .05), (x + l / 2, y, -.025), rd.choice(cols), .006, 1)
            x += l
        y += .20
    i.box((W_ + .16, D_ + .16, .14), (0, 0, -.125), '#f3eee3', .03, 2)
    H_ = 2.5
    def wall(x0, x1, z0, z1, ax, color):   # ax: 'y' 奥の壁 / 'x' 左の壁
        nx, nz = max(2, int((x1 - x0) / .22)), max(2, int((z1 - z0) / .22)); v, f = [], []; t = .10
        for q in range(nx + 1):
            for r in range(nz + 1):
                a, z = x0 + (x1 - x0) * q / nx, z0 + (z1 - z0) * r / nz; v.append((a, D_ / 2, z) if ax == 'y' else (-W_ / 2, a, z))
        for q in range(nx):
            for r in range(nz): b = q * (nz + 1) + r; f.append((b, b + 1, b + nz + 2, b + nz + 1) if ax == 'y' else (b, b + 1, b + nz + 2, b + nz + 1))
        ob = mesh_obj('w', v, f, None, None, False); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); d = Vector((0, -1, 0)) if ax == 'y' else Vector((1, 0, 0))
        if sum(fc.normal.dot(d) for fc in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bm.to_mesh(ob.data); bm.free(); m = ob.modifiers.new('s', 'SOLIDIFY'); m.thickness = t; m.offset = -1; apply_mods(ob); i.put(ob, color)
    WC, WC2 = '#fff6e2', '#e4f1fb'
    # 奥の壁：窓のところをあける
    wx0, wx1, wz0, wz1 = -.55, 1.45, .85, 2.05
    wall(-W_ / 2, wx0, 0, H_, 'y', WC); wall(wx1, W_ / 2, 0, H_, 'y', WC); wall(wx0, wx1, 0, wz0, 'y', WC); wall(wx0, wx1, wz1, H_, 'y', WC); wall(-D_ / 2, D_ / 2, 0, H_, 'x', WC2)
    i.box((W_, .03, .10), (0, D_ / 2 - .015, .05), WHITE, .008, 2); i.box((.03, D_, .10), (-W_ / 2 + .015, 0, .05), WHITE, .008, 2)
    i.box((W_ + .1, .12, .06), (.0, D_ / 2 + .05, H_ + .02), WHITE, .015, 2); i.box((.12, D_ + .1, .06), (-W_ / 2 - .05, .0, H_ + .02), WHITE, .015, 2)
    cx, cz, ww, hh = (wx0 + wx1) / 2, (wz0 + wz1) / 2, wx1 - wx0, wz1 - wz0
    for (sx, sz, px, pz) in [(ww + .12, .07, cx, wz1), (ww + .12, .07, cx, wz0), (.07, hh + .1, wx0, cz), (.07, hh + .1, wx1, cz), (.045, hh, cx, cz)]: i.box((sx, .16, sz), (px, D_ / 2 + .04, pz), WHITE, .012, 2)
    i.box((ww, .02, hh), (cx, D_ / 2 + .06, cz), '#bfe4fb', .002, 1); i.ball(.16, (cx - .55, D_ / 2 + .05, cz + .25), '#fff3b8', 20, (1, .12, 1))
    for (x, z, r) in [(cx + .35, cz + .22, .13), (cx + .52, cz + .20, .10), (cx + .20, cz + .18, .09)]: i.ball(r, (x, D_ / 2 + .05, z), WHITE, 16, (1, .2, .75))
    i.rod((wx0 - .25, D_ / 2 - .08, wz1 + .13), (wx1 + .25, D_ / 2 - .08, wz1 + .13), .016, WOOD2)
    for (x0, x1) in ((wx0 - .20, wx0 + .24), (wx1 - .24, wx1 + .20)):
        n = 40; v, f = [], []
        for q in range(n + 1):
            for z in np.linspace(wz1 + .13, .55, 10): v.append((x0 + (x1 - x0) * q / n, D_ / 2 - .08 + .035 * math.sin(q / n * 8 * math.pi), z))
        for q in range(n):
            for r in range(9): b = q * 10 + r; f.append((b, b + 1, b + 11, b + 10))
        ob = mesh_obj('cur', v, f); m = ob.modifiers.new('s', 'SOLIDIFY'); m.thickness = .012; apply_mods(ob); shade_smooth(ob, 60); i.put(ob, '#ffd66b')
    # 左の壁に、額とドア
    i.box((.03, .52, .40), (-W_ / 2 + .02, -.15, 1.55), WOOD, .01, 2); i.box((.012, .44, .32), (-W_ / 2 + .038, -.15, 1.55), '#8fd0ef', .004, 1); i.ball(.07, (-W_ / 2 + .046, -.05, 1.60), YEL, 16, (.1, 1, 1)); i.box((.006, .44, .10), (-W_ / 2 + .046, -.15, 1.44), '#66bd7c', .003, 1)
    i.box((.05, .92, 2.02), (-W_ / 2 + .01, -1.62, 1.01), WHITE, .01, 2); i.box((.04, .80, 1.94), (-W_ / 2 + .035, -1.62, .97), WOOD, .012, 2); i.cyl(.025, .07, (-W_ / 2 + .09, -1.30, .98), GREY, 14, 'X'); return i.done()

# ---- 倉庫（採用） ---------------------------------------------------------------------------
def bin_():
    """棚に置く青い箱（手前が低い）。原点は底の中心、正面 -Y。0.44 × 0.40 × 0.24"""
    i = Item('bin'); c = '#2f7fd6'; i.box((.44, .40, .02), (0, 0, .012), c, .006, 1); i.box((.02, .40, .22), (-.21, 0, .115), c, .008, 2); i.box((.02, .40, .22), (.21, 0, .115), c, .008, 2); i.box((.44, .02, .22), (0, .19, .115), c, .008, 2); i.box((.44, .02, .12), (0, -.19, .065), c, .008, 2); i.box((.45, .03, .025), (0, -.19, .125), '#5fa5ec', .008, 2); return i.done()
def pickshelf():
    """3段 × 4列の棚。1マス 0.52 × 0.44。原点は床の中心"""
    i = Item('pickshelf'); W_ = 2.16; ZS = (.42, .92, 1.42, 1.92)
    for x in (-W_ / 2, 0, W_ / 2):
        for y in (-.20, .20): i.box((.045, .045, 2.0), (x, y, 1.0), '#20262d', .008, 2)
    for z in ZS: i.box((W_ + .05, .46, .035), (0, 0, z), '#f0b400', .008, 2); i.box((W_ + .05, .02, .075), (0, -.232, z - .012), '#ffcf33', .008, 2)
    i.box((W_, .015, 1.55), (0, .215, 1.18), '#e9e4d4', .004, 1); i.box((W_ + .05, .46, .03), (0, 0, .10), '#c78f00', .008, 2); return i.done()
def carton():
    """ふたの開いた段ボール。0.62 × 0.46 × 0.36"""
    i = Item('carton'); c, c2 = '#d8a56a', '#e6bd88'; w, d, h, t = .62, .46, .36, .014
    i.box((w, d, t), (0, 0, t / 2), c, .003, 1); i.box((t, d, h), (-w / 2, 0, h / 2), c, .003, 1); i.box((t, d, h), (w / 2, 0, h / 2), c, .003, 1); i.box((w, t, h), (0, d / 2, h / 2), c, .003, 1); i.box((w, t, h), (0, -d / 2, h / 2), c, .003, 1)
    a = 28
    for sx in (-1, 1): r = math.radians(90 - a) ; i.box((.20, d * .98, t), (sx * (w / 2 + .10 * math.sin(r)), 0, h + .10 * math.cos(r) * .9 - .0), c2, .003, 1, (0, sx * (a - 0), 0))
    for sy in (-1, 1): r = math.radians(90 - a); i.box((w * .98, .18, t), (0, sy * (d / 2 + .09 * math.sin(r)), h + .09 * math.cos(r) * .9), c2, .003, 1, (-sy * a, 0, 0))
    i.box((.16, .004, .10), (.18, -d / 2 - .008, .22), WHITE, .001, 1); return i.done()
def conveyor():
    i = Item('conveyor'); L_ = 2.4
    for y in (-.36, .36): i.box((L_, .05, .13), (0, y, .74), '#f0b400', .012, 2)
    for k in range(20): i.cyl(.034, .68, (-L_ / 2 + .06 + k * .12, 0, .765), GREY, 14, 'Y', .006)
    for x in (-L_ / 2 + .18, L_ / 2 - .18):
        for y in (-.34, .34): i.box((.06, .06, .70), (x, y, .35), '#2f353d', .010, 2)
        i.box((.05, .66, .05), (x, 0, .22), '#2f353d', .010, 2)
    return i.done()
def pallet():
    i = Item('pallet')
    for y in (-.44, 0, .44): i.box((1.1, .10, .09), (0, y, .055), WOOD2, .006, 1)
    for k in range(7): i.box((.13, 1.0, .025), (-.48 + k * .16, 0, .115), WOOD, .005, 1)
    return i.done()
def rack():
    """奥に並ぶ背の高い棚（段ボール入り）"""
    import random; rd = random.Random(5); i = Item('rack'); W_ = 2.4
    for x in (-W_ / 2, W_ / 2):
        for y in (-.42, .42): i.box((.08, .08, 3.0), (x, y, 1.5), '#2f7fd6', .010, 2)
        for z in np.arange(.3, 2.9, .5): i.rod((x, -.42, z), (x, .42, z + .35), .014, '#2f7fd6', 6)
    for z in (.95, 1.95, 2.95):
        for y in (-.42, .42): i.box((W_, .05, .11), (0, y, z), '#f08a24', .010, 2)
        i.box((W_, .86, .02), (0, 0, z + .06), GREY, .004, 1)
    for z0 in (.04, 1.03, 2.03):
        x = -W_ / 2 + .12
        while x < W_ / 2 - .45:
            w, h = rd.uniform(.38, .56), rd.uniform(.34, .72); i.box((w, .74, h), (x + w / 2, 0, z0 + h / 2), rd.choice(['#d8a56a', '#cf9a5c', '#e0b27c']), .014, 2); i.box((w + .004, .07, h + .004), (x + w / 2, 0, z0 + h / 2), '#f0d9a8', .012, 1); x += w + .04
    return i.done()
def forklift():
    i = Item('forklift'); Y_, K = '#ffc21f', '#2a3038'; i.box((1.35, .86, .52), (0, 0, .52), Y_, .10, 5); i.box((.46, .90, .62), (.52, 0, .62), Y_, .14, 5); i.box((.50, .56, .10), (-.05, 0, .83), K, .04, 3); i.box((.12, .52, .48), (.22, 0, 1.06), K, .05, 4, (0, 12, 0))
    for x, y in ((-.50, -.38), (-.50, .38), (.48, -.38), (.48, .38)): i.rod((x, y, .7), (x * .86, y, 1.90), .026, K, 10)
    i.box((1.05, .88, .05), (0, 0, 1.92), K, .02, 2)
    for x, r in ((-.48, .24), (.48, .21)):
        for y in (-.42, .42): i.cyl(r, .17, (x, y, r), K, 32, 'Y', .03); i.cyl(r * .55, .19, (x, y, r), Y_, 24, 'Y', .02)
    for y in (-.26, .26): i.box((.07, .09, 2.0), (-.82, y, 1.05), K, .012, 2); i.box((1.0, .11, .045), (-1.36, y, .10), '#59626d', .012, 2); i.box((.05, .11, .42), (-.88, y, .28), '#59626d', .010, 2)
    i.box((.05, .72, .07), (-.86, 0, .42), '#59626d', .010, 2); i.rod((-.42, 0, .85), (-.34, 0, 1.10), .018, K); i.pipe([(-.33 + math.cos(a) * .02, math.cos(a) * .13, 1.12 + math.sin(a) * .10) for a in np.linspace(0, 2 * math.pi, 21)[:-1]], .014, K, 6, True); return i.done()
# 棚の商品（だいたい 0.16〜0.22m）
def goods():
    out = []
    g = Item('g0'); g.cyl(.070, .15, (0, 0, .075), RED, 28, 'Z', .012); g.pipe([(.066, 0, .115), (.108, 0, .110), (.115, 0, .075), (.105, 0, .045), (.066, 0, .038)], .012, RED, 8); g.cyl(.058, .01, (0, 0, .146), '#5a3420', 24, 'Z', .002); out.append(g.done())                                   # マグカップ
    g = Item('g1'); [g.box((.17, .125, .035), (0, 0, .02 + k * .037), c, .006, 2, (0, 0, a)) for k, (c, a) in enumerate([(BLUE, 0), (YEL, 9), (MINT, -6), (PINK, 5)])]; out.append(g.done())                                                                      # 本
    g = Item('g2'); B_ = '#c98d5a'; g.ball(.068, (0, 0, .068), B_, 20, (1, .9, 1)); g.ball(.058, (0, -.004, .165), B_, 20); [g.ball(.024, (x, 0, .213), B_, 14) for x in (-.044, .044)]; g.ball(.026, (0, -.050, .155), '#f2dcc0', 14); g.ball(.008, (0, -.075, .162), DARK, 10); [g.ball(.007, (x, -.053, .180), DARK, 10) for x in (-.021, .021)]; [g.ball(.026, (x, -.045, .02), B_, 14) for x in (-.045, .045)]; [g.ball(.022, (x, -.03, .10), B_, 14) for x in (-.066, .066)]; out.append(g.done())   # くま
    g = Item('g3'); g.cyl(.046, .16, (0, 0, .08), SKY, 24, 'Z', .015); g.cyl(.022, .04, (0, 0, .175), WHITE, 18, 'Z', .004); g.cyl(.0465, .06, (0, 0, .08), WHITE, 24, 'Z', .002); out.append(g.done())                                                               # ボトル
    g = Item('g4'); g.ball(.080, (0, 0, .080), WHITE, 30); [g.ball(.0815, (0, 0, .080), c, 30, s) for c, s in (('#ee6a50', (1, .22, 1)), ('#1a7fd4', (.22, 1, 1)))]; out.append(g.done())                                                                        # ボール
    g = Item('g5'); g.pipe([(math.cos(a) * .078, 0, .085 + math.sin(a) * .090) for a in np.linspace(0, math.pi, 17)], .010, DARK, 8); [(g.cyl(.044, .040, (x, 0, .070), DARK, 24, 'X', .010), g.cyl(.036, .048, (x * .93, 0, .070), PINK, 24, 'X', .010)) for x in (-.080, .080)]; out.append(g.done())   # ヘッドホン
    g = Item('g6'); g.box((.20, .13, .085), (0, 0, .045), '#ffffff', .008, 2); g.box((.206, .136, .030), (0, 0, .090), RED, .008, 2); g.box((.08, .003, .03), (0, -.0665, .040), RED, .001, 1); out.append(g.done())                                                       # 靴の箱
    g = Item('g7'); [g.box((.18, .13, .024), (0, 0, .014 + k * .026), c, .011, 3) for k, c in enumerate([MINT, WHITE, BLUE, YEL])]; g.box((.06, .035, .012), (0, -.03, .110), WHITE, .005, 2); out.append(g.done())                                                   # たたんだ服
    g = Item('g8'); g.cyl(.052, .125, (0, 0, .063), MINT, 26, 'Z', .018); g.cyl(.018, .035, (0, 0, .138), WHITE, 16, 'Z', .004); g.box((.065, .026, .018), (-.018, 0, .163), WHITE, .007, 3); g.box((.05, .003, .06), (0, -.052, .06), WHITE, .001, 1); out.append(g.done())   # ポンプ
    g = Item('g9'); g.box((.19, .095, .050), (0, 0, .050), YEL, .020, 4); g.box((.105, .085, .048), (.008, 0, .090), SKY, .018, 4); [g.cyl(.027, .105, (x, 0, .027), DARK, 20, 'Y', .006) for x in (-.058, .058)]; out.append(g.done())                                 # おもちゃの車
    g = Item('g10'); g.cyl(.075, .045, (0, 0, .090), RED, 32, 'Y', .012); g.cyl(.062, .05, (0, 0, .090), WHITE, 32, 'Y', .004); g.rod((0, -.027, .090), (0, -.027, .130), .004, DARK, 6); g.rod((0, -.027, .090), (.026, -.027, .078), .004, DARK, 6); [g.ball(.026, (x, 0, .170), YEL, 14, (1, .7, .8)) for x in (-.040, .040)]; [g.rod((x, 0, .040), (x * 1.3, 0, .0), .008, DARK, 6) for x in (-.045, .045)]; out.append(g.done())   # 時計
    g = Item('g11'); g.cyl(.052, .075, (0, 0, .038), '#e08a5a', 24, 'Z', .008, .062); [g.ball(1, (math.cos(a) * .030, math.sin(a) * .030, .115 + (k % 2) * .025), ('#4fa56b', '#66bd7c')[k % 2], 12, (.026, .026, .052)) for k, a in enumerate(np.linspace(0, 2 * math.pi, 7)[:-1])]; out.append(g.done())   # 鉢植え
    return out
WARE = [bin_, pickshelf, carton, conveyor, pallet, rack, forklift, goods]

FURN = [fridge, washer, bed, tv, sofa, cupboard, desk, shelf, bike, microwave, aircon, cases, table, plant, lamp, box_, rug]
MOVE_EXTRA = [truck_cab, wheel_t, person_parts, bird, tree, bush, streetlamp]
# ---- 焼き込み：色 × かげり を1つの頂点カラーにまとめる ---------------------------------
def finish(obs, samples=40, dist=.5, floor=True, strength=1.0):
    sc = bpy.context.scene
    if not sc.world: sc.world = bpy.data.worlds.new('w')
    fl = mesh_obj('_fl', [(-9, -9, -.001), (9, -9, -.001), (9, 9, -.001), (-9, 9, -.001)], [(0, 1, 2, 3)], [mat('_fl')]) if floor else None
    for o in obs: o.hide_render = True
    for o in obs:
        o.hide_render = False; bake_ao([o], samples, dist); o.hide_render = True
        me = o.data; n = len(me.vertices); ao = np.empty(n * 4, np.float32); me.color_attributes['AO'].data.foreach_get('color', ao); ba = np.empty(n * 4, np.float32); me.color_attributes['Base'].data.foreach_get('color', ba)
        ao = ao.reshape(-1, 4)[:, :1]; k = np.maximum(.42, 1 - (1 - np.clip(ao, 0, 1) ** .8) * strength); out = ba.reshape(-1, 4).copy(); out[:, :3] *= k
        me.color_attributes.remove(me.color_attributes['AO']); me.color_attributes.remove(me.color_attributes['Base']); c = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', out.ravel()); me.color_attributes.active_color_index = 0; me.color_attributes.render_color_index = 0
    for o in obs: o.hide_render = False
    if fl: bpy.data.objects.remove(fl)
    return obs
def show_material():
    m = bpy.data.materials.get('clay') or mat('clay', '#cccccc', .6); nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); v = nt.nodes.new('ShaderNodeVertexColor'); v.layer_name = 'Col'; nt.links.new(v.outputs['Color'], b.inputs['Base Color'])

def make_all(fns):
    obs = []
    for f in fns: r = f(); obs += r if isinstance(r, list) else [r]
    return obs
if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'room'
    reset()
    if mode == 'export':
        obs = make_all(FURN + MOVE_EXTRA + [room]); finish(obs, 48, .5, True, .85); export_glb('/home/claude/work/lp3d/models/moving_raw.glb', obs)
        reset(); obs = make_all(WARE + [person_parts, box_]); finish(obs, 48, .4, True, .85); export_glb('/home/claude/work/lp3d/models/recruit_raw.glb', obs); sys.exit()
    obs = make_all({'room': FURN + [room], 'ware': WARE + [box_]}[mode]); print(sum(tri_count([o]) for o in obs), [(o.name, tri_count([o])) for o in obs if tri_count([o]) > 3000])
    finish(obs, 24, .5, True, .85); show_material(); O = {o.name: o for o in obs}
    def inst(n, loc, rz=0, rx=0, sc=1):
        q = bpy.data.objects.new('i_' + n, O[n].data); link(q); q.location = loc; q.rotation_euler = (rx, 0, math.radians(rz)); q.scale = (sc,) * 3; return q
    for o in obs: o.hide_render = True
    studio(world='#e6eff8', strength=.95, floor='#cfe6f7', floor_z=-.2, key=900, size=6)
    if mode == 'room':
        for a in [('room', (0, 0, 0)), ('rug', (.3, -.35, 0)), ('sofa', (.45, 1.55, 0)), ('tv', (.45, -1.85, 0), 180), ('fridge', (2.75, 1.85, 0)), ('cupboard', (1.95, 1.98, 0)), ('washer', (2.80, .95, 0), -90), ('microwave', (2.86, .20, 0), -90), ('table', (2.05, -1.0, 0)), ('bed', (-2.5, 1.15, 0)), ('desk', (-2.35, -1.05, 0), 90), ('shelf', (-1.55, 2.10, 0)), ('plant', (-.95, 1.95, 0)), ('lamp', (-1.75, .35, 0)), ('cases', (-1.62, -2.0, 0)), ('aircon', (2.2, 2.18, 2.08))]: inst(*a)
        shoot('/tmp/toy.png', (8.2, -9.8, 7.6), (0, 0, .75), 58, (1500, 1000), 40)
    else:
        inst('pickshelf', (0, 0, 0))
        for k in range(12): c, r = k % 4, k // 4; x, z = -.81 + c * .54, .44 + r * .5; inst('bin', (x, 0, z)); inst(f'g{k}', (x - .09, .0, z + .03)); inst(f'g{k}', (x + .10, .05, z + .03), 20)
        inst('carton', (0, -1.0, .80)); inst('conveyor', (0, -1.0, .0)); inst('pallet', (2.4, -.6, 0)); inst('box', (2.2, -.6, .13)); inst('forklift', (3.3, -1.0, 0), 0); inst('rack', (-2.6, .8, 0)); inst('rack', (2.6, 1.4, 0))
        shoot('/tmp/toy.png', (2.2, -7.0, 2.9), (.3, 0, .95), 42, (1500, 1000), 40)
