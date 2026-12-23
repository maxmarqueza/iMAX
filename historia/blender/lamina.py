# «De polvo a nave» con la escena REAL de la portada: mismo pasto, mismos materiales, misma luz. Solo importa los archivos de la portada, no los toca.
# Blender -b --factory-startup -P lamina.py -- <toma> <carpeta> <ancho> <muestras>        SOLO=e1,e2 saca solo esas etapas · FOTO=1 deja fotos sobre gris, sin máscaras
# MASCARA=1 rehace solo las máscaras
# Deja por etapa: <toma>-<etapa>.png (cielo transparente) y <toma>-<etapa>-m.png (R: en qué momento aparece cada punto, B: qué tan lejos está), y <toma>.json (cámara y luz)
import sys, os, time, json, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, natural as N, natural_real as RE, natural_luz as nl, insti_color as ic, insti_luz as il, piezas as pz
from mathutils import Vector
from base import CAPAS, MAT, capa, Malla, pon, T, PI
TOMA, SAL, W, MU = sys.argv[sys.argv.index("--") + 1:][:4]; W, MU, t0 = int(W), int(MU), time.time()
# ---------------- tomas: cámara (lugar, rumbo, lente, alto/ancho, descentrar x, descentrar y) · separación de renglones contra el ancho · hasta dónde hay hojas sueltas · etapas que se dibujan · lomas
L0 = ((-20, 30, 30, 9, -.34, 6.6), (20, 18, 27, 8, -.34, 5.2), (-52, 60, 15, 12, -.1, 3.6), (44, 62, 24, 11, -.12, 3.4))
TOMAS = {
    "mayor": dict(cam=((-60, -84, 23), 40.4, 36.5, .52, .0, -.092), paso=4.3 / 1240, cerca=44, et="123456", lomas=((-22, 32, 30, 9, -.34, 6.4), (20, 21, 27, 8, -.34, 5.0), (-52, 62, 15, 12, -.1, 3.4), (44, 66, 24, 11, -.12, 3.0))),
    "alto": dict(cam=((-56, -62, 25), 42.6, 43, 1.0, .0, -.27), paso=2.7 / 358, cerca=27, et="123456", lomas=((-10, 25, 20, 7, -.42, 7.0), (15, 37, 18, 7, -.36, 5.0), (-25, 50, 11, 8, -.2, 2.6), (30, 62, 15, 9, -.2, 2.4))),
    "l1": dict(cam=((-24, -44, 12), 36, 33, .74, .0, -.11), paso=2.7 / 400, cerca=20, et="1", lomas=((-15, 25, 20, 7, -.34, 2.6), (13, 15, 16, 5, -.3, 1.6), (-34, 90, 26, 14, -.1, 4.6), (50, 104, 30, 14, -.12, 4.8))),
    "l2": dict(cam=((-2, -39, 11), 31, 35, .74, .0, -.12), paso=2.7 / 400, cerca=16, et="12", lomas=((-10, 9, 12, 3.5, -.3, 1.4),)),
    "l3": dict(cam=((-8, -38, 13), 34, 37, .74, .0, -.10), paso=2.7 / 400, cerca=18, et="23", lomas=()),
    "l4": dict(cam=((-18, -46, 7), 38, 34, .74, .0, .06), paso=2.7 / 400, cerca=16, et="34", lomas=()),
    "l5": dict(cam=((-4, -42, 26), 34, 35, .74, .0, -.10), paso=2.7 / 400, cerca=22, et="45", lomas=()),
    "l6": dict(cam=((-34, -56, 11), 40.5, 34, .74, .0, -.05), paso=2.7 / 400, cerca=22, et="56", lomas=((-14, 16, 18, 5, -.3, 2.6), (12, 12, 16, 5, -.3, 2.0))),
    "tira": dict(cam=((32, -128, 24), 0, 31, .43, -.055, -.075), paso=3.4 / 1440, cerca=58, et="123456", lomas=((-30, 44, 40, 10, .10, 6.4), (34, 34, 40, 10, .10, 5.4))),
}
Q = TOMAS[TOMA]; cual = "o-" + TOMA; N.CAM[cual] = Q["cam"]; N.LOMAS[cual] = Q["lomas"]; RE.CERCA[cual] = Q["cerca"]; RE.PASO[TOMA] = Q["paso"]; al = Q["cam"][3]
if TOMA == "tira": RE.INCL["o"] = .13; nl.SOLES[cual] = (128, 23); N.LUZ_LOMA[cual] = (.34, .62, .66); N.UMBRAL[cual] = (.43, .90)
if TOMA == "l1": N.UMBRAL[cual] = (.30, .76)
nl.escena(cual); s = nl.preparar(cual, W, MU); vacio = MAT["suelo"].node_tree.nodes["vacio"]
lin = RE.lin; r = random.Random(3)
# ---------------- terracerías: plataforma de tierra compactada con su talud, sobre lo que después será patio, nave y plaza
def lote(x, y): M = np.maximum; return M(M(N.rc(x, y, -25, -22, 9.4, 21, 2.5), N.rc(x, y, 6, -29.5, 136.5, 84, 7)), M(N.rc(x, y, -52, 60, 20, 84, 5), N.rc(x, y, -52, 19, 12, 84, 4)))
def tierra(nombre, corte):
    p = .5; X, Y = np.meshgrid(np.arange(-58, 142, p), np.arange(-35, 90, p)); d = lote(X, Y) + 1.5 * (N.ruido(X / 5.2 + 3, Y / 5.2 + 8) - .5) + .9 * (N.ruido(X / 1.7, Y / 1.7) - .5); g = N.altura(X, Y); h = N.sm(-.9, .9, d); Z = np.where(d < -1.2, g - .5, (g - .12) * (1 - h) + np.maximum(.30, g + .10) * h) + .05 * (N.ruido(X / 1.1 + 5, Y / 1.1 + 2) - .5) * h
    if corte: q = (X > 11.9) & (X < 101) & (Y > -4.4) & (Y < 13.2); Z = np.where(q, -3, Z)
    n, m = X.shape; i = np.arange(n * m).reshape(n, m); F = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4); k = (d[:-1, :-1] > -2.6).ravel(); F = F[k]; me = bpy.data.meshes.new(nombre); me.from_pydata(np.stack([X, Y, Z], -1).reshape(-1, 3).tolist(), [], F.tolist()); me.polygons.foreach_set("use_smooth", np.ones(len(F), bool)); me.materials.append(MAT["tierra_c"]); me.update(); o = bpy.data.objects.new(nombre, me); capa("tierra").objects.link(o); return o
