# La nave, pieza por pieza, con el programa de obra de ../dibujo/portada.h: cada oficio recorre la nave de la derecha a la oficina y el siguiente entra detrás.
from base import *
def orden(i): return (PN - 1 - i) / (PN - 1)
def tArma(i): return .05 + .0215 * (PN - 1 - i) if i >= 4 else PT0 + .052 * (3 - i)
def oC(c): return 1 - c / PA
PASO, COST = .30, .036                                      # costilla de la lámina: cada 30 cm, 3.6 cm de alto
def _rib(x): u = (x / PASO) % 1.; return COST * (0 if u < .60 else (u - .60) / .09 if u < .69 else 1 if u < .90 else (.99 - u) / .09 if u < .99 else 0)
def muro(m, u0, u1, abajo, arriba, huecos, pone, mat, rib=True, cortes=()):        # lámina de costilla vertical con sus huecos; pone(u, y, sale) da el punto
    c = {u0, u1, *cortes}
    for h in huecos: c.update(q for q in h[:2] if u0 < q < u1)
    if rib:
        for k in range(int(math.floor(u0 / PASO)), int(math.ceil(u1 / PASO)) + 1):
            for f in (0, .60, .69, .90, .99): q = (k + f) * PASO; (c.add(q) if u0 < q < u1 else None)
    c = sorted(c); H = _rib if rib else (lambda x: 0)
    for a, b in zip(c[:-1], c[1:]):
        if b - a < 1e-4: continue
        me = (a + b) / 2; e = 1e-4; ho = sorted((h[2], h[3]) for h in huecos if h[0] < me < h[1]); ya, yb = abajo(a + e), abajo(b - e); ta, tb = arriba(a + e), arriba(b - e); ha, hb = H(a + e), H(b - e)
        def pon(a0, b0, a1, b1):
            if a1 - a0 > 1e-3 or b1 - b0 > 1e-3: m.cara([pone(a, a0, ha), pone(b, b0, hb), pone(b, b1, hb), pone(a, a1, ha)], mat)
        for lo, hi in ho:
            if lo >= max(ta, tb): break
            pon(ya, yb, max(ya, lo), max(yb, lo)); ya, yb = max(ya, hi), max(yb, hi)
        if ya < ta or yb < tb: pon(min(ya, ta), min(yb, tb), ta, tb)
cte = lambda v: (lambda x: v)
frente = lambda u, y, s: (u, y, -s)
OFI = (1.0, 11.6, 7.0, 1.2)                                 # oficina: de x a x, alto y cuánto sale
def huecos(i):
    u0 = i * W0; H = [(c - CW / 2, c + CW / 2, -2, CH) for c in PAN if u0 < c < u0 + W0]
    if i == 7: H.append((u0 + 1.2, u0 + 2.2, -1, 2.2))
    if i == 1: H += [(u0 + 2, u0 + 13, 4.5, 5.9), (u0 + 2, u0 + 13, 1.4, 2.8)]
    if i == 0: H.append((OFI[0] + .1, OFI[1] - .1, -1, OFI[2] - .1))
    return H

# ——— acero ———
def columna():
    m = Malla(); m.caja(-.17, .17, .035, 6.62, -.17, .17, 'ACERO', 'b'); m.caja(-.30, .30, 0, .035, -.30, .30, 'ACERO', 'b'); m.caja(-.26, .26, 6.62, 6.66, -.26, .26, 'ACERO')
    for a in (-1, 1):
        for b in (-1, 1): m.tubo((a * .23, .03, b * .23), (a * .23, .13, b * .23), .018, 'GALV', 6); m.tubo((a * .23, .035, b * .23), (a * .23, .065, b * .23), .034, 'GALV', 6)
        m.cara([(a * .17, .035, .006), (a * .29, .035, .006), (a * .17, .30, .006)], 'ACERO'); m.cara([(.006, .035, a * .17), (.006, .035, a * .29), (.006, .30, a * .17)], 'ACERO'); m.caja(a * .17, a * .27, 6.30, 6.62, -.006, .006, 'ACERO')
    return m
def yCuerda(q): return ALTA + (CANAL - ALTA) * q / W0 - .22
def armadura():                                             # una sola pieza por módulo: poste del lado alto y cuerda que baja al canalón; al centro, x de -7.5 a 7.5
    m = Malla(); b, n, p = 6.78, 6, 2.5; X = lambda q: q - 7.5
    m.barra((X(0), b, 0), (X(W0), b, 0), .15, .15, 'ACERO'); m.barra((X(0), yCuerda(0), 0), (X(W0), yCuerda(W0), 0), .16, .16, 'ACERO')
    for i in range(n + 1): (m.barra((X(i * p), b, 0), (X(i * p), yCuerda(i * p), 0), .11, .11, 'ACERO') if i else m.barra((X(0) + .08, b, 0), (X(0) + .08, yCuerda(0) + .1, 0), .17, .17, 'ACERO'))
    for i in range(n):
        for s in (-.045, .045): m.barra((X(i * p), yCuerda(i * p), s), (X((i + 1) * p), b, s), .035, .09, 'ACERO', (0, 0, 1))
    for i in range(n + 1):
        for y in (b, yCuerda(i * p)): m.caja(X(i * p) - .17, X(i * p) + .17, y - .16, y + .16, -.012, .012, 'ACERO')
    for i in (2, 4): m.caja(X(i * p) - .05, X(i * p) + .05, b + .08, b + .2, -.10, .10, 'ACERO')
    return m
def largueros(w0, w1):                                      # polines en C, paralelos al vidrio, a cada metro y medio
    m = Malla()
    for i in range(11):
        q = min(i * 1.5, W0 - .3); y = ALTA + (CANAL - ALTA) * q / W0 - .03; m.caja(q - .035, q - .028, y - .2, y, w0, w1, 'POLIN'); m.caja(q - .035, q + .035, y - .006, y, w0, w1, 'POLIN'); m.caja(q - .035, q + .035, y - .2, y - .194, w0, w1, 'POLIN')
        for w in (w0 + .05, w1 - .05): m.caja(q - .05, q + .05, y - .30, y - .02, w - .01, w + .01, 'ACERO')
    for f in (1 / 3, 2 / 3): w = mz(w0, w1, f); m.barra((.2, yCuerda(0) + .06, w), (W0 - .4, yCuerda(W0) + .1, w), .022, .022, 'GALV')
    return m
