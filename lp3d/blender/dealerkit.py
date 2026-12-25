"""/lp/car/（クルマ特化のセカンドオピニオン）用：ショールーム・看板・点検ピット・立体の文字
   python3 dealerkit.py export  → models/pit_raw.glb（ページで動かす分）と models/deal_raw.glb（絵と動画だけに使う分）"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from toykit import *

TEAL, TEAL_D, MINTL, INK, CREAM = '#138275', '#0d5b52', '#cfeae2', '#12211e', '#f6f2e8'
SKIN = '#f6cfae'

def shop():
    """ショールーム（手前があいた箱庭）。床の上面は z=.18、奥の壁は y=+4.6"""
    i, g = Item('shop'), Item('shop_win'); W, D, H = 15.0, 9.2, 4.5
    i.box((W + .8, D + .8, .16), (0, 0, .08), '#d4dedb', .06, 3)
    cols = ['#f4efe4', '#efe9dc', '#f7f3ea', '#ece6d9']; import random; rd = random.Random(4)
    nx, ny = 10, 6
    for a in range(nx):
        for b in range(ny): i.box((W / nx - .02, D / ny - .02, .03), (-W / 2 + (a + .5) * W / nx, -D / 2 + (b + .5) * D / ny, .165), rd.choice(cols), .006, 1)
    # 奥の壁・左右のそで壁
    i.box((W, .24, H), (0, D / 2, H / 2 + .16), '#ffffff', .03, 2); i.box((W, .27, .16), (0, D / 2 - .01, .26), TEAL, .02, 1)
    for s in (-1, 1):
        i.box((.24, 4.4, H), (s * W / 2, D / 2 - 2.2, H / 2 + .16), '#ffffff', .03, 2); i.box((.27, 4.42, .16), (s * W / 2, D / 2 - 2.2, .26), TEAL, .02, 1)
        g.box((.30, 2.6, 2.2), (s * W / 2, D / 2 - 2.4, 2.1), '#ffffff', .02, 1)
        for yy in (-1.34, 0, 1.34): i.box((.34, .07, 2.3), (s * W / 2, D / 2 - 2.4 + yy, 2.1), '#33413e', .01, 1)
        for zz in (.96, 3.24): i.box((.34, 2.75, .07), (s * W / 2, D / 2 - 2.4, zz), '#33413e', .01, 1)
    # 窓（右奥）
    g.box((3.3, .30, 2.2), (5.0, D / 2, 2.2), '#ffffff', .02, 1)
    for xx in (-1.68, 0, 1.68): i.box((.07, .34, 2.3), (5.0 + xx, D / 2, 2.2), '#33413e', .01, 1)
    for zz in (1.06, 3.34): i.box((3.43, .34, .07), (5.0, D / 2, zz), '#33413e', .01, 1)
    # 屋根（奥だけ）と、手前の門の形の枠
    i.box((W + .7, 3.6, .30), (0, D / 2 - 1.62, H + .30), '#ffffff', .06, 3); i.box((W + .74, .10, .16), (0, D / 2 - 3.42, H + .30), TEAL, .02, 1)
    for s in (-1, 1): i.box((.34, .34, H + .1), (s * (W / 2 + .06), -D / 2 + .1, H / 2 + .2), '#ffffff', .05, 3)
    i.box((W + .8, .46, .86), (0, -D / 2 + .1, H + .56), TEAL, .07, 3); i.box((W + .84, .50, .10), (0, -D / 2 + .1, H + .16), '#ffffff', .03, 2)
    # 天井の丸い明かり
    for x in (-4.6, 0, 4.6): i.cyl(.42, .10, (x, D / 2 - 1.7, H + .10), '#fff6dc', 32, 'Z', .03)
    return [i.done(), g.done()]
def counter():
    i = Item('counter'); i.box((2.5, .75, 1.0), (0, 0, .5), TEAL, .10, 4); i.box((2.7, .92, .09), (0, 0, 1.04), '#ffffff', .04, 3)
    for k in range(9): i.box((.16, .05, .78), (-1.0 + k * .25, -.38, .5), WOOD3, .015, 1)
    i.box((.50, .05, .34), (-.55, -.05, 1.30), INK, .03, 2, (12, 0, 0)); i.box((.12, .12, .08), (-.55, 0, 1.12), '#8d969f', .02, 1); i.cyl(.09, .10, (.75, -.05, 1.13), '#ffffff', 20, 'Z', .02); i.ball(.13, (.75, -.05, 1.27), '#ff9db0', 16); i.ball(.09, (.86, -.02, 1.24), '#ffd23f', 14); return i.done()
def chair():
    i = Item('chair'); i.box((.52, .50, .09), (0, 0, .46), '#ffffff', .045, 4); i.box((.52, .08, .46), (0, .23, .74), '#ffffff', .04, 4)
    for x in (-.20, .20):
        for y in (-.18, .19): i.rod((x * 1.1, y * 1.12, 0), (x * .9, y * .9, .44), .022, WOOD2, 10)
    return i.done()
def monitor():
    i = Item('monitor'); i.box((4.6, .12, 2.75), (0, 0, 0), INK, .07, 4); i.box((4.66, .06, 2.81), (0, .05, 0), '#5b6d69', .07, 3); return i.done()
def clock():
    i = Item('clock'); i.cyl(.50, .10, (0, 0, 0), INK, 48, 'Y', .03); i.cyl(.44, .06, (0, -.04, 0), '#ffffff', 48, 'Y', .015)
    for k in range(12): a = k / 12 * 2 * math.pi; r = .36; i.box((.028, .02, .085 if k % 3 == 0 else .045), (math.sin(a) * r, -.073, math.cos(a) * r), INK, .004, 1, (0, math.degrees(a), 0))
    return i.done()
def turntable():
    i = Item('turntable'); i.cyl(2.85, .13, (0, 0, .065), '#ffffff', 96, 'Z', .03); i.cyl(2.62, .02, (0, 0, .138), '#e3ece9', 96, 'Z', .005); i.cyl(2.90, .05, (0, 0, .03), TEAL, 96, 'Z', .015); return i.done()
def nobori():
    i = Item('nobori'); i.cyl(.24, .16, (0, 0, .08), '#ffffff', 28, 'Z', .04); i.rod((0, 0, .1), (0, 0, 3.5), .022, '#ffffff', 10); i.rod((0, 0, 3.42), (.72, 0, 3.42), .016, '#ffffff', 8); return i.done()
def pstand():
    """価格の札（車の前に置く）"""
    i = Item('pstand'); i.box((.90, .30, .05), (0, 0, .03), INK, .015, 2); i.rod((0, .05, .03), (0, .05, .62), .025, '#8d969f', 10); i.box((1.05, .05, .62), (0, 0, .88), '#ffffff', .03, 3, (14, 0, 0)); return i.done()
def board():
    """横長の大きな看板。表の面は 7.0×3.3、中心 z=4.35"""
    i = Item('board'); W, H, Z = 7.0, 3.3, 4.35
    i.box((W + .34, .26, H + .34), (0, .10, Z), INK, .06, 3); i.box((W, .10, H), (0, -.04, Z), '#0b1412', .01, 1)
    for x in (-2.2, 2.2): i.cyl(.16, Z - H / 2 + .1, (x, .22, (Z - H / 2) / 2), '#7f8d89', 20, 'Z', .02); i.cyl(.34, .10, (x, .22, .05), '#5b6d69', 24, 'Z', .03)
    i.box((4.8, .12, .12), (0, .24, 1.6), '#7f8d89', .02, 1); i.box((W + .3, .60, .06), (0, -.22, Z - H / 2 - .20), '#7f8d89', .02, 1)
    for x in (-2.4, 0, 2.4): i.rod((x, 0, Z + H / 2 + .16), (x, -.72, Z + H / 2 + .46), .03, '#7f8d89', 8); i.box((.55, .20, .12), (x, -.78, Z + H / 2 + .42), INK, .03, 2)
    return i.done()
def mboard():
    """勝手に増える小さな看板。面は 1.5×.95、中心 z=1.55"""
    i = Item('mboard'); i.box((1.62, .10, 1.07), (0, .03, 1.55), INK, .04, 3); i.box((1.5, .05, .95), (0, -.015, 1.55), '#ffffff', .01, 1); i.cyl(.055, 1.05, (0, .05, .52), '#7f8d89', 14, 'Z', .01); i.cyl(.20, .06, (0, .05, .03), '#5b6d69', 20, 'Z', .02); return i.done()
def phone():
    """大きなスマホ。画面は 2.16×4.40、中心 z=2.62"""
    i = Item('phone'); i.box((2.42, .26, 4.70), (0, .06, 2.62), INK, .125, 6); i.box((2.46, .16, 4.74), (0, .08, 2.62), '#8d9b97', .08, 5); i.box((2.16, .04, 4.40), (0, -.085, 2.62), '#ffffff', .015, 3)
    i.box((.05, .10, .5), (1.24, .08, 3.4), '#8d9b97', .02, 2); i.cyl(1.35, .14, (0, .1, .07), '#ffffff', 56, 'Z', .04); i.cyl(1.40, .06, (0, .1, .03), TEAL, 56, 'Z', .02); return i.done()
def island():
    i = Item('island'); i.ball(1, (0, 0, -.55), '#f4dfa6', 40, (2.3, 1.7, .95)); i.pipe([(-.55, .1, .2), (-.42, .1, .9), (-.22, .1, 1.6), (.10, .1, 2.2)], [.12, .10, .085, .07], WOOD2, 12)
    for a in range(7): t = a / 7 * 2 * math.pi; i.pipe([(.10, .1, 2.2), (.10 + math.cos(t) * .5, .1 + math.sin(t) * .5, 2.42), (.10 + math.cos(t) * 1.0, .1 + math.sin(t) * 1.0, 2.10)], [.05, .13, .03], '#43a463', 8)
    for x, y in ((.02, -.02), (.22, .0), (.10, .22)): i.ball(.10, (x, y, 2.08), '#7a5232', 14)
    return i.done()
def heart():
    i = Item('heart'); pts = []
    for k in range(48): t = k / 48 * 2 * math.pi; pts.append((16 * math.sin(t) ** 3 / 17, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 17))
    cu = bpy.data.curves.new('h', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for k, (x, y) in enumerate(pts): sp.points[k].co = (x, y, 0, 1)
    sp.use_cyclic_u = True; cu.extrude = .20; cu.bevel_depth = .05; cu.bevel_resolution = 2; cu.offset = -.05; o = bpy.data.objects.new('h', cu); link(o); o = to_mesh(o); o.rotation_euler = (math.radians(90), 0, 0); bake_xf(o); paint(o, '#ffffff'); shade_smooth(o, 50); i.obs.append(o); return i.done()
def balloon():
    i = Item('balloon'); i.ball(1, (0, 0, 0), '#ffffff', 28, (.30, .30, .36)); i.cyl(.045, .06, (0, 0, -.38), '#ffffff', 12, 'Z', .01, .015); return i.done()
def cone():
    i = Item('cone'); i.box((.42, .42, .05), (0, 0, .03), INK, .02, 2); i.cyl(.155, .60, (0, 0, .34), '#ff7a3c', 28, 'Z', .01, .035); i.cyl(.124, .11, (0, 0, .32), '#ffffff', 28, 'Z', .004, .102); i.cyl(.080, .08, (0, 0, .50), '#ffffff', 28, 'Z', .004, .064); return i.done()
def toolbox():
    i = Item('toolbox'); i.box((1.1, .62, 1.25), (0, 0, .78), '#d9483b', .045, 3)
    for k, z in enumerate((.34, .58, .80, 1.00, 1.20)): i.box((.98, .03, .17), (0, -.315, z), '#e9665a', .012, 1); i.box((.60, .04, .03), (0, -.345, z + .04), '#f1f3f3', .01, 1)
    i.box((1.16, .68, .06), (0, 0, 1.43), INK, .02, 2)
    for x in (-.42, .42):
        for y in (-.22, .22): i.cyl(.075, .05, (x, y, .075), INK, 16, 'Y', .01)
    i.rod((-.3, -.1, 1.49), (.1, .05, 1.49), .025, '#c9cfd4', 8); i.box((.10, .10, .04), (.13, .06, 1.49), '#c9cfd4', .01, 1); i.box((.30, .18, .13), (.36, .05, 1.53), YEL, .03, 2); return i.done()
def tires():
    i = Item('tires')
    for k, (x, y) in enumerate(((0, 0), (.02, -.01), (-.02, .02), (.01, 0))):
        t = lathe('t', [(.19, -.10), (.29, -.115), (.335, -.085), (.345, -.05), (.345, .05), (.335, .085), (.29, .115), (.19, .10), (.18, 0)], 40, 'Z', None, True); shade_smooth(t, 45); i.put(t, '#23292c', (x, y, .125 + k * .245))
    return i.done()
def pit():
    """点検ピット（通りぬけ）。幅 6.4、奥行 8.4。車は X の向きに入る"""
    i, g = Item('pit'), Item('pit_win'); L, W, H = 8.6, 7.0, 4.3
    i.box((L + .6, W + .6, .10), (0, 0, .05), '#c5d0cd', .04, 2); i.box((L, W, .04), (0, 0, .10), '#e6eeeb', .01, 1)
    # 通り道の黄色と黒の縁
    n = 18
    for s in (-1, 1):
        for k in range(n): i.box((L / n, .26, .02), (-L / 2 + (k + .5) * L / n, s * 1.62, .125), '#fbbc04' if k % 2 else INK, .003, 1)
        i.box((6.2, .44, .10), (0, s * .78, .15), '#8d9b97', .03, 2); i.box((6.0, .34, .03), (0, s * .78, .205), '#5b6d69', .01, 1)
    # 奥の壁（道具の板）と屋根
    i.box((L, .22, H), (0, W / 2, H / 2 + .1), '#ffffff', .03, 2); i.box((L, .26, .9), (0, W / 2 - .01, .56), TEAL, .02, 1); i.box((3.6, .08, 1.5), (-2.0, W / 2 - .14, 2.45), '#33413e', .03, 2)
    for k, x in enumerate((-3.4, -3.0, -2.6, -2.2)): i.rod((x, W / 2 - .22, 2.0), (x, W / 2 - .22, 2.75 - k * .08), .035, '#e4e9ea', 8); i.cyl(.085, .05, (x, W / 2 - .22, 2.80 - k * .08), '#e4e9ea', 18, 'Y', .01)
    for k, x in enumerate((-1.65, -1.25, -.85, -.5)): i.rod((x, W / 2 - .22, 2.0), (x, W / 2 - .22, 2.35), .045, ('#d9483b', '#fbbc04', '#2f7fd6', '#43a463')[k], 10); i.rod((x, W / 2 - .22, 2.35), (x, W / 2 - .22, 2.80), .018, '#e4e9ea', 8)
    g.box((2.7, .30, 1.4), (2.4, W / 2, 2.5), '#ffffff', .02, 1)
    for xx in (-1.38, 0, 1.38): i.box((.07, .34, 1.5), (2.4 + xx, W / 2, 2.5), '#33413e', .01, 1)
    for zz in (1.76, 3.24): i.box((2.83, .34, .07), (2.4, W / 2, zz), '#33413e', .01, 1)
    i.box((L + .5, 2.4, .26), (0, W / 2 - 1.05, H + .22), '#ffffff', .05, 3); i.box((L + .54, .10, .14), (0, W / 2 - 2.25, H + .22), TEAL, .02, 1)
    for x in (-2.6, 0, 2.6): i.box((1.7, .20, .07), (x, W / 2 - 1.2, H + .06), '#ffffff', .02, 1)
    return [i.done(), g.done()]
def numstand():
    """立体の数字をのせる台。上の面は z=2.0"""
    i = Item('numstand'); i.box((9.6, .95, .20), (0, 0, 1.90), '#ffffff', .05, 3); i.box((9.64, .99, .07), (0, 0, 1.86), TEAL, .02, 2)
    for x in (-3.4, 3.4): i.box((.30, .30, 1.85), (x, 0, .92), '#ffffff', .04, 3); i.box((.70, .70, .10), (x, 0, .05), '#c9d6d2', .03, 2)
    return i.done()
def gantry():
    """道をまたぐ案内板。道は X の向き。板の面は -X 側に、幅 8.6・高さ 2.05 を3段（中心 z=9.35, 7.10, 4.85）"""
    i = Item('gantry')
    for y in (-6.2, 6.2): i.box((.42, .42, 10.9), (.2, y, 5.45), '#e9f0ee', .05, 3); i.box((1.1, 1.1, .16), (.2, y, .08), '#c9d6d2', .04, 2)
    for z in (10.6, 3.6): i.box((.34, 12.6, .30), (.2, 0, z), '#e9f0ee', .05, 3)
    for z in (9.35, 7.10, 4.85): i.box((.22, 8.9, 2.17), (-.10, 0, z), '#ffffff', .05, 3); i.box((.30, .30, .16), (.12, -3.2, z), '#a7b3b0', .02, 1); i.box((.30, .30, .16), (.12, 3.2, z), '#a7b3b0', .02, 1)
    return i.done()
def heads():
    """ひまそうな顔・よろこぶ顔"""
    out = []
    for nm in ('p_headB', 'p_headJ'):
        h = Item(nm); h.surf(loft(*zip(*[(z, r * 1.02, r * .98, 0) for z, r in [(1.02 + .40 * (1 - math.cos(math.pi * k / 16)) / 2, .215 * math.sin(math.pi * k / 16) ** .82) for k in range(1, 16)]]), None, 2.3, 40, True, True, 3), SKIN)
        for s in (-1, 1):
            if nm == 'p_headB': h.pipe([(s * .075 - .034, -.206, 1.214), (s * .075, -.212, 1.209), (s * .075 + .034, -.206, 1.214)], .0085, '#2a211c', 8)
            else: h.pipe([(s * .075 - .032, -.208, 1.205), (s * .075 - .017, -.213, 1.226), (s * .075, -.214, 1.232), (s * .075 + .017, -.213, 1.226), (s * .075 + .032, -.208, 1.205)], .0085, '#2a211c', 8)
            h.ball(1, (s * .125, -.185, 1.150), '#f4a58e', 14, (.030, .010, .018)); h.ball(1, (s * .212, .0, 1.185), SKIN, 14, (.026, .035, .045))
        if nm == 'p_headB': h.pipe([(-.026, -.219, 1.128), (0, -.221, 1.131), (.026, -.219, 1.128)], .0068, '#a4503c', 6)
        else: h.ball(1, (0, -.207, 1.128), '#8f3d33', 18, (.042, .020, .028))
        h.ball(.020, (0, -.218, 1.175), '#eebb98', 12); h.cyl(.062, .16, (0, .004, .985), '#efc29d', 20, 'Z', .02); out.append(h.done())
    return out
def wear():
    """スーツの衿とネクタイ・名札、めがね、手に持つ表"""
    t = Item('p_tie'); t.box((.115, .03, .22), (0, -.120, .845), '#ffffff', .012, 2, (-9, 0, 0)); t.box((.040, .02, .20), (0, -.139, .830), '#ff8a3d', .008, 2, (-9, 0, 0)); t.box((.050, .025, .040), (0, -.112, .938), '#ff8a3d', .010, 2)
    for s in (-1, 1): t.box((.060, .02, .20), (s * .070, -.128, .845), '#22364f', .008, 1, (-9, 0, s * -16))
    t.box((.075, .012, .045), (.105, -.137, .775), '#ffffff', .006, 1); t = t.done()
    b = Item('p_badge'); b.box((.080, .012, .050), (.095, -.137, .78), '#ffffff', .006, 1); b.box((.060, .014, .010), (.095, -.139, .787), TEAL, .002, 1); b = b.done()
    g = Item('p_glasses')
    for s in (-1, 1): a = [(s * .082 + .056 * math.cos(k / 20 * 2 * math.pi), -.222 - .004 * abs(math.cos(k / 20 * 2 * math.pi)), 1.213 + .054 * math.sin(k / 20 * 2 * math.pi)) for k in range(20)]; g.pipe(a, .0085, INK, 8, True); g.rod((s * .138, -.218, 1.222), (s * .214, -.02, 1.225), .007, INK, 6)
    g.rod((-.028, -.226, 1.218), (.028, -.226, 1.218), .007, INK, 6); g = g.done()
    s = Item('p_sheet'); s.box((.40, .022, .29), (0, 0, 0), '#ffffff', .012, 2); s.box((.40, .024, .055), (0, 0, .1175), TEAL, .010, 1)
    for k in range(4): s.box((.34, .026, .008), (0, 0, .055 - k * .048), '#c3d3cf', .002, 1)
    s.box((.07, .028, .165), (.115, 0, -.02), '#ffe08a', .004, 1); s = s.done()
    hp = Item('p_hpin'); hp.box((.085, .030, .028), (0, 0, 0), YEL, .010, 2); hp = hp.done()
    c = Item('p_cup'); c.cyl(.035, .085, (0, 0, .043), '#ffffff', 18, 'Z', .008); c = c.done()
    return [t, b, g, s, hp, c]

FONT = None
def to_mesh(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); n = bpy.data.objects.new(o.name + 'm', me); link(n); n.matrix_world = o.matrix_world.copy(); bpy.data.objects.remove(o); return n
def text3d(name, runs, depth=.20, bev=.030, res=3, sp=1.0, two=False):
    """立体の文字（Noto Sans CJK JP Black）。runs=[(文字, 高さ, 色)…] を下ぞろえで横に並べる。正面は -Y、まん中が原点"""
    global FONT
    if FONT is None: FONT = bpy.data.fonts.load('/usr/share/fonts/opentype/noto/NotoSansCJK-Black.ttc')
    i = Item(name); x = 0; obs = []
    for tx, h, col in runs:
        cu = bpy.data.curves.new('t', 'FONT'); cu.body = tx; cu.font = FONT; cu.size = h; cu.extrude = depth; cu.bevel_depth = bev; cu.bevel_resolution = 2; cu.resolution_u = res; cu.align_x = 'LEFT'; cu.space_character = sp; o = bpy.data.objects.new('t', cu); link(o); bpy.context.view_layer.update(); o = to_mesh(o); o.data.materials.clear()
        P = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get('co', P); P = P.reshape(-1, 3); x0, x1 = P[:, 0].min(), P[:, 0].max(); P[:, 0] += x - x0; P[:, 1] -= P[:, 1].min(); o.data.vertices.foreach_set('co', P.ravel()); x += (x1 - x0) + h * .10
        o.rotation_euler = (math.radians(90), 0, 0); bake_xf(o); paint(o, col); shade_smooth(o, 40); obs.append(o)
        if two: # 正面は明るく、横は暗く（文字がくっついて見えないように）。角で頂点を分けてから塗る
            import bmesh; bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); bmesh.ops.split_edges(bm, edges=[e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(50)]); bm.to_mesh(o.data); bm.free(); me = o.data; me.update()
            front = np.zeros(len(me.vertices), bool)
            for f in me.polygons:
                if f.normal[1] < -.7: front[list(f.vertices)] = True
            a = me.color_attributes['Base']; ca = np.empty(len(me.vertices) * 4, np.float32); a.data.foreach_get('color', ca); ca = ca.reshape(-1, 4); ca[:, :3] *= np.where(front, 1.0, .34)[:, None]; a.data.foreach_set('color', ca.ravel())
    for o in obs: o.location.x -= (x - runs[-1][1] * .10) / 2; bake_xf(o); i.obs.append(o)
    return i.done()
def texts():
    Y = '#ffffff'
    q = dict(depth=.19, bev=0, res=4, sp=1.10, two=True); return [text3d('t_2', [('2', 3.0, Y), ('倍以上', 1.6, Y)], **q), text3d('t_3', [('3', 3.0, Y), ('割以上', 1.6, Y)], **q), text3d('t_y2', [('約', 1.6, Y), ('2', 3.0, Y), ('倍', 1.6, Y)], **q), text3d('t_show', [('SHOWROOM', .74, Y)], .05, .006, 3, 1.16)]

# ---- 駐車場・社員証・ナビ（人の代わりに、物で伝える） ----
def plate(w, h, r, t, color, bev=.012, holes=(), seg=10, outline=None):
    """角の丸い板（正面は -Y、まん中が原点）。holes=[(幅, 高さ, 角, x, z)…]、outline は [(x, z)…] の好きな形"""
    def rrect(w, h, r, x=0, z=0): return [(x + sx * (w / 2 - r) + r * math.cos(a0 + k / seg * math.pi / 2), z + sz * (h / 2 - r) + r * math.sin(a0 + k / seg * math.pi / 2)) for sx, sz, a0 in ((1, 1, 0), (-1, 1, math.pi / 2), (-1, -1, math.pi), (1, -1, math.pi * 1.5)) for k in range(seg + 1)]
    cu = bpy.data.curves.new('pl', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    for pts in ([outline] if outline and not isinstance(outline[0], list) else (outline or [rrect(w, h, r)])) + [rrect(*q) for q in holes]:
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
        for k, (x, y) in enumerate(pts): sp.points[k].co = (x, y, 0, 1)
    cu.extrude = t / 2 - bev; cu.bevel_depth = bev; cu.bevel_resolution = 2; cu.offset = -bev; o = bpy.data.objects.new('pl', cu); link(o); bpy.context.view_layer.update(); o = to_mesh(o); o.data.materials.clear(); o.rotation_euler = (math.radians(90), 0, 0); bake_xf(o); paint(o, color); shade_smooth(o, 40); return o
def psign():
    """駐車場の案内板。文字の面は 1.30×.62（中心 z=2.52）、表示の面は 1.20×1.20（中心 z=1.42）。丸いPは立体"""
    i = Item('psign'); i.box((2.0, .86, .16), (0, 0, .08), '#d4dedb', .05, 3); i.box((1.62, .46, .10), (0, 0, .20), INK, .02, 2)
    i.box((1.60, .36, 3.62), (0, 0, 2.04), TEAL, .13, 6); i.box((1.44, .06, 3.40), (0, -.165, 2.04), '#ffffff', .028, 4)
    i.cyl(.44, .10, (0, -.215, 3.23), TEAL, 56, 'Y', .03); i.cyl(.375, .05, (0, -.262, 3.23), '#ffffff', 56, 'Y', .015)
    i.box((1.34, .08, 1.34), (0, -.20, 1.42), INK, .035, 4); i.box((1.42, .20, .055), (0, -.27, 2.115), INK, .02, 2)
    for s in (-1, 1): i.box((.05, .13, 1.34), (s * .685, -.24, 1.42), INK, .018, 2)
    return i.done()
def wstop():
    """車止め"""
    i = Item('wstop'); i.box((.66, .17, .12), (0, 0, .06), '#eef1ef', .035, 4)
    for s in (-1, 1): i.box((.10, .175, .124), (s * .19, 0, .061), '#fbbc04', .036, 4)
    return i.done()
def idcard():
    """社員証の札。1.50×2.10、中心が原点。上に留め金と、首かけのひも"""
    i = Item('idcard'); i.obs.append(plate(1.50, 2.10, .15, .085, '#ffffff', .022, [(.42, .085, .04, 0, .93)]))
    i.box((.16, .13, .30), (0, 0, 1.03), '#b9c4c1', .03, 3); i.box((.11, .17, .07), (0, 0, .93), '#8d9b97', .02, 2); i.cyl(.10, .11, (0, 0, 1.24), '#b9c4c1', 28, 'Y', .03)
    # ひも：しずくの形の輪（外と内の2本の線のあいだ）
    def drop(k): return [(k * math.sin(a) * (1 - .55 * ((1 - math.cos(a)) / 2) ** 3) * .98, 1.24 + (1 + (math.cos(a) if a < math.pi else math.cos(a))) / 2 * (1.10 * (.6 + .4 * k)) + (0 if k == 1 else .0)) for a in [q / 56 * 2 * math.pi for q in range(56)]]
    O = [(.56 * x, z) for x, z in drop(1)]; c = (0, 1.24 + .60); I = []
    n = len(O)
    for k in range(n):
        a, b = O[k - 1], O[(k + 1) % n]; tx, tz = b[0] - a[0], b[1] - a[1]; L = math.hypot(tx, tz) or 1; nx, nz = tz / L, -tx / L; p = O[k]
        if (c[0] - p[0]) * nx + (c[1] - p[1]) * nz < 0: nx, nz = -nx, -nz
        I.append((p[0] + nx * .115, p[1] + nz * .115))
    I = [(x if abs(x) > .02 else 0, z) for x, z in I if z > 1.24 + .16]
    i.obs.append(plate(0, 0, 0, .035, TEAL, .008, outline=[O, I])); return i.done()
def navi():
    """道案内の画面（助手席にのる・たて長）。画面は .44×.62、中心が原点"""
    i = Item('navi'); i.obs.append(plate(.60, .78, .090, .070, '#7fe3c8', .018)); i.obs.append(plate(.500, .680, .045, .084, INK, .008))
    for s in (-1, 1): i.box((.11, .088, .11), (s * .250, 0, .340), TEAL, .034, 3); i.box((.11, .088, .11), (s * .250, 0, -.340), TEAL, .034, 3)
    i.box((.30, .06, .34), (0, .045, -.02), '#33413e', .025, 3); return i.done()
def seatF():
    """前の席（車の中の席に、すっぽりかぶせる）。白で作って、色はあとで掛ける。前は +X"""
    i = Item('seatF'); A, B = '#ffffff', '#cfcfcf'
    i.box((.44, .40, .24), (0, 0, .42), INK, .03, 2); i.box((.56, .40, .17), (.005, 0, .610), A, .065, 5)
    for s in (-1, 1): i.box((.55, .135, .215), (-.005, s * .212, .622), B, .060, 5); i.box((.205, .135, .62), (-.250, s * .212, .945), B, .060, 5, (0, -10, 0))
    i.box((.165, .40, .68), (-.262, 0, .962), A, .070, 5, (0, -10, 0)); i.box((.165, .31, .21), (-.335, 0, 1.372), B, .065, 5, (0, -8, 0)); i.box((.03, .22, .120), (-.256, 0, 1.362), A, .014, 3, (0, -8, 0))
    for x in (-.13, .02, .17): i.box((.012, .34, .012), (x, 0, .696), B, .004, 1)
    return i.done()
def brief():
    """仕事かばん（運転席にのる）。正面は +X、底が原点"""
    i = Item('brief'); N, L = '#c0763a', '#a35f2b'
    i.box((.145, .46, .31), (0, 0, .165), N, .035, 4); i.box((.160, .475, .165), (.004, 0, .245), L, .035, 4)
    for s in (-1, 1): i.box((.172, .050, .20), (.004, s * .135, .235), '#6d3d1c', .012, 2); i.box((.03, .070, .055), (.085, s * .135, .150), '#ffd257', .010, 2)
    i.pipe([(0, -.095, .32), (0, -.090, .375), (0, -.055, .405), (0, .055, .405), (0, .090, .375), (0, .095, .32)], .018, '#6d3d1c', 10); return i.done()
def tP():
    return text3d('t_P', [('P', .80, TEAL)], .05, .008, 4)

PIT = [pit, toolbox, tires, cone, turntable]
LOT = [psign, wstop, idcard, navi, seatF, brief, tP]
DEAL = [shop, counter, chair, monitor, clock, nobori, pstand, board, mboard, phone, island, heart, balloon, numstand, gantry, heads, wear, texts]
if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'show'; M = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models')
    for nm, fns in (('pit', PIT), ('deal', DEAL), ('lot', LOT)):
        if len(sys.argv) > 2 and nm not in sys.argv[2:]: continue
        reset(); obs = make_all(fns); print(nm, sum(tri_count([o]) for o in obs), [o.name for o in obs]); wins = [o for o in obs if o.name.endswith('_win')]; txt = [o for o in obs if o.name.startswith('t_') or o.name in ('heart', 'balloon')]; rest = [o for o in obs if o not in wins and o not in txt]
        big = [o for o in rest if o.name in ('shop', 'pit')]; rest = [o for o in rest if o not in big]; finish(rest, 28, .6, True, .75); finish(big, 16, .5, False, .16); finish(txt + wins, 4, .1, False, 0.0); export_glb(f'{M}/{nm}_raw.glb', obs)