def mat_tierra():
    """tierra compactada: capas de distinto tono, pasadas de rodillo, rodadas y terrones"""
    m = bpy.data.materials.new("tierra_c"); MAT["tierra_c"] = m; m.use_nodes = True; m.node_tree.nodes.clear(); R = RE.Red(m); o = R.n("ShaderNodeOutputMaterial"); b = R.n("ShaderNodeBsdfPrincipled"); X, Y, Z = R.xyz(); f1, f2, f3, f4 = R.ruido(.05, 4, .55), R.ruido(.34, 6, .62), R.ruido(3.2, 6, .65), R.ruido(26, 4, .65)
    pa = R.m("SINE", R.m("ADD", R.m("MULTIPLY", Y, 2 * PI / 4.2), R.m("MULTIPLY", f1, 9))); ro = R.rango(pa, -.35, .35, .90, 1.06); ru = R.m("ABSOLUTE", R.m("SINE", R.m("ADD", R.m("MULTIPLY", Y, PI / 2.1), R.m("MULTIPLY", f1, 14)))); hu = R.rango(ru, .0, .16, .74, 1); gr = R.rango(R.m("SINE", R.m("MULTIPLY", X, 2 * PI / .42)), -.3, .3, .92, 1.03)
    c = R.mez(R.rango(f1, .34, .66), lin("#8d6a45"), lin("#b8946a")); c = R.mez(R.m("MULTIPLY", R.rango(f2, .52, .74), .55), c, lin("#6f5136")); P = lambda *v: __import__("functools").reduce(lambda a, e: R.m("MULTIPLY", a, e), v); hm = R.m("ADD", R.m("MULTIPLY", R.rango(f2, .35, .62), R.m("SUBTRACT", hu, 1)), 1); c = R.por(c, P(ro, hm, gr, R.rango(f3, .28, .72, .80, 1.12), R.rango(f4, .28, .72, .80, 1.12)))
    R.pon(b.inputs["Base Color"], c); b.inputs["Roughness"].default_value = .95; b.inputs["Specular IOR Level"].default_value = .15; R.pon(b.inputs["Normal"], R.bulto(f4, .55, .03, R.bulto(f3, .5, .12, R.bulto(hu, .6, .06)))); R.pon(o.inputs[0], b.outputs[0])
