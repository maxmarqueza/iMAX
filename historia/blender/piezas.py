# Piezas sueltas que se repiten: vehículos, gente, árboles, racks, máquinas y muebles. Cada función regresa datos de malla listos para poner varias veces.
import bpy, math, random
import numpy as np
from mathutils import Matrix, Vector
from base import *

_hecho = {}
def una(clave, fn):
    if clave not in _hecho: _hecho[clave] = fn()
    return _hecho[clave]
def hornea(m, nombre, bisel=0.0, seg=2, subd=0, ang=0.6):
    """Aplica biseles o suavizado y regresa la malla final (se comparte entre todas las copias)"""
    d = m.datos(nombre)
    if not bisel and not subd: return d
    o = bpy.data.objects.new("_t", d); bpy.context.scene.collection.objects.link(o)
    if bisel: b = o.modifiers.new("b", "BEVEL"); b.width = bisel; b.segments = seg; b.limit_method = "ANGLE"; b.angle_limit = ang; b.harden_normals = False
    if subd: s = o.modifiers.new("s", "SUBSURF"); s.levels = s.render_levels = subd
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); r = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); r.name = nombre; bpy.data.objects.remove(o); return r

# ------------------------------------------------------------------ ruedas
def llanta(m, x, y, z, r, ancho, lado, rin="aluminio", rayos=0):
    """Rueda con eje en x. lado: +1 derecha, -1 izquierda (dónde se ve el rin)"""
    a, b = x - ancho / 2, x + ancho / 2; n = 28; pf = [(a, r * .80), (a + ancho * .06, r * .965), (a + ancho * .2, r), (b - ancho * .2, r), (b - ancho * .06, r * .965), (b, r * .80)]
    m.loft([[(q, y + math.cos(2 * PI * i / n) * rr, z + math.sin(2 * PI * i / n) * rr) for i in range(n)] for q, rr in pf], "hule", tapas=False)
    f = b if lado > 0 else a; d = 0.035 * lado
    m.cil((f - d, y, z), (f - d * 1.2, y, z), r * .80, "plastico", 24); m.cil((f - d * .7, y, z), (f + d * .1, y, z), r * .66, rin, 24, r2=r * .60)
    if rayos:
        for i in range(rayos): g = 2 * PI * i / rayos + .3; m.viga((f + d * .12, y + math.cos(g) * r * .12, z + math.sin(g) * r * .12), (f + d * .05, y + math.cos(g) * r * .62, z + math.sin(g) * r * .62), r * .16, .02, rin, (1, 0, 0))
        m.cil((f - d * .6, y, z), (f + d * .02, y, z), r * .56, "plastico", 20)
    m.cil((f, y, z), (f + d * 1.0, y, z), r * .20, "cromo", 14)

# ------------------------------------------------------------------ autos: carrocería por secciones, suavizada
AUTO = {   # tipo: secciones (y, medio ancho, z abajo, z arriba), cabina (y atrás/adelante abajo, y atrás/adelante techo, alto), ejes, radio
    "sedan": ([(-2.33, .70, .44, .80), (-2.25, .83, .34, .98), (-1.95, .885, .27, 1.03), (-1.35, .905, .22, 1.02), (-.2, .91, .20, .985), (.95, .91, .21, .955), (1.55, .90, .24, .90), (2.05, .86, .29, .80), (2.27, .74, .38, .66)], (-1.95, 1.05, -1.12, .12, 1.45), (-1.38, 1.42), .325),
    "suv": ([(-2.28, .76, .50, .98), (-2.20, .87, .40, 1.12), (-1.85, .925, .32, 1.17), (-1.2, .94, .29, 1.16), (0, .945, .28, 1.13), (1.0, .945, .29, 1.10), (1.6, .93, .32, 1.05), (2.1, .89, .38, .95), (2.30, .78, .48, .80)], (-2.18, 1.05, -1.90, .25, 1.72), (-1.38, 1.45), .37),
    "hatch": ([(-1.95, .70, .46, .90), (-1.88, .80, .36, 1.00), (-1.55, .85, .28, 1.04), (-.9, .87, .23, 1.02), (.1, .875, .21, .99), (.95, .87, .22, .96), (1.45, .86, .26, .90), (1.85, .81, .32, .80), (2.02, .70, .40, .68)], (-1.86, 1.0, -1.50, .18, 1.50), (-1.22, 1.28), .31),
    "pickup": ([(-2.72, .84, .58, 1.02), (-2.66, .92, .50, 1.12), (-2.2, .95, .44, 1.14), (-1.0, .955, .40, 1.14), (.2, .955, .38, 1.13), (1.3, .955, .39, 1.12), (1.9, .94, .42, 1.08), (2.45, .91, .48, 1.0), (2.66, .82, .58, .88)], (-.75, 1.35, -.55, .58, 1.80), (-1.72, 1.72), .39),
}
def auto(tipo, color):
    def hace():
        secs, cab, ejes, r = AUTO[tipo]; m = Malla(); an = []
        for y, w, a, b in secs:
            h = b - a; md = [(0, a), (w * .78, a), (w * .96, a + h * .10), (w, a + h * .34), (w * .995, a + h * .60), (w * .955, b - h * .09), (w * .84, b), (0, b + .012)]
            an.append([(x, y, z) for x, z in md] + [(-x, y, z) for x, z in md[-2:0:-1]])
        m.loft(an, color); cuerpo = hornea(m, "_c", subd=2)
        g = Malla(); y0, y1, t0, t1, H = cab; zb = secs[4][3] - .015; wm = secs[4][1]
        def aro(z, w, a, b, rd):    # contorno redondeado con 4 puntos por esquina
            p = []
            for cx, cy, g0 in ((w - rd, b - rd, 0), (-w + rd, b - rd, 90), (-w + rd, a + rd, 180), (w - rd, a + rd, 270)):
                for k in range(4): q = math.radians(g0 + 30 * k); p.append((cx + rd * math.cos(q), cy + rd * math.sin(q), z))
            return p
        k = lambda t, a, b: a + (b - a) * t
        zz = [zb, k(.5, zb, H), k(.86, zb, H), H - .012]; ww = [wm * .925, wm * .845, wm * .76, wm * .69]; q = [aro(z, w, k(e, y0, t0), k(f, y1, t1), .16) for z, w, e, f in zip(zz, ww, (0, .46, .82, 1), (0, .50, .86, 1))]
        for j in range(3):
            for i in range(16):
                esq = i % 4 != 3; mt = color if (j == 2 or (esq and i % 4 == 1)) else "vidrio_auto"; g.malla([q[j][i], q[j][(i + 1) % 16], q[j + 1][(i + 1) % 16], q[j + 1][i]], [(0, 1, 2, 3)], mt, True)
        tp = aro(H + .02, wm * .55, t0 + .18, t1 - .18, .14); g.loft([q[3], tp], color, tapas=False); g.cara(tp, color, True)
        for s in (-1, 1):                                                   # poste central, manijas, espejo, estribo, salpicaderas y ruedas
            ym = k(.52, t0, t1) + (.12 if tipo != "pickup" else -.1); g.viga((s * (wm * .93), ym, zb), (s * (wm * .765), ym, H - .10), .07, .02, "plastico", (s, 0, .3)); g.caja(s * wm * .99, ym - .35, zb - .15, s * (wm * 1.012), ym - .2, zb - .12, "plastico"); g.caja(s * wm * .99, ym + .55, zb - .15, s * (wm * 1.012), ym + .7, zb - .12, "plastico")
            g.caja(s * wm * .95, y1 - .42, zb + .02, s * (wm + .17), y1 - .30, zb + .17, color); g.caja(s * wm * .985, ym - .012, .42, s * (wm * 1.004), ym + .012, zb - .02, "plastico")
            g.caja(s * wm * .9, ejes[0] + .35, secs[4][2] - .01, s * wm * .985, ejes[1] - .35, secs[4][2] + .1, "plastico")
            for e in ejes: g.cil((s * (wm - .25), e, r), (s * (wm * 1.003), e, r), r * 1.17, "plastico", 28); llanta(g, s * (wm - .10), e, r, r, .225, s, "aluminio", 5 if tipo != "hatch" else 7)
        a, b = secs[-1], secs[0]
        for s in (-1, 1): g.caja(s * a[1] * .98, a[0] - .16, a[3] - .13, s * a[1] * .55, a[0] - .015, a[3] - .02, "faro"); g.caja(s * b[1] * 1.0, b[0] + .02, b[3] - .16, s * b[1] * .62, b[0] + .14, b[3] - .02, "calavera")
        g.caja(-a[1] * .5, a[0] - .1, a[2] + .10, a[1] * .5, a[0] + .008, a[3] - .06, "plastico"); g.caja(-.17, b[0] - .012, b[2] + .22, .17, b[0] + .05, b[2] + .32, "camisa_b"); g.caja(-b[1] * .8, b[0] - .01, b[2] - .02, b[1] * .8, b[0] + .1, b[2] + .10, "plastico")
        if tipo == "pickup": z = secs[2][3]; g.caja(-.76, -2.55, z - .02, .76, -.86, z + .012, "plastico"); [g.caja(s * .92, -2.64, z - .01, s * .80, -.80, z + .05, color) for s in (-1, 1)]; g.caja(-.9, -2.66, z - .01, .9, -2.58, z + .05, color)
        if tipo == "suv": [g.caja(s * .62, -1.5, H + .02, s * .58, .0, H + .06, "aluminio") for s in (-1, 1)]
        return une([cuerpo, g.datos("_g")], f"auto_{tipo}_{color}")
    return una(("auto", tipo, color), hace)