def contravientos(i, k):                                    # cruces de varilla en el techo y tirantes abajo
    m = Malla(); u0 = i * W0; w0, w1 = marco_(k), marco_(k + 1)
    for a, b in ((0, 7.5), (7.5, 15)): m.barra((u0 + a, yCuerda(a) - .12, w0), (u0 + b, yCuerda(b) - .12, w1), .03, .03, 'GALV'); m.barra((u0 + b, yCuerda(b) - .12, w0), (u0 + a, yCuerda(a) - .12, w1), .03, .03, 'GALV')
    return m
def tirantes(i):
    m = Malla()
    for q in (5., 10.): m.barra((i * W0 + q, 6.86, marco_(0)), (i * W0 + q, 6.86, marco_(PK - 1)), .055, .055, 'ACERO')
    return m
def montantes(u0, w0, w1, vidrio=False):                    # el diente: bastidor y, encima, la cancelería
    m = Malla()
    for y in (7.58, ALTA - .18): m.barra((u0, y, w0), (u0, y, w1), .10, .14, 'ACERO')
    for w in np.linspace(w0, w1, 4): m.caja(u0 - .05, u0 + .05, 7.5, ALTA - .12, w - .04, w + .04, 'ACERO', 'tb')
    return m
def ventanal(u0, w0, w1, s):
    m = Malla(); x = u0 - .07; n = 3; r = azar(s)
    for y in (7.62, 8.86, ALTA - .22): m.caja(x - .05, x + .03, y - .035, y + .035, w0 + .02, w1 - .02, 'BLANCO')
    for j in range(n + 1): w = mz(w0 + .03, w1 - .03, j / n); m.caja(x - .055, x + .03, 7.6, ALTA - .2, w - .03, w + .03, 'BLANCO', 'tb')
    for j in range(n):
        a, b = mz(w0, w1, j / n) + .05, mz(w0, w1, (j + 1) / n) - .05
        for y0, y1, abre in ((7.65, 8.83, r.random() < .22), (8.89, ALTA - .25, False)):
            o = .34 if abre else 0
            m.cara([(x - o, y0 + .02 * o, a), (x - o, y0 + .02 * o, b), (x, y1, b), (x, y1, a)], 'VIDRIOALTO')
            if o: m.barra((x - o, y0, a), (x - o, y0, b), .04, .04, 'BLANCO'); m.barra((x - o, y0, a), (x, y1, a), .03, .04, 'BLANCO'); m.barra((x - o, y0, b), (x, y1, b), .03, .04, 'BLANCO')
    return m
def paño_techo(j, tras=True):                               # tramo de techo de 4.5 m: la lámina baja del lado alto al canalón, con sus costillas a favor del agua
    m = Malla(); a, b = -.16, W0 - .42; f = lambda x: ALTA + (CANAL - ALTA) * x / W0 + .05; w0 = j * 4.5; n = 9; p = 4.5 / n; i = 0
    for i in range(n):
        z0, z1, z2, z3, z4 = (w0 + p * (i + q) for q in (0, .84, .88, .96, 1.)); h = .055
        luz_ = tras and i == 4; tr = [(a, b, 'TECHO')] if not luz_ else [(a, 2.6, 'TECHO'), (2.6, 12.4, 'TRAS'), (12.4, b, 'TECHO')]
        for x0, x1, mt in tr:
            for (za, ha), (zb, hb) in zip([(z0, 0), (z1, 0), (z2, h), (z3, h)], [(z1, 0), (z2, h), (z3, h), (z4, 0)]): m.cara([(x0, f(x0) + ha, za), (x1, f(x1) + ha, za), (x1, f(x1) + hb, zb), (x0, f(x0) + hb, zb)], mt)
    w1 = w0 + 4.5; m.cara([(a, f(a) - .07, w1), (b, f(b) - .07, w1), (b, f(b) - .07, w0), (a, f(a) - .07, w0)], 'INTERIOR'); m.cara([(b, f(b) - .07, w0), (b, f(b) - .07, w1), (b, f(b), w1), (b, f(b), w0)], 'TECHO'); m.cara([(a, f(a) - .07, w1), (a, f(a) - .07, w0), (a, f(a), w0), (a, f(a), w1)], 'TECHO')
    for w in (w0, w1): m.cara([(a, f(a) - .07, w), (b, f(b) - .07, w), (b, f(b), w), (a, f(a), w)], 'TECHO')
    return m
def remates(i):                                             # caballete, canalón, tapas de las orillas y extractores
    m = Malla(); u0 = i * W0; f = lambda x: ALTA + (CANAL - ALTA) * x / W0 + .05; a, b = -.16, W0 - .42
    m.caja(u0 + a - .05, u0 + a + .26, f(0) + .05, f(0) + .085, -.18, PL + .18, 'BLANCO'); m.caja(u0 + a - .07, u0 + a - .045, f(0) - .24, f(0) + .085, -.18, PL + .18, 'BLANCO')
    for w0, w1 in ((-.20, -.02), (PL + .02, PL + .20)):
        y = lambda x, d: f(x) + d
        m.cara([(u0 + a, y(a, -.26), w0), (u0 + W0 - .2, y(W0 - .2, -.26), w0), (u0 + W0 - .2, y(W0 - .2, .09), w0), (u0 + a, y(a, .09), w0)], 'BLANCO'); m.cara([(u0 + a, y(a, .09), w0), (u0 + W0 - .2, y(W0 - .2, .09), w0), (u0 + W0 - .2, y(W0 - .2, .09), w1), (u0 + a, y(a, .09), w1)], 'BLANCO'); m.cara([(u0 + a, y(a, -.26), w0), (u0 + W0 - .2, y(W0 - .2, -.26), w0), (u0 + W0 - .2, y(W0 - .2, -.26), w1), (u0 + a, y(a, -.26), w1)], 'BLANCO2'); m.cara([(u0 + a, y(a, -.26), w1), (u0 + W0 - .2, y(W0 - .2, -.26), w1), (u0 + W0 - .2, y(W0 - .2, .09), w1), (u0 + a, y(a, .09), w1)], 'BLANCO')
    c0, c1 = u0 + W0 - .46, u0 + W0 - .08; m.caja(c0, c1, CANAL - .20, CANAL - .185, 0, PL, 'GALV'); m.caja(c0, c0 + .015, CANAL - .2, CANAL + .03, 0, PL, 'GALV'); m.caja(c1 - .015, c1, CANAL - .2, CANAL + .06, 0, PL, 'GALV')
    m.caja(u0 - .12, u0 + .05, CANAL - .12, 7.58, 0, PL, 'BLANCO')
    for k in range(4): extractor(m, u0 + 3.1, f(3.1), 7.2 + k * 13.2)
    return m