def pela():
    """mientras hay terracerías no hay pasto dentro del lote: copia las matas y quita las que caen adentro"""
    for o in list(capa("pasto").objects) + list(capa("prado").objects):
        n = len(o.data.vertices); co = np.empty(n * 3, np.float32); o.data.vertices.foreach_get("co", co); co = co.reshape(-1, 3); a = np.empty(n, np.float32); o.data.attributes["alto"].data.foreach_get("value", a); k = lote(co[:, 0], co[:, 1]) + 1.5 * (N.ruido(co[:, 0] / 5.2 + 3, co[:, 1] / 5.2 + 8) - .5) < .1
        me = bpy.data.meshes.new(o.name + "_o"); me.vertices.add(int(k.sum())); me.vertices.foreach_set("co", co[k].ravel()); me.attributes.new("alto", "FLOAT", "POINT").data.foreach_set("value", a[k]); q = bpy.data.objects.new(o.name + "_o", me); capa("pasto_o").objects.link(q); q.modifiers.new("reparte", "NODES").node_group = o.modifiers["reparte"].node_group
mat_tierra(); pela(); llena, cortada = tierra("tierra_llena", False), tierra("tierra_cortada", True)
mm = bpy.data.meshes.new("tapon"); mm.from_pydata([(9, -6, -.02), (102, -6, -.02), (102, 63, -.02), (9, 63, -.02)], [], [(0, 1, 2, 3)]); mm.materials.append(MAT["suelo"]); tapon = bpy.data.objects.new("tapon", mm); capa("suelo").objects.link(tapon)
# ---------------- lo que solo se ve durante la obra
def mat_(n, c, ru=.6, me=0): m = bpy.data.materials.new(n); MAT[n] = m; m.use_nodes = True; b = [q for q in m.node_tree.nodes if q.type == "BSDF_PRINCIPLED"][0]; b.inputs["Base Color"].default_value = (*lin(c), 1); b.inputs["Roughness"].default_value = ru; b.inputs["Metallic"].default_value = me
for n, c, ru, me in (("acero_ama", "#d79a1c", .42, 0), ("tierra", "#8a6844", .95, 0), ("varilla", "#6a4a36", .7, .3), ("chaleco", "#d9682a", .7, 0), ("casco", "#eef0f1", .4, 0), ("casco_a", "#1b3f7c", .4, 0), ("reflejante", "#e8ead8", .4, 0), ("hilo", "#f2f2ee", .8, 0), ("listo", "#c9c4b9", .8, 0), ("concreto_f", "#a7a49b", .55, 0), ("cimbra", "#b98b55", .75, 0), ("hule", "#1b1c1e", .8, 0), ("negro", "#17191c", .6, 0), ("grafito", "#33373d", .55, 0), ("cromo", "#c5cad0", .2, .9), ("vidrio_auto", "#1b2c40", .08, 0), ("gris_m", "#7f858c", .5, .2), ("cab_bla", "#eceeee", .35, 0), ("plastico", "#24272b", .6, 0), ("faro", "#e8ecef", .2, 0), ("aluminio", "#c3c8cd", .35, .6), ("zapato", "#17120f", .8, 0), ("pantalla", "#1d3a66", .2, 0)): mat_(n, c, ru, me)
ropa = lambda k: dict(ropa=("chaleco", "chaleco", "camisa_b")[k % 3], cabeza=("casco", "casco_a", "casco")[k % 3], pantalon="mezclilla", pose=(1, 3, 2, 0)[k % 4])
def gente(cp, L_, z=None):
    for k, (x, y, g) in enumerate(L_): pon(pz.persona(**ropa(k + len(cp))), "gente", cp, T(x, y, N.zt(x, y) if z is None else z, g))
