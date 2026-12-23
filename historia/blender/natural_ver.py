# Prueba rápida. Blender -b --factory-startup -P natural_ver.py -- <ancha|alta|cámara> <salida.png> <ancho> <muestras>
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, natural as N, natural_luz as nl, insti_color as ic, insti_luz as il
from base import MAT
cual, sal, W, M = sys.argv[sys.argv.index("--") + 1:][:4]; t0 = time.time()
N.OP = os.environ.get("OP", "a")
if os.environ.get("CAMX"): v = [float(q) for q in os.environ["CAMX"].split(",")]; N.CAM[cual] = (tuple(v[:3]), *v[3:])
if "," in cual: v = [float(q) for q in cual.split(",")]; N.CAM["x"] = (tuple(v[:3]), *v[3:]); cual = "x"; N.TOMA = os.environ.get("TOMA", "a-ancha")
nl.escena(cual); print("ESCENA", round(time.time() - t0, 1), flush=True)
from base import CAPAS
def foto(sal, W, M, corte=None):
    s = nl.preparar(cual, int(W), int(M)); [setattr(k, "hide_render", True) for c, k in CAPAS.items() if c == "campo_v"]; s.render.use_border = s.render.use_crop_to_border = bool(corte)
    if corte: s.render.border_min_x, s.render.border_min_y, s.render.border_max_x, s.render.border_max_y = corte
    im = s.render.image_settings; im.file_format = "OPEN_EXR"; im.color_depth = "16"; im.color_mode = "RGBA"; s.render.filepath = sal + ".exr"; bpy.ops.render.render(write_still=True); L = il.lee(sal + ".exr"); a = L[..., 3:4]; h, w = a.shape[:2]; y = np.linspace(0, 1, h)[:, None, None]; f = np.array([.003, .30, .72]) * (1 - y) + np.array([.04, .38, .80]) * y; ic.guarda(nl.revela(L[..., :3], nl.EXP) + (1 - a) * f, np.ones((h, w)), sal); print("LISTA", sal, round(time.time() - t0, 1), flush=True)
B = os.environ.get("CORTE"); os.environ.get("SOLO") or foto(sal, W, M, [float(q) for q in B.split(",")] if B else None)
# DETALLE=x0,y0,x1,y1,ancho,muestras;... : acercamientos en la misma corrida
for i, q in enumerate(filter(None, os.environ.get("DETALLE", "").split(";"))): v = q.split(","); foto(sal[:-4] + f"-d{i + 1}.png", v[4], v[5], [float(t) for t in v[:4]])
