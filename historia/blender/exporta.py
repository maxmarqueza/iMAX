# Saca la geometría que usa la página: piezas de la nave (techo y muros), estructura, y lo que se mueve (camiones, montacargas, gente, robots...)
# Blender -b --factory-startup -P exporta.py -- <salida.bin>
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, math, json, struct, random; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np
from mathutils.bvhtree import BVHTree
from base import *; import materiales, escena, luz, render, piezas as pz
sal = sys.argv[sys.argv.index("--") + 1]; render.armar(); luz.preparar(render_w := 3456, round(render_w / render.ASP)); cam = render.camara_placa(); bpy.context.view_layer.update()
buf = bytearray(); H = {}
def mete(a):
    while len(buf) % 4: buf.append(0)
    i = len(buf); b = np.asarray(a).tobytes(); buf.extend(b); return [i, int(np.asarray(a).size)]

# ---------------- cámara: rayo de cada punto de la placa a profundidad 1, y ejes
f = cam.data.view_frame(scene=bpy.context.scene); M = cam.matrix_world; R = M.to_3x3(); e = [Vector(p) / -p.z for p in f]          # esquinas: arriba-der, abajo-der, abajo-izq, arriba-izq
H["cam"] = dict(c=list(M.translation), x=list(R.col[0]), y=list(R.col[1]), z=list(-R.col[2]), izq=min(p.x for p in e), der=max(p.x for p in e), abajo=min(p.y for p in e), arriba=max(p.y for p in e))
az, el = map(math.radians, render.SOL[:2]); H["sol"] = [math.sin(az) * math.cos(el), math.cos(az) * math.cos(el), math.sin(el)]; H["disenio"] = dict(izq=render.IZQ, der=render.DER, arr=render.ARR, aba=render.ABA)

# ---------------- piezas: techo y muros como hexaedros; lo de forma complicada, con su malla
TIPOS = {"hoja": 0, "solar": 1, "remate": 2, "caballete": 3, "canalon": 4, "equipo": 5, "muro": 6, "lamina": 7, "cancel": 8, "columna_f": 9, "logo": 10, "fondo": 11}
fijas = set()
for o in CAPAS["techo"].objects:
    if o["tipo"] == "equipo":
        p = o.matrix_world.translation
        for s in range(6):
            if 12 * s <= p.x < 12 * s + 12:
                u = (p.x - 12 * s) / math.cos(escena.PEND); k = int(u / escena.LK)
                for j in range(40):
                    y = escena.AL0 + (j + .5) * escena.AN
                    if abs(y - p.y) < 1.8:
                        for q in (k - 1, k, k + 1):
                            if 0 <= q < 3 and abs((q + .5) * escena.LK - u) < escena.LK / 2 + 1.0: fijas.add((s, q, j))
cajas = []; info = []; mv = []; mn = []; mid = []; idx = {}
def hexa(o):
    v = np.array([p.co for p in o.data.vertices]); a, b = v.min(0), v.max(0); q = []
    for x in (a[0], b[0]):
        c = v[np.abs(v[:, 0] - x) < max(.02, (b[0] - a[0]) * .13)]; z0, z1 = c[:, 2].min(), c[:, 2].max()
        for y in (a[1], b[1]): q += [(x, y, z0), (x, y, z1)]
    return [o.matrix_world @ Vector(p) for p in q]                          # orden: x (0,1) · y (0,1) · z (0,1)
