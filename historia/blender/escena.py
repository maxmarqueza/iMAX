# La nave completa: estructura, techo, muros, oficinas, andenes con rampa, interior y patio.
# Capas: terreno (tierra), suelo (pavimento, rampas, piso), estructura, muros, techo, interior, sitio (árboles, autos, gente), contexto (naves vecinas en blanco)
import math, random
from mathutils import Matrix, Vector
from base import *
import piezas as pz

W, D = 72.0, 42.0; ZV, ZR = 9.2, 12.2; AL0, AL1 = -3.2, 42.9; MARCOS = [.3, 14.0, 28.0, 41.7]; FONDO_F = 13.8; MOD = 12.0; HONDO = 1.2
R = random.Random(11)
def alto(x):
    """Altura del techo (cara de abajo de la lámina) en x"""
    q = x % 24; return ZV + (ZR - ZV) * (1 - abs(q - 12) / 12)
PEND = math.atan((ZR - ZV) / 12); LS = 12 / math.cos(PEND)

# ------------------------------------------------------------------ techo
NJ, AN = 40, (AL1 - AL0) / 40; NK = 3; LK = LS / NK
def hoja_techo(tipo):
    m = Malla(); a, l = AN / 2, LK / 2
    if tipo == "lam":
        m.caja(-l - .06, -a, 0, l, a, .035, "techo")
        for y in (-a, -a / 3, a / 3): m.caja(-l - .06, y - .018, .035, l, y + .018, .088, "techo")
    else:                                                               # tragaluz: marco levantado con vidrio
        for s in (-1, 1): m.caja(-l, s * (a - .07), 0, l, s * a, .20, "fascia"); m.caja(s * (l - .08), -a, 0, s * l, a, .20, "fascia")
        m.caja(-l + .06, -a + .05, .165, l - .06, a - .05, .185, "tragaluz"); m.caja(-.02, -a + .05, .15, .02, a - .05, .20, "fascia")
    return m.datos("hoja_" + tipo)
def m_techo(s, u, y, z=0.0):
    """Matriz sobre la pendiente s (0..5): u = distancia desde el lado izquierdo de la pendiente, y = fondo"""
    sube = s % 2 == 0; x0 = 12 * s; x = x0 + u * math.cos(PEND); h = (ZV if sube else ZR) + (1 if sube else -1) * u * math.sin(PEND); return T(x, y, h, 0, 0, -PEND if sube else PEND) @ T(0, 0, z)
def es_traga(s, k, j): return k == 1 and j % 8 in (3, 4) and 3 < j < 38
def techo():
    dl, dt = hoja_techo("lam"), hoja_techo("tra")
    for s in range(6):
        for k in range(NK):
            for j in range(NJ): t = es_traga(s, k, j); pon(dt if t else dl, "hoja", "techo", m_techo(s, (k + .5) * LK, AL0 + (j + .5) * AN), tipo="hoja", s=s, k=k, j=j)
        # remates al frente y atrás de cada pendiente, y alero
        for y, q in ((AL0 - .04, 0), (AL1 + .02, 1)):
            m = Malla(); m.caja(0, -.03, -.36, LS / 2, .03, .10, "fascia"); m.caja(0, -.05 if not q else -.03, .08, LS / 2, .03 if not q else .05, .11, "fascia")
            for k in range(2): pon(m if 0 else una_malla("remate%d" % q, m), "remate", "techo", m_techo(s, k * LS / 2, y), tipo="remate")
    m = Malla()
    for sg in (-1, 1): m.dentro(T(0, 0, ZR + .10, 0, 0, sg * PEND)); m.caja(0, -1.15, 0, sg * .42, 1.15, .02, "fascia"); m.caja(sg * .40, -1.15, -.03, sg * .43, 1.15, .02, "fascia"); m.fuera()
    dc = m.datos("caballete")
    m = Malla(); m.caja(-.34, -1.15, -.20, .34, 1.15, -.17, "galva"); [m.caja(sg * .34, -1.15, -.20, sg * .31, 1.15, .07, "galva") for sg in (-1, 1)]; dg = m.datos("canalon")
    for i in range(3):
        for j in range(20): pon(dc, "caballete", "techo", T(12 + 24 * i, AL0 + 1.15 + j * 2.305, 0), tipo="caballete")
    for x in (0, 24, 48, 72):
        for j in range(20): pon(dg, "canalon", "techo", T(x + (-.15 if x == 0 else .15 if x == 72 else 0), AL0 + 1.15 + j * 2.305, ZV + .07), tipo="canalon")
    # extractores eólicos en el caballete, equipos, paneles solares y línea de vida
    def turbina():
        m = Malla(); m.caja(-.36, -.36, -.12, .36, .36, .14, "galva"); m.cil((0, 0, .14), (0, 0, .34), .24, "galva", 20); [m.cil((0, 0, z), (0, 0, z + .03), r, "aluminio", 24) for z, r in ((.34, .27), (.84, .17))]
        for i in range(22):
            g = 2 * PI * i / 22; q = [(math.cos(g + t * .5) * r, math.sin(g + t * .5) * r, z) for t, r, z in ((0, .27, .36), (.3, .36, .50), (.6, .36, .66), (1, .19, .85))]; e = [(math.cos(g + .20 + t * .5) * r * .93, math.sin(g + .20 + t * .5) * r * .93, z) for t, r, z in ((0, .27, .36), (.3, .36, .50), (.6, .36, .66), (1, .19, .85))]; m.malla(q + e, [(a, a + 1, a + 5, a + 4) for a in range(3)], "aluminio", True)
        return m.datos("turbina")
    dtu = turbina()
    for i in range(3):
        for y in (3.4, 12.6, 21.8, 31.0, 40.2): pon(dtu, "turbina", "turbinas", T(12 + 24 * i, y, ZR + .14), tipo="turbina")
    m = Malla(); m.caja(-.99, -.56, .10, .99, .56, .135, "aluminio"); m.caja(-.965, -.535, .134, .965, .535, .139, "solar"); dso = m.datos("panel_solar"); m = Malla(); [m.caja(-2.1, s * .32 - .02, .06, 2.1, s * .32 + .02, .10, "aluminio") for s in (-1, 1)]; dri = m.datos("riel")
    for s in (2, 4):
        for u in (1.13, 2.99, 9.38, 11.24):
            for j in range(14, 32):
                if j != 23: pon(dso, "solar", "techo", m_techo(s, u, AL0 + (j + .5) * AN, .05) @ T(0, 0, 0, 0, 0, 0, (.90, .98, 1)), tipo="solar", s=s, k=0 if u < 5 else 2, j=j)
    m = Malla(); g = Malla(); m.caja(-1.1, -.75, .35, 1.1, .75, 1.35, "lamina"); m.caja(-1.2, -.85, .0, 1.2, .85, .35, "gris_m"); g.cil((-.45, 0, 1.35), (-.45, 0, 1.42), .38, "grafito", 24); g.cil((.45, 0, 1.35), (.45, 0, 1.42), .38, "grafito", 24); [g.caja(-1.0 + i * .12, -.76, .45, -.95 + i * .12, -.75, 1.25, "grafito") for i in range(17)]; g.cil((1.1, .3, .7), (1.7, .3, .7), .12, "galva", 14); g.cil((1.7, .3, .7), (1.7, .3, -.4), .12, "galva", 14)
    dhv = pz.une([pz.hornea(m, "_m", .03, 2), g.datos("_g")], "clima")
    for x, y in ((20.6, 6.5), (20.6, 9.6), (44.6, 7.0), (68.6, 7.6)): z = alto(x); pon(dhv, "clima", "techo", T(x, y, z + .12, PI / 2), tipo="equipo")
_um = {}
def una_malla(k, m):
    if k not in _um: _um[k] = m.datos(k)
    return _um[k]

# ------------------------------------------------------------------ estructura
def estructura():
    m = Malla(); H = ZV - .35
    def col(h): q = Malla(); q.perfil_i((0, 0, 0), (0, 0, h), .42, .30, "acero", .03, (0, 1, 0)); q.caja(-.32, -.32, 0, .32, .32, .04, "acero"); [q.cil((a * .24, b * .24, .04), (a * .24, b * .24, .10), .025, "galva", 8) for a in (-1, 1) for b in (-1, 1)]; return q.datos("columna")
    dc = col(H); dr = col(ZR - .3)
    for x in (0, 24, 48, 72):
        for y in MARCOS: pon(dc, "columna", "estructura", T(min(max(x, .28), W - .28), y, 0), tipo="columna")
    for x in (12, 36, 60): pon(dr, "columna", "estructura", T(x, MARCOS[3], 0), tipo="columna"); pon(dr, "columna", "estructura", T(x, MARCOS[0], 0), tipo="columna")
    # armadura de 24 m a dos aguas
    m = Malla(); zb = ZV - .55
    def tp(x): return ZV - .30 + (ZR - ZV) * (1 - abs(x) / 12)
    m.viga((-11.85, 0, tp(-11.85)), (0, 0, tp(0)), .16, .18, "acero"); m.viga((0, 0, tp(0)), (11.85, 0, tp(11.85)), .16, .18, "acero"); m.viga((-11.85, 0, zb), (11.85, 0, zb), .16, .16, "acero"); n = 12
    for i in range(n + 1):
        x = -11.7 + 23.4 * i / n; m.viga((x, 0, zb), (x, 0, tp(x)), .08, .08, "acero", (0, 1, 0))
        if i < n: a, b = x, x + 23.4 / n; m.viga((a, 0, zb if i < n / 2 else tp(a)), (b, 0, tp(b) if i < n / 2 else zb), .07, .07, "acero", (0, 1, 0))
    da = m.datos("armadura")
    for x in (12, 36, 60):
        for y in MARCOS[1:3]: pon(da, "armadura", "estructura", T(x, y, 0), tipo="armadura")
        for y in (MARCOS[0], MARCOS[3]): pon(da, "armadura", "estructura", T(x, y, 0), tipo="armadura")
    L = 13.7; q = Malla(); q.perfil_i((0, 0, 0), (0, L, 0), .45, .22, "acero", .025); dv = q.datos("trabe")
    for x in (.28, 24, 48, W - .28):
        for i in range(3): pon(dv, "trabe", "estructura", T(x, MARCOS[i], ZV - .55), tipo="trabe")
    # largueros en C, uno cada 1.55 m, y contravientos
    q = Malla(); q.caja(-.035, 0, -.20, -.025, L, 0, "acero"); q.caja(-.035, 0, -.01, .035, L, 0, "acero"); q.caja(-.035, 0, -.20, .035, L, -.19, "acero"); dl = q.datos("larguero"); q = Malla(); q.caja(-.035, 0, -.20, -.025, 3.4, 0, "acero"); q.caja(-.035, 0, -.01, .035, 3.4, 0, "acero"); q.caja(-.035, 0, -.20, .035, 3.4, -.19, "acero"); dv2 = q.datos("larguero_v")
    for s in range(6):
        for k in range(7):
            u = min(LS - .35, max(.35, k * LK / 2)); c = "estructura" if k in (2, 4) else "largueros"
            for i in range(3): pon(dl, "larguero", c, m_techo(s, u, MARCOS[i] + .02, -.01), tipo="larguero")
            pon(dv2, "larguero", c, m_techo(s, u, AL0 + .08, -.01), tipo="larguero")
    for s in range(6):
        for i in (0, 2):
            for a, b in ((.3, LS - .3), (LS - .3, .3)):
                p, r = m_techo(s, a, MARCOS[i], -.24).translation, m_techo(s, b, MARCOS[i + 1], -.24).translation; q = Malla(); q.cil(p, r, .016, "acero", 6); pon(q, "tirante", "largueros", tipo="tirante")
    # lámparas de nave (campanas LED)
    q = Malla(); q.cil((0, 0, .0), (0, 0, .10), .21, "grafito", 20); q.cil((0, 0, -.015), (0, 0, 0), .19, "led_nave", 20); q.cil((0, 0, .10), (0, 0, .75), .01, "negro", 6); dla = q.datos("campana")
    for x in range(3, 72, 6):
        for y in (17.5, 24.5, 31.5, 38.5): pon(dla, "campana", "estructura", T(x, y, ZV - 1.35), tipo="campana")

