# Hornea una vista de la portada institucional. Blender -b --factory-startup -P insti_hornea.py -- <a|b> <ancha|alta> <carpeta> <ancho> <muestras>
# Deja: <n>-f.png (terminada), <n>-e.png (solo estructura), <n>-m.png (orden en que se construye: R estructura, G terminada), <n>.bin (destino de cada partícula) y <n>.json (cámara)
import sys, os, time, json, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, insti, insti_luz as il, luz
from base import CAPAS
op, cual, sal, W, N = sys.argv[sys.argv.index("--") + 1:][:5]; W, N = int(W), int(N); t0 = time.time(); insti.escena(op); s = il.preparar(op, cual, W, N); s.cycles.adaptive_threshold = .006; n = f"{sal}/{op}{'-alto' if cual == 'alta' else ''}"; al = s.render.resolution_y / W
CL = {c: i + 1 for i, c in enumerate(("suelo", "suelo2", "estructura", "dentro", "muros", "techo", "techo2", "vidrio", "jardin", "arboles", "quietos", "logo"))}; SOLO_E = {"suelo", "suelo2", "estructura", "dentro"}
for c, col in CAPAS.items():
    for o in col.objects: o.pass_index = CL["logo"] if o.get("clase") == "logo" else CL.get(c, 0)
def ver(E):
    for c, col in CAPAS.items(): col.hide_render = (E and c not in SOLO_E) or c == "astas"
    if not E and "astas" in CAPAS: CAPAS["astas"].hide_render = False
def datos(nombre):
    m = bpy.data.materials.new("d_" + nombre); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); e = t.nodes.new("ShaderNodeEmission"); t.links.new(e.outputs[0], o.inputs[0])
    if nombre == "pos": g = t.nodes.new("ShaderNodeNewGeometry"); a = t.nodes.new("ShaderNodeVectorMath"); a.inputs[1].default_value = (600, 600, 600); t.links.new(g.outputs["Position"], a.inputs[0]); t.links.new(a.outputs[0], e.inputs[0])
    else: g = t.nodes.new("ShaderNodeObjectInfo"); t.links.new(g.outputs["Object Index"], e.inputs[0])
    return m
MD = {k: datos(k) for k in ("pos", "ids")}
def saca(que, w):
    im = s.render.image_settings; v = s.view_layers[0]; d = que != "luz"; s.render.resolution_x = w; s.render.resolution_y = round(w * al); v.material_override = MD.get(que); s.cycles.samples = 1 if d else N; s.cycles.use_denoising = not d; s.cycles.use_adaptive_sampling = not d; s.cycles.pixel_filter_type = "BOX" if d else "BLACKMAN_HARRIS"; s.cycles.filter_width = .01 if d else 1.5; s.world.node_tree.nodes["cielo"].inputs[1].default_value = 0 if d else 1; bpy.data.objects["sol"].hide_render = d
    im.file_format = "OPEN_EXR"; im.color_depth = "32" if d else "16"; s.render.filepath = f"{n}_{que}.exr"; bpy.ops.render.render(write_still=True); return il.lee(s.render.filepath)[..., :3]
M = W // 2; R = {}
for E in (False, True):
    ver(E); L = saca("luz", W).mean(-1); P = saca("pos", M).astype(np.float64); I = saca("ids", M)[..., 0]; R[E] = [L, np.where(P[..., :1] > 0, P - 600, 0), np.round(I).astype(int)]; print("CAPA", "estructura" if E else "terminada", round(time.time() - t0, 1), flush=True)
piso = float(np.median(R[False][0][-40:, :80])); print("PISO", piso)
# orillas: se funden con el gris de la página
h, w = R[False][0].shape; yy, xx = np.mgrid[0:h, 0:w]; sm = lambda a: np.clip(a, 0, 1) ** 2 * (3 - 2 * np.clip(a, 0, 1)); bx = .07 if cual == "ancha" else .05; vin = sm(xx / w / bx) * sm((1 - xx / w) / bx) * sm(yy / h / .10) * sm((1 - yy / h) / .09)
def tono(L): t = il.revela(L, piso); return .94 + (t - .94) * vin
TF, TE = tono(R[False][0]), tono(R[True][0])
def gris(t, ruta): x = np.repeat(t[..., None], 3, 2); hh, ww = t.shape; im = bpy.data.images.new("g", ww, hh); im.colorspace_settings.name = "Non-Color"; a = np.ones((hh, ww, 4), np.float32); a[..., :3] = x; im.pixels.foreach_set(a[::-1].ravel()); im.filepath_raw = ruta; im.file_format = "PNG"; im.save()
gris(TF, n + "-f.png"); gris(TE, n + "-e.png")
# ---------------- en qué momento aparece cada punto (0 a 1)
c01 = lambda a: np.clip(a, 0, 1)
def avance(P): return c01((P[..., 0] + 20) / 116) if op == "a" else c01(np.abs(P[..., 0]) / 52)
def orden(P, I, E):
    u = avance(P); z = c01(P[..., 2] / 13.4); y = c01((P[..., 1] - 13.4) / 49); r = c01(np.hypot(P[..., 0] - (30 if op == "a" else 0), P[..., 1] + 10) / 95); o = np.zeros(I.shape)
    def en(c, v): o[I == CL[c]] = v[I == CL[c]]
    if E: en("suelo", .10 + .55 * u); en("suelo2", .02 + .30 * r); en("estructura", .10 + .52 * u + .30 * z); en("dentro", .42 + .42 * u + .10 * z)
    else: en("suelo", .55 + .35 * u); en("suelo2", 0 * u); en("estructura", .04 * u); en("dentro", .1 + .3 * u); en("muros", .02 + .40 * u + .16 * z); en("techo2", .30 + .36 * u); en("techo", .32 + .38 * u + .10 * y); en("vidrio", .40 + .36 * u + .12 * z); en("jardin", .62 + .16 * u); en("arboles", .70 + .16 * u + .05 * z); en("quietos", .76 + .20 * u); en("logo", .90 + .05 * z)
    return np.where(I == 0, .9, o)