obs = escena.piezas()
for o in obs:
    t = o["tipo"]; k = len(info); par = k
    if t == "hoja": idx[(o["s"], o["k"], o["j"])] = k
    if t == "solar": par = idx[(o["s"], o["k"], o["j"])]
    s, kk, j = (o.get("s", 0), o.get("k", 0), o.get("j", 0)); fija = 1 if t == "hoja" and (s, kk, j) in fijas else 0
    cp = o.matrix_world @ (sum((Vector(c) for c in o.bound_box), Vector()) / 8); malla = t in ("equipo", "columna_f", "logo", "caballete", "canalon") or (t == "muro" and (o.name.startswith(("detalle", "marquesina", "semaforo", "faja", "volado", "placa"))))
    info.append([TIPOS[t], s, kk, j, int(o.get("nivel", 0)), {"f": 0, "i": 1}.get(o.get("cara", "f"), 0), fija, 1 if malla else 0, par]); 
    if malla:
        d = o.data; d.calc_loop_triangles(); nm = o.matrix_world.to_3x3().inverted().transposed()
        for tr in d.loop_triangles:
            nn = (nm @ tr.normal).normalized()
            for vi in tr.vertices: mv.append(o.matrix_world @ d.vertices[vi].co); mn.append(nn); mid.append(k)
        cajas.append([cp] * 8)
    else: cajas.append(hexa(o))
for i in range(12): x = 6 * i; h = escena.alto; info.append([11, 0, 0, i, 0, 2, 0, 0, len(info)]); cajas.append([Vector((a, y, z)) for a in (x, x + 6) for y in (escena.D - .1, escena.D + .05) for z in (0, h(a + (.001 if a == x else -.001)))])
for i in range(7): y = 6 * i; info.append([11, 1, 0, i, 0, 3, 0, 0, len(info)]); cajas.append([Vector((x, b, z)) for x in (escena.W - .1, escena.W + .05) for b in (y, y + 6) for z in (0, escena.ZV)])
E = .0025; H["escala_piezas"] = E
H["piezas"] = dict(n=len(info), esquinas=mete(np.round(np.array([[tuple(p) for p in c] for c in cajas], np.float32) / E).astype(np.int16).ravel()), info=mete(np.array(info, np.uint16).ravel()), mv=mete(np.round(np.array([tuple(p) for p in mv], np.float32) / E).astype(np.int16).ravel()), mn=mete(np.round(np.array([(*n, 0) for n in mn], np.float32) * 127).astype(np.int8).ravel()), mid=mete(np.array(mid, np.uint16)))
print("PIEZAS", len(info), "mallas", len(mv), "fijas", len(fijas))

# ---------------- mallas con color, clase de material y sombra propia (oclusión) por vértice
CLASE = {"cromo": 2, "aluminio": 2, "galva": 2, "hule": 3, "plastico": 3, "negro": 3, "vidrio_auto": 4, "faro": 5, "calavera": 6, "ambar": 7, "logo": 8, "logo_b": 9, "pantalla": 10, "led": 11, "led_nave": 11}; FIJO = {"caja_t": (.80, .81, .82), "cromo": (.72, .73, .75), "aluminio": (.60, .61, .63), "vidrio_auto": (.012, .015, .018), "faro": (.75, .77, .8), "ladrillo": (.38, .16, .11), "emplaye": (.62, .67, .71), "carton": (.45, .30, .17), "madera": (.43, .29, .16), "acero": (.78, .78, .77)}
VISTOS = {}
def color(n): VISTOS[n] = color_(n); return VISTOS[n]
def color_(n):
    if n in FIJO: return FIJO[n]
    b = MAT[n].node_tree.nodes.get("Principled BSDF"); s = b.inputs["Base Color"]
    if not s.is_linked: return tuple(s.default_value[:3])
    q = s.links[0].from_node
    while True:                                                              # el color de base está al principio de la cadena de nodos
        nx = None
        for i in q.inputs:
            if i.type == "RGBA" and i.is_linked and i.name in ("A", "Color"): nx = i.links[0].from_node; break
        if not nx: break
        q = nx
    for i in q.inputs:
        if i.type == "RGBA" and not i.is_linked and i.name in ("A", "Color", "Color1"): return tuple(i.default_value[:3])
    return (.5, .5, .5)