def extractor(m, x, y, z):                                  # extractor de gallo: gira con el viento
    m.caja(x - .42, x + .42, y - .08, y + .07, z - .42, z + .42, 'TECHO'); m.torno((x, y, z), (0, 1, 0), [(.30, 0), (.28, .36)], 'GALV', 18); n = 20
    P = [(.285, .36), (.37, .44), (.42, .58), (.41, .72), (.33, .84), (.16, .91), (.01, .93)]; m.torno((x, y, z), (0, 1, 0), [(r * .86, h) for r, h in P], 'GRISO', 18)
    for k in range(n):
        a0 = k * 2 * math.pi / n
        for (r0, h0), (r1, h1) in zip(P[:-1], P[1:]): t0, t1 = a0 + h0 * .5, a0 + h1 * .5; m.cara([(x + r0 * math.cos(t0), y + h0, z + r0 * math.sin(t0)), (x + r0 * .97 * math.cos(t0 + .21), y + h0, z + r0 * .97 * math.sin(t0 + .21)), (x + r1 * .97 * math.cos(t1 + .21), y + h1, z + r1 * .97 * math.sin(t1 + .21)), (x + r1 * math.cos(t1), y + h1, z + r1 * math.sin(t1))], 'GALV')

# ——— fachada ———
def rodapie(u0, u1, H, pone, k0=4., y0=-.3):                # ladrillo de 1.2 m con castillos y dala
    m = Malla(); muro(m, u0, u1, cte(y0), cte(ZOC), H, lambda u, y, s: pone(u, y, .09), 'LADRILLO', False); D = sorted(h for h in H if h[2] <= .9); tr = []; u = u0
    for h in D: tr.append((u, h[0])); u = h[1]
    tr.append((u, u1))
    for a, b in tr:
        if b - a < .05: continue
        caja_(m, pone, a, b, ZOC - .07, ZOC + .05, .0, .135, 'CONCRETO'); n = max(1, math.ceil((b - a) / k0))
        for j in range(n + 1): c = mz(a + .1, b - .1, j / n); caja_(m, pone, c - .1, c + .1, y0, ZOC - .07, .0, .115, 'CONCRETO')
    return m
def caja_(m, pone, a, b, y0, y1, s0, s1, mat):              # caja pegada a un muro
    P = [pone(u, y, s) for s in (s1, s0) for u, y in ((a, y0), (b, y0), (b, y1), (a, y1))]; x = [p[0] for p in P]; y = [p[1] for p in P]; z = [p[2] for p in P]; m.caja(min(x), max(x), min(y), max(y), min(z), max(z), mat)
def bajante(m, x, y1, z=-.16):                              # bajada de agua con su embudo y abrazaderas
    m.caja(x - .20, x + .20, y1 - .42, y1 - .04, z - .20, z + .06, 'BLANCO'); m.caja(x - .23, x + .23, y1 - .07, y1 - .02, z - .23, z + .06, 'BLANCO'); m.caja(x - .065, x + .065, .32, y1 - .4, z - .07, z + .05, 'BLANCO'); m.barra((x, .36, z - .01), (x, .12, z - .24), .13, .12, 'BLANCO')
    for y in (1.6, 3.4, 5.2): m.caja(x - .10, x + .10, y, y + .05, z - .085, z + .16, 'BLANCO2')
def canceleria(m, a, b, y0, y1, z, paso=1.22, fondo=.07, mat='BLANCO', vid='VIDRIO', anc=.032, z_vid=None):
    n = max(1, round((b - a) / paso)); zv = z if z_vid is None else z_vid; m.cara([(a, y0, zv), (b, y0, zv), (b, y1, zv), (a, y1, zv)], vid)
    for i in range(n + 1): u = mz(a + anc, b - anc, i / n); m.caja(u - anc, u + anc, y0, y1, z - fondo, z + .04, mat)
    for y in (y0, y1): m.caja(a - .02, b + .02, y - .04, y + .04, z - fondo - .02, z + .05, mat)
def cifras():                                               # números de los andenes, con la letra de Blender, sin serif
    R = {}
    for n in range(1, 9):
        c = bpy.data.curves.new('n%d' % n, 'FONT'); c.body = str(n); c.size = 1.; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = .0; c.offset = .018; o = bpy.data.objects.new('n', c); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); R[n] = ([tuple(v.co) for v in me.vertices], [tuple(p.vertices) for p in me.polygons]); bpy.data.objects.remove(o)
    return R
LOGO = [[(0, 350), (-303.11, 175), (-303.11, -175), (-21, -337.88), (-21, 35.36), (-81, 70), (-81, -254.74), (-261.11, -150.75), (-261.11, 150.75), (0, 301.5)], [(0, 350), (303.11, 175), (303.11, -175), (21, -337.88), (21, 35.36), (81, 70), (81, -254.74), (261.11, -150.75), (261.11, 150.75), (0, 301.5)], [(71 * math.cos(a * GR), 146 + 71 * math.sin(a * GR)) for a in range(0, 360, 8)]]
def simbolo(x, y, z, r, grueso=.14, mat='MARINO', canto='MARINO'):      # el símbolo de IMAX en volumen; r: medio ancho
    m = Malla(); k = r / 303.11
    for P in LOGO:
        p = [(x + a * k, y + b * k) for a, b in P]; n = len(p); m.cara([(a, b, z - grueso) for a, b in p], mat); m.cara([(a, b, z) for a, b in p[::-1]], mat)
        for i in range(n): a, b = p[i], p[(i + 1) % n]; m.cara([(a[0], a[1], z), (b[0], b[1], z), (b[0], b[1], z - grueso), (a[0], a[1], z - grueso)], canto)
    return m