def une(datos, nombre):
    obs = []
    for d in datos: o = bpy.data.objects.new("_u", d); bpy.context.scene.collection.objects.link(o); obs.append(o)
    with bpy.context.temp_override(active_object=obs[0], object=obs[0], selected_objects=obs, selected_editable_objects=obs): bpy.ops.object.join()
    r = obs[0].data; r.name = nombre; bpy.data.objects.remove(obs[0]); return r

# ------------------------------------------------------------------ tractocamión (frente hacia +y; origen: quinta rueda a nivel de piso)
def perfil_ancho(m, pts, anchos, mat, cantos=None):
    """Perfil lateral [(y, z)] con medio ancho propio en cada punto"""
    n = len(pts); a = [(-w, y, z) for (y, z), w in zip(pts, anchos)]; b = [(w, y, z) for (y, z), w in zip(pts, anchos)]; m.cara(a, mat); m.cara(b[::-1], mat)
    for i in range(n): j = (i + 1) % n; m.cara([a[j], a[i], b[i], b[j]], (cantos or {}).get(i, mat))
def tractor(color):
    def hace():
        m = Malla(); g = Malla()
        m.caja(-.45, -1.35, .62, .45, 4.9, .95, "negro"); g.cil((0, 0, .95), (0, 0, 1.08), .55, "negro", 24); g.caja(-.30, -.75, .95, .30, -.2, 1.04, "negro")
        perfil_ancho(m, [(1.25, .95), (1.25, 3.55), (1.55, 3.92), (2.30, 3.98), (2.95, 3.62), (3.42, 2.38), (3.5, 2.28), (3.5, .95)], [1.22, 1.22, 1.04, .98, 1.04, 1.13, 1.16, 1.2], color, {4: "vidrio_auto"})
        perfil_ancho(m, [(3.45, .95), (3.45, 2.26), (4.30, 2.14), (4.98, 1.88), (5.20, 1.55), (5.24, .80), (3.60, .80)], [1.0, .98, .90, .80, .78, .82, 1.0], color)
        perfil_ancho(m, [(1.25, 3.5), (1.25, 4.06), (1.5, 4.08), (2.65, 3.88), (2.9, 3.6)], [1.0, .97, .95, .90, .92], color)
        for s in (-1, 1):
            m.caja(s * 1.24, .72, 1.0, s * 1.19, 1.3, 3.9, color); g.prisma([(2.28, 2.3), (3.2, 2.3), (3.2, 2.38), (2.86, 3.22), (2.28, 3.22)], "x", s * 1.10, s * 1.222, "vidrio_auto"); g.caja(s * 1.215, 2.2, 1.2, s * 1.224, 2.225, 3.4, "plastico"); g.caja(s * 1.215, 3.3, 1.2, s * 1.218, 3.32, 2.3, "plastico"); g.caja(s * 1.215, 2.4, 2.0, s * 1.245, 2.62, 2.05, "cromo"); g.caja(s * 1.216, 1.45, 2.75, s * 1.224, 1.95, 3.15, "vidrio_auto")
            sal = [(3.36, .82), (3.46, 1.2), (3.74, 1.5), (4.24, 1.55), (4.64, 1.36), (4.92, .82), (4.72, .82), (4.56, 1.12), (4.2, 1.28), (3.82, 1.24), (3.62, .82)]; m.prisma(sal[::-1], "x", min(s * .74, s * 1.24), max(s * .74, s * 1.24), color)
            m.caja(s * 1.2, 1.1, .36, s * 1.12, 3.4, .98, color); g.cil((s * .86, 1.15, .66), (s * .86, 2.7, .66), .31, "cromo", 24); [g.caja(s * 1.0, y, .34, s * 1.19, y + .06, .99, "aluminio") for y in (1.4, 2.4)]
            for q in (.42, .72): g.caja(s * .95, 2.75, q, s * 1.215, 3.3, q + .05, "aluminio")
            g.caja(s * .88, 4.98, 1.02, s * .52, 5.27, 1.26, "faro"); g.caja(s * .88, 4.96, .94, s * .5, 5.26, 1.0, "ambar"); m.caja(s * 1.52, 3.10, 2.30, s * 1.34, 3.24, 3.05, "plastico"); g.caja(s * 1.42, 3.14, 2.95, s * 1.12, 3.19, 2.99, "cromo"); g.caja(s * 1.42, 3.14, 2.45, s * 1.12, 3.19, 2.49, "cromo")
            g.cil((s * 1.08, .98, 1.0), (s * 1.08, .98, 4.2), .085, "cromo", 16); g.cil((s * 1.08, .98, 1.6), (s * 1.08, .98, 2.9), .12, "cromo", 16)
            llanta(g, s * 1.02, 4.14, .51, .51, .34, s); [llanta(g, s * .98, y, .51, .51, .60, s) for y in (.62, -.72)]
            m.prisma([(-1.3, .62), (-1.16, .98), (1.16, .98), (1.24, .62), (1.18, 1.1), (.62, 1.13), (-1.22, 1.1)], "x", min(s * .7, s * 1.27), max(s * .7, s * 1.27), "plastico"); g.caja(s * .7, -1.36, .25, s * 1.25, -1.32, 1.0, "hule"); g.caja(s * 1.2, -1.36, .7, s * 1.02, -1.38, .8, "calavera")
        g.caja(-.5, 5.2, .92, .5, 5.275, 1.72, "plastico"); [g.caja(-.47, 5.27, 1.0 + .115 * k, .47, 5.295, 1.035 + .115 * k, "cromo") for k in range(6)]; g.caja(-.53, 5.2, .90, .53, 5.285, .93, "cromo"); g.caja(-.53, 5.2, 1.71, .53, 5.285, 1.75, "cromo")
        m.prisma([(4.95, .36), (5.33, .36), (5.40, .62), (5.30, .86), (4.95, .86)], "x", -1.18, 1.18, "cromo"); m.caja(-1.14, 4.95, .25, 1.14, 5.29, .36, "plastico"); g.caja(-.5, 5.3, .45, .5, 5.41, .67, "plastico"); [g.caja(s * 1.02, 5.3, .5, s * .74, 5.408, .64, "faro") for s in (-1, 1)]
        m.caja(-1.0, 2.98, 3.47, 1.0, 3.24, 3.6, color); g.viga((0, 3.0, 3.5), (0, 3.43, 2.4), .05, .05, "plastico"); [g.viga((s * .12, 3.45, 2.42), (s * .66, 3.28, 2.86), .025, .025, "plastico") for s in (-1, 1)]; [g.caja(x - .05, 1.52, 4.08, x + .05, 1.62, 4.14, "ambar") for x in (-.6, -.3, 0, .3, .6)]
        g.cil((.35, .9, 1.3), (.35, .7, 1.6), .03, "rojo", 8); g.cil((-.35, .9, 1.3), (-.35, .7, 1.6), .03, "acero_azul", 8)
        return une([hornea(m, "_m", .035, 2), g.datos("_g")], f"tractor_{color}")
    return una(("tractor", color), hace)
