# Portada institucional a color: paletas, luz y revelado. Usa las dos escenas de insti.py (a, la sede · b, la fachada)
# El piso no lleva color propio: sale transparente, solo con su sombra, para que se vea el fondo de la página
import bpy, math, numpy as np
import insti, insti_luz as il, luz
from base import *
lin = lambda h: tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
# fondo: colores de arriba a abajo [(altura 0-1, color)] · piso: color del suelo con sol · pinta: color de cada material
CLARO = dict(blanco="#f7f7f4", panel="#f4f5f4", cubierta="#f5f6f6", losa="#f3f1ec", gris="#c4c9cf", gris2="#dfe1e2", puerta="#eef1f3", marco_b="#f2f3f3", piedra="#cfcac2", firme="#d9d6cf", interior="#e6e1d8", mueble="#3b3a3c", raya="#ffffff", bulto1="#c9c0b2", bulto2="#9c907f", bulto3="#2b4a78", caja_t="#f8f8f6", cab_bla="#f6f6f4", corteza="#6d5b4c", carton="#c99c69", madera="#b98a5e")
# Max (2026-12-23): colores «más masculinos, más profesionales y súper institucional»: marino, acero, grafito y piedra; nada rosado ni pastel
PAL = {
    "acero": dict(op="a", fondo=[(0, "#7f97b3"), (.40, "#b3c2d3"), (1, "#e3e8ec")], piso="#c9d3dd", exp=.80, sol=(3.1, (1, .96, .89)), cielo=(.76, (.84, .93, 1.10)), hoja="#66785f", cristal="#1f4270", agua="#12315a", dentro=1.2, brillo=[(.86, .56, .66, .45, "#dfe6ec"), (.08, .08, .60, .40, "#5f7a9a")],
        pinta=dict(marino="#0c2249", marino2="#0c2249", marco="#0c2249", acero_b="#34557f", rack="#34557f", junta="#8ea2b9", pasto_="#74866a", cab_tinta="#0f2c5c", traga="#7f9dbf", losa="#e9ebec")),
    "grafito": dict(op="b", claro=1, fondo=[(0, "#2a3038"), (.33, "#545d67"), (.64, "#a2a9af"), (1, "#d9dcde")], piso="#b9bfc4", exp=.80, sol=(3.1, (1, .965, .91)), cielo=(.78, (.92, .95, 1.04)), hoja="#66735e", cristal="#1b3357", agua="#0f2444", dentro=1.2, brillo=[(.84, .58, .60, .38, "#c3c8cc"), (.10, .06, .60, .45, "#1c2128")],
        pinta=dict(panel="#3f4853", cubierta="#c9cccf", marino="#0c2249", marino2="#262c34", marco="#141c28", acero_b="#3a444f", rack="#3a444f", junta="#e3e6e8", pasto_="#717f66", cab_tinta="#0f2c5c", traga="#8d9aa8", madera="#8a6a4a", puerta="#d9dcdf", losa="#e6e7e7")),
    "marino": dict(op="a", fondo=[(0, "#0a1c3d"), (.36, "#234270"), (.72, "#5f7ea6"), (1, "#a9b9cb")], piso="#6d8ab2", exp=1.35, sol=(.62, (.84, .91, 1.0)), cielo=(.56, (.68, .83, 1.14)), hoja="#4f6a66", cristal="#12284f", agua="#0a1c3d", noche=1, dentro=.34, fuera=.22, brillo=[(.88, .62, .64, .45, "#8fa8c6"), (.12, .10, .60, .45, "#071530")],
        pinta=dict(marino="#0c2249", marino2="#0c2249", marco="#0a1c3d", acero_b="#2b4f82", rack="#2b4f82", junta="#a9bdd8", pasto_="#4e6c66", cab_tinta="#12315f", traga="#ffd9a0")),
}
def nodos(m, *t): return [n for n in m.node_tree.nodes if n.type in t]
def pinta(P):
    D = {**CLARO, **P["pinta"]}
    for n, m in MAT.items():
        if n == "suelo": c = (.66, .66, .66)
        elif n == "hoja_i": c = lin(P["hoja"])
        elif n in ("cristal", "vidrio", "vidrio_claro", "vidrio_auto"): c = tuple(.35 * v for v in lin(P["cristal"]))
        elif n == "agua": c = tuple(.5 * v for v in lin(P["agua"]))
        elif n in D: c = lin(D[n])
        else:
            q = nodos(m, "BSDF_PRINCIPLED")
            if not q: continue
            v = q[0].inputs["Base Color"].default_value[0]; k = min(1, v / .5); a = lin("#1a2c4e"); c = tuple(v * (k + (1 - k) * (.35 + a[i] / max(a) * .9)) for i in range(3))
        for q in nodos(m, "BSDF_PRINCIPLED"): q.inputs["Base Color"].default_value = (*c, 1)
        for q in nodos(m, "BSDF_DIFFUSE", "BSDF_TRANSLUCENT"): q.inputs[0].default_value = (*c, 1)
    t = lin(P["cristal"]); k = max(t)
    for q in nodos(MAT["cristal"], "BSDF_TRANSPARENT"): q.inputs[0].default_value = (*(.55 + .4 * v / k for v in t), 1)
