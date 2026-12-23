# El parque industrial completo de la portada en partículas: vía pública, acceso con caseta, avenida, naves con andenes de rampa, obra, tanque y jardines.
# Reusa la nave de escena.py y las piezas de piezas.py. Medidas en metros; x = a la derecha, y = al fondo, z = altura. La nave principal está en el origen.
import math, random
from mathutils import Matrix, Vector
from base import *
import base, piezas as pz, escena as e

HILOS = []                                       # líneas finas que se dibujan con partículas chicas y seguidas: (a, b, clase, capa)
_capa = ["base"]
def hilo(a, b, k="linea", M=None):
    a, b = Vector(a), Vector(b)
    if M is not None: a, b = M @ a, M @ b
    HILOS.append((tuple(a), tuple(b), k, _capa[0]))
def cadena(p, k="linea", M=None, cerrada=False):
    p = list(p) + ([p[0]] if cerrada else [])
    for a, b in zip(p, p[1:]): hilo(a, b, k, M)
# vigas, tubos y perfiles guardan su eje: la estructura de acero se traza con líneas de partículas, no con superficies
EJES = {}; _quieto = [0]
def _anota(fn):
    def g(s, a, b, *k, **q):
        if not _quieto[0]: s.__dict__.setdefault("ejes", []).append((s.t @ Vector(a), s.t @ Vector(b)))
        _quieto[0] += 1
        try: return fn(s, a, b, *k, **q)
        finally: _quieto[0] -= 1
    return g
for _n in ("viga", "cil", "perfil_i"): setattr(Malla, _n, _anota(getattr(Malla, _n)))
_datos = Malla.datos
def _guarda(s, nombre): d = _datos(s, nombre); EJES[d.name] = s.__dict__.get("ejes", []); return d
Malla.datos = _guarda
FINO = {"columna", "armadura", "trabe", "larguero", "tirante"}
def marco(x0, z0, x1, z1, y, k="linea", M=None): cadena([(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], k, M, True)

# ------------------------------------------------------------------ la nave ya modelada, sin acanalado (el trazo de la lámina lo dan las partículas)
def _lamina(m, x0, x1, za, zb0, zb1, mat="lamina"): m.cara([(x0, 0, za), (x1, 0, za), (x1, 0, zb1), (x0, 0, zb0)], mat); m.cara([(x1, .08, za), (x0, .08, za), (x0, .08, zb0), (x1, .08, zb1)], "muro_int")
def _hoja(tipo):
    m = Malla(); a, l = e.AN / 2, e.LK / 2
    if tipo == "lam": m.caja(-l - .06, -a, 0, l, a, .05, "techo")
    else: m.caja(-l + .3, -a, 0, l - .3, a, .16, "fascia"); m.caja(-l + .45, -a, .15, l - .45, a, .19, "tragaluz")
    return m.datos("hoja_" + tipo)
e.lamina_v = _lamina; e.hoja_techo = _hoja
_pon = base.pon
def pon(malla, nombre, c, m=None, **k):
    o = _pon(malla, nombre, c, m, **k)
    if k.get("tipo") in FINO:
        antes = _capa[0]; _capa[0] = c
        for a, b in EJES.get(o.data.name, []):
            if (b - a).length > .5: hilo(a, b, "columna" if k["tipo"] == "columna" else "acero" if (b - a).length > 4.5 else "alma", o.matrix_world if m is None else m)
        _capa[0] = antes
    return o
def copia(fn, M=None, pre="", si=None):
    """Llama una función de escena.py en otro lugar (M), en capas con prefijo, y solo con las piezas que pasen el filtro"""
    M = M or Matrix.Identity(4)
    def otra(malla, nombre, c, m=None, **k):
        m = m if m is not None else Matrix.Identity(4)
        if si and not si(nombre, c, m, k): return None
        return pon(malla, nombre, pre + c, M @ m, **k)
    e.pon = otra
    try: fn()
    finally: e.pon = _pon
def zona(nombre):
    """Las líneas que se tracen de aquí en adelante son de esta zona"""
    _capa[0] = nombre

# ------------------------------------------------------------------ suelo: calles, manzanas con guarnición y banqueta
def redondo(x0, y0, x1, y1, r, n=8):
    r = r if isinstance(r, (tuple, list)) else (r,) * 4; p = []                  # esquinas: sur-oeste, sur-este, norte-este, norte-oeste
    for (cx, cy, g), q in zip(((x0, y0, PI), (x1, y0, 1.5 * PI), (x1, y1, 0), (x0, y1, .5 * PI)), r):
        q = max(q, .02); ox = cx + (q if cx == x0 else -q); oy = cy + (q if cy == y0 else -q)
        for i in range(n + 1): a = g + .5 * PI * i / n; p.append((ox + q * math.cos(a), oy + q * math.sin(a)))
    return p
def manzana(x0, y0, x1, y1, r=8, banq=2.6, dentro="pasto", z=.15, lados="sone"):
    """Manzana con guarnición y banqueta. dentro=None: solo el aro"""
    r = r if isinstance(r, (tuple, list)) else (r,) * 4; m = Malla(); q = .24; f = lambda d: redondo(x0 + d, y0 + d, x1 - d, y1 - d, [max(.1, k - d) for k in r]); a, b, c = f(0), f(q), f(q + banq); n = len(a)
    for i in range(n):
        j = (i + 1) % n; m.cara([(*a[i], -.12), (*a[j], -.12), (*a[j], z), (*a[i], z)], "guarnicion"); m.cara([(*a[i], z), (*a[j], z), (*b[j], z), (*b[i], z)], "guarnicion"); m.cara([(*b[i], z), (*b[j], z), (*c[j], z), (*c[i], z)], "banqueta")
        hilo((*a[i], z), (*a[j], z), "orilla"); hilo((*b[i], z), (*b[j], z), "fina")
    if dentro: m.cara([(*p, z) for p in c], dentro)
    pon(m, "manzana", "suelo", tipo="suelo")
def rect(m, x0, y0, x1, y1, z, mat): m.cara([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)], mat)
def raya(m, x0, y0, x1, y1, z=-.112, mat="raya_bla"): rect(m, x0, y0, x1, y1, z, mat)
def letras(txt, x, y, z, alto, M=None, mat="raya_bla", capa_="suelo", estira=1.0, tipo="pintura"):
    c = bpy.data.curves.new("txt", "FONT"); c.body = txt; c.size = alto; c.align_x = "CENTER"; c.align_y = "CENTER"; o = bpy.data.objects.new("txt", c); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); d = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); d.materials.clear(); d.materials.append(MAT[mat]); return _pon(d, "letras", capa_, (M or Matrix.Identity(4)) @ T(x, y, z, s=(1, estira, 1)), tipo=tipo)
