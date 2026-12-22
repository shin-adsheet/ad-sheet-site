"""クリニック用：石こう像ふうの頭（目を閉じた架空の顔）"""
import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
from human import *
from surf import *
reset()
T_ = MALE + [('expression/units/asian/eye-left-closure', .92), ('expression/units/asian/eye-right-closure', .92), ('expression/units/asian/mouth-corner-puller', .18)]
P, F = body(T_)
u = np.unique(np.concatenate([np.array(f) for f in F])); zt = P[u][:, 2].max()
P = P - np.array([0, -.04, zt - .125])           # 原点を頭の中心へ（耳の高さ）
F2 = [f for f in F if P[f][:, 2].mean() > -.36 and np.abs(P[f][:, 0]).max() < .30]
p, f = compact(P, F2)
ob = mesh_obj('head', p, f, [mat('plaster', '#e9e6df', .55)])
a = ob.data.attributes.new('src', 'INT', 'FACE')
m = ob.modifiers.new('s', 'SUBSURF'); m.levels = 2; m.render_levels = 2
S = Surf.from_obj(ob); bpy.data.objects.remove(ob)
el = lambda Q: np.where(Q[:, 2] > -.075, .1, (1 - np.sqrt((Q[:, 0] / .182) ** 2 + ((Q[:, 2] + .070) / .232) ** 2)) * .2)
S = S.clip(el)
# 口の中や目の裏など、内側に隠れた小さなかけらを取る（一番大きいまとまりだけ残す）
par = list(range(len(S.P)))
def fd(x):
    while par[x] != x: par[x] = par[par[x]]; x = par[x]
    return x
for t in S.T.tolist():
    a_, b_, c_ = fd(t[0]), fd(t[1]), fd(t[2]); par[b_] = a_; par[c_] = a_
roots = np.array([fd(int(t[0])) for t in S.T]); vals, cnt = np.unique(roots, return_counts=True); S = S.pick(roots == vals[cnt.argmax()])
# 切り口：ふちの線をなめらかにして、丸い縁をまわす
nx = {a: b for a, b in S.boundary()}; st = next(v for v in nx if S.P[v][2] < -.12); loop = [st]
while nx[loop[-1]] != st and len(loop) < 9000: loop.append(nx[loop[-1]])
L = S.P[loop]; print('loop', len(L))
def resample(L, n):
    d = np.linalg.norm(np.roll(L, -1, 0) - L, axis=1); c = np.concatenate([[0], np.cumsum(d)]); X = np.vstack([L, L[:1]]); t = np.linspace(0, c[-1], n + 1)[:-1]
    return np.stack([np.interp(t, c, X[:, k]) for k in range(3)], 1)
L = resample(L, 360)
for _ in range(14): L = L * .5 + (np.roll(L, 1, 0) + np.roll(L, -1, 0)) * .25
L = resample(L, 150)
rim = tube('rim', L, .0052, 12, mat('plaster'), closed=True)
# 首・胸の切り口の点を、なめらかにした縁の上へ寄せる
from mathutils.kdtree import KDTree
M_ = resample(L, 3000); kd = KDTree(len(M_)); [kd.insert(tuple(q), i) for i, q in enumerate(M_)]; kd.balance()
for v in loop: co, i, d = kd.find(tuple(S.P[v])); S.P[v] = np.array(co)
head = S.obj('head', mat('plaster')); head = join([head, rim], 'head')
# 台
zb = S.P[:, 2].min()
rod = lathe('rod', [(0, zb - .055), (.011, zb - .055), (.011, zb + .10), (0, zb + .10)], 24, 'Z', mat('brass', '#b98b4e', .3, 1.0)); rod.location = (0, .0, 0); bake_xf(rod)
base = lathe('stand', [(0, zb - .075), (.074, zb - .075), (.078, zb - .072), (.078, zb - .060), (.074, zb - .056), (.02, zb - .054), (0, zb - .054)], 64, 'Z', mat('brass')); shade_smooth(base, 40)
st = join([base, rod], 'stand')
bpy.context.scene.world = bpy.data.worlds.new('w')
bake_ao([head, st], 96, .12)
# 縁のそばは、焼き込んだ影を明るく戻す（縫い目のような点々が出ないように）
a = head.data.color_attributes['AO']; n = len(head.data.vertices); c = np.empty(n * 4, np.float32); a.data.foreach_get('color', c); c = c.reshape(-1, 4); co = np.empty(n * 3); head.data.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
for i in np.nonzero(co[:, 2] < -.05)[0]:
    q, k_, d = kd.find(tuple(co[i]))
    if d < .014: w = min(1, (.014 - d) / .006); c[i, :3] = c[i, :3] * (1 - w) + max(.86, c[i, 0]) * w
a.data.foreach_set('color', c.ravel())
print('zb', zb, 'tris', tri_count([head, st]))
export_glb('/home/claude/work/lp3d/models/head_raw.glb', [head, st])
if len(sys.argv) > 1:
    studio(world='#cdd6dc', strength=.7, floor=None, key=45, size=1.2)
    for l in ('_key', '_rim', '_top'):
        o = bpy.data.objects[l]; o.location = Vector(o.location) * .2
    ps = []
    for i, (cx, cy, cz) in enumerate([(.6, -1.3, .08), (1.4, 0, .02), (0, -1.4, .05)]):
        shoot(f'/tmp/h_{i}.png', (cx, cy, cz - .06), (0, 0, -.10), 75, (560, 620), 24); ps.append(f'/tmp/h_{i}.png')
    sheet(ps, '/tmp/h_sheet.jpg', 3, 480)
