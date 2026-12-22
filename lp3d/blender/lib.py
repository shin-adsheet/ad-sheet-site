"""サンプルLP用の3Dモデルづくりの共通部品（ヘッドレスのBlender: pip の bpy で動かす）"""
import bpy, bmesh, math, os, sys, time, json
import numpy as np
from mathutils import Vector, Matrix, Euler
from mathutils.bvhtree import BVHTree

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.unit_settings.system = 'METRIC'
    return sc

def link(ob, col=None):
    (col or bpy.context.scene.collection).objects.link(ob)
    return ob

def hexrgb(h):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (f(r), f(g), f(b), 1.0)

_M = {}
def mat(name, color='#cccccc', rough=0.5, metal=0.0, **kw):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name)
    try: m.use_nodes = True
    except Exception: pass
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = hexrgb(color) if isinstance(color, str) else color
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if 'coat' in kw:
        b.inputs['Coat Weight'].default_value = kw['coat']; b.inputs['Coat Roughness'].default_value = kw.get('coat_rough', 0.03)
    if 'alpha' in kw: b.inputs['Alpha'].default_value = kw['alpha']
    if 'transmission' in kw: b.inputs['Transmission Weight'].default_value = kw['transmission']
    if 'emit' in kw:
        b.inputs['Emission Color'].default_value = hexrgb(kw['emit']); b.inputs['Emission Strength'].default_value = kw.get('emit_strength', 1.0)
    if 'sheen' in kw: b.inputs['Sheen Weight'].default_value = kw['sheen']
    m.diffuse_color = b.inputs['Base Color'].default_value
    return m

def mesh_obj(name, verts, faces, mats=None, mat_idx=None, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], [tuple(f) for f in faces])
    me.update()
    ob = bpy.data.objects.new(name, me)
    link(ob)
    for m in (mats or []): me.materials.append(m)
    if mat_idx is not None: me.polygons.foreach_set('material_index', np.asarray(mat_idx, dtype=np.int32))
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), dtype=bool))
    me.update()
    return ob

def evaluated_mesh(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    return bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)

def apply_mods(ob):
    me = evaluated_mesh(ob)
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    if old.users == 0: bpy.data.meshes.remove(old)
    return ob

def select_only(*obs):
    bpy.context.view_layer.update()
    for o in bpy.context.view_layer.objects:
        if o: o.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]

def join(obs, name=None):
    obs = [o for o in obs if o]
    select_only(*obs)
    with bpy.context.temp_override(active_object=obs[0], object=obs[0], selected_objects=obs, selected_editable_objects=obs):
        bpy.ops.object.join()
    if name: obs[0].name = name; obs[0].data.name = name
    return obs[0]

def bake_xf(ob):
    """位置・回転・拡大をメッシュに焼き込む"""
    bpy.context.view_layer.update()
    ob.data.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4); ob.data.update()
    return ob

def bevel(ob, w=0.01, seg=2, angle=35):
    m = ob.modifiers.new('bevel', 'BEVEL'); m.width = w; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = math.radians(angle); m.harden_normals = False
    return ob

def shade_smooth(ob, angle=None):
    me = ob.data
    me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), dtype=bool))
    if angle is not None:
        select_only(ob)
        try:
            with bpy.context.temp_override(active_object=ob, object=ob, selected_objects=[ob], selected_editable_objects=[ob]):
                bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))
        except Exception as e: print('smooth_by_angle', e)
    return ob

def rbox(name, size, loc=(0, 0, 0), r=0.02, seg=3, m=None, rot=None):
    """角の丸い箱"""
    sx, sy, sz = (s / 2 for s in size)
    v = [(-sx, -sy, -sz), (sx, -sy, -sz), (sx, sy, -sz), (-sx, sy, -sz), (-sx, -sy, sz), (sx, -sy, sz), (sx, sy, sz), (-sx, sy, sz)]
    f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    ob = mesh_obj(name, v, f, [m] if m else None)
    r = min(r, min(size) * 0.499)
    b = ob.modifiers.new('b', 'BEVEL'); b.width = r; b.segments = seg; b.limit_method = 'NONE'; b.harden_normals = False
    apply_mods(ob)
    ob.data.polygons.foreach_set('use_smooth', np.ones(len(ob.data.polygons), dtype=bool))
    weighted(ob)
    ob.location = loc
    if rot: ob.rotation_euler = Euler([math.radians(a) for a in rot])
    return ob