CAJA_L = 14.6; PERNO = CAJA_L - 1.1
def caja_seca(marca="logo", franja="cab_azul"):
    """Caja de tráiler. Origen: centro de las puertas traseras a nivel de piso; crece hacia +y"""
    def hace():
        L, w, z0, z1 = CAJA_L, 1.3, 1.08, 4.12; m = Malla(); g = Malla(); m.caja(-w, 0, z0, w, L, z1, "caja_t"); g.caja(-w - .012, 0, z0 - .13, w + .012, L, z0 + .10, "aluminio"); g.caja(-w - .012, 0, z1 - .10, w + .012, L, z1 + .015, "aluminio")
        for s in (-1, 1):
            for k in range(24): g.caja(s * w, .35 + k * .60, z0 + .10, s * (w + .014), .40 + k * .60, z1 - .10, "caja_t")
            for k in range(12): g.caja(s * w, .3 + k * 1.2, z0 - .05, s * (w + .016), .6 + k * 1.2, z0 + .0, "calavera" if k % 2 else "camisa_b")
            g.caja(s * (w - .06), 4.6, .42, s * (w - .01), 10.4, z0 - .13, "caja_t"); g.caja(s * .9, L - 3.5, .10, s * .76, L - 3.34, z0, "gris_m"); g.caja(s * 1.02, L - 3.6, .02, s * .64, L - 3.24, .10, "gris_m"); g.caja(s * (w + .02), 0, z0, s * (w - .05), .08, z1, "aluminio"); g.caja(s * (w + .02), L - .06, z0, s * (w - .08), L + .03, z1, "aluminio")
            for y in (1.6, 2.95): llanta(g, s * 1.0, y, .51, .51, .60, s)
            g.caja(s * .66, .55, .3, s * 1.27, .6, 1.0, "hule"); g.caja(s * .62, -.03, z0 + .12, s * .60, .0, z1 - .15, "plastico")
            for x in (.32, .9): g.cil((s * x, -.05, z0), (s * x, -.05, z1 - .1), .02, "aluminio", 8)
            g.caja(s * 1.22, -.04, .84, s * .92, .0, .97, "calavera")
            if marca:
                x = s * (w + .0165); a, b = (3.2, 11.2); c = 1.9 - .28; d = c + (b - a) * 132 / 372 * .72; pts = [(x, a, c), (x, b, c), (x, b, d), (x, a, d)] if s < 0 else [(x, b, c), (x, a, c), (x, a, d), (x, b, d)]
                g.cara(pts if s < 0 else pts, marca, uv=[(1, 0), (0, 0), (0, 1), (1, 1)] if s < 0 else [(1, 0), (0, 0), (0, 1), (1, 1)])
            if franja: g.caja(s * w, 0.1, z0 + .10, s * (w + .0145), L - .1, z0 + .26, franja)
        g.caja(-.5, 1.0, .6, .5, 3.7, z0 - .1, "negro"); [g.caja(s * .55, .1, .82, s * .45, L - 1.2, z0, "negro") for s in (-1, 1)]; g.caja(-1.2, -.02, .42, 1.2, .1, .54, "raya_ama" if 0 else "acero_ama"); [g.caja(s * .7, .02, .5, s * .6, .1, z0, "negro") for s in (-1, 1)]
        g.caja(-.9, L + .0, z1 - 1.75, .9, L + .42, z1 - .35, "caja_t"); g.caja(-.7, L + .42, z1 - 1.6, .7, L + .43, z1 - .55, "plastico")
        return une([hornea(m, "_m", .04, 2), g.datos("_g")], f"caja_{marca}_{franja}")
    return una(("caja", marca, franja), hace)
