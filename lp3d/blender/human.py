"""MakeHuman の素体（CC0）から、頭・足・体の形を作る"""
import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
from lib import *
MH = '/home/claude/ext/makehuman/makehuman/data'

def load_base():
    V, F, G = [], [], []; g = ''
    for l in open(f'{MH}/3dobjs/base.obj'):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '): g = l.split()[1]
        elif l.startswith('f '): F.append([int(p.split('/')[0]) - 1 for p in l.split()[1:]]); G.append(g)
    return np.array(V), F, G

def target(V, name, w=1.0):
    for l in open(f'{MH}/targets/{name}.target'):
        if l.startswith('#') or not l.strip(): continue
        i, x, y, z = l.split(); V[int(i)] += np.array([float(x), float(y), float(z)]) * w
    return V

def body(targets):
    V, F, G = load_base()
    for n, w in targets: target(V, n, w)
    B = [f for f, g in zip(F, G) if g == 'body']
    # デシメートル・Y上 → メートル・Z上・顔は -Y 向き
    P = np.stack([V[:, 0], -V[:, 2], V[:, 1]], 1) * .1
    return P, B

def compact(P, F):
    u = np.unique(np.concatenate([np.array(f) for f in F])); m = {int(o): i for i, o in enumerate(u)}
    return P[u], [[m[int(i)] for i in f] for f in F]

MALE = [('macrodetails/asian-male-young', 1.0), ('macrodetails/universal-male-young-averagemuscle-averageweight', 1.0)]
FEMALE = [('macrodetails/asian-female-young', 1.0), ('macrodetails/universal-female-young-averagemuscle-averageweight', 1.0)]
EYES = [('expression/units/asian/eye-left-closure', 1.0), ('expression/units/asian/eye-right-closure', 1.0)]

if __name__ == '__main__':
    reset()
    P, F = body(MALE + EYES)
    print('bbox', P.min(0), P.max(0))
    zt = P[np.unique(np.concatenate([np.array(f) for f in F]))][:, 2].max()
    F2 = [f for f in F if P[f][:, 2].mean() > zt - .52]
    p, f = compact(P, F2)
    ob = mesh_obj('head', p, f, [mat('plaster', '#e9e6df', .55)])
    m = ob.modifiers.new('s', 'SUBSURF'); m.levels = 2; m.render_levels = 2
    c = (0, 0, zt - .14); print('top', zt, 'verts', len(p))
    studio(world='#cdd6dc', strength=.7, floor=None, key=60, size=1.2)
    for l in ('_key', '_rim', '_top'):
        o = bpy.data.objects[l]; o.location = Vector(o.location) * .22 + Vector((0, 0, zt - .3))
    ps = []
    for i, (cx, cy, cz) in enumerate([(.55, -1.3, .05), (1.4, 0, .02), (0, -1.4, .0), (-.5, .9, .9)]):
        shoot(f'/tmp/h_{i}.png', (cx, cy, zt - .14 + cz), (0, 0, zt - .17), 85, (560, 620), 24); ps.append(f'/tmp/h_{i}.png')
    sheet(ps, '/tmp/h_sheet.jpg', 4, 480)