def trazo():
    """el predio trazado: estacas con hilo en las orillas de la nave, y la brigada de topografía"""
    m = Malla(); pts = [(0, 13.4), (24, 13.4), (48, 13.4), (72, 13.4), (96, 13.4), (96, 38), (96, 62), (72, 62), (48, 62), (24, 62), (0, 62), (0, 38), (0, 13.4)]; otra = [(-64, -4), (-46, -4), (-32, -4), (-32, 20), (-46, 20), (-64, 20)] if TOMA == "tira" else []          # en la vista larga, el primer tarjetón solo ve la orilla: ahí también hay trazo
    for (x0, y0), (x1, y1) in [*zip(pts, pts[1:]), *zip(otra, otra[1:])]:
        n = 4; q = [(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n) for i in range(n + 1)]
        for a, b in zip(q, q[1:]): m.viga((*a, N.zt(*a) + 1.05), (*b, N.zt(*b) + 1.05), .035, .05, "hilo")
        for a in q[:-1]: z = N.zt(*a); m.caja(a[0] - .06, a[1] - .06, z - .2, a[0] + .06, a[1] + .06, z + 1.35, "cimbra"); m.caja(a[0] - .07, a[1] - .07, z + 1.05, a[0] + .07, a[1] + .07, z + 1.36, "casco_a")
    for x, y in ((0, 13.4), (96, 13.4), (0, 62), (96, 62), (48, 13.4), *([(-32, -4), (-32, 20), (-46, -4)] if TOMA == "tira" else [])): z = N.zt(x, y); m.cil((x, y, z), (x, y, z + 3.4), .045, "hilo", 8); m.cara([(x, y, z + 3.35), (x + 1.3, y - .1, z + 3.2), (x + 1.25, y - .06, z + 2.55), (x, y, z + 2.6)], "casco_a"); m.cara([(x, y, z + 2.6), (x + 1.25, y - .06, z + 2.55), (x + 1.3, y - .1, z + 3.2), (x, y, z + 3.35)], "casco_a")
    pon(m, "trazo", "trazo")
    for x, y, g in ((-9, -6, .5), (30, 2, -.4), *([(-35, -13, -.3)] if TOMA == "tira" else [])):
        z = N.zt(x, y); m = Malla()
        for a in (0, 2.1, 4.2): m.cil((.55 * math.cos(a), .55 * math.sin(a), -.05), (.06 * math.cos(a), .06 * math.sin(a), 1.35), .028, "cimbra", 8)
        m.caja(-.13, -.11, 1.35, .13, .11, 1.72, "acero_ama"); m.cil((0, .1, 1.56), (0, .3, 1.56), .05, "negro", 12); pon(m, "estacion", "trazo", T(x, y, z, g)); pon(pz.persona(**ropa(0) | dict(pose=3)), "gente", "trazo", T(x + .1, y - .75, z, 0))
    gente("trazo", [(-3, -9, 2.4), (12, 12.4, .4), (47, 12, 1.2), (71, 10, 3), *([(-30, -8, 2.2)] if TOMA == "tira" else [])])
def maquinas():
    for f, L_ in ((pz.rodillo, ((38, -14, 1.57), (70, 30, 1.57), (4, 34, .1), (10, -17, 1.25), *([(-11, -12, 1.45)] if TOMA == "tira" else []))), (lambda: pz.excavadora(.9), ((12, 18, -.5), (92, 4, .8), *([(-14, 14, -.9)] if TOMA == "tira" else []))), (pz.volteo, ((24, 24, -1.25), (60, 4, 1.75), (104, 40, .2), *([(-4, 30, -1.5)] if TOMA == "tira" else [])))):
        for x, y, g in L_: pon(f(), "maq", "maquinas", T(x, y, .28, g))
    m = Malla(); rn = np.random.default_rng(4)          # montones de tierra
    for x, y, a, h in ((17, 25.5, 4.2, 2.1), (20.5, 29, 3.2, 1.5), (96, 11, 4.6, 2.3), (52, 12, 3.4, 1.5), (47.5, 14, 2.6, 1.1)):
        q, w = 40, 14; V = [(x + a * j / w * math.cos(2 * PI * i / q), y + a * .85 * j / w * math.sin(2 * PI * i / q), .2 + h * (1 - (j / w)) ** 1.25 + (.16 * h * (float(N.ruido(np.array([i * .7 + x]), np.array([j * .55 + y]))[0]) - .5) if 0 < j < w else 0)) for j in range(w + 1) for i in range(q)]; m.malla(V, [(j * q + i, (j + 1) * q + i, (j + 1) * q + (i + 1) % q, j * q + (i + 1) % q) for j in range(w) for i in range(q)], "tierra_c", True)
    pon(m, "montones", "maquinas"); gente("maquinas", [(33, -8, 2), (20, 10, .6), (56, -4, 1.4), (-6, -6, 1)], .30)
