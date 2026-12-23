# Portada institucional: la nave y su sede, modeladas en Blender y dibujadas en una sola tinta. Dos escenas: a (en perspectiva) y b (de frente, simétrica).
# Medidas en metros: x = largo, y = fondo, z = altura. Los andenes y el patio usan las mismas medidas que las maniobras de los tráileres (historia/src/sobria/maniobras.js)
import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy, numpy as np
from mathutils import Vector, Matrix
from base import *; import tintas, piezas as pz
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")); YD, HN = 13.44, 13.2
ASTAS = {'a': [(9.2, -17.2), (9.2, -13.6), (9.2, -10)], 'b': [(-15.2, -9), (15.2, -9)]}
def rampa(y): t = min(1, max(0, (y + 3.2) / 11.8)); return -1.2 * t * t * (3 - 2 * t)

# ---------------- materiales: solo claro u oscuro; el azul lo pone la página
def mat(nombre, tono, rug=.6, esp=.2, metal=0, trans=0):
    m = bpy.data.materials.new(nombre); MAT[nombre] = m; m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); b = t.nodes.new("ShaderNodeBsdfPrincipled"); b.inputs["Base Color"].default_value = (tono, tono, tono, 1); b.inputs["Roughness"].default_value = rug; b.inputs["Specular IOR Level"].default_value = esp; b.inputs["Metallic"].default_value = metal
    if trans: x = t.nodes.new("ShaderNodeMixShader"); y = t.nodes.new("ShaderNodeBsdfTransparent"); x.inputs[0].default_value = trans; y.inputs[0].default_value = (.82, .82, .82, 1); t.links.new(b.outputs[0], x.inputs[1]); t.links.new(y.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], o.inputs[0])
    else: t.links.new(b.outputs[0], o.inputs[0])
    return m
def materiales_():
    for n, t, k in (("blanco", .80, {}), ("panel", .70, {}), ("cubierta", .80, {}), ("losa", .80, {}), ("marino", .016, dict(rug=.45, esp=.35)), ("marino2", .035, dict(rug=.5)), ("marco", .02, dict(rug=.35, esp=.5)), ("marco_b", .80, {}), ("gris", .42, {}), ("gris2", .62, {}), ("puerta", .74, {}), ("cristal", .02, dict(rug=.04, esp=.9, trans=.42)), ("traga", .10, dict(rug=.12, esp=.8)), ("agua", .015, dict(rug=.02, esp=1.0)), ("piedra", .52, {}), ("acero_b", .10, {}), ("firme", .66, {}), ("rack", .10, {}), ("bulto1", .72, {}), ("bulto2", .30, {}), ("bulto3", .05, {}), ("pasto_", .34, dict(rug=1, esp=0)), ("junta", .30, {}), ("raya", .30, {}), ("interior", .70, {}), ("mueble", .08, {})): mat(n, t, **k)
    m = mat("luz_b", .9); q = m.node_tree.nodes; q = [n for n in q if n.type == "BSDF_PRINCIPLED"][0]; q.inputs["Emission Color"].default_value = (1, 1, 1, 1); q.inputs["Emission Strength"].default_value = .95
    m = bpy.data.materials.new("suelo"); MAT["suelo"] = m; m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (.66, .66, .66, 1); b.inputs["Roughness"].default_value = 1; b.inputs["Specular IOR Level"].default_value = 0

