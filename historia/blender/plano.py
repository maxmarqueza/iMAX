# El plano de la nave: las mismas piezas de la portada, vistas con la misma cámara, en líneas (solo las que se ven). Lo usa la entrada «Del plano a la nave» (historia/src/entrada/)
# Blender -b --factory-startup -P historia/blender/plano.py -- <c-ancha|c-alta> <salida.bin>
# Cada línea ocupa 12 bytes: x0 y0 x1 y1 (uint16: lugar en la imagen, de -0.5 a 1.5 de su ancho), pieza, lugar a lo largo de la nave, altura y grueso (uint8)
import sys, os, math, json, struct; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, natural as N, natural_real as RE, natural_luz as nl
from mathutils import Vector; from mathutils.bvhtree import BVHTree; from base import CAPAS, capa
cual, sal = sys.argv[sys.argv.index("--") + 1:][:2]; N.REAL = RE; N.OP, N.TOMA = cual[0], cual; RE.CUAL = cual; N.escena(cual)
P0, g, le, al, sx, sy = N.CAM[cual]; g = math.radians(g); K = le / 36; C = Vector(P0); F = Vector((math.sin(g), math.cos(g), 0)); R = Vector((math.cos(g), -math.sin(g), 0)); PX = 1483 if cual.endswith("ancha") else 431          # ancho de la imagen en pantalla, para medir en puntos
def pro(p): v = p - C; d = v.dot(F); return (.5 + K * v.dot(R) / d - sx, al / 2 - K * v.z / d + sy, d) if d > 2 else None
# piezas y su número: el orden en que se construyen es el de historia/src/entrada/trazo.js
CL = dict(estructura=1, muros=2, vidrio=3, techo=4, techo2=5, jardin=6, quietos=7, astas=8, guia=9, reja=10, logo=2); SIN = ("racks", "gente", "farola", "luces")
dg = bpy.context.evaluated_depsgraph_get(); V, T, E = [], [], []          # vértices y caras que tapan; aristas por dibujar
def junta(o, dibuja, k):
    ev = o.evaluated_get(dg); me = ev.to_mesh(); M = o.matrix_world; b = len(V); V.extend(M @ v.co for v in me.vertices); T.extend(tuple(b + i for i in p.vertices) for p in me.polygons)
    if dibuja:
        ca = {}; no = [(M.to_3x3() @ p.normal).normalized() for p in me.polygons]; ce = [M @ p.center for p in me.polygons]
        for i, p in enumerate(me.polygons):
            for q in p.edge_keys: ca.setdefault(q, []).append(i)
        for (a, z), l in ca.items():
            frente = [no[i].dot(C - ce[i]) > 0 for i in l]
            if not any(frente): continue
            orilla = len(l) == 1 or not all(frente)
            if not orilla and no[l[0]].dot(no[l[1]]) > .86: continue          # misma superficie
            E.append((V[b + a], V[b + z], k, 2 if orilla else 1))
    ev.to_mesh_clear()
for c in ("estructura", "muros", "vidrio", "techo", "techo2", "jardin", "quietos", "astas"):
    for o in capa(c).objects:
        n = o.name.split(".")[0]
        if o.type in ("MESH", "CURVE") and n not in SIN: junta(o, True, CL.get(n, CL[c]))
for o in capa("suelo").objects: junta(o, False, 0)
B = BVHTree.FromPolygons(V, T, epsilon=0)
def segs(a, b, k, w, libre=False, paso=1.0, minimo=.28 if cual.endswith("ancha") else .07):
    """parte una línea en los tramos que se ven"""
    d0, d1 = (a - C).dot(F), (b - C).dot(F)
    if d0 < 3 and d1 < 3: return
    if d0 < 3: a = a + (b - a) * ((3 - d0) / (d1 - d0))
    if d1 < 3: b = a + (b - a) * ((3 - (a - C).dot(F)) / ((b - C).dot(F) - (a - C).dot(F)))
    p, q = pro(a), pro(b); L = math.hypot(p[0] - q[0], p[1] - q[1]) * PX
    if L < minimo: return
    n = min(700, max(2, int(L / paso) + 1)); ok = []
    for i in range(n):
        t = (i + .5) / n; t = t * p[2] / (q[2] + (p[2] - q[2]) * t); x = a + (b - a) * t; v = x - C; l = v.length; h = None if libre else B.ray_cast(C, v / l, l - max(.05, l * .0011)); ok.append(libre or h[0] is None)
    i = 0
    while i < n:
        if not ok[i]: i += 1; continue
        j = i
        while j < n and ok[j]: j += 1
        f = lambda s: (p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s); A, Z = f(i / n), f(j / n)
        if (j - i) * L / n >= min(1.6, .9 * L): m = (i + j) / 2 / n; m = m * p[2] / (q[2] + (p[2] - q[2]) * m); x = a + (b - a) * m; O.append((*A, *Z, k, min(1, max(0, (x.x + 34) / 165)), min(1, max(0, x.z / 24)), w))
        i = j
O = []
for a, b, k, w in E: segs(a, b, k, w, minimo=.03 if k == 7 else .28 if cual.endswith("ancha") else .07)          # los tráileres del fondo vienen en pedacitos: se dejan pasar para poder juntarlos
piezas = len(O)
# el plano: módulos de 12 m en el piso con una cruz en cada cruce, ejes que salen de la nave y sus círculos
X0, X1, Y0, Y1 = 9.14, 105.14, -.02, 62; v3 = lambda x, y, z=.03: Vector((x, y, z))
for i in range(-9, 16):
    for j in range(-6, 12): x, y = 9.14 + 12 * i, 2 + 12 * j; segs(v3(x - .8, y), v3(x + .8, y), 10, 1); segs(v3(x, y - .8), v3(x, y + .8), 10, 1)
for i in range(0, 9): x = 9.14 + 12 * i; segs(v3(x, -33), v3(x, 0), 9, 1); [segs(v3(x + 1.7 * math.cos(t * math.pi / 14), -34.7 + 1.7 * math.sin(t * math.pi / 14)), v3(x + 1.7 * math.cos((t + 1) * math.pi / 14), -34.7 + 1.7 * math.sin((t + 1) * math.pi / 14)), 9, 2, True) for t in range(28)]
HN = N.HN
for z in (0, HN): segs(v3(-70, 0, z), v3(190, 0, z), 9, 1); segs(v3(9.14, -44, z), v3(9.14, 120, z), 9, 1); segs(v3(96, -44, z), v3(96, 130, z), 9, 1)
for x, y in ((9.14, 0), (96, 0)): segs(v3(x, y, 0), v3(x, y, HN * 1.5), 9, 1)
v = set(); D = []
for s in O:
    a, b = (round(s[0] * PX * 4), round(s[1] * PX * 4)), (round(s[2] * PX * 4), round(s[3] * PX * 4)); q = (min(a, b), max(a, b))
    if q not in v: v.add(q); D.append(s)
u16 = lambda c: min(65535, max(0, round((c + .5) / 2 * 65535)))
with open(sal, "wb") as f:
    for x0, y0, x1, y1, k, u, h, w in D: f.write(struct.pack("<4H4B", u16(x0), u16(y0), u16(x1), u16(y1), k, round(u * 255), round(h * 255), w))
print("PLANO", cual, "caras", len(T), "aristas", len(E), "tramos", len(D), "piezas", piezas, {k: sum(1 for s in D if s[4] == k) for k in range(1, 11)}, round(os.path.getsize(sal) / 1024), "KB", "nave", HN, "imagen", al, sy)