def cimientos():
    """zapatas con su varilla y sus anclas, trabes de liga y los primeros tableros de la losa, con su cimbra"""
    m = Malla(); v = Malla(); fx = [.6 + k * 12 * .985 for k in range(8)] + [95.4]; fy = [13.4 + .6 + j * (62 - 13.4 - 1.2) / 4 for j in range(5)]
    for x in fx: m.caja(x - .22, fy[0], .1, x + .22, fy[-1], .62, "concreto_f")
    for y in fy: m.caja(fx[0], y - .22, .1, fx[-1], y + .22, .62, "concreto_f")
    for x in fx:
        for y in fy:
            m.caja(x - 1.15, y - 1.15, .05, x + 1.15, y + 1.15, .50, "losa"); m.caja(x - .46, y - .46, .5, x + .46, y + .46, 1.15, "losa")
            for a in (-1, 0, 1):
                for b in (-1, 0, 1):
                    if a or b: v.cil((x + a * .34, y + b * .34, 1.1), (x + a * .34, y + b * .34, 2.35), .028, "varilla", 6)
            for z in (1.45, 1.85, 2.2): [v.viga((x + p * .36, y - .36, z), (x + p * .36, y + .36, z), .03, .03, "varilla") for p in (-1, 1)]; [v.viga((x - .36, y + p * .36, z), (x + .36, y + p * .36, z), .03, .03, "varilla") for p in (-1, 1)]
    for i in range(8):          # tableros colados al fondo, malla al frente
        for j in range(4):
            x0, x1, y0, y1 = fx[i] + .26, fx[i + 1] - .26, fy[j] + .26, fy[j + 1] - .26
            if j >= 2 or (j == 1 and i > 4): m.caja(x0, y0, .1, x1, y1, .60, "listo" if (i + j) % 2 else "losa")
            elif j == 1 or i > 5:
                for k in range(int((x1 - x0) / .6)): v.viga((x0 + .6 * k, y0, .42), (x0 + .6 * k, y1, .42), .035, .035, "varilla")
                for k in range(int((y1 - y0) / .6)): v.viga((x0, y0 + .6 * k, .45), (x1, y0 + .6 * k, .45), .035, .035, "varilla")
            if j == 1: m.caja(x0, y0 - .06, .1, x1, y0, .66, "cimbra")
    for x, y in ((-19, -1), (-19, 8), (-19, 19), (-7, -1), (-7, 19), (5, -1), (5, 8), (5, 19)): m.caja(x - .7, y - .7, .05, x + .7, y + .7, .5, "losa"); m.caja(x - .28, y - .28, .5, x + .28, y + .28, .95, "losa"); [v.cil((x + a * .2, y + b * .2, .9), (x + a * .2, y + b * .2, 2.0), .024, "varilla", 6) for a in (-1, 1) for b in (-1, 1)]
    for a, b in (((-19, -1), (5, -1)), ((-19, -1), (-19, 19)), ((5, -1), (5, 19)), ((-19, 8), (5, 8)), ((-19, 19), (5, 19))): m.caja(min(a[0], b[0]) - .18, min(a[1], b[1]) - .18, .1, max(a[0], b[0]) + .18, max(a[1], b[1]) + .18, .5, "concreto_f")
    pon(m, "zapatas", "cimientos"); pon(v, "varillas", "cimientos"); gente("cimientos", [(9, 20, 1), (20, 17, 2.2), (31, 19, .4), (33, 20.6, 3.4), (55, 21, 2), (-12, 4, .6), (-2, 5, 4)], .30); gente("cimientos", [(40, 28, 1.2), (43, 29, 3)], .62)
    pon(pz.volteo(), "maq", "cimientos", T(108, 22, .3, .3)); pon(pz.excavadora(.7), "maq", "cimientos", T(104, 2, .3, 1.2))
