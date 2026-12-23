# Hornea una toma de la portada con colores reales. Blender -b --factory-startup -P natural_hornea.py -- <a-ancha|a-alta|b-ancha|b-alta> <carpeta> <ancho> <muestras>
# Deja: -v.png (el terreno vacío), -e.png (piso y estructura), -f.png (todo terminado), las tres con el cielo transparente; -m.png (R y G: en qué momento aparece cada punto, B: qué tan lejos está) y .json (cámara y luz)
import sys, os, time, json, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, natural as N, natural_luz as nl, insti_luz as il
from base import CAPAS, MAT
cual, sal, W, MU = sys.argv[sys.argv.index("--") + 1:][:4]; W, MU = int(W), int(MU); t0 = time.time(); sl, (tx, ty, tz) = nl.escena(cual); s = nl.preparar(cual, W, MU); n = f"{sal}/{cual}"; al = N.CAM[cual][3]; mm = bpy.data.meshes.new("tapon"); mm.from_pydata([(9, -6, -.02), (102, -6, -.02), (102, 63, -.02), (9, 63, -.02)], [], [(0, 1, 2, 3)]); mm.materials.append(MAT["suelo"]); import base; base.capa("campo_v").objects.link(bpy.data.objects.new("tapon", mm))
CL = {c: i + 1 for i, c in enumerate(("suelo", "estructura", "dentro", "muros", "techo", "techo2", "vidrio", "jardin", "arboles", "quietos", "logo", "fondo", "astas"))}; VE = dict(v={"suelo", "fondo", "campo_v"}, e={"suelo", "fondo", "pasto", "estructura", "dentro"}, f=set(CAPAS) - {"campo_v"})
for c, k in CAPAS.items():
    for o in k.objects: o.pass_index = 1 if c in ("pasto", "campo_v") else CL["logo"] if o.get("clase") == "logo" else CL.get(c, 0)
for c in bpy.data.collections:
    if c.name.startswith("p_"): [setattr(o, "pass_index", 1) for o in c.objects]
vacio = MAT["suelo"].node_tree.nodes["vacio"]; cielo = s.world.node_tree.nodes["cielo"]
def ver(modo):
    for c, k in CAPAS.items(): k.hide_render = c not in VE[modo] and not (c == "luces" and modo == "f")
    vacio.outputs[0].default_value = 1 if modo == "v" else 0
def datos(que):
    m = bpy.data.materials.new("d_" + que); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); e = t.nodes.new("ShaderNodeEmission"); t.links.new(e.outputs[0], o.inputs[0])
    if que == "pos": g = t.nodes.new("ShaderNodeNewGeometry"); a = t.nodes.new("ShaderNodeVectorMath"); a.inputs[1].default_value = (9000,) * 3; t.links.new(g.outputs["Position"], a.inputs[0]); t.links.new(a.outputs[0], e.inputs[0])
    elif que == "piso": g = t.nodes.new("ShaderNodeObjectInfo"); a = t.nodes.new("ShaderNodeMath"); a.operation = "COMPARE"; a.inputs[1].default_value = 1; a.inputs[2].default_value = .4; t.links.new(g.outputs["Object Index"], a.inputs[0]); t.links.new(a.outputs[0], e.inputs[0])
    elif que == "blanco": t.nodes.remove(e); d = t.nodes.new("ShaderNodeBsdfDiffuse"); d.inputs[0].default_value = (1, 1, 1, 1); t.links.new(d.outputs[0], o.inputs[0])
    else: g = t.nodes.new("ShaderNodeObjectInfo"); t.links.new(g.outputs["Object Index"], e.inputs[0])
    return m
MD = {k: datos(k) for k in ("pos", "ids", "piso", "blanco")}; luces = [o for o in bpy.data.objects if o.type == "LIGHT"]
def saca(modo, que="luz", w=W, mu=MU):
    ver(modo); d = que in ("pos", "ids"); dt = d or que == "piso"; im = s.render.image_settings; v = s.view_layers[0]; s.render.resolution_x = w; s.render.resolution_y = round(w * al); v.material_override = MD.get(que); c = s.cycles; c.samples = 1 if d else 12 if que == "piso" else mu; c.use_denoising = not dt; c.use_adaptive_sampling = not dt; c.pixel_filter_type = "BOX" if d else "BLACKMAN_HARRIS"; c.filter_width = .01 if d else 1.35; cielo.inputs[1].default_value = 0 if dt else nl.FC
    for o in luces: o.hide_render = dt or que == "blanco" or (o.name != "sol" and modo != "f")
    im.file_format = "OPEN_EXR"; im.color_mode = "RGBA"; im.color_depth = "32" if d else "16"; s.render.filepath = f"{n}_{modo}{que}.exr"; bpy.ops.render.render(write_still=True); a = il.lee(s.render.filepath); print("CAPA", modo, que, round(time.time() - t0, 1), flush=True); return a