# ---------------- el símbolo oficial de IMAX, en relieve
def logo(capa_, x, y, z, alto, material, eje="f", grueso=.12):
    """eje f: mira hacia -y · i: mira hacia -x"""
    if not hasattr(logo, "o"):
        antes = set(bpy.data.objects); bpy.ops.import_curve.svg(filepath=RAIZ + "/img/simbolo.svg"); logo.o = [o for o in bpy.data.objects if o not in antes]
        for o in logo.o: [c.objects.unlink(o) for c in list(o.users_collection)]; o.data.dimensions = "2D"; o.data.resolution_u = 24; o.data.fill_mode = "BOTH"
        bb = [Vector(c) for o in logo.o for c in o.bound_box]; logo.b = min(c.x for c in bb), max(c.x for c in bb), min(c.y for c in bb), max(c.y for c in bb)
    x0, x1, y0, y1 = logo.b; e = alto / (y1 - y0); r = []
    for o in logo.o:
        d = o.data.copy(); d.extrude = grueso / 2 / e; d.materials.clear(); d.materials.append(MAT[material]); q = bpy.data.objects.new("logo", d); capa(capa_).objects.link(q); q["clase"] = "logo"; r.append(q)
        q.matrix_world = Matrix.Translation((x, y, z)) @ (Matrix.Rotation(-PI / 2, 4, "Z") if eje == "i" else Matrix.Identity(4)) @ Matrix.Rotation(PI / 2, 4, "X") @ Matrix.Scale(e, 4) @ Matrix.Translation((-(x0 + x1) / 2, -(y0 + y1) / 2, 0))
    return r