# ——— andén ———
def rampa(c):                                               # baja hacia la nave; el murete queda a nivel arriba
    m = Malla(); a, b = c - CW / 2 + .25, c + CW / 2 - .25; m.cara([(a - .14, .02, -LR), (b + .14, .02, -LR), (b + .14, -HONDO, FONDO), (a - .14, -HONDO, FONDO)], 'LOSA'); pen = HONDO / (LR + FONDO)
    for k in range(1, 40): z = -LR + k * .40; y = .02 - (z + LR) * (HONDO + .02) / (LR + FONDO); m.cara([(a, y + .006, z), (b, y + .006, z), (b, y + .004, z + .05), (a, y + .004, z + .05)], 'CONCRETO2')      # rayado para que agarre la llanta
    for s in (-1, 1):
        u = a - .12 if s < 0 else b + .12; m.perfil([(-LR, -.25), (-LR, .25), (0, .25), (0, -HONDO - .1), (-LR * .3, -HONDO)], u - .12, u + .12, 'CONCRETO'); m.caja(u - .13, u + .13, .25, .285, -LR - .01, -.0, 'AMARILLO'); m.caja(u - .13, u + .13, .0, .285, -LR - .025, -LR, 'FRANJA'); x = u
        for k in range(7): z = -LR + .5 + k * 1.9; m.tubo((x, .28, z), (x, 1.22, z), .024, 'GALV', 8); m.torno((x, .28, z), (0, 1, 0), [(.06, 0), (.06, .012), (1e-4, .012)], 'GALV', 8)
        for y in (.74, 1.20): m.tubo((x, y, -LR + .5), (x, y, -LR + .5 + 6 * 1.9), .024, 'GALV', 8)
        g = a + .28 if s < 0 else b - .28; y = lambda z: .02 - (z + LR) * (HONDO + .02) / (LR + FONDO); m.cano([(g - s * .25, y(-7.6) + .05, -7.6), (g, y(-7) + .22, -7), (g, y(1.5) + .22, 1.5)], .07, 'AMARILLO', 10)      # guías para la llanta
        for z in (-6, -3.4, -.8, 1.4): m.tubo((g, y(z), z), (g, y(z) + .2, z), .05, 'AMARILLO', 8)
        x = u + s * .46; m.torno((x, 0, -.62), (0, 1, 0), [(.11, 0), (.11, 1.05), (.08, 1.12), (1e-4, 1.14)], 'AMARILLO', 16); m.torno((x, 0, -.62), (0, 1, 0), [(.114, .70), (.114, .86)], 'NEGRO', 16)
    m.caja(a, b, -HONDO - .06, -HONDO * .965 + .0, FONDO - .66, FONDO - .30, 'GRISO')
    for k in range(30): x = mz(a + .05, b - .05, k / 29); m.caja(x - .02, x + .02, -HONDO * .965, -HONDO * .965 + .018, FONDO - .65, FONDO - .31, 'GALV')
    return m
def cochera(c, n, cif):                                     # el hueco techado, el frente del andén, la cortina y el sello de hule
    m = Malla(); a, b, F = c - CW / 2, c + CW / 2, FONDO; pi = lambda u, y, s: (a + s, y, u); pd = lambda u, y, s: (b - s, y, u); fo = lambda u, y, s: (u, y, F - s)
    for p in (pi, pd): muro(m, 0, F, cte(ZOC), cte(CH), [], p, 'LAMINA'); muro(m, 0, F, cte(0), cte(ZOC), [], lambda u, y, s, p=p: p(u, y, .05), 'LADRILLO', False); muro(m, 0, F, cte(-HONDO - .05), cte(0), [], lambda u, y, s, p=p: p(u, y, .06), 'CONCRETO', False); caja_(m, p, 0, F, ZOC - .05, ZOC + .04, 0, .09, 'CONCRETO')
    m.caja(a, b, CH, CH + .12, 0, F, 'BLANCO2'); pa, pb, ph = c - 1.5, c + 1.5, 3.2; muro(m, a, b, cte(0), cte(CH), [(pa, pb, -.1, ph)], fo, 'LAMINA'); m.caja(a, b, -HONDO - .1, 0, F, F + .3, 'CONCRETO')
    for k in range(6):                                      # cortina por tableros, con su junta, dos mirillas y jaladera
        y0, y1 = ph * k / 6, ph * (k + 1) / 6; m.caja(pa, pb, y0 + .012, y1 - .012, F + .06, F + .12, 'CORTINA'); m.caja(pa + .05, pb - .05, y0 + .15, y0 + .19, F + .045, F + .07, 'CORTINA'); m.caja(pa + .05, pb - .05, y1 - .19, y1 - .15, F + .045, F + .07, 'CORTINA')
        if k == 3:
            for s in (-1, 1): m.caja(c + s * .78 - .30, c + s * .78 + .30, y0 + .13, y1 - .13, F + .03, F + .06, 'GRISO'); m.caja(c + s * .78 - .26, c + s * .78 + .26, y0 + .165, y1 - .165, F + .022, F + .032, 'VIDRIOALTO')
    m.caja(pa, pb, 0, .06, F + .03, F + .1, 'GOMA'); m.caja(c - .1, c + .1, .62, .68, F + .02, F + .06, 'NEGRO')
    for s in (-1, 1): m.caja(c + s * 1.56 - .06, c + s * 1.56 + .06, 0, ph + .12, F - .05, F + .03, 'BLANCO')
    m.caja(pa - .12, pb + .12, ph, ph + .13, F - .05, F + .03, 'BLANCO')
    for s in (-1, 1):                                       # sello: cojines laterales con su raya guía y cabezal
        x0, x1 = c + s * 1.31, c + s * 1.70; m.caja(x0, x1, .02, 3.12, F - .32, F - .04, 'GOMA'); m.caja(c + s * 1.40, c + s * 1.45, .05, 3.0, F - .33, F - .31, 'AMARILLO')
        for k in range(1, 5): m.caja(x0, x1, k * .62 - .012, k * .62 + .012, F - .335, F - .30, 'NEGRO')
        xx = c + s * 1.02; m.caja(xx - .17, xx + .17, -.66, -.10, F - .05, F, 'GALV')
        for k in range(5): m.caja(xx - .145, xx + .145, -.63 + k * .105, -.63 + k * .105 + .095, F - .16, F - .04, 'GOMA')
        m.caja(c + s * .98 - .04, c + s * .98 + .04, -.005, .02, F - .05, F + .3, 'AMARILLO')
    m.caja(c - 1.70, c + 1.70, 2.84, 3.46, F - .36, F - .04, 'GOMA'); m.caja(c - 1.0, c + 1.0, -.16, .012, F - .06, F + .2, 'GALV')
    x = b - .34; m.caja(x - .11, x + .11, 1.55, 2.15, F - .17, F - .04, 'NEGRO'); m.torno((x, 2.01, F - .17), (0, 0, -1), [(.066, 0), (.066, .03), (1e-4, .03)], 'GRISO', 12); m.torno((x, 1.72, F - .17), (0, 0, -1), [(.066, 0), (.066, .03), (1e-4, .03)], 'FOCOV', 12)      # semáforo
    m.barra((a + .34, 3.0, F - .05), (a + .34, 3.0, F - .75), .05, .05, 'AMARILLO'); m.torno((a + .34, 3.0, F - .75), (.25, -.5, -.8), [(.05, 0), (.11, .10), (.12, .16), (1e-4, .15)], 'AMARILLO', 12); m.caja(c - 1.3, c + 1.3, CH - .09, CH, F * .5 - .07, F * .5 + .07, 'LUZF')
    for s in (-1, 1): m.caja(c + s * (CW / 2 + .03) - .11, c + s * (CW / 2 + .03) + .11, 0, CH, -.145, .05, 'BLANCO')
    m.caja(a - .14, b + .14, CH, CH + .24, -.17, .05, 'BLANCO')
    m.caja(c - .62, c + .62, CH + .36, CH + 1.44, -.115, -.03, 'MARINO'); v, f = cif[n]; b0 = len(m.v); m.v.extend([(c + p[0] * 1.02, CH + .90 + p[1] * 1.02, -.122) for p in v])
    for q in f: m.f.append(tuple(b0 + k for k in q)); m.m.append(m.im('BLANCO')); m.s.append(False)
    return m
