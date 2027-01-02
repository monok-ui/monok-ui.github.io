"""Renders the cut-paper pictures of Cozy Island: a place on the island for each component, by day and by night.

A card is 4:3. The stage of a component page is the same place, twice as wide. "hero", "hero-phone" and "poster"
show the whole island: the first page of the style, the same on a phone, and its poster in the Market.

Usage:
  blender -b --factory-startup -P scripts/island-scenes.py -- [options]

Options:
  --slugs LIST    "all" or comma-separated, including hero, hero-phone and poster (default: all)
  --views LIST    card, stage (default: card,stage)
  --modes LIST    light, dark (default: light,dark)
  --scale FLOAT   Size of the output, for quick previews (default: 1)
  --samples INT   Cycles samples (default: 72)
  --out DIR       Output folder (default: public/cozy-island)

Needs Blender 5.2 and an NVIDIA card (Cycles on OptiX).
Writes <slug>.webp, <slug>-dark.webp, <slug>-stage.webp and <slug>-stage-dark.webp.
"""

import argparse
import math
import os
import random
import sys

import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NIGHT = False
# Places that are dark by day as well. At night they only get a little darker.
DARK_ANYWAY = {'rate', 'switch', 'tool-call', 'countdown', 'reasoning', 'message-actions', 'code-block'}
DIM = False
H = 3


def lin(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v) + (1,)


def at_night(c):
    """The same paper in moonlight."""
    r, g, b = (int(c[i:i + 2], 16) for i in (1, 3, 5))
    if DIM:
        return '#%02x%02x%02x' % (int(r * .78), int(g * .8), int(b * .88))
    return '#%02x%02x%02x' % (int(r * .36 + 6), int(g * .41 + 9), int(b * .58 + 24))


def start(w, h, scale, samples):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    prefs = bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type = 'OPTIX'
    prefs.get_devices()
    for dev in prefs.devices:
        dev.use = dev.type == 'OPTIX'
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'GPU'
    s.cycles.samples = samples
    s.cycles.use_denoising = True
    s.render.resolution_x, s.render.resolution_y = w, h
    s.view_settings.view_transform = 'Standard'
    cam = bpy.data.cameras.new('cam')
    cam.type = 'ORTHO'
    cam.ortho_scale = scale
    obj = bpy.data.objects.new('cam', cam)
    obj.location = (0, 0, 20)
    s.collection.objects.link(obj)
    s.camera = obj
    world = bpy.data.worlds.new('world')
    s.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = (.86, .91, 1, 1) if NIGHT else (1, .97, .93, 1)
    bg.inputs[1].default_value = .66 if NIGHT else .7
    sun = bpy.data.lights.new('sun', 'SUN')
    sun.energy = 1.5 if NIGHT else 1.75
    sun.angle = math.radians(11)
    sun.color = (.82, .89, 1) if NIGHT else (1, .96, .88)
    obj = bpy.data.objects.new('sun', sun)
    obj.rotation_euler = Vector((.62, -.85, -1)).to_track_quat('-Z', 'Y').to_euler()
    s.collection.objects.link(obj)


def mat(c, lit=False):
    m = bpy.data.materials.new(c)
    m.use_nodes = True
    nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = lin(c if lit or not NIGHT else at_night(c))
    b.inputs['Roughness'].default_value = .92
    b.inputs['Specular IOR Level'].default_value = .15
    if lit and NIGHT:
        b.inputs['Emission Color'].default_value = lin(c)
        b.inputs['Emission Strength'].default_value = .45
    co = nt.nodes.new('ShaderNodeTexCoord')
    n = nt.nodes.new('ShaderNodeTexNoise')
    n.inputs['Scale'].default_value = 26
    n.inputs['Detail'].default_value = 9
    bu = nt.nodes.new('ShaderNodeBump')
    bu.inputs['Strength'].default_value = .16
    bu.inputs['Distance'].default_value = .02
    nt.links.new(co.outputs['Object'], n.inputs['Vector'])
    nt.links.new(n.outputs[0], bu.inputs['Height'])
    nt.links.new(bu.outputs[0], b.inputs['Normal'])
    return m


def sheet(rings, z, c, thick=.022, lit=False):
    """One piece of paper. Rings after the first are holes."""
    cu = bpy.data.curves.new('p', 'CURVE')
    cu.dimensions = '2D'
    cu.fill_mode = 'BOTH'
    cu.extrude = thick
    cu.bevel_depth = .006
    cu.bevel_resolution = 1
    for pts in rings:
        sp = cu.splines.new('POLY')
        sp.points.add(len(pts) - 1)
        sp.use_cyclic_u = True
        for p, (x, y) in zip(sp.points, pts):
            p.co = (x, y, 0, 1)
    o = bpy.data.objects.new('p', cu)
    o.location.z = z
    cu.materials.append(mat(c, lit))
    bpy.context.scene.collection.objects.link(o)
    return o


# --- Shapes -------------------------------------------------------------------------------------

def rect(x0, y0, x1, y1): return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def circle(x, y, r, n=120): return [(x + r * math.cos(i / n * math.tau), y + r * math.sin(i / n * math.tau)) for i in range(n)]


def soft(pts, r):
    out = []
    for i, p in enumerate(pts):
        a, b = Vector(pts[i - 1]), Vector(pts[(i + 1) % len(pts)]); p = Vector(p)
        u = (a - p); v = (b - p); ra = min(r, u.length * .45); rb = min(r, v.length * .45)
        s, e = p + u.normalized() * ra, p + v.normalized() * rb
        for k in range(9):
            t = k / 8; q = s * (1 - t) ** 2 + p * 2 * t * (1 - t) + e * t * t; out.append((q.x, q.y))
    return out


def cloud(x, y, s, puffs=((-1.1, 0, .5), (-.45, .22, .72), (.4, .12, .6), (1.05, -.02, .46))):
    lo = min(cx - r for cx, _, r in puffs); hi = max(cx + r for cx, _, r in puffs); top = []
    for i in range(161):
        px = lo + (hi - lo) * i / 160; v = [cy + math.sqrt(max(0, r * r - (px - cx) ** 2)) for cx, cy, r in puffs if abs(px - cx) <= r]
        top.append((x + px * s, y + max(v + [0]) * s))
    return soft(top[::3] + [(x + hi * s, y - .1 * s), (x + lo * s, y - .1 * s)], .04 * s)


def wave(W, y, a, n, ph, H, kind='sin'):
    pts = []
    for i in range(401):
        x = -W + 2 * W * i / 400; t = x * n + ph
        pts.append((x, y + (a * math.sin(t) if kind == 'sin' else a * (1 - abs(math.sin(t)) * 2))))
    return pts + [(W, -H), (-W, -H)]


def hill(x, y, w, h, H, k=2.0):
    """A hill on flat ground at y."""
    top = [(x - w + 2 * w * i / 160, y + h * (math.cos(math.pi * (i / 80 - 1)) * .5 + .5) ** (1 / k * 1.4)) for i in range(161)]
    return [(-20, -H), (-20, y)] + top + [(20, y), (20, -H)]


def turned(pts, x, y, deg):
    a = math.radians(deg)
    return [(x + px * math.cos(a) - py * math.sin(a), y + px * math.sin(a) + py * math.cos(a)) for px, py in pts]


def ring(x, y, r, width, n=120):
    return [circle(x, y, r, n), circle(x, y, r - width, n)[::-1]]


def line(x0, y0, x1, y1, w):
    n = Vector((y0 - y1, x1 - x0)).normalized() * w / 2
    return [(x0 + n.x, y0 + n.y), (x1 + n.x, y1 + n.y), (x1 - n.x, y1 - n.y), (x0 - n.x, y0 - n.y)]


def band(points, w):
    """A strip of paper along a path."""
    left, right = [], []
    for i, p in enumerate(points):
        a, b = Vector(points[max(0, i - 1)]), Vector(points[min(len(points) - 1, i + 1)])
        n = Vector((a.y - b.y, b.x - a.x)).normalized() * w / 2
        left.append((p[0] + n.x, p[1] + n.y))
        right.append((p[0] - n.x, p[1] - n.y))
    return left + right[::-1]


def blob(x, y, rx, ry, k=0, n=120):
    return [(x + rx * (1 + .09 * math.sin(2 * t + k) + .05 * math.sin(3 * t - k)) * math.cos(t), y + ry * (1 + .09 * math.sin(2 * t + k) + .05 * math.sin(3 * t - k)) * math.sin(t)) for t in (i / n * math.tau for i in range(n))]


# --- Things -------------------------------------------------------------------------------------

WHITE, CREAM, WOOD, DARKWOOD, RED, TEAL, GOLD = '#fffaf0', '#ffe9b8', '#c8763f', '#8b5e34', '#e8604f', '#19a99c', '#ffcf4d'
SEA = ['#a6e6dc', '#6fd5c8', '#35c2b3', '#16a598']


def star(x, y, r, z, c='#ffe08a', rot=0, lit=True):
    sheet([soft([(x + (r if i % 2 == 0 else r * .48) * math.sin(rot + i * math.pi / 5), y + (r if i % 2 == 0 else r * .48) * math.cos(rot + i * math.pi / 5)) for i in range(10)], .16 * r)], z, c, lit=lit)


def sky(W, c):
    if NIGHT and not DIM:
        r, g, b = (int(c[i:i + 2], 16) for i in (1, 3, 5))
        sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#%02x%02x%02x' % (int(26 + r * .07), int(32 + g * .08), int(70 + b * .13)), lit=True)
        for _ in range(int(W * 4)):
            x, y = random.uniform(-W, W), random.uniform(-.4, H)
            sheet([circle(x, y, random.uniform(.018, .04), 16)], .06, '#fff3c9', lit=True)
        for _ in range(int(W * .9)):
            star(random.uniform(-W, W), random.uniform(.8, H - .2), random.uniform(.09, .16), .08, rot=random.random())
    else:
        sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, c)


def sunny(x, y, k, tones=('#ffe2ab', '#ffd789', '#ffc94f')):
    """The sun by day. The moon at night."""
    if NIGHT and not DIM:
        for i, (r, c) in enumerate(((2.3, '#34407c'), (1.75, '#445293'), (1.2, '#ffeebb'))):
            sheet([circle(x, y, r * k)], .1 + i * .07, c, lit=True)
        for dx, dy, r in ((-.4, .3, .2), (.35, -.15, .28), (-.1, -.55, .15)):
            sheet([circle(x + dx * k, y + dy * k, r * k, 48)], .27, '#f3dc9c', .008, lit=True)
    else:
        for i, r in enumerate((2.5, 1.9, 1.3)):
            sheet([circle(x, y, r * k)], .1 + i * .1, tones[i])


def clouds(*at, z=.42, c=WHITE):
    for x, y, k in at:
        sheet([cloud(x, y, k)], z, c)


def sea(W, ys, tones=SEA, z=.5, ph=0):
    for k, (y, c) in enumerate(zip(ys, tones)):
        sheet([wave(W + 1, y, .1 + k * .02, 1.3 - k * .12, ph + k * 1.8, H + 1)], z + k * .18, c)


def ground(W, y, c, z, a=.16, n=.5, ph=0):
    sheet([wave(W + 1, y, a, n, ph, H + 1)], z, c)


def land(x, y, w, h, c, z):
    sheet([hill(x, y, w, h, H + 1)], z, c)


def house(x, y, s, z, wall=WHITE, roof=RED):
    sheet([rect(x - .5 * s, y - .1, x + .5 * s, y + .62 * s)], z, wall)
    sheet([soft([(x - .68 * s, y + .58 * s), (x + .68 * s, y + .58 * s), (x, y + 1.15 * s)], .07 * s)], z + .09, roof)
    sheet([soft(rect(x - .13 * s, y - .1, x + .13 * s, y + .36 * s), .1 * s)], z + .05, '#794f27')
    sheet([circle(x + .31 * s, y + .36 * s, .085 * s, 40)], z + .05, GOLD, lit=True)


def tree(x, y, s, z, leaf_c='#5fae56', light='#a5d98d'):
    sheet([rect(x - .05 * s, y - .1, x + .05 * s, y + .6 * s)], z, DARKWOOD)
    sheet([circle(x, y + .9 * s, .46 * s)], z + .08, leaf_c)
    sheet([circle(x - .1 * s, y + 1.0 * s, .24 * s)], z + .15, light)


def pine(x, y, s, z, c='#3f9a77', snow=False):
    sheet([rect(x - .05 * s, y - .1, x + .05 * s, y + .4 * s)], z, DARKWOOD)
    for i in range(3):
        sheet([soft([(x - (.46 - i * .09) * s, y + (.28 + i * .34) * s), (x + (.46 - i * .09) * s, y + (.28 + i * .34) * s), (x, y + (.92 + i * .34) * s)], .07 * s)], z + .05 + i * .06, WHITE if snow and i == 2 else c)