def furgon(color="cab_bla"):
    """Camión rabón de reparto. Frente hacia +y, origen al centro de las puertas de atrás"""
    def hace():
        m = Malla(); g = Malla(); m.caja(-1.2, 0, 1.0, 1.2, 5.6, 3.5, "caja_t"); perfil_ancho(m, [(5.85, .55), (5.85, 2.55), (6.1, 2.72), (6.9, 2.70), (7.35, 2.45), (7.72, 1.55), (7.82, 1.35), (7.85, .55)], [1.08, 1.08, 1.0, .98, 1.0, 1.06, 1.08, 1.05], color, {4: "vidrio_auto"}); g.caja(-.45, .2, .62, .45, 7.4, .9, "negro")
        for s in (-1, 1): llanta(g, s * .95, 1.6, .44, .44, .50, s); llanta(g, s * .98, 6.75, .44, .44, .28, s); g.prisma([(6.2, 1.6), (7.35, 1.6), (7.05, 2.38), (6.2, 2.38)], "x", s * 1.0, s * 1.085, "vidrio_auto"); g.caja(s * .95, 7.7, .85, s * .6, 7.88, 1.08, "faro"); g.caja(s * 1.38, 7.2, 1.6, s * 1.2, 7.3, 2.2, "plastico"); g.caja(s * 1.2, .05, 1.0, s * 1.215, 5.55, 1.18, "cab_azul"); g.caja(s * 1.15, -.03, .8, s * .85, 0, .95, "calavera")
        for k in range(9): [g.caja(s * 1.2, .3 + .62 * k, 1.18, s * 1.212, .34 + .62 * k, 3.45, "caja_t") for s in (-1, 1)]
        g.caja(-.6, 7.8, .75, .6, 7.87, 1.2, "plastico"); g.caja(-1.05, 7.6, .4, 1.05, 7.92, .62, "plastico"); return une([hornea(m, "_m", .035, 2), g.datos("_g")], f"furgon_{color}")
    return una(("furgon", color), hace)
def montacargas(alto=0.12, carga=None):
    def hace():
        m = Malla(); g = Malla(); m.prisma([(-1.15, .35), (.80, .30), (.75, 1.15), (.55, 1.15), (.30, .72), (-.30, .72), (-.70, 1.12), (-1.2, 1.05)], "x", -.55, .55, "acero_ama"); m.caja(-.5, -1.05, .2, .5, .85, .45, "negro"); m.caja(-.53, -1.24, .42, .53, -.98, 1.0, "grafito")
        for s in (-1, 1): g.viga((s * .5, -.72, 1.1), (s * .46, -.5, 2.1), .06, .06, "negro"); g.viga((s * .5, .68, 1.1), (s * .46, .32, 2.1), .06, .06, "negro"); llanta(g, s * .52, .55, .28, .28, .2, s, "acero_ama"); llanta(g, s * .5, -.72, .23, .23, .18, s, "acero_ama"); g.caja(s * .36, .84, .1, s * .26, .98, 2.5, "negro"); g.caja(s * .40, -1.25, .85, s * .28, -1.27, .93, "calavera"); g.caja(s * .42, .7, 1.95, s * .30, .78, 2.05, "faro")
        for y in (-.5, -.3, -.1, .1, .3): g.caja(-.48, y, 2.08, .48, y + .05, 2.14, "negro")
        g.caja(-.24, -.35, .72, .24, .1, .84, "hule"); g.caja(-.24, -.42, .84, .24, -.32, 1.32, "hule"); g.cil((0, .42, 1.1), (0, .30, 1.28), .16, "plastico", 16); g.cil((0, .62, .8), (0, .40, 1.15), .025, "plastico", 8); g.cil((.3, -.6, 2.14), (.3, -.6, 2.26), .05, "ambar", 10)
        g.parte = 1; g.caja(-.45, .98, alto, .45, 1.04, alto + .5, "gris_m"); g.caja(-.45, 1.0, alto + .5, .45, 1.03, alto + 1.1, "gris_m"); [g.caja(s * .3, 1.0, alto, s * .18, 2.1, alto + .045, "gris_m") for s in (-1, 1)]; g.parte = 0; persona_en(g, 0, -.12, .42, 0, "chaleco2", "casco", sentada=True)
        r = [hornea(m, "_m", .03, 2), g.datos("_g")]
        if carga: t = Malla(); t.parte = 1; t.dentro(T(0, 1.62, alto + .045)); tarima_en(t, carga, 5); r.append(t.datos("_t"))
        return une(r, f"montacargas_{alto}_{carga}")
    return una(("mc", alto, carga), hace)

