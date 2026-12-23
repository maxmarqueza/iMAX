# Portada con colores reales: la nave a detalle, su sede, el jardín con lomas y el campo. Mismas medidas y maniobras que insti.py (x = largo, y = fondo, z = altura, en metros)
# El terreno (terreno_malla) es la misma malla que dibuja la página: aquí solo da la luz y las sombras; el color, las líneas de grabado y las orillas los pone historia/src/natural/glsl.js con plano()
import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy, numpy as np
from mathutils import Vector, Matrix
REAL = None          # natural_real.py se conecta aquí
from base import *; import tintas, piezas as pz, insti as I
YD, HN, X1, Y1 = I.YD, I.HN, 96, 62
# dos opciones en el mismo terreno: a, la nave en esquina detrás de una loma · b, la nave completa de frente. Sin avenida a la vista: los tráileres entran y salen por atrás de la nave
OP = "a"; TOMA = "a-ancha"
# cámaras: (lugar, rumbo, lente, alto/ancho, descentrar x, descentrar y)
CAM = {"a-ancha": ((-70, -95, 16.5), 40.5, 33, .42, .02, -.095), "a-alta": ((-54, -68, 27), 38, 33, 1.2, .02, -.43), "b-ancha": ((100, -146, 16), -15.5, 29.5, .42, .0, -.095), "b-alta": ((134, -86, 22), -32, 34, 1.2, .0, -.43),
       # la misma esquina, más cerca: c, a la altura de siempre · d, a ras del pasto · e, desde lo alto, con el campo completo
       "c-ancha": ((-59, -82, 14.2), 39.5, 37.5, .42, .0, -.095), "d-ancha": ((-52, -72, 9.4), 38.8, 37.5, .42, .0, -.10), "e-ancha": ((-84, -116, 21), 41, 48, .42, .0, -.095),
       "c-alta": ((-56, -60, 23), 42, 43.5, 1.2, .0, -.43), "d-alta": ((-52, -72, 12), 34.9, 45.5, 1.2, .0, -.43), "e-alta": ((-64, -76, 32), 41.2, 46, 1.2, .0, -.43)}
# lomas del jardín, medidas desde la cámara de cada toma: (a la derecha, al fondo, medio ancho, medio fondo, giro, alto). Todas quedan por debajo de la vista al patio
LOMAS = {"a-ancha": ((-24, 36, 34, 11, -.36, 8.2), (22, 21, 30, 9, -.36, 6.0), (-36, 73, 27, 13, -.12, 3.2), (10, 62, 24, 10, -.22, 2.6), (46, 74, 30, 13, -.12, 4.2)),
         "b-ancha": ((26, 37, 36, 11, .34, 8.0), (-22, 22, 30, 9, .34, 5.6), (-30, 82, 34, 15, .10, 4.6), (34, 72, 28, 12, .16, 3.2), (-4, 108, 40, 10, .1, 1.5)),
         "a-alta": ((-11, 27, 24, 8, -.42, 9.0), (17, 41, 24, 8, -.36, 6.4), (-26, 58, 16, 9, -.2, 3.6), (34, 70, 20, 10, -.2, 3.0)),
         "b-alta": ((-11, 26, 24, 8, -.42, 7.6), (17, 38, 24, 8, -.36, 6.2), (-26, 58, 24, 10, -.26, 3.6), (30, 60, 24, 10, -.2, 1.6)),
         "c-ancha": ((-20, 30, 30, 9, -.34, 6.6), (20, 18, 27, 8, -.34, 5.2), (-52, 60, 15, 12, -.1, 3.6), (4, 52, 17, 8, -.2, 2.6), (44, 62, 24, 11, -.12, 3.4)),
         "d-ancha": ((-16, 25, 25, 8, -.34, 4.1), (-25, 15, 10, 5, -.35, 2.4), (18, 14, 20, 6, -.34, 3.8), (-44, 50, 14, 10, -.1, 2.2), (8, 45, 16, 7, -.2, 1.5), (42, 54, 22, 10, -.12, 2.4)),
         "e-ancha": ((-27, 56, 24, 9, -.30, 8.0), (21, 47, 22, 8, -.32, 7.4), (-42, 92, 13, 12, -.1, 3.0), (4, 88, 16, 9, -.2, 2.6), (42, 96, 24, 12, -.12, 4.2)),
         "c-alta": ((-10, 25, 20, 7, -.42, 7.4), (15, 37, 18, 7, -.36, 5.4), (-25, 50, 11, 8, -.2, 2.6), (30, 62, 15, 9, -.2, 2.4)),
         "d-alta": ((-8, 20, 17, 5.5, -.40, 3.7), (12, 32, 16, 6, -.35, 3.5), (-3, 9.5, 9, 3, -.42, 1.9), (-20, 47, 10, 7, -.2, 1.7), (25, 58, 14, 9, -.2, 1.8)),
         "e-alta": ((-13, 36, 24, 9, -.42, 9.2), (20, 52, 22, 9, -.36, 6.6), (-30, 70, 13, 9, -.2, 3.2), (37, 84, 18, 11, -.2, 3.2))}
def desde(x, y):
    """a la derecha y al fondo, vistos desde la cámara"""
    p, h = CAM[TOMA][0], math.radians(CAM[TOMA][1]); X, Y = x - p[0], y - p[1]; return X * math.cos(h) - Y * math.sin(h), X * math.sin(h) + Y * math.cos(h)
D0 = 70.0
def abanico(x, y):
    """el terreno medido como se ve en la imagen: de D0 en adelante todo crece con la distancia, para que el campo de atrás tenga el mismo dibujo y el mismo grano que el de enfrente. Regresa lugar (a, b) y cuánto creció"""
    l, f = desde(x, y); m = np.maximum(f, D0); return l * D0 / m, np.minimum(f, D0) + D0 - D0 * D0 / m, m / D0
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
# ---------------- plano del terreno: distancia con signo (positivo adentro)
def rc(x, y, x0, y0, x1, y1, r=0):
    dx = np.abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r; dy = np.abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r; return -(np.hypot(np.maximum(dx, 0), np.maximum(dy, 0)) + np.minimum(np.maximum(dx, dy), 0) - r)
def duro(x, y):
    """concreto: patio de maniobras, acceso que rodea la torre y se pierde atrás de la nave, y estacionamiento"""
    M = np.maximum; d = rc(x, y, 12.6, -29.5, 136.5, 13.6, 6); d = M(d, rc(x, y, 123.5, -20, 136.5, 84, 5)); d = M(d, rc(x, y, 121.8, 46, 136.5, 84, 5)); d = M(d, rc(x, y, 96, 63, 136.5, 84, 3)); d = M(d, rc(x, y, -52, 71, 136.5, 84, 5)); d = M(d, rc(x, y, -52, 23, -22.6, 80, 3)); d = M(d, rc(x, y, -2, 12, 98, 74, 1)); return d
def plaza(x, y): return np.maximum(rc(x, y, -25, -22, 9.4, 21, 2.5), rc(x, y, 8, -9.2, 14, -6.6))
def verde(x, y): return -np.maximum(duro(x, y), plaza(x, y))
def _r(i, j): v = np.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - np.floor(v)
def ruido(x, y):
    i, j = np.floor(x), np.floor(y); f, g = x - i, y - j; f = f * f * f * (f * (f * 6 - 15) + 10); g = g * g * g * (g * (g * 6 - 15) + 10); return (_r(i, j) * (1 - f) + _r(i + 1, j) * f) * (1 - g) + (_r(i, j + 1) * (1 - f) + _r(i + 1, j + 1) * f) * g
