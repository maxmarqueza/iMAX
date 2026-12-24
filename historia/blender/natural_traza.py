# Para volver a dibujar la nave en puntos o en grabado: de qué es cada punto de la imagen y hacia dónde mira. Lo aprovecha tools/traza-natural.mjs
# Blender -b --factory-startup -P natural_traza.py -- <c-ancha|c-alta> <carpeta> <ancho>
# Deja, sin suavizar: <toma>-pos, -nor e -ids.npy (dónde está cada punto, hacia dónde mira y de qué pieza es), <toma>-clase.npy (ver CLASE; 0, el paisaje) y, a la mitad, <toma>-luz.npy (la luz sola, como si todo fuera blanco). Sigue natural_grabado.py
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, natural as N, natural_luz as nl, insti_luz as il
from base import CAPAS, MAT
cual, sal, W, *MU = sys.argv[sys.argv.index("--") + 1:]; W, MU = int(W), int(MU[0]) if MU else 32; t0 = time.time(); nl.escena(cual); s = nl.preparar(cual, W, MU); n = f"{sal}/{cual}"; al = N.CAM[cual][3]; print("ESCENA", round(time.time() - t0, 1), flush=True)
CL = {c: i + 1 for i, c in enumerate(("suelo", "estructura", "dentro", "muros", "techo", "techo2", "vidrio", "jardin", "arboles", "quietos", "logo", "fondo", "astas"))}
for c, k in CAPAS.items():
    k.hide_render = c in ("campo_v", "luces")
    for o in k.objects: o.pass_index = 1 if c in ("pasto", "campo_v") else CL["logo"] if o.get("clase") == "logo" else CL.get(c, 0)
for c in bpy.data.collections:
    if c.name.startswith("p_"): [setattr(o, "pass_index", 1) for o in c.objects]
for o in bpy.data.objects:          # lo que se siembra o es muy chico se distingue aparte: 20 piso exacto, 21 terreno, 22 agua, 23 muro de piedra
    b = o.name.split(".")[0]; k = {"piso_llano": 20, "terreno": 21}.get(b)
    if k: o.pass_index = k
def datos(que):
    m = bpy.data.materials.new("d_" + que); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); e = t.nodes.new("ShaderNodeEmission"); t.links.new(e.outputs[0], o.inputs[0])
    if que in ("pos", "nor"): g = t.nodes.new("ShaderNodeNewGeometry"); a = t.nodes.new("ShaderNodeVectorMath"); a.inputs[1].default_value = ((9000,) if que == "pos" else (2,)) * 3; t.links.new(g.outputs["Position" if que == "pos" else "True Normal"], a.inputs[0]); t.links.new(a.outputs[0], e.inputs[0])
    elif que == "ids": g = t.nodes.new("ShaderNodeObjectInfo"); t.links.new(g.outputs["Object Index"], e.inputs[0])
    else: t.nodes.remove(e); d = t.nodes.new("ShaderNodeBsdfDiffuse"); d.inputs[0].default_value = (1, 1, 1, 1); t.links.new(d.outputs[0], o.inputs[0])
    return m
cielo = s.world.node_tree.nodes["cielo"]; luces = [o for o in bpy.data.objects if o.type == "LIGHT"]
def saca(que, w, mu):
    d = que != "luz"; im = s.render.image_settings; s.render.resolution_x = w; s.render.resolution_y = round(w * al); s.view_layers[0].material_override = datos(que); c = s.cycles; c.samples = 1 if d else mu; c.use_denoising = not d; c.use_adaptive_sampling = not d; c.pixel_filter_type = "BOX" if d else "BLACKMAN_HARRIS"; c.filter_width = .01 if d else 1.35; cielo.inputs[1].default_value = 0 if d else nl.FC
    for o in luces: o.hide_render = d or o.name != "sol"
    im.file_format = "OPEN_EXR"; im.color_mode = "RGBA"; im.color_depth = "32"; s.render.filepath = f"{n}_{que}.exr"; bpy.ops.render.render(write_still=True); a = il.lee(s.render.filepath); print("CAPA", que, a.shape, round(time.time() - t0, 1), flush=True); return a
if not os.path.exists(n + "-ids.npy"):
    p = saca("pos", W, 1); np.save(n + "-pos.npy", np.where(p[..., :1] > 0, p[..., :3] - 9000, 0).astype(np.float32)); p = saca("nor", W, 1); np.save(n + "-nor.npy", np.where(p[..., :1] > 0, p[..., :3] - 2, 0).astype(np.float32)); p = saca("ids", W, 1); np.save(n + "-ids.npy", np.round(p[..., 0]).astype(np.uint8))
if not os.path.exists(n + "-luz.npy"): np.save(n + "-luz.npy", saca("luz", W // 2, MU).astype(np.float32))
P, D, I = (np.load(f"{n}-{k}.npy") for k in ("pos", "nor", "ids")); x, y, z = P[..., 0], P[..., 1], P[..., 2]; A = np.abs(D)
# CLASE: 1 muro que mira al frente (-y) · 2 muro que mira al costado (-x) · 3 lo horizontal de la nave · 4 lo inclinado y lo curvo · 5 piedra · 6 y 7 cristal al frente y al costado · 8 patio y plaza · 9 agua · 10 logotipo · 11 plantas de la terraza
firme = np.maximum(N.duro(x, y), N.plaza(x, y)) > 0; terraza = (I == 9) & (z > 8.4) & (x > -21) & (x < 12) & (y > -5) & (y < 24)
K = np.where(A[..., 1] > .9, 1, np.where(A[..., 0] > .9, 2, np.where(D[..., 2] > .9, 3, 4))); K = np.where((I == 7) & (K < 3), K + 5, K); K = np.where((I == 4) & (x < -22) & (z < 7), 5, K); K = np.where(np.isin(I, (20, 21)) & firme, 8, K)
K = np.where((I == 8) & (x > -21) & (x < 5.4) & (y > -17.6) & (y < -9.4) & (D[..., 2] > .9) & (z < .3), 9, K); K = np.where(I == 11, 10, K); K = np.where(terraza, 11, K); nave = (~np.isin(I, (0, 1, 9, 12)) | terraza) & (~np.isin(I, (20, 21)) | firme); K = np.where(nave, K, 0)
np.save(n + "-clase.npy", K.astype(np.uint8)); print("LISTA", n, {int(k): int((K == k).sum()) for k in np.unique(K)}, round(time.time() - t0, 1))
