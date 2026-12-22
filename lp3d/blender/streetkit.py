"""ディーラーのページ用：1日の道に並ぶ街なみと小物"""
import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
from toykit import *

GLOW = []
def win(i, g, size, at):
    """窓：枠は本体、ガラスは別の部品（夜に光らせる）"""
    i.box((size[0] + .10, size[1], size[2] + .10), at, WHITE, .012, 1); g.box((size[0], size[1] + .02, size[2]), at, '#ffffff', .006, 1)
def house_a():
    i, g = Item('houseA'), Item('houseA_win'); W_ = '#f7f2e8'
    i.box((6.0, 5.0, 2.9), (0, 0, 1.45), W_, .05, 2); i.box((4.2, 4.6, 2.7), (-.9, .1, 4.2), '#e9dfcf', .05, 2); i.box((2.2, 5.1, 2.0), (1.95, 0, 1.0), WOOD, .04, 2); i.box((6.3, 5.3, .16), (0, 0, 2.95), '#4b5560', .03, 2); i.box((4.6, 5.0, .16), (-.9, .1, 5.6), '#4b5560', .03, 2)
    win(i, g, (1.5, .06, 1.3), (-1.9, -2.52, 1.4)); win(i, g, (.9, .06, .9), (-.2, -2.52, 1.6)); win(i, g, (1.4, .06, 1.1), (-1.8, -2.22, 4.3)); win(i, g, (.8, .06, 1.1), (.4, -2.22, 4.3)); i.box((.95, .08, 2.0), (1.35, -2.54, 1.0), '#5a4636', .02, 2); i.cyl(.03, .10, (1.70, -2.62, 1.0), GREY, 10, 'Y'); g.box((.10, .05, .22), (.72, -2.55, 1.9), '#ffffff', .01, 1); i.box((1.3, .9, .10), (1.35, -2.95, 2.25), '#4b5560', .02, 1); i.box((1.3, .7, .12), (1.35, -2.85, .06), GREY, .02, 1)
    return [i.done(), g.done()]
def house_b():
    i, g = Item('houseB'), Item('houseB_win'); i.box((5.2, 4.6, 4.9), (0, 0, 2.45), '#fbe9cc', .05, 2)
    v = [(-2.9, -2.6, 4.85), (2.9, -2.6, 4.85), (2.9, 2.6, 4.85), (-2.9, 2.6, 4.85), (-2.9, 0, 6.7), (2.9, 0, 6.7), (-2.9, -2.6, 4.70), (2.9, -2.6, 4.70), (2.9, 2.6, 4.70), (-2.9, 2.6, 4.70)]
    rf = mesh_obj('rf', v, [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (6, 9, 8, 7), (0, 6, 7, 1), (1, 7, 8, 2), (2, 8, 9, 3), (3, 9, 6, 0)], None, None, False); i.put(rf, '#d9694f')
    win(i, g, (1.3, .06, 1.1), (-1.3, -2.32, 3.5)); win(i, g, (1.3, .06, 1.1), (1.3, -2.32, 3.5)); win(i, g, (1.8, .06, 1.4), (-1.1, -2.32, 1.3)); i.box((1.0, .08, 2.05), (1.3, -2.34, 1.02), '#2f6f78', .02, 2); i.box((5.3, .12, .10), (0, -2.35, 2.45), WHITE, .02, 1); i.box((1.5, .9, .09), (1.3, -2.75, 2.25), '#d9694f', .02, 1); i.box((.5, .5, 1.1), (1.7, .9, 6.5), '#e9dfcf', .03, 1)
    return [i.done(), g.done()]
def nursery():
    i, g = Item('nursery'), Item('nursery_win'); i.box((11, 5, 3.0), (0, 0, 1.5), '#fff3d6', .08, 3); i.box((11.5, 5.5, .28), (0, 0, 3.1), '#ff9d5c', .10, 3); cols = [RED, YEL, MINT, BLUE, PINK]
    for k, x in enumerate((-4.2, -2.2, 2.2, 4.2)):
        i.cyl(.72, .10, (x, -2.53, 1.65), cols[k], 40, 'Y', .03); g.cyl(.55, .14, (x, -2.53, 1.65), '#ffffff', 36, 'Y', .02)
    i.box((2.2, .10, 2.2), (0, -2.53, 1.1), WHITE, .03, 2); g.box((.95, .14, 2.0), (-.50, -2.53, 1.05), '#ffffff', .02, 1); g.box((.95, .14, 2.0), (.50, -2.53, 1.05), '#ffffff', .02, 1)
    for k, c in enumerate((RED, YEL, MINT)): i.pipe([(math.cos(a) * (1.75 - k * .16), -4.6, .02 + math.sin(a) * (2.75 - k * .16)) for a in np.linspace(0, math.pi, 25)], .085, c, 10)
    for x in list(np.arange(-5.4, -1.9, .42)) + list(np.arange(2.1, 5.6, .42)): i.box((.30, .07, .85), (x, -4.6, .44), cols[int(abs(x) * 2.4) % 5], .06, 2)
    for x0, x1 in ((-5.6, -1.9), (1.9, 5.6)): i.box((x1 - x0, .05, .09), ((x0 + x1) / 2, -4.55, .60), WHITE, .02, 1)
    i.ball(.34, (4.6, -3.6, .34), BLUE, 20); i.box((.9, .9, .10), (-4.2, -3.6, .05), '#e9d2a2', .02, 1)
    return [i.done(), g.done()]