# ---------------- la nave
def nave(X0, X1, Y1, puertas, muro="panel", banda="marino", hueco=None):
    """puertas: x de cada andén. hueco: (x0, x1) sin fachada, donde va la sede"""
    lib = lambda x0, x1: not hueco or x1 <= hueco[0] + .01 or x0 >= hueco[1] - .01
    # muros
    m = Malla(); p = 2.0; n = round((X1 - X0) / p)
    for i in range(n):
        a = X0 + i * p
        m.caja(a + .02, YD - .12, 5.75, a + p - .02, YD, HN, muro)
        m.caja(a + .02, Y1, 0, a + p - .02, Y1 + .12, HN, muro)
    k = round((Y1 - YD) / p); q = (Y1 - YD) / k
    for i in range(k):
        b = YD + i * q
        for x in (X0 - .12, X1): m.caja(x, b + .02, .35, x + .12, b + q - .02, HN, muro)
    m.caja(X0, YD, 5.75, X1, YD + .2, HN, "gris"); m.caja(X0, Y1 - .2, 0, X1, Y1, HN, "interior"); m.caja(X0, YD, 0, X0 + .2, Y1, HN, "gris"); m.caja(X1 - .2, YD, 0, X1, Y1, HN, "gris")
    pon(m, "muros", "muros")
    # zócalo oscuro en todo el perímetro y remate
    m = Malla(); m.caja(X0 - .05, YD - .05, -.02, X1 + .05, Y1 + .05, .35, "marino2"); pon(m, "zocalo", "estructura")
    m = Malla(); c = .18
    for a in ((X0 - .22, YD - .22, X1 + .22, YD + .35), (X0 - .22, Y1 - .35, X1 + .22, Y1 + .22), (X0 - .22, YD + .35, X0 + .35, Y1 - .35), (X1 - .35, YD + .35, X1 + .22, Y1 - .35)): m.caja(a[0], a[1], HN, a[2], a[3], HN + c, "blanco")
    pon(m, "remate", "techo")
    # banda de andenes
    m = Malla(); xs = sorted(puertas); lados = [X0] + [v for x in xs for v in (x - 1.85, x + 1.85)] + [X1]
    for a, b in zip(lados[::2], lados[1::2]):
        for u, v in (((a, b),) if not hueco else ((a, min(b, hueco[0])), (max(a, hueco[1]), b))):
            if v - u > .05: m.caja(u, YD, -1.2, v, YD + .2, 5.4, banda)
    for x in xs:
        m.caja(x - 1.85, YD, 3.05, x + 1.85, YD + .2, 5.4, banda)
        for j in range(6): m.caja(x - 1.75, YD + .06, -.0 + j * .5, x + 1.75, YD + .12, .485 + j * .5, "puerta")
        for s in (-1, 1): m.caja(x + s * 1.62 - .22, YD - .32, -.05, x + s * 1.62 + .22, YD, 3.1, "marco")
        m.caja(x - 1.84, YD - .32, 2.7, x + 1.84, YD, 3.25, "marco"); m.caja(x - 1.2, YD - .18, -1.15, x + 1.2, YD, -.1, "marco")
        if lib(x + 3.4, x + 5.6): m.caja(x + 4.5, YD - .05, .02, x + 5.5, YD, 2.3, "puerta")
    pon(m, "banda", "muros")
    # marquesina corrida
    m = Malla(); A = X0 if not hueco else None
    for u, v in (((X0, X1),) if not hueco else ((X0, hueco[0]), (hueco[1], X1))):
        if v - u > .1: m.caja(u, YD - 3.4, 5.42, v, YD, 5.72, "blanco"); m.caja(u + .3, YD - 3.1, 5.38, v - .3, YD - .1, 5.42, "gris2")
    pon(m, "marquesina", "techo2")
    # techo: losetas grandes con junta, tragaluces en retícula y equipos en orden
    m = Malla(); nx = round((X1 - X0) / 12); dx = (X1 - X0) / nx; ny = 4; dy = (Y1 - YD - .7) / ny
    for i in range(nx):
        for j in range(ny): a, b = X0 + .35 + i * (X1 - X0 - .7) / nx, YD + .35 + j * dy; m.caja(a + .03, b + .03, HN - .4, a + (X1 - X0 - .7) / nx - .03, b + dy - .03, HN - .25, "cubierta")
    m.caja(X0 + .3, YD + .3, HN - .46, X1 - .3, Y1 - .3, HN - .41, "gris")
    for i in range(nx):
        for j in range(ny):
            a, b = X0 + .35 + (i + .5) * (X1 - X0 - .7) / nx, YD + .35 + (j + .5) * dy; m.caja(a - .8, b - dy * .36, HN - .25, a + .8, b + dy * .36, HN - .02, "marco_b"); m.caja(a - .68, b - dy * .36 + .12, HN - .02, a + .68, b + dy * .36 - .12, HN + .02, "traga")
    pon(m, "techo", "techo")
    # estructura: columnas, armaduras y largueros
    m = Malla(); fx = [X0 + .5 + i * (X1 - X0 - 1) / nx for i in range(nx + 1)]; fy = [YD + .5 + j * (Y1 - YD - 1) / 3 for j in range(4)]
    for x in fx:
        for y in fy: m.perfil_i((x, y, 0), (x, y, 11.2), .5, .34, "acero_b", .04, (0, 1, 0))
        for z in (11.1, 12.55): m.viga((x, fy[0], z), (x, fy[-1], z), .2, .2, "acero_b")
        s = 24
        for i in range(s): a, b = fy[0] + (fy[-1] - fy[0]) * i / s, fy[0] + (fy[-1] - fy[0]) * (i + 1) / s; m.viga((x, a, 11.1 if i % 2 else 12.55), (x, b, 12.55 if i % 2 else 11.1), .1, .1, "acero_b")
    for j in range(25): y = fy[0] + (fy[-1] - fy[0]) * j / 24; m.viga((fx[0], y, 12.7), (fx[-1], y, 12.7), .09, .16, "acero_b")
    pon(m, "acero", "estructura")
    m = Malla(); m.caja(X0, YD, -.02, X1, Y1, .02, "firme"); pon(m, "firme", "estructura")
    # interior: pasillos de racks
    m = Malla(); r = random.Random(5); y = YD + 15
    while y < Y1 - 4:
        for b in range(int((X1 - X0 - 8) / 3)):
            x = X0 + 4 + b * 3
            if b % 9 == 8: continue
            for d in (0, 1.25):
                for z in (0, 2.1, 4.2, 6.3):
                    m.caja(x, y + d, z + 1.94, x + 2.9, y + d + 1.05, z + 2.06, "rack", "") if z < 6 else None
                    if r.random() < .86: u = r.random(); m.caja(x + .12, y + d + .06, z + .06, x + 1.36, y + d + 1.0, z + r.uniform(1.2, 1.75), "bulto1" if u < .62 else "bulto2" if u < .85 else "bulto3")
                    if r.random() < .86: u = r.random(); m.caja(x + 1.52, y + d + .06, z + .06, x + 2.76, y + d + 1.0, z + r.uniform(1.2, 1.75), "bulto1" if u < .62 else "bulto2" if u < .85 else "bulto3")
                m.caja(x - .04, y + d, 0, x + .04, y + d + .08, 8.0, "rack"); m.caja(x - .04, y + d + .97, 0, x + .04, y + d + 1.05, 8.0, "rack")
        y += 6.4
    pon(m, "racks", "dentro")