def lampara(nombre, x0, y0, x1, y1, z, w, color=(1, .74, .46)):
    l = bpy.data.lights.new(nombre, "AREA"); l.shape = "RECTANGLE"; l.size = abs(x1 - x0); l.size_y = abs(y1 - y0); l.energy = w; l.color = color; o = bpy.data.objects.new(nombre, l); capa("luces").objects.link(o); o.location = ((x0 + x1) / 2, (y0 + y1) / 2, z); o.visible_camera = False; return o
def acentos(op, P):
    """plafones de madera bajo las losas y, de noche, la luz de adentro"""
    insti.mat("plafon", .4, .6, .2); MAT["plafon"].node_tree.nodes; n = P.get("noche"); m = Malla()
    if op == "a":
        for x0, y0, x1, y1, z in ((-21.6, -3.6, 8.1, 20, 8.17),): m.caja(x0, y0, z, x1, y1, z + .02, "plafon")
        for z in (8.1, 3.9): lampara("adentro", -18.5, -.5, 5, 13, z, (9000 if n else 700) * P.get("dentro", 1), (1, .78, .50) if n else (1, .90, .78))
        if n: lampara("andenes", 10, 10.4, 96, 13, 5.3, 9000 * P["fuera"], (1, .72, .46)); lampara("vuelo", -21, -3.4, 8, -1.2, 8.1, 1500 * P["dentro"], (1, .78, .50))
    else:
        m.caja(-14.9, -1.4, 15.33, 14.9, 13, 15.36, "plafon")
        lampara("adentro", -12, 4, 12, 20, 8.8, (12000 if n else 1300) * P.get("dentro", 1), (1, .78, .50) if n else (1, .90, .78))
        if n: lampara("andenes", -52, 10.4, -14, 13, 5.3, 4200 * P["fuera"], (1, .72, .46)); lampara("andenes", 14, 10.4, 52, 13, 5.3, 4200 * P["fuera"], (1, .72, .46)); lampara("vuelo", -13, -1, 13, 3, 15.2, 5000 * P["dentro"], (1, .78, .50))
    pon(m, "plafon", "techo2")
    if n:
        for q in nodos(MAT["traga"], "BSDF_PRINCIPLED"): q.inputs["Emission Color"].default_value = (1, .70, .40, 1); q.inputs["Emission Strength"].default_value = .34
    for q in nodos(MAT["plafon"], "BSDF_PRINCIPLED"): q.inputs["Base Color"].default_value = (*lin(P.get("madera", "#b98a5e")), 1)
def aparta_rampas():
    """la superficie de las rampas también es piso: se aparta de sus muretes"""
    import bmesh
    for c in list(CAPAS["estructura"].objects):
        if not c.name.startswith("rampas"): continue
        k = [i for i, m in enumerate(c.data.materials) if m.name.startswith("suelo")]; d2 = c.data.copy()
        for d, quita in ((c.data, True), (d2, False)):
            b = bmesh.new(); b.from_mesh(d); bmesh.ops.delete(b, geom=[f for f in b.faces if (f.material_index in k) == quita], context="FACES"); b.to_mesh(d); b.free()
        o = bpy.data.objects.new("rampa_piso", d2); o.matrix_world = c.matrix_world; capa("estructura").objects.link(o)
def escena(pal):
    P = PAL[pal]; sl = insti.escena(P["op"]); pinta(P); acentos(P["op"], P); aparta_rampas()
    for col in CAPAS.values():
        for o in col.objects: o.color = (1, 0, 0, 1) if o.name.startswith(("rampa_piso", "suelo")) else (0, 0, 0, 1)
    return P
