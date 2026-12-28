# Les images de Coucou, le premier robot en carton. blender -b -P coucou.py -- hero,0,1,2,3   (aucune texture à télécharger)
import sys, os, math, bpy; from math import pi, cos, sin; from mathutils import Vector
S = os.path.dirname(os.path.abspath(__file__)).replace('\\', '/') + '/'; sys.path.insert(0, S); Q = sys.argv[sys.argv.index('--') + 1].split(',')
bpy.ops.wm.read_factory_settings(use_empty=True); import comps; from comps import bx, cy, sp, to, tu, tx, ex, rond, mat, AL, BL, NO, RO, JA, OR, GR
sc = bpy.context.scene; r = sc.render; r.engine = 'CYCLES'
try:
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices()
    for d in p.devices: d.use = d.type == 'OPTIX'
    sc.cycles.device = 'GPU'
except Exception as e: print('CPU', e)
sc.cycles.samples = 128; sc.cycles.use_denoising = True; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35; r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 93
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.78, .86, .9, 1); bg.inputs[1].default_value = .42
def lampe(pos, en, ta, col):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = en; l.size = ta; l.color = col; o = bpy.data.objects.new('l', l); o.location = pos; o.rotation_euler = (-Vector(pos)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o); return o
L1 = lampe((-3.2, -3, 4.6), 260, 1.6, (1, .95, .88)); L2 = lampe((3.5, 1.8, 2.6), 90, 1.2, (.85, .93, 1))
cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; cd.lens = 70
bpy.ops.mesh.primitive_plane_add(size=60); sol = bpy.context.object; m = bpy.data.materials.new('sol'); m.use_nodes = True; sol.data.materials.append(m); n = m.node_tree; b = n.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = .5
g = n.nodes.new('ShaderNodeNewGeometry'); mp = n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.5, 5, 1); n.links.new(g.outputs['Position'], mp.inputs[0]); nz = n.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3; nz.inputs['Detail'].default_value = 8; nz.inputs['Distortion'].default_value = 1.2; n.links.new(mp.outputs[0], nz.inputs[0]); cr = n.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position = .35; cr.color_ramp.elements[1].position = .7; cr.color_ramp.elements[0].color = (.23, .115, .045, 1); cr.color_ramp.elements[1].color = (.46, .27, .125, 1); n.links.new(nz.outputs[0], cr.inputs[0])
bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 10, 0), rotation=(pi / 2, 0, 0)); mur = bpy.context.object; mm = bpy.data.materials.new('mur'); mm.use_nodes = True; mm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.10, .21, .17, 1); mur.data.materials.append(mm)
CA, CF, PA = ('#bd8f5c', .85), ('#a87a48', .9), ('#f6f3ea', .8); BLE, FILR, FILN, FILJ, FILV = ('#1f6fd0', .3, 0, 0, .15), ('#d0281e', .4), ('#1b1d1f', .4), ('#f0b91f', .4), ('#1f8a4a', .4); W, D, H = 140, 90, 170; E = 3
def boite(dos=False, trous=True):
    ex([(-W / 2, -H / 2), (W / 2, -H / 2), (W / 2, H / 2), (-W / 2, H / 2)], E, 0, -D / 2, H / 2, CA, .3, [rond(3, -28, 34), rond(3, 28, 34), rond(6.5, 0, 6)] if trous else [], (pi / 2, 0, 0))
    bx(E, D, H, -W / 2, 0, H / 2, CA, .4); bx(W, D, E, 0, 0, E / 2, CA, .4); bx(W, D, E, 0, 0, H - E / 2, CA, .4); T = [(-12, -7), (12, -7), (12, 7), (-12, 7)]
    ex([(-D / 2, -H / 2), (D / 2, -H / 2), (D / 2, H / 2), (-D / 2, H / 2)], E, W / 2, 0, H / 2, CA, .3, [[(x, y - 5) for x, y in T]] if trous else [], (pi / 2, 0, pi / 2))
    if not dos: bx(W, E, H, 0, D / 2, H / 2, CA, .4)
    for s in (-1, 1): bx(W - 1, .4, 9, 0, -D / 2 - 1.7, H - 5 if s > 0 else 5, ('#d8c08a', .35), .1)