def montaje():
    """la grúa que sube las armaduras, y la losa del edificio de oficinas"""
    m = Malla(); x, y, g = 28 if TOMA == "tira" else 45, -13, 1.2; B = T(x, y, 0, g); m.dentro(B); m.caja(-6.2, -1.3, .9, 6.2, 1.3, 1.7, "acero_ama"); [m.cil((a, e * 1.35, .55), (a, e * .85, .55), .55, "hule", 24) for a in (-5, -3.4, -1.8, 2.2, 3.8, 5.2) for e in (-1, 1)]; m.caja(4.4, -1.25, 1.7, 6.3, 0, 2.9, "cab_bla"); m.caja(5.2, -1.27, 2.1, 6.32, -.1, 2.8, "vidrio_auto"); m.caja(-3.4, -1.2, 1.7, .8, 1.2, 3.1, "acero_ama"); [m.caja(a - .12, e * 1.2, 1.0, a + .12, e * 3.0, 1.3, "acero_ama") for a in (-5.8, 5.8) for e in (-1, 1)]; [m.cil((a, e * 2.9, 0), (a, e * 2.9, 1.2), .09, "cromo", 10) for a in (-5.8, 5.8) for e in (-1, 1)]; m.fuera()
    a, p = Vector((x - .8, y - 1, 2.8)), Vector((x + 7, y + 38, 33)); d = p - a; [m.viga(a + d * u, a + d * v, w, w * 1.15, "acero_ama") for u, v, w in ((0, .45, .85), (.40, .74, .66), (.70, 1.0, .5))]; m.cil(tuple(p), (p.x, p.y, 23.2), .035, "negro", 6)
    for u in (-5, 5): m.cil((p.x, p.y, 23.2), (p.x + u, p.y, 20.2), .03, "negro", 6)
    for z in (20.2, 18.6): m.viga((p.x - 6, p.y, z), (p.x + 6, p.y, z), .2, .22, "acero_b")
    [m.viga((p.x - 6 + 1.5 * k, p.y, 18.6 if k % 2 else 20.2), (p.x - 4.5 + 1.5 * k, p.y, 20.2 if k % 2 else 18.6), .1, .1, "acero_b") for k in range(8)]; pon(m, "grua", "montaje"); gente("montaje", [(34, -3.6, 1), (39, -6, 2.4), (52, -4.4, .4), (8, -11, 2), (-6, -8, .6), (57, -6, 3)], .02)
def losa_oficina(): m = Malla(); m.caja(-19, -1, .45, 5.5, 20, .5, "losa"); m.caja(-18.85, 2.4, 4.45, 5.35, 20, 4.85, "blanco"); [m.viga((x, 2.4, 4.3), (x, 20, 4.3), .2, .3, "acero_b") for x in (-15, -10, -5, 0)]; pon(m, "losa_oficina", "losa_oficina")
trazo(); maquinas(); cimientos(); montaje(); losa_oficina()
# ---------------- qué se ve en cada etapa: capas · concreto terminado en el piso · qué tierra · piezas de «estructura» que aún no van
P = {"suelo", "fondo", "pasto", "prado"}; OB = {"suelo", "fondo", "pasto_o"}; TODO = set(CAPAS) - {"campo_v", "pasto_o", "tierra", "trazo", "maquinas", "cimientos", "montaje", "losa_oficina"}
ET = {"1": ({"suelo", "fondo", "campo_v", "prado", "trazo"}, 0, None, None), "2": (OB | {"tierra", "maquinas"}, 0, llena, None), "3": (OB | {"tierra", "cimientos", "estructura"}, 0, cortada, ("zocalo", "acero", "columnas", "pisos", "basa", "firme")), "4": (P | {"estructura", "montaje", "losa_oficina"}, 1, None, ("zocalo", "pisos")), "5": (P | {"estructura", "muros", "techo", "techo2", "losa_oficina"}, 1, None, ("pisos",)), "6": (TODO, 1, None, None)}
CL = {c: i + 1 for i, c in enumerate(("suelo", "estructura", "dentro", "muros", "techo", "techo2", "vidrio", "jardin", "arboles", "quietos", "logo", "fondo", "astas", "tierra", "trazo", "maquinas", "cimientos", "montaje", "losa_oficina", "pasto"))}
for c, k in CAPAS.items():
    for o in k.objects: o.pass_index = CL["pasto"] if c in ("pasto", "campo_v", "prado", "pasto_o") else CL["logo"] if o.get("clase") == "logo" else CL.get(c, 0)
