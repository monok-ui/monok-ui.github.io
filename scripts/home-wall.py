"""Renders the wall of controls on the home page, once for wide and once for narrow screens.

Every part is drawn in 14 steps from rest to pressed or switched. The page plays only the parts people touch.
Usage: blender -b --factory-startup -P scripts/home-wall.py -- <wide|tall> [percent] [samples]
Needs Blender 5.2 and an NVIDIA card. Scanned materials (CC0) come from polyhaven.com on the first run.
"""
import bpy, math, os, sys, random, json, urllib.request
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = os.path.join(ROOT, 'node_modules', '.cache', 'home-wall'); OUT = os.path.join(ROOT, 'public', 'home')
args = sys.argv[sys.argv.index('--') + 1:]
NAME = args[0]; PCT = int(args[1]) if len(args) > 1 else 133; SAMPLES = int(args[2]) if len(args) > 2 else 64
# Plates as (column, row, columns, rows). The title, navigation and links stand on them.
L = {
    'wide': dict(size=(1440, 900), grid=(19, 12), title=(3, 3, 8, 4), nav=(3, 1, 13, 1), links=((3, 7, 3, 'vermilion'), (6, 7, 3, 'black')), hero=(13, 5), cam=((0, -2.75, 21), (0, .36, 0))),
    'tall': dict(size=(660, 1100), grid=(10, 13), title=(2, 3, 6, 4), nav=(2, 1, 6, 1), links=((2, 7, 3, 'vermilion'), (5, 7, 3, 'black')), hero=(3, 9), cam=((0, -1.7, 15.2), (0, .5, 0))),
}[NAME]

def start():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    p = bpy.context.preferences.addons['cycles'].preferences
    p.compute_device_type = 'OPTIX'; p.get_devices()
    for d in p.devices: d.use = d.type == 'OPTIX'
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.device = 'GPU'; c.samples = SAMPLES; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
    c.max_bounces = 12; c.transmission_bounces = 12; c.sample_clamp_indirect = 8
    s.render.resolution_x, s.render.resolution_y = L['size']; s.render.resolution_percentage = PCT
    s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = 'AgX - Medium High Contrast'
    except TypeError as e: print(e)
    return s

def fetch(f):
    path = os.path.join(TEX, f)
    if os.path.exists(path): return
    os.makedirs(TEX, exist_ok=True); name, kind = f[:-4].rsplit('_', 1); get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})).read()
    files = json.loads(get('https://api.polyhaven.com/files/' + name))
    open(path, 'wb').write(get(files[{'col': 'Diffuse', 'rough': 'Rough', 'disp': 'Displacement'}[kind]]['2k']['jpg']['url']))

def img(f, data=False):
    fetch(f)
    i = bpy.data.images.load(os.path.join(TEX, f), check_existing=True)
    if data: i.colorspace_settings.name = 'Non-Color'
    return i

def mat(name, color=(.8, .8, .8), tex=None, scale=.5, rough=.5, metal=0, bump=.3, tint=None, sat=1, val=1, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    for k, v in kw.items(): b.inputs[k.replace('_', ' ')].default_value = v
    if tex:
        tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale,) * 3
        oi = n.new('ShaderNodeObjectInfo'); add = n.new('ShaderNodeVectorMath'); add.operation = 'ADD'
        l.new(tc.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], add.inputs[0]); l.new(oi.outputs['Random'], add.inputs[1])
        def t(suffix, data):
            x = n.new('ShaderNodeTexImage'); x.image = img(f'{tex}_{suffix}.jpg', data); x.projection = 'BOX'; x.projection_blend = .2
            l.new(add.outputs[0], x.inputs[0]); return x
        h = n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = sat; h.inputs['Value'].default_value = val
        l.new(t('col', False).outputs[0], h.inputs['Color']); out = h.outputs[0]
        if tint:
            mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1
            l.new(out, mx.inputs[6]); mx.inputs[7].default_value = (*tint, 1); out = mx.outputs[2]
        l.new(out, b.inputs['Base Color']); l.new(t('rough', True).outputs[0], b.inputs['Roughness'])
        bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .05
        l.new(t('disp', True).outputs[0], bp.inputs['Height']); l.new(bp.outputs[0], b.inputs['Normal'])
    return m

def emit(name, color, strength):
    return mat(name, (0, 0, 0), Emission_Color=(*color, 1), Emission_Strength=strength)