def weighted(ob):
    """平らな面がきれいに見える法線（面の大きさで重みづけ）"""
    m = ob.modifiers.new('wn', 'WEIGHTED_NORMAL'); m.keep_sharp = True; m.weight = 100
    apply_mods(ob)
    return ob

def lathe(name, prof, seg=48, axis='Z', m=None, close=False):
    """断面 [(r, h)] を回してつくる"""
    v, f = [], []
    n = len(prof)
    for s in range(seg):
        a = 2 * math.pi * s / seg
        for r, h in prof: v.append((r * math.cos(a), r * math.sin(a), h))
    for s in range(seg):
        t = (s + 1) % seg
        for i in range(n - 1 + (1 if close else 0)):
            j = (i + 1) % n
            f.append((s * n + i, t * n + i, t * n + j, s * n + j))
    ob = mesh_obj(name, v, f, [m] if m else None)
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free()
    if axis == 'Y': ob.data.transform(Matrix.Rotation(math.radians(90), 4, 'X'))
    if axis == 'X': ob.data.transform(Matrix.Rotation(math.radians(90), 4, 'Y'))
    ob.data.polygons.foreach_set('use_smooth', np.ones(len(ob.data.polygons), dtype=bool))
    ob.data.update()
    return ob

def tube(name, pts, r=0.01, seg=8, m=None, closed=False, cap=True):
    """点の列に沿った管"""
    P = [Vector(p) for p in pts]; n = len(P); v, f = [], []
    up = None
    for i, p in enumerate(P):
        if closed: t = (P[(i + 1) % n] - P[i - 1]).normalized()
        else: t = (P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized()
        if up is None:
            up = Vector((0, 0, 1)) if abs(t.z) < 0.9 else Vector((1, 0, 0))
        side = t.cross(up).normalized(); up = side.cross(t).normalized()
        rr = r[i] if isinstance(r, (list, tuple, np.ndarray)) else r
        for s in range(seg):
            a = 2 * math.pi * s / seg
            v.append(p + side * math.cos(a) * rr + up * math.sin(a) * rr)
    for i in range(n if closed else n - 1):
        k = (i + 1) % n
        for s in range(seg):
            t = (s + 1) % seg
            f.append((i * seg + s, i * seg + t, k * seg + t, k * seg + s))
    if cap and not closed:
        f.append(tuple(reversed(range(seg)))); f.append(tuple((n - 1) * seg + s for s in range(seg)))
    ob = mesh_obj(name, v, f, [m] if m else None)
    bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free()
    return ob

def bvh_of(ob):
    me = evaluated_mesh(ob); me.transform(ob.matrix_world)
    b = BVHTree.FromPolygons([v.co[:] for v in me.vertices], [p.vertices[:] for p in me.polygons])
    bpy.data.meshes.remove(me)
    return b

# ---- 確認用の描画 ---------------------------------------------------------------
def studio(world='#dfe6ee', strength=0.9, floor='#e9edf1', floor_z=0.0, key=900, size=5):
    sc = bpy.context.scene
    w = bpy.data.worlds.new('w'); sc.world = w
    try: w.use_nodes = True
    except Exception: pass
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = hexrgb(world); bg.inputs[1].default_value = strength
    if floor:
        f = mesh_obj('_floor', [(-60, -60, floor_z), (60, -60, floor_z), (60, 60, floor_z), (-60, 60, floor_z)], [(0, 1, 2, 3)], [mat('_floor', floor, 0.6)])
    def area(name, loc, target, e, s, sy=None):
        l = bpy.data.lights.new(name, 'AREA'); l.energy = e; l.size = s
        if sy: l.shape = 'RECTANGLE'; l.size_y = sy
        o = bpy.data.objects.new(name, l); o.location = loc
        o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); link(o)
    area('_key', (4, -6, 7), (0, 0, 0.6), key, size)
    area('_rim', (-6, 5, 4), (0, 0, 0.8), key * 0.5, 3)
    area('_top', (0, 0, 8), (0, 0, 0), key * 0.45, 6)

