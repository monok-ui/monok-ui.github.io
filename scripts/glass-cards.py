"""Renders the background pictures for the Liquid Glass overview and component pages.

Each component gets one still scene in the same rose, coral, yellow, and crimson palette,
shot straight down with an orthographic camera so edges stay crisp behind the glass.
Card views render at 1440x1080 (4:3, ortho scale 4.6). Wide views pull back to 2240x1400
(16:10, ortho scale 9.6, x = 1.17) and add framing forms outside the card without moving it.
"overview" renders the wide backdrop behind the overview page (wide view only), "market" the poster
in the Market (card view only).

Usage:
  blender -b --factory-startup -P scripts/glass-cards.py -- [options]

Options:
  --views LIST     Comma-separated: card, wide (default: card,wide)
  --modes LIST     Comma-separated: light, dark (default: light,dark)
  --slugs LIST     "all" or comma-separated slugs, including "overview" and "market" (default: all)
  --width INT      Override output width; height follows view aspect (0 = 1440/2240)
  --samples INT    Cycles samples (default: 128)
  --quality INT    JPEG quality (default: 88)
  --out DIR        Output folder (default: public/liquid-glass)

Examples:
  # Render all night cards and both wide modes into public/liquid-glass
  blender -b --factory-startup -P scripts/glass-cards.py -- --views card --modes dark
  blender -b --factory-startup -P scripts/glass-cards.py -- --views wide --modes light,dark

  # Render quick wide previews for selected components
  blender -b --factory-startup -P scripts/glass-cards.py -- --views wide --modes light --slugs button,menu,slider --width 480 --samples 24 --out C:/tmp/wide

Needs Blender 5.2 and an NVIDIA card (Cycles on OptiX).
Outputs <slug>.jpg, <slug>-dark.jpg, <slug>-wide.jpg, <slug>-wide-dark.jpg,
overview-wide.jpg, and overview-wide-dark.jpg.
"""

import argparse
import math
import os
import sys
import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_OUT = os.path.join(ROOT, 'public', 'liquid-glass')

PALETTE = dict(ground='#f59bb8', a='#ee3a1b', b='#ffcf5c', c='#8f0f35')
NIGHT = dict(ground='#4c122b', a='#d8301a', b='#c98628', c='#961637')

VIEWS = {
    'card': dict(width=1440, aspect=(4, 3), scale=4.6, x=0.0, plane=40, suffix=''),
    'wide': dict(width=2240, aspect=(16, 10), scale=9.6, x=1.17, plane=60, suffix='-wide'),
}


def lin(hex_color):
    vals = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in vals) + (1.0,)