for c in bpy.data.collections:
    if c.name.startswith("p_"): [setattr(o, "pass_index", CL["pasto"]) for o in c.objects]
cielo = s.world.node_tree.nodes["cielo"]; luces = [o for o in bpy.data.objects if o.type == "LIGHT"]
llano = [o for o in capa("suelo").objects if o.name.startswith("piso_llano")][0]; centro = lambda o: o.matrix_world @ (sum((Vector(q) for q in o.bound_box), Vector()) / 8); bpy.context.view_layer.update()
def ver(n):
    capas, con, t, no = ET[n]
    for c, k in CAPAS.items(): k.hide_render = c not in capas and not (c == "luces" and n == "6")
    for o in capa("estructura").objects: o.hide_render = bool(no) and o.name.split(".")[0] in no
    for o in (llena, cortada): o.hide_render = o is not t
    for o in capa("muros").objects: o.hide_render = n == "5" and (o.name.startswith("muro_piedra") or (o.get("clase") == "logo" and centro(o).x < 0))
    llano.data.materials[0] = MAT["tierra_c" if n == "3" else "suelo"]
    tapon.hide_render = n not in "12"; vacio.outputs[0].default_value = 1 - con
def datos(que):
    m = bpy.data.materials.new("d_" + que); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); e = t.nodes.new("ShaderNodeEmission"); t.links.new(e.outputs[0], o.inputs[0])
    if que == "pos": g = t.nodes.new("ShaderNodeNewGeometry"); a = t.nodes.new("ShaderNodeVectorMath"); a.inputs[1].default_value = (9000,) * 3; t.links.new(g.outputs["Position"], a.inputs[0]); t.links.new(a.outputs[0], e.inputs[0])
    else: g = t.nodes.new("ShaderNodeObjectInfo"); t.links.new(g.outputs["Object Index"], e.inputs[0])
    return m
MD = {k: datos(k) for k in ("pos", "ids")}
def saca(n, que="luz", w=W, mu=MU):
    ver(n); d = que != "luz"; im = s.render.image_settings; v = s.view_layers[0]; s.render.resolution_x = w; s.render.resolution_y = round(w * al); v.material_override = MD.get(que); c = s.cycles; c.samples = 1 if d else mu; c.use_denoising = not d; c.use_adaptive_sampling = not d; c.pixel_filter_type = "BOX" if d else "BLACKMAN_HARRIS"; c.filter_width = .01 if d else 1.35; cielo.inputs[1].default_value = 0 if d else nl.FC
    for o in luces: o.hide_render = d or (o.name != "sol" and n != "6")
    im.file_format = "OPEN_EXR"; im.color_mode = "RGBA"; im.color_depth = "32" if d else "16"; s.render.filepath = f"{SAL}/{TOMA}_{n}{que}.exr"; bpy.ops.render.render(write_still=True); a = il.lee(s.render.filepath); print("CAPA", n, que, round(time.time() - t0, 1), flush=True); return a
def png(a, ruta): h, w = a.shape[:2]; im = bpy.data.images.new("s", w, h, alpha=True); im.colorspace_settings.name = "Non-Color"; im.alpha_mode = "STRAIGHT"; x = np.ones((h, w, 4), np.float32); x[..., :a.shape[2]] = a; im.pixels.foreach_set(np.clip(x, 0, 1)[::-1].ravel()); im.filepath_raw = ruta; im.file_format = "PNG"; im.save(); bpy.data.images.remove(im)
for o in bpy.data.objects:
    if o.name.startswith("auto"): o.visible_glossy = False          # el barandal de cristal no repite los coches del estacionamiento
print("ESCENA", round(time.time() - t0, 1), flush=True); solo = os.environ.get("SOLO", Q["et"]).replace("e", "").replace(",", ""); c01 = lambda a: np.clip(a, 0, 1)
if os.environ.get("FOTO"):
    for n in solo: L = saca(n); a = L[..., 3:4]; h, w = a.shape[:2]; ic.guarda(nl.revela(L[..., :3], nl.EXP) + (1 - a) * np.array([240, 243, 244]) / 255, np.ones((h, w)), f"{SAL}/{TOMA}-{n}.png")
    print("LISTA", round(time.time() - t0, 1)); os._exit(0)