# ------------------------------------------------------------------ maquinaria de obra
def excavadora(giro=.5):
    def hace():
        m = Malla(); g = Malla()
        for s in (-1, 1):
            pf = [(-1.9, .42), (-1.72, .10), (-1.4, .0), (1.4, .0), (1.72, .10), (1.9, .42), (1.72, .78), (1.4, .90), (-1.4, .90), (-1.72, .78)]; m.prisma(pf[::-1] if s > 0 else pf[::-1], "x", min(s * .75, s * 1.3), max(s * .75, s * 1.3), "hule"); [g.caja(s * .73, -1.5 + .27 * i, -.02, s * 1.32, -1.38 + .27 * i, .02, "grafito") for i in range(12)]; [g.caja(s * .73, -1.5 + .27 * i, .88, s * 1.32, -1.38 + .27 * i, .93, "grafito") for i in range(12)]; [g.cil((s * 1.28, -1.2 + .6 * i, .3), (s * 1.33, -1.2 + .6 * i, .3), .2, "grafito", 14) for i in range(5)]
        m.caja(-.8, -1.0, .35, .8, 1.0, .85, "negro"); m.cil((0, 0, .85), (0, 0, 1.05), .7, "negro", 24); m.dentro(T(0, 0, 0, giro)); g.dentro(T(0, 0, 0, giro))
        m.prisma([(-2.3, 1.05), (1.25, 1.05), (1.25, 1.45), (.2, 1.95), (-2.1, 1.95), (-2.4, 1.6)][::-1], "x", -1.25, 1.25, "acero_ama"); m.caja(-1.25, -.15, 1.4, -.35, 1.5, 2.95, "acero_ama"); g.caja(-1.262, .02, 1.95, -1.25, 1.35, 2.8, "vidrio_auto"); g.caja(-1.15, 1.5, 1.6, -.45, 1.512, 2.8, "vidrio_auto"); g.caja(-.35, .1, 2.0, -.338, 1.35, 2.8, "vidrio_auto"); m.caja(-1.2, -2.42, 1.1, 1.2, -1.9, 1.85, "grafito"); g.cil((.6, -1.2, 1.95), (.6, -1.2, 2.5), .06, "negro", 10)
        a, b, c, d = Vector((.15, .9, 1.7)), Vector((.15, 2.9, 4.3)), Vector((.15, 5.3, 3.7)), Vector((.15, 5.9, 1.4)); m.viga(a, b, .36, .55, "acero_ama"); m.viga(b, c, .34, .48, "acero_ama"); m.viga(c + Vector((0, -.3, .25)), d, .28, .38, "acero_ama"); g.cil((.15, 1.5, 1.5), (.15, 3.2, 3.9), .07, "cromo", 10); g.cil((.15, 3.4, 4.8), (.15, 5.1, 4.1), .07, "cromo", 10)
        m.prisma([(5.35, 1.45), (6.15, 1.35), (6.35, .75), (5.95, .25), (5.35, .35), (5.1, .85)][::-1], "x", -.45, .75, "grafito"); [g.caja(-.4 + .28 * i, 5.0, .55, -.28 + .28 * i, 5.25, .7, "gris_m") for i in range(4)]; m.fuera(); g.fuera()
        return une([hornea(m, "_m", .035, 2), g.datos("_g")], "excavadora")
    return una(("exc", giro), hace)
def volteo(color="cab_bla"):
    def hace():
        m = Malla(); g = Malla(); perfil_ancho(m, [(5.35, .75), (5.35, 2.85), (5.6, 3.0), (6.6, 2.98), (7.1, 2.7), (7.35, 1.85), (7.4, .75)], [1.15, 1.15, 1.05, 1.03, 1.05, 1.12, 1.12], color, {3: "vidrio_auto", 4: "vidrio_auto"}); m.caja(-.45, .2, .75, .45, 7.2, 1.05, "negro")
        m.prisma([(-.1, 1.15), (5.0, 1.15), (5.15, 2.75), (5.9, 2.95), (5.9, 3.02), (5.0, 2.9), (-.35, 2.55)][::-1], "x", -1.25, 1.25, "acero_ama"); m.prisma([(.0, 2.3), (4.9, 2.6), (3.4, 3.15), (1.4, 3.0)][::-1], "x", -1.12, 1.12, "tierra"); [g.caja(s * 1.25, .5 + .9 * i, 1.2, s * 1.3, .62 + .9 * i, 2.62, "acero_ama") for s in (-1, 1) for i in range(5)]
        for s in (-1, 1): [llanta(g, s * .98, y, .52, .52, .58, s) for y in (1.1, 2.35)]; llanta(g, s * 1.02, 6.2, .52, .52, .32, s); g.prisma([(5.7, 1.85), (6.9, 1.85), (6.75, 2.65), (5.7, 2.65)], "x", s * 1.06, s * 1.135, "vidrio_auto"); g.caja(s * 1.0, 7.36, 1.0, s * .6, 7.44, 1.22, "faro"); g.caja(s * 1.45, 6.95, 1.9, s * 1.25, 7.05, 2.5, "plastico")
        g.caja(-.6, 7.36, .95, .6, 7.43, 1.5, "plastico"); g.caja(-1.1, 7.3, .5, 1.1, 7.5, .8, "plastico"); return une([hornea(m, "_m", .03, 2), g.datos("_g")], f"volteo_{color}")
    return una(("volteo", color), hace)
def rodillo():
    def hace():
        m = Malla(); g = Malla(); m.cil((-1.05, 1.9, .75), (1.05, 1.9, .75), .75, "gris_m", 40); [m.caja(s * 1.08, 1.0, .5, s * 1.25, 2.8, .95, "acero_ama") for s in (-1, 1)]; m.caja(-1.25, .85, .5, 1.25, 1.05, 1.0, "acero_ama"); m.prisma([(-2.4, .6), (.6, .6), (.7, 1.3), (-.6, 1.4), (-2.3, 1.65)][::-1], "x", -.95, .95, "acero_ama"); m.caja(-.85, -.7, 1.3, .85, .7, 1.5, "negro"); m.caja(-.95, -.8, 2.9, .95, .8, 3.0, "acero_ama"); [g.caja(a * .85, b * .7, 1.4, a * .78, b * .63, 2.9, "negro") for a in (-1, 1) for b in (-1, 1)]; g.caja(-.25, -.3, 1.5, .25, .15, 2.1, "hule")
        for s in (-1, 1): llanta(g, s * .85, -1.3, .68, .68, .5, s, "acero_ama")
        return une([hornea(m, "_m", .03, 2), g.datos("_g")], "rodillo")
    return una("rodillo", hace)