# ------------------------------------------------------------------ muros por piezas
def panel(m, x0, x1, z0, z1, mat, g=.20, hueco=None, tipo="ventana", dentro="muro_int", marco="negro"):
    """Muro en el plano xz con cara exterior en y = 0 (mira a -y). hueco = (a, b, c, d): ventana o puerta"""
    def caja(a, b, c, d):
        if b - a < .001 or d - c < .001: return
        m.caja(a, 0, c, b, g - .02, d, mat); m.caja(a, g - .02, c, b, g, d, dentro)
    if not hueco: caja(x0, x1, z0, z1); return
    a, b, c, d = hueco; caja(x0, a, z0, z1); caja(b, x1, z0, z1); caja(a, b, z0, c); caja(a, b, d, z1); f = .055
    for p, q, r, s in ((a, b, c, c + f), (a, b, d - f, d), (a, a + f, c, d), (b - f, b, c, d)): m.caja(p, .05, r, q, .14, s, marco)
    if tipo == "ventana":
        m.caja(a + f, .085, c + f, b - f, .095, d - f, "vidrio"); n = max(1, round((b - a) / .95)); [m.caja(a + (b - a) * i / n - .02, .06, c, a + (b - a) * i / n + .02, .13, d, marco) for i in range(1, n)]; m.caja(a - .06, -.05, c - .07, b + .06, .05, c, "guarnicion")
    elif tipo == "puerta": m.caja(a + f, .08, c, b - f, .12, d - f, marco); m.caja(b - .22, .04, 1.0, b - .14, .08, 1.12, "cromo"); m.caja(a + .25, .075, 1.3, b - .25, .08, 1.95, "vidrio_auto")
    elif tipo == "louver": [m.caja(a, .05, c + .09 * i, b, .10, c + .09 * i + .03, marco) for i in range(int((d - c) / .09))]
def lamina_v(m, x0, x1, za, zb0, zb1, mat="lamina"):
    """Tablero de lámina acanalada vertical; arriba sigue la pendiente (zb0 → zb1)"""
    n = max(2, round((x1 - x0) / .30)); a = (x1 - x0) / n; h = lambda x: zb0 + (zb1 - zb0) * (x - x0) / (x1 - x0); y0, y1 = 0.0, .045
    for i in range(n):
        x = x0 + i * a; p = [(x, y1), (x + a * .12, y1), (x + a * .24, y0), (x + a * .76, y0), (x + a * .88, y1), (x + a, y1)]
        for (xa, ya), (xb, yb) in zip(p, p[1:]): m.cara([(xa, ya, za), (xb, yb, za), (xb, yb, h(xb)), (xa, ya, h(xa))], mat)
    m.cara([(x1, .08, za), (x0, .08, za), (x0, .08, zb0), (x1, .08, zb1)], "muro_int"); m.caja(x0, .046, za, x1, .079, za + .02, "galva")
def muros():
    P = lambda m, n, M=None, **k: pon(m, n, "muros", M, **k)
    # ---- frente: módulos 1 a 5 (el 0 es el vestíbulo de vidrio). Tono de ladrillo alternado como en las naves de IMAX
    for i in range(1, 6):
        x = MOD * i; b1, b2 = ("ladrillo", "ladrillo2") if i % 2 else ("ladrillo2", "ladrillo"); X0, X1 = x + 6.05, x + 11.75; c = [X0, X0 + 1.35, X0 + 2.85, X0 + 4.35, X1]
        for k in range(4):                                                # planta baja, dos hiladas de piezas, y planta alta
            a, b = c[k], c[k + 1]; m = Malla(); h = None; t = "ventana"
            if k == 0: h, t = (a + .22, b - .13, 0, 2.35), "puerta"
            panel(m, a, b, 0, 2.5, b1, hueco=h, tipo=t); P(m, "muro", tipo="muro", nivel=0)
            m = Malla(); panel(m, a, b, 2.5, 4.15, b1, hueco=(a + .15, b - .15, 2.75, 3.35) if k in (1, 2, 3) else None); P(m, "muro", tipo="muro", nivel=1)
            m = Malla(); panel(m, a, b, 4.15, 6.8, b2 if 0 else b1, hueco=(a + .12, b - .12, 4.75, 6.25) if k in (1, 2) else None); P(m, "muro", tipo="muro", nivel=2)
        c = [x + .25, x + 1.7, x + 3.15, x + 4.6, x + 6.05]
        for k in range(4): m = Malla(); panel(m, c[k], c[k + 1], 4.85, 6.8, b1, hueco=(c[k] + .12, c[k + 1] - .12, 5.45, 6.05) if k in (1, 2) else None); m.caja(c[k], -.03, 4.6, c[k + 1], .22, 4.86, "acero"); P(m, "muro", tipo="muro", nivel=2)
        m = Malla(); m.caja(X1, 0, 0, X1 + .30, .2, 6.8, b1); m.caja(x + .0, 0, 0, x + .25, .2, 6.8, b1) if 0 else None; P(m, "muro", tipo="muro", nivel=1)
        # placa con el número, lámpara de muro, marquesina de puerta y pendiente de los avisos
        m = Malla(); m.caja(X0 + 1.75, -.03, 3.45, X0 + 2.45, 0, 3.95, "azul_i"); numero(m, i, X0 + 2.1, -.032, 3.50, .40, "camisa_b"); m.caja(X0 - .0, -.9, 2.55, X0 + 1.5, 0, 2.63, "negro"); m.caja(X0 + .1, -.8, 2.535, X0 + 1.4, -.1, 2.55, "led"); m.caja(X0 + 4.9, -.28, 4.25, X0 + 5.3, 0, 4.36, "negro"); m.caja(X0 + 4.92, -.27, 4.235, X0 + 5.28, -.05, 4.25, "led_calle"); P(m, "detalle", tipo="muro", nivel=1)
        m = Malla(); m.caja(x + 5.62 + .55, -.14, 2.75, x + 5.62 + .83, 0, 3.35, "negro"); [m.cil((x + 6.31, -.14, z), (x + 6.31, -.165, z), .095, c, 16) for z, c in ((3.20, "luz_roja_a"), (2.92, "luz_verde_a"))]; P(m, "semaforo", tipo="muro", nivel=1)
    # columnas blancas al frente
    for i in range(1, 7):
        x = min(MOD * i, W - .15); m = Malla(); m.caja(x - .24, -.34, 0, x + .24, .08, alto(x - .001) - .25, "acero"); m.caja(x - .26, -.36, 0, x + .26, .10, .9, "acero_ama"); [m.caja(x - .265, -.365, .12 + .26 * q, x + .265, .105, .25 + .26 * q, "negro") for q in range(3)]; P(m, "columna_f", tipo="columna_f")
    # franja de lámina blanca hasta el techo
    n = 50; a = (W - 12) / n
    for k in range(n): x0 = 12 + a * k; m = Malla(); m.dentro(T(0, -.02, 0)); lamina_v(m, x0, x0 + a, 6.8, alto(x0 + 1e-4), alto(x0 + a - 1e-4)); m.caja(x0, -.05, 6.76, x0 + a, .1, 6.84, "fascia"); P(m, "lamina", tipo="lamina", cara="f")
    # ---- costado izquierdo (x = 0, mira a -x): ladrillo abajo, lámina arriba, logo
    G = lambda y: T(0, y, 0, -PI / 2)                                      # local x → -y
    n = 24; a = (D - FONDO_F) / n
    for k in range(n):
        y1 = D - a * k; hu = None; t = "ventana"
        if k == 17: hu, t = (.12, a - .02, 0, 2.3), "puerta"
        m = Malla(); panel(m, 0, a, 0, 2.7, "ladrillo", hueco=hu, tipo=t); P(m, "muro", G(y1), tipo="muro", nivel=0, cara="i")
        for q, (za, zb) in enumerate(((2.7, 5.9), (5.9, ZV))): m = Malla(); m.dentro(T(0, -.02, 0)); lamina_v(m, 0, a, za, zb, zb); P(m, "lamina", G(y1), tipo="lamina", cara="i", nivel=q)
    m = Malla(); m.caja(0, -.05, 2.66, D - FONDO_F, .1, 2.74, "fascia"); P(m, "detalle", G(D), tipo="muro", nivel=1)
    for y in (D - .1, 28, FONDO_F + .15): m = Malla(); m.caja(-.30, y - .16, 0, .05, y + .16, ZV - .1, "acero"); m.cil((-.42, y + .34, .25), (-.42, y + .34, ZV - .1), .075, "fascia", 12); m.cil((-.42, y + .34, .25), (-.62, y + .34, .08), .075, "fascia", 12); P(m, "columna_f", tipo="columna_f")
    m = Malla(); w = 11.0; h = w * 132 / 372; y0 = 27.0; m.cara([(-.09, y0, 3.55), (-.09, y0 - w, 3.55), (-.09, y0 - w, 3.55 + h), (-.09, y0, 3.55 + h)], "logo", uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); P(m, "logo", tipo="logo")
    m = Malla(); [(m.caja(-.55, y - .05, ZV - .75, 0, y + .05, ZV - .69, "negro"), m.caja(-.62, y - .22, ZV - .85, -.34, y + .22, ZV - .75, "negro"), m.caja(-.60, y - .20, ZV - .862, -.36, y + .20, ZV - .85, "led_logo")) for y in (18.2, 21.4, 24.6, 33, 39)]; m.caja(-1.1, 19.6, 2.42, 0, 21.3, 2.50, "negro"); P(m, "detalle", tipo="lamina", cara="i", nivel=1)
    # ---- fondo y costado derecho: por dentro se ven con sus largueros de muro (se quedan puestos cuando el techo se abre)
    m = Malla(); n = 60; a = W / n
    for k in range(n): x0 = a * k; m.dentro(T(W, D, 0, PI)); xa, xb = W - x0, W - x0 - a; lamina_v(m, x0, x0 + a, 0, alto(xa - 1e-4), alto(xb + 1e-4)); m.fuera()
    for z in (1.6, 3.4, 5.2, 7.0, 8.6): m.caja(.2, D - .22, z, W - .2, D - .10, z + .07, "acero")
    pon(m, "muro_fondo", "fondo", tipo="fondo")
    m = Malla(); n = 35; a = D / n
    for k in range(n): m.dentro(T(W, a * k, 0, PI / 2)); lamina_v(m, 0, a, 0, ZV, ZV); m.fuera()
    for z in (1.6, 3.4, 5.2, 7.0, 8.6): m.caja(W - .22, FONDO_F, z, W - .10, D - .2, z + .07, "acero")
    pon(m, "muro_der", "fondo", tipo="fondo")