OF, OE = orden(R[False][1], R[False][2], False), orden(R[True][1], R[True][2], True)
a = np.ones((*OF.shape, 4), np.float32); a[..., 0], a[..., 1], a[..., 2] = OE, OF, 0; im = bpy.data.images.new("m", OF.shape[1], OF.shape[0]); im.colorspace_settings.name = "Non-Color"; im.pixels.foreach_set(a[::-1].ravel()); im.filepath_raw = n + "-m.png"; im.file_format = "PNG"; im.save()
# ---------------- partículas: más en los filos y en lo oscuro, así dibujan la nave antes de que se vea sólida
p0, g, le, asp, sx, sy = il.CAM[op][cual]; g = math.radians(g); f = np.array([math.sin(g), math.cos(g), 0]); rng = np.random.default_rng(4); cam = np.array(p0); H = dict(p=p0, g=g, k=le / 36, al=al, sx=sx, sy=sy, piso=piso, cap=[]); B = bytearray()
def siembra(E, cuantas):
    P, I = R[E][1:]; T = (TE if E else TF)[::2, ::2][:P.shape[0], :P.shape[1]]; D = (P - cam) @ f; V = vin[::2, ::2][:P.shape[0], :P.shape[1]]; e = np.zeros(I.shape)
    for ax in (0, 1):
        dd = np.abs(np.diff(D, axis=ax, append=0)) / np.maximum(D, 1); d2 = np.abs(np.diff(dd, axis=ax, append=0)); q = (d2 > .004) | (np.diff(I, axis=ax, append=0) != 0); e = np.maximum(e, q)
        e = np.maximum(e, c01(np.abs(np.diff(T, axis=ax, append=.94)) * 4))
    q = np.where(np.isin(I, (CL["suelo"], 0)), 0, 1.0); tin = c01((.94 - T) / .94); w = (e * 1.0 + tin * .42 + .06) * q * V + e * (1 - q) * .10 * V
    w *= (D < 260) & (I > 0)
    if E: w *= np.where(I == CL["suelo2"], 1.6, 1)
    else: w *= np.where(np.isin(I, (CL["estructura"], CL["dentro"], CL["suelo2"])), .12, np.where(I == CL["arboles"], .55, 1))
    w[-3:] = 0; w[:, -3:] = 0; w /= w.sum(); k = rng.choice(w.size, cuantas, p=w.ravel(), replace=cuantas > (w > 0).sum()); y, x = np.divmod(k, w.shape[1]); X = (x + rng.random(cuantas)) / w.shape[1]; Y = (y + rng.random(cuantas)) / w.shape[0]; d = D.ravel()[k]; o = (OE if E else OF).ravel()[k]; t = T.ravel()[k]
    H["cap"].append(dict(n=int(cuantas), d0=float(d.min()), d1=float(d.max()), i=len(B))); u16 = lambda v: np.round(c01(v) * 65535).astype(np.uint16).tobytes(); u8 = lambda v: np.round(c01(v) * 255).astype(np.uint8).tobytes(); B.extend(u16(X) + u16(Y) + u16((d - d.min()) / (d.max() - d.min())) + u8(o) + u8(t))
m = 1 if cual == "ancha" else .55; siembra(True, 2 * int(23000 * m)); siembra(False, 2 * int(42000 * m)); open(n + ".bin", "wb").write(B)
# comprueba la fórmula de la cámara contra la imagen
P = R[False][1]; y, x = P.shape[0] * 3 // 5, P.shape[1] // 3; v = P[y, x] - cam; d = v @ f; r = np.array([math.cos(g), -math.sin(g), 0]); print("CAMARA", (x + .5) / P.shape[1], .5 + H["k"] * (v @ r) / d - sx, "|", (y + .5) / P.shape[1], al / 2 - (H["k"] * v[2] / d - sy))
json.dump(H, open(n + ".json", "w")); print("LISTA", n, round(time.time() - t0, 1), "s", len(B))