rnd = np.random.default_rng(3); RAY = []
for i in range(40): u, v = (i + .5) / 40, (i * .618034) % 1; r = math.sqrt(u); RAY.append((r * math.cos(2 * PI * v), r * math.sin(2 * PI * v), math.sqrt(1 - u)))
def malla(nombre, d, piso=True, tinte=(), lejos=2.2, oc=True):
    d.calc_loop_triangles(); V = [v.co.copy() for v in d.vertices]; tri = [tuple(t.vertices) for t in d.loop_triangles]; arb = BVHTree.FromPolygons(V, tri) if oc else None; pt = d.attributes.get("parte"); uv = d.uv_layers.active; cn = d.corner_normals
    mapa = {}; vs = []; ii = []; ao = {}
    for t in d.loop_triangles:
        mt = d.materials[t.material_index].name.split(".")[0]; cl = CLASE.get(mt, 1 if mt in tinte or mt.startswith(("cab_", "auto_")) else 0); c = (1, 1, 1) if mt in tinte else color(mt)
        for li in t.loops:
            vi = d.loops[li].vertex_index; n = cn[li].vector; kn = (round(n.x * 40), round(n.y * 40), round(n.z * 40)); ex = tuple(uv.data[li].uv) if cl in (8, 9) and uv else None; key = (vi, kn, mt, ex)
            if key not in mapa:
                if (vi, kn) not in ao:
                    a = 1.0
                    if arb:
                        u = n.orthogonal().normalized(); w = n.cross(u); o = V[vi] + n * .012; h = 0; pegado = 0
                        for r in RAY:
                            q = (u * r[0] + w * r[1] + n * r[2]).normalized(); z = arb.ray_cast(o, q, lejos)
                            if z[0] is not None: h += 1 - .5 * z[3] / lejos; pegado += z[3] < .10
                            elif piso and q.z < -.02 and -o.z / q.z < lejos * 1.6: h += .75
                        a = .86 if pegado > 22 else 1 - h / len(RAY)                # la esquina queda metida en un marco: ahí no se mide
                    ao[(vi, kn)] = a
                cc = (ex[0], ex[1], 0) if ex else tuple(min(1, max(0, x)) ** .5 for x in c); mapa[key] = len(vs); vs.append((V[vi], n.copy(), cc, cl, ao[(vi, kn)], pt.data[vi].value if pt else 0))
            ii.append(mapa[key])
    m = max(max(abs(x) for x in v[0]) for v in vs); es = m / 32000; pos = np.array([[*(v[0] / es), v[5]] for v in vs]).round().astype(np.int16); nor = np.array([[*(v[1] * 127), 0] for v in vs]).round().astype(np.int8); col = np.array([[*(x * 255 for x in v[2]), 0] for v in vs]).round().astype(np.uint8); nor[:, 3] = np.array([v[4] * 127 for v in vs]).round(); col[:, 3] = [v[3] for v in vs]
    H.setdefault("mallas", {})[nombre] = dict(e=es, n=len(vs), pos=mete(pos.ravel()), nor=mete(nor.ravel()), col=mete(col.ravel()), ind=mete(np.array(ii, np.uint16 if len(vs) < 65536 else np.uint32))); print("MALLA", nombre, len(vs), len(ii) // 3)
malla("tractor", pz.tractor("cab_bla"), tinte=("cab_bla",)); malla("caja", pz.caja_seca("logo", "cab_azul")); malla("caja2", pz.caja_seca(None, "cab_tinta"))
for t in ("sedan", "suv", "pickup"): malla(t, pz.auto(t, "auto_bla"), tinte=("auto_bla",))
malla("mc0", pz.montacargas(.12)); malla("mc1", pz.montacargas(.12, "cajas")); malla("mc2", pz.montacargas(.12, "emplaye"))
GENTE = [dict(ropa="chaleco", cabeza="casco"), dict(ropa="chaleco2", cabeza="casco_a"), dict(ropa="camisa_a", cabeza="pelo"), dict(ropa="camisa_b", cabeza="pelo", pantalon="caqui"), dict(ropa="camisa_g", cabeza="pelo", piel="piel2")]
for i, k in enumerate(GENTE): malla(f"persona{i}", pz.persona(**k), lejos=.8)
def eslabon(n):                                                             # robot por eslabones; cada uno con su articulación en el origen
    m = Malla(); c = "acero_ama"
    if n == 0: m.cil((0, 0, 0), (0, 0, .35), .42, "grafito", 20); m.cil((0, 0, .35), (0, 0, .75), .34, c, 20, r2=.28)
    if n == 1: m.caja(-.24, -.2, -.02, .24, .24, .38, c); m.cil((-.3, .05, .28), (.3, .05, .28), .20, "grafito", 16)
    if n == 2: m.viga((0, 0, 0), (0, 0, 1.15), .24, .28, c); m.cil((-.24, 0, 1.15), (.24, 0, 1.15), .18, "grafito", 16); m.cil((.13, -.15, .2), (.13, -.12, 1.1), .03, "hule", 6)
    if n == 3: m.viga((0, 0, 0), (0, 1.15, 0), .19, .21, c); m.cil((-.13, 1.15, 0), (.13, 1.15, 0), .12, "grafito", 14)
    if n == 4: m.cil((0, 0, 0), (0, 0, -.32), .07, "aluminio", 10); m.caja(-.16, -.10, -.38, .16, .10, -.32, "grafito"); [m.caja(s * .15, -.07, -.54, s * .11, .07, -.38, "aluminio") for s in (-1, 1)]
    return m.datos(f"eslabon{n}")
for n in range(5): malla(f"robot{n}", eslabon(n), piso=n == 0, lejos=.8)
malla("turbina", CAPAS["turbinas"].objects[0].data, piso=False, lejos=.5)
m = Malla(); m.cil((0, 0, 0), (0, 0, .35), .22, "gris_m", 16); m.cil((0, 0, .35), (0, 0, 1.1), .03, "acero", 8)
for i in range(6): g = 2 * PI * i / 6; m.dentro(T(0, 0, .12, g)); m.malla([(.2, -.10, .02), (3.0, -.09, .02), (3.0, .09, -.02), (.2, .10, -.02), (.2, -.10, .04), (3.0, -.09, .04), (3.0, .09, 0), (.2, .10, 0)], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], "aluminio"); m.fuera()
malla("ventilador", m.datos("ventilador"), piso=False, lejos=.5)