def flecha(m, x, y, g, z=-.112, gira=0):
    m.dentro(T(x, y, z, g)); m.cara([(-2.2, -.12, 0), (.4, -.12, 0), (.4, .12, 0), (-2.2, .12, 0)], "raya_bla"); m.cara([(.4, -.42, 0), (1.9, 0, 0), (.4, .42, 0)], "raya_bla"); m.fuera()
XC, XM = -104.0, -84.0                            # vía pública: de XC a XM
YS, YN = -60.5, -39.5; MED = (-52.4, -47.6)       # avenida: orilla sur y norte, camellón central
CAS = (-60.0, -50.0)                              # centro de la caseta
LIM = 330.0
def suelo():
    m = Malla(); rect(m, -900, -900, 900, 900, -1.75, "estudio"); pon(m, "mesa", "mesa", tipo="mesa"); m = Malla()
    # calles: solo donde hay calle, para que las rampas de los andenes queden libres
    for q in ((XC, -230, XM, 320), (XM, YS, LIM, YN), (-47, YN, -36, 77), (86, YN, 98, 320), (-47, 66, LIM, 77), (33, 77, 44, 320), (33, 154, LIM, 164)): rect(m, *q, -.12, "asfalto")
    for x, y, a, b in ((XM, YN, 1, 1), (XM, YS, 1, -1), (-47, YN, -1, 1), (-36, YN, 1, 1), (86, YN, -1, 1), (98, YN, 1, 1), (-36, 66, 1, -1), (86, 66, -1, -1), (98, 66, 1, -1), (33, 77, -1, 1), (44, 77, 1, 1), (86, 77, -1, 1), (98, 77, 1, 1), (44, 154, 1, -1), (86, 154, -1, -1), (98, 154, 1, -1), (44, 164, 1, 1), (86, 164, -1, 1), (98, 164, 1, 1), (-47, 66, -1, -1)):
        r = 15 if x == XM else 9.5; rect(m, min(x, x + a * r), min(y, y + b * r), max(x, x + a * r), max(y, y + b * r), -.1202, "asfalto")
    pon(m, "calles", "suelo", tipo="calle")
    # manzanas: franja verde de la entrada, lote principal, lote derecho, obra y nave del fondo, y lotes por desarrollar
    manzana(XM, YN, -47, 77.2, (14, 9, 9, .3), 2.4); manzana(-36, YN, 86, 66, 9, 2.6, None); manzana(98, YN, 236, 66, 9, 2.6, None); manzana(-84, 77, 33, 330, (3, 9, 3, 3), 2.4, "estudio"); manzana(44, 77, 86, 154, 9, 2.4, "patio") if 0 else manzana(44, 77, 236, 154, 9, 2.4, "patio"); manzana(44, 164, 236, 250, 9, 2.4, "patio")
    manzana(XM, -400, LIM, YS, (3, 3, 3, 14), 2.4, "estudio"); g = Malla(); rect(g, XM + 9, YS - 12.5, LIM, YS - 2.7, .155, "pasto"); g.cara([(XM + 9 + 6 * math.cos(1.5 * PI - .5 * PI * i / 8) - 0, YS - 6.7 + 5.8 * math.sin(1.5 * PI - .5 * PI * i / 8), .154) for i in range(9)] + [(XM + 9, YS - 2.7, .154), (XM + 9.5, YS - 12.5, .154)], "pasto") if 0 else None; pon(g, "jardin_sur", "suelo", tipo="suelo")
    # camellones con cabeza redonda
    for a, b in ((-79, -49.5), (-33, 83), (101, LIM)):
        m = Malla(); p = redondo(a, MED[0], b, MED[1], 2.3, 8); q = redondo(a + .25, MED[0] + .25, b - .25, MED[1] - .25, 2.05, 8); m.prisma(p, "z", -.12, .13, "guarnicion"); m.cara([(*k, .14) for k in q], "concreto" if a == -79 else "pasto"); pon(m, "camellon", "suelo", tipo="suelo"); cadena([(*k, .14) for k in p], "orilla", None, True)
    m = Malla(); p = redondo(XC + 9.2, -230, XM - 9.2, 320, .8, 5); m.prisma(p, "z", -.12, .13, "guarnicion"); pon(m, "camellon", "suelo", tipo="suelo"); hilo((XC + 9.2, -230, .13), (XC + 9.2, 320, .13), "orilla"); hilo((XM - 9.2, -230, .13), (XM - 9.2, 320, .13), "orilla"); hilo((XC, -230, -.11), (XC, 320, -.11), "orilla")
    # pintura: rayas de carril, orillas, cruces peatonales, altos y flechas
    m = Malla()
    for y in ((YS + MED[0]) / 2, (YN + MED[1]) / 2):
        for k in range(60):
            x = -30 + 6 * k
            if x < 84 or 100 < x: raya(m, x, y - .09, x + 3, y + .09)
    for x in (XC + 4.6, XM - 4.6): [raya(m, x - .08, -228 + 6 * k, x + .08, -225 + 6 * k) for k in range(90)]
    for x in (XC + .4, XM - .4): raya(m, x - .07, -230, x + .07, YS - 14 if x > -90 else 320); raya(m, x - .07, YN + 14, x + .07, 320) if x > -90 else None
    for y in (YS + .35, YN - .35): raya(m, -68, y - .07, LIM, y + .07)
    for x in (-41.5, 92): [raya(m, x - .08, -36 + 6 * k, x + .08, -33 + 6 * k) for k in range(17 if x < 0 else 40)]
    [raya(m, -44 + 6 * k, 71.4, -41 + 6 * k, 71.6) for k in range(60)]
    def cebra(x, y0, y1): [raya(m, x - 1.5, y0 + .5 + 1.0 * k, x + 1.5, y0 + 1.0 + 1.0 * k) for k in range(int((y1 - y0 - .3)))]
    def cebra_y(y, x0, x1): [raya(m, x0 + .5 + 1.0 * k, y - 1.5, x0 + 1.0 + 1.0 * k, y + 1.5) for k in range(int((x1 - x0 - .3)))]
    cebra(-31.5, YS, MED[0]); cebra(-31.5, MED[1], YN); cebra_y(-37.6 + 1.6, -47, -36); cebra_y(-36, 86, 98); cebra(-77.5, YS, MED[0]); cebra(-77.5, MED[1], YN); cebra(83.2, YS, MED[0]); cebra(83.2, MED[1], YN)
    raya(m, -29.4, MED[1] + .2, -29.0, YN - .4); raya(m, -74.8, MED[1] + .2, -74.4, YN - .4); raya(m, -46.8, -33.6, -41.8, -33.2)
    for x, y, g in ((-72, YS + 2.0, 0), (-72, YS + 6.0, 0), (-22, YS + 2.0, 0), (-22, YS + 6.0, 0), (-18, YN - 2.0, PI), (-18, YN - 6.0, PI), (-52, YN - 2.0, PI), (-52, YN - 6.0, PI), (60, YS + 2, 0), (60, YS + 6, 0), (56, YN - 2, PI), (56, YN - 6, PI)): flecha(m, x, y, g)
    pon(m, "pintura", "suelo", tipo="pintura")
    for x, y, g in ((-67.6, YS + 2.0, -PI / 2), (-67.6, YS + 6.0, -PI / 2)): letras("ALTO", 0, 0, 0, 2.3, T(x, y, -.111, g), estira=1.5)