# ------------------------------------------------------------------ gente
def persona_en(m, x, y, z, rz, ropa="camisa_a", cabeza="casco", pantalon="mezclilla", piel="piel1", pose=0, sentada=False):
    """pose: 0 parada, 1 caminando, 2 con tableta, 3 trabajando con las manos"""
    m.dentro(T(x, y, z, rz)); h = .48 if sentada else .88
    if sentada: [m.cil((s * .10, 0, h), (s * .12, .42, h + .02), .085, pantalon, 8) or m.cil((s * .12, .42, h + .02), (s * .12, .46, .08), .065, pantalon, 8) or m.caja(s * .12 - .05, .40, 0, s * .12 + .05, .66, .09, "zapato") for s in (-1, 1)]
    else:
        for s in (-1, 1): a = (.20 * s if pose == 1 else .03 * s); m.parte = 1 if s < 0 else 3; m.cil((s * .095, 0, h), (s * .11, a * .55 + .02, h * .52), .088, pantalon, 8, r2=.068); m.parte += 1; m.cil((s * .11, a * .55 + .02, h * .52), (s * .115, a, .07), .066, pantalon, 8, r2=.050); m.caja(s * .115 - .05, a - .09, 0, s * .115 + .05, a + .18, .09, "zapato")
    m.parte = 0
    def el(z, a, b): return [(a * math.cos(2 * PI * i / 12), b * math.sin(2 * PI * i / 12), z) for i in range(12)]
    m.loft([el(h - .06, .165, .115), el(h + .10, .16, .11), el(h + .32, .195, .125), el(h + .48, .205, .115), el(h + .57, .13, .085), el(h + .60, .06, .055)], ropa)
    if ropa.startswith("chaleco"): m.loft([el(h + .16, .18, .126), el(h + .21, .184, .128)], "reflejante", tapas=False); m.loft([el(h + .33, .202, .131), el(h + .38, .206, .131)], "reflejante", tapas=False)
    br = "camisa_b" if ropa.startswith("chaleco") else ropa
    for s in (-1, 1):
        o = (s * .205, 0, h + .50); c = (s * .245, -.04 - (.10 * s if pose == 1 else 0), h + .24) if pose in (0, 1) else (s * .25, .06, h + .25); d = (s * .225, .05 - (.18 * s if pose == 1 else 0), h + .0) if pose in (0, 1) else (s * .13, .33, h + .30)
        if sentada: c, d = (s * .27, .10, h + .27), (s * .16, .38, h + .30)
        m.parte = 0 if sentada else 5 if s < 0 else 6; m.cil(o, c, .056, br, 8, r2=.046); m.cil(c, d, .044, br, 8, r2=.036); m.esfera(d, .045, piel, 8, 6)
    m.parte = 0
    if pose == 2: m.caja(-.14, .32, h + .27, .14, .34, h + .47, "plastico"); m.caja(-.12, .318, h + .29, .12, .321, h + .45, "pantalla")
    m.cil((0, 0, h + .57), (0, .01, h + .67), .052, piel, 8); m.esfera((0, .015, h + .765), .098, piel, 12, 8, 1.18)
    if cabeza == "pelo": m.esfera((0, -.008, h + .80), .106, "pelo", 12, 8, 1.05)
    elif cabeza: m.esfera((0, .0, h + .82), .128, cabeza, 14, 8, .92); m.cil((0, .03, h + .805), (0, .03, h + .82), .152, cabeza, 14)
    m.fuera()
def persona(**k):
    def hace(): m = Malla(); persona_en(m, 0, 0, 0, 0, **k); return m.datos("persona")
    return una(("p", tuple(sorted(k.items()))), hace)

# ------------------------------------------------------------------ mercancía
CARGAS = ["cajas", "cajas2", "emplaye", "tambos", "bultos", "cajas3", "contenedor", "emplaye2"]
def tarima_en(m, tipo, sem=0):
    r = random.Random(sem * 31 + CARGAS.index(tipo))
    for y in (-.5, 0, .46): m.caja(-.6, y, 0, .6, y + .045 + .05 * (y == 0), .09, "madera")
    for i in range(7): m.caja(-.6 + i * .18, -.5, .09, -.48 + i * .18, .5, .115, "madera")
    z = .115; H = r.uniform(1.0, 1.45)
    if tipo.startswith("cajas"):
        nx, ny, hz = {"cajas": (3, 2, .30), "cajas2": (2, 2, .42), "cajas3": (4, 3, .24)}[tipo]; nk = int(H / hz)
        for k in range(nk):
            for i in range(nx):
                for j in range(ny):
                    if k == nk - 1 and r.random() < .22: continue
                    a, b = 1.16 / nx, .98 / ny; x, y = -.58 + i * a, -.49 + j * b; o = r.uniform(-.008, .008); m.caja(x + .006 + o, y + .006, z + k * hz + .003, x + a - .006 + o, y + b - .006, z + (k + 1) * hz - .003, "carton")
                    if i == 0: m.caja(x + .004 + o, y + b * .3, z + k * hz + hz * .35, x + .007 + o, y + b * .62, z + k * hz + hz * .7, "etiqueta")
                    if j == 0: m.caja(x + a * .3 + o, y + .003, z + k * hz + hz * .35, x + a * .62 + o, y + .006, z + k * hz + hz * .7, "etiqueta")
    elif tipo.startswith("emplaye"): e = "emplaye" if tipo == "emplaye" else r.choice(["bulto_azul", "bulto_bla"]); m.caja(-.56, -.47, z, .56, .47, z + H, e); m.caja(-.565, -.2, z + H * .5, -.56, .1, z + H * .75, "etiqueta"); m.caja(-.2, -.475, z + H * .5, .1, -.47, z + H * .75, "etiqueta")
    elif tipo == "tambos":
        c = r.choice(["bulto_azul", "bulto_nar", "bulto_neg"])
        for x in (-.3, .3):
            for y in (-.25, .25): m.cil((x, y, z), (x, y, z + .88), .27, c, 20); m.cil((x, y, z + .28), (x, y, z + .31), .28, c, 20); m.cil((x, y, z + .57), (x, y, z + .60), .28, c, 20); m.cil((x, y, z + .88), (x, y, z + .885), .24, "gris_m", 20)
    elif tipo == "bultos":
        c = r.choice(["bulto_bla", "bulto_ama", "bulto_bla"])
        for k in range(int(H / .16)):
            for i in range(2):
                for j in range(3): x, y = -.29 + i * .58, -.32 + j * .32; m.esfera((x, y, z + .08 + k * .16), 1, c, 10, 6, 1) if 0 else m.caja(x - .27 + r.uniform(-.015, .015), y - .15, z + k * .16 + .01, x + .27, y + .15, z + k * .16 + .155, c)
    elif tipo == "contenedor":
        c = r.choice(["bulto_azul", "bulto_ver", "bulto_neg"]); m.caja(-.58, -.48, z, .58, .48, z + .95, c); m.caja(-.52, -.42, z + .93, .52, .42, z + .955, "bulto_neg"); [m.caja(-.6, -.5, z + q, .6, .5, z + q + .05, c) for q in (.2, .45, .7, .92)]