def loft(name, hx, hy, r, profile, m=None, loc=(0, 0, 0), seg=24, cap0=False, cap1=True):
    """Rounded rectangle (half sizes hx, hy, corner r) swept through (offset, z) pairs."""
    vs, fs = [], []; ring = 4 * (seg + 1)
    for o, z in profile:
        rr = max(r + o, .0005)
        for q, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
            for i in range(seg + 1):
                a = (q + i / seg) * math.pi / 2
                vs.append((sx * (hx - r) + rr * math.cos(a), sy * (hy - r) + rr * math.sin(a), z))
    for k in range(len(profile) - 1):
        for i in range(ring):
            j = (i + 1) % ring; fs.append((k * ring + i, k * ring + j, (k + 1) * ring + j, (k + 1) * ring + i))
    if cap1: fs.append(tuple(range((len(profile) - 1) * ring, len(profile) * ring)))
    if cap0: fs.append(tuple(reversed(range(ring))))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.validate()
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    for p in bm.faces: p.smooth = len(p.verts) <= 4
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); o.location = loc; bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    return o

def block(h, bev=.08, steps=6, dome=0):
    """Profile of a solid with a rounded upper edge, from z=0 up to h."""
    p = [(0, 0), (0, h - bev)]
    p += [(-bev * (1 - math.cos(a)), h - bev + bev * math.sin(a)) for a in (i / steps * math.pi / 2 for i in range(1, steps + 1))]
    return p

def aim(o, target): o.rotation_euler = (Vector(target) - o.location).to_track_quat('-Z', 'Y').to_euler()

def area(loc, target, size, power, color=(1, 1, 1), size_y=None):
    d = bpy.data.lights.new('area', 'AREA'); d.energy = power; d.color = color; d.size = size
    if size_y: d.shape = 'RECTANGLE'; d.size_y = size_y
    o = bpy.data.objects.new('area', d); o.location = loc; bpy.context.collection.objects.link(o); aim(o, target); return o

def camera(loc, target, lens=50, fstop=None, focus=None, shift=(0, 0)):
    d = bpy.data.cameras.new('cam'); d.lens = lens; d.shift_x, d.shift_y = shift; d.clip_end = 5000
    o = bpy.data.objects.new('cam', d); o.location = loc; bpy.context.collection.objects.link(o); aim(o, target)
    bpy.context.scene.camera = o
    if fstop: d.dof.use_dof = True; d.dof.aperture_fstop = fstop; d.dof.focus_distance = (Vector(focus or target) - o.location).length
    return o

def world(color=(.05, .05, .05), strength=1, hdri=None, rot=0):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links; bg = next(x for x in n if x.type == 'BACKGROUND')
    bg.inputs[0].default_value = (*color, 1); bg.inputs[1].default_value = strength
    if hdri:
        e = n.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(os.path.join(bpy.utils.system_resource('DATAFILES'), 'studiolights', 'world', hdri + '.exr'))
        mp = n.new('ShaderNodeMapping'); tc = n.new('ShaderNodeTexCoord'); mp.inputs['Rotation'].default_value[2] = math.radians(rot)
        l.new(tc.outputs['Generated'], mp.inputs[0]); l.new(mp.outputs[0], e.inputs[0]); l.new(e.outputs[0], bg.inputs[0])
    return w

def screen(points):
    """Where world points land in the frame, as percentages from the top left."""
    bpy.context.view_layer.update(); s = bpy.context.scene
    return [(round(v.x * 100, 2), round((1 - v.y) * 100, 2)) for v in (world_to_camera_view(s, s.camera, Vector(p)) for p in points)]