def shoot(path, cam=(5, -6, 2.4), target=(0, 0, 0.8), lens=50, res=(900, 560), samples=24, transparent=False, exposure=0.0):
    sc = bpy.context.scene
    c = bpy.data.objects.get('_cam')
    if not c:
        c = bpy.data.objects.new('_cam', bpy.data.cameras.new('_cam')); link(c)
    c.location = cam; c.data.lens = lens
    c.rotation_euler = (Vector(target) - Vector(cam)).to_track_quat('-Z', 'Y').to_euler()
    sc.camera = c
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples; sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 6; sc.cycles.transparent_max_bounces = 8
    sc.render.film_transparent = transparent
    sc.render.resolution_x, sc.render.resolution_y = res; sc.render.resolution_percentage = 100
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.exposure = exposure
    sc.render.image_settings.file_format = 'PNG'
    sc.render.filepath = path
    t = time.time(); bpy.ops.render.render(write_still=True); print('shot', os.path.basename(path), round(time.time() - t, 1), 's')

def sheet(paths, out, cols=2, w=900):
    from PIL import Image
    ims = [Image.open(p).convert('RGB') for p in paths]
    ims = [i.resize((w, round(i.height * w / i.width))) for i in ims]
    rows = [ims[i:i + cols] for i in range(0, len(ims), cols)]
    H = sum(max(i.height for i in r) for r in rows)
    s = Image.new('RGB', (w * cols, H), (60, 60, 60)); y = 0
    for r in rows:
        x = 0
        for i in r: s.paste(i, (x, y)); x += w
        y += max(i.height for i in r)
    s.save(out, quality=85)

# ---- 焼き込みと書き出し ------------------------------------------------------------
def bake_ao(obs, samples=64, distance=1.0, attr='AO', others=()):
    """頂点カラーに環境遮蔽（影のかげり）を焼き込む。obs 以外の物も影に参加する"""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples
    if not sc.world:
        sc.world = bpy.data.worlds.new('w')
    try: sc.world.light_settings.distance = distance
    except Exception: pass
    for ob in obs:
        me = ob.data
        a = me.color_attributes.get(attr) or me.color_attributes.new(attr, 'BYTE_COLOR', 'POINT')
        me.color_attributes.active_color = a
        try: me.color_attributes.render_color_index = list(me.color_attributes).index(a)
        except Exception: pass
        if not me.materials: me.materials.append(mat('_d'))
    for ob in obs:
        select_only(ob)
        t = time.time()
        bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    return obs

def tri_count(obs):
    return sum(len(p.vertices) - 2 for o in obs for p in o.data.polygons)

def export_glb(path, obs):
    select_only(*obs)
    kw = dict(filepath=path, export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_texcoords=True, export_normals=True, export_materials='EXPORT', export_animations=False, export_cameras=False, export_lights=False)
    props = bpy.ops.export_scene.gltf.get_rna_type().properties.keys()
    if 'export_vertex_color' in props: kw['export_vertex_color'] = 'ACTIVE'
    if 'export_all_vertex_colors' in props: kw['export_all_vertex_colors'] = False
    if 'export_active_vertex_color_when_no_material' in props: kw['export_active_vertex_color_when_no_material'] = True
    bpy.ops.export_scene.gltf(**kw)
    print('glb', path, os.path.getsize(path) // 1024, 'KB', tri_count(obs), 'tris')