def start(width, height, samples, scale=4.6, cam_x=0.0, dark=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    prefs = bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type = 'OPTIX'
    prefs.get_devices()
    for dev in prefs.devices:
        dev.use = dev.type == 'OPTIX'
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    cycles = scene.cycles
    cycles.device = 'GPU'
    cycles.samples = samples
    cycles.use_denoising = True
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    for view in ('Khronos PBR Neutral', 'Standard'):
        try:
            scene.view_settings.view_transform = view
            break
        except TypeError:
            pass
    cam = bpy.data.cameras.new('cam')
    cam.type = 'ORTHO'
    cam.ortho_scale = scale
    cam_obj = bpy.data.objects.new('cam', cam)
    cam_obj.location = (cam_x, 0, 12)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    world = bpy.data.worlds.new('world')
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = (1, 0.96, 0.95, 1)
    bg.inputs[1].default_value = 0.3 if dark else 0.55

    key = bpy.data.lights.new('key', 'SUN')
    key.energy = 1.7 if dark else 3.1
    key.angle = math.radians(9)
    key.color = (1, 0.97, 0.92)
    key_obj = bpy.data.objects.new('key', key)
    key_obj.rotation_euler = Vector((0.75, -0.8, -1)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.collection.objects.link(key_obj)

    soft = bpy.data.lights.new('soft', 'AREA')
    soft.energy = 70 if dark else 130
    soft.size = 3.5
    soft_obj = bpy.data.objects.new('soft', soft)
    soft_obj.location = (-3.5, 3.5, 5)
    soft_obj.rotation_euler = (-soft_obj.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.collection.objects.link(soft_obj)


def mat(hex_color, rough=0.38):
    m = bpy.data.materials.new(hex_color)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    bsdf.inputs['Base Color'].default_value = lin(hex_color)
    bsdf.inputs['Roughness'].default_value = rough
    return m


def finish(m, smooth=True):
    obj = bpy.context.object
    obj.data.materials.append(m)
    if smooth:
        bpy.ops.object.shade_smooth()
    return obj


def torus(major, minor, loc, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major,
        minor_radius=minor,
        location=loc,
        rotation=rot,
        major_segments=256,
        minor_segments=96,
    )
    return finish(m)


def ball(r, loc, m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=256, ring_count=128)
    return finish(m)


def rod(r, x, m, z=0, rot=(math.pi / 2, 0, 0), loc=None, depth=9):
    bpy.ops.mesh.primitive_cylinder_add(
        radius=r, depth=depth, location=loc or (x, 0, z), rotation=rot, vertices=256
    )
    return finish(m)


def disc(r, h, loc, m, rot=(0, 0, 0), bevel=None):
    bpy.ops.mesh.primitive_cylinder_add(
        radius=r, depth=h, location=(loc[0], loc[1], loc[2] + h / 2), rotation=rot, vertices=256
    )
    obj = finish(m, False)
    bev = obj.modifiers.new('b', 'BEVEL')
    bev.width = min(0.12 if bevel is None else bevel, h * 0.45)
    bev.segments = 12
    bev.limit_method = 'ANGLE'
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
    return obj


def rbox(size, loc, m, rot=(0, 0, 0), bevel=0.16, segs=12):
    """Box with softly rounded edges, seated with its bottom at loc[2]."""
    sx, sy, sz = size
    bpy.ops.mesh.primitive_cube_add(size=1, location=(loc[0], loc[1], loc[2] + sz / 2), rotation=rot)
    obj = finish(m, False)
    obj.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bev = obj.modifiers.new('b', 'BEVEL')
    bev.width = min(bevel, min(sx, sy, sz) * 0.45)
    bev.segments = segs
    bev.limit_method = 'ANGLE'
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
    return obj


def capsule(length, r, loc, m, rot=(0, 0, 0)):
    """Horizontal capsule along X with seamless hemisphere end caps."""
    parent = bpy.data.objects.new('capsule', None)
    parent.location = loc
    parent.rotation_euler = rot
    bpy.context.collection.objects.link(parent)
    # Omit cylinder end caps so smooth vertex normals stay purely radial at the sphere join.
    bpy.ops.mesh.primitive_cylinder_add(
        radius=r,
        depth=length,
        location=(0, 0, 0),
        rotation=(0, math.pi / 2, 0),
        vertices=128,
        end_fill_type='NOTHING',
    )
    cyl = finish(m)
    cyl.parent = parent
    for sx in (-length / 2, length / 2):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(sx, 0, 0), segments=128, ring_count=64)
        cap = finish(m)
        cap.parent = parent
    return parent


def cone(r1, r2, depth, loc, m, rot=(0, 0, 0), bevel=0.1):
    bpy.ops.mesh.primitive_cone_add(
        radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot, vertices=192
    )
    obj = finish(m, False)
    if bevel > 0:
        bev = obj.modifiers.new('b', 'BEVEL')
        bev.width = min(bevel, max(r1, r2, 0.05) * 0.35)
        bev.segments = 10
        bev.limit_method = 'ANGLE'
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
    return obj


def prism(radius, h, sides, loc, m, rot=(0, 0, 0), bevel=0.18):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=sides, radius=radius, depth=h, location=(loc[0], loc[1], loc[2] + h / 2), rotation=rot
    )
    obj = finish(m, False)
    bev = obj.modifiers.new('b', 'BEVEL')
    bev.width = min(bevel, h * 0.45, radius * 0.32)
    bev.segments = 14
    bev.limit_method = 'ANGLE'
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))
    return obj


