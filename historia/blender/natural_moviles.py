# Lo que tapa a los tráileres en la portada real (marquesina, caseta, árboles, astas, rampas) y copia las mallas de tractor, caja y gente de insti/moviles.*
# Blender -b --factory-startup -P natural_moviles.py -- <salida.bin> → también deja <salida>.json
import sys, os, json, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, natural as N, natural_luz as nl
from mathutils import Vector; from base import CAPAS
sal = sys.argv[sys.argv.index("--") + 1]; B = bytearray(); aq = os.path.dirname(os.path.abspath(__file__)); V0 = json.load(open(aq + "/../insti/moviles.json")); b0 = open(aq + "/../insti/moviles.bin", "rb").read(); H = {"mallas": {}, "tapa": {}, "quietos": {}, "piso": {}}
def mete(a):
    while len(B) % 4: B.append(0)
    i = len(B); B.extend(np.asarray(a).tobytes()); return [i, int(np.asarray(a).size)]
def sin_costillas(m, I):
    """las costillas de la caja miden menos que un punto de pantalla y se veían quebradas: fuera de la malla, las dibuja la página (fsPieza)"""
    P = np.frombuffer(b0, np.int16, m["pos"][1], m["pos"][0]).reshape(-1, 4)[:, :3] * m["e"]; x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]; en = lambda v, a: np.abs(v - a) < .004
    r = (x > 1.299) & (x < 1.3148) & (en(z, 1.18) | en(z, 4.02)) & (en((y - .345) % .6, .005) | en((y - .345) % .6, .055)); T = I.reshape(-1, 3); q = ~r[T].all(1); print("COSTILLAS", int((~q).sum()), "de", len(T)); return T[q].ravel()
for k, m in V0["mallas"].items(): H["mallas"][k] = {**m, "pos": mete(np.frombuffer(b0, np.int16, m["pos"][1], m["pos"][0])), "nor": mete(np.frombuffer(b0, np.int8, m["nor"][1], m["nor"][0])), "ton": mete(np.frombuffer(b0, np.uint8, m["ton"][1], m["ton"][0])), "ind": mete((lambda I: sin_costillas(m, I) if k == "caja" else I)(np.frombuffer(b0, np.uint16 if m["ancho"] == 2 else np.uint32, m["ind"][1], m["ind"][0])))}
nl.escena("a-ancha"); bpy.context.view_layer.update(); tr = []; ps = []
def caja(x0, y0, z0, x1, y1, z1):
    p = [Vector((x, y, z)) for z in (z0, z1) for y in (y0, y1) for x in (x0, x1)]
    for a, b, c, d in ((0, 1, 3, 2), (4, 5, 7, 6), (0, 1, 5, 4), (2, 3, 7, 6), (0, 2, 6, 4), (1, 3, 7, 5)): tr.extend((p[a], p[b], p[c], p[a], p[c], p[d]))
for c in CAPAS.values():
    for o in c.objects:
        n = o.name.split(".")[0]
        if n == "bola":
            h = float(o.data.name.split("_")[1]); R = h * .31; q = o.matrix_world.translation; ce = q + Vector((0, 0, h - R)); caja(q.x - .06, q.y - .06, q.z, q.x + .06, q.y + .06, q.z + h - R); P = lambda i, j: ce + Vector((math.sin(math.pi * i / 9) * math.cos(math.tau * j / 16), math.sin(math.pi * i / 9) * math.sin(math.tau * j / 16), math.cos(math.pi * i / 9))) * R * .98
            for i in range(9):
                for j in range(16): tr.extend((P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j), P(i + 1, j + 1), P(i, j + 1)))
            continue
        if n not in ("banda", "marquesina", "astas", "farola", "rampas", "cubierta_caseta", "caseta", "columnas", "mensulas"): continue
        d = o.data; d.calc_loop_triangles()
        for t in d.loop_triangles:
            p = [o.matrix_world @ d.vertices[i].co for i in t.vertices]
            if n == "banda" and (min(q.y for q in p) > 13.3 or max(q.z for q in p) > 5.41): continue
            if n == "mensulas" and max(q.z for q in p) > 5.6: continue
            (ps if n == "rampas" and d.materials[t.material_index].name.startswith("rampa") else tr).extend(p)
caja(96.5, 24.1, 0, 120.9, 61.9, 21.4); caja(.1, 13.6, 0, 95.9, 61.9, 13.1)          # la torre y la nave: atrás de ellas pasan los tráileres al llegar y al irse
for k, l in (("tapa", tr), ("piso", ps)): v = np.array([tuple(p) for p in l], np.float32); e = float(np.abs(v).max() / 32000); H[k] = dict(e=e, n=len(v), pos=mete(np.c_[v / e, np.zeros(len(v))].round().astype(np.int16).ravel()))
H["quietos"] = [dict(m="caja" if o.name.startswith("caja") else "tractor", w=[round(o.matrix_world[f][c], 5) for f in range(3) for c in range(4)]) for o in CAPAS["quietos"].objects if o.name.startswith(("caja", "tractor"))]
open(sal, "wb").write(B); json.dump(H, open(sal.replace(".bin", ".json"), "w"), separators=(",", ":")); print("LISTA", len(B), len(tr) // 3, len(ps) // 3, len(H["quietos"]))
