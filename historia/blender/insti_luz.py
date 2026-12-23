# Cámara, luz y revelado de la portada institucional: la imagen sale en una sola tinta. t = .94 es el gris de la página, 1 blanco y 0 azul marino
import bpy, math, os, numpy as np
from mathutils import Vector
import luz
# cámara de arquitectura: horizontal, con descentramiento, para que todas las verticales queden derechas. (lugar, rumbo en grados, lente, alto/ancho, descentrar x, descentrar y)
CAM = {"a": {"ancha": ((-66, -90, 34), 41.5, 35, .6, 0, -.24), "alta": ((-60, -84, 52), 38, 33.5, 1.25, .045, -.43)}, "b": {"ancha": ((0, -112, 14), 0, 33, .6, 0, -.05), "alta": ((0, -112, 32), 0, 74, 1.25, 0, -.545)}}
SOL = {"a": (152, 40), "b": (155, 40)}
def camara(op, cual):
    p, g, l, al, sx, sy = CAM[op][cual] if cual in CAM[op] else (lambda v: (tuple(v[:3]), *v[3:]))([float(q) for q in cual.split(',')]); g = math.radians(g); luz.camara(p, (p[0] + math.sin(g), p[1] + math.cos(g), p[2]), l, sx, sy); return al
def preparar(op, cual, w, n):
    al = camara(op, cual); luz.preparar(w, round(w * al), n); s = bpy.context.scene; s.view_settings.view_transform = "Raw"; s.view_settings.look = "None"; s.view_settings.exposure = 0; luz.sol(*SOL[op], 2.6, (1, 1, 1), 1.2); b = luz.cielo(1.0); r = b.id_data.nodes; b.inputs[0].links and b.id_data.links.remove(b.inputs[0].links[0]); b.inputs[0].default_value = (1, 1, 1, 1); s.cycles.max_bounces = 6; return s
def lee(ruta): im = bpy.data.images.load(ruta, check_existing=False); w, h = im.size; a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); bpy.data.images.remove(im); return a.reshape(h, w, 4)[::-1]
def revela(L, piso):
    """L: luz lineal. piso: luz del suelo parejo, que debe quedar igual que el fondo de la página"""
    x = np.maximum(L, 0) / piso; t = .94 * x ** .50; t = np.where(t > .94, .94 + .06 * (1 - np.exp(-(t - .94) / .10)), t); k = .16; return np.clip(np.where(t < .94, .94 * np.maximum(0, (t / .94 - k) / (1 - k)) ** 1.0, t), 0, 1)
def guarda(t, ruta, azul=True):
    t = t[..., None]; c = np.array([12, 34, 73]) / 255; rgb = c + (1 - c) * t if azul else np.repeat(t, 3, 2); h, w = rgb.shape[:2]; im = bpy.data.images.new("sal", w, h); a = np.ones((h, w, 4), np.float32); a[..., :3] = rgb; im.colorspace_settings.name = "Non-Color"; im.pixels.foreach_set(a[::-1].ravel()); im.filepath_raw = ruta; im.file_format = "PNG"; im.save(); bpy.data.images.remove(im)
def foto(op, cual, ruta, w, n):
    s = preparar(op, cual, w, n); im = s.render.image_settings; im.file_format = "OPEN_EXR"; im.color_depth = "16"; s.render.filepath = ruta + ".exr"; bpy.ops.render.render(write_still=True); L = lee(ruta + ".exr")[..., :3].mean(-1); q = L[-30:, :60]; print("PISO", float(np.median(q)), "MAX", float(L.max())); guarda(revela(L, float(np.median(q))), ruta)
