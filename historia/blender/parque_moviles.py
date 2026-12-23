# Lo que se mueve en el parque (tráileres, camiones, autos, montacargas y gente) en partículas pegadas a cada pieza.
# Blender -b --factory-startup -P parque_moviles.py -- <salida.bin> [imagen de prueba]
# Por partícula: lugar (1/512 m), normal, tinta propia, cara + tipo·4, nivel de la retícula en cada eje y desde qué 32 rumbos se ve
import sys, os, json, math, gzip, struct, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np
from mathutils.bvhtree import BVHTree
from base import *; import tintas, piezas as pz
B, BL, ELEV = .14, .14, math.radians(24)
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
def tz(i, tope=5):
    if i == 0: return tope
    k = 0
    while i % 2 == 0 and k < tope: i //= 2; k += 1
    return k
def imagen_logo(r):
    im = bpy.data.images.load(r); w, h = im.size; a = np.array(im.pixels[:], np.float32).reshape(h, w, 4); return a[..., 3] * (a[..., :3].mean(-1) < .8), w, h
def saca(d, b=B, lineas=True, logo=None, min_l=.45):
    """Partículas de una malla: retícula en cada cara, cantos principales y logo"""
    me = d; vs = [v.co.copy() for v in me.vertices]; ps = [tuple(p.vertices) for p in me.polygons]; bv = BVHTree.FromPolygons(vs, ps, epsilon=0); mat = [me.materials[p.material_index].name for p in me.polygons]; ink = [tintas.TINTA.get(m, .3) for m in mat]; X = np.array(vs); lo, hi = X.min(0), X.max(0); dirs = []
    for k in range(32): t = (k + .5) / 32 * 2 * PI; dirs.append(Vector((math.sin(t) * math.cos(ELEV), math.cos(t) * math.cos(ELEV), math.sin(ELEV))))
    def ve(p, n):
        r = 0
        for k, q in enumerate(dirs):
            if n is not None and n.dot(q) < .02: continue
            if bv.ray_cast(p + q * .03 + (n * .015 if n is not None else Vector((0, 0, 0))), q, 60)[0] is None: r |= 1 << k
        return r
    out = []; ejes = [((1, 0, 0), 1, 2), ((-1, 0, 0), 1, 2), ((0, 1, 0), 0, 2), ((0, -1, 0), 0, 2), ((0, 0, 1), 0, 1)]
    for dr, a, c in ejes:
        dr = Vector(dr); e = [i for i in range(3) if dr[i]][0]; ia = range(math.floor(lo[a] / b), math.ceil(hi[a] / b) + 1); ic = range(math.floor(lo[c] / b), math.ceil(hi[c] / b) + 1)
        for i in ia:
            for j in ic:
                o = Vector((0, 0, 0)); o[a] = (i + .5) * b if a == 0 else i * b; o[c] = (j + .5) * b; o[e] = (hi[e] if dr[e] > 0 else lo[e]) + dr[e] * .5; h, n, f, _ = bv.ray_cast(o, -dr, 60); n = -n if h is not None and n.dot(dr) < 0 else n          # la carrocería trae las caras volteadas
                if h is None or n.dot(dr) < .56 or mat[f] in ("logo", "logo_b"): continue
                v = ve(h, n)
                if v: out.append((h.x, h.y, h.z, n.x, n.y, n.z, ink[f], {0: 0, 1: 1, 2: 2}[e], tz(i), tz(j), v))
    if logo:                                                                  # logo de los costados, relleno cerrado
        (im, w, h_), (y0, y1, z0, z1, x) = logo; s = .098
        for lado in (-1, 1):
            for j in range(int((z1 - z0) / s) + 1):
                for i in range(int((y1 - y0) / s) + 1):
                    u = (i + .5 * (j % 2)) * s / (y1 - y0); v = j * s / (z1 - z0); q = 1 - u if lado < 0 else u; t = im[min(h_ - 1, int(v * h_)), min(w - 1, max(0, int(q * w)))]
                    if t < .3: continue
                    p = Vector((lado * x, y0 + u * (y1 - y0), z0 + v * (z1 - z0))); n = Vector((lado, 0, 0)); out.append((*p, *n, float(t), 0 + 2 * 4, 0, 0, ve(p, n)))
    if lineas:
        ed = {}
        for p in me.polygons:
            for k in p.edge_keys: ed.setdefault(k, []).append(p.index)
        ca = []
        for (i, j), f in ed.items():
            l = (vs[i] - vs[j]).length
            if l < min_l: continue
            an = [me.polygons[q].area / l for q in f]; ns = [me.polygons[q].normal for q in f]
            if min(an) < .06 and max(an) < .3 or max(an) < .1: continue
            dd = max((1 - ns[0].dot(q) for q in ns[1:]), default=1); mm = len({mat[q] for q in f}) > 1 and abs(ink[f[0]] - ink[f[-1]]) > .2
            if dd < .30 and not mm: continue
            n = sum(ns, Vector((0, 0, 0))); n = n.normalized() if n.length > .1 else None; ca.append((l * (1 if dd > .5 else .6), vs[i], vs[j], n))
        ca.sort(key=lambda q: -q[0]); ya = {}; c_ = .125
        for _, p, q, n in ca:
            m = max(1, round((q - p).length / BL))
            for k in range(m + 1):
                r = p.lerp(q, k / m); g = tuple(int(math.floor(z / c_)) for z in r)
                if any((r - s).length < c_ for x in (-1, 0, 1) for y in (-1, 0, 1) for z in (-1, 0, 1) for s in ya.get((g[0] + x, g[1] + y, g[2] + z), ())): continue
                z = n * .02 if n is not None else Vector((0, 0, .02)); v = ve(r + z, None) | ve(r - z, None)
                if v: ya.setdefault(g, []).append(r); a_ = n or Vector((0, 0, 1)); out.append((*r, *a_, .9, 2 + 1 * 4, tz(k), 5, v))
    return out