# ---------------- estructura: mallas repetidas con su lugar
inst = {}
for c in ("estructura", "largueros"):
    for o in CAPAS[c].objects: inst.setdefault(o.data.name, []).append((o, c))
H["estructura"] = []
for n, l in inst.items():
    malla("e_" + n, l[0][0].data, piso=False, lejos=.6, oc=len(l[0][0].data.polygons) < 900); mt = np.array([[*(x for r in o.matrix_world for x in r)][:12] for o, c in l], np.float32)
    H["estructura"].append(dict(malla="e_" + n, tipo=l[0][0]["tipo"], n=len(l), sube=1 if l[0][1] == "largueros" else 0, m=mete(mt.ravel())))

# ---------------- lugares de lo que se mueve, y puntos para los avisos
H["lugares"] = {c: [[round(x, 3) for x in (*o.matrix_world.translation, o.matrix_world.to_euler().z)] for o in CAPAS[c].objects if o["tipo"] != "cajas"] for c in ("robots", "montacargas", "caminan", "turbinas")}
H["nave"] = dict(W=escena.W, D=escena.D, ZV=escena.ZV, ZR=escena.ZR, AL0=escena.AL0, AL1=escena.AL1, NJ=escena.NJ, NK=escena.NK, HONDO=escena.HONDO, RAMPA_Y=escena.RAMPA_Y, MOD=escena.MOD, FONDO_F=escena.FONDO_F, PERNO=pz.PERNO, CAJA_L=pz.CAJA_L)
j = json.dumps(H, separators=(",", ":")).encode(); j += b" " * (-len(j) % 4); open(sal, "wb").write(struct.pack("<I", len(j)) + j + bytes(buf)); print("BIN", len(j), len(buf))
print("COLORES", {k: tuple(round(x, 3) for x in v) for k, v in VISTOS.items()})
