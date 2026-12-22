# Sol, cielo, cámara y salida
import bpy, math
from mathutils import Vector
def preparar(w, h, muestras=64):
    s = bpy.context.scene; s.render.engine = "CYCLES"; s.cycles.device = "GPU"; p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "METAL"; p.get_devices()
    for x in p.devices: x.use = x.type == "METAL"
    c = s.cycles; c.samples = muestras; c.use_adaptive_sampling = True; c.adaptive_threshold = .012; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.denoising_use_gpu = True; c.max_bounces = 8; c.diffuse_bounces = 4; c.glossy_bounces = 4; c.transmission_bounces = 6; c.transparent_max_bounces = 16; c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 6; c.use_light_tree = True
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = 100; s.view_settings.view_transform = "AgX"; s.view_settings.look = "AgX - Medium High Contrast"; s.view_settings.exposure = 0.55; s.render.use_persistent_data = True
def sol(azimut, alto, fuerza, color=(1, .90, .76), ang=.6):
    o = bpy.data.objects.get("sol") or bpy.data.objects.new("sol", bpy.data.lights.new("sol", "SUN")); l = o.data; l.energy = fuerza; l.color = color; l.angle = math.radians(ang)
    if not o.users_scene: bpy.context.scene.collection.objects.link(o)
    a, e = math.radians(azimut), math.radians(alto); d = Vector((math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e))); o.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); return d
def cielo(f, color=(.62, .78, 1.0), abajo=(.85, .86, .88)):
    s = bpy.context.scene; w = s.world or bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links; n.clear(); o = n.new("ShaderNodeOutputWorld"); b = n.new("ShaderNodeBackground"); b.name = "cielo"; g = n.new("ShaderNodeTexCoord"); x = n.new("ShaderNodeSeparateXYZ"); r = n.new("ShaderNodeValToRGB"); l.new(g.outputs["Generated"], x.inputs[0]); l.new(x.outputs[2], r.inputs[0]); l.new(r.outputs[0], b.inputs[0]); l.new(b.outputs[0], o.inputs[0]); b.inputs[1].default_value = f
    e = r.color_ramp.elements; e[0].position = 0; e[0].color = (.92, .95, 1, 1); e[1].position = .75; e[1].color = (*color, 1); return b
def camara(p, t, lente, sx=0, sy=0):
    s = bpy.context.scene; o = bpy.data.objects.get("cam") or bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); c = o.data
    if not o.users_scene: s.collection.objects.link(o)
    s.camera = o; o.location = p; o.rotation_euler = (Vector(t) - Vector(p)).to_track_quat("-Z", "Y").to_euler(); c.lens = lente; c.shift_x = sx; c.shift_y = sy; c.clip_end = 3000; c.sensor_width = 36; c.sensor_fit = "HORIZONTAL"; return o
def render(ruta, muestras=None, fmt="JPEG"):
    s = bpy.context.scene
    if muestras: s.cycles.samples = muestras
    s.render.image_settings.file_format = fmt; s.render.filepath = ruta
    if fmt == "JPEG": s.render.image_settings.quality = 93
    bpy.ops.render.render(write_still=True)