def tarima(tipo, sem=0):
    def hace(): m = Malla(); tarima_en(m, tipo, sem); return m.datos(f"tarima_{tipo}_{sem}")
    return una(("t", tipo, sem), hace)
def rack(niveles=4, largo=2.8, fondo=1.05, alto=1.72):
    """Módulo de rack: dos marcos azules y largueros naranjas (el segundo marco lo pone el siguiente módulo)"""
    def hace():
        m = Malla(); H = niveles * alto - .35
        for y in (0, fondo): m.caja(-.05, y - .04, 0, .05, y + .04, H, "acero_azul"); m.caja(-.09, y - .08, 0, .09, y + .08, .02, "acero_azul"); m.caja(-.10, y - .10, .0, -.055, y + .10, .42, "acero_ama")
        k = 0; z = .2
        while z < H - .6: m.viga((0, 0 if k % 2 else fondo, z), (0, fondo if k % 2 else 0, z + .62), .03, .03, "acero_azul"); z += .62; k += 1
        for n in range(1, niveles):
            z = n * alto
            for y in (0, fondo): m.caja(.05, y - .025, z - .12, largo - .05, y + .025, z, "acero_nar")
            for i in range(9): m.caja(.12 + i * .31, 0, z - .012, .17 + i * .31, fondo, z + .004, "galva")
        return m.datos("rack")
    return una(("rack", niveles, largo), hace)

# ------------------------------------------------------------------ manufactura
def robot(g1=.5, g2=-.7, giro=0):
    def hace():
        m = Malla(); c = "acero_ama"; m.cil((0, 0, 0), (0, 0, .35), .42, "grafito", 24); m.cil((0, 0, .35), (0, 0, .75), .34, c, 24, r2=.28); m.dentro(T(0, 0, .75, giro)); m.caja(-.24, -.2, -.02, .24, .24, .38, c)
        a = Vector((0, .05, .28)); b = a + Vector((0, math.sin(g1), math.cos(g1))) * 1.15; d = b + Vector((0, math.cos(g2), math.sin(g2))) * 1.15; e = d + Vector((0, .05, -.32))
        m.cil(a - Vector((.3, 0, 0)), a + Vector((.3, 0, 0)), .20, "grafito", 20); m.viga(a, b, .24, .28, c); m.cil(b - Vector((.24, 0, 0)), b + Vector((.24, 0, 0)), .18, "grafito", 20); m.viga(b, d, .19, .21, c); m.cil(d - Vector((.13, 0, 0)), d + Vector((.13, 0, 0)), .12, "grafito", 16); m.cil(d, e, .07, "aluminio", 12); m.caja(-.16, e.y - .10, e.z - .06, .16, e.y + .10, e.z, "grafito"); [m.caja(s * .15, e.y - .07, e.z - .22, s * .11, e.y + .07, e.z - .06, "aluminio") for s in (-1, 1)]
        m.cil(a + Vector((.13, -.15, .2)), b + Vector((.13, -.12, 0)), .03, "hule", 8); m.fuera(); return hornea(m, "robot", .025, 2)
    return una(("robot", g1, g2, giro), hace)
def maquina(v=0):
    def hace():
        m = Malla(); g = Malla(); c = ("lamina", "acero_azul", "gris_m")[v % 3]; m.caja(-1.6, -.9, .12, 1.6, .9, 2.15, "lamina"); m.caja(-1.62, -.92, .0, 1.62, .92, .14, "grafito"); m.caja(-1.62, -.93, .14, 1.62, .2, .55, c if v % 3 else "grafito"); g.caja(-.95, -.945, .75, .45, -.90, 1.85, "vidrio_auto"); g.caja(-1.0, -.95, .70, -.95, -.9, 1.9, "aluminio"); g.caja(.45, -.95, .70, .5, -.9, 1.9, "aluminio"); g.caja(-.30, -.97, .95, -.26, -.94, 1.6, "cromo")
        m.caja(.75, -1.12, 1.0, 1.35, -.92, 1.75, "grafito"); g.caja(.82, -1.125, 1.33, 1.28, -1.118, 1.68, "pantalla"); g.cil((1.4, .6, 2.15), (1.4, .6, 2.45), .035, "gris_m", 10); g.cil((1.4, .6, 2.45), (1.4, .6, 2.53), .045, "luz_verde", 10); g.cil((1.4, .6, 2.53), (1.4, .6, 2.61), .045, "ambar", 10); g.cil((1.4, .6, 2.61), (1.4, .6, 2.69), .045, "rojo", 10); m.caja(-1.2, .3, 2.15, -.2, .8, 2.42, "gris_m"); g.cil((.3, .4, 2.15), (.3, .4, 2.9), .12, "galva", 16)
        return une([hornea(m, "_m", .03, 2), g.datos("_g")], f"maquina{v}")
    return una(("maq", v), hace)
def banda(m, x0, y0, x1, y1, z=.82, ancho=.7):
    a, b = Vector((x0, y0, 0)), Vector((x1, y1, 0)); L = (b - a).length; m.dentro(T(x0, y0, 0, math.atan2(y1 - y0, x1 - x0)))
    m.caja(0, -ancho / 2, z - .03, L, ancho / 2, z, "hule"); [m.caja(0, s * ancho / 2, z - .14, L, s * (ancho / 2 + .05), z + .035, "acero_ama" if s < 0 else "acero_ama") for s in (-1, 1)]
    k = .4
    while k < L: [m.caja(k, s * ancho / 2, 0, k + .05, s * (ancho / 2 + .045), z - .1, "gris_m") for s in (-1, 1)]; m.caja(k, -ancho / 2, .25, k + .05, ancho / 2, .30, "gris_m"); k += 1.5
    k = .05
    while k < L: m.cil((k, -ancho / 2, z - .02), (k, ancho / 2, z - .02), .028, "aluminio", 8, tapas=False); k += .16
    m.fuera()