# ---------------- andenes: rampas que bajan, con sus muretes
def andenes(X0, X1, puertas, piso_x):
    m = Malla(); sl = [(x - 2.89, x + 3.14) for x in sorted(puertas)]; n = 14
    for a, b in sl:
        for k in range(n): u, v = -3.2 + 11.8 * k / n, -3.2 + 11.8 * (k + 1) / n; m.cara([(a, u, rampa(u)), (b, u, rampa(u)), (b, v, rampa(v)), (a, v, rampa(v))], "suelo", True)
        m.cara([(a, 8.6, -1.2), (b, 8.6, -1.2), (b, YD + .1, -1.2), (a, YD + .1, -1.2)], "suelo")
        for s, x in ((1, a), (-1, b)):
            m.cara([(x, -3.2, 0), (x, YD, 0), (x, YD, -1.2), (x, 8.6, -1.2)] + [(x, -3.2 + 11.8 * k / n, rampa(-3.2 + 11.8 * k / n)) for k in range(n - 1, 0, -1)], "gris2")
        for x in (a - .12, b + .12): m.caja(x - .12, -3.2, -.02, x + .12, YD - .4, .55, "blanco"); m.cil((x, -3.6, 0), (x, -3.6, 1.0), .11, "marino", 12)
    pon(m, "rampas", "estructura"); return sl

# suelo liso con huecos en las rampas; sus juntas se desvanecen hacia las orillas
def suelo(sl, juntas, g=500):
    m = Malla(); xs = [-g] + [v for s in sl for v in s] + [g]
    m.cara([(-g, -g, 0), (g, -g, 0), (g, -3.2, 0), (-g, -3.2, 0)], "suelo")
    for a, b in zip(xs[::2], xs[1::2]): m.cara([(a, -3.2, 0), (b, -3.2, 0), (b, YD, 0), (a, YD, 0)], "suelo")
    m.cara([(-g, YD, 0), (g, YD, 0), (g, g, 0), (-g, g, 0)], "suelo"); pon(m, "suelo", "suelo")
    m = Malla(); juntas(m); pon(m, "juntas", "suelo2")

def raya(m, x0, y0, x1, y1, a=.05, mt="junta", z=.004):
    if x0 == x1: m.cara([(x0 - a / 2, y0, z), (x0 + a / 2, y0, z), (x0 + a / 2, y1, z), (x0 - a / 2, y1, z)], mt)
    else: m.cara([(x0, y0 - a / 2, z), (x1, y0 - a / 2, z), (x1, y0 + a / 2, z), (x0, y0 + a / 2, z)], mt)

def calle(m, a, b):
    for y in (-37.6, -51.4): raya(m, a, y, b, y, .09)
    for i in range(int((b - a) / 9)): raya(m, a + 9 * i, -47.4, a + 9 * i + 4, -47.4, .1)