def arc(radius, tube_r, start_deg, end_deg, loc, m, rot=(0, 0, 0), steps=96):
    """Smooth circular arc tube in the local XY plane with rounded sphere caps."""
    parent = bpy.data.objects.new('arc_group', None)
    parent.location = loc
    parent.rotation_euler = rot
    bpy.context.collection.objects.link(parent)

    curve = bpy.data.curves.new('arc', 'CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = tube_r
    curve.bevel_resolution = 28
    curve.resolution_u = 32
    spline = curve.splines.new('POLY')
    spline.points.add(steps)
    a0, a1 = math.radians(start_deg), math.radians(end_deg)
    for i in range(steps + 1):
        a = a0 + (a1 - a0) * (i / steps)
        spline.points[i].co = (radius * math.cos(a), radius * math.sin(a), 0, 1)
    obj = bpy.data.objects.new('arc', curve)
    obj.parent = parent
    bpy.context.collection.objects.link(obj)
    curve.materials.append(m)
    for end_a in (a0, a1):
        bpy.ops.mesh.primitive_uv_sphere_add(
            radius=tube_r,
            location=(radius * math.cos(end_a), radius * math.sin(end_a), 0),
            segments=128,
            ring_count=64,
        )
        cap = finish(m)
        cap.parent = parent
    return parent


def squircle_frame(half, corner_r, tube_r, loc, m, rot=(0, 0, 0), seg=24):
    """Closed rounded-square tube in the local XY plane."""
    curve = bpy.data.curves.new('sq', 'CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = tube_r
    curve.bevel_resolution = 28
    curve.resolution_u = 32
    spline = curve.splines.new('POLY')
    pts = []
    d = half - corner_r
    for q, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for i in range(seg):
            a = (q + i / seg) * (math.pi / 2)
            pts.append((sx * d + corner_r * math.cos(a), sy * d + corner_r * math.sin(a), 0))
    spline.points.add(len(pts) - 1)
    for p, co in zip(spline.points, pts):
        p.co = (*co, 1)
    spline.use_cyclic_u = True
    obj = bpy.data.objects.new('sq', curve)
    obj.location = loc
    obj.rotation_euler = rot
    bpy.context.collection.objects.link(obj)
    curve.materials.append(m)
    return obj


def tube(points, r, m):
    curve = bpy.data.curves.new('t', 'CURVE')
    curve.dimensions = '3D'
    curve.bevel_depth = r
    curve.bevel_resolution = 24
    curve.resolution_u = 64
    curve.use_fill_caps = True
    spline = curve.splines.new('BEZIER')
    spline.bezier_points.add(len(points) - 1)
    for p, (co, hl, hr) in zip(spline.bezier_points, points):
        p.co = co
        p.handle_left = hl
        p.handle_right = hr
    obj = bpy.data.objects.new('t', curve)
    bpy.context.collection.objects.link(obj)
    curve.materials.append(m)
    return obj


def scenes(p, wide=False):
    a, b, c = mat(p['a']), mat(p['b']), mat(p['c'])

    # Approved six (kept verbatim so the script can reproduce them).
    def button():
        torus(1.62, 0.62, (0.95, -0.95, 0.62), a)

    def slider():
        for i in range(-4, 7 if wide else 5):
            rod(0.5, i * 0.98 + 0.2, b if i == 1 else a, 0.05)

    def tab_bar():
        ball(1.18, (0, 0.28, 1.18), a)

    def menu():
        z = 0.5
        top, mid, low = 1.3, 0, -1.3
        x = 0.75
        k = 0.65 * 1.3333
        end = 7.2 if wide else 4
        pts = [
            ((-end, top, z), (-end - 1, top, z), (-end + 1, top, z)),
            ((x, top, z), (x - 1, top, z), (x + k, top, z)),
            ((x, mid, z), (x + k, mid, z), (x - 0.4, mid, z)),
            ((-x, mid, z), (-x + 0.4, mid, z), (-x - k, mid, z)),
            ((-x, low, z), (-x - k, low, z), (-x + 1, low, z)),
            ((end, low, z), (end - 1, low, z), (end + 1, low, z)),
        ]
        tube(pts, 0.46, a)

    def dialog():
        disc(1.5, 0.5, (-0.85, 0.35, 0), a)
        disc(1.15, 0.5, (1.05, -0.65, 0.5), b)

    def sidebar():
        disc(2.5, 0.45, (-1.2, -1.5, 0), a)
        disc(1.55, 0.45, (-1.2, -1.5, 0.45), b)
        ball(0.5, (1.55, 0.85, 0.5), c)

    # New seventeen.
    def toolbar():
        # Diagonal capsules slice the horizontal bar into alternating red, yellow, and pink bands.
        angle = math.radians(32)
        capsule(6.5, 0.46, (-1.45, 0.55, 0.46), a, rot=(0, 0, angle))
        capsule(6.5, 0.46, (0.05, -0.02, 0.46), b, rot=(0, 0, angle))
        capsule(6.5, 0.46, (1.55, -0.58, 0.46), a, rot=(0, 0, angle))

    def switch():
        # Sideways red cone enters from the left edge; yellow ball balances the right half.
        cone(1.12, 0.06, 3.85, (-1.12, 0.0, 1.12), a, rot=(0, math.pi / 2, math.radians(-12)), bevel=0.04)
        ball(0.66, (1.42, 0.16, 0.66), b)

    def segmented_control():
        # Tilted standing ring frames a clean yellow sphere in its opening with no clipping.
        torus(1.48, 0.44, (-0.12, 0.0, 0.92), a, rot=(math.radians(48), math.radians(-12), math.radians(22)))
        ball(0.44, (-0.12, 0.02, 0.44), b)

    def select():
        # Two rotated soft-edged squares create bold diagonal seams behind the pop-up control.
        rbox((2.15, 2.15, 0.62), (-0.72, 0.12, 0.0), a, rot=(0, 0, math.radians(34)), bevel=0.22)
        rbox((1.75, 1.75, 0.62), (0.92, -0.35, 0.36), b, rot=(0, 0, math.radians(22)), bevel=0.2)

    def combobox():
        # Opposing corner arcs frame a crisp pink channel through the middle of the dropdown.
        arc(1.55, 0.48, 255, 375, (-1.95, 1.25, 0.48), a)
        arc(1.55, 0.48, 75, 195, (1.95, -1.25, 0.48), b)

    def context_menu():
        # Large rounded triangle gives sharp asymmetric edges under the floating menu card.
        prism(1.88, 0.6, 3, (-0.25, -0.1, 0.0), a, rot=(0, 0, math.radians(18)), bevel=0.28)
        ball(0.56, (1.32, 0.78, 0.56), c)

    def input_field():
        # Diagonal bevelled bands leave a crisp pink channel slicing behind the wide input pill.
        rbox((7.2, 1.75, 0.42), (-0.65, 1.38, 0.0), a, rot=(0, 0, math.radians(-18)), bevel=0.14)
        rbox((7.2, 1.75, 0.42), (0.65, -1.28, 0.0), b, rot=(0, 0, math.radians(-18)), bevel=0.14)

    def search_field():
        # Two angled floating discs overlap cleanly in depth with zero intersection seam.
        disc(1.18, 0.38, (-0.82, 0.06, 0.72), a, rot=(math.radians(34), math.radians(-18), 0), bevel=0.12)
        disc(0.95, 0.36, (0.96, -0.22, 0.3), b, rot=(math.radians(-26), math.radians(-16), 0), bevel=0.1)

    def stepper():
        # Upright burgundy capsule beside a yellow disc puts deep vertical contrast behind − / +.
        capsule(1.55, 0.58, (-0.8, 0.04, 0.58), c, rot=(0, 0, math.radians(90)))
        disc(1.18, 0.48, (0.8, -0.16, 0.0), b, bevel=0.16)

    def modal():
        # Thick red C-arch on the left and vertical yellow slab on the right frame the modal perimeter.
        arc(1.28, 0.46, 80, 280, (-0.98, 0.0, 0.46), a)
        rbox((1.55, 3.8, 0.55), (1.28, 0.0, 0.0), b, rot=(0, 0, math.radians(-6)), bevel=0.22)

    def sheet():
        # Giant dome rising from the bottom edge echoes the sheet's upward pull.
        ball(2.35, (0.15, -2.55, 1.2), a)
        rbox((2.4, 1.18, 0.48), (-1.15, 0.92, 0.0), b, rot=(0, 0, math.radians(16)), bevel=0.2)
        disc(0.68, 0.4, (1.58, 0.95, 0.0), c, bevel=0.12)

    def scroll_area():
        # Three staggered rounded horizontal bars let the scrolling bar refract parallel color breaks.
        capsule(2.45, 0.4, (-0.65, 1.0, 0.4), a)
        capsule(2.55, 0.4, (0.62, 0.0, 0.4), b)
        capsule(2.6, 0.4, (-0.42, -1.0, 0.4), a)

    def checkbox():
        # Chunky tilted rounded-square frame echoes the checkbox silhouette in red.
        squircle_frame(1.12, 0.4, 0.4, (0.28, -0.06, 0.4), a, rot=(0, 0, math.radians(16)))
        ball(0.38, (-1.78, 1.16, 0.38), c)

    def radio_group():
        # Crisp yellow disc intersected by a bright red sphere and burgundy satellite.
        disc(1.42, 0.44, (-0.72, -0.25, 0.0), b, bevel=0.16)
        ball(0.95, (0.78, 0.34, 0.95), a)
        ball(0.36, (1.42, -0.86, 0.36), c)

    def progress():
        # Two thick opposing rounded capsules stagger cleanly across the horizontal progress bars.
        capsule(2.8, 0.48, (-1.05, 0.46, 0.48), a)
        capsule(2.8, 0.48, (1.05, -0.46, 0.48), b)

    def spinner():
        # Three radiating rounded blades meet smoothly inside a slightly larger hub (no coplanar faces).
        for i, (angle_deg, m) in enumerate(((18, a), (138, b), (258, c))):
            ang = math.radians(angle_deg)
            capsule(1.18, 0.39, (0.82 * math.cos(ang), 0.82 * math.sin(ang), 0.39 + i * 0.004), m, rot=(0, 0, ang))
        ball(0.45, (0, 0, 0.45), a)

    def glass():
        # Rich three-color crossing directly behind Regular, Clear, and Default glass panes.
        ball(1.15, (-0.98, 0.42, 1.15), b)
        capsule(5.8, 0.48, (0.12, -0.18, 0.48), a, rot=(0, 0, math.radians(-24)))
        rbox((4.8, 0.72, 0.46), (0.88, 0.58, 0.0), c, rot=(0, 0, math.radians(48)), bevel=0.2)

    # Twelve for AI chat and its helpers.
    def chevron(x, y, arm, r, m, turn=0):
        # Two capsules that meet in a point; turn is where the point looks, in degrees.
        for side in (-1, 1):
            ang = math.radians(turn + side * 135)
            # A little higher than the other, so that no two faces lie in one plane.
            capsule(arm, r, (x + arm / 2 * math.cos(ang), y + arm / 2 * math.sin(ang), r + (side + 1) * 0.006), m, rot=(0, 0, ang))

    def conversation():
        # Two voices: a red disc from below on the left, a yellow ball answering on the right.
        disc(1.62, 0.5, (-0.95, -0.7, 0), a, bevel=0.18)
        ball(0.86, (1.25, 0.72, 0.86), b)

    def message():
        # One short and one long bar on opposite sides, as question and answer stand.
        capsule(1.5, 0.56, (1.05, 0.82, 0.56), b)
        capsule(2.6, 0.62, (-0.75, -0.62, 0.62), a)

    def message_actions():
        # Four balls in a row, one of them chosen.
        for i, m in enumerate((a, a, b, a)):
            ball(0.62, ((i - 1.5) * 1.34, 0.0, 0.62), m)

    def composer():
        # A tray along the bottom with a ball about to leave it.
        rbox((5.6, 1.5, 0.5), (0.0, -0.75, 0.0), a, bevel=0.24)
        ball(0.66, (1.2, 0.92, 0.66), b)

    def markdown():
        # Lines of different length from one edge.
        for y, length, m in ((1.15, 1.9, c), (0.0, 3.9, a), (-1.15, 2.9, b)):
            capsule(length, 0.42, (-2.1 + length / 2, y, 0.42), m)

    def code_block():
        # An opening and a closing bracket.
        chevron(-1.7, 0.0, 1.45, 0.4, a, turn=180)
        chevron(1.7, 0.0, 1.45, 0.4, b, turn=0)

    def reasoning():
        # A thought rising in three steps.
        ball(1.3, (0.85, 0.35, 1.3), a)
        ball(0.62, (-0.95, -0.55, 0.62), b)
        ball(0.3, (-1.72, -1.12, 0.3), c)

    def tool_call():
        # A nut with a ball in its thread.
        prism(1.72, 0.62, 6, (-0.35, 0.0, 0.0), a, rot=(0, 0, math.radians(12)), bevel=0.2)
        disc(0.84, 0.3, (-0.35, 0.0, 0.62), c, bevel=0.08)
        ball(0.52, (1.68, -0.88, 0.52), b)

    def sources():
        # Three cards fanned out.
        rbox((1.9, 2.5, 0.3), (-1.05, 0.0, 0.0), a, rot=(0, 0, math.radians(18)), bevel=0.14)
        rbox((1.9, 2.5, 0.3), (0.05, -0.05, 0.3), b, rot=(0, 0, math.radians(-2)), bevel=0.14)
        rbox((1.9, 2.5, 0.3), (1.2, -0.15, 0.6), c, rot=(0, 0, math.radians(-22)), bevel=0.14)

    def suggestions():
        # Pills of three lengths, tilted the same way.
        ang = math.radians(20)
        capsule(1.7, 0.46, (-1.05, 0.72, 0.46), b, rot=(0, 0, ang))
        capsule(2.4, 0.46, (1.0, 0.1, 0.46), a, rot=(0, 0, ang))
        capsule(1.2, 0.46, (-1.4, -1.25, 0.46), c, rot=(0, 0, ang))

    def tooltip():
        # A label and the point that leads to what it names.
        prism(0.92, 0.5, 3, (0.0, -0.62, 0.0), b, rot=(0, 0, math.radians(180)), bevel=0.2)
        capsule(2.7, 0.7, (0.0, 0.52, 0.7), a)

    def disclosure():
        # Two arrows that open downwards.
        chevron(0.0, 0.05, 1.9, 0.42, a, turn=-90)
        chevron(0.0, -1.3, 1.9, 0.42, b, turn=-90)

    return {
        'button': button,
        'slider': slider,
        'tab-bar': tab_bar,
        'menu': menu,
        'dialog': dialog,
        'sidebar': sidebar,
        'toolbar': toolbar,
        'switch': switch,
        'segmented-control': segmented_control,
        'select': select,
        'combobox': combobox,
        'context-menu': context_menu,
        'input': input_field,
        'search-field': search_field,
        'stepper': stepper,
        'modal': modal,
        'sheet': sheet,
        'scroll-area': scroll_area,
        'checkbox': checkbox,
        'radio-group': radio_group,
        'progress': progress,
        'spinner': spinner,
        'glass': glass,
        'conversation': conversation,
        'message': message,
        'message-actions': message_actions,
        'composer': composer,
        'markdown': markdown,
        'code-block': code_block,
        'reasoning': reasoning,
        'tool-call': tool_call,
        'sources': sources,
        'suggestions': suggestions,
        'tooltip': tooltip,
        'disclosure': disclosure,
    }


def wide_extras(slug, a, b, c):
    """Framing forms added outside the card frame when a component scene is shot wide."""
    if slug == 'button':
        # Matches ring() from the approved Button mock.
        ball(0.62, (-2.72, 1.75, 0.62), b)
        disc(1.15, 0.42, (-2.95, -1.95, 0), c)
    elif slug == 'slider':
        pass
    elif slug == 'tab-bar':
        disc(1.55, 0.44, (-3.15, -1.65, 0), c)
        ball(0.82, (-3.05, 2.55, 0.82), b)
        torus(2.2, 0.68, (4.85, 0.95, 0.68), a)
    elif slug == 'menu':
        disc(1.28, 0.45, (-3.25, -1.85, 0), c)
        ball(0.78, (-2.95, 2.65, 0.78), b)
        disc(1.55, 0.44, (4.65, 1.65, 0), a)
    elif slug == 'dialog':
        disc(1.75, 0.44, (-3.35, 2.25, 0), c)
        disc(1.05, 0.42, (-3.15, -2.35, 0), a)
        disc(1.9, 0.45, (4.75, 1.65, 0), a)
    elif slug == 'sidebar':
        disc(1.45, 0.46, (-3.25, 2.35, 0), c)
        disc(2.1, 0.44, (4.85, 2.15, 0), a)
        ball(0.78, (4.15, -2.45, 0.78), b)
    elif slug == 'toolbar':
        ang = math.radians(32)
        capsule(6.5, 0.46, (-2.95, 1.12, 0.46), c, rot=(0, 0, ang))
        capsule(6.5, 0.46, (4.12, -0.53, 0.46), c, rot=(0, 0, ang))
        ball(0.68, (4.85, -2.65, 0.68), b)
    elif slug == 'switch':
        ball(1.05, (-3.15, 2.65, 1.05), a)
        disc(1.35, 0.45, (-3.15, -2.45, 0), c)
        disc(1.85, 0.46, (4.95, 1.05, 0), a)
    elif slug == 'segmented-control':
        torus(1.75, 0.55, (-3.75, 1.75, 0.55), c, rot=(math.radians(24), math.radians(-10), math.radians(15)))
        ball(1.18, (-3.05, -2.35, 1.18), a)
        disc(1.65, 0.46, (4.85, -1.75, 0), b)
    elif slug == 'select':
        rbox((2.4, 2.4, 0.58), (-3.35, 2.05, 0.0), c, rot=(0, 0, math.radians(-22)), bevel=0.24)
        rbox((2.0, 2.0, 0.52), (-3.25, -2.25, 0.0), a, rot=(0, 0, math.radians(28)), bevel=0.22)
        rbox((2.5, 2.5, 0.55), (4.95, 1.65, 0.0), b, rot=(0, 0, math.radians(18)), bevel=0.24)
    elif slug == 'combobox':
        arc(2.05, 0.52, -15, 95, (-3.65, -2.55, 0.52), c)
        ball(0.82, (-3.25, 2.45, 0.82), a)
        arc(2.2, 0.54, 155, 265, (5.75, 1.95, 0.54), a)
    elif slug == 'context-menu':
        prism(2.1, 0.56, 3, (-3.15, -1.95, 0), c, rot=(0, 0, math.radians(-38)), bevel=0.28)
        prism(1.25, 0.48, 3, (-3.25, 2.25, 0), b, rot=(0, 0, math.radians(48)), bevel=0.22)
        prism(2.2, 0.56, 3, (4.95, -1.15, 0), a, rot=(0, 0, math.radians(72)), bevel=0.3)
    elif slug == 'input':
        ang = math.radians(-18)
        rbox((5.2, 1.5, 0.42), (-3.25, -2.15, 0.0), c, rot=(0, 0, ang), bevel=0.14)
        rbox((5.5, 1.65, 0.42), (4.65, 2.15, 0.0), c, rot=(0, 0, ang), bevel=0.14)
    elif slug == 'search-field':
        disc(1.55, 0.42, (-3.15, 1.85, 0.35), c, rot=(math.radians(24), math.radians(16), 0), bevel=0.14)
        disc(1.25, 0.4, (-3.25, -2.15, 0.25), a, rot=(math.radians(-22), math.radians(18), 0), bevel=0.12)
        disc(1.75, 0.42, (4.75, 1.95, 0.3), b, rot=(math.radians(-28), math.radians(-16), 0), bevel=0.14)
    elif slug == 'stepper':
        disc(1.85, 0.46, (-3.45, -1.65, 0), a, bevel=0.18)
        capsule(2.1, 0.54, (-3.05, 2.35, 0.54), c, rot=(0, 0, math.radians(90)))
        capsule(2.8, 0.62, (4.55, 1.15, 0.62), a, rot=(0, 0, math.radians(90)))
    elif slug == 'modal':
        rbox((1.9, 2.6, 0.52), (-3.55, 2.15, 0.0), c, rot=(0, 0, math.radians(-6)), bevel=0.22)
        disc(1.2, 0.44, (-3.25, -2.25, 0), a, bevel=0.14)
        arc(1.85, 0.52, 90, 270, (5.45, 0.25, 0.52), a)
    elif slug == 'sheet':
        rbox((2.8, 1.35, 0.48), (-3.35, 1.95, 0.0), c, rot=(0, 0, math.radians(16)), bevel=0.2)
        disc(0.95, 0.44, (-3.3, -0.55, 0), a, bevel=0.14)
        ball(2.35, (4.95, 2.75, 1.15), c)
    elif slug == 'scroll-area':
        capsule(2.6, 0.44, (-3.35, 2.05, 0.44), c)
        capsule(2.4, 0.42, (-3.15, -1.95, 0.42), a)
        capsule(3.4, 0.46, (4.95, -1.25, 0.46), c)
    elif slug == 'checkbox':
        rbox((1.95, 1.95, 0.52), (-3.35, 2.15, 0.0), c, rot=(0, 0, math.radians(-14)), bevel=0.28)
        squircle_frame(1.15, 0.4, 0.4, (-3.55, -1.75, 0.4), a, rot=(0, 0, math.radians(-18)))
        squircle_frame(1.35, 0.45, 0.42, (4.75, 1.35, 0.42), b, rot=(0, 0, math.radians(12)))
    elif slug == 'radio-group':
        disc(1.65, 0.45, (-3.25, 2.15, 0), c, bevel=0.18)
        ball(1.15, (-3.35, -2.25, 1.15), a)
        disc(2.15, 0.45, (4.95, 1.85, 0), a, bevel=0.2)
    elif slug == 'progress':
        capsule(2.6, 0.46, (-3.35, 2.35, 0.46), c)
        ball(1.12, (-3.15, -2.45, 1.12), a)
        capsule(2.8, 0.48, (4.65, 1.45, 0.48), c)
    elif slug == 'spinner':
        arc(2.15, 0.5, 120, 240, (-1.35, 0.0, 0.5), c)
        ball(0.88, (3.95, 2.25, 0.88), b)
        disc(1.75, 0.44, (4.85, -1.85, 0), a, bevel=0.14)
    elif slug == 'glass':
        disc(1.4, 0.44, (-3.25, 2.25, 0), c, bevel=0.14)
        rbox((3.2, 1.0, 0.44), (-3.15, -1.85, 0), a, rot=(0, 0, math.radians(-24)), bevel=0.2)
        ball(1.18, (4.55, 1.65, 1.18), b)
    elif slug == 'conversation':
        ball(0.72, (-3.1, 2.3, 0.72), b)
        disc(1.9, 0.46, (4.7, -1.5, 0), c, bevel=0.18)
    elif slug == 'message':
        capsule(2.2, 0.6, (-3.5, 2.3, 0.6), c)
        capsule(3.0, 0.62, (4.6, -2.1, 0.62), a)
        ball(0.7, (4.6, 2.2, 0.7), c)
    elif slug == 'message-actions':
        ball(0.62, (-3.35, 0.0, 0.62), a)
        ball(0.62, (3.35, 0.0, 0.62), a)
        ball(0.62, (4.69, 0.0, 0.62), c)
        ball(0.62, (6.03, 0.0, 0.62), a)
    elif slug == 'composer':
        disc(1.25, 0.44, (-3.2, 1.85, 0), c, bevel=0.14)
        torus(1.5, 0.5, (4.9, 1.5, 0.5), a)
    elif slug == 'markdown':
        capsule(2.6, 0.42, (-0.8, 2.3, 0.42), a)
        capsule(3.4, 0.42, (4.6, -2.3, 0.42), a)
        ball(0.95, (4.7, 1.6, 0.95), b)
        ball(0.7, (-3.4, 0.0, 0.7), c)
    elif slug == 'code-block':
        ang = math.radians(68)
        capsule(3.2, 0.42, (4.75, 0.2, 0.42), c, rot=(0, 0, ang))
        ball(0.66, (-3.1, 2.3, 0.66), b)
    elif slug == 'reasoning':
        ball(1.1, (4.7, -1.4, 1.1), b)
        ball(0.5, (3.3, 2.2, 0.5), c)
        disc(1.3, 0.44, (-3.3, 1.9, 0), a, bevel=0.14)
    elif slug == 'tool-call':
        prism(1.5, 0.56, 6, (4.8, 1.4, 0.0), c, rot=(0, 0, math.radians(-8)), bevel=0.2)
        ball(0.8, (-3.2, -2.1, 0.8), b)
    elif slug == 'sources':
        rbox((1.9, 2.5, 0.3), (4.8, 1.0, 0.0), a, rot=(0, 0, math.radians(-38)), bevel=0.14)
        ball(0.85, (-3.3, -2.0, 0.85), b)
    elif slug == 'suggestions':
        ang = math.radians(20)
        capsule(2.2, 0.46, (4.5, 1.9, 0.46), b, rot=(0, 0, ang))
        capsule(2.6, 0.46, (4.3, -1.5, 0.46), a, rot=(0, 0, ang))
        capsule(1.8, 0.46, (-3.2, 2.3, 0.46), a, rot=(0, 0, ang))
    elif slug == 'tooltip':
        disc(1.3, 0.44, (-3.3, -1.9, 0), c, bevel=0.14)
        ball(1.0, (4.6, -1.2, 1.0), a)
    elif slug == 'disclosure':
        disc(1.5, 0.45, (4.7, 1.3, 0), c, bevel=0.16)
        ball(0.8, (-3.1, 1.9, 0.8), b)


def overview(p):
    """Behind the overview page: matches shelf() from the approved mock."""
    a, b, c = mat(p['a']), mat(p['b']), mat(p['c'])
    torus(2.35, 0.78, (-7.7, -1.7, 0.78), a)
    ball(0.95, (-6.0, 3.3, 0.95), b)
    torus(2.7, 0.84, (6.0, 5.5, 0.84), a)
    ball(0.8, (5.6, 4.7, 0.8), b)


def market(p):
    """The poster of the style in the Market."""
    a, b, c = mat(p['a']), mat(p['b']), mat(p['c'])
    torus(2.1, 0.76, (1.75, -0.1, 0.76), a)
    ball(0.9, (-2.7, 0.9, 0.9), b)
    disc(1.9, 0.5, (-2.4, -3.2, 0), c, bevel=0.18)
    capsule(4.6, 0.62, (1.9, -3.3, 0.62), b, rot=(0, 0, math.radians(24)))
    ball(0.42, (-0.9, -1.6, 0.42), a)


def parse_args():
    raw = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    parser = argparse.ArgumentParser(add_help=False)
    parser.add_argument('--views', default='card,wide')
    parser.add_argument('--modes', default='light,dark')
    parser.add_argument('--slugs', default='all')
    parser.add_argument('--width', type=int, default=0)
    parser.add_argument('--samples', type=int, default=128)
    parser.add_argument('--quality', type=int, default=88)
    parser.add_argument('--out', default=DEFAULT_OUT)
    return parser.parse_args(raw)


def main():
    opts = parse_args()
    os.makedirs(opts.out, exist_ok=True)
    known = list(scenes(PALETTE))
    all_slugs = known + ['overview', 'market']

    views = [v.strip() for v in opts.views.split(',') if v.strip()]
    modes = [m.strip() for m in opts.modes.split(',') if m.strip()]
    for v in views:
        if v not in VIEWS:
            raise ValueError(f'Unknown view: {v}')
    for m in modes:
        if m not in ('light', 'dark'):
            raise ValueError(f'Unknown mode: {m}')

    wanted = all_slugs if opts.slugs == 'all' else [s.strip() for s in opts.slugs.split(',') if s.strip()]
    unknown = [s for s in wanted if s not in all_slugs]
    if unknown:
        raise ValueError(f'Unknown slugs: {unknown}')

    for slug in wanted:
        for view in views:
            if slug == 'overview' and view != 'wide' or slug == 'market' and view != 'card':
                continue
            cfg = VIEWS[view]
            width = opts.width or cfg['width']
            aw, ah = cfg['aspect']
            height = width * ah // aw
            scale = 16.0 if slug == 'overview' else cfg['scale']
            cam_x = 0.0 if slug == 'overview' else cfg['x']
            if slug == 'market':
                height, scale = width * 85 // 72, 9.4

            for mode in modes:
                dark = mode == 'dark'
                p = NIGHT if dark else PALETTE
                start(width, height, opts.samples, scale=scale, cam_x=cam_x, dark=dark)
                bpy.ops.mesh.primitive_plane_add(size=cfg['plane'])
                finish(mat(p['ground'], 0.6), False)
                if slug == 'overview':
                    overview(p)
                elif slug == 'market':
                    market(p)
                else:
                    is_wide = view == 'wide'
                    scenes(p, wide=is_wide)[slug]()
                    if is_wide:
                        wide_extras(slug, mat(p['a']), mat(p['b']), mat(p['c']))
                name = f"{slug}{cfg['suffix']}{'-dark' if dark else ''}.jpg"
                scene = bpy.context.scene
                scene.render.image_settings.file_format = 'JPEG'
                scene.render.image_settings.quality = opts.quality
                scene.render.filepath = os.path.join(opts.out, name)
                bpy.ops.render.render(write_still=True)
                print(f'RENDERED {name}', flush=True)
    print('ALL DONE', flush=True)


main()