def market():
    i, g = Item('market'), Item('market_win'); i.box((12, 6, 4.2), (0, 0, 2.1), '#ffffff', .08, 3); i.box((12.2, .5, 1.1), (0, -3.05, 3.55), '#2f9e6b', .06, 3)
    for k in range(5): g.box((1.95, .10, 2.35), (-4.2 + k * 2.1, -3.02, 1.35), '#ffffff', .02, 1); i.box((.10, .16, 2.6), (-5.25 + k * 2.1, -3.02, 1.35), GREY, .02, 1)
    i.box((.10, .16, 2.6), (5.25, -3.02, 1.35), GREY, .02, 1); n = 12
    for k in range(n): i.box((11.6 / n, 1.3, .07), (-5.8 + (k + .5) * 11.6 / n, -3.75, 2.80), '#ffffff' if k % 2 else '#ff7a5c', .015, 1, (14, 0, 0))
    i.ball(.36, (0, -3.36, 3.55), '#ff7a5c', 24, (1, .35, .95)); i.ball(.12, (.10, -3.40, 3.95), '#8ee0a8', 14, (1.4, .4, .7)); i.ball(.26, (-1.0, -3.36, 3.55), YEL, 20, (1, .35, 1)); i.ball(.26, (1.0, -3.36, 3.55), '#b98ae0', 20, (1, .35, 1))
    return [i.done(), g.done()]
def cartshop():
    i = Item('cart'); C = GREY
    for z, w in ((.55, .40), (.95, .50)): i.pipe([(-.42, -w / 2, z), (.42, -w / 2, z), (.42, w / 2, z), (-.42, w / 2, z)], .014, C, 6, True)
    for x in np.linspace(-.42, .42, 7):
        for s_ in (-1, 1): i.rod((x, s_ * .20, .55), (x, s_ * .25, .95), .008, C, 5)
    i.box((.84, .40, .012), (0, 0, .55), C, .003, 1); i.rod((-.42, -.25, .95), (-.56, -.25, 1.04), .013, C); i.rod((-.42, .25, .95), (-.56, .25, 1.04), .013, C); i.rod((-.56, -.27, 1.04), (-.56, .27, 1.04), .022, RED); i.box((.86, .42, .03), (0, 0, .20), C, .01, 1)
    for x in (-.36, .36):
        for y in (-.18, .18): i.cyl(.06, .04, (x, y, .06), DARK, 16, 'Y'); i.rod((x, y, .10), (x * .9, y, .55), .012, C, 6)
    return i.done()
def bag():
    i = Item('bag'); i.box((.30, .20, .34), (0, 0, .17), '#fff8ea', .03, 3); i.pipe([(-.07, 0, .34), (-.06, 0, .46), (.06, 0, .46), (.07, 0, .34)], .010, '#e2c48e', 6); i.ball(.05, (-.07, .03, .37), '#ff7a5c', 14); i.rod((.05, -.02, .30), (.08, -.03, .50), .022, '#7fd095'); i.rod((.0, .05, .30), (-.01, .06, .47), .020, '#f0c27a'); i.box((.14, .004, .10), (0, -.101, .18), '#2f9e6b', .001, 1); return i.done()