def palm(x, y, s, z, lean=.25):
    path = [(x + lean * s * (t / 12) ** 2, y - .1 + 1.7 * s * t / 12) for t in range(13)]
    sheet([band(path, .11 * s)], z, WOOD)
    tx, ty = path[-1]
    for i, d in enumerate((8, 50, 130, 172, -24, 204)):
        leaf(tx, ty, .95 * s, d, z + .07 + i * .02, ('#3f9a77', '#5fae56')[i % 2], .2)
    for dx in (-.1, .1):
        sheet([circle(tx + dx * s, ty - .1 * s, .09 * s, 32)], z + .2, DARKWOOD)


def lighthouse(x, y, s, z):
    def w(t):
        return (.34 - .12 * t) * s
    for i in range(5):
        a, b = i / 5, (i + 1) / 5
        sheet([[(x - w(a), y + a * 2 * s), (x + w(a), y + a * 2 * s), (x + w(b), y + b * 2 * s), (x - w(b), y + b * 2 * s)]], z + i * .002, RED if i % 2 else WHITE)
    sheet([rect(x - .3 * s, y + 2 * s, x + .3 * s, y + 2.1 * s)], z + .07, '#794f27')
    sheet([rect(x - .17 * s, y + 2.1 * s, x + .17 * s, y + 2.42 * s)], z + .03, GOLD, lit=True)
    sheet([soft([(x - .28 * s, y + 2.4 * s), (x + .28 * s, y + 2.4 * s), (x, y + 2.78 * s)], .05 * s)], z + .09, RED)


def boat(x, y, s, z):
    sheet([soft([(x - .8 * s, y + .3 * s), (x + .85 * s, y + .3 * s), (x + .5 * s, y - .12 * s), (x - .5 * s, y - .12 * s)], .1 * s)], z + .06, WOOD)
    sheet([rect(x - .03 * s, y + .3 * s, x + .03 * s, y + 1.75 * s)], z, DARKWOOD)
    sheet([soft([(x + .08 * s, y + .42 * s), (x + .78 * s, y + .42 * s), (x + .08 * s, y + 1.65 * s)], .05 * s)], z + .04, WHITE)
    sheet([soft([(x - .08 * s, y + .42 * s), (x - .62 * s, y + .42 * s), (x - .08 * s, y + 1.4 * s)], .05 * s)], z + .03, '#f8a6b2')


def leaf(x, y, l, deg, z, c, w=.27):
    up = [(l * t / 40, w * l * math.sin(math.pi * (t / 40) ** .8) ** .9) for t in range(41)]
    sheet([turned(up + [(px, -py) for px, py in up[::-1][1:-1]], x, y, deg)], z, c)


def peaks(W, base, pts, z, c, cap=None):
    sheet([soft([(-W - 1, base)] + pts + [(W + 1, base), (W + 1, -H - 1), (-W - 1, -H - 1)], .22)], z, c)
    for (x, y), k in cap or []:
        sheet([soft([(x - k, y - k * 1.02), (x - k * .3, y - k * .72), (x + k * .1, y - k), (x + k * .5, y - k * .7), (x + k, y - k * 1.02), (x, y + .02)], .07)], z + .05, WHITE)


def flower(x, y, r, z, c, mid=GOLD, petals=6, stem=0, rot=0):
    if stem:
        sheet([line(x, y - stem, x, y, .07)], z - .06, '#4f9f63')
        leaf(x, y - stem * .6, .5, 35, z - .04, '#63b07a')
    for i in range(petals):
        a = rot + i / petals * math.tau
        sheet([circle(x + r * .62 * math.cos(a), y + r * .62 * math.sin(a), r * .44, 40)], z + (i % 2) * .012, c)
    sheet([circle(x, y, r * .36, 40)], z + .07, mid)


def gull(x, y, s, z):
    pts = [(-1, .12), (-.55, .42), (0, .02), (.55, .42), (1, .12), (.52, .2), (0, -.2), (-.52, .2)]
    sheet([soft([(x + px * s, y + py * s) for px, py in pts], .1 * s)], z, WHITE)


def fish(x, y, s, z, c, flip=1):
    sheet([soft([(x - .5 * s * flip, y), (x - .95 * s * flip, y + .32 * s), (x - .95 * s * flip, y - .32 * s)], .05 * s)], z, c)
    sheet([[(x + .6 * s * math.cos(t / 48 * math.tau), y + .34 * s * math.sin(t / 48 * math.tau)) for t in range(48)]], z + .04, c)
    sheet([circle(x + .33 * s * flip, y + .07 * s, .055 * s, 24)], z + .09, '#4a3524')


def weed(x, y, h, z, c, k=0):
    sheet([band([(x + .16 * math.sin(t * .8 + k) * (t / 12 + .3), y + h * t / 12) for t in range(13)], .17)], z, c)


def mushroom(x, y, s, z, c=RED):
    sheet([soft([(x - .16 * s, y - .1), (x + .16 * s, y - .1), (x + .12 * s, y + .55 * s), (x - .12 * s, y + .55 * s)], .06 * s)], z, CREAM)
    sheet([soft([(x + .6 * s * math.cos(t / 20 * math.pi), y + .46 * s + .55 * s * math.sin(t / 20 * math.pi)) for t in range(21)], .06 * s)], z + .09, c)
    for dx, dy, r in ((-.27, .68, .09), (.06, .84, .11), (.33, .64, .07)):
        sheet([circle(x + dx * s, y + dy * s, r * s, 32)], z + .15, WHITE)


def parasol(x, y, r, z, c=RED):
    for q in range(8):
        a, b = q * math.pi / 4, (q + 1) * math.pi / 4
        sheet([[(x, y)] + [(x + r * math.cos(a + (b - a) * t / 12), y + r * math.sin(a + (b - a) * t / 12)) for t in range(13)]], z + q * .001, c if q % 2 else WHITE)
    sheet([circle(x, y, r * .1, 32)], z + .08, GOLD)


def balloon(x, y, s, z, c=RED):
    for i, k in enumerate((c, WHITE, c)):
        sheet([[(x + (.82 - i * .28) * s * math.cos(t / 60 * math.tau), y + .92 * s * math.sin(t / 60 * math.tau)) for t in range(60)]], z + i * .05, k)
    for dx in (-.16, .16):
        sheet([line(x + dx * s, y - .85 * s, x + dx * .9 * s, y - 1.2 * s, .025)], z, DARKWOOD)
    sheet([soft(rect(x - .22 * s, y - 1.45 * s, x + .22 * s, y - 1.13 * s), .06)], z + .05, WOOD)


def tent(x, y, s, z, c):
    sheet([soft([(x - 1.05 * s, y - .05), (x + 1.05 * s, y - .05), (x, y + 1.35 * s)], .05)], z, c)
    sheet([soft([(x - .36 * s, y - .05), (x + .36 * s, y - .05), (x, y + .92 * s)], .04)], z + .05, GOLD, lit=True)
    sheet([[(x, y + .95 * s), (x - .42 * s, y - .05), (x - .17 * s, y - .05)]], z + .1, c)


def string(x0, y0, x1, y1, sag, z):
    pts = [(x0 + (x1 - x0) * t / 30, y0 + (y1 - y0) * t / 30 - sag * 4 * (t / 30) * (1 - t / 30)) for t in range(31)]
    sheet([band(pts, .035)], z, DARKWOOD)
    return pts


def burst(x, y, r, z, c, rays=12):
    for i in range(rays):
        a = i / rays * math.tau
        sheet([soft(line(x + r * .28 * math.cos(a), y + r * .28 * math.sin(a), x + r * (.74 + .12 * (i % 2)) * math.cos(a), y + r * (.74 + .12 * (i % 2)) * math.sin(a), .075 * r), .03 * r)], z, c, lit=True)
        sheet([circle(x + r * (.9 + .12 * (i % 2)) * math.cos(a), y + r * (.9 + .12 * (i % 2)) * math.sin(a), .05 * r, 20)], z, GOLD, lit=True)


def cactus(x, y, s, z):
    for pts in ([(x, y - .1), (x, y + 1.35 * s)], [(x, y + .5 * s), (x - .42 * s, y + .5 * s), (x - .42 * s, y + .95 * s)], [(x, y + .7 * s), (x + .4 * s, y + .7 * s), (x + .4 * s, y + 1.1 * s)]):
        sheet([soft(band(pts, .24 * s), .1 * s)], z, '#4f9f63')
    flower(x, y + 1.38 * s, .14 * s, z + .05, '#f0929b')


# --- Places -------------------------------------------------------------------------------------
# W is half the width: 4 for a card, 8 for a stage. What lies further out than 4 is seen on the stage only.

def avatar(W):  # a street
    sky(W, '#bfe4f2'); sunny(-2.7, 1.9, .5); clouds((1.2, 2.3, .42), (3.5, 1.5, .4), (-5.6, 1.5, .55), (6.3, 2.2, .6))
    land(-3, -1.6, 4, 1.3, '#a5d9b4', .46); land(3.5, -1.7, 4.2, 1.5, '#8fcfa4', .52); ground(W, -1.55, '#86cf7a', .7)
    for i, (x, s) in enumerate(((-3.3, 1.05), (-2.05, .85), (2.2, .9), (3.4, 1.1), (-4.9, .95), (-6.3, 1.15), (5.0, .9), (6.4, 1.1))): house(x, -1.5, s, .78 + i * .004, (WHITE, CREAM, '#fcd3d2', '#d8f0f7')[i % 4], (RED, TEAL, '#ea843a', '#5b7fc4')[i % 4])
    ground(W, -2.25, '#f5e2b8', 1.0, .06); ground(W, -2.75, '#63b04e', 1.15, .08, .7, 2)
    for x in (-.9, .9, -7.4, 7.4): tree(x, -2.65, .75, 1.2)


def back_top(W):  # up the mountain
    sky(W, '#d8f0f7'); clouds((-2.6, 1.9, .5), (.3, 2.4, .36), (-6.1, .9, .6), (6.6, 1.9, .5))
    peaks(W, -1.2, [(-6.6, .9), (-5, -.4), (-3, .7), (-1.4, -.6), (.4, .2), (2.5, 2.35), (4.5, -.3), (6.4, 1.2)], .5, '#9fc6d8', [((2.5, 2.25), .62), ((6.4, 1.1), .4), ((-6.6, .8), .4)])
    sheet([rect(2.47, 2.2, 2.53, 2.95)], .58, DARKWOOD); sheet([soft([(2.53, 2.93), (3.1, 2.72), (2.53, 2.52)], .03)], .6, RED)
    land(-2.5, -2.2, 4.6, 1.5, '#86c96b', .72); land(3, -2.5, 4.6, 1.3, '#63b04e', .9)
    for i in range(9): sheet([circle(3.4 - abs((i % 4) - 2) * .42, -1.9 + i * .36, .07, 24)], .96 if i < 3 else .6, WHITE)
    for x, y, s in ((-3.3, -1.5, .8), (-2.5, -1.25, .6), (-6.4, -1.9, .9), (6.2, -1.7, .8)): pine(x, y, s, .8)