def png(a, ruta): h, w = a.shape[:2]; im = bpy.data.images.new("s", w, h, alpha=True); im.colorspace_settings.name = "Non-Color"; im.alpha_mode = "STRAIGHT"; x = np.ones((h, w, 4), np.float32); x[..., :a.shape[2]] = a; im.pixels.foreach_set(np.clip(x, 0, 1)[::-1].ravel()); im.filepath_raw = ruta; im.file_format = "PNG"; im.save(); bpy.data.images.remove(im)
for m in "" if os.environ.get("MAPA") else "fev":          # las dos etapas de la obra solo se ven un momento: van más chicas
    L = saca(m, "luz", W, MU) if m == "f" else saca(m, "luz", W // 2, max(8, MU * 5 // 8)); a = np.clip(L[..., 3:4], 0, 1); c = np.where(a > 1e-3, L[..., :3] / np.maximum(a, 1e-3), 0); png(np.concatenate([nl.revela(c, nl.EXP), a], -1), f"{n}-{m}.png")
c01 = lambda a: np.clip(a, 0, 1); M = W // 2; K = saca("e", "blanco", 320); P0 = saca("e", "pos", 320)[..., :3] - 9000; q = (P0[..., 1] > -27) & (P0[..., 1] < -9) & (P0[..., 0] > 20) & (P0[..., 0] < 118) & (K[..., 3] > .9); cie = [float(np.median(K[..., i][q])) for i in range(3)]; print("CIELO", cie)
R = {}
for m in "fe": p = saca(m, "pos", M).astype(np.float64); i = saca(m, "ids", M)[..., 0]; R[m] = (np.where(p[..., :1] > 0, p[..., :3] - 9000, 0), np.round(i).astype(int))
def orden(P, I, E):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; u = c01((x + 34) / 165); h = c01(z / 17); o = np.zeros(I.shape); lejos = np.hypot(np.maximum(np.abs(x - 35) - 100, 0), np.maximum(np.abs(y - 5) - 70, 0))
    def en(c, v): o[I == CL[c]] = np.broadcast_to(v, I.shape)[I == CL[c]]
    if E: en("suelo", .02 + .46 * c01(np.hypot(x - 30, 1.3 * y) / 120)); en("estructura", .10 + .52 * u + .30 * h); en("dentro", .40 + .42 * u + .12 * h)
    else: en("suelo", .30 + .42 * u); en("estructura", .04 + .1 * u); en("dentro", .1 + .3 * u); en("muros", .03 + .42 * u + .16 * h); en("techo2", .28 + .38 * u); en("techo", .30 + .40 * u + .06 * c01((y - 13) / 49)); en("vidrio", .36 + .38 * u + .12 * h); en("jardin", .56 + .20 * u); en("arboles", .60 + .26 * u + .05 * h); en("quietos", .72 + .22 * u); en("logo", .10 + .42 * u + .16 * h); en("astas", .66 + .2 * u)
    q = np.maximum(o, .012); q = np.where((I == CL["fondo"]) | (I == 0), 0 if E else 1, q); return q
p0, g = np.array(N.CAM[cual][0]), math.radians(N.CAM[cual][1]); f = np.array([math.sin(g), math.cos(g), 0]); D = (R["f"][0] - p0) @ f; d0, d1 = 40.0, 330.0; OF = orden(*R["f"], False); OF[(R["f"][1] == 1) & (D < N.REAL.CERCA[cual] + 16)] = 0          # el pasto del primer plano (0) está siempre terminado: no cambia con la obra
png(np.stack([orden(*R["e"], True), OF, np.where(R["f"][1] > 1, .04 + .96 * c01((D - d0) / (d1 - d0)), 0)], -1), n + "-m.png")
P = R["f"][0]; y, x = P.shape[0] * 3 // 5, P.shape[1] // 3; v = P[y, x] - p0; d = v @ f; r = np.array([math.cos(g), -math.sin(g), 0]); _, _, le, _, sx, sy = N.CAM[cual]; print("CAMARA", (x + .5) / P.shape[1], .5 + le / 36 * (v @ r) / d - sx, "|", (y + .5) / P.shape[1], al / 2 - (le / 36 * v[2] / d - sy))
sol = nl.luz.sol(*nl.SOL, nl.FS, nl.CS, .55); json.dump(dict(p=list(N.CAM[cual][0]), g=g, k=le / 36, al=al, sx=sx, sy=sy, d=[d0, d1], sol=[round(c, 5) for c in sol], luz=[nl.FS / math.pi * c for c in nl.CS], cielo=cie, exp=nl.EXP), open(n + ".json", "w"), separators=(",", ":")); print("LISTA", n, round(time.time() - t0, 1))