def foco(m, x, y, z=-.04): m.caja(x - .16, x + .16, y, y + .22, z - .20, z, 'GRISO'); m.cara([(x - .13, y - .002, z - .19), (x + .13, y - .002, z - .19), (x + .13, y - .002, z - .03), (x - .13, y - .002, z - .03)], 'LUZ')
def puerta(u, pone, alto=2.2):
    m = Malla(); q = lambda a, b, y0, y1, s0, s1, mt: caja_(m, pone, a, b, y0, y1, s0, s1, mt); q(u, u + 1, .02, alto, -.02, .035, 'PUERTA'); q(u - .08, u, 0, alto + .08, -.02, .07, 'BLANCO'); q(u + 1, u + 1.08, 0, alto + .08, -.02, .07, 'BLANCO'); q(u - .08, u + 1.08, alto, alto + .08, -.02, .07, 'BLANCO'); q(u + .32, u + .68, 1.35, 1.95, .03, .045, 'VIDRIOALTO'); q(u + .08, u + .92, .98, 1.05, .03, .10, 'ACERO'); q(u - .4, u + 1.4, alto + .36, alto + .44, 0, 1.05, 'BLANCO')
    for s in (-.34, 1.34): a = pone(u + s, alto + .40, .95); b = pone(u + s, alto + .95, .03); m.barra(a, b, .025, .025, 'GALV')
    q(u + .36, u + .64, alto + .14, alto + .26, .02, .10, 'GRISO'); q(u - .5, u + 1.5, -.02, .03, .04, 1.3, 'CONCRETO'); return m