def stroller():
    i = Item('stroller'); K = '#39424d'
    for x in (-.30, .32):
        for y in (-.22, .22): i.cyl(.10, .045, (x, y, .10), K, 20, 'Y', .015); i.cyl(.05, .055, (x, y, .10), WHITE, 16, 'Y', .01)
    for y in (-.21, .21): i.rod((.32, y, .10), (-.36, y, .98), .014, GREY); i.rod((-.30, y, .10), (.14, y, .62), .014, GREY)
    i.rod((-.36, -.22, .98), (-.36, .22, .98), .020, K); i.box((.40, .36, .09), (.02, 0, .47), SKY, .035, 3, (0, -8, 0)); i.box((.09, .36, .46), (-.18, 0, .68), SKY, .035, 3, (0, -22, 0)); i.box((.10, .34, .08), (.24, 0, .40), SKY, .03, 3)
    S = loft([0, .10, .19, .25, .28], [.30, .28, .22, .13, .04], [.20, .195, .17, .11, .04], [0] * 5, None, 2.2, 32, True, False, 2).clip(lambda P: .04 - P[:, 0]); q = S.obj('hood', None); m = q.modifiers.new('s', 'SOLIDIFY'); m.thickness = .012; apply_mods(q); i.put(q, '#4f9fdc', (-.08, 0, .80)); return i.done()
def cooler():
    i = Item('cooler'); i.box((.46, .30, .28), (0, 0, .15), '#ff8a4c', .035, 3); i.box((.48, .32, .08), (0, 0, .32), WHITE, .03, 3); i.pipe([(-.20, 0, .32), (-.20, 0, .43), (.20, 0, .43), (.20, 0, .32)], .012, GREY, 6); return i.done()
def rail():
    """ガードレール 4m"""
    i = Item('rail')
    for x in (-1.0, 1.0): i.cyl(.055, .78, (x, 0, .39), WHITE, 14, 'Z', .01)
    for z in (.50, .64): i.pipe([(-2.02, -.06, z), (2.02, -.06, z)], .062, WHITE, 10)
    return i.done()
def signal():
    i, g = Item('signal'), Item('signal_win'); i.cyl(.07, 3.0, (0, 0, 1.5), '#8d969f', 14); i.box((.34, .22, .72), (0, -.18, 2.55), DARK, .04, 3); g.box((.20, .02, .22), (0, -.295, 2.38), '#ffffff', .02, 2); i.box((.20, .02, .22), (0, -.295, 2.72), '#4a1f1f', .02, 2); return [i.done(), g.done()]
def hedge():
    i = Item('hedge')
    for k in range(6): i.ball(.42, (-1.5 + k * .6, 0, .36), ('#57ae6e', '#66bd7c', '#4fa566')[k % 3], 14, (1.05, .85, 1))
    return i.done()
STREET = [house_a, house_b, nursery, market, cartshop, bag, stroller, cooler, rail, signal, hedge, tree, bush, streetlamp, box_, person_parts]
if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else 'show'; reset(); obs = make_all(STREET); print(sum(tri_count([o]) for o in obs))
    wins = [o for o in obs if o.name.endswith('_win')]; rest = [o for o in obs if o not in wins]
    if mode == 'export':
        finish(rest, 40, .35, True, .7); finish(wins, 4, .1, False, 0.0); export_glb('/home/claude/work/lp3d/models/street_raw.glb', obs); sys.exit()
    finish(rest, 24, 1.2, True, .85); finish(wins, 4, .1, False, 0.0); show_material(); O = {o.name: o for o in obs}
    for o in obs: o.hide_render = True
    def inst(n, loc, rz=0, sc=1):
        for nn in (n, n + '_win'):
            if nn in O: q = bpy.data.objects.new('i_' + nn, O[nn].data); link(q); q.location = loc; q.rotation_euler = (0, 0, math.radians(rz)); q.scale = (sc,) * 3
    studio(world='#dff0fb', strength=1.0, floor='#c4dcc0', key=6000, size=14)
    for o in ('_key', '_rim', '_top'): bpy.data.objects[o].location *= 2.6
    for a in [('houseA', (-14, 4, 0)), ('houseB', (-6.5, 4.4, 0)), ('nursery', (4, 4.6, 0)), ('market', (18, 5, 0)), ('tree', (-10.2, 1.5, 0)), ('tree', (10.8, 2, 0), 40, 1.3), ('hedge', (-6.5, .9, 0)), ('rail', (0, -2.4, 0)), ('rail', (4, -2.4, 0)), ('signal', (-2.2, -.6, 0)), ('cart', (14, -.6, 0)), ('stroller', (9.4, -2.2, 0), 200), ('bag', (12.4, -1.4, 0)), ('cooler', (11.4, -1.4, 0)), ('streetlamp', (-3.2, .2, 0), 0, 1.6)]: inst(*a)
    shoot('/tmp/toy.png', (3, -30, 11), (1.5, 1, 1.4), 40, (1700, 760), 32)