p0, g = np.array(N.CAM[cual][0]), math.radians(N.CAM[cual][1]); f = np.array([math.sin(g), math.cos(g), 0]); D0, D1 = 12.0, 330.0
def orden(Pp, I, n):
    """en qué momento aparece cada punto: las piezas entran en el orden en que se construyen, de izquierda a derecha y de abajo hacia arriba"""
    x, y, z = Pp[..., 0], Pp[..., 1], Pp[..., 2]; u, h = c01((x + 34) / 165), c01(z / 17); D = (Pp - p0) @ f; o = np.full(I.shape, .02) + .80 * c01(np.log(np.maximum(D, 9) / 9) / math.log(60)) if n == "1" else .06 + .55 * u + .20 * c01((y + 30) / 110)
    def en(c, v): o[I == CL[c]] = np.broadcast_to(v, I.shape)[I == CL[c]]
    if n == "1": en("trazo", o + .03)
    if n == "2": ti = .03 + .62 * u + .14 * c01((y + 30) / 110); en("tierra", ti); en("maquinas", ti + .02)
    if n == "3": en("tierra", .02 + .3 * u); en("estructura", .10 + .45 * u); en("cimientos", .22 + .55 * u + .16 * c01((z - .5) / 2))
    if n == "4": en("suelo", .02 + .32 * u); en("estructura", .12 + .52 * u + .30 * h); en("losa_oficina", .34 + .2 * h); en("montaje", .03 + .32 * u + .05 * h)
    if n == "5": en("estructura", .04 + .2 * u); en("muros", .06 + .46 * u + .16 * h); en("techo", .32 + .46 * u + .08 * c01((y - 13) / 49)); en("techo2", .40 + .44 * u); en("losa_oficina", .1)
    if n == "6": en("suelo", .30 + .42 * u); en("estructura", .04 + .1 * u); en("dentro", .1 + .3 * u); en("muros", .03 + .42 * u + .16 * h); en("techo2", .28 + .38 * u); en("techo", .30 + .40 * u); en("vidrio", .20 + .45 * u + .12 * h); en("jardin", .56 + .20 * u); en("arboles", .60 + .26 * u + .05 * h); en("quietos", .72 + .22 * u); en("logo", .10 + .42 * u + .16 * h); en("astas", .66 + .2 * u)
    return np.where(I == 0, 0, np.clip(o, .012, .99))
Mw = W // 2
for n in solo:
    if os.environ.get("MASCARA"): L = None          # solo el orden en que aparece cada punto
    else: L = saca(n); a = c01(L[..., 3:4]); c = np.where(a > 1e-3, L[..., :3] / np.maximum(a, 1e-3), 0); png(np.concatenate([nl.revela(c, nl.EXP), a], -1), f"{SAL}/{TOMA}-{n}.png")
    q = saca(n, "pos", Mw).astype(np.float64); i = np.round(saca(n, "ids", Mw)[..., 0]).astype(int); Pp = np.where(q[..., :1] > 0, q[..., :3] - 9000, 0); D = (Pp - p0) @ f; png(np.stack([orden(Pp, i, n), i / 40., np.where(i > 0, .04 + .96 * c01((D - D0) / (D1 - D0)), 0)], -1), f"{SAL}/{TOMA}-{n}-m.png")
sol = nl.luz.sol(*nl.SOL, nl.FS, nl.CS, .55); _, _, le, _, sx, sy = N.CAM[cual]
cie = [.030, .040, .058]; jc = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "natural", "c-ancha.json"); cie = json.load(open(jc))["cielo"] if os.path.exists(jc) else cie
json.dump(dict(p=list(N.CAM[cual][0]), g=g, k=le / 36, al=al, sx=sx, sy=sy, d=[D0, D1], sol=[round(c, 5) for c in sol], luz=[nl.FS / math.pi * c for c in nl.CS], cielo=cie, exp=nl.EXP, etapas=solo), open(f"{SAL}/{TOMA}.json", "w"), separators=(",", ":")); print("LISTA", TOMA, round(time.time() - t0, 1), flush=True)