# ——— la oficina: dos niveles de vidrio en la esquina, con su entrada, luz y gente adentro ———
def oficina():
    a, b, h, g = OFI; R = {k: Malla() for k in ('losas', 'marco', 'vidrio', 'dentro', 'alero')}; L = R['losas']; z1 = 8.5
    L.caja(a - .3, b + .3, -.1, .20, -g - .35, z1, 'CONCRETO'); L.caja(a, b, 3.35, 3.68, -g + .12, z1, 'BLANCO2'); L.caja(a, b, 6.72, 6.98, -g + .12, z1, 'BLANCO2'); L.caja(a - .02, a + .1, .2, 7, 0, z1, 'MUROI'); L.caja(b - .1, b + .02, .2, 7, 0, z1, 'MUROI'); L.caja(a, b, .2, 7, z1, z1 + .12, 'MUROI')
    for x in (a + .25, (a + b) / 2, b - .25): L.caja(x - .14, x + .14, .2, 6.9, .5, .78, 'ACERO')
    M = R['marco']; n = 7; V = R['vidrio']; p0, p1 = 5.03, 7.57
    for i in range(n + 1):
        u = mz(a, b, i / n); M.caja(u - .032, u + .032, .22, h, -g - .13, -g + .03, 'BLANCO', 'tb')
    for y, al in ((.24, .05), (2.62, .035), (3.52, .20), (4.62, .03), (h - .03, .05)): M.caja(a - .04, b + .04, y - al, y + al, -g - .10, -g + .04, 'BLANCO')
    for i in range(n):
        u, w = mz(a, b, i / n) + .03, mz(a, b, (i + 1) / n) - .03; r = azar(i + 3)
        for y0, y1 in ((.28, 2.59), (2.65, 3.33), (3.71, 4.60), (4.64, h - .07)):
            if y1 < 2.7 and p0 - .3 < (u + w) / 2 < p1 + .3: continue
            d = (r.random() - .5) * .006; V.cara([(u, y0, -g - .01 + d), (w, y0, -g - .01 - d), (w, y1, -g - .01 - d), (u, y1, -g - .01 + d)], 'VIDRIO')
    for s, x in ((-1, a), (1, b)):
        for z in (-g, 0.): M.caja(x - .05, x + .05, .2, h, z - .05, z + .05, 'BLANCO', 'tb')
        for y, al in ((.24, .05), (3.52, .20), (h - .03, .05)): M.caja(x - .05, x + .05, y - al, y + al, -g, 0, 'BLANCO')
        V.cara([(x, .28, -g), (x, .28, 0), (x, 3.33, 0), (x, 3.33, -g)], 'VIDRIO'); V.cara([(x, 3.71, -g), (x, 3.71, 0), (x, h - .07, 0), (x, h - .07, -g)], 'VIDRIO')
    # entrada: dos hojas de cristal con jaladera, marquesina de madera por debajo y dos postes
    pm = (p0 + p1) / 2; V.cara([(pm - 1.0, .22, -g - .02), (pm - .02, .22, -g - .02), (pm - .02, 2.58, -g - .02), (pm - 1.0, 2.58, -g - .02)], 'CRISTAL'); V.cara([(pm + .02, .22, -g - .02), (pm + 1.0, .22, -g - .02), (pm + 1.0, 2.58, -g - .02), (pm + .02, 2.58, -g - .02)], 'CRISTAL')
    for s in (-1, 1):
        M.caja(pm + s * .03 - .025, pm + s * .03 + .025, .22, 2.58, -g - .05, -g + .01, 'ALUM'); M.caja(pm + s * 1.02 - .04, pm + s * 1.02 + .04, .22, 2.62, -g - .10, -g + .03, 'BLANCO'); M.tubo((pm + s * .14, .9, -g - .11), (pm + s * .14, 1.75, -g - .11), .018, 'CROMO', 8)
        for y in (.98, 1.67): M.tubo((pm + s * .14, y, -g - .11), (pm + s * .14, y, -g - .02), .012, 'CROMO', 6)
        V.cara([(pm + s * 1.06, .28, -g - .01), (pm + s * (1.27), .28, -g - .01), (pm + s * 1.27, 2.59, -g - .01), (pm + s * 1.06, 2.59, -g - .01)], 'VIDRIO')
    A = R['alero']; A.caja(pm - 2.1, pm + 2.1, 2.82, 3.02, -g - 2.3, -g - .1, 'BLANCO'); A.caja(pm - 2.02, pm + 2.02, 2.80, 2.825, -g - 2.22, -g - .1, 'MADERA')
    for s in (-1, 1): A.caja(pm + s * 1.86 - .06, pm + s * 1.86 + .06, .0, 2.82, -g - 2.12, -g - 2.0, 'BLANCO'); A.caja(pm + s * .9 - .09, pm + s * .9 + .09, 2.788, 2.802, -g - 1.3, -g - 1.12, 'LUZ')
    A.caja(a - .62, b + .62, h, h + .36, -g - 1.15, .2, 'BLANCO'); A.caja(a - .55, b + .55, h - .03, h + .005, -g - 1.08, -.02, 'MADERA'); A.caja(a - .64, b + .64, h + .355, h + .40, -g - 1.18, .22, 'GALV')
    for i in range(n): u = mz(a, b, (i + .5) / n); A.caja(u - .08, u + .08, h - .045, h - .028, -g - .66, -g - .5, 'LUZ')
    A.caja(pm - 2.6, pm + 2.6, -.04, .10, -g - 3.0, -g - .3, 'CONCRETO'); A.caja(pm - 1.1, pm + 1.1, .10, .115, -g - 1.5, -g - .4, 'GOMA')
    # adentro: recepción abajo y escritorios arriba
    D = R['dentro']; D.caja(a + .1, b - .1, .2, .215, -g + .15, z1, 'PISO'); D.caja(a + .1, b - .1, 3.68, 3.70, -g + .15, z1, 'ALFOMBRA')
    for y in (3.32, 6.69):
        for x in np.arange(a + 1.1, b - .5, 2.1): D.caja(x - .07, x + .07, y - .015, y + .01, -g + .6, z1 - 1.4, 'LUZ')
    D.caja(7.9, 11.0, .2, 1.28, 3.6, 4.3, 'MADERA'); D.caja(7.8, 11.1, 1.28, 1.34, 3.45, 4.35, 'PAPEL'); D.caja(7.2, 11.5, .2, 3.3, 6.0, 6.1, 'MADERA'); D.mete(simbolo(9.3, 2.35, 5.99, .48, .05))
    for x, z in ((2.1, 1.0), (2.1, 3.2)): D.caja(x - .45, x + .45, .38, .62, z - .9, z + .9, 'TELA2'); D.caja(x - .48, x - .30, .38, 1.0, z - .9, z + .9, 'TELA2'); D.caja(x - .4, x + .4, .22, .38, z - .85, z + .85, 'GRISO')
    D.caja(3.1, 3.9, .55, .6, 1.5, 2.7, 'MADERA'); D.caja(3.2, 3.25, .2, .55, 1.6, 2.6, 'NEGRO'); D.caja(3.75, 3.8, .2, .55, 1.6, 2.6, 'NEGRO')
    for k in range(16): D.caja(a + .3, a + 1.5, .2 + k * .218, .25 + k * .218, 3.9 + k * .27, 4.2 + k * .27, 'MADERA')
    for i, x in enumerate((1.9, 4.5, 7.1, 9.7)):
        D.caja(x - .2, x + 1.5, 4.40, 4.44, .1, .9, 'PAPEL'); D.caja(x - .16, x - .11, 3.7, 4.4, .14, .86, 'GALV'); D.caja(x + 1.41, x + 1.46, 3.7, 4.4, .14, .86, 'GALV'); D.caja(x + .35, x + .95, 4.58, 4.95, .46, .49, 'NEGRO'); D.caja(x + .6, x + .7, 4.44, 4.6, .5, .55, 'NEGRO'); D.caja(x + .4, x + .9, 4.12, 4.2, 1.1, 1.6, 'TELA'); D.caja(x + .42, x + .88, 4.2, 4.8, 1.55, 1.63, 'TELA'); D.tubo((x + .65, 3.7, 1.35), (x + .65, 4.12, 1.35), .03, 'NEGRO', 8)
    for x in (4.3, 8.0): D.caja(x - .02, x + .02, 3.7, 6.7, 2.6, z1, 'CRISTAL')
    D.caja(a + .1, b - .1, 3.7, 6.7, z1 - 1.3, z1 - 1.26, 'MUROI'); return R
def cuartos(u0, y0, y1, z1=3.4):                            # detrás de las ventanas corridas: cuartos con luz, persianas y muebles
    m = Malla(); a, b = u0 + 1.9, u0 + 13.1; f = y0 - .95; t = y1 + .45; m.cara([(a, f, z1), (b, f, z1), (b, t, z1), (a, t, z1)], 'MUROI'); m.cara([(a, f, .1), (b, f, .1), (b, f, z1), (a, f, z1)], 'ALFOMBRA'); m.cara([(a, t, .1), (b, t, .1), (b, t, z1), (a, t, z1)], 'MUROI'); r = azar(int(u0 + y0 * 10))
    for x in (a, mz(a, b, .34), mz(a, b, .68), b): m.cara([(x, f, .1), (x, f, z1), (x, t, z1), (x, t, .1)], 'MUROI')
    for x in np.arange(a + 1.2, b, 2.4): m.caja(x - .5, x + .5, t - .03, t - .01, 1.2, 1.5, 'LUZF')
    for i in range(9):
        if r.random() < .55: x = u0 + 2 + i * 1.222; d = (y1 - y0) * r.choice([.25, .4, .7]); m.caja(x + .05, x + 1.17, y1 - d, y1, .09, .10, 'TELA2')
    for x in (a + 1.0, a + 5.0, a + 8.8): m.caja(x, x + 1.6, f + .7, f + .74, .6, 1.3, 'PAPEL'); m.caja(x + .4, x + 1., f + .86, f + 1.22, .9, .93, 'NEGRO')
    return m

