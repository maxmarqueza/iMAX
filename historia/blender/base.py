# Herramientas para armar la escena en Blender: junta cajas, vigas, cilindros y perfiles en mallas, y las reparte por capas.
# Medidas en metros. x = largo de la nave (izquierda a derecha), y = fondo (se aleja de la cámara), z = altura.
import bpy, math, random
import numpy as np
from mathutils import Matrix, Vector, Euler

PI = math.pi
MAT = {}                     # nombre -> material de Blender (los llena materiales.py)
CAPAS = {}                   # nombre de capa -> colección
AZ = random.Random(7)

def capa(n):
    if n not in CAPAS:
        c = bpy.data.collections.new(n); bpy.context.scene.collection.children.link(c); CAPAS[n] = c
    return CAPAS[n]

def T(x=0, y=0, z=0, rz=0, rx=0, ry=0, s=1):
    e = Matrix.Translation((x, y, z)) @ Euler((rx, ry, rz), "XYZ").to_matrix().to_4x4()
    if isinstance(s, (tuple, list)): return e @ Matrix.Diagonal((*s, 1))
    return e @ Matrix.Scale(s, 4) if s != 1 else e

class Malla:
    """Junta geometría. mat: nombre del material. Todo respeta la transformación actual (self.t)."""
    def __init__(s): s.v = []; s.f = []; s.m = []; s.sm = []; s.mats = []; s.uv = {}; s.t = Matrix.Identity(4); s.p = []; s.pt = []; s.parte = 0
    def mi(s, n):
        if n not in s.mats: s.mats.append(n)
        return s.mats.index(n)
    def dentro(s, m): s.p.append(s.t); s.t = s.t @ m; return s
    def fuera(s): s.t = s.p.pop(); return s
    def cara(s, pts, mat, suave=False, uv=None):
        b = len(s.v); s.v += [tuple(s.t @ Vector(p)) for p in pts]; s.pt += [s.parte] * len(pts); s.f.append(tuple(range(b, b + len(pts)))); s.m.append(s.mi(mat)); s.sm.append(suave)
        if uv: s.uv[len(s.f) - 1] = uv
        return s
    def malla(s, pts, caras, mat, suave=False):
        b = len(s.v); s.v += [tuple(s.t @ Vector(p)) for p in pts]; s.pt += [s.parte] * len(pts); k = s.mi(mat)
        for c in caras: s.f.append(tuple(b + i for i in c)); s.m.append(k); s.sm.append(suave)
        return s
    def caja(s, x0, y0, z0, x1, y1, z1, mat, sin=""):
        if x1 < x0: x0, x1 = x1, x0
        if y1 < y0: y0, y1 = y1, y0
        if z1 < z0: z0, z1 = z1, z0
        p = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
        c = {"b": (0, 3, 2, 1), "t": (4, 5, 6, 7), "f": (0, 1, 5, 4), "a": (2, 3, 7, 6), "i": (3, 0, 4, 7), "d": (1, 2, 6, 5)}
        return s.malla(p, [c[k] for k in c if k not in sin], mat)
    def cajac(s, x, y, z, w, d, h, mat, sin=""): return s.caja(x - w / 2, y - d / 2, z, x + w / 2, y + d / 2, z + h, mat, sin)
    def viga(s, a, b, w, h, mat, arriba=(0, 0, 1)):
        a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = Vector(arriba)
        if abs(d.dot(u)) > 0.98: u = Vector((0, 1, 0))
        l = d.cross(u).normalized(); u = l.cross(d); q = []
        for c in (a, b):
            for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1)): q.append(tuple(c + l * i * w / 2 + u * j * h / 2))
        return s.malla(q, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], mat)
    def perfil_i(s, a, b, alto, ancho, mat, t=0.03, arriba=(0, 0, 1)):
        """Viga I (dos patines y un alma)"""
        a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = Vector(arriba)
        if abs(d.dot(u)) > 0.98: u = Vector((0, 1, 0))
        l = d.cross(u).normalized(); u = l.cross(d); o = u * (alto / 2 - t / 2)
        s.viga(a + o, b + o, ancho, t, mat, u); s.viga(a - o, b - o, ancho, t, mat, u); s.viga(a, b, t * 0.8, alto - 2 * t, mat, u); return s
    def cil(s, a, b, r, mat, n=12, r2=None, tapas=True, suave=True):
        a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0)); l = d.cross(u).normalized(); u = l.cross(d); r2 = r if r2 is None else r2; q = []
        for c, rr in ((a, r), (b, r2)):
            for i in range(n): g = 2 * PI * i / n; q.append(tuple(c + (l * math.cos(g) + u * math.sin(g)) * rr))
        s.malla(q, [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)], mat, suave)
        if tapas: s.malla(q[:n], [tuple(range(n))], mat); s.malla(q[n:], [tuple(range(n - 1, -1, -1))], mat)
        return s
    def esfera(s, c, r, mat, n=12, m=8, sz=1.0):
        q = []; f = []
        for j in range(m + 1):
            t = PI * j / m
            for i in range(n): g = 2 * PI * i / n; q.append((c[0] + r * math.sin(t) * math.cos(g), c[1] + r * math.sin(t) * math.sin(g), c[2] + r * math.cos(t) * sz))
        for j in range(m):
            for i in range(n): f.append((j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n))
        return s.malla(q, f, mat, True)
    def prisma(s, pts, eje, e0, e1, mat, tapas=True):
        """Perfil cerrado (lista de pares, sentido contrario al reloj) extruido en x, y o z"""
        n = len(pts)
        def P(p, e): return (e, p[0], p[1]) if eje == "x" else (p[0], e, p[1]) if eje == "y" else (p[0], p[1], e)
        q = [P(p, e0) for p in pts] + [P(p, e1) for p in pts]; f = [(i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)]
        if eje == "y": f = [c[::-1] for c in f]
        s.malla(q, f, mat)
        if tapas: a = tuple(range(n)); b = tuple(range(n, 2 * n)); s.malla(q, [a[::-1], b] if eje != "y" else [a, b[::-1]], mat)
        return s
    def loft(s, secs, mat, cerrado=True, suave=True, tapas=True):
        """Une secciones con el mismo número de puntos"""
        n = len(secs[0]); q = [p for sc in secs for p in sc]; f = []
        for j in range(len(secs) - 1):
            for i in range(n if cerrado else n - 1): f.append((j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i))
        s.malla(q, f, mat, suave)
        if tapas and cerrado: s.malla(secs[0], [tuple(range(n - 1, -1, -1))], mat); s.malla(secs[-1], [tuple(range(n))], mat)
        return s
    def datos(s, nombre):
        me = bpy.data.meshes.new(nombre); me.from_pydata(s.v, [], s.f); me.polygons.foreach_set("material_index", s.m); me.polygons.foreach_set("use_smooth", s.sm)
        for n in s.mats: me.materials.append(MAT[n])
        if s.uv:
            u = me.uv_layers.new(name="UV")
            for k, uv in s.uv.items():
                for j, li in enumerate(me.polygons[k].loop_indices): u.data[li].uv = uv[j]
        if any(s.pt): me.attributes.new("parte", "INT", "POINT").data.foreach_set("value", s.pt)          # partes que se mueven (piernas, brazos, horquillas)
        me.update(); return me

def pon(malla, nombre, c, m=None, **props):
    """Pone en la escena una malla (Malla o dato ya creado). props: datos de la pieza para exportar"""
    d = malla.datos(nombre) if isinstance(malla, Malla) else malla
    o = bpy.data.objects.new(nombre, d); capa(c).objects.link(o)
    if m is not None: o.matrix_world = m
    for k, v in props.items(): o[k] = v
    return o
