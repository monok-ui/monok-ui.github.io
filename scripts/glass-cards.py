"""Renders the background pictures for the Liquid Glass overview cards.

Each component gets one still scene in the same rose, coral, yellow, and crimson palette,
shot straight down with an orthographic camera so edges stay crisp behind the glass.
Usage: blender -b --factory-startup -P scripts/glass-cards.py -- [width] [samples] [slugs] [out_dir]
Needs Blender 5.2 and an NVIDIA card (Cycles on OptiX). Writes <slug>.jpg into public/liquid-glass
by default. Omit [slugs] or pass "all" to render every scene.
"""

import math
import os
import sys
import bpy
from mathutils import Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_OUT = os.path.join(ROOT, 'public', 'liquid-glass')

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
WIDTH = int(args[0]) if len(args) > 0 else 1440
SAMPLES = int(args[1]) if len(args) > 1 else 128
ONLY = args[2] if len(args) > 2 else 'all'
OUT = args[3] if len(args) > 3 else DEFAULT_OUT

PALETTE = dict(ground='#f59bb8', a='#ee3a1b', b='#ffcf5c', c='#8f0f35')


def lin(hex_color):
    vals = [int(hex_color[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in vals) + (1.0,)


def start():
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
    cycles.samples = SAMPLES
    cycles.use_denoising = True
    scene.render.resolution_x = WIDTH
    scene.render.resolution_y = WIDTH * 3 // 4
    for view in ('Khronos PBR Neutral', 'Standard'):
        try:
            scene.view_settings.view_transform = view
            break
        except TypeError:
            pass
    cam = bpy.data.cameras.new('cam')
    cam.type = 'ORTHO'
    cam.ortho_scale = 4.6
    cam_obj = bpy.data.objects.new('cam', cam)
    cam_obj.location = (0, 0, 12)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    world = bpy.data.worlds.new('world')
    scene.world = world
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = (1, 0.96, 0.95, 1)
    bg.inputs[1].default_value = 0.55

    key = bpy.data.lights.new('key', 'SUN')
    key.energy = 3.1
    key.angle = math.radians(9)
    key.color = (1, 0.97, 0.92)
    key_obj = bpy.data.objects.new('key', key)
    key_obj.rotation_euler = Vector((0.75, -0.8, -1)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.collection.objects.link(key_obj)

    soft = bpy.data.lights.new('soft', 'AREA')
    soft.energy = 130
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


def scenes(p):
    a, b, c = mat(p['a']), mat(p['b']), mat(p['c'])

    # Approved six (kept verbatim so the script can reproduce all 23).
    def button():
        torus(1.62, 0.62, (0.95, -0.95, 0.62), a)

    def slider():
        for i in range(-4, 5):
            rod(0.5, i * 0.98 + 0.2, b if i == 1 else a, 0.05)

    def tab_bar():
        ball(1.18, (0, 0.28, 1.18), a)

    def menu():
        z = 0.5
        top, mid, low = 1.3, 0, -1.3
        x = 0.75
        k = 0.65 * 1.3333
        pts = [
            ((-4, top, z), (-5, top, z), (-3, top, z)),
            ((x, top, z), (x - 1, top, z), (x + k, top, z)),
            ((x, mid, z), (x + k, mid, z), (x - 0.4, mid, z)),
            ((-x, mid, z), (-x + 0.4, mid, z), (-x - k, mid, z)),
            ((-x, low, z), (-x - k, low, z), (-x + 1, low, z)),
            ((4, low, z), (3, low, z), (5, low, z)),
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
    }


def main():
    os.makedirs(OUT, exist_ok=True)
    known = list(scenes(PALETTE))
    wanted = known if ONLY == 'all' else [slug.strip() for slug in ONLY.split(',') if slug.strip()]
    unknown = [slug for slug in wanted if slug not in known]
    if unknown:
        raise ValueError(f'Unknown card slugs: {unknown}')

    for slug in wanted:
        start()
        bpy.ops.mesh.primitive_plane_add(size=40)
        finish(mat(PALETTE['ground'], 0.6), False)
        scenes(PALETTE)[slug]()
        scene = bpy.context.scene
        scene.render.image_settings.file_format = 'JPEG'
        scene.render.image_settings.quality = 88
        scene.render.filepath = os.path.join(OUT, f'{slug}.jpg')
        bpy.ops.render.render(write_still=True)
        print(f'RENDERED {slug}.jpg', flush=True)
    print('ALL DONE', flush=True)


main()