def arma(cif):
    # acero: columnas que se levantan girando sobre su base, armaduras que bajan de la grúa, polines, contravientos y bastidor del diente
    col = columna().datos('columna'); arm = armadura().datos('armadura')
    for g in range(PN + 1):
        for k in range(PK):
            a, d = .022 + .095 * (1 - g / PN) + .004 * (PK - 1 - k), .045; M = sitio(.32 if g == 0 else PA - .32 if g == PN else g * W0, .02, marco_(k))
            pieza(col, (lambda t, a=a, d=d: None if q_(t, a, d) <= 0 else () if q_(t, a, d) >= 1 else Matrix.Rotation(-(1 - cae(q_(t, a, d))) * 88 * GR, 4, 'Y')), 'columna', M)
    for i in range(PN):
        for k in range(PK):
            n = PK - 1 - k if i & 1 else k; a, d = (tArma(i) + .005 * n, .045) if i >= 4 else (tArma(i) + .007 * n, .06); M = sitio(i * W0 + 7.5, 0, marco_(k)); espera = i == 3 and k == PK - 1
            def f(t, a=a, d=d, espera=espera):
                q = q_(t, a, d)
                if q <= 0 and not (espera and t > .158): return None
                if q >= 1: return ()
                c = 1 - cae(q); kk = nace(cl((t - .158) / .03)) if espera else nace(q); T = Matrix.Translation((0, 0, 8.)); return T @ Matrix.Translation((0, 0, c * (3.6 if espera else 4.6))) @ Matrix.Rotation(-c * 14 * GR, 4, 'Z') @ Matrix.Diagonal((kk, kk, kk, 1)) @ T.inverted()
            pieza(arm, f, 'armadura', M)
        la, ld = (tArma(i) + .045, .028) if i >= 4 else (tArma(i) + .065, .05); o = orden(i)
        for k in range(PK - 1):
            r = PK - 2 - k; pieza(largueros(marco_(k) + .02, marco_(k + 1) - .02), llega(la + ld * .62 * r / (PK - 1), ld * .45, (7.5, 9, marco_(k) + 4.5), 1.8, 0, 0, 0), 'polines', sitio(i * W0))
            if k in (0, 3, 5): pieza(contravientos(i, k), desde(la + ld + .008 + .002 * r), 'contra')
        pieza(tirantes(i), desde(la + ld + .004), 'tirantes'); mo = .27 + .19 * o
        for j in range(6):
            w0, w1 = j * 9., j * 9. + 9; pieza(montantes(i * W0, max(w0, .05), min(w1, PL - .05)), llega(mo + .035 * (5 - j) / 5, .02, (i * W0, 8.8, w0 + 4.5), 1., 0, -.8), 'bastidor')
        # techo por tramos, del fondo al frente; luego remates, canalón y extractores
        for j in range(12): pieza(paño_techo(j), llega(.32 + .19 * o + .0055 * (11 - j), .075, (7.5, 9, j * 4.5 + 2.2), 2.4), 'techo', sitio(i * W0))
        pieza(remates(i), desde(.32 + .19 * o + .0605 + .078), 'remates'); vi = .40 + .20 * o
        for j in range(12): pieza(ventanal(i * W0, j * 4.5, j * 4.5 + 4.5, i * 20 + j), llega(vi + .058 * (11 - j) / 11, .022, (i * W0, 8.8, j * 4.5 + 2.2), .5, 0, -1.3), 'ventanal')
        # fachada: bastidor, rodapié por hiladas y lámina por paños
        u0, u1 = i * W0, i * W0 + W0; H = huecos(i); gi = Malla()
        for y in (1.3, 2.95, 4.35, 6.05, 7.15): muro(gi, u0 + .2, u1 - .2, cte(y), cte(y + .16), H, lambda u, y, s: (u, y, .07), 'POLIN', False); muro(gi, u0 + .2, u1 - .2, cte(y + .15), cte(y + .16), H, lambda u, y, s: (u, y, .07), 'POLIN', False)
        for h in H:
            for x in h[:2]: gi.caja(x - .06, x + .06, max(0, h[2]), min(h[3] + .1, CANAL), .06, .2, 'ACERO')
            gi.caja(h[0], h[1], h[3], h[3] + .14, .06, .2, 'ACERO')
        for x in (u0 + 5, u0 + 10):
            if not any(h[0] < x < h[1] for h in H): gi.caja(x - .07, x + .07, 0, techoY(x) - .3, .06, .22, 'ACERO')
        pieza(gi, llega(.365 + .17 * o, .05, (u0 + 7.5, 4, 0), .8, -1.5), 'bastidorF'); br = .43 + .16 * o; pieza(rodapie(u0, u1, H, frente), brota(br, .05, (u0, -.05, 0), curva=lambda q: q), 'rodapie')
        for j in range(6):
            m = Malla(); muro(m, u0 + j * 2.5 + .004, u0 + j * 2.5 + 2.496, cte(ZOC - .02), techoY_(u0), H, frente, 'LAMINA')
            if m.f: pieza(m, llega(.48 + .17 * o + .011 * (5 - j), .075, (u0 + j * 2.5 + 1.25, 5, 0), .5, -1.7, 0, 0, 5), 'lamina')
        m = Malla(); fin = .48 + .17 * o + .055 + .076
        m.caja(u0 - .20, u0 + .20, 0, CANAL + .08 if i else ALTA, -.16, .08, 'BLANCO'); m.caja(u0 - .17, u0 + .06, CANAL, ALTA + .05, -.15, .05, 'BLANCO')
        for x in np.arange(u0 + .2, u1, 7.4): (foco(m, x + 3.6, 6.9 if any(abs(x + 3.6 - c) < 1 for c in PAN) else 6.3) if not any(h[0] - .3 < x + 3.6 < h[1] + .3 and h[3] > 6 for h in H) else None)
        if i: bajante(m, u0 - .46, CANAL)
        if i == PN - 1: m.caja(u1 - .20, u1 + .20, 0, CANAL + .1, -.16, .08, 'BLANCO'); bajante(m, u1 - .46, CANAL); m.mete(puerta(u0 + 1.2, frente)); gabinete(m, u0 + 4.3)
        if i == 1:
            for y0, y1 in ((4.5, 5.9), (1.4, 2.8)):
                canceleria(m, u0 + 2, u0 + 13, y0, y1, -.02); m.caja(u0 + 1.9, u0 + 13.1, y0 - .10, y0 - .04, -.24, .05, 'BLANCO'); m.caja(u0 + 1.85, u0 + 13.15, y1 + .06, y1 + .11, -.72, .04, 'BLANCO'); m.mete(cuartos(u0, y0, y1))
                for k in range(5): m.caja(u0 + 1.9, u0 + 13.1, y1 + .02 - .0 * k, y1 + .05, -.68 + k * .13, -.62 + k * .13, 'BLANCO2')
        if i in (2, 3, 4, 5, 6) and i != 2: gabinete(m, u0 + 7.5) if i == 4 else None
        pieza(m, desde(fin), 'remateF'); m = Malla(); at = .44 + .18 * o
        for j in range(6): m = Malla(); muro(m, u0 + j * 2.5, u0 + j * 2.5 + 2.5, cte(-.2), techoY_(u0), [], lambda u, y, s: (u, y, PL + s), 'LAMINA'); pieza(m, llega(at + .008 * (5 - j), .05, (u0 + j * 2.5 + 1.2, 5, PL), .5, 1.7), 'atras')
    # costados
    for u, s, t0 in ((PA, 1, .45), (0., -1, .64)):
        pone = (lambda w, y, d, u=u, s=s: (u + s * d, y, w)); al = CANAL + (.2 if s < 0 else .06); pieza(rodapie(0, PL, [(20, 21, -1, 2.2), (42, 43, -1, 2.2)], pone), brota(t0 - .03, .06, (u, -.05, 0), curva=lambda q: q), 'rodapieL')
        for j in range(12): m = Malla(); muro(m, j * 4.5 + .004, j * 4.5 + 4.496, cte(ZOC - .02), cte(al), [(20, 21, -1, 2.2), (42, 43, -1, 2.2)], pone, 'LAMINA'); pieza(m, llega(t0 + .008 * (11 - j), .07, (u, 4.5, j * 4.5 + 2.2), .5, 0, s * 1.7), 'laminaL')
        m = Malla()
        for w in (20., 42.): m.mete(puerta(w, pone))
        for w in (9., 27., 48.): caja_(m, pone, w - .16, w + .16, 5.6, 5.84, 0, .24, 'GRISO'); caja_(m, pone, w - .13, w + .13, 5.585, 5.6, .04, .22, 'LUZ')
        for w in (0., PL): caja_(m, pone, w - .18, w + .18, 0, al, -.06, .14, 'BLANCO')
        caja_(m, pone, -.1, PL + .1, al - .08, al + .1, -.05, .12, 'BLANCO')
        if s < 0: costado(m, pone)
        pieza(m, desde(t0 + .088 + .072), 'remateL')
    # oficina: losa y marco, cristales uno por uno, alero y lo de adentro
    R = oficina(); a, b, h, g = OFI; c = ((a + b) / 2, 3.5, -1.); pieza(R['losas'], brota(.63, .05, (c[0], 0, 0)), 'ofLosas'); pieza(R['marco'], llega(.70, .07, c, .4, -1.8), 'ofMarco'); pieza(R['alero'], llega(.80, .055, c, 1.3, -1.6), 'ofAlero'); pieza(R['dentro'], desde(.79), 'ofDentro')
    V = R['vidrio']; n = len(V.f)
    for i in range(n): m = Malla(); m.cara([V.v[k] for k in V.f[i]], V.mats[V.m[i]]); q = V.v[V.f[i][0]]; pieza(m, llega(.752 + .045 * i / n, .035, (q[0] + .7, q[1] + .5, q[2]), .25, -1.5, 0, 0, 4), 'ofVidrio')
    s = simbolo(2 * W0 + 7.5, 5.15, -.10, 1.42, .16); pieza(s, lambda t: None if t < .87 else () if t > .93 else (Matrix.Translation((37.5, -.1, 5.15)) @ Matrix.Diagonal((cae(q_(t, .87, .06)),) * 3 + (1,)) @ Matrix.Translation((-37.5, .1, -5.15))), 'simbolo')
    # andenes
    for n, c in enumerate(PAN):
        o = oC(c); pieza(rampa(c), desde(.49 + .14 * o + .02), 'rampa'); pieza(cochera(c, n + 1, cif), llega(.66 + .14 * o, .05, (c, 2.5, 1), 0, -1.4), 'cochera')