def visage(leds=True, allume=0):
    y = -D / 2 - 1.8
    for x in (-28, 28):
        cy(17, .8, x, y, H / 2 + 34, PA, 'Y', .1); to(17, .7, x, y - .3, H / 2 + 34, NO, 'Y')
        if leds: c = ('#ffd23c' if allume else '#e8b52a', .15, 0, 3.5 if allume else .25); cy(4.4, 3, x, y - 1.6, H / 2 + 34, c, 'Y', .3); cy(3.8, 8, x, y - 5.5, H / 2 + 34, c, 'Y', .1); sp(3.8, x, y - 9.4, H / 2 + 34, c)
        else: cy(3, .9, x, y - .1, H / 2 + 34, NO, 'Y', 0)
    if leds: cy(10, 2, 0, y - .8, H / 2 + 6, NO, 'Y', .4); cy(7.5, 9, 0, y - 5, H / 2 + 6, (RO, .28), 'Y', 1.4)
    tu([(-26, y, H / 2 - 24), (-15, y, H / 2 - 35), (0, y, H / 2 - 39), (15, y, H / 2 - 35), (26, y, H / 2 - 24)], 1.4, NO)
    for x in (-46, 46): cy(8, .5, x, y + .2, H / 2 - 2, ('#ee8a6a', .8), 'Y', .1)
def bouge(o, f):
    bpy.context.view_layer.update()
    for x in o: x.matrix_world = f @ x.matrix_world
def servo():
    x, z = W / 2 - 13, H / 2 - 5; bx(22, 23, 12, x + 3, 0, z, BLE, .6); bx(2.4, 32, 12, x + 9.5, 0, z, BLE, .4); cy(5.8, 5, x + 16, -5.5, z, BLE, 'X', .4); cy(2.4, 5, x + 20, -5.5, z, BL, 'X', .2)
    for k in (-13.8, 13.8): cy(1.4, 2.8, x + 10.6, k, z, AL, 'X', .2)
    for i, c in enumerate((('#6b3f1c', .5), FILR, ('#ee8a1e', .4))): tu([(x - 8, 8 + i * 1.6, z), (x - 22, 9 + i * 1.6, z - 4), (x - 30, 12 + i * 1.6, z - 26), (x - 40, 16 + i * 1.6, z - 50)], .75, c)
def bras(a=2.35):
    d = len(comps.OB); from mathutils import Matrix; L = 74; P = [(-9, -8), (9, -8), (8, L - 8), (13, L), (12, L + 14)] + [(6, L + 9), (4, L + 22), (0, L + 11), (-4, L + 22), (-6, L + 9), (-12, L + 14), (-13, L)] + [(-8, L - 8)]
    ex(P, 3, 0, 0, 0, CA, .3); bx(34, 6, 1.8, 0, 8, -2.6, BL, .8, rz=pi / 2); cy(2, 1.2, 0, 0, 2, AL)
    bouge(comps.OB[d:], Matrix.Translation((W / 2 + 13, -5.5, H / 2 - 5)) @ Matrix.Rotation(-a + pi / 2 + .15, 4, 'X') @ Matrix.Rotation(pi / 2, 4, 'Z') @ Matrix.Rotation(pi / 2, 4, 'X'))
def bras_g(): ex([(-7, 0), (7, 0), (9, -52), (0, -62), (-9, -52)], 3, -W / 2 - 3.2, 0, H / 2 + 4, CA, .3, rot=(pi / 2 - .0, 0, pi / 2))
def cheveux():
    for i, c in enumerate(('#d8432f', '#f0b91f', '#0f9a5c', '#2f6fd0', '#d8432f')): x = (i - 2) * 11; tu([(x, 0, H), (x * 1.2, 0, H + 14), (x * 1.6, -3, H + 26 - abs(i - 2) * 3), (x * 2.1, -8, H + 24 - abs(i - 2) * 4)], 2.2, (c, .7))
