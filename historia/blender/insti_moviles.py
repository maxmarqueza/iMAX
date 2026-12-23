# Saca lo que se mueve en la portada institucional (tractor, caja con símbolo, gente) y las piezas fijas que lo tapan (marquesina, andenes, astas y rampas)
# Blender -b --factory-startup -P insti_moviles.py -- <salida.bin> → también deja <salida>.json
import sys, os, json, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy, numpy as np; from mathutils import Vector; from mathutils.bvhtree import BVHTree
sal = sys.argv[sys.argv.index("--") + 1]; B = bytearray(); H = {"mallas": {}, "tapa": {}, "quietos": {}, "piso": {}}
def mete(a):
    while len(B) % 4: B.append(0)
    i = len(B); B.extend(np.asarray(a).tobytes()); return [i, int(np.asarray(a).size)]
RAY = []
for i in range(48): u = (i + .5) / 48; f = i * 2.39996; r = math.sqrt(u); RAY.append((r * math.cos(f), r * math.sin(f), math.sqrt(1 - u)))
def tono_de(m): n = m.name.split(".")[0]; import tintas; return tintas.TONO.get(n, {"marino": .016}.get(n, .5)), n
def malla(nombre, d, ruedas=(), piso=0):
    d.calc_loop_triangles(); V = [v.co.copy() for v in d.vertices]; tri = [tuple(t.vertices) for t in d.loop_triangles]; arb = BVHTree.FromPolygons(V, tri); cn = d.corner_normals; pt = d.attributes.get("parte"); parte = [pt.data[i].value for i in range(len(V))] if pt else [0] * len(V)
    if ruedas:                                                                 # llantas delanteras: pedazos sueltos centrados en el eje
        dad = list(range(len(V)))
        def raiz(i):
            while dad[i] != i: dad[i] = dad[dad[i]]; i = dad[i]
            return i
        for p in d.polygons:
            a = raiz(p.vertices[0])
            for q in p.vertices[1:]: dad[raiz(q)] = a
        g = {}
        for i in range(len(V)): g.setdefault(raiz(i), []).append(i)
        for l in g.values():
            y = [V[i].y for i in l]; z = [V[i].z for i in l]; x = [abs(V[i].x) for i in l]
            for k, (ry, rz, rr) in enumerate(ruedas):
                if abs((max(y) + min(y)) / 2 - ry) < .03 and abs((max(z) + min(z)) / 2 - rz) < .03 and max(y) - min(y) < 2.05 * rr and min(x) > .5:
                    for i in l: parte[i] = k + 1
    mapa = {}; vs = []; ii = []; ao = {}
    for t in d.loop_triangles:
        tn, mt = tono_de(d.materials[t.material_index]); cl = 1 if mt.startswith("vidrio") else 2 if mt in ("cromo", "aluminio") else 3 if mt.startswith("cab_") else 4 if mt == "faro" else 5 if mt == "calavera" else 6 if mt == "ambar" else 7 if mt.startswith("piel") else 0
        for li in t.loops:
            vi = d.loops[li].vertex_index; n = cn[li].vector; kn = (round(n.x * 30), round(n.y * 30), round(n.z * 30)); key = (vi, kn, mt)
            if key not in mapa:
                if (vi, kn) not in ao:
                    u = n.orthogonal().normalized(); w = n.cross(u); o = V[vi] + n * .012; h = 0; cerca = 0
                    for r in RAY:
                        q = (u * r[0] + w * r[1] + n * r[2]).normalized(); z = arb.ray_cast(o, q, 2.6)
                        if z[0] is not None: h += 1 - .45 * z[3] / 2.6; cerca += z[3] < .1
                        elif q.z < -.02 and (o.z - piso) / -q.z < 3.5: h += .45 * (1 - (o.z - piso) / -q.z / 3.5)
                    ao[(vi, kn)] = .85 if cerca > 26 else 1 - h / len(RAY)
                mapa[key] = len(vs); vs.append((V[vi], n.copy(), tn, cl, ao[(vi, kn)], parte[vi]))
            ii.append(mapa[key])
    es = max(max(abs(x) for x in v[0]) for v in vs) / 32000; pos = np.array([[*(v[0] / es), v[5]] for v in vs]).round().astype(np.int16); nor = np.array([[*(v[1] * 127), v[4] * 127] for v in vs]).round().astype(np.int8); ton = np.array([[v[2] ** .5 * 255, v[3], 0, 0] for v in vs]).round().astype(np.uint8)
    H["mallas"][nombre] = dict(e=es, n=len(vs), pos=mete(pos.ravel()), nor=mete(nor.ravel()), ton=mete(ton.ravel()), ind=mete(np.array(ii, np.uint16 if len(vs) < 65536 else np.uint32)), ancho=2 if len(vs) < 65536 else 4); print("MALLA", nombre, len(vs), len(ii) // 3, "partes", sorted(set(parte)))
def tapa(op):
    import insti; from base import CAPAS; tr = []; ps = []
    for c in ("muros", "techo2", "astas", "estructura"):
        for o in CAPAS[c].objects:
            n = o.name.split(".")[0]
            if n not in ("banda", "marquesina", "astas", "rampas"): continue
            d = o.data; d.calc_loop_triangles()
            for t in d.loop_triangles:
                p = [o.matrix_world @ d.vertices[i].co for i in t.vertices]
                if n == "banda" and (min(q.y for q in p) > 13.3 or max(q.z for q in p) > 5.41): continue      # solo lo que sobresale del muro
                (ps if n == "rampas" and d.materials[t.material_index].name.startswith("suelo") else tr).extend(p)
    for k, l in (("tapa", tr), ("piso", ps)): v = np.array([tuple(p) for p in l], np.float32); e = float(np.abs(v).max() / 32000); H[k][op] = dict(e=e, n=len(v), pos=mete(np.c_[v / e, np.zeros(len(v))].round().astype(np.int16).ravel()))
    H["quietos"][op] = [dict(m="caja" if o.name.startswith("caja") else "tractor", t=1 if "tinta" in o.data.name else 0, w=[round(o.matrix_world[f][c], 5) for f in range(3) for c in range(4)]) for o in CAPAS["quietos"].objects]; print("TAPA", op, len(tr), len(ps), len(H["quietos"][op]))
for op in ("a", "b"):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for m in list(sys.modules):
        if m in ("base", "piezas", "insti", "tintas", "materiales"): del sys.modules[m]
    import insti, piezas as pz; insti.escena(op); bpy.context.view_layer.update(); tapa(op)
    if op == "b": malla("tractor", pz.tractor("cab_bla"), ((4.14, .51, .51),)); malla("caja", insti.caja_simbolo()); malla("persona", pz.persona(ropa="cab_tinta", cabeza="pelo", pantalon="mezclilla", pose=0)); malla("persona2", pz.persona(ropa="camisa_b", cabeza="pelo", pantalon="mezclilla", pose=0))
open(sal, "wb").write(B); json.dump(H, open(sal.replace(".bin", ".json"), "w"), separators=(",", ":")); print("LISTA", len(B))