def techoY_(u0): return lambda u: ALTA + (CANAL - ALTA) * cl((u - u0) / W0)
def gabinete(m, x):                                         # gabinete contra incendio y toma siamesa
    m.caja(x - .38, x + .38, 1.05, 2.05, -.30, -.03, 'ROJO'); m.caja(x - .30, x + .30, 1.13, 1.97, -.315, -.29, 'VIDRIOALTO'); m.tubo((x + .9, .0, -.35), (x + .9, .62, -.35), .07, 'ROJO', 12)
    for s in (-1, 1): m.tubo((x + .9, .58, -.35), (x + .9 + s * .17, .66, -.52), .055, 'ROJO', 10); m.tubo((x + .9 + s * .17, .66, -.52), (x + .9 + s * .19, .67, -.55), .066, 'CROMO', 10)
def costado(m, pone):                                       # lo que lleva el costado de la oficina: clima, medidores y escalera marina
    for k in range(3):
        w = 9.4 + k * 1.65; x = -1.35; m.caja(x - .5, x + .5, .0, .12, w - .62, w + .62, 'CONCRETO'); m.caja(x - .42, x + .42, .12, 1.25, w - .52, w + .52, 'BLANCO2')
        for j in range(12): m.caja(x - .435, x - .42, .24 + j * .08, .28 + j * .08, w - .48, w + .48, 'GRISO')
        m.torno((x, 1.25, w), (0, 1, 0), [(.36, 0), (.36, .05), (.33, .05), (.33, .01), (1e-4, .01)], 'GRISO', 20); m.cano([(x + .42, .5, w), (x + .9, .5, w), (x + .9, 3.0, w), (x + 1.3, 3.0, w)], .03, 'NEGRO', 6)
    w = 50.8
    for s in (-.24, .24): m.tubo((-.34, .4, w + s), (-.34, 9.3, w + s), .024, 'AMARILLO', 8)
    for k in range(29): m.tubo((-.34, .7 + k * .3, w - .24), (-.34, .7 + k * .3, w + .24), .014, 'AMARILLO', 6)
    for k in range(8):
        y = 2.5 + k * .95; P = [(-.34 - .36 * math.sin(q), y, w - .36 * math.cos(q)) for q in np.linspace(0, math.pi, 9)]; m.cano(P, .016, 'AMARILLO', 5)
    for q in np.linspace(.3, math.pi - .3, 5): m.tubo((-.34 - .36 * math.sin(q), 2.5, w - .36 * math.cos(q)), (-.34 - .36 * math.sin(q), 9.3, w - .36 * math.cos(q)), .012, 'AMARILLO', 5)
    for k in range(3): m.caja(-.34, -.1, 1.15, 1.75, 15.4 + k * .62, 15.9 + k * .62, 'GALV'); m.torno((-.34, 1.50, 15.65 + k * .62), (-1, 0, 0), [(.11, 0), (.11, .07), (1e-4, .08)], 'CRISTAL', 14)