def interieur():
    for s in (-1, 1):
        x0 = s * 28 - 4; bx(54, 9, 82, x0, -D / 2 + 9, 62, BL, .6)
        for i in range(17):
            for j in range(5):
                for k in (-1, 1): bx(1, .3, 1, x0 + k * (5 + j * 2.54), -D / 2 + 13.6, 27 + i * 4.3, NO, 0)
        for k, c in ((-23, '#c8281c'), (23, '#1d4fa8')): bx(.6, .2, 78, x0 + k, -D / 2 + 13.6, 62, c, 0)
    y = -D / 2 + 20; bx(28, 1.6, 52, -4, y, 62, ('#16181a', .35), .3); bx(18, 3, 25, -4, y + 2, 75, AL, .4); bx(8, 3, 6, -4, y + 2, 35, AL, .4)
    for k in (-13, 13): bx(2.4, 5, 48, -4 + k, y - 3, 62, NO, .2)
    for k in (-9, 9): bx(4, 2, 4, -4 + k, y + 1.6, 40, AL, .2)
    for x, c in ((-46, FILR), (-42, FILN)): tu([(x + 26, y - 6, 88), (x + 10, y + 8, 100), (x + 2, y + 4, 112), (x + 16, y - 14, H / 2 + 34)], .8, c)
    for x, c in ((26, FILJ), (30, FILN)): tu([(x, y - 6, 88), (x + 4, y + 10, 104), (x + 4, y + 2, 114), (28, y - 14, H / 2 + 34)], .8, c)
    for k, c in ((0, FILV), (3, FILN)): tu([(18 + k, y - 6, 70), (16 + k, y + 14, 82), (6 + k, y + 10, 92), (k, y - 12, H / 2 + 6)], .8, c)
    bx(62, 30, 17, -26, 20, 12, NO, 1)
    for i in range(4): cy(6.8, 50, -26, 9.5 + i * 7.2, 17 + (i % 2) * 1.5, ('#2f8a4a', .35), 'X', .5); cy(2.4, 2, -26 + 26, 9.5 + i * 7.2, 17 + (i % 2) * 1.5, AL, 'X', .3)
    tu([(5, 12, 12), (20, 14, 14), (34, 2, 30), (46, y, 50)], .9, FILR); tu([(5, 16, 12), (24, 20, 12), (40, 4, 26), (44, y, 44)], .9, FILN); tu([(-4, y + 6, 33), (-4, 14, 30), (-4, 34, 32), (8, 60, 3), (30, 110, 3)], 1.9, ('#2a2d30', .5))
def photo(nom, dirv, l, h, bois, marge=1.06, zone=None):
    L = list(comps.OB); bpy.context.view_layer.update(); P = [o.matrix_world @ Vector(c) for o in L for c in o.bound_box]; k = 2 / max(max(p[i] for p in P) - min(p[i] for p in P) for i in range(3)); from mathutils import Matrix; bouge(L, Matrix.Scale(k, 4)); bpy.context.view_layer.update()
    P = [o.matrix_world @ Vector(c) for o in L for c in o.bound_box]; lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)]); c = (lo + hi) / 2; sol.location.z = lo.z - .001; mur.hide_render = not bois
    for ln in list(b.inputs['Base Color'].links): n.links.remove(ln)
    if bois: n.links.new(cr.outputs[0], b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value = (.70, .745, .69, 1)
    s = -1 if dirv[1] > 0 else 1; L1.location = (-3.2 * s, -3 * s, 4.6); L2.location = (3.5 * s, 1.8 * s, 2.6)
    for q in (L1, L2): q.rotation_euler = (c - q.location).to_track_quat('-Z', 'Y').to_euler()
    r.resolution_x, r.resolution_y = l, h; d = Vector(dirv).normalized(); cam.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); bpy.context.view_layer.update(); co, _ = cam.camera_fit_coords(bpy.context.evaluated_depsgraph_get(), [x for p in P for x in c + (p - c) * marge]); cam.location = co; cd.clip_end = 1000; cd.dof.use_dof = bois; cd.dof.focus_distance = (cam.location - c).length - .4; cd.dof.aperture_fstop = 2.2
    r.filepath = S + 'out/' + nom + '.jpg'; bpy.ops.render.render(write_still=True); print('OK', nom, flush=True)
os.makedirs(S + 'out', exist_ok=True)
for q in Q:
    for o in list(comps.OB): bpy.data.objects.remove(o, do_unlink=True)
    comps.OB.clear()
    if q == 'hero': boite(); visage(allume=1); servo(); bras(); bras_g(); cheveux(); photo('hero-coucou', (.5, -1, .26), 1120, 840, True)
    if q == '0': boite(); photo('coucou-0', (.55, -1, .35), 960, 720, False)
    if q == '1': boite(); visage(); photo('coucou-1', (.3, -1, .25), 960, 720, False)
    if q == '2': boite(); visage(); servo(); bras(); bras_g(); photo('coucou-2', (1, -.75, .35), 960, 720, False)
    if q == '3': boite(dos=True); servo(); bras(); interieur(); photo('coucou-3', (-.18, 1, .3), 960, 720, False)