def empaca(P):
    ca, cu = {}, b""; n = 0
    for k, o in P.items(): ca[k] = [n, len(o)]; n += len(o)
    A = [q for o in P.values() for q in o]; F = np.array([q[:7] for q in A], np.float64); x = np.clip(np.round(F[:, :3] * 512), -32767, 32767).astype("<i2"); m = np.clip(np.round(F[:, 3:6] * 127), -127, 127).astype(np.int8); t = np.clip(np.round(F[:, 6] * 255), 0, 255).astype(np.uint8); c = np.array([q[7] for q in A], np.uint8); l = np.array([q[8] | q[9] << 4 for q in A], np.uint8); v = np.array([q[10] for q in A], "<u4"); d = np.zeros((n, 16), np.uint8); d[:, 0:6] = x.view(np.uint8).reshape(n, 6); d[:, 6:9] = m.view(np.uint8); d[:, 9] = t; d[:, 10] = c; d[:, 11] = l; d[:, 12:16] = v.view(np.uint8).reshape(n, 4)
    j = json.dumps(dict(n=n, piezas=ca, b=B, bl=BL)).encode(); j += b" " * (-len(j) % 4); return gzip.compress(struct.pack("<I", len(j)) + j + d.T.tobytes(), 9, mtime=0), n
if __name__ == "__main__":
    a = sys.argv[sys.argv.index("--") + 1:]; tintas.crear(os.environ.get("IMAX_LOGOS", RAIZ + "/historia/blender/salida/logos")); im = imagen_logo(os.environ.get("IMAX_LOGOS", RAIZ + "/historia/blender/salida/logos") + "/logo.png"); t0 = time.time(); P = {}
    c = 1.62; lg = (im, (3.2, 11.2, c, c + 8 * 132 / 372 * .72, 1.3175))
    for k, d, op in (("caja", pz.caja_seca("logo", "cab_azul"), dict(logo=lg)), ("caja2", pz.caja_seca(None, "cab_tinta"), {}), ("tractor", pz.tractor("cab_bla"), {}), ("furgon", pz.furgon("cab_bla"), {}), ("sedan", pz.auto("sedan", "auto_bla"), dict(b=.13)), ("suv", pz.auto("suv", "auto_bla"), dict(b=.13)), ("pickup", pz.auto("pickup", "auto_bla"), dict(b=.13)), ("hatch", pz.auto("hatch", "auto_bla"), dict(b=.13)), ("montacargas", pz.montacargas(carga=None), dict(b=.13)), ("persona", pz.persona(ropa="camisa_a", cabeza="pelo", pose=1), dict(b=.085, lineas=False)), ("guardia", pz.persona(ropa="chaleco", cabeza="casco", pose=1), dict(b=.085, lineas=False))):
        P[k] = saca(d, **op); print("PIEZA", k, len(P[k]), sum(1 for q in P[k] if q[7] // 4 == 1), round(time.time() - t0, 1), "s", flush=True)
    d, n = empaca(P); open(a[0], "wb").write(d); print("MOVILES", n, round(len(d) / 1024), "KB")