# ---------------- la sede: losa de techo grande sobre columnas delgadas y caja de cristal
def sede(x0, x1, y0, y1, h=9.6, vuelo=3.4, cols=(5, 3), pisos=(0, 4.5), basa=.45, muro=None, modulo=1.6, logo_y=None):
    m = Malla(); m.caja(x0 - vuelo + .4, y0 - vuelo + .4, 0, x1 + vuelo - .4, y1, basa * .5, "losa"); m.caja(x0 - vuelo + 1.1, y0 - vuelo + 1.1, 0, x1 + vuelo - 1.1, y1, basa, "losa"); pon(m, "basa", "estructura")
    m = Malla(); m.caja(x0 - vuelo, y0 - vuelo, h, x1 + vuelo, y1, h + .75, "blanco"); m.caja(x0 - vuelo + .5, y0 - vuelo + .5, h + .75, x1 + vuelo - .5, y1 - .5, h + .8, "gris2"); m.caja(x0 - vuelo + .55, y0 - vuelo + .55, h + .8, x1 + vuelo - .55, y1 - .55, h + .84, "blanco"); pon(m, "losa_techo", "techo")
    m = Malla(); nx, ny = cols
    for i in range(nx): x = x0 - vuelo + 1.3 + (x1 - x0 + 2 * vuelo - 2.6) * i / (nx - 1); m.caja(x - .17, y0 - vuelo + 1.13, basa, x + .17, y0 - vuelo + 1.47, h, "blanco")
    for j in range(1, ny):
        y = y0 - vuelo + 1.3 + (y1 - y0 + vuelo - 2.6) * j / (ny - 1)
        for x in (x0 - vuelo + 1.3, x1 + vuelo - 1.3): m.caja(x - .17, y - .17, basa, x + .17, y + .17, h, "blanco")
    pon(m, "columnas", "estructura")
    m = Malla()
    for z in pisos[1:]: m.caja(x0 + .15, y0 + .15, z + basa - .38, x1 - .15, y1, z + basa, "blanco")
    m.caja(x0 + 6, y1 - 6, basa, x1 - 6, y1 - 1, h, "interior")
    for z in pisos:
        for i in range(int((x1 - x0) / 5)):
            for y in (y0 + 3.2, y0 + 8.2):
                x = x0 + 2.6 + i * 5
                if y < y1 - 6.5: m.caja(x - .9, y - .4, z + basa + .7, x + .9, y + .4, z + basa + .76, "mueble"); m.caja(x - .3, y + .6, z + basa + .4, x + .3, y + 1.1, z + basa + 1.0, "mueble")
    pon(m, "pisos", "estructura")
    m = Malla(); g = Malla(); lados = [((x0, y0), (x1, y0)), ((x0, y0), (x0, y1)), ((x1, y0), (x1, y1))]
    for a, b in lados:
        L = math.hypot(b[0] - a[0], b[1] - a[1]); n = max(1, round(L / modulo)); g.cara([(a[0], a[1], basa), (b[0], b[1], basa), (b[0], b[1], h), (a[0], a[1], h)], "cristal")
        for i in range(n + 1): x, y = a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n; m.caja(x - .035, y - .035, basa, x + .035, y + .035, h, "marco")
        for z in [basa + .06, h - .06] + [z + basa - .19 for z in pisos[1:]]:
            al = .38 if 1 < z < h - 1 else .1; m.caja(min(a[0], b[0]) - .05, min(a[1], b[1]) - .05, z - al / 2, max(a[0], b[0]) + .05, max(a[1], b[1]) + .05, z + al / 2, "marco")
    pon(m, "canceles", "vidrio"); pon(g, "cristales", "vidrio")

def arboles(l, alto=8.5, sem=0):
    for i, (x, y, *s) in enumerate(l): e = s[0] if s else 1; r = random.Random(i + sem); o = pon(pz.arbol(i % 4, alto, "hoja_i", n=30000, tam=.15), "arbol", "arboles", T(x, y, -.02, r.uniform(0, 6.28), s=e * r.uniform(.94, 1.06))); o["orden"] = "arbol"

def caja_simbolo():
    """La caja del tráiler con el símbolo de IMAX en cada costado, sin letras"""
    if hasattr(caja_simbolo, "d"): return caja_simbolo.d
    partes = [pz.caja_seca(None, "caja_t")]
    for lado in (-1, 1):
        for q in logo("quietos", 0, 0, 0, 1.95, "marino", "f", .02):
            q.matrix_world = Matrix.Translation((lado * 1.325, 7.3, 2.62)) @ Matrix.Rotation(lado * PI / 2, 4, "Z") @ q.matrix_world; bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(q.evaluated_get(bpy.context.evaluated_depsgraph_get())); me.transform(q.matrix_world); partes.append(me); bpy.data.objects.remove(q)
    caja_simbolo.d = pz.une(partes, "caja_simbolo"); return caja_simbolo.d