s = start(); rnd = random.Random(11)
T = lambda t, sc=.5, **k: mat(t, tex=t, scale=sc, **k)
M = {
 'marble': T('marble_01', .4, sat=.5, val=1.5, Coat_Weight=.6), 'walnut': T('walnut_veneer', .5, val=1.1), 'oak': T('oak_veneer_01', .5),
 'leather': T('brown_leather', .8), 'velvet': T('velour_velvet', .7, tint=(.25, .4, 1), val=2.2, Sheen_Weight=.6), 'terrazzo': T('terrazzo_tiles', .35, val=1.2),
 'wool': T('wool_boucle', .7, bump=.8, val=1.3), 'concrete': T('brushed_concrete', .4), 'plaster': T('clay_plaster', .4, val=1.3, sat=.4), 'rust': T('rusty_metal_02', .5), 'denim': T('denim_fabric', .8, val=1.4),
 'gold': mat('gold', (1, .66, .26), rough=.18, metal=1), 'chrome': mat('chrome', (.9, .9, .92), rough=.06, metal=1), 'black': mat('black', (.012, .012, .014), rough=.22, Coat_Weight=1),
 'copper': mat('copper', (.95, .45, .28), rough=.28, metal=1), 'ivory': mat('ivory', (.9, .84, .72), rough=.3, Subsurface_Weight=.2), 'cobalt': mat('cobalt', (.01, .07, .62), rough=.12, Coat_Weight=1),
 'vermilion': mat('vermilion', (.85, .07, .02), rough=.2, Coat_Weight=1), 'mint': mat('mint', (.32, .72, .55), rough=.35), 'lemon': mat('lemon', (.95, .68, .05), rough=.3, Coat_Weight=.5), 'pink': mat('pink', (.95, .38, .5), rough=.4),
 'glass': mat('glass', (.92, .98, 1), rough=.02, Transmission_Weight=1, IOR=1.48), 'green glass': mat('green glass', (.25, .85, .55), rough=.05, Transmission_Weight=1, IOR=1.48), 'aluminium': mat('alu', (.72, .73, .75), rough=.38, metal=1),
}
names = list(M); base = mat('base', (.055, .052, .05), rough=.6)
loft('floor', 40, 40, 1, [(0, -.3)], base)
W, H = L['grid']; taken = [[False] * W for _ in range(H)]; U = 1.0; gap = .045
def pos(c, r, w, h): return ((c + w / 2 - W / 2) * U, (H / 2 - r - h / 2) * U)
def put(c, r, w, h):
    for y in range(r, r + h):
        for x in range(c, c + w): taken[y][x] = True
def fits(c, r, w, h): return c + w <= W and r + h <= H and not any(taken[y][x] for y in range(r, r + h) for x in range(c, c + w))
TC, TR, TW, TH = L['title']
put(TC, TR, TW, TH); x, y = pos(TC, TR, TW, TH)
loft('title', TW / 2 - gap, TH / 2 - gap, .34, block(.42, .07), mat('porcelain', (.86, .845, .82), rough=.32, Coat_Weight=.4), (x, y, -.3))
NC, NR, NW, NH = L['nav']; put(NC, NR, NW, NH); nx, ny = pos(NC, NR, NW, NH); loft('nav', NW / 2 - gap, .5 - gap, .26, block(.4, .08), mat('navm', (.86, .845, .82), rough=.32, Coat_Weight=.4), (nx, ny, -.3))
parts = []
def add(kind, c, r, w, fn):
    x, y = pos(c, r, w, 1); parts.append((kind, [(x + a * w / 2, y + b / 2, .03) for a, b in ((-1, 1), (1, 1), (1, -1), (-1, -1))], fn))
def slide(o, dx):
    x0 = o.location.x; return lambda t: setattr(o.location, 'x', x0 + dx * t)
def press(o, d=.17):
    z0 = o.location.z; return lambda t: setattr(o.location, 'z', z0 - d * t)
def turn(o, m, x, y):
    def f(t):
        a = -2.3 * t; o.rotation_euler.z = m.rotation_euler.z = a; m.location.x = x - .17 * math.sin(a); m.location.y = y + .17 * math.cos(a)
    return f
last = []
for c, r, w, k in L['links']:
    put(c, r, w, 1); x, y = pos(c, r, w, 1); o = loft('link', w / 2 - gap, .5 - gap, .26, block(.46, .09), M[k], (x, y, -.3)); add('key', c, r, w, press(o, .2))
def pick(*avoid):
    global last
    opts = [k for k in names if k not in last and k not in avoid]; k = rnd.choice(opts); last = (last + [k])[-9:]; return k