def preparar(pal, cual, w, n):
    P = PAL[pal]; s = il.preparar(P["op"], cual, w, n); f, c = P["sol"]; luz.sol(*P.get("rumbo", il.SOL[P["op"]]), f, c, 1.2); b = s.world.node_tree.nodes["cielo"]; f, c = P["cielo"]; b.inputs[0].default_value = (*c, 1); b.inputs[1].default_value = f; s.cycles.max_bounces = 8; s.render.film_transparent = True; return s
def revela(L, e): t = np.maximum(L * e, 0) ** (1 / 2.2); return np.where(t > .84, .84 + .16 * (1 - np.exp(-(t - .84) / .16)), t)
def mascara():
    m = bpy.data.materials.new("mascara"); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); e = t.nodes.new("ShaderNodeEmission"); g = t.nodes.new("ShaderNodeObjectInfo"); q = t.nodes.new("ShaderNodeSeparateColor"); t.links.new(g.outputs["Color"], q.inputs[0]); t.links.new(q.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], o.inputs[0]); return m
def toma(s, ruta, M=None):
    """una imagen con luz (M vacío) o la parte de cada punto que es piso"""
    im = s.render.image_settings; im.file_format = "OPEN_EXR"; im.color_depth = "16"; im.color_mode = "RGBA"; v = s.view_layers[0]; v.material_override = M; n = s.cycles.samples; b = s.world.node_tree.nodes["cielo"]; f = b.inputs[1].default_value; l = [o for o in bpy.data.objects if o.type == "LIGHT"]
    if M: s.cycles.samples = 24; s.cycles.use_denoising = False; b.inputs[1].default_value = 0; [setattr(o, "hide_render", True) for o in l]
    s.render.filepath = ruta; bpy.ops.render.render(write_still=True); a = il.lee(ruta)
    if M: s.cycles.samples = n; s.cycles.use_denoising = True; b.inputs[1].default_value = f; [setattr(o, "hide_render", False) for o in l]
    v.material_override = None; return a
def junta(L, G):
    """luz (con transparencia) y parte de piso; donde no hay nada cuenta como piso con sol"""
    h = L.shape[0]; q = L[-30:, :60].reshape(-1, 4); piso = np.median(q[:, :3], 0); a = L[..., 3:4]; return L[..., :3] + (1 - a) * piso, G[..., 0] + (1 - G[..., 3]), piso
def recorta(L, G, P, piso, vin=None):
    """de luz a color con transparencia: el piso con sol queda transparente; su sombra, oscura a medias"""
    # el piso se revela en el color que le toca a la paleta
    t = revela(L, P["exp"]); tp = revela(piso, P["exp"]); q = np.array([int(P["piso"][i:i + 2], 16) / 255 for i in (1, 3, 5)]); g = np.clip(G, 0, 1)[..., None]
    r = t / tp; obj = t; suelo = q * np.minimum(r, 1); w = np.minimum(g[..., 0], np.min(np.minimum(r * 1.014, 1), -1)); C = np.clip(obj - w[..., None] * tp, 0, 1); a = 1 - w; C = np.where(a[..., None] < .004, 0, C)
    if vin is not None: C = C * vin[..., None]; a = a * vin
    return np.clip(np.minimum(C, a[..., None]), 0, 1), np.clip(a, 0, 1)
def guarda(C, a, ruta):
    h, w = a.shape; x = np.ones((h, w, 4), np.float32); x[..., :3] = np.where(a[..., None] > 1e-3, C / np.maximum(a[..., None], 1e-3), 0); x[..., 3] = a; im = bpy.data.images.new("s", w, h, alpha=True); im.colorspace_settings.name = "Non-Color"; im.alpha_mode = "STRAIGHT"; im.pixels.foreach_set(np.clip(x, 0, 1)[::-1].ravel()); im.filepath_raw = ruta; im.file_format = "PNG"; im.save(); bpy.data.images.remove(im)
def fondo(P, h, w):
    y = np.linspace(0, 1, h); k = [p for p, _ in P["fondo"]]; c = np.array([[int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)] for _, c in P["fondo"]]); return np.repeat(np.stack([np.interp(y, k, c[:, i]) for i in range(3)], -1)[:, None], w, 1)
if __name__ == "__main__": pass