# ---------------- tráiler parado en su andén (sin movimiento)
def trailer_en(x, claro=True):
    ZE, ZK = -1.2, rampa(-.08); cab = math.asin((ZK - ZE) / 11.2); M = Matrix.Translation((x, YD - .02 - 2.3, ZE)) @ Matrix.Rotation(PI, 4, "Z") @ Matrix.Rotation(cab, 4, "X") @ Matrix.Translation((0, -2.3, 0))
    pon(caja_simbolo(), "caja", "quietos", M); zp = rampa(-4.3); pon(pz.tractor("cab_bla" if claro else "cab_tinta"), "tractor", "quietos", Matrix.Translation((x, -.18, ZK)) @ Matrix.Rotation(PI, 4, "Z") @ Matrix.Rotation(math.asin((zp - ZK) / 4.14), 4, "X"))

def escena(op):
    for n, t in tintas.TONO.items(): mat(n, t, .6, .2)
    for n in ("vidrio", "vidrio_claro", "vidrio_auto"): mat(n, .02, .1, .7)
    for n, t in (("logo", .03), ("logo_b", .95), ("led", .9), ("led_nave", .9), ("solar", .03)): mat(n, t)
    materiales_()
    h = bpy.data.materials.new("hoja_i"); MAT["hoja_i"] = h; h.use_nodes = True; t = h.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); d = t.nodes.new("ShaderNodeBsdfDiffuse"); q = t.nodes.new("ShaderNodeBsdfTranslucent"); x = t.nodes.new("ShaderNodeMixShader"); x.inputs[0].default_value = .35; d.inputs[0].default_value = q.inputs[0].default_value = (.42, .42, .42, 1); t.links.new(d.outputs[0], x.inputs[1]); t.links.new(q.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], o.inputs[0])
    if op == "a":
        X0, X1, Y1 = 0, 96, 62; P = [15.14 + 12 * i for i in range(7)]; nave(X0, X1, Y1, P, hueco=(-1, 8)); sl = andenes(X0, X1, P, None); sede(-19, 5.5, -1, 20, h=8.2, vuelo=2.8, cols=(5, 4), pisos=(0, 3.9)); espejo(-21, -17, 6, -8.4)
        def ju(m):
            for i in range(-3, 10): raya(m, 12 * i + .02, -34, 12 * i + .02, -3.7 if i > 0 else -5.5)
            for j in range(0, 6): raya(m, -36, -6 * j - 3.9, 118, -6 * j - 3.9)
            calle(m, -150, 190)
        suelo(sl, ju); logo("muros", 27, YD - .16, 9.5, 5.6, "marino", "f")
        for x, c in ((15.14, True), (51.14, True), (63.14, False), (87.14, True)): trailer_en(x, c)
        arboles([(-9, 30 + 7.6 * i) for i in range(5)] + [(-27, -5.5 + 7.2 * i, .8) for i in range(5)] + [(2 + 8.4 * i, 70, 1.05) for i in range(13)] + [(104, 20 + 9 * i) for i in range(5)]); seto(-29.2, -17.5, -24.8, 28); astas(ASTAS['a'])
    else:
        P = [s_ * (18.14 + 12 * i) for i in range(3) for s_ in (1, -1)]; nave(-52, 52, 62, P, hueco=(-14, 14)); sl = andenes(-52, 52, P, None); portico()
        def ju(m):
            for i in (*range(-5, -1), *range(2, 6)): raya(m, 12 * i, -34, 12 * i, -3.7)
            for j in range(0, 6):
                for q in (-1, 1): raya(m, q * 17, -6 * j - 3.9, q * 66, -6 * j - 3.9)
            calle(m, -190, 190)
        suelo(sl, ju)
        for x, c in ((18.14, True), (-18.14, True), (-30.14, False), (-42.14, True)): trailer_en(x, c)
        arboles([(q * 9.4, -33.5 + 6.2 * i, .72) for i in range(5) for q in (-1, 1)] + [(q * (59 + 7 * (i % 2)), 16 + 9 * i) for i in range(5) for q in (-1, 1)], 8.0); seto(-11.6, -35.6, -7.2, -6.4); seto(7.2, -35.6, 11.6, -6.4); astas(ASTAS['b'])
    return sl