def knob(x, y, z, r, k, h=.3): return loft('knob', r, r, r, block(h, .07), M[k], (x, y, z), 32)
HERO = L['hero']
def switch(c, r, hero=False):
    put(c, r, 2, 1); x, y = pos(c, r, 2, 1); a = 'black' if hero else pick('glass', 'green glass'); h = .3
    rr = .5 - gap; d = .085
    m = emit('lit', (1, .13, .008), 1.9) if hero else M[a]
    loft('switch', 1 - gap, rr, rr, [(0, 0), (0, h - .05), (-.015, h - .015), (-.05, h), (-.07, h - .01), (-d, h - .05), (-d, h - .17)], M['aluminium'] if hero else M[a], (x, y, -.3), 32, cap1=False)
    loft('bed', 1 - gap - d, rr - d, rr - d, [(0, 0)], m, (x, y, -.3 + h - .165), 32)
    side = 1 if hero or rnd.random() < .5 else -1
    o = knob(x + side * .5, y, -.3 + h - .16, rr - d - .05, 'ivory' if hero else pick(a), .34)
    mv = slide(o, -side)
    if hero:
        e = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Emission Strength']; e0 = e.default_value
        add('toggle', c, r, 2, lambda t: (mv(t), setattr(e, 'default_value', e0 * (1 - t))))
    else: add('toggle', c, r, 2, mv)
def slider(c, r):
    put(c, r, 3, 1); x, y = pos(c, r, 3, 1); a = pick('glass', 'green glass')
    loft('slab', 1.5 - gap, .5 - gap, .22, block(.24, .05), M[a], (x, y, -.3)); loft('rail', 1.12, .06, .06, block(.05, .02), M['black'], (x, y, -.07))
    k = rnd.uniform(-.7, .7); o = knob(x + k, y, -.04, .27, pick(a), .26); add('toggle', c, r, 3, slide(o, -math.copysign(.95, k)))
def key(c, r):
    put(c, r, 1, 1); x, y = pos(c, r, 1, 1); k = pick(); h = rnd.uniform(.26, .5); q = rnd.random()
    if q < .3: o = loft('round', .5 - gap, .5 - gap, .5 - gap, block(h, .09), M[k], (x, y, -.3), 32); add('key', c, r, 1, press(o))
    elif q < .5:
        loft('key', .5 - gap, .5 - gap, .2, block(.2, .05), M[k], (x, y, -.3)); o = knob(x, y, -.1, .31, pick(k), .34)
        mk = loft('mark', .018, .11, .018, block(.02, .005), M['ivory'], (x, y + .17, .235)); add('toggle', c, r, 1, turn(o, mk, x, y))
    else: o = loft('key', .5 - gap, .5 - gap, rnd.choice((.12, .2, .3)), block(h, .08), M[k], (x, y, -.3)); add('key', c, r, 1, press(o))
switch(*HERO, True)
for r in range(H):
    for c in range(W):
        if taken[r][c]: continue
        q = rnd.random()
        if q < .3 and fits(c, r, 2, 1): switch(c, r)
        elif q < .42 and fits(c, r, 3, 1): slider(c, r)
        else: key(c, r)
area((-9, 7.5, 6), (0, 0, 0), 2.0, 2900, (1, .9, .78)); area((8, -8, 9), (2, 0, 0), 7, 420, (.6, .75, 1)); world(hdri='studio', strength=.5, rot=40)
camera(*L['cam'], 50)
def box(x, y, w, h, z):
    q = screen([(x + a * w / 2, y + b * h / 2, z) for a in (-1, 1) for b in (-1, 1)]); left = max(q[0][0], q[1][0]); top = max(q[1][1], q[3][1])
    return [left, top, round(min(q[2][0], q[3][0]) - left, 2), round(min(q[0][1], q[2][1]) - top, 2)]
info = {'nav': box(nx, ny, NW, NH, .1), 'title': box(*pos(TC, TR, TW, TH), TW, TH, .12), 'links': [box(*pos(c, r, w, 1), w, 1, .16) for c, r, w, _ in L['links']], 'parts': [[k == 'toggle', [v for p in screen(q) for v in p]] for k, q, _ in parts]}
path = os.path.join(ROOT, 'src', 'lib', 'wall.json'); data = json.load(open(path)) if os.path.exists(path) else {}
data[NAME] = info; json.dump(data, open(path, 'w', newline='\n'), separators=(',', ':'), sort_keys=True)
r = bpy.context.scene.render; r.use_persistent_data = True; r.image_settings.file_format = 'WEBP'; r.image_settings.quality = 82; STEPS = 14
for i in range(STEPS):
    for _, _, f in parts: f(i / (STEPS - 1))
    r.filepath = os.path.join(OUT, f'{NAME}-{i:02d}.webp'); bpy.ops.render.render(write_still=True)
print('DONE', NAME, len(parts), 'parts')