def background(W):  # fields seen from above
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#f5e2b8')
    tones = ('#a5d98d', '#ffda74', '#63b07a', '#fdc088', '#86cf7a', '#d3edb9', '#4f9f63')
    def at(i, j):
        random.seed(i * 31 + j * 7)
        return i * 1.75 + .25 * j + random.uniform(-.2, .2), j * 1.45 + .18 * i + random.uniform(-.16, .16)
    n = int(W / 1.75) + 3
    for i in range(-n, n):
        for j in range(-5, 5):
            a, b, c, d = at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)
            m = ((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)
            q = [(m[0] + (x - m[0]) * .93, m[1] + (y - m[1]) * .92) for x, y in (a, b, c, d)]
            z = .12 + ((i * 3 + j * 5) % 4) * .05
            sheet([soft(q, .22)], z, tones[(i * 2 + j * 3) % 7])
            if (i + j * 2) % 3 == 0:
                for k in range(3): sheet([circle(m[0] - .45 + k * .45, m[1] + .1 * (k % 2), .17, 40)], z + .12, '#3f9a77')


def badge(W):  # flags for a feast
    sky(W, '#ffe7cf'); clouds((-3, .2, .4), (3.2, -.1, .42), (-6.4, .6, .5), (6.5, .4, .5))
    tones = (RED, GOLD, TEAL, '#f8a6b2', '#5b9fd6')
    for (y, sag, z) in ((2.9, .75, .5), (2.15, .95, .7)):
        for x0 in range(-9, 9, 6):
            pts = string(x0, y, x0 + 6, y, sag, z)
            for k in range(2, 30, 4):
                x, yy = pts[k]; sheet([soft([(x - .24, yy), (x + .24, yy), (x, yy - .55)], .03)], z + .05, tones[(k // 4 + x0) % 5])
    land(-2.6, -2.3, 4.6, 1.2, '#aedd8f', .5); land(3.2, -2.5, 4.6, 1.3, '#86c96b', .66); ground(W, -2.6, '#63b04e', .84)
    for x in (-3.3, 3.4, -6.6, 6.8): tree(x, -2.35, .8, .9)


def button(W):  # sunrise
    sky(W, '#ffeccb'); sunny(0, .1, 1.1); clouds((-2.9, 1.75, .5), (3.0, 1.3, .4), (-5.6, .9, .62), (5.4, 2.0, .6), (7.2, .5, .42))
    land(-6.4, -1.6, 2.6, 1.4, '#7fc58f', .46); tree(-6.8, -.6, .7, .5); pine(-5.9, -.5, .6, .5)
    sea(W, (-1.25, -1.75, -2.2, -2.65)); boat(5.4, -1.45, .8, .62)


def calendar(W):  # the beach
    sky(W, '#cdeef0'); sea(W, (1.2, .7, .2), SEA, .3, .2); ground(W, -.5, '#fff3d6', .8, .12, .8, 1); ground(W, -.75, '#ffdf9a', .92, .13, .8, 1.15)
    parasol(3.0, 2.0, 1.35, 1.15); parasol(-6.2, -1.3, 1.25, 1.15, '#5b9fd6')
    star(-3.2, -2.3, .42, 1.0, '#f5896e', .3, lit=False)
    for x, y, r, c in ((-2.5, -2.6, .16, WHITE), (3.3, -2.4, .2, '#f8b4b7'), (6.9, -2.2, .2, WHITE), (-4.6, -2.5, .17, '#f8b4b7')): sheet([circle(x, y, r, 40)], 1.0, c)
    for i in range(5): sheet([soft(turned(rect(-.17 + i * .34 - .85, -.95, .17 + i * .34 - .85, .95), 6.1, -1.5, 16), .02)], 1.0 + (i % 2) * .004, (WHITE, TEAL)[i % 2])


def card(W):  # a picnic
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#a5d98d')
    for k, (x, y, r) in enumerate(((-3.6, 2.5, 1.5), (3.9, -2.6, 1.6), (-6.8, -2.2, 1.9), (6.9, 2.3, 1.8))): sheet([blob(x, y, r, r * .8, k)], .08, '#86cf7a')
    sheet([soft(turned(rect(-2.75, -2.05, 2.75, 2.05), 0, 0, -8), .1)], .16, WHITE)
    for i in range(8):
        for j in range(6):
            if (i + j) % 2 == 0: sheet([turned(rect(-2.67 + i * .668, -1.97 + j * .657, -2.67 + (i + 1) * .668, -1.97 + (j + 1) * .657), 0, 0, -8)], .2, '#f0929b', .008)
    for k, (x, y) in enumerate(((-3.35, -1.8), (3.3, 1.9), (-3.5, .5), (3.6, .2), (-5.4, 1.6), (5.3, -1.4), (-6.9, .4), (7.1, -.2), (-5.2, -2.4), (5.6, 2.2))): flower(x, y, .34 + .06 * (k % 3), .3, ('#fffaf0', '#f8a6b2', '#ffda74')[k % 3], ('#ffcf4d', '#fffaf0', '#ea843a')[k % 3], rot=k)
    for x, y, c in ((-2.5, 2.3, RED), (-2.0, 2.55, '#86c96b')): sheet([circle(x, y, .27, 48)], .36, c); leaf(x, y + .2, .24, 50, .44, '#4f9f63')


def carousel(W):  # the big wheel
    sky(W, '#dcd3f3'); clouds((-3.3, 2.3, .4), (3.5, 2.2, .36), (-6.1, 1.2, .6), (6.3, 1.5, .55)); land(-3.6, -1.9, 4, 1.2, '#b7a3dd', .3); land(3.8, -2, 4.2, 1.5, '#a58dd2', .36)
    for dx in (-1.3, 1.3): sheet([line(dx, -2.7, 0, .25, .13)], .44, WOOD)
    sheet(ring(0, .25, 2.5, .13), .5, WHITE); sheet(ring(0, .25, 1.55, .08), .5, WHITE)
    for i in range(6): a = i / 6 * math.pi; sheet([line(-2.42 * math.cos(a), .25 - 2.42 * math.sin(a), 2.42 * math.cos(a), .25 + 2.42 * math.sin(a), .07)], .48, WHITE)
    for i in range(12):
        a = i / 12 * math.tau; x, y = 2.5 * math.cos(a), .25 + 2.5 * math.sin(a); c = (RED, GOLD, TEAL, '#f8a6b2')[i % 4]
        sheet([soft([(x - .3, y), (x + .3, y), (x + .22, y - .4), (x - .22, y - .4)], .1)], .62, c); sheet([soft([(x - .34, y - .02), (x + .34, y - .02), (x, y + .25)], .04)], .67, WHITE)
    ground(W, -2.45, '#86c96b', .8)
    for x in (-3.4, 3.4, -5.3, 6.9): tree(x, -2.35, .85, .88)
    tent(-6.8, -2.4, .9, .86, RED); tent(5.4, -2.4, .9, .86, TEAL)


def checkbox(W):  # between the leaves
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#eef8dc'); tones = ('#86c96b', '#4f9f63', '#aedd8f', '#3f9a77'); e = W + .3
    for (x, y), ds in (((-e, -3.3), (12, 34, 56, 78)), ((e, 3.3), (192, 214, 236, 258)), ((-e, 3.3), (-20, -45, -70)), ((e, -3.3), (160, 135, 110))):
        for k, d in enumerate(ds): leaf(x, y, (3.0 if W < 5 else 3.9) - .25 * (k % 2), d, .2 + k * .11, tones[k % 4])
    if W > 5:
        for x, y, ds in ((-4.4, 3.5, (-60, -90, -118)), (4.3, 3.5, (-64, -92, -120)), (-4.2, -3.5, (62, 92, 118)), (4.5, -3.5, (60, 88, 116))):
            for k, d in enumerate(ds): leaf(x, y, 2.3, d, .24 + k * .1, tones[(k + 1) % 4])


def code_block(W):  # a cave of crystals
    tones = ['#6d5aa8', '#57478f', '#433776', '#31295c', '#221d45']
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, tones[0]); big = rect(-W - 1, -H - 1, W + 1, H + 1)
    for k, c in enumerate(tones[1:]): sheet([big, blob(0, .1, (W - 1.6) + k * .42, 1.9 + k * .34, k * 1.3, 200)[::-1]], .2 * (k + 1), c, .03)
    for i, (x, y, s, d) in enumerate(((-3.3, -2.9, 1.3, 14), (-2.6, -3.0, .9, -10), (-3.8, -2.9, .8, 30), (3.2, -3.0, 1.25, -14), (2.5, -3.0, .8, 10), (3.8, -2.9, .9, -32), (-5.6, -3, 1.4, 6), (5.9, -3, 1.5, -6), (-6.5, -3, .9, 22), (6.7, -3, .9, -20), (1.2, 3.2, .8, 176), (-1.6, 3.2, 1.0, 184), (-5, 3.2, 1, 180), (5, 3.2, 1.1, 178))):
        c, l = (('#7fe0d3', '#c9f6ef'), ('#f8a6d0', '#ffdcef'), ('#ffd66e', '#fff0c0'))[i % 3]
        sheet([turned([(-.26 * s, 0), (.26 * s, 0), (.3 * s, 1.0 * s), (0, 1.5 * s), (-.3 * s, 1.0 * s)], x, y, d)], 1.0, c, lit=True); sheet([turned([(-.26 * s, 0), (-.02 * s, 0), (0, 1.5 * s), (-.3 * s, 1.0 * s)], x, y, d)], 1.05, l, lit=True)


def collapse(W):  # a camp
    sky(W, '#ffdcb5'); sunny(-2.5, 1.5, .62, ('#ffd09b', '#ffbf7c', '#ffab5e')); clouds((2.6, 2.1, .46), (6.1, 1.4, .5), (-6.3, 2.2, .5))
    land(3, -1.5, 4.5, 1.8, '#9dbf8c', .46); land(-3.5, -1.7, 4.4, 1.3, '#86b27a', .56)
    for x, s in ((-3.6, .9), (-2.9, .7), (3.6, 1.0), (2.9, .75), (-5.2, 1), (-6.9, .8), (5.5, .9), (7.2, 1.1)): pine(x, -1.45, s, .7)
    ground(W, -1.75, '#6fa85f', .86); tent(-2.6, -2.45, 1.05, .98, TEAL); tent(2.8, -2.5, .95, .98, RED); tent(6.4, -2.4, 1, .98, GOLD); ground(W, -2.6, '#4f9f63', 1.25, .07, .9)


def count_up(W):  # everything grows
    sky(W, '#e6f5fb'); clouds((-2.9, 1.9, .5), (2.9, 2.3, .4), (-6.2, 2.2, .5), (6.2, 1.5, .55)); land(0, -2.2, 6, 1.0, '#c9ecb4', .4); land(-5, -2.4, 4, 1.2, '#b7e2a0', .36); land(6, -2.4, 4, 1.5, '#b7e2a0', .36)
    tones = (('#f0929b', GOLD), ('#ffda74', '#ea843a'), (RED, GOLD), ('#ac8ed6', WHITE), ('#5b9fd6', WHITE))
    n = int(W / .8)
    for i in range(-n, n + 1):
        if abs(i) < 2: top = -2.0 + .1 * i
        else: top = -2.05 + (i + 5) % 5 * .22 + (1.0 if i > 2 else .35)
        flower(i * .8, top, .36, .6 + (i % 2) * .06, *tones[i % 5], stem=top + 3.3, rot=i)
    ground(W, -2.65, '#63b04e', .8, .08, .9)


def countdown(W):  # fireworks
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#2f3a70')
    for x, y, r, c in ((-2.9, 1.5, 1.15, '#ff8f7a'), (2.8, 1.9, .95, '#7fe0d3'), (.2, 2.5, .6, '#ffd66e'), (3.4, -.3, .55, '#f8a6d0'), (-3.5, -.6, .5, '#ffd66e'), (-5.9, 1.9, 1.1, '#f8a6d0'), (6.1, 1.2, 1.25, '#ff8f7a'), (-6.8, -.3, .6, '#7fe0d3')): burst(x, y, r, .2, c)
    land(-3, -2.3, 4.4, 1.2, '#28315f', .4); land(3.4, -2.4, 4.6, 1.4, '#232b55', .5); ground(W, -2.35, '#1d244a', .7)
    for x, s in ((-3.2, .7), (-2.4, .55), (2.6, .6), (3.4, .75), (-5.4, .7), (5.6, .7), (6.9, .6)): house(x, -2.4, s, .78, '#4a5690', '#39447a')


def cursor(W):  # a treasure map
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#f2dfb4')
    for i in range(-int(W / 2), int(W / 2) + 1): sheet([rect(i * 2 - .012, -4, i * 2 + .012, 4)], .03, '#dcc48e', .004)
    for j in (-2, 0, 2): sheet([rect(-W - 1, j - .012, W + 1, j + .012)], .03, '#dcc48e', .004)
    for k, (x, y, rx, ry) in enumerate(((-3.3, -1.9, 1.5, 1.1), (3.2, 1.9, 1.5, 1.05), (-6.3, 1.6, 1.5, 1.3), (6.4, -1.5, 1.6, 1.4))):
        sheet([blob(x, y, rx * 1.16, ry * 1.18, k)], .1, '#a6e6dc'); sheet([blob(x, y, rx, ry, k)], .2, '#ffdf9a'); sheet([blob(x, y, rx * .74, ry * .72, k)], .3, '#86cf7a')
    pine(-3.5, -2.1, .55, .4); pine(-3.0, -2.3, .45, .4); peaks_at(3.2, 1.6, .8, .4); palm(-6.3, 1.1, .7, .4); palm(6.5, -2, .7, .4)
    path = [(-2.2 + t * .42, -1.9 - .5 * math.sin(t * .55)) for t in range(11)]
    for a, b in zip(path[::1], path[1:]): sheet([line(a[0], a[1], a[0] + (b[0] - a[0]) * .55, a[1] + (b[1] - a[1]) * .55, .09)], .2, RED)
    for d in (45, 135): sheet([soft(turned(rect(-.38, -.085, .38, .085), 2.75, -1.75, d), .03)], .25 + d / 9000, RED)
    sheet([circle(-3.2, 2.0, .72)], .14, WHITE)
    for i in range(4): sheet([turned([(0, .66), (.13, 0), (-.13, 0)], -3.2, 2.0, i * 90)], .22, RED if i == 0 else '#794f27')


def peaks_at(x, y, s, z):
    for dx, k in ((-.42, .8), (.3, 1.0)): sheet([soft([(x + dx * s - .55 * s * k, y), (x + dx * s + .55 * s * k, y), (x + dx * s, y + .95 * s * k)], .05)], z + k * .05, '#a083cf')


def date_picker(W):  # cherry blossom
    sky(W, '#fdeef1'); sunny(.4, .3, .8, ('#fde0e0', '#fbd2d3', '#f8c3c6')); land(-3.5, -2.3, 4.5, 1.0, '#d3edb9', .4); land(3.5, -2.5, 4.8, 1.2, '#bfe3a6', .5)
    for s in (-1, 1):
        for off in ((0,) if W < 5 else (0, 3.9)):
            x = s * (4.3 + off); sheet([band([(x, 2.9 - off * .1), (x - s * .8, 2.45), (x - s * 1.7, 2.3), (x - s * 2.5, 1.9)], .15)], .5, DARKWOOD); sheet([band([(x - s * .8, 2.45), (x - s * 1.2, 1.7), (x - s * 1.25, 1.1)], .1)], .5, DARKWOOD)
            for i, (dx, dy, r) in enumerate(((.3, 2.7, .55), (.9, 2.75, .48), (1.5, 2.5, .5), (2.1, 2.2, .44), (2.6, 1.8, .34), (.9, 1.95, .44), (1.25, 1.3, .4), (1.6, 1.95, .3))): sheet([circle(x - s * dx, dy, r, 64)], .6 + (i % 3) * .07, ('#f8b4b7', '#fcd3d2', '#f0a3ab')[i % 3])
    for i in range(int(W * 5)): a = random.uniform(-W, W); leaf(a, random.uniform(-2.3, 1.2), .2, random.uniform(0, 360), .7, '#f5a9b4', .34)
    ground(W, -2.6, '#86c96b', .8, .08, .8)


def divider(W):  # the river
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#6fd5c8')
    def bank(y, a, ph, up, c, z):
        pts = [(-W - 1 + 2 * (W + 1) * i / 300, y + a * math.sin((-W - 1 + 2 * (W + 1) * i / 300) * .75 + ph)) for i in range(301)]
        sheet([pts + [(W + 1, 4 * up), (-W - 1, 4 * up)]], z, c)
    bank(.1, .3, 0, 1, '#a6e6dc', .12); bank(-.1, .3, .2, -1, '#a6e6dc', .12); sheet([band([(x / 10, .3 * math.sin(x / 10 * .75 + .1)) for x in range(-int(W * 10) - 10, int(W * 10) + 11)], .5)], .2, '#35c2b3')
    bank(1.0, .28, .1, 1, '#ffdf9a', .36); bank(-1.0, .28, .25, -1, '#ffdf9a', .36); bank(1.3, .28, .2, 1, '#86cf7a', .5); bank(-1.35, .28, .3, -1, '#63b07a', .5)
    for x, y, s in ((-3.2, 1.75, .75), (-2.3, 1.95, .6), (2.9, 1.7, .8), (3.6, 1.95, .6), (-5.9, 1.9, .8), (6.6, 1.8, .7), (-3.5, -2.8, .8), (3.3, -2.8, .7), (5.2, -2.8, .8)): tree(x, y, s, .6)
    for x, y in ((-2.4, -2.7), (2.5, -2.8), (-6.3, -2.7), (6.9, -2.6)): pine(x, y, .7, .6)


def drawer(W):  # the harbour
    sky(W, '#d8eef2'); clouds((-2.7, 2.1, .5), (2.4, 2.4, .4), (-6, 1.5, .6), (6.3, 2.1, .55)); land(-5, -.85, 3.6, 1.5, '#a4d8bd', .36); land(5.5, -.85, 4, 1.9, '#8fcaa8', .4); sea(W, (-.6, -1.15, -1.75), SEA, .5); boat(-3.0, -.95, .8, .6); boat(-6.2, -1.1, 1.0, .8)
    for x in (.4, 1.9, 3.4, 4.9, 6.4, 7.9):
        if x < W: sheet([rect(x - .12, -3.5, x + .12, -1.75)], 1.0, DARKWOOD)
    sheet([rect(-.1, -2.25, W + 1, -1.95)], 1.1, WOOD); sheet([rect(-.25, -2.02, W + 1, -1.88)], 1.2, '#e09a5f')
    for x, y, c in ((3.3, -1.88, '#e09a5f'), (2.55, -1.88, WOOD), (3.0, -1.2, '#f0b27a'), (6.2, -1.88, WOOD), (6.95, -1.88, '#e09a5f')): sheet([soft(rect(x - .34, y, x + .34, y + .66), .04)], 1.24, c); sheet([line(x - .27, y + .08, x + .27, y + .58, .07)], 1.29, DARKWOOD)
    sheet([wave(W + 1, -2.6, .12, 1.1, 1, 4)], 1.36, '#16a598')


def footer(W):  # the bottom of the sea
    for k, (y, c) in enumerate(((3.9, '#a6e6dc'), (2.0, '#7fd9cd'), (.9, '#54c7ba'), (-.2, '#31b0a3'), (-1.2, '#1d9489'))): sheet([wave(W + 1, y, .14, .9 - k * .08, k * 1.5, 4)], k * .1, c)
    for x, y, s, c, f in ((-2.9, 1.3, .75, '#ffb25e', 1), (2.9, .9, .65, '#f8a6b2', -1), (3.3, 2.1, .45, GOLD, -1), (-5.9, .2, .9, RED, 1), (6.2, 1.6, .8, '#ffb25e', -1)): fish(x, y, s, .55, c, f)
    for i in range(int(W * 3)): sheet([circle(random.uniform(-W, W), random.uniform(-1.2, 2.8), random.uniform(.04, .1), 24)], .5, '#dff8f4')
    ground(W, -2.35, '#ffdf9a', .6, .12, .8)
    for i, x in enumerate((-3.7, -3.3, -2.8, 2.7, 3.2, 3.7, -6.9, -6.4, -5.3, 5.2, 5.8, 7.1)): weed(x, -2.9, 1.2 + .35 * (i % 3), .7 + (i % 2) * .08, ('#3f9a77', '#63b07a')[i % 2], i)
    star(-1.6, -2.65, .3, .75, '#f5896e', .4, lit=False); sheet([circle(1.7, -2.7, .17, 32)], .75, WHITE)


def form(W):  # the vegetable garden
    sky(W, '#dff2f7'); clouds((-2.5, 2.3, .42), (2.7, 2.1, .48), (-6.3, 1.9, .5), (6.2, 2.3, .5)); land(-2, .2, 5, 1.0, '#c3e6ab', .32); land(4.5, .1, 4.5, 1.2, '#aedd8f', .36)
    for i in range(-int(W / .62) - 1, int(W / .62) + 2): x = i * .62; sheet([soft([(x - .22, -.4), (x + .22, -.4), (x + .22, 1.02), (x, 1.3), (x - .22, 1.02)], .03)], .5, WHITE)
    for y in (.1, .65): sheet([rect(-W - 1, y, W + 1, y + .15)], .46, CREAM)
    for r, y in enumerate((-.35, -1.25, -2.2)):
        ground(W, y, ('#a06a42', '#8b5836', '#74472b')[r], .6 + r * .2, .05, 1.2, r)
        for i in range(-int(W / .95), int(W / .95) + 1):
            x = i * .95 + .3 * (r % 2)
            if r == 1: sheet([circle(x, y - .02, .25, 40)], .66 + r * .2, '#86c96b'); sheet([circle(x, y, .14, 32)], .72 + r * .2, '#c9ecb4')
            else:
                for d in (62, 90, 118): leaf(x, y - .1, .5, d, .66 + r * .2, '#63b04e', .2)
                if r == 2: sheet([soft([(x - .15, y - .08), (x + .15, y - .08), (x, y - .6)], .05)], .7 + r * .2, '#ea843a')


def image(W):  # sunflowers
    sky(W, '#bfe4f2'); sunny(2.5, 1.9, .46, ('#fff0c4', '#ffe08a', '#ffc94f')); clouds((-2.6, 2.0, .55), (.3, 2.5, .3), (-6.2, 1.6, .5), (6.3, 1.8, .6)); land(-3, -1.2, 4.6, 1.6, '#aedd8f', .4); land(3.4, -1.4, 4.6, 1.4, '#86c96b', .5); house(-2.6, .25, .6, .46)
    ground(W, -1.5, '#63b04e', .66)
    for i in range(-int(W / .72), int(W / .72) + 1):
        y = -1.95 + .18 * (i % 3) + (.55 if abs(i) in (4, 5) else 0)
        for k in range(12): a = k / 12 * math.tau; leaf(i * .72, y, .44, math.degrees(a), .8 + (i % 2) * .1, GOLD, .22)
        sheet([circle(i * .72, y, .2, 48)], .9 + (i % 2) * .1, '#8b5836')
    for i in range(-int(W / .8), int(W / .8) + 1): leaf(i * .8, -3.1, .8, 60 + (i % 3) * 30, 1.1, '#3f9a77', .25)


def input_(W):  # the pond
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#63b07a'); e = W - .35
    sheet([blob(0, 0, e * 1.1, 2.9, 1, 200)], .08, '#ffdf9a'); sheet([blob(0, 0, e * 1.05, 2.7, 1, 200)], .16, '#8fdcd8'); sheet([blob(0, -.05, e * .85, 2.1, 1.4, 200)], .22, '#74cfcc')
    for i, (x, y, r) in enumerate(((-2.7, 1.7, .62), (-3.2, -1.3, .5), (2.9, -1.6, .68), (2.3, 1.95, .42), (-1.9, -2.05, .4), (-5.6, .9, .8), (5.5, 1.1, .75), (-5.2, -1.6, .5), (5.9, -1.1, .5))):
        sheet([[(x, y)] + [(x + r * math.cos(t / 40 * 5.5 + i), y + r * math.sin(t / 40 * 5.5 + i)) for t in range(41)]], .34, ('#4f9f63', '#63b04e')[i % 2])
        if i % 3 == 0: flower(x + .1, y + .1, .32, .46, '#f8b4b7', GOLD, 7)
    fish(.3, 1.9, .6, .3, '#ff9f5e'); fish(.9, -2.0, .5, .3, WHITE, -1); fish(-4.2, -.2, .7, .3, '#ff9f5e', -1); fish(4.3, .1, .6, .3, RED)
    for x in (-3.8, -3.55, 3.7, 3.45, -7.5, -7.2, 7.4, 7.1): sheet([line(x, -3.2, x * 1.01, -1.6 - .3 * (abs(x) % 1), .05)], .5, '#3f9a77'); sheet([soft(rect(x * 1.01 - .09, -1.75 - .3 * (abs(x) % 1), x * 1.01 + .09, -1.25 - .3 * (abs(x) % 1)), .08)], .55, '#8b5836')


def loading(W):  # the windmill
    sky(W, '#e3f1fb'); clouds((-2.8, 1.9, .55), (.4, 2.5, .34), (-6.2, 2.1, .5), (6.9, 1.4, .5)); land(-3.5, -1.7, 4.6, 1.1, '#c3e6ab', .4); land(3.4, -1.8, 4.6, 1.5, '#aedd8f', .48)
    def mill(x, y, s):
        sheet([soft([(x - .5 * s, y), (x + .5 * s, y), (x + .3 * s, y + 1.9 * s), (x - .3 * s, y + 1.9 * s)], .04)], .6, WHITE); sheet([soft([(x - .42 * s, y + 1.85 * s), (x + .42 * s, y + 1.85 * s), (x, y + 2.35 * s)], .05)], .66, RED); sheet([soft(rect(x - .14 * s, y, x + .14 * s, y + .48 * s), .1 * s)], .65, '#794f27')
        for i in range(4): sheet([turned([(-.05 * s, .1 * s), (.05 * s, .1 * s), (.05 * s, .4 * s), (.32 * s, .4 * s), (.32 * s, 1.4 * s), (-.05 * s, 1.4 * s)], x, y + 1.75 * s, 22 + i * 90)], .76, CREAM)
        sheet([circle(x, y + 1.75 * s, .12 * s, 32)], .84, WOOD)
    mill(2.9, -1.2, 1.2); mill(-5.9, -1.6, 1.1)
    for r, (y, c) in enumerate(((-1.75, '#86c96b'), (-2.3, '#63b04e'), (-2.85, '#4f9f63'))):
        ground(W, y, c, .9 + r * .16, .05, .9, r)
        for i in range(-int(W / .5), int(W / .5) + 1): x = i * .5 + .25 * (r % 2); sheet([soft([(x - .13, y + .1), (x + .13, y + .1), (x + .16, y + .38), (x, y + .28), (x - .16, y + .38)], .03)], .96 + r * .16, (RED, GOLD, '#f8a6b2')[(i + r) % 3])


def modal(W):  # the theatre
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#ffe7b8'); sunny(0, .3, .95); clouds((-1.7, 1.6, .36), (1.8, 1.2, .36)); sea(W, (-1.3, -1.6), SEA[1:], .42)
    sheet([rect(-W - 1, -4, W + 1, -2.05)], .8, WOOD); sheet([rect(-W - 1, -2.15, W + 1, -1.95)], .88, '#e09a5f')
    for i in range(-int(W / 1.1) - 1, int(W / 1.1) + 2): sheet([rect(i * 1.1 - .015, -4, i * 1.1 + .015, -2.15)], .84, DARKWOOD, .004)
    inner = 2.75 if W < 5 else 5.2
    for s in (-1, 1):
        for k in range(int((W + .6 - inner) / .42) + 1):
            x = s * (inner + k * .42); sheet([soft([(x - .27, 3.4), (x + .27, 3.4), (x + .27 - s * .0, -2.35), (x - .27, -2.35)], .12)], 1.0 + k % 2 * .07, ('#d9503f', RED)[k % 2])
        sheet([soft(rect(s * inner - .34, -.55, s * inner + .34, -.35), .05)], 1.2, GOLD)
    n = int(W / .95) + 1
    for i in range(-n, n + 1): sheet([[(i * .95 - .52, 3.5), (i * .95 + .52, 3.5), (i * .95 + .52, 2.55)] + [(i * .95 + .52 * math.cos(t / 16 * math.pi), 2.55 - .42 * math.sin(t / 16 * math.pi)) for t in range(17)]], 1.24 + (i % 2) * .04, ('#c94434', RED)[i % 2]); sheet([circle(i * .95, 2.13, .07, 24)], 1.34, GOLD)


def no_data(W):  # nobody lives here
    sky(W, '#ffe9c9'); sunny(2.7, 1.8, .46); clouds((-2.8, 2.1, .4), (-6.3, 1.7, .46), (6.4, 2.2, .4)); land(-3.2, -1.6, 4.4, 1.3, '#fbd79a', .4); land(3.6, -1.7, 4.8, 1.1, '#f5c983', .5); land(-.5, -2.5, 6, 1.0, '#eeb968', .66)
    cactus(-3.1, -1.7, 1.05, .76); cactus(3.35, -2.0, .8, .76); cactus(-6.3, -1.9, 1.2, .76); cactus(6.3, -1.8, 1.0, .76)
    ground(W, -2.7, '#dfa24f', .9, .1, .7)
    for x, r in ((-1.9, .2), (2.0, .26), (5.2, .24), (-4.7, .3)): sheet([blob(x, -2.55, r * 1.3, r, x)], .96, '#c98b4a')


def notification(W):  # the post comes
    sky(W, '#d5eef8'); clouds((-2.7, 2.0, .52), (.8, 2.45, .34), (5.6, 2.0, .6), (-6.3, 1.2, .5)); land(-3.4, -2.0, 4.4, 1.2, '#aedd8f', .42); land(3.2, -2.2, 4.4, 1.5, '#86c96b', .54)
    def box(x, y, s):
        sheet([rect(x - .08 * s, y - .1, x + .08 * s, y + 1.05 * s)], .66, DARKWOOD); sheet([soft(rect(x - .62 * s, y + 1.0 * s, x + .62 * s, y + 1.75 * s), .24 * s)], .74, RED); sheet([soft(rect(x - .4 * s, y + 1.3 * s, x + .2 * s, y + 1.42 * s), .03)], .8, '#8a2f26')
        sheet([soft(turned(rect(-.34 * s, -.22 * s, .34 * s, .22 * s), x - .1 * s, y + 1.52 * s, 12), .02)], .84, WHITE); sheet([rect(x + .5 * s, y + 1.5 * s, x + .58 * s, y + 2.15 * s)], .7, DARKWOOD); sheet([soft(rect(x + .5 * s, y + 1.9 * s, x + .9 * s, y + 2.15 * s), .03)], .78, GOLD)
    box(3.0, -1.35, .85); box(-6.2, -1.7, 1.0)
    for x, y in ((-3.1, .9), (-1.7, 1.55)): gull(x, y, .42, .6)
    gull(6.4, .6, .5, .6)
    for x, y, d in ((-3.2, -.2, 14), (1.9, 1.75, -12), (-4.9, 1.9, 10)): sheet([soft(turned(rect(-.36, -.24, .36, .24), x, y, d), .03)], .62, WHITE); sheet([turned([(-.34, .22), (.34, .22), (0, -.05)], x, y, d)], .67, '#fcd3d2')
    ground(W, -2.5, '#63b04e', .9, .1, .7)
    for i, x in enumerate((-3.5, -2.8, -2.0, 1.8, -5.0, 5.3, 6.4)): flower(x, -2.15, .22, .96, (WHITE, '#ffda74', '#f8a6b2')[i % 3], stem=.5)


def pagination(W):  # stepping stones
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#7fd9cd')
    for k, (y, c) in enumerate(((1.0, '#a6e6dc'), (-.3, '#6fd5c8'), (-1.3, '#54c7ba'))): sheet([band([(x / 10, y + .18 * math.sin(x / 10 * 1.1 + k)) for x in range(-int(W * 10) - 10, int(W * 10) + 11)], .28)], .08, c)
    for (y, up) in ((2.05, 1), (-2.15, -1)):
        for j, c in enumerate(('#ffdf9a', '#86cf7a')): yy = y + up * j * .28; sheet([[(-W - 1 + (2 * W + 2) * i / 200, yy + .14 * math.sin(i * .12 + j)) for i in range(201)] + [(W + 1, 4 * up), (-W - 1, 4 * up)]], .2 + j * .14, c)
    for i in range(-int(W / 1.15), int(W / 1.15) + 1): sheet([blob(i * 1.15, -1.25 + .16 * (i % 2), .44, .31, i)], .22, '#b9b2a6'); sheet([blob(i * 1.15 - .03, -1.2 + .16 * (i % 2), .35, .23, i)], .29, '#d8d2c6')
    for i, (x, y) in enumerate(((-3.3, 2.65), (3.2, 2.6), (-2.2, -2.65), (2.9, -2.7), (-6, 2.6), (6.3, 2.65), (5.6, -2.7), (-5.4, -2.7))): flower(x, y, .3, .5, (WHITE, '#f8a6b2', '#ffda74')[i % 3])
    for x, y in ((-2.5, 2.35), (2.3, 2.4), (-3.5, -2.95), (6.9, -2.9), (-7, 2.3)): leaf(x, y, .6, 70, .46, '#4f9f63'); leaf(x, y, .5, 115, .46, '#63b07a')


def progress(W):  # the crossing
    sky(W, '#e3f6ef'); clouds((2.6, 1.9, .55), (-2.9, 2.2, .4), (-6, 1.6, .55), (5.4, 2.3, .4)); land(6.6, -1.2, 2.6, 1.5, '#7fc58f', .26); lighthouse(6.5, .2, .55, .3); land(-7.4, -1.2, 2.2, 1.1, '#a4d8bd', .24)
    sea(W, (-.9, -1.4, -1.95, -2.5), SEA, .34, 1); boat(-2.3, -1.3, .95, .58)


def radio(W):  # mushrooms in the wood
    sky(W, '#d5ead0')
    for i in range(-int(W / .9) - 1, int(W / .9) + 2): x = i * .9 + .2 * (i % 2); sheet([rect(x - .17, -4, x + .17, 4)], .14 + (i % 2) * .08, ('#b9d6b0', '#a5c79c')[i % 2])
    for x in (-3.4, 3.5, -6.1, 6.3): sheet([rect(x - .3, -4, x + .3, 4)], .4, DARKWOOD)
    for i in range(-int(W / 1.1) - 1, int(W / 1.1) + 2): sheet([circle(i * 1.1, 3.1 - .2 * (i % 2), .85)], .5 + (i % 2) * .07, ('#5fae56', '#3f9a77')[i % 2])
    ground(W, -1.7, '#86cf7a', .6, .14, .6)
    for i, (x, y, s) in enumerate(((-3.1, -2.1, 1.15), (-2.1, -2.3, .75), (2.7, -2.2, 1.05), (3.5, -2.3, .7), (-5.2, -2.2, .9), (-6.9, -2.2, 1.2), (5.3, -2.2, 1.2), (6.9, -2.3, .8))): mushroom(x, y, s, .7 + (i % 2) * .06, (RED, '#ea843a', '#f0929b')[i % 3])
    ground(W, -2.5, '#4f9f63', .98, .08, .9)
    for i in range(-int(W / .7), int(W / .7) + 1): leaf(i * .7, -3.0, .7, 70 + (i % 3) * 20, 1.04, '#3f9a77', .16)


def rate(W):  # a clear night
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#3a4684')
    for x, y, r in ((-3.1, 1.9, .34), (-1.7, 2.35, .18), (.2, 2.1, .24), (1.9, 2.3, .16), (3.1, 1.6, .38), (-3.4, .1, .18), (3.4, -.2, .2), (2.5, -1.0, .15), (-5.2, 2.2, .24), (-6.8, 1.1, .36), (-5.6, -.1, .18), (5.2, 2.4, .2), (6.6, 1.0, .4), (5.5, -.2, .16), (7.4, 2.5, .2)): star(x, y, r, .25, rot=x * 2)
    land(-2, -2.2, 4, 1.3, '#2f3a70', .45); land(2.2, -2.5, 4, 1.4, '#26305f', .62); land(6.6, -2.3, 3.4, 1.5, '#2f3a70', .44); land(-7, -2.4, 3.2, 1.6, '#26305f', .6)
    for x, y, s in ((-2.7, -1.75, .6), (-2.0, -1.65, .46), (-6.6, -1.3, .7), (6.3, -1.3, .6)): pine(x, y, s, .66, '#257c74')
    land(-.4, -2.9, 9, .9, '#1d254d', .9)


def scrollbar(W):  # bamboo
    sky(W, '#eaf6dd'); sunny(.3, .5, .85, ('#f3f3c4', '#eeeeb0', '#e6e79a'))
    def cane(x, w, z, c, l, ph):
        for j in range(-4, 5): sheet([soft(rect(x - w / 2, j * .92 + ph, x + w / 2, j * .92 + .88 + ph), .05)], z, c)
        for j in range(-3, 4): sheet([rect(x - w * .6, j * .92 + ph - .05, x + w * .6, j * .92 + ph + .01)], z + .05, l)
    for i, x in enumerate((-3.6, -2.75, 2.7, 3.55, -5.1, -6.7, -7.6, 4.9, 6.2, 7.4)): cane(x, .34 if i % 2 else .46, .4 + (i % 3) * .14, ('#63b07a', '#86c96b', '#4f9f63')[i % 3], ('#3f9a77', '#5fae56', '#37805b')[i % 3], .17 * i % .9)
    for i, (x, y, d) in enumerate(((-3.3, 1.4, 20), (-3.3, 1.4, -25), (-2.6, -.8, 200), (3.2, 2.0, 160), (3.2, 2.0, 205), (2.9, -1.2, -20), (3.6, -.3, 190), (-3.6, -1.9, 30), (-5.1, 1.0, 20), (-6.7, -.6, 165), (4.9, 1.5, 20), (6.2, -.8, 10), (6.2, 1.8, 170))): leaf(x, y, 1.0, d, .86 + (i % 2) * .05, ('#4f9f63', '#86cf7a')[i % 2], .15)
    ground(W, -2.6, '#4f9f63', 1.0, .1, .8)


def select(W):  # the fruit stall
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#fff0dc'); post = W - .62
    for s in (-1, 1): sheet([rect(s * post - .13, -4, s * post + .13, 2)], .2, WOOD)
    n = int(W / .9) + 1
    for k in range(-n, n + 1):
        x = k * .9; sheet([[(x - .45, 3.4), (x + .45, 3.4), (x + .45, 1.75)] + [(x + .45 * math.cos(t / 16 * math.pi), 1.75 - .42 * math.sin(t / 16 * math.pi)) for t in range(17)]], .55 + (k % 2) * .03, '#f0929b' if k % 2 == 0 else WHITE)
    sheet([rect(-W - 1, -4, W + 1, -2.05)], .5, WOOD); sheet([rect(-W - 1, -2.2, W + 1, -1.95)], .6, '#e09a5f')
    for x, c in ((-2.7, '#ffa94d'), (-2.15, RED), (-1.6, '#ffa94d'), (1.9, '#86c96b'), (2.45, GOLD), (3.0, '#86c96b'), (-6.5, GOLD), (-5.95, GOLD), (-5.4, '#ffa94d'), (5.0, RED), (5.55, '#f0929b'), (6.1, RED), (6.65, RED)): sheet([circle(x, -1.72, .29, 64)], .72, c); leaf(x, -1.45, .26, 50, .8, '#4f9f63')


def skeleton(W):  # snow
    sky(W, '#dcebf5'); sunny(-2.7, 1.8, .46, ('#eef5fa', '#f7fafc', '#fffdf4')); peaks(W, -1.2, [(-6.5, 1.4), (-4.8, -.3), (-3.1, .7), (-1.3, -.5), (.6, .9), (2.3, -.4), (3.6, 1.5), (5.4, -.2), (7, 1.1)], .36, '#b5cfe2', [((3.6, 1.4), .5), ((-3.1, .6), .36), ((-6.5, 1.3), .46), ((7, 1), .4)])
    land(-3, -1.9, 4.6, 1.0, '#eef5fa', .56); land(3.4, -2.1, 4.8, 1.2, '#f7fafc', .7)
    for x, y, s in ((-3.4, -1.4, .95), (-2.5, -1.3, .7), (-6.3, -1.7, 1.0), (5.3, -1.3, .8), (7, -1.6, .9)): pine(x, y, s, .8, '#4f8f8b', True)
    for r, y in ((.52, -1.55), (.38, -.85), (.27, -.33)): sheet([circle(3.05, y, r, 64)], .9 + (.52 - r) * .4, WHITE)
    sheet([[(3.03, -.33), (3.03, -.42), (3.42, -.4)]], 1.05, '#ea843a'); sheet([rect(2.79, -.14, 3.31, -.06)], 1.05, '#4a5690'); sheet([rect(2.87, -.08, 3.23, .24)], 1.04, '#4a5690'); sheet([rect(2.74, -.67, 3.36, -.55)], 1.06, RED)
    ground(W, -2.5, WHITE, .98, .12, .7)
    for _ in range(int(W * 7)): sheet([circle(random.uniform(-W, W), random.uniform(-1.8, 2.9), random.uniform(.03, .07), 20)], .5, WHITE)


def switch(W):  # day and night
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#bfe4f2')
    for i, (r, c) in enumerate(((1.55, '#fff0c4'), (1.18, '#ffe08a'), (.8, '#ffc94f'))): sheet([circle(-2.5, 1.2, r)], .1 + i * .1, c)
    clouds((-1.9, -1.0, .5), (-5.4, 1.9, .6), (-6.3, -.5, .7), (-3.9, -2.1, .55))
    sheet([[(.55, 4), (.2, 1.6), (.5, .4), (-.1, -1.0), (.1, -4), (W + 1, -4), (W + 1, 4)]], .5, '#33417a')
    sheet([circle(2.6, 1.2, .72)], .62, '#ffe9a8', lit=True); sheet([circle(2.92, 1.38, .58)], .7, '#33417a')
    for x, y, r in ((1.2, 2.2, .15), (3.5, -.5, .17), (1.5, -1.9, .2), (3.2, -2.1, .13), (.95, .9, .11), (4.9, 2.1, .22), (6.3, .9, .3), (5.2, -.9, .16), (7.1, -1.7, .24), (6.9, 2.4, .14)): star(x, y, r, .62, rot=x)


def table(W):  # rice terraces
    sky(W, '#fdf0d2'); sunny(2.6, 1.9, .5); clouds((-2.7, 2.2, .46), (-6.1, 1.8, .5), (6.3, 2.2, .5)); land(-4, .4, 4, 1.0, '#bfe3c0', .26); land(4.6, .3, 4.4, 1.2, '#a9d8b4', .3)
    for k in range(7):
        y = .75 - k * .58; ph = k * .9; sheet([wave(W + 1, y, .13, .8, ph, 4)], .42 + k * .15, ('#5fae56', '#4f9f63')[k % 2]); sheet([band([(x / 10, y - .16 + .13 * math.sin(x / 10 * .8 + ph)) for x in range(-int(W * 10) - 10, int(W * 10) + 11)], .2)], .47 + k * .15, ('#bfe9e4', '#a6e6dc')[k % 2])
    for x, y, z in ((-3.3, .1, .7), (3.3, -.5, .85), (-6.3, -.4, .85), (6.5, .1, .7)): tree(x, y, .7, z)
    house(-5.1, .1, .6, .7, CREAM, TEAL)


def tabs(W):  # the mountains
    sky(W, '#efe4fa'); sunny(-3.1, 2.2, .35, ('#f7effc', '#fbf6fd', '#fffaf0')); clouds((6.1, 2.3, .44), (-5.6, 1.7, .5))
    peaks(W, -.9, [(-6.8, 1.9), (-5, .1), (-3.3, 1.2), (-1.6, .1), (.2, 2.6), (1.9, .3), (3.3, 1.9), (4.9, .2), (6.6, 1.5)], .3, '#c6afe4', [((.2, 2.5), .5), ((3.3, 1.8), .4), ((-3.3, 1.1), .4), ((-6.8, 1.8), .5), ((6.6, 1.4), .4)])
    peaks(W, -1.7, [(-6, .1), (-4.2, -1.3), (-2.2, -.2), (-.6, -1.4), (1.6, .1), (3.2, -1.1), (5.6, .2)], .55, '#a083cf'); peaks(W, -2.4, [(-5.2, -1.2), (-3.2, -1.3), (-1, -2.2), (.6, -1.2), (2.6, -2.2), (5.1, -1.1)], .78, '#7c5fb4')


def tag(W):  # autumn
    sky(W, '#fdeccd'); sunny(-2.8, 1.7, .5); clouds((2.3, 2.2, .46), (6.2, 1.8, .5), (-6.3, 2.2, .46)); land(-3.3, -1.5, 4.5, 1.3, '#f3c27b', .4); land(3.4, -1.6, 4.6, 1.5, '#eaa961', .5); ground(W, -1.75, '#d98f4a', .7)
    for i, (x, y, s) in enumerate(((-3.4, -1.9, 1.3), (-2.3, -2.0, .95), (2.5, -2.0, 1.05), (3.5, -1.9, 1.35), (-5.2, -1.9, 1.1), (-6.8, -1.9, 1.4), (5.2, -2, 1.0), (6.7, -1.9, 1.35))): tree(x, y, s, .8 + (i % 2) * .05, (RED, '#ea843a', '#eeb01f')[i % 3], ('#f5896e', '#fdc088', '#ffda74')[i % 3])
    ground(W, -2.5, '#b9743a', 1.06, .1, .8)
    for i in range(int(W * 5)): leaf(random.uniform(-W, W), random.uniform(-2.9, 1.4), .24, random.uniform(0, 360), 1.12, (RED, '#ea843a', GOLD)[i % 3], .3)


def time(W):  # evening
    sky(W, '#ffd9a8'); sunny(1.2, .5, .95, ('#ffcb8a', '#ffb86a', '#ff9f4f')); clouds((-3.0, 2.0, .44), (5.9, 1.9, .5), (-6.2, 1.2, .55), c='#ffe7c9')
    for x, y, w, h, c, z in ((-2.4, -1.5, 3.4, 1.5, '#f58a5b', .5), (6, -1.5, 3.6, 1.9, '#f58a5b', .48), (2.2, -1.7, 3.6, 1.3, '#e5705a', .66), (-6.4, -1.7, 3.4, 1.5, '#e5705a', .64), (-.8, -2.4, 4.4, 1.2, '#b94f5e', .84), (6.6, -2.4, 4, 1.3, '#b94f5e', .82), (3.0, -2.9, 4, 1.1, '#85394f', 1.02), (-5.6, -2.9, 4.4, 1.2, '#85394f', 1.0)): land(x, y, w, h, c, z)


def time_picker(W):  # the clock tower
    sky(W, '#fcdcdb'); clouds((-2.7, 2.0, .5), (.5, 2.5, .32), (6.5, 2.1, .5), (-6.2, 1.5, .55), c='#fff3ee'); land(-3.3, -1.5, 4.4, 1.0, '#e9b7c3', .36); land(4, -1.6, 4.6, 1.3, '#dfa3b5', .42); ground(W, -1.7, '#b9879e', .6)
    def tower(x, y, s):
        sheet([rect(x - .5 * s, y, x + .5 * s, y + 2.7 * s)], .7, CREAM); sheet([rect(x - .6 * s, y + 2.62 * s, x + .6 * s, y + 2.8 * s)], .8, WOOD); sheet([soft([(x - .62 * s, y + 2.78 * s), (x + .62 * s, y + 2.78 * s), (x, y + 3.55 * s)], .05)], .84, TEAL)
        sheet([circle(x, y + 2.1 * s, .38 * s)], .8, WHITE, lit=True); sheet([line(x, y + 2.1 * s, x, y + 2.36 * s, .05)], .86, '#794f27'); sheet([line(x, y + 2.1 * s, x + .18 * s, y + 2.02 * s, .05)], .87, '#794f27'); sheet([soft(rect(x - .15 * s, y, x + .15 * s, y + .55 * s), .1)], .78, '#794f27')
    tower(3.1, -1.85, 1.12); tower(-6.4, -1.85, 1.2)
    for i, (x, s) in enumerate(((-3.4, .95), (-2.3, .8), (2.05, .7), (-4.8, .9), (4.6, .95), (5.8, .8), (7, 1))): house(x, -1.85, s, .72 + i * .004, (WHITE, '#fcd3d2', CREAM)[i % 3], (RED, '#5b7fc4', '#ea843a')[i % 3])
    ground(W, -2.3, '#8f6484', 1.0, .07, .7)


def title(W):  # kites
    sky(W, '#c9e8f5'); clouds((-1.9, 2.3, .4), (3.1, .3, .46), (-3.3, -.4, .44), (-6.4, 2.1, .6), (6.3, 2.3, .5), (5.3, -.3, .5))
    for i, (x, y, s, d) in enumerate(((-3.0, 1.35, .95, 18), (2.9, 1.85, .85, -20), (.5, 2.6, .5, 8), (-5.6, .6, .9, 22), (6.4, .9, 1.0, -16))):
        a, b = ((RED, '#ffb9ad'), (GOLD, '#fff0c0'), (TEAL, '#a6e6dc'))[i % 3]
        for pts, c in (([(0, .9), (.55, .15), (0, -.8)], a), ([(0, .9), (0, -.8), (-.55, .15)], b)): sheet([turned([(px * s, py * s) for px, py in pts], x, y, d)], .6, c)
        tail = [(t * .1 * s, -.8 * s - t * .13 * s + .1 * s * math.sin(t * .9)) for t in range(13)]; tail = [(x + px, y + py) for px, py in tail]; sheet([band(tail, .03)], .56, DARKWOOD)
        for k in (4, 8, 12): px, py = tail[k]; sheet([[(px - .14 * s, py + .08 * s), (px + .14 * s, py - .08 * s), (px + .14 * s, py + .08 * s), (px - .14 * s, py - .08 * s)]], .62, a)
    land(-3, -2.3, 4.8, 1.1, '#aedd8f', .5); land(3.4, -2.5, 4.8, 1.3, '#86c96b', .66); ground(W, -2.65, '#63b04e', .84)


def tooltip(W):  # the whale
    sky(W, '#dcf1f6'); clouds((2.6, 2.1, .5), (-3.2, 2.3, .36), (-6.4, 1.6, .5), (6.2, 1.5, .55)); sea(W, (-1.0,), SEA, .36)
    def whale(x, y, s, z):
        sheet([soft([(x - 1.5 * s, y - .5 * s), (x - 1.45 * s, y + .35 * s), (x - .6 * s, y + .85 * s), (x + .5 * s, y + .6 * s), (x + 1.3 * s, y + .1 * s), (x + 1.75 * s, y + .75 * s), (x + 2.1 * s, y - .5 * s)], .6 * s)], z, '#4d7fb8')
        sheet([soft([(x + 1.72 * s, y + .45 * s), (x + 1.2 * s, y + 1.2 * s), (x + 1.75 * s, y + 1.0 * s), (x + 2.35 * s, y + 1.25 * s), (x + 1.95 * s, y + .45 * s)], .12 * s)], z + .03, '#4d7fb8')
        sheet([circle(x - .95 * s, y + .18 * s, .08 * s, 24)], z + .06, '#1d2c4d')
        for d in (64, 90, 116): a = math.radians(d); sheet([band([(x - .5 * s + t * .09 * s * math.cos(a) * (1 + t * .1), y + .9 * s + .95 * s * math.sin(min(1, t / 9) * 1.9)) for t in range(10)], .09 * s)], z - .04, WHITE)
    whale(-2.6, -1.25, .82, .48); whale(6.0, -1.35, .9, .48); sea(W, (-1.55, -2.05, -2.55), SEA[1:], .62, 2); boat(3.1, -1.9, .6, .7)


def typewriter(W):  # rain
    sky(W, '#c5d3e0')
    for x, y, k, c in ((-2.9, 2.35, .95, '#eef2f6'), (.3, 2.65, .9, '#dde5ec'), (3.1, 2.3, .95, '#eef2f6'), (-6.2, 2.4, 1.1, '#dde5ec'), (6.4, 2.5, 1.1, '#dde5ec')): clouds((x, y, k), z=.6, c=c)
    for i in range(int(W * 11)): x, y = random.uniform(-W, W), random.uniform(-2.2, 1.8); sheet([soft(line(x, y, x - .09, y - .3, .045), .02)], .3, '#7fa6c9')
    ground(W, -2.3, '#8fa9bd', .7, .07, .6)
    def brolly(x, y, s, c, l):
        sheet([line(x, y - .9 * s, x, y + .5 * s, .05)], .8, DARKWOOD); sheet([[(x + .95 * s * math.cos(t / 30 * math.pi), y + .75 * s * math.sin(t / 30 * math.pi)) for t in range(31)] + [(x - .95 * s + (k + .5) * .317 * s, y + (.1 * s if k % 2 == 0 else 0)) for k in range(6)]], .88, c); sheet([[(x + .32 * s * math.cos(t / 30 * math.pi), y + .74 * s * math.sin(t / 30 * math.pi)) for t in range(31)]], .94, l)
    for x, y, s, c, l in ((-3.0, -1.75, .95, RED, '#f5896e'), (2.9, -1.85, .85, GOLD, '#ffe9a8'), (-1.5, -2.2, .6, TEAL, '#6fd5c8'), (-5.7, -1.8, 1, GOLD, '#ffe9a8'), (6.1, -1.8, 1, TEAL, '#6fd5c8')): brolly(x, y, s, c, l)
    ground(W, -2.7, '#6f8ba3', 1.0, .06, .8)


def upload(W):  # up and away
    sky(W, '#d8f0f7'); clouds((-2.9, .4, .5), (-2.0, 2.3, .4), (-6.4, 2.2, .5), (5.8, .5, .55)); land(-2, -1.9, 4, 1.2, '#aedd8f', .3); land(2.6, -2.2, 4, 1.3, '#86c96b', .48); land(-7, -2, 3.6, 1.6, '#9bd483', .32); land(7.2, -2, 3.4, 1.5, '#9bd483', .34); land(0, -2.9, 9, .9, '#63b04e', .66)
    balloon(2.75, 1.55, 1.0, .5); balloon(-5.4, .6, 1.1, .5, TEAL); balloon(6.9, 1.9, .7, .5, GOLD)


def uptime_bar(W):  # the wind blows
    sky(W, '#dbeefa'); sunny(-2.9, 1.9, .42, ('#fff0c4', '#ffe7a8', '#ffd66e')); clouds((1.4, 2.4, .4), (-5.9, 1.5, .55), (6.6, 2.4, .46)); land(-3.3, -1.8, 4.5, 1.2, '#bfe3a6', .4); land(3.3, -1.9, 4.6, 1.5, '#a5d98d', .5)
    for i, (x, y, s) in enumerate(((-3.2, -1.3, 1.0), (3.2, -1.0, 1.15), (2.1, -1.1, .75), (-2.2, -1.4, .7), (-5.2, -1.4, 1.1), (-6.9, -1.4, .9), (5.0, -1.2, .95), (6.6, -1.3, 1.2))):
        sheet([[(x - .07 * s, y), (x + .07 * s, y), (x + .035 * s, y + 2.1 * s), (x - .035 * s, y + 2.1 * s)]], .62, WHITE)
        for k in range(3): leaf(x, y + 2.1 * s, 1.0 * s, 20 * i + 90 + k * 120, .7, WHITE, .09)
        sheet([circle(x, y + 2.1 * s, .09 * s, 24)], .76, RED)
    ground(W, -2.1, '#86c96b', .84, .1, .6); ground(W, -2.6, '#63b04e', 1.0, .08, .9, 2)
    for x in (-3.5, -1.6, 1.5, 3.6, -5.8, 5.9): tree(x, -2.3, .5, .92)


def composer(W):  # above the clouds
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#a9d6ee') if not NIGHT else sky(W, '#a9d6ee')
    for x, y, k, z in ((-2.6, 1.7, .95, .25), (2.5, 2.05, .8, .25), (3.1, -.5, .7, .3), (-3.3, -.7, .6, .3), (-6.3, .6, 1.0, .3), (6.3, .9, 1.05, .3), (-1.6, -2.6, 1.5, .5), (2.4, -2.8, 1.5, .62), (.3, -3.2, 1.4, .8), (-5.9, -2.7, 1.7, .6), (6.3, -2.7, 1.7, .56)): sheet([cloud(x, y, k)], z, WHITE if z < .55 else '#f3ebdd')
    gull(-.5, 2.3, .34, .5); gull(.4, 2.55, .24, .5); gull(4.6, 2.3, .4, .5)


def conversation(W):  # a bridge between two
    sky(W, '#fde6d2'); sunny(0, .9, .8); clouds((-1.6, 2.4, .36), (1.8, 2.2, .4), (-6.3, 2.2, .5), (6.2, 2.0, .55)); land(-1.5, -2.4, 4, 1.7, '#bfe3d0', .34); land(2.5, -2.4, 4, 1.4, '#a4d8bd', .4); sea(W, (-2.2, -2.6), SEA[1:], .5)
    edge = 2.1 if W < 5 else 3.6
    for s in (-1, 1):
        sheet([soft([(s * edge, -.95), (s * (edge + .12), -2.0), (s * (edge - .1), -4), (s * (W + 2), -4), (s * (W + 2), -.95)][::s], .1)], .8, '#c98b5c'); sheet([soft([(s * (edge - .12), -.8), (s * (edge - .05), -1.15), (s * (W + 2), -1.15), (s * (W + 2), -.8)][::s], .08)], .9, '#86cf7a')
        house(s * (edge + 1.25), -.8, .85, 1.0, (WHITE, CREAM)[s > 0], (RED, TEAL)[s > 0]); tree(s * (edge + .45), -.8, .55, 1.0)
        if W > 5: tree(s * (edge + 2.4), -.8, .9, 1.0); pine(s * (edge + 3.3), -.8, .8, 1.0)
    pts = string(-edge, -.85, edge, -.85, .3, .86); top = string(-edge, -.35, edge, -.35, .3, .84)
    for (x, y), (x2, y2) in zip(pts[1:-1:2], top[1:-1:2]): sheet([rect(x - .09, y - .06, x + .09, y + .05)], .92, WOOD); sheet([line(x, y, x2, y2, .03)], .82, DARKWOOD)


def markdown(W):  # the library
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#f7e3c3'); tones = (RED, TEAL, GOLD, '#5b7fc4', '#f0929b', '#63b07a', '#ea843a', WHITE)
    for y in (1.55, -2.6):
        sheet([rect(-W - 1, y - .16, W + 1, y + .02)], .5, WOOD); x = -W - .2; i = 0 if y > 0 else 3
        while x < W + .3:
            w = random.uniform(.2, .38); h = random.uniform(.85, 1.25) if y > 0 else random.uniform(.5, .95)
            if i % 9 == 7: sheet([soft(turned(rect(-w / 2, 0, w / 2, h), x + .3, y + .03, -14), .03)], .4, tones[i % 8]); x += .62
            else:
                sheet([soft(rect(x, y + .02, x + w, y + h), .03)], .4 + (i % 2) * .03, tones[(i * 3) % 8]); sheet([rect(x + .04, y + h * .7, x + w - .04, y + h * .78)], .46, WHITE if i % 8 != 5 else GOLD, .006); x += w + .03
            i += 1
    for s in (-1, 1): sheet([rect(s * (W - .05) - .16, -4, s * (W - .05) + .16, 4)], .56, DARKWOOD)
    sheet([soft([(2.9, -1.35), (3.5, -1.35), (3.38, -1.85), (3.02, -1.85)], .05)], .66, WHITE); [leaf(3.2, -1.4, .7, d, .6, '#4f9f63', .2) for d in (55, 90, 125, 25, 155)]


def message(W):  # a bottle from far away
    sky(W, '#ffe3c4'); sunny(-2.5, .9, .75, ('#ffd6a3', '#ffc685', '#ffb266')); clouds((2.5, 2.0, .5), (.1, 2.5, .3), (6.3, 1.6, .55), (-6.4, 2.1, .5), c='#fff3e2'); land(5.8, -1.25, 2.6, 1.2, '#a4d8bd', .3); palm(5.9, -.25, .8, .34); sea(W, (-.95, -1.45), SEA, .4)
    def bottle(x, y, s, d):
        body = [(-.95, -.34), (.5, -.34), (.72, -.16), (1.15, -.14), (1.15, .14), (.72, .16), (.5, .34), (-.95, .34)]
        sheet([soft(turned([(px * s, py * s) for px, py in body], x, y, d), .13 * s)], .7, '#bfeadf'); sheet([soft(turned([(px * s, py * s) for px, py in [(-.72, -.2), (.28, -.2), (.28, .2), (-.72, .2)]], x, y, d), .05 * s)], .76, WHITE); sheet([soft(turned([(px * s, py * s) for px, py in [(1.12, -.12), (1.42, -.12), (1.42, .12), (1.12, .12)]], x, y, d), .03)], .76, WOOD); sheet([turned([(px * s, py * s) for px, py in [(-.24, -.21), (-.1, -.21), (-.1, .21), (-.24, .21)]], x, y, d)], .8, RED)
    bottle(2.7, -1.35, .95, 24); bottle(-5.6, -1.6, 1.0, 156); sea(W, (-1.95, -2.5), SEA[2:], .86, 2)


def message_actions(W):  # lanterns
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#4b4788')
    for _ in range(int(W * 4)): sheet([circle(random.uniform(-W, W), random.uniform(-.5, 2.9), random.uniform(.02, .045), 16)], .08, '#fff3c9', lit=True)
    land(-3.2, -2.1, 4.6, 1.2, '#3d3a75', .3); land(3.4, -2.2, 4.8, 1.5, '#353267', .38)
    tones = ('#ffb25e', '#ff8f7a', '#ffd66e', '#f8a6b2')
    for (y, sag, z, o) in ((3.0, .7, .5, 0), (2.5, 1.0, .7, 3)):
        for x0 in range(-9 - o, 9, 6):
            pts = string(x0, y, x0 + 6, y, sag, z)
            for n, k in enumerate((5, 11, 19, 25)):
                x, yy = pts[k]; r = .27 + .05 * (n % 2); sheet([[(x + r * math.cos(t / 48 * math.tau), yy - r - .08 + r * .9 * math.sin(t / 48 * math.tau)) for t in range(48)]], z + .06, tones[(n + x0) % 4], lit=True); sheet([rect(x - .1, yy - .13, x + .1, yy - .03)], z + .1, DARKWOOD); sheet([rect(x - .1, yy - 2 * r - .1, x + .1, yy - 2 * r)], z + .1, DARKWOOD)
    ground(W, -2.3, '#2a2855', .6)
    for x, s in ((-3.3, .75), (-2.4, .6), (2.5, .65), (3.3, .8), (-5.3, .7), (5.5, .7), (6.9, .85), (-6.8, .8)): house(x, -2.4, s, .7, '#6a64a8', '#504b8c')


def reasoning(W):  # by the fire
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#4a4483'); sheet([circle(-2.6, 1.7, .95)], .1, '#5b5599', lit=True); sheet([circle(-2.6, 1.7, .6)], .18, '#ffeebb', lit=True)
    for x, y, r in ((-.8, 2.4, .14), (.9, 1.9, .1), (2.2, 2.5, .18), (3.4, 1.6, .13), (-3.6, .2, .12), (-5.3, 2.1, .2), (-6.8, 1.0, .14), (5.2, 2.2, .18), (6.7, 1.2, .14)): star(x, y, r, .2, rot=x)
    land(-3.4, -1.6, 4.4, 1.3, '#3b3772', .3); land(3.5, -1.7, 4.6, 1.5, '#343165', .38)
    for x, y, s in ((-3.5, -1.6, 1.3), (-2.7, -1.6, 1.0), (3.6, -1.6, 1.25), (-5.2, -1.6, 1.2), (-6.9, -1.6, 1.4), (5.3, -1.6, 1.1), (6.9, -1.6, 1.4)): pine(x, y, s, .5, '#2c5e6a')
    ground(W, -1.75, '#2b2957', .7)
    def fire(x, y, s):
        for r, c in ((1.15, '#413a6e'), (.8, '#5d4a70')): sheet([[(x + r * s * math.cos(t / 48 * math.tau), y + .05 + r * .55 * s * math.sin(t / 48 * math.tau)) for t in range(48)]], .76 + (1.15 - r) * .1, c, .01, lit=True)
        for d in (16, -16): sheet([soft(turned(rect(-.55 * s, -.09 * s, .55 * s, .09 * s), x, y, d), .05)], .86, WOOD)
        for k, (h, w, c) in enumerate(((1.15, .42, '#ff7a4d'), (.82, .29, '#ffb04d'), (.5, .17, '#ffe08a'))): sheet([soft([(x - w * s, y + .1 * s), (x - w * .9 * s, y + h * .45 * s), (x - .05 * s, y + h * s), (x + w * .5 * s, y + h * .62 * s), (x + w * s, y + .1 * s)], .16 * s)], .92 + k * .06, c, lit=True)
    fire(2.6, -2.25, .95); fire(-5.9, -2.3, 1.05)
    for x in (1.5, 3.7, -4.6, -7.2): sheet([soft(rect(x - .32, -2.5, x + .32, -2.25), .1)], .9, DARKWOOD)


def sources(W):  # the spring
    sky(W, '#dcf0ee'); clouds((-1.9, 2.3, .44), (.2, 1.9, .3), (-6.2, 2.0, .5), (.9, 2.6, .3)); land(-2.5, -1.5, 4, 1.5, '#bfe3c8', .3)
    def cliff(x0, x1, top, z, c, g, flip=1):
        sheet([soft([(x0, top), (x1, top), (x1 + .1, -4), (x0 - .25 * flip, -4)], .16)], z, c); sheet([soft([(x0 - .12, top + .2), (x1 + .12, top + .2), (x1 + .05, top - .14), (x0 - .05, top - .1)], .12)], z + .08, g)
    def falls(x, top, w, z):
        sheet([soft(rect(x - w, -3.2, x + w, top + .12), .1)], z, '#8fdcd8')
        for k in (-.55, 0, .5): sheet([soft(rect(x + k * w - .05, -2.3 + abs(k), x + k * w + .05, top - .2 - abs(k) * .5), .04)], z + .05, '#e3f9f6')
    cliff(1.9, 9, 1.5, .5, '#b58a68', '#86cf7a'); cliff(3.4, 9, 2.35, .44, '#a67b5b', '#63b07a'); falls(2.75, 1.5, .46, .62)
    cliff(-9, -3.0, .1, .5, '#b58a68', '#86cf7a', -1); tree(-3.5, .2, .8, .6); pine(3.6, 1.6, .6, .7)
    if W > 5: falls(-5.6, .1, .6, .64); tree(5.5, 2.4, .8, .55); pine(6.8, 2.4, .9, .55); pine(-7.1, .2, 1, .6)
    sea(W, (-1.9, -2.35, -2.75), ('#a6e6dc', '#6fd5c8', '#35c2b3'), .8, .5)
    for x, r in ((-2.9, .4), (-2.2, .28), (1.5, .33), (3.7, .36), (-6.7, .45), (5.3, .4)): sheet([blob(x, -2.0, r * 1.3, r, x)], .88, '#b9b2a6')
    for i, x in enumerate((-3.7, -1.5, 2.1, -4.5, 6.1)): leaf(x, -2.5, .9, 70 + 20 * (i % 3), 1.1, '#4f9f63', .2)


def suggestions(W):  # which way?
    sky(W, '#d8f0f7'); clouds((-2.6, 2.1, .52), (1.0, 2.5, .34), (-6.1, 1.6, .5), (6.3, 2.2, .5)); land(-3.4, -1.3, 4.4, 1.3, '#c3e6ab', .34); land(3.6, -1.4, 4.6, 1.6, '#aedd8f', .42); ground(W, -1.5, '#86c96b', .6, .12, .5)
    for pts in ([(-.3, -3.4), (-.6, -2.5), (-2.0, -1.9), (-3.4, -1.62)], [(.3, -3.4), (.5, -2.5), (1.5, -1.9), (2.2, -1.58)]):
        sheet([soft([pts[0], pts[1], pts[2], pts[3], (pts[3][0] + .25, pts[3][1]), (pts[2][0] + .75, pts[2][1] - .1), (pts[1][0] + .95, pts[1][1] - .1), (pts[0][0] + 1.1, pts[0][1])], .3)], .68, '#f5e2b8')
    def post(x, y, s):
        sheet([soft(rect(x - .09 * s, y, x + .09 * s, y + 3.0 * s), .04)], .9, DARKWOOD)
        for k, (h, d, c) in enumerate(((2.55, 1, RED), (1.95, -1, GOLD), (1.35, 1, TEAL))): sheet([soft([(x - .55 * s * d, y + h * s - .2 * s), (x + .6 * s * d, y + h * s - .2 * s), (x + .88 * s * d, y + h * s), (x + .6 * s * d, y + h * s + .2 * s), (x - .55 * s * d, y + h * s + .2 * s)], .04)], .98 + k * .01, c)
    post(3.05, -2.6, 1.05); post(-5.9, -2.6, 1.15)
    for x, y, s in ((-3.5, -1.5, .9), (-2.8, -1.45, .65), (5.3, -1.4, .9), (6.9, -1.5, 1.1), (-7.2, -1.5, .9)): tree(x, y, s, .66)
    ground(W, -2.95, '#63b04e', 1.1, .05, 1)
    for i, x in enumerate((-3.4, -2.6, 2.2, -4.8, 5.2, 6.4)): flower(x, -2.5, .2, 1.0, (WHITE, '#f8a6b2', '#ffda74')[i % 3], stem=.4)


def tool_call(W):  # the lighthouse
    sheet([rect(-W - 1, -H - 1, W + 1, H + 1)], 0, '#35508f'); sheet([soft([(2.75, 1.88), (-W - 1, 3.9 if W < 5 else 4.9), (-W - 1, .1 if W < 5 else -.9)], .02)], .12, '#5470a8', lit=True)
    for x, y, r in ((-.4, 2.6, .16), (1.5, 2.3, .12), (3.7, .9, .12), (5.1, 2.0, .2), (6.6, .8, .15), (-6.3, -.9, .14), (7.3, 2.4, .13)): star(x, y, r, .2)
    land(3.1, -1.9, 2.2, 1.3, '#63b07a', .4); lighthouse(2.75, -.75, .95, .55); house(3.65, -.95, .5, .56); land(7.2, -1.9, 2.2, .9, '#4b8f6a', .38); sea(W, (-1.55, -2.0, -2.45), ('#4f9fc4', '#3b86b3', '#2c6c9c'), .72); boat(-5.6, -1.75, .9, .82)


PLACES = {
    'avatar': avatar, 'back-top': back_top, 'background': background, 'badge': badge, 'button': button, 'calendar': calendar, 'card': card, 'carousel': carousel,
    'checkbox': checkbox, 'code-block': code_block, 'collapse': collapse, 'composer': composer, 'conversation': conversation, 'count-up': count_up, 'countdown': countdown,
    'cursor': cursor, 'date-picker': date_picker, 'divider': divider, 'drawer': drawer, 'footer': footer, 'form': form, 'image': image, 'input': input_, 'loading': loading,
    'markdown': markdown, 'message': message, 'message-actions': message_actions, 'modal': modal, 'no-data': no_data, 'notification': notification, 'pagination': pagination,
    'progress': progress, 'radio': radio, 'rate': rate, 'reasoning': reasoning, 'scrollbar': scrollbar, 'select': select, 'skeleton': skeleton, 'sources': sources,
    'suggestions': suggestions, 'switch': switch, 'table': table, 'tabs': tabs, 'tag': tag, 'time': time, 'time-picker': time_picker, 'title': title, 'tool-call': tool_call,
    'tooltip': tooltip, 'typewriter': typewriter, 'upload': upload, 'uptime-bar': uptime_bar,
}


def island(W, half, cx, base, s, sun, cloud_at, boats):
    """The whole island. W and half are half the size of the picture, cx and base the middle of the island at the water."""
    global H
    H = half
    sky(W, '#ffeccb')
    x, y, r = sun
    sunny(x, y, r * .87)
    clouds(*cloud_at, z=.5)
    land(cx - 3.4 * s, base - .3, 3.3 * s, 1.5 * s, '#bfe3d0', .62)
    land(cx + 3.1 * s, base - .3, 3.6 * s, 2.0 * s, '#a4d8bd', .74)
    land(cx - .5 * s, base - .3, 2.9 * s, 2.5 * s, '#7fc58f', .88)
    land(cx + 1.5 * s, base - .3, 2.9 * s, 1.45 * s, '#63b07a', 1.06)
    lighthouse(cx + 2.35 * s, base + .72 * s, .72 * s, 1.0)
    pine(cx - 1.15 * s, base + 1.35 * s, .75 * s, 1.0)
    pine(cx - .55 * s, base + 1.62 * s, .62 * s, .98, '#4ba884')
    house(cx + .55 * s, base + .92 * s, .86 * s, 1.14)
    land(cx - 1.2 * s, base - .4, 2.6 * s, 1.15 * s, '#86cf7a', 1.3)
    house(cx - 1.35 * s, base + .62 * s, .74 * s, 1.38, CREAM, TEAL)
    tree(cx - .45 * s, base + .45 * s, .78 * s, 1.38)
    tree(cx - 2.3 * s, base + .2 * s, .72 * s, 1.38)
    tree(cx + 1.5 * s, base + .32 * s, .66 * s, 1.16, '#4f9f63')
    sheet([hill(cx + .1 * s, base - .35, 3.9 * s, .62 * s, H + 1, 3)], 1.56, '#ffdf9a')
    for k, (dy, a, n, ph, c) in enumerate(((-.02, .07, 1.5, .4, '#a6e6dc'), (-.46, .1, 1.25, 1.9, '#6fd5c8'), (-.98, .12, 1.05, .2, '#35c2b3'), (-1.6, .14, .9, 2.4, '#16a598'), (-2.3, .15, .8, 1.0, '#0d8a80'))):
        sheet([wave(W + 1, base + dy, a, n, ph, H + 1)], 1.74 + k * .21, c)
    for x, y, k in boats:
        boat(x, y, k, 2.02)


WHOLE = {
    'hero': ((2880, 1400), 16, (8, 3.9, 3.1, -1.25, 1.0, (4.4, 1.0, .98), ((6.9, 2.35, .6), (.1, 2.5, .42), (-1.3, .55, .36)), ((-.9, -1.5, .6), (7.0, -1.4, .42)))),
    'hero-phone': ((1170, 1800), 11, (3.58, 5.5, .2, -2.05, .8, (1.25, -.15, .8), ((-2.5, -.2, .36), (2.5, .75, .4)), ((-2.3, -2.45, .5),))),
    'poster': ((1440, 1700), 9.6, (4.1, 5.7, .35, -.45, .9, (1.3, 1.7, .92), ((-2.9, 1.15, .5), (3.0, 2.2, .5)), ((-2.9, -1.05, .6),))),
}


def render(path, quality=82):
    s = bpy.context.scene
    s.render.image_settings.file_format = 'WEBP'
    s.render.image_settings.quality = quality
    s.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print('RENDERED', os.path.basename(path), flush=True)


def main():
    global NIGHT, DIM, H
    p = argparse.ArgumentParser(add_help=False)
    p.add_argument('--slugs', default='all')
    p.add_argument('--views', default='card,stage')
    p.add_argument('--modes', default='light,dark')
    p.add_argument('--scale', type=float, default=1)
    p.add_argument('--samples', type=int, default=72)
    p.add_argument('--out', default=os.path.join(ROOT, 'public', 'cozy-island'))
    o = p.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])
    os.makedirs(o.out, exist_ok=True)
    wanted = [*PLACES, *WHOLE] if o.slugs == 'all' else o.slugs.split(',')
    unknown = [s for s in wanted if s not in PLACES and s not in WHOLE]
    if unknown:
        raise ValueError(f'Unknown slugs: {unknown}')
    for slug in wanted:
        for mode in o.modes.split(','):
            NIGHT = mode == 'dark'
            DIM = slug in DARK_ANYWAY
            tail = '-dark.webp' if NIGHT else '.webp'
            if slug in WHOLE:
                (w, h), scale, args = WHOLE[slug]
                start(int(w * o.scale), int(h * o.scale), scale, o.samples)
                random.seed(slug)
                island(*args)
                render(os.path.join(o.out, slug + tail))
                continue
            for view in o.views.split(','):
                W = 4 if view == 'card' else 8
                H = 3
                size = (1000, 750) if view == 'card' else (2400, 900)
                start(int(size[0] * o.scale), int(size[1] * o.scale), W * 2, o.samples)
                random.seed(slug)
                PLACES[slug](W)
                render(os.path.join(o.out, slug + ('' if view == 'card' else '-stage') + tail))


main()