bulto = lambda x, y, a, b, rx, ry, g=0: (lambda u, v: np.exp(-(u / rx) ** 2 - (v / ry) ** 2))((x - a) * math.cos(g) + (y - b) * math.sin(g), -(x - a) * math.sin(g) + (y - b) * math.cos(g))
def altura(x, y):
    v = verde(x, y); d = np.hypot(np.maximum(np.maximum(-60 - x, x - 142), 0), np.maximum(np.maximum(-60 - y, y - 88), 0)); l, f = desde(x, y)
    # jardín: lomas largas que nacen en la orilla del patio y de la plaza
    j = (.2 + 1.1 * ruido(x / 21 + 3.1, y / 17 + 7.7)) * np.exp(-d / 80) + sum(h * bulto(l, f, a, b, rx, ry, g) for a, b, rx, ry, g, h in LOMAS.get(TOMA, ())); z = sm(.15, 12, v) * j
    # campo de atrás: lomas largas y bajas, peinadas igual que las de enfrente; siempre por debajo del horizonte, para que arriba solo haya cielo (Max: «demasiado relieve de terreno alzado detrás»)
    a, b, m = abanico(x, y); r = ruido(a / 17 + 6.3, b / 7.5 + 2.2) * .62 + ruido(a / 7.5 + 1.7, b / 4.2 + 8.4) * .26; return z + sm(3, 75, d) * np.minimum(2.5 * m, .60 * CAM[TOMA][0][2]) * r
LUZ_LOMA = {"b-ancha": (.34, .62, .66)}; UMBRAL = {"b-ancha": (.43, .90), "b-alta": (.42, .88), "d-alta": (.37, .84)}
AM = 62.0
def campo():
    """altura y tono de todo el terreno en una sola imagen en abanico (lugar a y b de abanico()): mismo detalle cerca y lejos. Se calcula una vez por toma"""
    if getattr(campo, "de", None) != TOMA:
        w, h = 1800, 1400; a, b = (np.arange(w) + .5) / w * 2 * AM - AM, (np.arange(h) + .5) / h * 2 * D0; A, B = np.meshgrid(a, b); f = np.where(B < D0, B, D0 ** 2 / np.maximum(2 * D0 - B, .8)); m = np.maximum(f, D0) / D0; p, g = CAM[TOMA][0], math.radians(CAM[TOMA][1]); l = A * m; z = altura(p[0] + f * math.sin(g) + l * math.cos(g), p[1] + f * math.cos(g) - l * math.sin(g))
        # tono: 0, hondonada en verde oscuro · 1, loma dorada. Como si un sol bajo entrara por la derecha y un poco de atrás; a lo lejos exagera el relieve, que ahí es muy bajo
        za, zb = np.gradient(z, a, axis=1), np.gradient(z, b, axis=0); e = 2.4 * m ** .9; dl, df = za / m * e, np.where(f < D0, zb, zb / m ** 2 - za * A / f) * e; L = np.array(LUZ_LOMA.get(TOMA, (.80, .16, .58))); L = L / np.linalg.norm(L); n = (L[2] - dl * L[0] - df * L[1]) / np.sqrt(1 + dl * dl + df * df)
        i, j = round(4 / (b[1] - b[0])), round(4 / (a[1] - a[0])); q = np.pad(z / m, ((i, i), (j, j)), "edge"); cv = np.clip((4 * q[i:-i, j:-j] - q[2 * i:, j:-j] - q[:-2 * i, j:-j] - q[i:-i, 2 * j:] - q[i:-i, :-2 * j]) / 16, -.12, .16)          # la cresta de la loma agarra más sol
        campo.z, campo.t, campo.de = z, np.clip(sm(*UMBRAL.get(TOMA, (.40, .86)), n + 1.1 * cv + .34 * (ruido(A / 26 + 11.3, B / 26 + 4.1) - .5) + .12 * (ruido(A / 7 + 1.3, B / 7 + 8.1) - .5)), 0, 1), TOMA
    return campo
def _lee(M, x, y):
    a, b, _ = abanico(x, y); h, w = M.shape; i, j = np.clip(b / (2 * D0) * h - .5, 0, h - 1.001), np.clip((a / (2 * AM) + .5) * w - .5, 0, w - 1.001); i0, j0 = i.astype(int), j.astype(int); u, v = i - i0, j - j0; return (M[i0, j0] * (1 - v) + M[i0, j0 + 1] * v) * (1 - u) + (M[i0 + 1, j0] * (1 - v) + M[i0 + 1, j0 + 1] * v) * u
tono = lambda x, y: _lee(campo().t, x, y)
suelo_z = lambda x, y: _lee(campo().z, x, y)          # la altura, leída de la imagen: para sembrar cientos de miles de matas
def rejilla(cual, na=300, nd=420, r0=8, r1=1715, g=35):
    """malla del terreno en abanico desde la cámara: renglones más juntos cerca. Termina donde terminan las matas (1700 m), para que el horizonte sea de pasto y no quede una raya clara. Regresa x, y, z"""
    p, h = CAM[cual][0], math.radians(CAM[cual][1]); a = h + np.radians(np.linspace(-g, g, na)); r = r0 * (r1 / r0) ** np.linspace(0, 1, nd); A, R = np.meshgrid(a, r); x, y = p[0] + np.sin(A) * R, p[1] + np.cos(A) * R; z = altura(x, y); return x, y, z
HUECO = (9.5, -5.6, 101, 13.6)          # aquí el terreno baja y va el piso exacto, con los huecos de las rampas
def cordones():
    """bordillo de concreto en la orilla del patio y del acceso"""
    m = Malla(); r = 6.0; P = [(12.6, -9.4), (12.6, -29.5 + r)] + [(12.6 + r - r * math.cos(t * PI / 16), -29.5 + r - r * math.sin(t * PI / 16)) for t in range(1, 8)] + [(12.6 + r, -29.5), (136.5 - r, -29.5)] + [(136.5 - r + r * math.sin(t * PI / 16), -29.5 + r - r * math.cos(t * PI / 16)) for t in range(1, 8)] + [(136.5, -29.5 + r), (136.5, 78)]
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        L = math.hypot(x1 - x0, y1 - y0); n = max(1, round(L / 3)); q = .006 if n > 1 else 0
        for i in range(n): a, b = i / n + q / 3, (i + 1) / n - q / 3; m.viga((x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, .05), (x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, .05), .20, .24, "losa")
    pon(m, "cordon", "jardin")
def terreno_malla(cual, sl):
    x, y, z = rejilla(cual); nd, na = x.shape; q = (x > HUECO[0] + 3) & (x < np.where(y < HUECO[3] - 2.1, HUECO[2] - 3, 94)) & (y > HUECO[1] + 2.2) & (y < Y1 - 1); zz = np.where(q, -4, z); V = np.stack([x, y, zz], -1).reshape(-1, 3); i = np.arange(nd * na).reshape(nd, na); F = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)[:, ::-1]
    me = bpy.data.meshes.new("terreno"); me.from_pydata(V.tolist(), [], F.tolist()); me.polygons.foreach_set("use_smooth", np.ones(len(F), bool)); me.materials.append(MAT["suelo"]); c = np.ones((len(V), 4), np.float32); vx, vy = x.ravel(), y.ravel(); g = verde(vx, vy) > 0; lin = lambda s: [((int(s[k:k + 2], 16) / 255) + .055) ** 2.4 / 1.055 ** 2.4 for k in (1, 3, 5)]
    for m, col in ((g, "#7f9a4e"), (~g, "#c9c4ba"), (plaza(vx, vy) > 0, "#d8d0c2")): c[m, :3] = lin(col)
    me.color_attributes.new("col", "FLOAT_COLOR", "POINT").data.foreach_set("color", c.ravel()); me.update(); o = bpy.data.objects.new("terreno", me); capa("suelo").objects.link(o); m = Malla(); xs = [HUECO[0]] + [v for s in sl for v in s] + [HUECO[2]]; a0, b0 = HUECO[1], HUECO[3]
    k = .012; m.cara([(HUECO[0], a0, k), (HUECO[2], a0, k), (HUECO[2], -3.2, k), (HUECO[0], -3.2, k)], "suelo")          # apenas arriba del terreno, para que no se crucen
    for a, b in zip(xs[::2], xs[1::2]): m.cara([(a, -3.2, k), (b, -3.2, k), (b, b0, k), (a, b0, k)], "suelo")
    o = pon(m, "piso_llano", "suelo"); o.data.color_attributes.new("col", "FLOAT_COLOR", "POINT").data.foreach_set("color", np.tile(np.array([*lin("#c9c4ba"), 1], np.float32), len(o.data.vertices)))
    return x, y, z
