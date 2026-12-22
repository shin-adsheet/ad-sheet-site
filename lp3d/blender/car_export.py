import sys; sys.path.insert(0, '/home/claude/work/lp3d/blender')
import car_build as C
from lib import *
C.make()
# (組, 材質) ごとにまとめて、名前を「組.材質」にする
groups = {}
for o in C.OUT:
    ms = o.data.materials
    if len(ms) > 1:   # 複数の材質を持つ物は分ける
        select_only(o)
        with bpy.context.temp_override(active_object=o, object=o, selected_objects=[o], selected_editable_objects=[o]):
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
        parts = [p for p in bpy.context.selected_objects]
    else: parts = [o]
    for p in parts:
        if not len(p.data.polygons): continue
        m = p.data.materials[p.data.polygons[0].material_index]
        groups.setdefault((o['grp'], m.name), []).append(p)
res = []
for (g, m), obs in groups.items():
    mt = bpy.data.materials[m]
    for o in obs:
        # 法線を持ったまままとめるため、材質を1つにそろえる
        o.data.materials.clear(); o.data.materials.append(mt)
        o.data.polygons.foreach_set('material_index', np.zeros(len(o.data.polygons), dtype=np.int32))
    j = join(obs, f'{g}__{m}') if len(obs) > 1 else obs[0]
    j.name = f'{g}__{m}'; j.data.name = j.name; res.append(j)
print([(o.name, len(o.data.polygons)) for o in res])
# 内装・黒い樹脂には、影のかげりを焼き込む（ガラスは影を作らないように隠す）
for o in res:
    if 'glass' in o.name or 'lens' in o.name: o.hide_render = True
bpy.context.scene.world = bpy.data.worlds.new('w')
aos = [o for o in res if not o.name.startswith('wheel__') and (o.name.split('__')[0] in ('inside',) or o.name.split('__')[1] in ('trim', 'matte', 'dark'))]
w = next(o for o in res if o.name.startswith('wheel__')); 
hid = [o for o in res if o.name.startswith('wheel__')]
for o in hid: o.hide_render = True
t = time.time(); bake_ao(aos, 48, .6); print('AO', len(aos), round(time.time() - t, 1), 's')
for o in hid: o.hide_render = False
t = time.time(); bake_ao(hid, 48, .3); print('AO wheel', round(time.time() - t, 1), 's')
export_glb('/home/claude/work/lp3d/models/car_raw.glb', res)
# 足もとの影（真上から見た、床のかげり）を焼く
for o in res:
    if o.name.startswith('wheel__'): o.hide_render = True
for wx in (C.WHF, C.WHR):
    for s in (1, -1):
        for o in hid:
            q = bpy.data.objects.new('_w2', o.data); link(q); q.location = (wx, s * .745, C.WZ_)
S = 5.6; fl = mesh_obj('_shadow', [(-S/2, -S/4, 0), (S/2, -S/4, 0), (S/2, S/4, 0), (-S/2, S/4, 0)], [(0, 1, 2, 3)], [mat('_sh', '#ffffff', 1.0)])
uv = fl.data.uv_layers.new(name='UVMap')
for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): uv.data[i].uv = c
img = bpy.data.images.new('sh', 512, 256); mt = bpy.data.materials['_sh']; nd = mt.node_tree.nodes.new('ShaderNodeTexImage'); nd.image = img; mt.node_tree.nodes.active = nd
bpy.context.scene.world.light_settings.distance = 1.6
bpy.context.scene.cycles.samples = 256
select_only(fl); t = time.time(); bpy.ops.object.bake(type='AO', margin=0); print('shadow', round(time.time() - t, 1), 's')
img.filepath_raw = '/home/claude/work/lp3d/models/car_shadow.png'; img.file_format = 'PNG'; img.save()