# ------------------------------------------------------------------ acceso: caseta con cubierta, plumas, isletas, torniquetes, muro con el logo y astas
PLUMAS = []                                       # (x, y, giro, largo): las mueve la página
def caseta():
    C = lambda m, n, M=None, **k: pon(m, n, "caseta", M, **k); cx, cy = CAS; a = Malla()
    # torre de vigilancia: planta baja con ventanillas, cuarto de monitoreo de vidrio y remate azul con el logo
    x0, x1, y0, y1 = cx - 4.2, cx + 4.2, cy - 1.95, cy + 1.95; z = .13
    a.caja(x0 - .6, y0 - .4, z, x1 + .6, y1 + .4, z + .15, "concreto"); z += .15; a.caja(x0, y0, z, x1, y1, z + 1.0, "ladrillo"); a.caja(x0 + .05, y0 + .05, z + 1.0, x1 - .05, y1 - .05, z + 2.4, "vidrio"); a.caja(x0, y0, z + 2.4, x1, y1, z + 3.0, "fascia"); a.caja(x0 - .5, y0 - .5, z + 3.0, x1 + .5, y1 + .5, z + 3.25, "fascia")
    a.caja(x0 + .3, y0 + .25, z + 3.25, x1 - .3, y1 - .25, z + 5.9, "vidrio"); a.caja(x0 - .7, y0 - .75, z + 5.9, x1 + .7, y1 + .75, z + 7.5, "azul_i"); a.caja(x0 - .5, y0 - .55, z + 7.5, x1 + .5, y1 + .55, z + 7.52, "techo"); w = 3.5; h = w * 132 / 372; q = z + 6.7 - h / 2; X, Y = x0 - .715, y0 - .765
    a.cara([(X, cy + w / 2, q), (X, cy - w / 2, q), (X, cy - w / 2, q + h), (X, cy + w / 2, q + h)], "logo_b", uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); a.cara([(cx - w / 2, Y, q), (cx + w / 2, Y, q), (cx + w / 2, Y, q + h), (cx - w / 2, Y, q + h)], "logo_b", uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
    for s in (-1, 1): a.caja(cx + 1.2, cy + s * 1.98 - .04, z + .02, cx + 2.2, cy + s * 1.98 + .04, z + 2.2, "grafito"); a.caja(cx - 3.4, cy + s * 2.1 - .16, z + .96, cx + .4, cy + s * 2.1 + .16, z + 1.04, "fascia")
    a.caja(cx + 1.0, cy - .6, z + 7.5, cx + 2.4, cy + .6, z + 8.3, "galva"); C(a, "caseta", tipo="caseta"); hilo((cx - 2.6, cy, z + 7.5), (cx - 2.6, cy, z + 11.5), "poste"); [hilo((cx - 2.6 - q, cy, z + p), (cx - 2.6 + q, cy, z + p), "reja") for p, q in ((10.4, .5), (11.0, .35))]
    for i in range(7):
        x = x0 + 8.4 * i / 6
        for y in (y0, y1): hilo((x, y, z + 1.0), (x, y, z + 2.4), "clara"); hilo((x * .93 + cx * .07, y0 + .23 if y == y0 else y1 - .23, z + 3.25), (x * .93 + cx * .07, y0 + .23 if y == y0 else y1 - .23, z + 5.9), "clara")
    for i in range(4):
        y = y0 + 3.9 * i / 3
        for x in (x0, x1): hilo((x, y, z + 1.0), (x, y, z + 2.4), "clara"); hilo((x0 + .28 if x == x0 else x1 - .28, y * .88 + cy * .12, z + 3.25), (x0 + .28 if x == x0 else x1 - .28, y * .88 + cy * .12, z + 5.9), "clara")
    # una cubierta esbelta por sentido, con lucernario y dos columnas
    d = Malla(); H = 4.75
    for s in (-1, 1):
        ya, yb = cy + s * 2.7, cy + s * 13.4; c = Malla(); c.caja(cx - 4.4, ya, H, cx + 4.4, yb, H + .6, "fascia"); c.caja(cx - 4.1, ya, H + .6, cx + 4.1, yb - s * .3, H + .62, "techo"); c.caja(cx - 1.1, ya + s * 1.6, H + .62, cx + 1.1, yb - s * 1.6, H + .74, "tragaluz"); C(c, "cubierta", tipo="cubierta")
        for i in range(1, 6): y = ya + s * (1.6 + 7.5 * i / 6); hilo((cx - 1.1, y, H + .75), (cx + 1.1, y, H + .75), "clara")
        for x in (cx - 2.9, cx + 2.9): d.caja(x - .5, yb - s * 1.35 - .5, -.1, x + .5, yb - s * 1.35 + .5, .5, "concreto"); d.cil((x, yb - s * 1.35, .5), (x, yb - s * 1.35, H), .20, "acero", 14)
    # isletas entre carriles, con pedestal del lector, semáforo, cámara y bolardos
    for y, s in ((YS + 4.05, 1), (YN - 4.05, -1)):
        p = redondo(cx - 9.5, y - .55, cx + 7.5, y + .55, .54, 6); d.prisma(p, "z", -.12, .13, "guarnicion"); cadena([(*k, .13) for k in p], "orilla", None, True); u = cx - 5.6 * s; d.caja(u - .16, y - .16, .13, u + .16, y + .16, 1.35, "grafito"); d.caja(u - .30, y - .22, 1.35, u + .30, y + .22, 1.75, "negro"); [d.cil((cx + k * 8.0, y, .13), (cx + k * 8.0, y, 1.15), .11, "acero_ama", 12) for k in (-1, 1)]
    for y in (YS + .2, YN - .2, MED[0] + .5, MED[1] - .5): [d.cil((cx + k, y, .0), (cx + k, y, 1.05), .10, "acero_ama", 12) for k in (-8.6, -6.9, 6.9, 8.6)]
    for x, yc, s in ((cx - 2.0, (YS + MED[0]) / 2, 1), (cx + 1.0, (YN + MED[1]) / 2, -1)):                   # plumas: dos por sentido, bisagra en la isleta
        for lado in (-1, 1): y = yc + lado * .15; d.caja(x - .24, yc - .22, .13, x + .24, yc + .22, 1.15, "grafito"); PLUMAS.append((x, yc + lado * .30, lado * PI / 2, 3.35))
    [d.caja(cx + s * 11 - .3, y0_, -.12, cx + s * 11 + .3, y1_, -.05, "raya_ama") for s in (-1, 1) for y0_, y1_ in ((YS + .5, MED[0] - .1), (MED[1] + .1, YN - .5))]
    C(d, "equipo_acceso", tipo="mob")
    # acceso peatonal: torniquetes con techo ligero junto a la banqueta norte
    f = Malla(); xx, yy = cx - 1.0, YN + 4.4; f.caja(xx - 4.0, yy - 1.8, 2.75, xx + 4.0, yy + 1.8, 2.95, "fascia"); [f.caja(xx + p - .07, yy + q - .07, .15, xx + p + .07, yy + q + .07, 2.75, "grafito") for p in (-3.6, 3.6) for q in (-1.5, 1.5)]; [f.caja(xx - .55, yy - 1.35 + .9 * k, .15, xx + .55, yy - 1.15 + .9 * k, 1.15, "aluminio") for k in range(4)]; f.caja(xx + 4.6, yy - 2.0, .15, xx + 9.0, yy + 1.8, 3.0, "ladrillo"); f.caja(xx + 4.3, yy - 2.3, 3.0, xx + 9.3, yy + 2.1, 3.22, "fascia"); f.caja(xx + 5.2, yy - 2.03, 1.2, xx + 7.0, yy - 1.99, 2.4, "vidrio"); f.caja(xx + 7.5, yy - 2.03, .15, xx + 8.5, yy - 1.99, 2.4, "grafito"); C(f, "peatones", tipo="mob")
def muro_logo():
    """Muro de bienvenida con el logo, en el jardín del primer lote, volteado hacia quien acaba de pasar la caseta"""
    M = T(-22.5, -28.2, .06, -.50); m = Malla(); m.caja(-8.6, -1.6, 0, 8.6, 1.4, .35, "concreto"); m.caja(-7.6, -.35, .35, 5.4, .35, 3.3, "piedra"); m.caja(5.6, -.55, .35, 7.4, .55, 5.4, "fascia"); m.caja(-7.6, -.42, 3.3, 5.4, .42, 3.45, "fascia"); w = 7.4; h = w * 132 / 372; lg = Malla(); lg.cara([(-5.0, -.37, .52), (-5.0 + w, -.37, .52), (-5.0 + w, -.37, .52 + h), (-5.0, -.37, .52 + h)], "logo_b", uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); pon(lg, "logo_m", "acceso", M, tipo="logo"); pon(m, "muro_logo", "acceso", M, tipo="muro_logo")
    r = random.Random(3)
    for i in range(15): x = -8.0 + 1.05 * i; pon(pz.mata(("agave", "zacate", "agave", "mata")[i % 4], i % 3), "planta", "acceso", M @ T(x, -1.05 - r.uniform(0, .8), .30, r.uniform(0, 6), s=r.uniform(1.0, 1.5)), tipo="planta")
    for i in range(3): x = 4.3 + 2.9 * i; hilo((x, 3.0, .1), (x, 3.0, 10.6), "poste", M); ASTAS.append((tuple(M @ Vector((x, 3.0, 10.4))), 3.0, 1.75))
ASTAS = []

# ------------------------------------------------------------------ árboles, palmas, alumbrado, bardas
def palma(sem=0, alto=8.0):
    def hace():
        r = random.Random(sem); m = Malla(); p = Vector((0, 0, 0)); d = Vector((r.uniform(-.05, .05), r.uniform(-.05, .05), 1)).normalized()
        for i in range(8): q = p + d * alto / 8; m.cil(p, q, .23 - .011 * i, "corteza", 10, r2=.23 - .011 * (i + 1), tapas=False); p = q; d = (d + Vector((r.uniform(-.02, .02), r.uniform(-.02, .02), 0))).normalized()
        m.esfera(p, .30, "corteza", 10, 6)
        for i in range(38):
            g = i * 2.399 + r.uniform(-.15, .15); el = 1.32 - 1.75 * (i / 38) ** .85; L = r.uniform(2.5, 3.1); c = p + Vector((0, 0, .15)); n = 13; s = Vector((-math.sin(g), math.cos(g), 0))
            for k in range(n):
                u = Vector((math.cos(g) * math.cos(el), math.sin(g) * math.cos(el), math.sin(el))); q = c + u * L / n; m.viga(c, q, .045, .03, "hoja_palma")
                if k > 1:
                    l = .72 * math.sin(PI * min(1, (k + 1.5) / (n + 1.5))) + .16
                    for t in (0, .5):
                        o = c + (q - c) * t
                        for lado in (-1, 1): v = (s * lado * .80 + u * .55 + Vector((0, 0, -.28))).normalized() * l; w = u * .045; m.malla([o - w, o + w, o + v], [(0, 1, 2)], "hoja_palma")
                c = q; el -= .085 + .02 * k / n
        return m.datos("palma")
    return pz.una(("palma", sem, alto), hace)
def farol(x, y, g=0, doble=True, h=9.0, z=.14):
    m = Malla(); m.caja(-.28, -.28, 0, .28, .28, .55, "concreto"); m.cil((0, 0, .55), (0, 0, h), .10, "grafito", 8, r2=.07); M = T(x, y, z, g); hilo((0, 0, .5), (0, 0, h), "poste", M)
    for s in ((-1, 1) if doble else (1,)): m.viga((0, 0, h - .1), (s * 2.0, 0, h + .25), .09, .09, "grafito"); m.caja(s * 1.7, -.2, h + .18, s * 2.9, .2, h + .32, "grafito"); hilo((0, 0, h - .1), (s * 2.0, 0, h + .25), "poste", M); hilo((s * 1.8, 0, h + .27), (s * 2.9, 0, h + .27), "gruesa", M)
    pon(m, "farol", "alumbrado", M, tipo="poste")
def barda(p, alto=2.5, zoclo=.55, paso=3.0, z=.15, capa_="barda"):
    """Barda del parque: zócalo, postes y reja de barras finas"""
    m = Malla()
    for a, b in zip(p, p[1:]):
        a, b = Vector((*a, z)), Vector((*b, z)); d = (b - a); L = d.length; u = d / L; n = max(1, round(L / paso)); m.viga(a + Vector((0, 0, zoclo / 2)), b + Vector((0, 0, zoclo / 2)), .22, zoclo, "ladrillo2")
        for i in range(n + 1):
            q = a + d * i / n; grande = i % 4 == 0; w = .22 if grande else .05; m.caja(q.x - w, q.y - w, z, q.x + w, q.y + w, z + (alto + .25 if grande else alto), "fascia" if grande else "grafito")
            if not grande: hilo(q + Vector((0, 0, zoclo)), q + Vector((0, 0, alto)), "reja")
        for h in (zoclo + .06, alto - .1): hilo(a + Vector((0, 0, h)), b + Vector((0, 0, h)), "reja")
        for i in range(int(L / .5)): q = a + u * .5 * i; hilo(q + Vector((0, 0, zoclo)), q + Vector((0, 0, alto - .1)), "barra")
    pon(m, "barda", capa_, tipo="barda")
HOJA = ("hoja1", "hoja2", "jacaranda")
def arbol(x, y, k, h=None, z=.12, s=1.0):
    r = random.Random(k * 7 + 1); q = (k * 5) % 9; h = h or (6.4, 7.0, 7.6)[q % 3]; pon(pz.arbol(q + 1, h, HOJA[(k * 3 + q) % 3], n=9000, tam=.20), "arbol", "arboles", T(x, y, z, r.uniform(0, 6), s=s * r.uniform(.92, 1.1)), tipo="arbol")
def verde():
    r = random.Random(5); k = 0
    for i, x in enumerate(range(-29, 83, 9)): pon(palma(i % 4, (7.6, 8.4, 8.0, 8.8)[i % 4]), "palma", "arboles", T(x, -50, .12, r.uniform(0, 6)), tipo="palma")
    for i, x in enumerate(range(106, 250, 9)): pon(palma(i % 4, 8.2), "palma", "arboles", T(x, -50, .12, r.uniform(0, 6)), tipo="palma")
    for x in (-24.5, 2.5, 29.5, 56.5, 78, 110, 137, 164): farol(x, -50, PI / 2)
    for x in range(-28, 84, 9):                                              # banqueta norte de la avenida (deja libre la entrada del patio)
        if not 8 < x < 32: k += 1; arbol(x, -38.0, k, 5.6)
    for x in range(-66, 200, 11): k += 1; arbol(x + r.uniform(-1, 1), -67.6 + r.uniform(-.6, .6), k, 7.0)
    for y in range(-30, 60, 10): k += 1; arbol(-50.2, y, k, 6.6); k += 1; arbol(-61 + r.uniform(-1.5, 1.5), y + 5, k, 7.4)
    for y in range(-24, 62, 11): farol(-48.6, y, 0, False)
    for i in range(70): pon(pz.mata("seto", i % 3), "seto", "arboles", T(-28 + 1.55 * i, -51.6, .13, 0, s=1.25), tipo="planta") if not (8 < i % 24 < 10) else None
    for i in range(70): pon(pz.mata("seto", i % 3), "seto", "arboles", T(-28 + 1.55 * i, -48.4, .13, 0, s=1.25), tipo="planta") if not (8 < i % 24 < 10) else None
    barda([(-55.0, 62), (-55.0, -33.5)]); barda([(-52, -64.6), (0, -64.6), (60, -64.6), (120, -64.6), (240, -64.6)])

# ------------------------------------------------------------------ nave principal con su lote
def lote1():
    e.PATIO = (-9.5, -36.0, 84.0, 0.0); fuera = {"calle", "barda", "totem", "poste"}
    copia(e.suelo, None, "", lambda n, c, m, k: n not in fuera); copia(e.sitio, None, "", lambda n, c, m, k: n not in fuera and k.get("tipo") != "gente" and not (n == "arbol" and m.translation.y < -20 and m.translation.x < -10))
    barda([(-33, -36.0), (12.5, -36.0)], 2.3); barda([(29, -36.0), (84, -36.0)], 2.3); barda([(84, -36), (84, 62)], 2.3)
    for x, y, g in ((-9.0, -12.0, -PI / 2), (36, -34.4, PI / 2), (62, -34.4, PI / 2)): farol(x, y, g, False, 8.5, .02)
    for y in (0, 18, 36): farol(-20.7, y, 0, True, 7.5, .0)
def nave1(): copia(e.techo, None, "n1_"); copia(e.estructura, None, "n1_"); copia(e.muros, None, "n1_"); copia(e.vestibulo, None, "n1_"); copia(e.frente_interior, None, "n1_"); almacen()
def almacen():
    """Adentro de la nave: racks de cuatro niveles con pasillos anchos y mercancía por salir, en bloques limpios que se leen desde arriba"""
    r = random.Random(11); m = Malla(); y0, n, b, a = 18.6, 7, 3.05, 1.12
    for x in (8.5, 17.5, 26.5, 35.5, 44.5):
        for k in range(n + 1):
            y = y0 + b * k
            for q in (-a, a): hilo((x + q, y, 0), (x + q, y, 6.9), "linea")
            hilo((x - a, y, 6.9), (x + a, y, 6.9), "fina")
        for z in (1.62, 3.32, 5.02):
            for q in (-a, a): hilo((x + q, y0, z), (x + q, y0 + b * n, z), "linea")
        for k in range(n):
            for z in (.12, 1.74, 3.44, 5.14):
                if r.random() > .13: m.caja(x - a + .12, y0 + b * k + .22, z, x + a - .12, y0 + b * (k + 1) - .22, z + r.choice((1.22, 1.22, .95)), "bulto_azul" if r.random() < .22 else "bulto_bla")
    for i, x in enumerate((53.0, 57.2, 61.4, 65.6, 69.2)):
        for k in range(8):
            if r.random() < .16: continue
            y = 18.8 + 2.7 * k; m.caja(x - .95, y, .12, x + .95, y + 1.9, .12 + r.choice((1.3, 1.3, 2.5)), "bulto_azul" if (i + k) % 5 == 0 else "bulto_bla")
        for q in (-1.5, 1.5): hilo((x + q, 18.0, .03), (x + q, 40.6, .03), "fina")
    pon(m, "mercancia", "n1_interior", tipo="tarima")

# ------------------------------------------------------------------ nave moderna: techo plano con pretil, oficinas de vidrio en la esquina y patio hundido con andenes
def nave_b(M, w=100.0, d=56.0, h=11.0, pre="n2_", ofi=26.0, paso=4.6, patio=34.0, izq=12.0, der=14.0, camiones=True, sem=1):
    P = lambda m, n, c="muros", **k: pon(m, n, pre + c, M, **k); r = random.Random(sem); m = Malla(); H = -1.2; n = int((w - ofi - 8) / paso); xa = ofi + 5.0; xb = xa + n * paso
    # suelo: patio plano, rampa pareja hacia los andenes y piso
    s = Malla(); y0 = -patio; yr = -17.0; s.caja(-izq, y0, -.35, xa - 1, 0, 0, "patio", "b"); s.caja(xb + 1, y0, -.35, w + der, 0, 0, "patio", "b"); s.caja(xa - 1, y0, -.35, xb + 1, yr, 0, "patio", "b"); s.cara([(xa - 1, yr, 0), (xb + 1, yr, 0), (xb + 1, -1.5, H), (xa - 1, -1.5, H)], "patio"); s.cara([(xa - 1, -1.5, H), (xb + 1, -1.5, H), (xb + 1, 0, H), (xa - 1, 0, H)], "patio")
    for x, q in ((xa - 1, 1), (xb + 1, -1)): s.caja(x - .15, yr, H, x + .15, 0, .45, "concreto"); hilo((x, yr, .45), (x, 0, .45), "orilla", M)
    s.caja(-izq, 0, -.35, 0, d + 8, .05, "pasto", "b"); s.caja(w, 0, -.35, w + der, d + 8, .0, "patio", "b"); s.caja(0, d, -.35, w, d + 8, .05, "pasto", "b"); P(s, "piso_b", "suelo", tipo="suelo")
    # muros
    m.caja(0, 0, H, w, d, h - .02, "lamina", "t"); m.caja(-.04, -.04, H, w + .04, d + .04, 1.1, "concreto_osc", "tb"); m.caja(-.05, -.05, h - 1.5, w + .05, d + .05, h - .35, "azul_i", "tb"); m.caja(-.10, -.10, h - .35, w + .10, d + .10, h + .55, "fascia", "tb"); m.caja(.35, .35, h - .4, w - .35, d - .35, h + .55, "fascia", "tb")
    for a, b, c_, f_ in ((-.1, -.1, w + .1, .35), (-.1, d - .35, w + .1, d + .1), (-.1, -.1, .35, d + .1), (w - .35, -.1, w + .1, d + .1)): rect(m, a, b, c_, f_, h + .55, "fascia")
    for i in range(n):                                                        # andenes: sello, cortina, topes, número y luz
        x = xa + paso * (i + .5); m.caja(x - 1.75, -.45, -.25, x + 1.75, 0, 3.55, "hule"); m.caja(x - 1.3, -.47, -.02, x + 1.3, -.44, 3.05, "cortina"); m.caja(x - 1.75, -.40, H, x - 1.35, -.02, -.3, "hule"); m.caja(x + 1.35, -.40, H, x + 1.75, -.02, -.3, "hule"); m.caja(x - .35, -.06, 3.85, x + .35, -.02, 4.35, "azul_i")
        [hilo((x - 1.3, -.48, .35 + .5 * q), (x + 1.3, -.48, .35 + .5 * q), "fina", M) for q in range(5)]
    m.caja(xa - .6, -2.5, 4.75, xb + .6, 0, 4.95, "fascia"); m.caja(ofi + .8, -.05, 0, ofi + 3.6, .0, 3.4, "cortina"); m.caja(xb + 1.6, -.05, 0, xb + 2.8, 0, 2.3, "grafito")
    for i in range(int((w - ofi) / 9)): x = ofi + 4.5 + 9 * i; m.caja(x - 2.6, -.06, 6.3, x + 2.6, .02, 7.5, "vidrio"); [hilo((x - 2.6 + 1.3 * q, -.07, 6.3), (x - 2.6 + 1.3 * q, -.07, 7.5), "clara", M) for q in (1, 2, 3)]
    for i in range(int((d - 14) / 8)): y = 18 + 8 * i; m.caja(-.06, y - 1.9, 6.3, .02, y + 1.9, 7.5, "vidrio"); [hilo((-.07, y - 1.9 + .95 * q, 6.3), (-.07, y - 1.9 + .95 * q, 7.5), "clara", M) for q in (1, 2, 3)]
    for i in range(1, int(w / 4.5)): x = 4.5 * i; hilo((x, -.05, 1.1), (x, -.05, h - 1.5), "junta", M) if x > ofi else None
    for i in range(1, int(d / 4.5)): y = 4.5 * i; hilo((-.05, y, 1.1), (-.05, y, h - 1.5), "junta", M) if y > 13 else None
    for y in (20, 42): m.caja(-.08, y - .55, 0, 0, y + .55, 2.2, "grafito"); m.caja(-1.1, y - .9, 2.5, 0, y + .9, 2.6, "fascia")
    lw = 10.5; lh = lw * 132 / 372; ly = 33.5; m.cara([(-.07, ly, 2.1), (-.07, ly - lw, 2.1), (-.07, ly - lw, 2.1 + lh), (-.07, ly, 2.1 + lh)], "logo", uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); P(m, "muros_b", tipo="muro")
    # oficinas de vidrio de dos niveles en la esquina
    o = Malla(); ox0, oy0, ox1, oy1, zz = -1.6, -4.0, ofi, 13.0, 8.6; o.caja(ox0, oy0, 0, ox1, oy1, zz, "vidrio", "b"); o.caja(ox0 - .08, oy0 - .08, 3.9, ox1, oy1, 4.35, "fascia"); o.caja(ox0 - .9, oy0 - .9, zz, ox1 + .3, oy1 + .4, zz + .75, "fascia"); o.caja(ox0 - .06, oy0 - .06, 0, ox1, oy1, .3, "grafito"); o.caja(ox0 - .5, oy0 - .5, zz + .75, ox1, oy1, zz + .78, "techo"); nx, ny = 18, 11
    for i in range(nx + 1): x = ox0 + (ox1 - ox0) * i / nx; hilo((x, oy0 - .02, .3), (x, oy0 - .02, 3.9), "clara", M); hilo((x, oy0 - .02, 4.35), (x, oy0 - .02, zz), "clara", M)
    for i in range(ny + 1): y = oy0 + (oy1 - oy0) * i / ny; hilo((ox0 - .02, y, .3), (ox0 - .02, y, 3.9), "clara", M); hilo((ox0 - .02, y, 4.35), (ox0 - .02, y, zz), "clara", M)
    for q in (2.7, 7.2): hilo((ox0, oy0 - .02, q), (ox1, oy0 - .02, q), "clara", M); hilo((ox0 - .02, oy0, q), (ox0 - .02, oy1, q), "clara", M)
    o.caja(9.0, oy0 - 3.4, 3.0, 16.0, oy0, 3.25, "fascia"); [o.cil((x, oy0 - 3.0, 0), (x, oy0 - 3.0, 3.0), .12, "acero", 10) for x in (9.5, 15.5)]; o.caja(ofi + .1, -.12, h - 1.35, ofi + .2, -.1, h - 1.2, "azul_i"); P(o, "oficinas_b", tipo="muro")
    # techo: membrana clara, lucernarios, equipos, celdas solares
    t = Malla(); rect(t, .35, .35, w - .35, d - .35, h - .3, "techo"); t.caja(ofi, .3, h - .3, ofi + .1, .4, h - .28, "techo")
    for i in range(int(w / 8.2)):
        for j in range(int(d / 9)):
            x, y = 5 + 8.2 * i, 6 + 9 * j; t.caja(x - .7, y - 1.4, h - .3, x + .7, y + 1.4, h - .02, "fascia"); t.caja(x - .58, y - 1.28, h - .02, x + .58, y + 1.28, h + .05, "tragaluz")
    for i in range(1, int(d / 9)): hilo((.4, 9 * i + 1.5, h - .29), (w - .4, 9 * i + 1.5, h - .29), "junta", M)
    for i in range(6): x, y = 12 + (w - 24) * i / 5, 10.5 + 9 * (i % 3) * 1.0; t.caja(x - 1.5, y - 1.0, h - .3, x + 1.5, y + 1.0, h + 1.35, "lamina"); t.caja(x - 1.55, y - 1.05, h - .3, x + 1.55, y + 1.05, h + .05, "gris_m"); [t.cil((x + q, y, h + 1.35), (x + q, y, h + 1.42), .5, "grafito", 16) for q in (-.7, .7)]
    P(t, "techo_b", "techo", tipo="techo")
    if camiones:
        marcas = [("logo", "cab_azul"), (None, "cab_tinta"), ("logo", "cab_azul"), (None, "cab_bla")]
        for i in range(n):
            if r.random() < .38: continue
            x = xa + paso * (i + .5); g = math.atan2(1.2, 15.5); B = M @ T(x, -.5, H, PI) @ Matrix.Rotation(math.atan(1.2 / 15.5), 4, "X"); mk, fr = r.choice(marcas); pon(pz.caja_seca(mk, fr), "caja", pre + "camiones", B, tipo="camion")
            if r.random() < .6: pon(pz.tractor(r.choice(("cab_bla", "cab_azul", "cab_tinta", "cab_bla"))), "tractor", pre + "camiones", B @ T(0, pz.PERNO, 0, 0, -.07), tipo="camion")
def lote2():
    M = T(112, 0, 0); nave_b(M); barda([(101, -36), (128, -36)], 2.3); barda([(146, -36), (232, -36)], 2.3); barda([(101, -36), (101, 62)], 2.3); r = random.Random(9)
    for i in range(7): arbol(105.5, 4 + 8.2 * i, 60 + i, 6.8, .05)
    m = Malla(); m.caja(98.5, -36, -.35, 100, 64, .1, "pasto", "b"); pon(m, "franja", "suelo", tipo="suelo")

# ------------------------------------------------------------------ obra: la siguiente nave, con la estructura arriba y el techo a medias
OBRA = T(56.0, 106.0, 0)
def hecha(n, c, m, k):
    """Lo que ya está puesto en la obra: medio techo (de la mitad derecha hacia el fondo)"""
    if n == "hoja": return k["s"] > 3 or (k["s"] == 3 and k["j"] > 16)
    return n in ("caballete", "canalon") and m.translation.x > 50
def obra(terminada=False):
    r = random.Random(12)
    if terminada: copia(e.techo, OBRA, "ot_"); copia(e.muros, OBRA, "ot_"); copia(e.vestibulo, OBRA, "ot_"); return
    copia(e.estructura, OBRA, "ob_"); copia(e.techo, OBRA, "ob_", hecha); m = Malla(); m.caja(-.3, -.3, -.35, e.W + .3, e.D + .3, .0, "concreto", "b"); m.caja(-9, -28, -.35, 88, -.3, -.06, "tierra", "b"); m.caja(-9, -.3, -.35, -.3, 47, -.06, "tierra", "b"); m.caja(72.3, -.3, -.35, 88, 47, -.06, "tierra", "b"); m.caja(-9, 42.3, -.35, 88, 47, -.07, "tierra", "b"); pon(m, "firme", "ob_suelo", OBRA, tipo="suelo"); m = Malla()
    for i in range(12): m.caja(34 + (i % 6) * .02, -18 + .02 * i, .05 * i, 46, -15.5, .05 * i + .045, "lamina")          # pila de lámina
    for i in range(9): m.perfil_i((50, -19 + .45 * (i % 5), .25 + .5 * (i // 5)), (62, -19 + .45 * (i % 5), .25 + .5 * (i // 5)), .42, .2, "acero")
    for i in range(7): m.caja(14 + 1.4 * i, -11, 0, 15.2 + 1.4 * i, -9.8, 1.1, "ladrillo2" if i % 2 else "ladrillo")
    m.caja(-6, -26, 0, 6.2, -23.5, 2.6, "fascia"); m.caja(-5, -26.05, .9, -2.5, -26, 1.9, "vidrio"); m.caja(1, -26.05, 0, 2, -26, 2.1, "grafito"); m.caja(8, -26, 0, 14.1, -23.5, 2.6, "azul_i"); pon(m, "materiales", "ob_sitio", OBRA, tipo="mob"); P = lambda d, x, y, g, z=-.05: pon(d, "maquinaria", "ob_sitio", OBRA @ T(x, y, z, g), tipo="maquina")
    P(pz.excavadora(), 6.5, -14, 2.4); P(pz.volteo("cab_bla"), 24, -20, 1.4); P(pz.auto("pickup", "auto_bla"), 18, -25, 1.6); P(pz.montacargas(), 42, -10, .6)
    for x, y, g, k in ((10, -9, 0, 0), (28, -8, 1, 1), (47, -13, 2, 2), (55, -14, 3, 0), (20, -13, 4, 1), (62, -7, 5, 2)): pon(pz.persona(ropa="chaleco" if k else "chaleco2", cabeza="casco" if k else "casco_a", pose=k), "persona", "ob_sitio", OBRA @ T(x, y, 0, g), tipo="gente")
    for x in (0.0, 24.0):                                                     # andamio en la fachada
        for i in range(5):
            for y in (-1.6, -.4): hilo((x + 2.4 * i, y, 0), (x + 2.4 * i, y, 8.2), "reja", OBRA)
        for z in (2, 4, 6, 8): [hilo((x, y, z), (x + 9.6, y, z), "reja", OBRA) for y in (-1.6, -.4)]
        for i in range(4): hilo((x + 2.4 * i, -1.6, 2 * i), (x + 2.4 * i + 2.4, -1.6, 2 * i + 2), "reja", OBRA)
    # grúa telescópica con una armadura colgada
    m = Malla(); B = OBRA @ T(12, -19, 0, .5); m.caja(-6.2, -1.3, .9, 6.2, 1.3, 1.7, "acero_ama"); [m.cil((x, s * 1.35, .55), (x, s * .85, .55), .55, "hule", 16) for x in (-5, -3.4, -1.8, 2.2, 3.8, 5.2) for s in (-1, 1)]; m.caja(4.4, -1.25, 1.7, 6.3, 0, 2.9, "vidrio"); m.caja(-3.4, -1.2, 1.7, .8, 1.2, 3.1, "acero_ama"); [m.caja(x - .12, s * 1.2, 1.0, x + .12, s * 3.0, 1.3, "acero_ama") for x in (-5.8, 5.8) for s in (-1, 1)]; pon(m, "grua", "ob_sitio", B, tipo="maquina")
    a, p = Vector((8.5, -18.0, 2.8)), Vector((15.6, 6.4, 30.5)); m = Malla(); d = p - a; [m.viga(a + d * t0, a + d * t1, w, w * 1.15, "acero_ama") for t0, t1, w in ((0, .45, .85), (.40, .74, .66), (.70, 1.0, .5))]; pon(m, "pluma_grua", "ob_sitio", OBRA, tipo="maquina"); GRUA.append((tuple(OBRA @ p), tuple(OBRA @ Vector((p.x, p.y, 17.2)))))
GRUA = []

# ------------------------------------------------------------------ servicios: tanque elevado, y naves del fondo
def tanque(x, y):
    M = T(x, y, 0); m = Malla(); m.cil((0, 0, 0), (0, 0, .5), 4.4, "concreto", 40); m.cil((0, 0, .5), (0, 0, 19), 1.75, "lamina", 32); m.cil((0, 0, 19), (0, 0, 22.5), 1.75, "lamina", 48, r2=6.2, tapas=False); m.cil((0, 0, 22.5), (0, 0, 28), 6.2, "lamina", 64, tapas=False); m.cil((0, 0, 28), (0, 0, 29.4), 6.2, "lamina", 64, r2=.9); m.cil((0, 0, 29.4), (0, 0, 30.2), .45, "galva", 16); w = 7.8; h = w * 132 / 372; n = 14; R = 6.24; g0 = -PI / 2 - .62
    for i in range(n): a, b = g0 + (i / n - .5) * w / R, g0 + ((i + 1) / n - .5) * w / R; z = 23.9; m.cara([(R * math.cos(a), R * math.sin(a), z), (R * math.cos(b), R * math.sin(b), z), (R * math.cos(b), R * math.sin(b), z + h), (R * math.cos(a), R * math.sin(a), z + h)], "logo", uv=[(i / n, 0), ((i + 1) / n, 0), ((i + 1) / n, 1), (i / n, 1)])
    pon(m, "tanque", "servicios", M, tipo="tanque")
    for z, r in ((22.6, 6.6), (28.0, 6.4)):
        q = [(r * math.cos(2 * PI * i / 40), r * math.sin(2 * PI * i / 40)) for i in range(40)]; cadena([(*k, z) for k in q], "linea", M, True); cadena([(*k, z + 1.0) for k in q], "reja", M, True)
def fondo():
    L = T(112, 106, 0); simple = lambda n, c, m, k: c in ("techo", "muros", "turbinas") and k.get("tipo") not in ("mueble",)
    copia(e.techo, L, "n4_"); copia(e.muros, L, "n4_"); copia(e.vestibulo, L, "n4_", lambda n, c, m, k: c == "muros")
    nave_b(T(60, 190, 0), 96, 50, 11, "n5_", camiones=True, sem=4); nave_b(T(176, 190, 0), 96, 50, 11, "n6_", camiones=False, sem=5)
def coches():
    """Vehículos quietos: tráileres en andenes y en el patio"""
    e.pon = _pon; e.camion_en(1, 0, "cab_bla", "logo", "cab_azul"); e.camion_en(3, 0, "cab_tinta", None, "cab_tinta"); e.camion_en(4, 0, "cab_azul", "logo", "cab_azul")
    for i, (mk, fr) in enumerate((("logo", "cab_azul"), (None, "cab_bla"), ("logo", "cab_azul"))): pon(pz.caja_seca(mk, fr), "caja", "camiones", T(75.6 + 3.4 * i, 14, 0, 0), tipo="camion")
    for i, (mk, fr) in enumerate(((None, "cab_bla"), ("logo", "cab_azul"), ("logo", "cab_azul"), (None, "cab_tinta"))): pon(pz.caja_seca(mk, fr), "caja", "camiones", T(66.0 + 3.7 * i, -34.0, 0, 0), tipo="camion")
def todo(con=()):
    for z, f in (("entorno", suelo), ("caseta", caseta), ("caseta", muro_logo), ("lote1", lote1), ("lote1", nave1), ("lote2", lote2), ("obra", obra), ("fondo", fondo), ("tanque", lambda: tanque(144, 86)), ("entorno", verde), ("lote1", coches)): zona(z); f()
    if "terminada" in con: zona("terminada"); obra(True)