# ------------------------------------------------------------------ oficina
def escritorio(gente=None, sem=0):
    def hace():
        m = Malla(); m.caja(-.8, -.38, .72, .8, .38, .75, "mesa"); [m.caja(s * .76, -.36, 0, s * .72, .36, .72, "grafito") for s in (-1, 1)]; m.caja(-.7, .28, .40, .7, .30, .70, "grafito"); m.caja(-.32, .10, .98, .32, .125, 1.36, "plastico"); m.caja(-.30, .098, 1.0, .30, .101, 1.34, "pantalla"); m.caja(-.03, .12, .75, .03, .15, 1.0, "plastico"); m.caja(-.12, .06, .75, .12, .22, .76, "plastico"); m.caja(-.22, -.18, .75, .22, -.04, .765, "plastico"); m.caja(.45, -.1, .75, .66, .18, .79, "camisa_b"); m.cil((-.6, .1, .75), (-.6, .1, .84), .04, "casco_a", 10)
        m.dentro(T(0, -.72, 0, .15)); m.caja(-.23, -.22, .45, .23, .22, .53, "tela_g"); m.caja(-.21, -.27, .55, .21, -.21, 1.05, "tela_g"); m.cil((0, 0, .08), (0, 0, .45), .03, "aluminio", 8); [m.viga((0, 0, .08), (.28 * math.cos(q), .28 * math.sin(q), .05), .04, .03, "plastico") for q in (0, 1.257, 2.513, 3.77, 5.03)]; m.fuera()
        if gente: persona_en(m, 0, -.72, 0, 0, gente, "pelo", "caqui" if sem % 2 else "mezclilla", "piel1" if sem % 3 else "piel2", sentada=True)
        return m.datos("escritorio")
    return una(("esc", gente, sem), hace)

# ------------------------------------------------------------------ plantas: ramas y hojas sueltas
def arbol(sem=0, alto=7.0, hoja="hoja1", n=24000, tam=.125, copa=1.12):
    def hace():
        r = random.Random(sem); m = Malla(); pts = []
        def rama(p, d, l, rad, nv):
            q = p + d * l; m.cil(p, q, rad, "corteza", 9 if nv < 2 else 6, r2=rad * .72, tapas=False)
            if nv >= 4: pts.append(q); return
            if nv >= 2: pts.append(p + d * l * .6)
            for i in range(3 if nv < 3 else 2 + (r.random() < .6)):
                g = r.uniform(0, 2 * PI); a = r.uniform(.42, .85) if nv else r.uniform(.45, .8); u = d.orthogonal().normalized(); v = d.cross(u); e = (d * math.cos(a) + (u * math.cos(g) + v * math.sin(g)) * math.sin(a)).normalized(); e.z = e.z * .8 + .12; rama(q, e.normalized(), l * r.uniform(.62, .84) * (copa if nv == 0 else 1), rad * .66, nv + 1)
        rama(Vector((0, 0, 0)), Vector((r.uniform(-.06, .06), r.uniform(-.06, .06), 1)).normalized(), alto * .27, alto * .020, 0); c = sum(pts, Vector()) / len(pts); k = n // len(pts) + 1; V = []; F = []; rn = np.random.default_rng(sem); e = alto * .085
        for p in pts:
            d = rn.normal(size=(k, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; s = np.array(p) + d * (rn.random((k, 1)) ** .5) * e * np.array([1.15, 1.15, .85])
            for q in s:
                a = Vector(rn.normal(size=3)).normalized(); b = a.orthogonal().normalized(); z = a.cross(b); t = tam * rn.uniform(.7, 1.3); o = Vector(q); i = len(V); V += [o - b * t * .5, o + z * t * .26 + a * t * .05, o + b * t * .5, o - z * t * .26 + a * t * .05]; F.append((i, i + 1, i + 2, i + 3))
        m.malla(V, F, hoja, True); return m.datos(f"arbol_{sem}_{hoja}")
    return una(("arbol", sem, hoja, alto), hace)
def mata(tipo, sem=0):
    def hace():
        r = random.Random(sem); m = Malla()
        if tipo == "agave":
            for i in range(26): g = i * 2.399; e = .25 + .95 * (i / 26); l = r.uniform(.55, .75); d = Vector((math.cos(g) * math.cos(e), math.sin(g) * math.cos(e), math.sin(e))); s = Vector((-math.sin(g), math.cos(g), 0)); u = d.cross(s); p = Vector((0, 0, .05)); q = [p - s * .05, p + s * .05, p + d * l * .45 + s * .075 - u * .02, p + d * l + u * .03, p + d * l * .45 - s * .075 - u * .02]; m.malla(q, [(0, 1, 2, 4), (4, 2, 3)], "agave", True)
        elif tipo == "zacate":
            for i in range(130): g = r.uniform(0, 2 * PI); e = r.uniform(.7, 1.45); l = r.uniform(.5, 1.0); d = Vector((math.cos(g) * math.cos(e), math.sin(g) * math.cos(e), math.sin(e))); s = Vector((-math.sin(g), math.cos(g), 0)) * .012; p = Vector((r.uniform(-.1, .1), r.uniform(-.1, .1), 0)); a = p + d * l * .6; b = a + (d + Vector((math.cos(g), math.sin(g), -.6)) * .6) * l * .4; m.malla([p - s, p + s, a + s, a - s, b], [(0, 1, 2, 3), (3, 2, 4)], "zacate", True)
        else:
            rn = np.random.default_rng(sem); R = (.55, .55, .42) if tipo == "mata" else (.62, .32, .42)
            for i in range(900):
                d = rn.normal(size=3); d /= np.linalg.norm(d); d[2] = abs(d[2]) * 1.0; k = rn.uniform(.75, 1.05); o = Vector((d[0] * R[0] * k, d[1] * R[1] * k, .05 + d[2] * R[2] * 1.9 * k))
                if tipo == "seto": o = Vector((rn.uniform(-.62, .62), rn.uniform(-.32, .32), rn.uniform(.05, .85)))
                a = Vector(rn.normal(size=3) + d * 1.2).normalized(); b = a.orthogonal().normalized(); z = a.cross(b); t = rn.uniform(.06, .12); m.malla([o - b * t, o + z * t * .5, o + b * t, o - z * t * .5], [(0, 1, 2, 3)], "seto" if tipo == "seto" else "hoja2" if sem % 2 else "hoja1", True)
        return m.datos(f"{tipo}_{sem}")
    return una((tipo, sem), hace)
def maceta():
    def hace(): m = Malla(); m.prisma([(-.35, -.35), (.35, -.35), (.35, .35), (-.35, .35)], "z", 0, .6, "grafito"); m.caja(-.31, -.31, .58, .31, .31, .605, "tierra"); return hornea(m, "maceta", .03, 2)
    return una("maceta", hace)