_DIG = {"0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg"}
def numero(m, n, x, y, z, h, mat):
    w = h * .5; t = h * .15; s = {"a": (0, h - t, w, h), "b": (w - t, h / 2, w, h), "c": (w - t, 0, w, h / 2), "d": (0, 0, w, t), "e": (0, 0, t, h / 2), "f": (0, h / 2, t, h), "g": (0, h / 2 - t / 2, w, h / 2 + t / 2)}; q = str(n); x -= (len(q) * (w + t) - t) / 2
    for d in q:
        for c in _DIG[d]: a = s[c]; m.caja(x + a[0], y - .008, z + a[1], x + a[2], y, z + a[3], mat)
        x += w + t

# ------------------------------------------------------------------ vestíbulo y oficinas de vidrio en la esquina
def vestibulo():
    P = lambda m, n, **k: pon(m, n, "muros", None, **k); I = lambda m, n, **k: pon(m, n, "interior", None, **k); x0, x1, y0, y1, H = -.35, 12.0, -2.4, FONDO_F, 7.7; e = 3.75
    s = Malla(); s.caja(x0, y0, 0, x1, y1, .06, "concreto"); pon(s, "losa_v", "suelo", tipo="losa")
    m = Malla(); m.caja(x0 + .1, y0 + .1, e, x1, y1, e + .28, "concreto"); m.caja(x0 + .1, y0 + .1, e + .28, x1, y1, e + .30, "alfombra"); m.caja(x0 + .3, y0 + .3, e - .06, x1, y1, e - .02, "muro_int"); I(m, "entrepiso", tipo="losa2")
    # cancelería: piezas de 1.54 m
    n = 8; a = (x1 - x0) / n
    def vid(m, w, z0, z1, puerta=False):
        m.caja(0, .03, z0, w, .045, z1, "vidrio_claro"); m.caja(-.03, -.03, z0, .03, .10, z1, "negro"); m.caja(0, -.03, z1 - .07, w, .10, z1, "negro"); m.caja(0, -.03, z0, w, .10, z0 + .07, "negro")
        if puerta: m.caja(w / 2 - .02, -.02, z0, w / 2 + .02, .09, 2.5, "negro"); m.caja(0, -.03, 2.45, w, .1, 2.52, "negro"); [m.caja(w / 2 + s * .10 - .015, -.08, .9, w / 2 + s * .10 + .015, -.05, 1.6, "cromo") for s in (-1, 1)]
        else: m.caja(0, -.02, (z0 + z1) / 2 + .5, w, .09, (z0 + z1) / 2 + .54, "negro")
    for k in range(n):
        for q, (za, zb) in enumerate(((.06, e - .04), (e + .28, H))): m = Malla(); m.dentro(T(x0 + a * k, y0, 0)); vid(m, a, za, zb, q == 0 and k in (3, 4)); P(m, "cancel", tipo="cancel", nivel=q)
    n = 10; b = (y1 - y0) / n
    for k in range(n):
        for q, (za, zb) in enumerate(((.06, e - .04), (e + .28, H))): m = Malla(); m.dentro(T(x0, y1 - b * k, 0, -PI / 2)); vid(m, b, za, zb); P(m, "cancel", tipo="cancel", nivel=q, cara="i")
    m = Malla(); m.caja(x0 - .06, y0 - .06, e - .06, x1, y0 + .12, e + .30, "grafito"); m.caja(x0 - .06, y0, e - .06, x0 + .12, y1, e + .30, "grafito"); m.caja(x0 - .10, y0 - .10, H - .02, x1, y0 + .16, H + .38, "grafito"); m.caja(x0 - .10, y0, H - .02, x0 + .16, y1, H + .38, "grafito"); m.caja(x0 - .06, y0 - .06, 0, x0 + .06, y0 + .06, H, "negro"); P(m, "faja", tipo="muro", nivel=2)
    # lámina blanca que remata contra el techo (frente retranqueado y costado)
    n = 10; a = 12 / n
    for k in range(n): m = Malla(); m.dentro(T(0, -.02, 0)); lamina_v(m, a * k, a * k + a, H + .2, alto(a * k + 1e-4), alto(a * k + a - 1e-4)); P(m, "lamina", tipo="lamina", cara="f")
    n = 14; a = y1 / n
    for k in range(n): m = Malla(); m.dentro(T(0, y1 - a * k, 0, -PI / 2)); lamina_v(m, 0, a, H + .2, ZV, ZV); P(m, "lamina", tipo="lamina", cara="i", nivel=1)
    m = Malla(); m.caja(x0, y0, H - .02, x1, .1, H + .16, "concreto"); [m.caja(x0 + .5 + 1.5 * i, y0 + .4, H - .10, x0 + 1.4 + 1.5 * i, -.4, H - .04, "led") for i in range(8)]; P(m, "volado", tipo="muro", nivel=2)
    # marquesina de acceso con plafón de madera
    c = x0 + (x1 - x0) / 2; m = Malla(); m.caja(c - 2.6, y0 - 2.6, 2.95, c + 2.6, y0 - .05, 3.15, "negro"); m.caja(c - 2.5, y0 - 2.5, 2.92, c + 2.5, y0 - .1, 2.95, "deck"); [m.caja(c - 2.0 + 1.0 * i, y0 - 1.5, 2.905, c - 1.85 + 1.0 * i, y0 - 1.35, 2.92, "led") for i in range(5)]; [m.cil((c + s * 2.3, y0 - .1, 5.2), (c + s * 2.3, y0 - 2.3, 3.15), .02, "negro", 6) for s in (-1, 1)]; P(m, "marquesina", tipo="muro", nivel=1)
    # adentro: recepción, sala, escalera, luces, oficinas arriba con gente
    m = Malla(); m.caja(3.2, 4.2, .06, 6.6, 4.9, 1.15, "deck"); m.caja(3.1, 4.1, 1.15, 6.7, 5.0, 1.20, "mesa"); m.caja(1.2, 9.6, .06, 11.8, 9.75, e - .06, "muro_int"); m.caja(1.8, 9.52, 1.4, 5.3, 9.6, 2.64, "logo") if 0 else None
    m.cara([(3.0, 9.58, 1.5), (6.8, 9.58, 1.5), (6.8, 9.58, 2.85), (3.0, 9.58, 2.85)], "logo", uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
    for (x, y, r) in ((1.5, .2, 0), (1.5, 2.6, PI), (9.6, 1.0, PI / 2)): m.dentro(T(x, y, .06, r)); m.caja(-1.0, -.4, 0, 1.0, .4, .42, "tela_g"); m.caja(-1.0, .22, .42, 1.0, .42, .85, "tela_g"); [m.caja(s * 1.0, -.4, 0, s * .82, .42, .62, "tela_g") for s in (-1, 1)]; m.fuera()
    m.caja(.9, 1.1, .06, 2.1, 1.7, .40, "tabla"); [m.caja(9.0, 5.2 + .30 * i, .06 + .235 * i, 10.4, 5.5 + .30 * i, .13 + .235 * i, "tabla") for i in range(15)]; [m.caja(xx, 5.2, .06, xx + .05, 5.3, 1.0, "negro") for xx in (8.95, 10.4)]
    for i in range(8):
        for j in range(4): m.caja(.6 + 1.42 * i, -1.4 + 2.9 * j, e - .075, 1.5 + 1.42 * i, -1.25 + 2.9 * j, e - .06, "led")
    I(m, "recepcion", tipo="mueble")
    m = Malla(); z = e + .30; m.caja(x0 + 7.0, 5.0, z, x0 + 7.05, y1 - .2, z + 2.7, "vidrio_claro"); m.caja(x0 + 7.0, 5.0, z, x1, 5.05, z + 2.7, "vidrio_claro"); [m.caja(x0 + 6.98, 5 + 1.45 * i, z, x0 + 7.07, 5.06 + 1.45 * i, z + 2.75, "negro") for i in range(7)]; [m.caja(x0 + 7 + 1.33 * i, 4.98, z, x0 + 7.06 + 1.33 * i, 5.07, z + 2.75, "negro") for i in range(5)]; m.caja(8.0, 7.2, z + .70, 10.8, 8.5, z + .75, "tabla"); m.caja(8.8, 7.7, z, 10.0, 8.0, z + .7, "negro"); m.caja(8.0, 11.0, z + .70, 10.8, 12.2, z + .75, "tabla"); m.caja(8.8, 11.5, z, 10.0, 11.7, z + .7, "negro"); m.caja(11.6, 7.2, z + 1.0, 11.65, 8.6, z + 1.9, "pantalla")
    for yy in (7.85, 11.6):
        for s in (-1, 1):
            for k in range(3): m.caja(8.2 + k * .9, yy + s * 1.0 - .22, z + .42, 8.65 + k * .9, yy + s * 1.0 + .22, z + .48, "tela_a" if (k + s) % 3 == 0 else "tela_g"); m.caja(8.2 + k * .9, yy + s * 1.2 - .02, z + .48, 8.65 + k * .9, yy + s * 1.2 + .02, z + .95, "tela_a" if (k + s) % 3 == 0 else "tela_g")
    I(m, "sala", tipo="mueble")
    for i, (x, y, r, g) in enumerate(((1.0, -.9, 0, "camisa_b"), (3.0, -.9, 0, None), (5.0, -.9, 0, "camisa_a"), (7.6, -.9, 0, "camisa_g"), (9.8, -.9, 0, "camisa_b"), (1.2, 2.4, PI / 2, "camisa_a"), (1.2, 4.6, PI / 2, None), (1.2, 6.8, PI / 2, "camisa_b"), (1.2, 9.0, PI / 2, "camisa_g"), (4.2, 3.2, -PI / 2, "camisa_g"), (4.2, 5.4, -PI / 2, "camisa_a"), (4.2, 7.6, -PI / 2, None), (4.2, 9.8, -PI / 2, "camisa_b"))): pon(pz.escritorio(g, i), "escritorio", "interior", T(x, y, z, r), tipo="mueble")
    for x, y, zz, r, k in ((4.9, 5.6, .06, PI, dict(ropa="camisa_b", cabeza="pelo", pose=2, pantalon="caqui")), (5.6, 2.6, .06, 0, dict(ropa="camisa_a", cabeza="pelo", pose=1)), (7.0, 1.8, .06, 2, dict(ropa="camisa_g", cabeza="pelo")), (6.5, 1.0, z, 1.2, dict(ropa="camisa_b", cabeza="pelo", pose=1, pantalon="caqui")), (9.2, 9.0, z, 3.0, dict(ropa="camisa_a", cabeza="pelo", pose=2))): pon(pz.persona(**k), "persona", "interior", T(x, y, zz, r), tipo="gente")
    for x, y, zz in ((.4, -1.6, .06), (11.2, -1.5, .06), (.5, 11.8, .06), (6.0, 12.6, z), (.4, 12.8, z)): pon(pz.maceta(), "maceta", "interior", T(x, y, zz), tipo="mueble"); pon(pz.mata("zacate" if x < 1 else "mata", int(x)), "planta", "interior", T(x, y, zz + .6, s=1.0), tipo="mueble")
# oficinas de planta alta sobre los bloques de ladrillo, y cocheras con rampa
def frente_interior():
    for i in range(1, 6):
        x = MOD * i; X0, X1 = x + 6.05, x + 12.05; b = "ladrillo2" if i % 2 else "ladrillo"; e = 3.75; m = Malla()
        m.caja(X0, .2, e - .3, X1, FONDO_F, e, "concreto"); m.caja(X0, .2, e, X1, FONDO_F, e + .015, "alfombra"); m.caja(X0, .2, 0, X0 + .18, FONDO_F, 6.4, "muro_int"); m.caja(X0 - .02, .2, 0, X0, FONDO_F, 6.4, b); m.caja(X1 - .2, .2, 0, X1 - .02, FONDO_F, 6.4, "muro_int"); m.caja(X1 - .02, .2, -.05, X1, FONDO_F, 6.4, b)
        m.caja(X0, FONDO_F - .15, 0, X1, FONDO_F, 4.6, "muro_int"); m.caja(X0, FONDO_F - .10, 4.6, X1, FONDO_F - .08, 6.2, "vidrio_claro"); m.caja(X0, FONDO_F - .15, 6.2, X1, FONDO_F, 6.4, "acero"); [m.caja(X0 + 1.5 * k, FONDO_F - .14, 4.6, X0 + 1.5 * k + .05, FONDO_F - .02, 6.2, "negro") for k in range(1, 4)]; m.caja(X0 + .18, 7.6, e, X1 - .2, 7.7, 6.0, "muro_int"); m.caja(X0 + 3.2, 7.55, e, X0 + 4.1, 7.75, e + 2.1, "deck")
        [m.caja(X0 + 1.2 + 2.2 * a, 1.6 + 2.6 * c, 5.9, X0 + 2.4 + 2.2 * a, 1.75 + 2.6 * c, 5.95, "led_f") for a in range(2) for c in range(5)]; pon(m, "bloque", "interior", tipo="bloque")
        gente = ["camisa_b", None, "camisa_a", "camisa_g", "camisa_b", None]; k = 0
        for yy in (2.0, 4.4, 9.4, 11.6):
            for xx in (X0 + 1.5, X0 + 4.2): pon(pz.escritorio(gente[(k + i) % 6], k % 4), "escritorio", "interior", T(xx, yy, e + .02, 0 if yy < 7 else PI), tipo="mueble"); k += 1
        # cochera: muros, cortina interior, topes, luces
        a, c = x + .25, x + 6.03; m = Malla(); m.caja(a - .2, .2, 0, a, FONDO_F, 4.9, b); m.caja(a - .2, .2, 4.9, a, FONDO_F, 6.4, b) if i == 1 else None; m.caja(a, FONDO_F - .2, 4.2, c, FONDO_F, 6.4, "muro_int"); m.caja(a, FONDO_F - .22, -HONDO, a + .9, FONDO_F, 4.2, b); m.caja(c - .9, FONDO_F - .22, -HONDO, c, FONDO_F, 4.2, b); m.caja(a + .9, FONDO_F - .22, -HONDO, c - .9, FONDO_F, -.02, "concreto_osc")
        ab = i in (1, 2, 4); z = 3.55 if ab else 0
        for q in range(int((4.2 - z) / .13)): m.caja(a + .9, FONDO_F - .16, z + .13 * q, c - .9, FONDO_F - .12, z + .13 * q + .12, "cortina")
        m.caja(a + .7, FONDO_F - .5, 4.05, c - .7, FONDO_F - .05, 4.5, "galva"); [m.caja(q, FONDO_F - .42, -.75, q + .28, FONDO_F - .2, -.12, "hule") for q in (a + 1.0, c - 1.28)]; [m.caja(q, FONDO_F - .30, 0, q + .16, FONDO_F - .2, 3.6, "raya_ama" if 0 else "acero_ama") for q in (a + .72, c - .88)]; m.caja(a + 1.3, FONDO_F - .5, -.05, c - 1.3, FONDO_F + 1.6, .015, "galva"); [m.caja(a + .1, y, 4.3, a + .22, y + 1.2, 4.38, "led") for y in (2, 5.5, 9)]; [m.caja(c - .22, y, 4.3, c - .1, y + 1.2, 4.38, "led") for y in (2, 5.5, 9)]
        pon(m, "cochera", "interior", tipo="bloque")

# ------------------------------------------------------------------ interior: manufactura (izquierda), almacén (centro) y embarques (derecha)
def interior():
    I = lambda d, n, M, **k: pon(d, n, "interior", M, **k); r = random.Random(4)
    tar = [pz.tarima(t, s) for t in pz.CARGAS for s in range(4)]
    # ---- almacén: racks de frente a fondo con pasillos
    rk = pz.rack(4, 2.8); m = Malla(); H = 4 * 1.72 - .35
    for y in (0, 1.05): m.caja(-.05, y - .04, 0, .05, y + .04, H, "acero_azul")
    z, k = .2, 0
    while z < H - .6: m.viga((0, 0 if k % 2 else 1.05, z), (0, 1.05 if k % 2 else 0, z + .62), .03, .03, "acero_azul"); z += .62; k += 1
    fin = m.datos("rack_fin")
    for x0 in (26.0, 30.3, 31.45, 35.75, 36.9, 41.2, 42.35, 46.65):
        for b in range(8):
            y = 18.9 + 2.8 * b; I(rk, "rack", T(x0 + 1.05 - .525 + .525, y, 0, PI / 2), tipo="rack")
            for n in range(4):
                for q in (0, 1):
                    if r.random() < (.10 if n else .16): continue
                    I(r.choice(tar), "tarima", T(x0 + .525 + r.uniform(-.03, .03), y + .72 + q * 1.36, n * 1.72 + .006, r.choice((0, PI)) + r.uniform(-.02, .02)), tipo="tarima")
        I(fin, "rack", T(x0 + 1.05, 18.9 + 2.8 * 8, 0, PI / 2), tipo="rack")
    # ---- manufactura: celda de robots, línea con banda, máquinas y mesas
    for i, (x, y) in enumerate(((3.2, 37.8), (7.4, 37.8), (11.6, 37.8), (15.8, 37.8), (20.0, 37.8))): I(pz.maquina(i), "maquina", T(x, y, 0), tipo="maquina")
    m = Malla(); pz.banda(m, 2.2, 28.6, 21.6, 28.6); pz.banda(m, 2.2, 20.6, 21.6, 20.6); pz.banda(m, 21.9, 20.2, 21.9, 29.0, .82); I(m, "bandas", None, tipo="maquina"); m = Malla()
    for k, (yy, n) in enumerate(((28.6, 9), (20.6, 8))):
        for i in range(n): x = 3.0 + i * 2.1 + r.uniform(-.3, .3); c = r.choice(("carton", "bulto_azul", "acero", "bulto_nar")); w = r.uniform(.22, .30); m.caja(x - w, yy - .22, .825, x + w, yy + .22, .825 + r.uniform(.22, .42), c)
    pon(m, "piezas", "cajas", None, tipo="cajas")
    for i, (x, y, g, a, b) in enumerate(((5.6, 30.4, PI, .5, -.55), (10.4, 30.4, PI + .5, .25, -.75), (15.2, 30.4, PI - .4, .6, -.45), (5.6, 26.8, 0, .35, -.65), (10.4, 26.8, .5, .55, -.5), (15.2, 26.8, -.3, .2, -.8))): pon(pz.robot(a, b, g), "robot", "robots", T(x, y, 0), tipo="robot")
    m = Malla()                                                            # reja amarilla de la celda, tableros, estantes de herramienta
    for (xa, ya, xb, yb) in ((3.6, 32.0, 17.2, 32.0), (3.6, 25.2, 17.2, 25.2), (17.2, 25.2, 17.2, 27.9), (17.2, 29.3, 17.2, 32.0), (3.6, 25.2, 3.6, 27.9), (3.6, 29.3, 3.6, 32.0)):
        L = math.hypot(xb - xa, yb - ya); n = max(1, round(L / 1.7)); d = Vector((xb - xa, yb - ya, 0)) / n
        for i in range(n + 1): p = Vector((xa, ya, 0)) + d * i; m.caja(p.x - .03, p.y - .03, 0, p.x + .03, p.y + .03, 1.9, "acero_ama")
        for z in (.15, 1.0, 1.85): m.viga((xa, ya, z), (xb, yb, z), .035, .035, "acero_ama")
        nn = int(L / .16)
        for i in range(nn): p = Vector((xa, ya, 0)).lerp(Vector((xb, yb, 0)), (i + .5) / nn); m.caja(p.x - .006, p.y - .006, .15, p.x + .006, p.y + .006, 1.85, "negro")
    for i in range(6): x = 2.6 + 3.3 * i; m.caja(x, 23.0, .0, x + 2.2, 23.75, .04, "hule"); m.caja(x, 23.9, .86, x + 2.2, 24.6, .91, "tabla"); [m.caja(x + a, 24.0 + b, 0, x + a + .06, 24.06 + b, .86, "gris_m") for a in (.02, 2.12) for b in (0, .45)]; m.caja(x, 24.56, .91, x + 2.2, 24.6, 1.75, "gris_m"); m.caja(x + .2, 24.5, 1.1, x + .8, 24.56, 1.5, "bulto_azul"); m.caja(x + 1.1, 24.1, .91, x + 1.5, 24.4, 1.15, "bulto_nar"); m.caja(x + .3, 24.05, .91, x + .7, 24.35, 1.05, "acero"); m.caja(x, 24.2, 2.05, x + 2.2, 24.3, 2.10, "led_f"); [m.caja(x + a, 24.5, 1.75, x + a + .04, 24.56, 2.1, "gris_m") for a in (0, 2.16)]
    for i in range(4): x = 2.4 + 5.2 * i; m.caja(x, 41.0, .1, x + 1.3, 41.6, 2.2, "gris_m"); m.caja(x + 1.4, 41.0, .1, x + 2.4, 41.6, 2.2, "gris_m"); m.caja(x + .55, 40.98, 1.2, x + .75, 41.0, 1.5, "raya_ama" if 0 else "acero_ama")
    m.cil((1.2, 40.6, .1), (1.2, 40.6, 2.6), .55, "acero_azul", 24); m.cil((1.2, 40.6, 2.6), (1.2, 40.6, 2.8), .4, "acero_azul", 24)
    I(m, "celda", None, tipo="maquina")
    # ---- embarques: carriles con mercancía, banda clasificadora, empaque
    m = Malla(); pz.banda(m, 50.2, 36.6, 70.6, 36.6); pz.banda(m, 50.2, 32.0, 70.6, 32.0); [pz.banda(m, 52.4 + 4.4 * i, 32.4, 52.4 + 4.4 * i, 36.2, .80, .6) for i in range(5)]; I(m, "bandas2", None, tipo="maquina"); m = Malla()
    for i in range(22): yy = r.choice((36.6, 32.0)); x = r.uniform(50.8, 70); w = r.uniform(.18, .32); m.caja(x - w, yy - .2, .825, x + w, yy + .2, .825 + r.uniform(.2, .4), r.choice(("carton", "carton", "bulto_bla", "bulto_azul")))
    pon(m, "piezas2", "cajas", None, tipo="cajas"); m = Malla()
    for i in range(5): x = 51.0 + 4.0 * i; m.caja(x, 39.6, .86, x + 2.4, 40.5, .91, "tabla"); [m.caja(x + a, 39.65 + b, 0, x + a + .06, 39.71 + b, .86, "gris_m") for a in (.02, 2.32) for b in (0, .75)]; m.caja(x + .2, 39.8, .91, x + .7, 40.2, 1.25, "carton"); m.caja(x + 1.0, 39.9, .91, x + 1.45, 40.25, 1.2, "carton"); m.caja(x + 1.8, 40.1, .91, x + 2.2, 40.14, 1.3, "pantalla"); m.caja(x, 40.45, 1.9, x + 2.4, 40.5, 1.96, "led_f"); [m.caja(x + a, 40.45, .9, x + a + .04, 40.5, 1.96, "gris_m") for a in (0, 2.36)]
    I(m, "empaque", None, tipo="maquina")
    for x0 in (50.4, 53.6, 56.8, 60.0, 63.2, 66.4, 69.4):
        for j in range(6):
            if r.random() < .22: continue
            I(r.choice(tar), "tarima", T(x0 + r.uniform(-.05, .05), 18.6 + 1.32 * j + (2.2 if j > 2 else 0), 0, r.choice((0, PI)) + r.uniform(-.03, .03)), tipo="tarima")
            if r.random() < .25: I(r.choice(tar[:8]), "tarima", T(x0, 18.6 + 1.32 * j + (2.2 if j > 2 else 0), 1.52, r.uniform(-.03, .03)), tipo="tarima")
    for x0, y0 in ((13.4, 15.4), (13.4, 16.8), (19.6, 15.3), (25.4, 15.6), (27.0, 15.6), (31.8, 15.5), (37.4, 15.4), (39.0, 15.4), (43.8, 15.6), (55.4, 15.4), (61.6, 15.5), (63.2, 15.5), (67.6, 15.5), (2.2, 33.8), (2.2, 35.2), (20.4, 33.6), (20.4, 35.0), (22.2, 33.6)): I(r.choice(tar), "tarima", T(x0, y0, 0, r.uniform(-.06, .06)), tipo="tarima")
    # ---- líneas en el piso: pasillos amarillos, andador verde y zonas
    m = Malla(); z0, z1 = .002, .0035
    def li(x0, y0, x1, y1, c="raya_ama"): m.caja(min(x0, x1), min(y0, y1), z0, max(x0, x1), max(y0, y1), z1, c, "bfaid")
    for y in (17.5, 17.62): 0
    li(.8, 17.7, 71.2, 17.82); li(.8, 14.5, 71.2, 14.62); li(24.6, 17.8, 24.72, 41.2); li(48.6, 17.8, 48.72, 41.2)
    for x in (29.0, 33.6, 34.4, 39.0, 39.9, 44.4, 45.4): 0
    for i in range(36): li(.9 + 1.95 * i, 18.0, 1.9 + 1.95 * i, 18.0 + .0) if 0 else None
    m.caja(.9, 32.6, z0, 23.4, 33.0, z1, "raya_verde", "bfaid"); m.caja(23.0, 18.0, z0, 24.3, 41.0, z1, "raya_verde", "bfaid"); [m.caja(23.1, 18.6 + 1.1 * i, z1, 24.2, 18.9 + 1.1 * i, z1 + .001, "raya_bla", "bfaid") for i in range(20)]
    for x0 in (50.4, 53.6, 56.8, 60.0, 63.2, 66.4, 69.4):
        for a in (-.95, .85): li(x0 + a, 17.9, x0 + a + .1, 22.1); li(x0 + a, 24.1, x0 + a + .1, 28.3)
    for i in range(1, 6):                                                    # rayado de seguridad frente a cada andén
        x = MOD * i
        for k in range(9): a = x + .6 + k * .58; m.cara([(a, 13.95, z1), (a + .26, 13.95, z1), (a + .56, 14.45, z1), (a + .30, 14.45, z1)], "raya_ama")
    pon(m, "lineas", "interior", None, tipo="piso")
    # ---- extintores, tableros eléctricos y ventiladores grandes de techo
    m = Malla()
    for x in (24, 48):
        for y in (14.0, 28.0): m.caja(x - .28, y - .36, .5, x + .28, y - .24, 1.5, "rojo"); m.caja(x - .36, y - .36, 0, x + .36, y + .36, 1.1, "acero_ama") if 0 else None; [m.caja(x - .30, y - .30, .0 + .22 * q, x + .30, y + .30, .11 + .22 * q, "acero_ama") for q in range(5)]; [m.caja(x - .295, y - .295, .11 + .22 * q, x + .295, y + .295, .22 + .22 * q, "negro") for q in range(5)]
    for x in (26, 30, 34, 52, 56): m.caja(x, D - .55, .4, x + 1.1, D - .2, 2.3, "gris_m"); m.caja(x + .1, D - .57, .6, x + 1.0, D - .55, 2.2, "fascia")
    I(m, "seguridad", None, tipo="maquina")
    # ---- montacargas y gente
    for x, y, g, a, c in ((28.8, 24.5, 0, .12, "cajas"), (34.2, 31.0, PI, 1.9, "emplaye"), (39.6, 16.2, -PI / 2, .12, "cajas2"), (58.4, 16.1, PI / 2, .12, None), (16.4, 16.0, PI, .12, "bultos"), (65.0, 29.8, .6, .12, "emplaye2"), (45.2, 36.5, PI, 3.5, "cajas3")): pon(pz.montacargas(a, c), "montacargas", "montacargas", T(x, y, 0, g), tipo="montacargas")
    gente = [dict(ropa="chaleco", cabeza="casco"), dict(ropa="chaleco2", cabeza="casco", pose=1), dict(ropa="camisa_a", cabeza="casco_a", pose=3), dict(ropa="camisa_g", cabeza="casco_a", pose=3), dict(ropa="chaleco", cabeza="casco_a", pose=2), dict(ropa="camisa_b", cabeza="casco", pose=2, pantalon="caqui"), dict(ropa="chaleco2", cabeza="casco_a", pose=3, piel="piel2"), dict(ropa="camisa_a", cabeza="casco", pose=1, piel="piel2")]
    for i, (x, y, g, k) in enumerate(((3.6, 23.3, 0, 2), (6.9, 23.35, 0, 3), (10.3, 23.3, 0, 6), (13.6, 23.35, 0, 2), (16.9, 23.3, 0, 3), (4.0, 36.0, 0, 5), (8.6, 36.1, .3, 3), (16.4, 36.0, 0, 2), (18.6, 26.4, 1.2, 4), (19.2, 26.9, 3.9, 5), (23.6, 22.0, 0, 1), (23.7, 30.5, PI, 7), (22.9, 20.2, PI / 2, 3), (15.0, 15.4, 1.0, 4), (28.6, 15.6, 2.4, 0), (34.4, 20.4, 0, 1), (39.4, 27.5, PI, 5), (44.9, 21.0, 0, 7), (41.6, 15.9, 2.0, 4), (51.8, 39.0, 0, 2), (56.0, 39.0, 0, 6), (60.0, 39.05, 0, 3), (64.1, 39.0, 0, 2), (53.6, 33.4, 2.0, 0), (62.4, 34.0, -.6, 1), (55.2, 23.2, 1.2, 4), (61.6, 23.1, 2.5, 5), (68.0, 23.3, -1.0, 1), (66.0, 16.3, 1.9, 7), (53.0, 16.4, 4.0, 0), (47.6, 16.2, .8, 6))): pon(pz.persona(**gente[k]), "persona", "caminan" if gente[k].get("pose") == 1 else "interior", T(x, y, 0, g), tipo="gente")

# ------------------------------------------------------------------ suelo: patio de concreto con rampas, piso pulido, calle, banquetas
PATIO = (-9.5, -36.0, 104.0, 0.0); RAMPA_Y = -3.2
def z_rampa(y):
    """Altura del piso de la cochera: baja 1.2 m de la fachada al andén"""
    t = min(1, max(0, (y - RAMPA_Y) / (8.6 - RAMPA_Y))); return -HONDO * (t * t * (3 - 2 * t))
def suelo():
    m = Malla(); x0, y0, x1, y1 = PATIO; e = -.35
    # patio con huecos para las rampas
    xs = [x0]
    for i in range(1, 6): xs += [MOD * i + .25, MOD * i + 6.03]
    xs += [x1]
    m.caja(x0, y0, e, x1, RAMPA_Y, 0, "patio", "b")
    for a, b in zip(xs[0::2], xs[1::2]): m.caja(a, RAMPA_Y, e, b, 0.0, 0, "patio", "b")
    m.caja(W + .4, 0, e, x1, 56, 0, "patio", "b")
    pon(m, "patio", "suelo", tipo="patio")
    m = Malla()
    for i in range(1, 6):
        a, b = MOD * i + .25, MOD * i + 6.03; n = 26; ys = [RAMPA_Y + (13.6 - RAMPA_Y) * k / n for k in range(n + 1)]
        for p, q in zip(ys, ys[1:]): m.cara([(a, p, z_rampa(p)), (b, p, z_rampa(p)), (b, q, z_rampa(q)), (a, q, z_rampa(q))], "patio", True); m.cara([(a, p, z_rampa(p)), (a, q, z_rampa(q)), (a, q, 0), (a, p, 0)], "concreto"); m.cara([(b, q, z_rampa(q)), (b, p, z_rampa(p)), (b, p, 0), (b, q, 0)], "concreto")
        m.caja(a, 8.8, -HONDO - .01, b, 9.05, -HONDO + .012, "grafito")
        for s, x in ((-1, a), (1, b)):                                        # guarnición amarilla que guía las llantas
            for p, q in zip(ys, ys[1:]): z = (z_rampa(p), z_rampa(q)); xi = x + .22 * -s; m.malla([(x, p, z[0]), (xi, p, z[0]), (xi, p, z[0] + .20), (x, p, z[0] + .20), (x, q, z[1]), (xi, q, z[1]), (xi, q, z[1] + .20), (x, q, z[1] + .20)], [(3, 2, 6, 7), (2, 1, 5, 6), (0, 3, 7, 4), (1, 2, 3, 0)], "acero_ama")
    pon(m, "rampas", "suelo", tipo="rampa")
    m = Malla(); m.caja(0, FONDO_F, -.3, W, D, 0, "pulido", "b"); [m.caja(MOD * i + 6.03, 0, -.3, MOD * i + 12.25, FONDO_F, 0, "pulido", "b") for i in range(1, 6)]; m.caja(-.3, -.0, -.3, 0, D + .3, .0, "concreto"); m.caja(-.3, D, -.3, W + .3, D + .3, 0, "concreto"); m.caja(W, 0, -.3, W + .4, D + .3, 0, "concreto"); pon(m, "piso", "suelo", tipo="losa")
    # líneas y huellas de llanta en el patio
    m = Malla(); z = .004
    for i in range(1, 7):
        x = MOD * i + .14 - (0 if i < 6 else .0)
        for xx in ((x, x + 5.99) if i < 6 else ()): m.caja(xx - .06, -19.5, z - .002, xx + .06, RAMPA_Y, z, "raya_ama", "bfaid")
        if i < 6: d = Malla(); 
    for i in range(1, 6): m.dentro(T(MOD * i + 3.14, -20.6, z, 0, -PI / 2)); numero(m, i, 0, 0, 0, 2.2, "raya_ama"); m.fuera()
    for k in range(9): m.caja(1.4 + .95 * k, -13.0, z - .002, 1.95 + .95 * k, -9.4, z, "raya_bla", "bfaid")
    for k in range(3): x = 20 + 26 * k; m.cara([(x, -28.2, z), (x + 3, -28.2, z), (x + 3, -27.8, z), (x, -27.8, z)], "raya_bla"); m.cara([(x, -27.3, z), (x - 1.5, -28.0, z), (x, -28.7, z)], "raya_bla")
    for k in range(28): m.caja(12 + 3.4 * k, -24.06, z - .002, 13.8 + 3.4 * k, -23.94, z, "raya_bla", "bfaid")
    def pista(pts, w, mat="huella"):
        p = [Vector(q) for q in pts]; b = []
        for a, c in zip(p, p[1:]): d = (c - a).normalized(); n = Vector((-d.y, d.x, 0)); b.append((a - n * w / 2, a + n * w / 2)) if not b else None; b.append((c - n * w / 2, c + n * w / 2))
        for (a, a2), (c, c2) in zip(b, b[1:]): m.cara([a, a2, c2, c][::-1], mat)
    r = random.Random(8)
    for i in range(1, 6):
        for v in range(4):
            xc = MOD * i + 3.14 + r.uniform(-.25, .25); R = r.uniform(11, 17); s = 1 if v % 4 else -1
            for o in (-.95, .95):
                q = [(xc + o, y, .0025 + .0001 * v) for y in (-2.6, -4, -6, -8)]
                for k in range(1, 15): g = k / 14 * r.uniform(1.25, 1.35); q.append((xc + s * R * (1 - math.cos(g)) + o * math.cos(g), -8 - R * math.sin(g) - s * o * -math.sin(g) * 0, .0025 + .0001 * v))
                pista(q, r.uniform(.26, .5))
    pon(m, "pintura", "suelo", tipo="pintura")
    # registros, coladeras y topes
    m = Malla()
    for x, y in ((8, -20), (30, -16), (52, -22), (70, -14), (-4, -30)): m.cil((x, y, .0), (x, y, .012), .42, "gris_m", 24); m.cil((x, y, .012), (x, y, .016), .36, "grafito", 24)
    m.caja(12, -5.36, 0, 72, -5.18, .006, "gris_m"); pon(m, "registros", "suelo", tipo="pintura")
    # calle, banquetas y jardín
    m = Malla(); m.caja(-60, -52, e, 130, -40.5, -.12, "asfalto", "b"); m.caja(-45, -40.5, e, -33, 90, -.12, "asfalto", "b"); m.caja(-33, -40.5, e, 130, -40.2, .03, "guarnicion"); m.caja(-33.3, -40.2, e, -33, 90, .03, "guarnicion"); m.caja(-33, -40.2, e, 14, -36.0, .02, "banqueta", "b"); m.caja(27, -40.2, e, 130, -36.0, .02, "banqueta", "b"); m.caja(14, -40.2, e, 27, -36.0, .0, "patio", "b")
    for k in range(34): m.caja(-58 + 5.6 * k, -46.32, -.12, -55 + 5.6 * k, -46.18, -.117, "raya_ama", "bfaid")
    for k in range(20): m.caja(-39.07, -34 + 5.6 * k, -.12, -38.93, -31 + 5.6 * k, -.117, "raya_ama", "bfaid")
    m.caja(-60, -40.9, -.12, 130, -40.75, -.117, "raya_bla", "bfaid"); pon(m, "calle", "suelo", tipo="calle")

# ------------------------------------------------------------------ sitio: estacionamiento, jardines, árboles, barda, caseta, postes
EST = (-31.0, -14.0, -10.4, 46.0)
BASURA = True  # contenedor junto al muro de la nave; la portada en partículas lo apaga
def sitio():
    S = lambda d, n, M=None, **k: pon(d, n, "sitio", M, **k); r = random.Random(21)
    m = Malla(); x0, y0, x1, y1 = EST; m.caja(-33, -36, -.35, -9.5, y0 - 1.0, .06, "pasto", "b"); m.caja(x0, y0, -.35, x1, y1, -.02, "asfalto", "b"); m.caja(-33, y0 - 1, -.35, x0, 60, .06, "pasto", "b"); m.caja(x0, y0 - 1.0, -.35, x1 + .9, y0, .12, "guarnicion"); m.caja(x1, y0, -.35, x1 + .25, y1, .12, "guarnicion"); m.caja(x0 - .2, y0, -.35, x0, y1, .12, "guarnicion")
    # andador, jardineras pegadas a la nave y plaza de acceso
    m.caja(x1 + .25, -9.0, -.35, -7.4, 46, .10, "banqueta", "b"); m.caja(x1 + .9, -15.0, -.35, 12.0, -9.0, .0, "patio", "b") if 0 else None; m.caja(-7.4, -9.0, -.35, 12.2, -2.35, .10, "adoquin", "b"); m.caja(-7.4, -2.4, -.35, -.35, 0.6, .10, "adoquin", "b"); m.caja(-9.5, -9.2, -.35, 12.4, -9.0, .10, "guarnicion"); m.caja(12.2, -9.2, -.35, 12.4, -.0, .10, "guarnicion")
    m.caja(-7.4, .6, -.35, -.35, 18.6, .04, "grava", "b"); m.caja(-7.4, 18.6, -.35, -.3, 22.4, .10, "adoquin", "b"); m.caja(-7.4, 22.4, -.35, -.3, 46, .07, "pasto", "b"); [m.caja(a, .6, -.3, a + .12, 46, .14, "guarnicion") for a in (-7.4,)]; m.caja(-33, 46, -.35, W + .4, 62, .06, "pasto", "b"); m.caja(x0, 46, -.35, x1, 46.2, .12, "guarnicion")
    # cajones
    for f, (xa, xb) in enumerate(((x0 + .3, x0 + 5.3), (x1 - 5.3, x1 - .1))):
        for i in range(23): y = y0 + 1.2 + 2.6 * i; m.caja(xa, y - .05, -.018, xb, y + .05, -.0165, "raya_bla", "bfaid"); m.caja((xa + .25) if f == 0 else (xb - .45), y + .45, -.02, (xa + .45) if f == 0 else (xb - .25), y + 2.15, .10, "acero_ama") if i < 22 else None
    m.caja(x1 - 5.2, y0 + 1.3, -.0185, x1 - .2, y0 + 3.7, -.0175, "raya_azul", "bfaid"); m.caja(x1 - 5.2, y0 + 3.9, -.0185, x1 - .2, y0 + 6.3, -.0175, "raya_azul", "bfaid")
    for y in (-6, 8, 22, 36): m.cara([(-20.9, y, -.016), (-20.5, y, -.016), (-20.5, y + 2.2, -.016), (-20.9, y + 2.2, -.016)], "raya_bla"); m.cara([(-21.4, y + 2.2, -.016), (-20.0, y + 2.2, -.016), (-20.7, y + 3.5, -.016)], "raya_bla")
    S(m, "terreno_jardin", tipo="suelo")
    tipos = ["sedan", "suv", "hatch", "pickup", "sedan", "suv"]; cols = ["auto_bla", "auto_gri", "auto_neg", "auto_pla", "auto_bla", "auto_bla", "auto_gri", "auto_neg", "auto_pla", "auto_roj", "auto_azu", "auto_bla", "auto_gri", "auto_pla"]
    for f, (xc, g) in enumerate(((x0 + 2.75, PI / 2), (x1 - 2.75, -PI / 2))):
        for i in range(22):
            if r.random() < (.30 if f == 0 else .22) or (f == 1 and i < 1): continue
            t = r.choice(tipos); S(pz.auto(t, r.choice(cols)), "auto", T(xc + r.uniform(-.15, .15), y0 + 2.5 + 2.6 * i + r.uniform(-.08, .08), -.02, g + (PI if r.random() < .35 else 0) + r.uniform(-.015, .015)), tipo="auto")
    # plantas de las jardineras
    for i in range(20): x = r.uniform(-6.6, -1.1); y = 1.4 + i * .84; k = r.choice(("agave", "agave", "zacate", "mata")); S(pz.mata(k, r.randrange(3)), k, T(x, y, .04, r.uniform(0, 6), s=r.uniform(.9, 1.45)), tipo="planta")
    for i in range(38): S(pz.mata("seto", i % 3), "seto", T(-7.0, 23.0 + i * .60, .07, PI / 2), tipo="planta")
    for i in range(16): S(pz.mata("seto", i % 3), "seto", T(-1.0, 23.4 + i * 1.16 * 1.0, .07, PI / 2, s=.9), tipo="planta") if 0 else None
    for i in range(30): S(pz.mata("seto", i % 3), "seto", T(-32.0, -34.5 + 1.2 * i, .06, PI / 2), tipo="planta") if 0 else None
    for x, y in ((-6.0, -4.0), (-6.0, -7.2), (10.6, -7.6), (10.6, -4.6)): S(pz.maceta(), "maceta", T(x, y, .10, 0, s=1.5), tipo="planta"); S(pz.mata("mata" if y < -5 else "zacate", 1), "planta", T(x, y, .98, s=1.15), tipo="planta")
    # árboles
    AR = [(-4.6, 31.4, 5, 6.2, "hoja1"), (-4.4, 36.6, 1, 6.0, "hoja2"), (-4.6, 41.8, 2, 6.6, "hoja1"), (-5.0, 10.4, 3, 5.2, "jacaranda"), (-5.6, 3.4, 6, 4.4, "hoja2"), (-9.2, 50.0, 4, 8.0, "hoja1"), (-14, 53, 7, 8.4, "jacaranda"), (-22, 51, 8, 8.2, "hoja2"), (-29, 54, 9, 8.6, "hoja1"), (6, 50, 10, 8.4, "hoja2"), (16, 52, 1, 8.8, "hoja1"), (27, 51, 2, 8.4, "jacaranda"), (40, 52, 3, 8.6, "hoja1"), (54, 51, 4, 8.2, "hoja2"), (66, 52, 5, 8.6, "hoja1"), (-32.2, 30, 6, 6.6, "hoja1"), (-32.2, 16, 7, 6.8, "jacaranda"), (-32.2, 42, 8, 6.8, "hoja2"), (-32.2, 2, 9, 6.4, "hoja1"), (-26, -24, 10, 6.2, "jacaranda"), (-15, -31, 2, 5.6, "hoja1"), (-30, -33, 5, 6.2, "hoja2")]
    for x, y, s, h, c in AR: S(pz.arbol(s, h, c), "arbol", T(x, y, .05, r.uniform(0, 6)), tipo="arbol")
    for i, (x, y) in enumerate(((-20.7, -11.5),)): 0
    # postes de luz (doble brazo en estacionamiento, uno en patio)
    def poste(h, br): 
        m = Malla(); m.cil((0, 0, 0), (0, 0, .7), .25, "concreto", 16); m.cil((0, 0, .7), (0, 0, h), .085, "grafito", 12, r2=.055)
        for s in br: m.viga((0, 0, h - .05), (s * 1.5, 0, h + .12), .07, .07, "grafito"); m.caja(s * 1.2, -.17, h + .07, s * 2.0, .17, h + .17, "grafito"); m.caja(s * 1.25, -.14, h + .055, s * 1.95, .14, h + .07, "led_calle")
        return m.datos("poste%d" % len(br))
    d2, d1 = poste(7.5, (-1, 1)), poste(8.5, (1,)); PO = [(-20.7, 0, d2, 0), (-20.7, 18, d2, 0), (-20.7, 36, d2, 0), (-9.0, -12.0, d1, -PI / 2), (32, -34.6, d1, PI / 2), (56, -34.6, d1, PI / 2), (80, -34.6, d1, PI / 2), (9, -34.6, d1, PI / 2)]
    for x, y, d, g in PO: S(d, "poste", T(x, y, 0, g), tipo="poste")
    # barda baja con reja, caseta, pluma, tótem con el logo, astas
    m = Malla()
    for a, b in ((-33, 13.6), (30.5, 104)): 
        m.caja(a, -36.1, 0, b, -35.9, .75, "ladrillo"); m.caja(a, -36.15, .75, b, -35.85, .82, "concreto"); n = int((b - a) / 3)
        for i in range(n + 1): x = a + (b - a) * i / n; m.caja(x - .05, -36.05, .8, x + .05, -35.95, 2.4, "negro")
        for z in (1.0, 2.3): m.caja(a, -36.02, z, b, -35.98, z + .05, "negro")
        for i in range(int((b - a) / .18)): x = a + .18 * i; m.caja(x - .011, -36.011, .82, x + .011, -35.989, 2.35, "negro")
    m.caja(27.4, -37.6, 0, 30.4, -34.4, .15, "concreto"); m.caja(27.6, -37.4, .15, 30.2, -34.6, 1.1, "ladrillo"); m.caja(27.66, -37.34, 1.1, 30.14, -34.66, 2.4, "vidrio"); [m.caja(x, y, 1.1, x + .08, y + .08, 2.5, "negro") for x in (27.6, 28.9, 30.12) for y in (-37.4, -34.68)]; m.caja(27.0, -38.0, 2.5, 30.8, -34.0, 2.72, "fascia"); m.caja(27.3, -36.5, .1, 27.5, -36.2, 1.1, "acero_ama"); [m.caja(14.6 + 1.6 * i, -36.4, .92, 16.2 + 1.6 * i, -36.32, 1.04, "rojo" if i % 2 else "camisa_b") for i in range(8)]
    S(m, "barda", tipo="barda")
    m = Malla(); m.caja(-1.6, -.18, 0, 1.6, .18, 2.5, "grafito"); m.caja(-1.6, -.20, 0, 1.6, .20, .12, "concreto"); w = 2.5; h = w * 132 / 372; m.cara([(-w / 2, -.186, 1.25), (w / 2, -.186, 1.25), (w / 2, -.186, 1.25 + h), (-w / 2, -.186, 1.25 + h)], "logo_b", uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); S(m, "totem", T(-5.6, -11.6, 0, -.55), tipo="totem")
    # bancas, bolardos, cestos, tarimas vacías, contenedor de basura, transformador, tanque contra incendio
    m = Malla()
    for x, y in ((-4.0, -3.4), (-1.6, -3.4)): m.caja(x - .9, y - .24, .48, x + .9, y + .24, .54, "deck"); [m.caja(x + s * .7 - .05, y - .2, .1, x + s * .7 + .05, y + .2, .48, "negro") for s in (-1, 1)]
    for i in range(7): x = 12.9 if i == 0 else 0; 0
    for i in range(2, 7): 0
    for i in range(1, 6):
        for x in (MOD * i + .0, MOD * i + 6.32): m.cil((x, RAMPA_Y - .35, 0), (x, RAMPA_Y - .35, 1.05), .085, "acero_ama", 14); m.cil((x, RAMPA_Y - .35, .7), (x, RAMPA_Y - .35, .82), .087, "negro", 14)
        x = MOD * i + 9.1; m.caja(x - .35, -.75, 0, x + .35, -.25, 1.0, "verde_m"); m.caja(x - .37, -.77, 1.0, x + .37, -.23, 1.08, "negro")
        for q in range(4): m.dentro(T(MOD * i + 11.1, -.95, .125 * q)); [m.caja(-.6, y, 0, .6, y + .08, .09, "madera") for y in (-.5, -.04, .42)]; [m.caja(-.6 + k * .18, -.5, .09, -.48 + k * .18, .5, .115, "madera") for k in range(7)]; m.fuera()
    for x in (-6.8, -5.2, -3.6, -2.0, -.4, 1.2, 2.8): m.cil((x, -8.7, .1), (x, -8.7, .95), .07, "aluminio", 14); m.cil((x, -8.7, .88), (x, -8.7, .92), .072, "led", 14)
    if BASURA: m.caja(-3.4, 43.5, .06, -.8, 45.6, .3, "concreto"); m.caja(-3.2, 43.7, .3, -1.0, 45.4, 2.2, "verde_m"); [m.caja(-3.3, 43.9 + .2 * i, .5, -3.2, 43.98 + .2 * i, 1.9, "verde_m") for i in range(7)]
    S(m, "mobiliario", tipo="mob")
    m = Malla(); m.cil((0, 0, .1), (0, 0, 6.4), 3.6, "lamina", 56); m.cil((0, 0, 6.4), (0, 0, 6.9), 3.62, "fascia", 56, r2=.6); [m.cil((0, 0, 1.55 * k), (0, 0, 1.55 * k + .05), 3.63, "galva", 56) for k in range(1, 5)]; m.cil((0, 0, 0), (0, 0, .12), 4.0, "concreto", 48); [m.viga((3.72, s * .22, 0), (3.72, s * .22, 7.2), .05, .05, "acero_ama") for s in (-1, 1)]; [m.viga((3.72, -.22, .3 * k), (3.72, .22, .3 * k), .03, .03, "acero_ama") for k in range(1, 24)]; S(m, "tanque", T(-3.2, 53.5, 0, 2.4), tipo="tanque")
    # gente afuera
    P = [(5.2, -6.4, 2.6, dict(ropa="camisa_b", cabeza="pelo", pose=1, pantalon="caqui")), (4.3, -6.0, 2.7, dict(ropa="camisa_a", cabeza="pelo", pose=1)), (7.2, -4.6, .4, dict(ropa="camisa_g", cabeza="pelo", pose=2)), (7.9, -4.0, 3.6, dict(ropa="camisa_b", cabeza="casco", pose=0)), (-8.4, 6.0, PI, dict(ropa="camisa_a", cabeza="pelo", pose=1, piel="piel2")), (-8.6, 17.0, 0, dict(ropa="camisa_b", cabeza="pelo", pose=1)), (-3.4, -7.0, 1.4, dict(ropa="camisa_g", cabeza="pelo", pose=1, pantalon="caqui")), (3.6, -11.0, 0, dict(ropa="chaleco2", cabeza="casco", pose=1)), (30.9, -4.4, 2.8, dict(ropa="chaleco", cabeza="casco", pose=2)), (43.2, -3.6, 3.3, dict(ropa="chaleco2", cabeza="casco_a", pose=0)), (20.4, -1.6, 2.0, dict(ropa="chaleco", cabeza="casco_a", pose=1)), (55.6, -5.0, 2.0, dict(ropa="chaleco", cabeza="casco", pose=0)), (26.4, -33.4, 1.2, dict(ropa="camisa_g", cabeza="pelo", pose=0))]
    for x, y, g, k in P: pon(pz.persona(**k), "persona", "caminan" if k.get("pose") == 1 else "sitio", T(x, y, .10 if y > -9.2 and x < 12.2 else 0, g), tipo="gente")

# ------------------------------------------------------------------ terreno: el lote antes de construir (tierra, montones, estacas con cinta, huellas de máquina)
def z_tierra(x, y):
    from mathutils import noise
    return noise.noise((x * .06, y * .06, 0)) * .30 + noise.noise((x * .25, y * .25, 3)) * .16 + noise.noise((x * .9, y * .9, 7)) * .07 - .02
def terreno():
    from mathutils import noise
    m = Malla(); n = 220; X0, X1, Y0, Y1 = -33.0, 104.0, -36.0, 62.0; q = []; f = []
    for j in range(n + 1):
        for i in range(n + 1):
            x, y = X0 + (X1 - X0) * i / n, Y0 + (Y1 - Y0) * j / n; b = min(x - X0, X1 - x, y - Y0, Y1 - y) / 6; k = min(1, max(0, b)); z = z_tierra(x, y) * k
            q.append((x, y, z))
    for j in range(n):
        for i in range(n): a = j * (n + 1) + i; f.append((a, a + 1, a + n + 2, a + n + 1))
    m.malla(q, f, "tierra", True); pon(m, "lote", "terreno", tipo="terreno"); r = random.Random(5); m = Malla()
    for (x, y, h, w) in ((-22, 38, 2.6, 5.4), (-16, 42, 1.9, 4.2), (86, 34, 2.8, 6.0), (92, 28, 2.0, 4.4), (-24, -20, 1.5, 3.6)):
        a = [];
        for j in range(9):
            t = j / 8; rr = w * (1 - t) ** .8; a.append([(x + rr * (1 + .16 * noise.noise((math.cos(2 * PI * i / 28) * 1.7 + x, math.sin(2 * PI * i / 28) * 1.7 + y, t * 2))) * math.cos(2 * PI * i / 28), y + rr * (1 + .16 * noise.noise((math.cos(2 * PI * i / 28) * 1.7 + x, math.sin(2 * PI * i / 28) * 1.7 + y, t * 2 + 5))) * math.sin(2 * PI * i / 28), h * math.sin(t * PI / 2) - .1) for i in range(28)])
        m.loft(a, "tierra")
    for i in range(420): x, y = r.uniform(X0 + 3, X1 - 3), r.uniform(Y0 + 3, Y1 - 3); w = r.uniform(.05, .22); m.esfera((x, y, z_tierra(x, y)), w, "tierra", 6, 4, .7)
    pon(m, "montones", "terreno", tipo="terreno"); m = Malla()
    est = [(x, y) for x in range(0, 73, 12) for y in (0, 14, 28, 42)]
    for x, y in est: z = z_tierra(x, y); m.caja(x - .035, y - .035, z - .1, x + .035, y + .035, z + 1.0, "madera"); m.caja(x - .05, y - .05, z + .82, x + .05, y + .05, z + 1.0, "bulto_nar")
    for y in (0, 14, 28, 42):
        for x in range(0, 72, 12): m.viga((x, y, .75), (x + 12, y, .75), .02, .02, "camisa_b")
    for x in range(0, 73, 12):
        for y in (0, 14, 28): m.viga((x, y, .75), (x, y + 14, .75), .02, .02, "camisa_b")
    pon(m, "estacas", "terreno", tipo="terreno"); P = lambda d, x, y, g, s=1: pon(d, "maquinaria", "terreno", T(x, y, z_tierra(x, y) + .02, g, s=s), tipo="terreno")
    P(pz.excavadora(), 30.5, 9.0, -2.3); P(pz.volteo(), 39.5, 5.0, 2.2); P(pz.rodillo(), 9.0, 25.0, 1.1); P(pz.excavadora(-.2), 62, 30, 2.6); P(pz.auto("pickup", "auto_bla"), 4.0, -12.5, 1.0); P(pz.volteo("cab_azul"), 56, -14, .9)
    for x, y, g, k in ((9.6, -4.2, -.6, dict(ropa="chaleco", cabeza="casco", pose=2)), (8.2, -3.4, 2.2, dict(ropa="camisa_b", cabeza="casco", pose=0, pantalon="caqui")), (18.4, 4.0, 1.0, dict(ropa="chaleco2", cabeza="casco_a", pose=0)), (34.6, 13.2, 3.8, dict(ropa="chaleco", cabeza="casco_a", pose=0)), (3.0, -9.8, 2.0, dict(ropa="chaleco2", cabeza="casco", pose=1))): P(pz.persona(**k), x, y, g)
    m = Malla(); [m.viga((0, 0, 1.35), (.5 * math.cos(q), .5 * math.sin(q), 0), .04, .04, "acero_ama") for q in (0, 2.09, 4.19)]; m.caja(-.12, -.12, 1.35, .12, .12, 1.65, "acero_ama"); m.cil((-.05, .0, 1.52), (.2, 0, 1.52), .05, "negro", 10); P(m.datos("estacion"), 10.4, -3.2, .4)
    for (xa, ya, xb, yb) in ((-10, -30, 28, 8), (70, -34, 41, 3), (2, -14, 12, 24), (12, 24, 58, 30), (28, 8, 60, 28)):                 # huellas de paso
        for o in (-.95, .95):
            a, b = Vector((xa, ya, 0)), Vector((xb, yb, 0)); d = (b - a).normalized(); n_ = Vector((-d.y, d.x, 0)); q = []; m = Malla(); N = 60
            for i in range(N + 1): t = i / N; c = a.lerp(b, t) + n_ * (math.sin(t * PI) * 5 + o); q.append(c)
            for u, v in zip(q, q[1:]): e = [u - n_ * .28, u + n_ * .28, v + n_ * .28, v - n_ * .28]; m.cara([(p.x, p.y, z_tierra(p.x, p.y) + .03) for p in e][::-1], "huella")
            pon(m, "paso", "terreno", tipo="terreno")
def base_tierra():
    m = Malla(); m.caja(-33, -36, -.34, -9.5, 62, -.06, "tierra", "b"); m.caja(-9.5, 0, -.34, -.3, 62, -.06, "tierra", "b"); m.caja(-9.5, 42.3, -.34, 104, 62, -.05, "tierra", "b"); m.caja(-9.4, -9.2, -.02, 12.4, 0, .004, "tierra", "b"); pon(m, "base_tierra", "obra", tipo="terreno"); m = Malla()
    for x in (0, 12, 24, 36, 48, 60, 72):
        for y in MARCOS:
            if x % 24 and y in MARCOS[1:3]: continue
            xx = min(max(x, .28), W - .28); m.caja(xx - .42, y - .42, 0, xx + .42, y + .42, .03, "concreto_osc"); m.caja(xx - .30, y - .30, .03, xx + .30, y + .30, .05, "acero"); [m.cil((xx + a * .22, y + b * .22, .03), (xx + a * .22, y + b * .22, .32), .022, "galva", 8) for a in (-1, 1) for b in (-1, 1)]
    pon(m, "anclas", "obra", tipo="anclas")

# ------------------------------------------------------------------ camiones (en la portada se mueven; aquí se ponen quietos para pruebas)
def camion_en(i, avance=0.0, cab="cab_bla", marca="logo", franja="cab_azul", capa_="camiones"):
    """Camión metido de reversa en la cochera i; avance = metros que falta para llegar al andén"""
    x = MOD * i + 3.14; yb = 13.42 - avance; ye = yb - 2.3; yk = yb - pz.PERNO; ze = z_rampa(ye); zk = z_rampa(yk) ; g = math.atan2(ze - zk, yk - ye)
    M = T(x, yb, 0, PI) ; piv = 2.3; a = math.asin((zk - ze) / (pz.PERNO - 2.3)); C = T(x, ye, ze, PI, 0, 0) @ Matrix.Rotation(a, 4, "X") @ T(0, -2.3, 0)
    pon(pz.caja_seca(marca, franja), "caja", capa_, C, tipo="camion"); yd = yk - 4.14; zd = z_rampa(yd); b = math.asin(max(-1, min(1, (zd - zk) / 4.14))); pon(pz.tractor(cab), "tractor", capa_, T(x, yk, zk, PI) @ Matrix.Rotation(b, 4, "X"), tipo="camion")
def camion_libre(x, y, g, art=0.0, cab="cab_azul", marca="logo", franja="cab_azul", capa_="camiones"):
    B = T(x, y, 0, g); pon(pz.caja_seca(marca, franja), "caja", capa_, B, tipo="camion"); pon(pz.tractor(cab), "tractor", capa_, B @ T(0, pz.PERNO, 0, art), tipo="camion")

# ------------------------------------------------------------------ alrededor: naves vecinas en blanco, como maqueta del parque
def contexto():
    m = Malla(); [m.caja(a, b, -.60, c, d, -.36, "estudio", "b") for a, b, c, d in ((-900, -900, 900, -36), (-900, 62, 900, 900), (-900, -36, -33, 62), (104, -36, 900, 62))]; m.caja(-33, -36, -1.7, 104, 62, -1.6, "tierra", "b"); pon(m, "estudio", "contexto", tipo="estudio"); m = Malla()
    def nave(x, y, w, d, n, h=9.0, giro=False):
        a = w / n; m.caja(x, y, -.36, x + w, y + d, h, "contexto", "bt")
        for i in range(n): p = [(x + a * i, h), (x + a * (i + .5), h + a * .125), (x + a * (i + 1), h)]; m.malla([(p[0][0], y - 3, p[0][1]), (p[1][0], y - 3, p[1][1]), (p[2][0], y - 3, p[2][1]), (p[0][0], y + d + 1, p[0][1]), (p[1][0], y + d + 1, p[1][1]), (p[2][0], y + d + 1, p[2][1])], [(0, 1, 4, 3), (1, 2, 5, 4), (0, 2, 1), (3, 4, 5)], "contexto"); m.caja(x + a * i, y - 3, h - .35, x + a * i + a, y - 2.8, h, "contexto")
        k = round(w / 12)
        for i in range(k): m.caja(x + 12 * i + .3, y - .02, 0, x + 12 * i + 6, y + .0, 4.6, "gris_m") if 0 else None
    nave(108, 0, 72, 42, 3); nave(0, 84, 72, 42, 3); nave(96, 84, 72, 42, 3); nave(-124, -4, 68, 46, 3); nave(-124, 66, 68, 46, 3); nave(-20 - 80, 140, 72, 42, 3, 9.5); nave(0, 150, 72, 42, 3); nave(96, 150, 72, 42, 3); nave(200, 0, 72, 42, 3); nave(200, 84, 72, 42, 3)
    pon(m, "vecinas", "contexto", tipo="vecinas")

def piezas():
    """Piezas del techo y los muros, siempre en el mismo orden: su número va en la placa de identidades y en la geometría de la página"""
    return sorted([o for c in ("techo", "muros") for o in CAPAS[c].objects], key=lambda o: 0 if o["tipo"] == "hoja" else 1)
# identidades: 1..n piezas · 3000 fondo · 3100 estructura · 3200 interior · 3300 suelo · 3400 árboles · 3500 autos · 3600 plantas · 3700 gente · 3800 lo demás del sitio · 4000 vecinas y mesa blanca
def identidades():
    for c, col in CAPAS.items():
        for i, o in enumerate(col.objects):
            t = o.get("tipo"); o.pass_index = {"fondo": 3000, "estructura": 3100, "largueros": 3100, "interior": 3200, "suelo": 3300, "contexto": 4000, "terreno": 3900, "obra": 3300}.get(c, 3999)
            if c == "sitio": o.pass_index = {"arbol": 3400 + i % 100, "auto": 3500 + i % 100, "planta": 3600, "gente": 3700}.get(t, 3800)
    for i, o in enumerate(piezas()): o.pass_index = 1 + i
def construir(con=("techo", "estructura", "muros", "interior", "suelo", "sitio", "contexto", "camiones")):
    """Arma todo; con = capas que se quieren"""
    if "techo" in con: techo()
    if "estructura" in con: estructura()
    if "muros" in con: muros(); vestibulo()
    if "interior" in con: frente_interior(); interior()
    if "suelo" in con: suelo()
    if "sitio" in con: sitio()
    if "contexto" in con: contexto()
    if "terreno" in con: terreno(); base_tierra()
    if "camiones" in con:
        camion_en(1, 0, "cab_bla", "logo", "cab_azul"); camion_en(2, 0, "cab_tinta", None, "cab_tinta"); camion_en(4, 0, "cab_roja", "logo", "cab_azul"); camion_libre(38.0, -13.0, 2.45, .5, "cab_azul"); 