zt = lambda x, y: float(altura(np.array([float(x)]), np.array([float(y)]))[0])

# ---------------- la nave
def muro_x(m, x0, x1, y, z0, z1, mt, paso=.5, h=.05):
    """lámina con nervaduras, mirando hacia -y"""
    m.caja(x0, y - .10, z0, x1, y, z1, mt); n = max(1, round((x1 - x0) / paso)); q = (x1 - x0) / n
    for i in range(n): a = x0 + i * q; m.caja(a + q * .36, y - .10 - h, z0 + .02, a + q * .64, y - .10, z1 - .02, mt, "a")
def muro_y(m, y0, y1, x, z0, z1, mt, paso=.5, h=.05, s=-1):
    m.caja(x, y0, z0, x + .10 * s, y1, z1, mt); n = max(1, round((y1 - y0) / paso)); q = (y1 - y0) / n
    for i in range(n): a = y0 + i * q; m.caja(x + .10 * s, a + q * .36, z0 + .02, x + (.10 + h) * s, a + q * .64, z1 - .02, mt)
def ventana_x(m, g, x0, x1, y, z0, z1, n, mc="marco"):
    g.cara([(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], "cristal_n")
    for i in range(n + 1): a = x0 + (x1 - x0) * i / n; m.caja(a - .035, y - .10, z0, a + .035, y + .04, z1, mc)
    for z in (z0, z1): m.caja(x0, y - .12, z - .05, x1, y + .04, z + .05, mc)
def ventana_y(m, g, y0, y1, x, z0, z1, n, mc="marco"):
    g.cara([(x, y1, z0), (x, y0, z0), (x, y0, z1), (x, y1, z1)], "cristal_n")
    for i in range(n + 1): a = y0 + (y1 - y0) * i / n; m.caja(x - .10, a - .035, z0, x + .04, a + .035, z1, mc)
    for z in (z0, z1): m.caja(x - .12, y0, z - .05, x + .04, y1, z + .05, mc)
PUERTAS = [15.14 + 12 * i for i in range(7)]
def nave():
    # muros de lámina con nervadura, ventanal corrido y pilastras a cada eje
    m = Malla(); mc = Malla(); g = Malla(); zv0, zv1 = 10.05, 11.65
    for a, b, v in ((0, 20.6, 1), (20.6, 33.4, 0), (33.4, 96, 1)):
        if v: muro_x(m, a, b, YD, 5.75, zv0, "panel"); muro_x(m, a, b, YD, zv1, HN, "panel"); m.caja(a, YD - .02, zv0, b, YD + .05, zv1, "gris"); [ventana_x(mc, g, u + .3, u + 11.7 if u + 12 <= b + .1 else b - .25, YD - .06, zv0, zv1, 8 if u + 12 <= b + .1 else 5) for u in ([.0, 12] if a == 0 else [33.6 + .4 + 12 * k for k in range(5)])]
        else: m.caja(a, YD - .16, 5.75, b, YD, HN, "blanco"); [m.caja(a + 3.2 * k - .012, YD - .165, 5.75, a + 3.2 * k + .012, YD - .15, HN, "junta") for k in range(1, 4)]
    for x in [0.2] + [12.4 * 0 + 12 * k for k in range(1, 8)] + [95.8]:
        if 21 < x < 33: continue
        m.caja(x - .2, YD - .42, 5.75, x + .2, YD - .1, HN + .35, "blanco")
    for x in (20.6, 33.4): m.caja(x - .16, YD - .42, 5.75, x + .16, YD - .1, HN + .35, "blanco")
    # costado izquierdo: lámina, ventanal, portones de servicio y escalera de emergencia
    muro_y(m, YD, Y1, 0, .35, 9.4, "panel"); muro_y(m, YD, Y1, 0, 11.4, HN, "panel"); m.caja(0, YD, 9.4, .05, Y1, 11.4, "gris")
    for k in range(4): a = YD + .5 + 12.1 * k; ventana_y(mc, g, a, a + 11.4, -.06, 9.5, 11.3, 8); m.caja(-.42, a - .45, .35, -.1, a - .05, HN + .35, "blanco")
    for y in (27, 33, 52): m.caja(-.16, y, .02, -.08, y + 4.2, 4.6, "marco"); [m.caja(-.22, y + .12, .06 + .5 * j, -.12, y + 4.08, .53 + .5 * j, "puerta") for j in range(9)]
    m.caja(X1, YD, .35, X1 + .12, Y1, HN, "panel"); m.caja(0, Y1, 0, X1, Y1 + .12, HN, "panel"); m.caja(.2, YD + .05, 5.75, X1, YD + .2, HN, "gris"); m.caja(0, Y1 - .2, 0, X1, Y1, HN, "interior")
    pon(m, "muros", "muros"); pon(mc, "canceles", "vidrio"); pon(g, "cristales", "vidrio")
    m = Malla(); m.caja(-.05, YD - .05, -.02, X1 + .05, Y1 + .05, .35, "marino2"); pon(m, "zocalo", "estructura")
    m = Malla()
    for a in ((-.25, YD - .30, X1 + .25, YD + .30), (-.25, Y1 - .30, X1 + .25, Y1 + .25), (-.25, YD + .3, .3, Y1 - .3), (X1 - .3, YD + .3, X1 + .25, Y1 - .3)): m.caja(a[0], a[1], HN, a[2], a[3], HN + .22, "blanco"); 
    m.caja(-.27, YD - .32, HN - .35, X1 + .27, YD - .12, HN - .18, "marino"); m.caja(-.27, YD - .32, HN - .35, -.12, Y1 + .27, HN - .18, "marino"); pon(m, "remate", "techo")
    # andenes: cortina con mirilla, sello, topes, luces, guías y número
    m = Malla(); xs = PUERTAS; lados = [0] + [v for x in xs for v in (x - 1.85, x + 1.85)] + [X1]
    for a, b in zip(lados[::2], lados[1::2]): m.caja(a, YD, -1.2, b, YD + .2, 5.4, "marino"); n = round((b - a) / 1.2); [m.caja(a + (b - a) * i / n - .015, YD - .03, .35, a + (b - a) * i / n + .015, YD, 5.4, "marino2") for i in range(1, n)]
    for x in xs:
        m.caja(x - 1.85, YD, 3.05, x + 1.85, YD + .2, 5.4, "marino")
        for j in range(6): m.caja(x - 1.75, YD + .06, j * .5, x + 1.75, YD + .12, .485 + j * .5, "puerta")
        for u in (-.8, .25): m.caja(x + u, YD + .04, 1.62, x + u + .55, YD + .07, 1.92, "cristal_n")
        for s in (-1, 1): m.caja(x + s * 1.62 - .22, YD - .34, -.05, x + s * 1.62 + .22, YD, 3.1, "marco"); m.caja(x + s * .85 - .15, YD - .30, -.62, x + s * .85 + .15, YD, -.12, "marco"); m.caja(x + s * 2.3 - .07, YD - .5, 2.75, x + s * 2.3 + .07, YD, 2.9, "marco_b"); m.esfera((x + s * 2.3, YD - .55, 2.8), .13, "luz_b", 10, 8)
        m.caja(x - 1.84, YD - .34, 2.7, x + 1.84, YD, 3.25, "marco"); m.caja(x - 1.2, YD - .18, -1.15, x + 1.2, YD, -.1, "marco"); m.caja(x - .42, YD - .05, 3.55, x + .42, YD, 4.35, "blanco")
        m.caja(x + 4.5, YD - .05, .02, x + 5.5, YD, 2.3, "puerta"); m.caja(x + 4.45, YD - .08, 2.3, x + 5.55, YD, 2.4, "blanco"); m.caja(x + 3.6, YD - .12, 1.2, x + 4.1, YD, 1.9, "gris")
    pon(m, "banda", "muros")
    # marquesina en voladizo con ménsulas y tirantes
    m = Malla(); m.caja(8, YD - 3.9, 5.50, X1 + .6, YD, 5.66, "blanco"); m.caja(8, YD - 3.95, 5.36, X1 + .6, YD - 3.75, 5.80, "blanco"); m.caja(8, YD - 3.97, 5.52, X1 + .6, YD - 3.94, 5.64, "marino")
    for k in range(int((X1 - 8) / 1.5)): m.caja(8 + 1.5 * k, YD - 3.75, 5.40, 8.1 + 1.5 * k, YD, 5.50, "gris2")
    pon(m, "marquesina", "techo2"); m = Malla()
    for k in range(15):
        x = 9 + 6.2 * k; m.prisma([(YD - 3.7, 5.42), (YD, 5.42), (YD, 5.02), (YD - .4, 5.06)][::-1], "x", x - .06, x + .06, "blanco")
        if abs(x - 27) < 3: continue          # delante del símbolo del muro no va tirante
        m.cil((x, YD - 3.4, 5.7), (x, YD - .3, 8.2), .035, "acero_b", 8); m.caja(x - .12, YD - .42, 8.05, x + .12, YD - .1, 8.35, "acero_b")
    pon(m, "mensulas", "techo2")
    # techo: dientes de sierra; de cara a la cámara el cristal, arriba paneles solares
    m = Malla(); mc = Malla(); g = Malla(); ya, yb, za, zb, L = YD + 2.4, Y1 - 2, HN - .15, HN + 3.35, 12; m.caja(.3, YD + .3, HN - .4, X1 - .3, Y1 - .3, HN - .25, "cubierta")
    for k in range(8):
        x = .6 + k * L * .985; x2 = x + L * .955
        m.cara([(x - .25, ya - .3, zb + .05), (x2, ya - .3, za + .05), (x2, yb + .3, za + .05), (x - .25, yb + .3, zb + .05)], "cubierta"); m.cara([(x - .25, ya - .3, zb - .12), (x - .25, yb + .3, zb - .12), (x2, yb + .3, za - .02), (x2, ya - .3, za - .02)], "blanco")
        for y in (ya, yb): m.cara([(x, y, za), (x2, y, za), (x, y, zb)], "panel"); m.viga((x - .2, y - .22 if y == ya else y + .22, zb), (x2, y - .22 if y == ya else y + .22, za), .16, .26, "blanco"); m.viga((x + 4, y - .06, za), (x + 4, y - .06, zb - (zb - za) * 4 / (x2 - x)), .09, .09, "blanco"); m.viga((x + 7.6, y - .06, za), (x + 7.6, y - .06, zb - (zb - za) * 7.6 / (x2 - x)), .09, .09, "blanco")
        m.caja(x - .32, ya - .3, zb - .14, x - .12, yb + .3, zb + .14, "blanco"); m.caja(x - .1, ya, za, x + .02, yb, za + .55, "blanco"); g.cara([(x - .02, yb, za + .5), (x - .02, ya, za + .5), (x - .02, ya, zb - .1), (x - .02, yb, zb - .1)], "cristal_c"); n = 20
        for i in range(n + 1): y = ya + (yb - ya) * i / n; mc.caja(x - .09, y - .04, za + .5, x + .02, y + .04, zb - .1, "blanco")
        mc.caja(x - .09, ya, (za + zb) / 2 + .2, x + .02, yb, (za + zb) / 2 + .28, "blanco")
        for i in range(9):          # paneles solares sobre la pendiente
            for j in range(3): u0, u1 = .14 + .26 * j, .14 + .26 * j + .24; y = ya + 2 + i * 4.6; P = lambda u: (x + (x2 - x) * u, zb + (za - zb) * u + .16); a, b = P(u0), P(u1); m.cara([(a[0], y, a[1]), (b[0], y, b[1]), (b[0], y + 4.2, b[1]), (a[0], y + 4.2, a[1])], "solar_n")
    pon(m, "techo", "techo"); pon(mc, "canceles_t", "vidrio"); pon(g, "cristales_t", "vidrio")
    # estructura que se ve al construir: columnas, armaduras de cada diente y largueros
    m = Malla(); fx = [.6 + k * L * .985 for k in range(8)] + [95.4]; fy = [YD + .6 + j * (Y1 - YD - 1.2) / 4 for j in range(5)]
    for x in fx:
        for y in fy: m.perfil_i((x, y, 0), (x, y, 12.6), .5, .34, "acero_b", .05, (0, 1, 0))
        for z in (11.4, 12.75): m.viga((x, fy[0], z), (x, fy[-1], z), .22, .22, "acero_b")
        for i in range(28): a, b = fy[0] + (fy[-1] - fy[0]) * i / 28, fy[0] + (fy[-1] - fy[0]) * (i + 1) / 28; m.viga((x, a, 11.4 if i % 2 else 12.75), (x, b, 12.75 if i % 2 else 11.4), .1, .1, "acero_b")
    for k in range(8):
        x, x2 = fx[k], fx[k] + L * .955
        for j in range(7): y = ya + (yb - ya) * j / 6; m.viga((x, y, zb - .25), (x2, y, za), .16, .2, "acero_b"); m.viga((x, y, za), (x, y, zb - .2), .16, .16, "acero_b"); m.viga((x, y, za), (x2, y, za), .14, .16, "acero_b"); [m.viga((x + (x2 - x) * u, y, za), (x + (x2 - x) * u, y, zb + (za - zb) * u - .2), .09, .09, "acero_b") for u in (.25, .5, .75)]
    for j in range(9): z = 1.2 + 1.45 * j; m.viga((0.1, YD + .12, z), (X1, YD + .12, z), .1, .14, "acero_b"); m.viga((.1, YD, z), (.1, Y1, z), .1, .14, "acero_b")
    pon(m, "acero", "estructura"); m = Malla(); m.caja(0, YD, -.02, X1, Y1, .02, "firme"); pon(m, "firme", "estructura")
    m = Malla(); r = random.Random(5); y = YD + 12
    while y < Y1 - 4:
        for b in range(29):
            x = 4 + b * 3
            if b % 9 == 8: continue
            for z in (0, 2.1, 4.2, 6.3, 8.4):
                if z: m.caja(x, y, z - .12, x + 2.9, y + 1.05, z, "rack", "")
                for u in (.12, 1.52):
                    if r.random() < .88: q = r.random(); m.caja(x + u, y + .06, z + .02, x + u + 1.24, y + 1, z + r.uniform(1.2, 1.75), "bulto1" if q < .62 else "bulto2" if q < .85 else "bulto3")
            m.caja(x - .05, y, 0, x + .05, y + .08, 10, "rack")
        y += 8
    pon(m, "racks", "dentro")
    # pasarela y barandal sobre el pretil, equipos de aire y escalera marina
    m = Malla()
    for x in range(0, 97, 2): m.cil((x, YD + .15, HN + .2), (x, YD + .15, HN + 1.25), .03, "blanco", 6)
    for z in (.75, 1.25): m.cil((0, YD + .15, HN + z), (96, YD + .15, HN + z), .03, "blanco", 6)
    for y in range(14, 62, 2): m.cil((.12, y, HN + .2), (.12, y, HN + 1.25), .03, "blanco", 6)
    for z in (.75, 1.25): m.cil((.12, YD, HN + z), (.12, Y1, HN + z), .03, "blanco", 6)
    for s in (-.3, .3): m.cil((-.55, 49 + s, .4), (-.55, 49 + s, HN + 1.2), .035, "acero_b", 6)
    for k in range(34): m.cil((-.55, 48.7, .8 + .4 * k), (-.55, 49.3, .8 + .4 * k), .022, "acero_b", 6)
    pon(m, "barandal", "techo")
    # escalera de emergencia en el costado
    m = Malla(); y0 = 38; zs = [0, 3.2, 6.4]
    for i, z in enumerate(zs):
        a, b = (y0, y0 + 5) if i % 2 == 0 else (y0 + 5, y0)
        for k in range(16): t = k / 16; y = a + (b - a) * t; m.caja(-1.9, min(y, y + (b - a) / 16), z + 3.2 * t + .18, -.5, max(y, y + (b - a) / 16), z + 3.2 * t + .22, "gris2")
        for x in (-1.9, -.5): m.viga((x, a, z + .1), (x, b, z + 3.2 + .1), .06, .26, "blanco"); m.viga((x, a, z + 1.15), (x, b, z + 4.25), .05, .05, "blanco")
        m.caja(-1.95, b - .1 if b > a else b - 1.5, z + 3.15, -.1, b + 1.5 if b > a else b + .1, z + 3.27, "gris2"); ye = b + 1.5 if b > a else b - 1.5; m.viga((-1.92, b, z + 4.25), (-1.92, ye, z + 4.25), .05, .05, "blanco"); m.viga((-1.92, ye, z + 3.2), (-1.92, ye, z + 4.25), .05, .05, "blanco"); m.cil((-1.85, ye, 0), (-1.85, ye, z + 3.2), .06, "blanco", 8)
    m.caja(-.14, y0 + 5.1, 9.7, -.06, y0 + 6.2, 11.2, "marino"); pon(m, "escalera", "techo2")
def torre():
    """almacén alto al fondo a la derecha: panel en tres azules, franja de cristal y escalera"""
    m = Malla(); g = Malla(); mc = Malla(); x0, x1, y0, y1, h = 96.4, 121, 24, 62, 21.5; r = random.Random(3); n = 20; q = (x1 - x0) / n
    for i in range(n):
        a = x0 + i * q; z = .35
        if 8 <= i < 10: continue
        while z < h - .1: d = min(r.choice((2.4, 3.6, 4.8)), h - z); m.caja(a + .02, y0 - .12, z + .02, a + q - .02, y0, z + d - .02, r.choice(("azul1", "azul1", "azul2", "azul3"))); z += d
    m.caja(x0, y0, 0, x1, y1, h, "gris"); g.cara([(x0 + 8 * q, y0 - .04, .4), (x0 + 10 * q, y0 - .04, .4), (x0 + 10 * q, y0 - .04, h - .4), (x0 + 8 * q, y0 - .04, h - .4)], "cristal_n"); [mc.caja(x0 + 8 * q, y0 - .14, .4 + 1.6 * k, x0 + 10 * q, y0, .5 + 1.6 * k, "blanco") for k in range(14)]
    k = round((y1 - y0) / 1.2); q = (y1 - y0) / k
    for i in range(k):
        b = y0 + i * q; z = HN
        while z < h - .1: d = min(r.choice((2.4, 3.6, 4.8)), h - z); m.caja(x0 - .12, b + .02, z + .02, x0, b + q - .02, z + d - .02, r.choice(("azul1", "azul1", "azul2", "azul3"))); z += d
    m.caja(x0 - .25, y0 - .25, h, x1 + .25, y1 + .25, h + .35, "blanco"); pon(m, "torre", "muros"); pon(mc, "canceles", "vidrio"); pon(g, "cristales", "vidrio")
# ---------------- la sede: dos pisos de cristal, techo volado de madera, terraza con pérgola y muro de piedra con el símbolo
def sede():
    x0, x1, y0, y1, h, v, b = -19, 5.5, -1, 20, 8.6, 2.8, .45; m = Malla()
    for i in range(3): m.caja(x0 - v + .3 + .35 * i, y0 - v + .3 + .35 * i, 0, x1 + v - .3 - .35 * i, y1, .15 * (i + 1), "losa")
    pon(m, "basa", "estructura")
    m = Malla(); m.caja(x0 - v, y0 - v, h, x1 + v, y1, h + .55, "blanco"); m.caja(x0 - v - .02, y0 - v - .02, h + .16, x1 + v + .02, y1, h + .24, "marino"); m.caja(x0 - v + .1, y0 - v + .1, h - .04, x1 + v - .1, y1, h, "plafon")
    for k in range(int((x1 - x0 + 2 * v) / .6)): m.caja(x0 - v + .15 + .6 * k, y0 - v + .1, h - .09, x0 - v + .19 + .6 * k, y1, h - .04, "madera2")
    m.caja(x0 - v + .6, y0 - v + .6, h + .55, x1 + v - .6, y1 - .5, h + .60, "deck"); pon(m, "losa_techo", "techo")
    # segundo cuerpo: sala de juntas en la terraza, pérgola, barandal y jardineras
    a0, a1, c0, c1, z0, z1 = -13, 3.5, 5, 18.6, h + .6, h + 4.1; m = Malla(); g = Malla(); mc = Malla(); m.caja(a0 - 1.6, c0 - 2.2, z1, a1 + 1.4, c1 + .4, z1 + .32, "blanco"); m.caja(a0 - 1.4, c0 - 2.0, z1 - .04, a1 + 1.2, c1, z1, "plafon"); m.caja(a0 + 1, c0 + 5, z0, a1 - 1, c1, z1, "interior")
    for A, B in (((a0, c0), (a1, c0)), ((a0, c0), (a0, c1)), ((a1, c0), (a1, c1))):
        L = math.hypot(B[0] - A[0], B[1] - A[1]); n = round(L / 1.5); g.cara([(A[0], A[1], z0), (B[0], B[1], z0), (B[0], B[1], z1), (A[0], A[1], z1)], "cristal")
        for i in range(n + 1): x, y = A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n; mc.caja(x - .035, y - .035, z0, x + .035, y + .035, z1, "marco")
    for i in range(12): m.caja(a0 - 7.4 + i * .52, c0 - 1.6, z1 - .45, a0 - 7.32 + i * .52, c0 + 9, z1 - .2, "madera2")
    for y in (c0 - 1.4, c0 + 8.8): m.caja(a0 - 7.6, y - .08, z1 - .2, a0 - 1.4, y + .08, z1, "blanco"); m.caja(a0 - 7.5, y - .08, z0, a0 - 7.34, y + .08, z1 - .2, "blanco")
    for (xa, ya, xb, yb) in ((x0 - v + .5, y0 - v + .5, x1 + v - .5, y0 - v + .5), (x0 - v + .5, y0 - v + .5, x0 - v + .5, y1 - .6), (x1 + v - .5, y0 - v + .5, x1 + v - .5, y1 - .6)): g.cara([(xa, ya, z0), (xb, yb, z0), (xb, yb, z0 + 1.05), (xa, ya, z0 + 1.05)], "cristal_c"); m.viga((xa, ya, z0 + 1.07), (xb, yb, z0 + 1.07), .05, .05, "blanco")
    for k in range(5): x = x0 - 1 + k * 5; m.caja(x, y0 - v + .9, z0 - .02, x + 3.4, y0 - v + 1.7, z0 + .45, "blanco")
    for (x, y) in ((-20, 3), (-17.5, 8), (-20, 11)): m.caja(x, y, z0 + .3, x + 1.8, y + .75, z0 + .5, "blanco"); m.caja(x, y, z0 + .5, x + .3, y + .75, z0 + .85, "blanco")
    pon(m, "terraza", "techo"); pon(mc, "canceles", "vidrio"); pon(g, "cristales", "vidrio")
    for k in range(5):
        for j in range(4): pon(pz.mata("zacate" if j % 2 else "mata", j), "mata", "arboles", T(x0 - .6 + k * 5 + j * .85, y0 - v + 1.3, z0 + .42, j * 1.3, s=.85))
    m = Malla()
    for i in range(6): x = x0 - v + 1.2 + (x1 - x0 + 2 * v - 2.4) * i / 5; m.cil((x, y0 - v + 1.2, b), (x, y0 - v + 1.2, h), .15, "blanco", 20)
    for j in range(1, 5):
        for x in (x0 - v + 1.2, x1 + v - 1.2): m.cil((x, y0 - v + 1.2 + 4.9 * j, b), (x, y0 - v + 1.2 + 4.9 * j, h), .15, "blanco", 20)
    pon(m, "columnas", "estructura")
    # interior: entrepiso, núcleo de madera, escalera, mesas, lámparas y gente
    m = Malla(); m.caja(x0 + .15, y0 + 3.4, 4.45, x1 - .15, y1, 4.85, "blanco"); m.caja(x0 + .1, y0 + 3.3, 4.40, x1 - .1, y0 + 3.45, 5.9, "cristal_c"); m.caja(-10, 10, b, 2, 19, h, "madera"); m.caja(x0 + .2, y0 + .2, b, x1 - .2, y1, b + .02, "piso_i")
    for k in range(18): m.caja(-17.6 + .34 * k, 4.6, b + .24 * k, -17.2 + .34 * k, 6.4, b + .24 * k + .1, "madera"); 
    m.viga((-17.6, 4.55, b + 1), (-11.6, 4.55, b + 5.2), .05, .06, "marco"); r = random.Random(2)
    for z, y in ((b, 7.6), (b, 3.2), (4.85, 5.6), (4.85, 8.6)):
        for i in range(5):
            x = -9 + i * 3.1 if z == b else x0 + 2.4 + i * 5
            if z == b and y > 7 and i > 3: continue
            m.caja(x - .95, y - .42, z + .70, x + .95, y + .42, z + .76, "madera"); [m.caja(x + s * .85 - .03, y - .38, z, x + s * .85 + .03, y + .38, z + .7, "marco") for s in (-1, 1)]; m.caja(x - .3, y + .1, z + .76, x + .3, y + .14, z + 1.18, "marco"); m.caja(x - .28, y + .62, z + .42, x + .28, y + 1.14, z + .5, "marino"); m.caja(x - .28, y + 1.06, z + .5, x + .28, y + 1.14, z + 1.0, "marino")
    for z in (4.36, h - .16):
        for i in range(5): m.caja(x0 + 1.4, y0 + 1.2 + i * 2.1, z, x1 - 1.4, y0 + 1.28 + i * 2.1, z + .03, "luz_i")
    for i in range(4): x = -15 + i * 5.4; m.cil((x, 1.4, 6.6), (x, 1.4, h - .1), .012, "marco", 6); m.esfera((x, 1.4, 6.4), .34, "luz_i", 16, 10)
    pon(m, "pisos", "estructura"); k = 0
    for x, y, z, g_ in ((-13.4, 1.6, b, 2.2), (-12.6, 2.3, b, -1), (-4, .8, b, .4), (1.8, 5.3, b, 3), (-15, 4.7, 4.85, 2.8), (-7.5, 4.4, 4.85, 3.3), (1.2, 4.6, 4.85, 2.7), (-16.5, 1.0, h + .6, 2.6), (-15.6, 1.3, h + .6, 3.6)): pon(pz.persona(ropa=("camisa_b", "camisa_a", "camisa_g")[k % 3], cabeza="pelo", pantalon="mezclilla", pose=(0, 2)[k % 2]), "gente", "dentro" if z < h else "quietos", T(x, y, z, g_)); k += 1
    m = Malla(); g = Malla()
    for A, B in (((x0, y0), (x1, y0)), ((x0, y0), (x0, y1)), ((x1, y0), (x1, y1))):
        L = math.hypot(B[0] - A[0], B[1] - A[1]); n = max(1, round(L / 1.55)); g.cara([(A[0], A[1], b), (B[0], B[1], b), (B[0], B[1], h), (A[0], A[1], h)], "cristal")
        for i in range(n + 1): x, y = A[0] + (B[0] - A[0]) * i / n, A[1] + (B[1] - A[1]) * i / n; m.caja(x - .035, y - .07, b, x + .035, y + .07, h, "marco")
        for z, al in ((b + .06, .12), (h - .06, .12), (4.65, .40), (2.9, .05)): m.caja(min(A[0], B[0]) - .06, min(A[1], B[1]) - .06, z - al / 2, max(A[0], B[0]) + .06, max(A[1], B[1]) + .06, z + al / 2, "marco")
    # celosía de madera en el costado y en un tercio del frente
    for i in range(22): y = y0 + 6 + i * .62; m.caja(x0 - .55, y, 5.0, x0 - .12, y + .09, h, "madera2")
    for i in range(12): x = x1 - 7.6 + i * .62; m.caja(x, y0 - .55, 5.0, x + .09, y0 - .12, h, "madera2")
    pon(m, "canceles", "vidrio"); pon(g, "cristales", "vidrio")
    # muro de piedra que sale al jardín, con el símbolo
    m = Malla(); r = random.Random(8); z = 0; xa, xb, yy = -33.2, -21.0, 1.2
    while z < 4.6:
        d = r.choice((.28, .36, .46)); x = xa
        while x < xb - .01: l = min(r.uniform(.7, 1.9), xb - x); l = xb - x if xb - x - l < .4 else l; m.caja(x + .006, yy - r.uniform(.0, .035), z + .006, x + l - .006, yy + .6, min(z + d, 4.6) - .006, r.choice(("piedra", "piedra", "piedra2", "piedra3"))); x += l
        z += d
    m.caja(xa - .06, yy - .1, 4.6, xb + .06, yy + .7, 4.74, "blanco"); pon(m, "muro_piedra", "muros"); I.logo("muros", -29.6, yy - .12, 2.45, 3.0, "blanco", "f", .14)

def farola(x, y, g=0, h=9.5):
    m = Malla(); z = zt(x, y); m.cil((0, 0, -.3), (0, 0, h), .10, "blanco", 12, r2=.055); m.cil((0, 0, 0), (0, 0, .5), .2, "losa", 14)
    for s in (-1, 1): m.viga((0, 0, h - .1), (s * 1.7, 0, h + .15), .07, .07, "blanco"); m.caja(s * 1.1, -.16, h + .10, s * 2.2, .16, h + .2, "marco"); m.caja(s * 1.2, -.13, h + .08, s * 2.1, .13, h + .10, "luz_b")
    pon(m, "farola", "astas", T(x, y, z, g))
def arb(x, y, k, h=7.5, hoja="hoja_i", s=1.0, c="arboles"): r = random.Random(int(x * 13 + y * 7)); o = pon(REAL.arbol(k % 4 if c == "fondo" else k % 5, 7.5, hoja, n=16000 if c == "fondo" else 150000, tam=.30 if c == "fondo" else .105), "arbol", c, T(x, y, zt(x, y) - .05, r.uniform(0, 6.28), s=s * r.uniform(.92, 1.08) * (1 if c == "fondo" else h / 7.5))); return o
def en_vista(u, d):
    """lugar del terreno que se ve en la columna u de la imagen (0 izquierda, 1 derecha), a d metros al fondo"""
    (x, y, _), g, le, _, sx, _ = CAM[TOMA]; g = math.radians(g); l = (u - .5 + sx) * d * 36 / le; return x + d * math.sin(g) + l * math.cos(g), y + d * math.cos(g) - l * math.sin(g)
def cresta(u, a, b): d = np.linspace(a, b, 240); x, y = en_vista(u, d); i = int(np.argmin((CAM[TOMA][0][2] - suelo_z(x, y)) / d)); return x[i], y[i]
# (columna, metros o tramo, forma, alto, hoja)
ARBOLES = {
    "c-ancha": ((-.012, 66, 0, 9.4, "hoja_i"), (.052, 92, 3, 7.8, "hoja_2"), (.112, (250, 420), 1, 14, "hoja_i"), (.010, (380, 560), 2, 11, "hoja_i"), (.026, (400, 580), 0, 9.6, "hoja_i"), (.946, (380, 560), 1, 11.5, "hoja_i"), (.962, (380, 540), 3, 13, "hoja_i"), (.980, (400, 580), 0, 10.5, "hoja_i")),
    "d-ancha": ((-.02, 60, 0, 9.4, "hoja_i"), (.052, (230, 420), 1, 13, "hoja_i"), (.016, (420, 600), 2, 10.5, "hoja_i"), (.944, (380, 560), 1, 10, "hoja_i"), (.958, (380, 560), 3, 12, "hoja_i"), (.975, (400, 580), 0, 9.6, "hoja_i")),
    "e-ancha": ((.018, 121, 0, 9.6, "hoja_i"), (.078, (300, 520), 1, 15, "hoja_i"), (.205, (560, 900), 2, 12, "hoja_i"), (.217, (560, 900), 0, 14, "hoja_i"), (.231, (560, 900), 3, 11, "hoja_i"), (.485, (620, 950), 1, 12, "hoja_i"), (.496, (620, 950), 3, 10, "hoja_i"), (.915, (480, 800), 1, 12, "hoja_i"), (.928, (480, 800), 2, 14.5, "hoja_i"), (.944, (480, 800), 0, 11, "hoja_i")),
    "c-alta": ((.045, 70, 0, 8.4, "hoja_i"), (.19, (260, 480), 1, 14, "hoja_i"), (.44, (420, 700), 2, 11, "hoja_i"), (.465, (420, 700), 0, 13, "hoja_i"), (.495, (420, 700), 3, 10, "hoja_i")),
    "d-alta": ((.03, 97, 0, 10.4, "hoja_i"), (.077, (240, 420), 1, 12.5, "hoja_i"), (.925, (380, 600), 2, 10, "hoja_i"), (.95, (380, 600), 0, 12, "hoja_i")),
    "e-alta": ((.045, 90, 0, 9.4, "hoja_i"), (.17, (280, 520), 1, 15, "hoja_i"), (.50, (480, 800), 2, 12, "hoja_i"), (.525, (480, 800), 0, 14, "hoja_i"), (.552, (480, 800), 3, 11, "hoja_i"))}
def bola(x, y, h=4, sem=0):
    """laurel recortado en esfera, como en la entrada de un corporativo"""
    def hace():
        m = Malla(); rn = np.random.default_rng(sem); R = h * .31; c = h - R; m.cil((0, 0, 0), (0, 0, c), .075, "corteza", 10, r2=.05); n = 15000; d = rn.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; s = d * R * (.80 + .22 * rn.random((n, 1)) ** .5) + (0, 0, c); V = []; F = []
        for q, e in zip(s, d):
            a = Vector(rn.normal(size=3) * .8 + e).normalized(); b = a.orthogonal().normalized(); z = a.cross(b); t = rn.uniform(.07, .13); o = Vector(q); i = len(V); V += [o - b * t * .5, o + z * t * .3, o + b * t * .5, o - z * t * .3]; F.append((i, i + 1, i + 2, i + 3))
        m.malla(V, F, "hoja_b", True); return m.datos(f"bola_{h}_{sem}")
    return pon(pz.una(("bola", h, sem), hace), "bola", "arboles", T(x, y, zt(x, y) - .03, x * 1.7 + y))
def jardin():
    r = random.Random(11)
    # árboles: pocos y bien puestos, por su lugar en la imagen, para que el campo de atrás se vea completo. Los de lejos van sobre la cresta que más se asoma
    for u, d, k, h, hj in ARBOLES.get(TOMA, ARBOLES["c-ancha"]):
        x, y = cresta(u, *d) if isinstance(d, tuple) else en_vista(u, d); verde(x, y) > 1.2 and arb(float(x), float(y), k, h, hj, 1.0, "arboles" if h > 9.9 or not isinstance(d, tuple) else "fondo")
    # setos bajos, agaves y zacates en los arriates
    def fila(x0, y0, x1, y1, tipo, paso, s=1.0):
        L = math.hypot(x1 - x0, y1 - y0); k = int(L / paso); g = math.atan2(y1 - y0, x1 - x0)
        for i in range(k + 1): x, y = x0 + (x1 - x0) * i / k, y0 + (y1 - y0) * i / k; pon(pz.mata(tipo, i % 3), "mata", "arboles", T(x, y, zt(x, y) - .03, g if tipo == "seto" else r.uniform(0, 6), s=s * r.uniform(.94, 1.06)))
    fila(-24.6, -22.9, 9.0, -22.9, "seto", .78, .70); fila(-26.2, -21.5, -26.2, -.5, "zacate", 1.0, 1.0); fila(-33, .2, -22, .2, "agave", 1.3, 1.1); fila(10.9, -21, 10.9, -10.5, "zacate", 1, 1)
    # plaza: espejo de agua, bancas y luces bajas
    m = Malla(); x0, y0, x1, y1 = -21, -17.6, 5.4, -9.4; m.cara([(x0, y0, .16), (x1, y0, .16), (x1, y1, .16), (x0, y1, .16)], "agua"); g = .5
    for u in ((x0 - g, y0 - g, x1 + g, y0), (x0 - g, y1, x1 + g, y1 + g), (x0 - g, y0, x0, y1), (x1, y0, x1 + g, y1)): m.caja(u[0], u[1], 0, u[2], u[3], .30, "losa")
    for k in range(4): m.caja(-19 + 6.6 * k, -20.9, .38, -15.6 + 6.6 * k, -20.3, .48, "madera2"); m.caja(-18.6 + 6.6 * k, -20.8, 0, -18.3 + 6.6 * k, -20.4, .38, "losa"); m.caja(-16.3 + 6.6 * k, -20.8, 0, -16.0 + 6.6 * k, -20.4, .38, "losa")
    pon(m, "espejo", "jardin"); m = Malla()
    for i in range(9): x = -24 + 4 * i; m.caja(x - .06, -21.86, 0, x + .06, -21.74, .8, "marco"); m.caja(x - .07, -21.87, .66, x + .07, -21.73, .76, "luz_b")
    pon(m, "luces", "jardin")
    for x, y, g in ((-54.6, 34, 1.57), (139.4, -18, 1.57), (139.4, 8, 1.57), (139.4, 44, 1.57)): farola(x, y, g)
def caseta():
    """control de acceso junto a la torre: cubierta ligera sobre los dos carriles, con las plumas arriba, y su caseta de cristal"""
    m = Malla(); g = Malla(); m.caja(121.3, 14.6, 5.35, 143.0, 21.6, 5.75, "blanco"); m.caja(121.3, 14.58, 5.47, 143.02, 21.62, 5.57, "marino"); m.caja(121.5, 14.9, 5.30, 142.7, 21.3, 5.35, "plafon")
    for x in (122.3, 137.4, 142.4):
        for y in (15.6, 20.6): m.cil((x, y, 0), (x, y, 5.35), .14, "blanco", 16)
    pon(m, "cubierta_caseta", "techo2"); m = Malla(); x0, x1, y0, y1 = 138.4, 141.4, 16, 20.2; m.caja(x0 - .2, y0 - .2, 0, x1 + .2, y1 + .2, .22, "losa"); m.caja(x0, y0, .2, x1, y1, 1.05, "marino"); m.caja(x0 - .15, y0 - .15, 2.75, x1 + .15, y1 + .15, 3.0, "blanco"); m.caja(x0 + .6, y0 + .8, .2, x0 + 1.6, y1 - .8, 1.25, "madera")
    for A, B in (((x0, y0), (x1, y0)), ((x0, y0), (x0, y1)), ((x1, y0), (x1, y1)), ((x0, y1), (x1, y1))): g.cara([(A[0], A[1], 1.05), (B[0], B[1], 1.05), (B[0], B[1], 2.75), (A[0], A[1], 2.75)], "cristal"); [m.caja(A[0] + (B[0] - A[0]) * i / 3 - .04, A[1] + (B[1] - A[1]) * i / 3 - .04, 1.05, A[0] + (B[0] - A[0]) * i / 3 + .04, A[1] + (B[1] - A[1]) * i / 3 + .04, 2.75, "marco") for i in range(4)]
    for x, s in ((123.0, 1), (137.0, -1)): m.caja(x - .18, 13.6, 0, x + .18, 14.0, 1.1, "marino"); m.viga((x, 13.8, 1.0), (x + s * .5, 13.8, 5.0), .09, .14, "blanco")
    pon(m, "caseta", "techo2"); pon(g, "cristales", "vidrio")
def estacionamiento():
    """cubierta solar sobre los autos"""
    for k, xc in enumerate((-29.5,)):
        m = Malla(); a, b = 25.5, 62
        for i in range(7): y = a + 1.4 + i * (b - a - 2.8) / 6; m.cil((xc + 2.6, y, 0), (xc + 2.6, y, 3.2), .12, "blanco", 12); m.viga((xc + 2.6, y, 2.6), (xc - 3.2, y, 3.0), .12, .22, "blanco"); m.viga((xc + 2.6, y, 2.9), (xc + 3.6, y, 3.35), .12, .2, "blanco")
        for i in range(13):
            for j in range(4): y = a + i * (b - a) / 13; u = -3.4 + j * 1.78; m.caja(xc + u, y + .04, 3.05 + .045 * (j + 1), xc + u + 1.72, y + (b - a) / 13 - .04, 3.12 + .045 * (j + 1), "solar_n")
        m.caja(xc - 3.5, a - .1, 2.98, xc - 3.38, b + .1, 3.18, "blanco"); m.caja(xc + 3.72, a - .1, 3.2, xc + 3.84, b + .1, 3.4, "blanco"); pon(m, "solar", "techo2")
    r = random.Random(4); T_ = ("suv", "sedan", "pickup", "hatch"); C = ("auto_bla", "auto_neg", "auto_pla", "auto_azu", "auto_gri", "auto_bla")
    tipos = [t for t in T_ if t in pz.AUTO]
    for i in range(13): y = 27 + i * 2.75; (i not in (4, 9)) and pon(pz.auto(tipos[i % len(tipos)], C[(i * 5) % 6]), "auto", "quietos", T(-29.6, y, 0, PI / 2)); (i not in (1, 6, 7)) and pon(pz.auto(tipos[(i + 1) % len(tipos)], C[(i * 7 + 2) % 6]), "auto", "quietos", T(-40.6 + 0, y, 0, -PI / 2))
TANQUE = {"b-ancha": (166, 21), "b-alta": (166, 21), "c-ancha": (149, 36), "d-ancha": (152, 44), "e-ancha": (155, 38), "c-alta": (149, 36), "d-alta": (149, 40), "e-alta": (149, 36)}
def servicios():
    m = Malla(); (x, y), r = TANQUE.get(TOMA, (152, 21)), 5.2; m.cil((x, y, 0), (x, y, 9.6), r, "blanco", 64); m.cil((x, y, 9.6), (x, y, 10.9), r, "blanco", 64, r2=.5); m.cil((x, y, 6.9), (x, y, 8.3), r + .03, "marino", 64, tapas=False); m.caja(x - 4, y - 14, 0, x + 3.4, y - 7.4, 3.2, "panel"); m.caja(x - 4.2, y - 14.2, 3.2, x + 3.6, y - 7.2, 3.5, "blanco"); m.caja(x - 3, y - 14.06, 0, x - 1.4, y - 13.98, 2.4, "marino"); pon(m, "cisterna", "muros")
def materiales():
    for n, t in tintas.TONO.items(): I.mat(n, t, .6, .2)
    for n in ("vidrio", "vidrio_claro", "vidrio_auto"): I.mat(n, .02, .1, .7)
    for n, t in (("logo", .03), ("logo_b", .95), ("led", .9), ("led_nave", .9), ("solar", .03)): I.mat(n, t)
    I.materiales_()
    for n, k in dict(cristal_n=dict(rug=.05, esp=1.0), cristal_c=dict(rug=.04, esp=1.0, trans=.35), solar_n=dict(rug=.16, esp=.9), plafon={}, madera2={}, piedra2={}, piedra3={}, deck={}, piso_i=dict(rug=.25, esp=.4), azul1=dict(rug=.4, esp=.35), azul2=dict(rug=.4, esp=.35), azul3=dict(rug=.4, esp=.35), madera=dict(rug=.5)).items(): I.mat(n, .3, **k)
    for n in ("hoja_i", "hoja_b", "hoja_2", "hoja1", "hoja2", "agave", "zacate", "seto"):
        h = bpy.data.materials.new(n); MAT[n] = h; h.use_nodes = True; t = h.node_tree; t.nodes.clear(); o = t.nodes.new("ShaderNodeOutputMaterial"); d = t.nodes.new("ShaderNodeBsdfDiffuse"); q = t.nodes.new("ShaderNodeBsdfTranslucent"); x = t.nodes.new("ShaderNodeMixShader"); x.inputs[0].default_value = .38; t.links.new(d.outputs[0], x.inputs[1]); t.links.new(q.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], o.inputs[0])
    m = I.mat("luz_i", .9); q = [n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"][0]; q.inputs["Emission Color"].default_value = (1, .82, .58, 1); q.inputs["Emission Strength"].default_value = 5
def escena(cual):
    materiales(); sl = I.andenes(0, X1, PUERTAS, None); nave(); torre(); sede(); I.logo("muros", 27, YD - .2, 9.5, 5.4, "marino", "f", .14); jardin(); caseta(); estacionamiento(); servicios(); cordones(); I.astas([(9.2, -22.4), (9.2, -17.4), (9.2, -12.4)])
    for x, c in ((15.14, True), (27.14, False), (75.14, True), (87.14, True)): I.trailer_en(x, c)
    return sl, terreno_malla(cual, sl)