def seto(x0, y0, x1, y1, z=.34): m = Malla(); m.caja(x0, y0, 0, x1, y1, .22, "losa"); m.caja(x0 + .25, y0 + .25, .2, x1 - .25, y1 - .25, z, "pasto_"); pon(m, "seto", "jardin")
def astas(l, h=12.5):
    m = Malla()
    for x, y in l: m.cil((x, y, 0), (x, y, h), .075, "blanco", 16, r2=.045); m.esfera((x, y, h + .06), .11, "blanco", 12, 8); m.cil((x, y, 0), (x, y, .3), .2, "losa", 20)
    pon(m, "astas", "astas")
def espejo(x0, y0, x1, y1):
    m = Malla(); m.cara([(x0, y0, .16), (x1, y0, .16), (x1, y1, .16), (x0, y1, .16)], "agua"); g = .5
    for u in ((x0 - g, y0 - g, x1 + g, y0), (x0 - g, y1, x1 + g, y1 + g), (x0 - g, y0, x0, y1), (x1, y0, x1 + g, y1)): m.caja(u[0], u[1], 0, u[2], u[3], .28, "losa")
    pon(m, "espejo", "jardin")

# ---------------- pórtico de la fachada: ocho columnas, vestíbulo de cristal y el símbolo sobre el eje
def portico(x=13.6, y0=1.5, h=15.4):
    m = Malla()
    for i in range(3): m.caja(-x - 3 + i * .5, y0 - 5.6 + i * .5, 0, x + 3 - i * .5, YD + 1, .16 * (i + 1), "losa")
    pon(m, "basa", "estructura"); b = .48
    m = Malla(); m.caja(-x - 1.6, y0 - 3.4, h, x + 1.6, YD + 10, h + .95, "blanco"); m.caja(-x - 1.3, y0 - 3.1, h - .06, x + 1.3, YD, h, "gris2"); m.caja(-x + .6, y0 + 3, h + .95, x - .6, YD + 9, h + 1.3, "gris2"); pon(m, "losa_techo", "techo")
    m = Malla()
    for u in (4.5, 7.45, 10.4, 13.35):
        for q in (-1, 1): m.caja(q * u - .22, y0 - 2.6, b, q * u + .22, y0 - 1.9, h, "blanco")
    for i in range(1, 4):
        for q in (-1, 1): m.caja(q * (x - .2) - .24, y0 - 2.6 + i * 4.6, b, q * (x - .2) + .24, y0 - 1.9 + i * 4.6, h, "blanco")
    pon(m, "columnas", "estructura")
    m = Malla(); m.caja(-x + .9, y0 + 1.6, 8.9, x - .9, YD + 10, h, "marino"); pon(m, "atico", "muros"); logo("muros", 0, y0 + 1.5, 12.0, 4.9, "luz_b", "f", .2)
    m = Malla(); g = Malla(); a = x - .9; g.cara([(-a, y0 + 1.7, b), (a, y0 + 1.7, b), (a, y0 + 1.7, 8.9), (-a, y0 + 1.7, 8.9)], "cristal")
    for q in (-1, 1): g.cara([(q * a, y0 + 1.7, b), (q * a, YD, b), (q * a, YD, 8.9), (q * a, y0 + 1.7, 8.9)], "cristal")
    for i in range(22): u = -a + 2 * a * i / 21; m.caja(u - .04, y0 + 1.6, b, u + .04, y0 + 1.75, 8.9, "marco")
    m.caja(-a, y0 + 1.58, 4.5, a, y0 + 1.76, 4.85, "marco"); m.caja(-a, y0 + 1.58, b, a, y0 + 1.76, b + .12, "marco"); pon(m, "canceles", "vidrio"); pon(g, "cristales", "vidrio")
    m = Malla(); m.caja(-a + .2, y0 + 2, 4.5, a - .2, YD + 6, 4.8, "blanco"); m.caja(-5, YD - 1, b, 5, YD, 8.9, "interior"); m.caja(-2.6, YD - 4, b, 2.6, YD - 3.2, b + 1.1, "blanco"); pon(m, "pisos", "estructura")
    espejo(-5.2, -34, 5.2, -8)
