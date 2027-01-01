# La obra: dos grúas, plataformas de tijera, andamio, excavadora, gente y materiales. Nada de coches ni tráileres.
from base import *
from nave import oC, armadura, columna, largueros
def esta(t, a, b, d=.010): return ss(a, a + d, t) * (1 - ss(b - d, b, t))
def de_cpp(nombre, d, razon=.22, filo=32):                  # una pieza del dibujador en C++, ya con su color
    v = np.round(d[:, :3], 4); u, i = np.unique(v, axis=0, return_inverse=True); i = i.reshape(-1); c = np.zeros((len(u), 3)); n = np.zeros(len(u)); l = d[:, 6:9] / 255.; l = np.where(l <= .04045, l / 12.92, ((l + .055) / 1.055) ** 2.4); np.add.at(c, i, l); np.add.at(n, i, 1); f = i.reshape(-1, 3); f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]; me = mallanp(nombre, u, f, ['COLOR'], suave=True, color=c / n[:, None])
    if razon < 1: o = bpy.data.objects.new('x', me); bpy.context.scene.collection.objects.link(o); q = o.modifiers.new('d', 'DECIMATE'); q.ratio = razon; bpy.context.view_layer.update(); m2 = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); bpy.data.meshes.remove(me); me = m2; me.name = nombre
    me.set_sharp_from_angle(angle=filo * GR); return me
def I4(): return Matrix.Identity(4)
def T(x, y, z): return Matrix.Translation((x, z, y))
def RY(g): return Matrix.Rotation(-g * GR, 4, 'Z')          # alrededor de la vertical, de z hacia x
def RX(g): return Matrix.Rotation(g * GR, 4, 'X')           # levanta: de z hacia y
def RZ(g): return Matrix.Rotation(-g * GR, 4, 'Y')          # ladea: de x hacia y
def entre_puntos(a, b):                                     # lleva el eje z (fondo) de la pieza de a hacia b
    a, b = Vector(a_bl(a)), Vector(a_bl(b)); d = (b - a).normalized(); x = d.cross(Vector((0, 0, 1))); x = Vector((1, 0, 0)) if x.length < 1e-4 else x.normalized(); z = x.cross(d); m = Matrix((x, d, z)).transposed().to_4x4(); m.translation = a; return m
# ——— grúa de celosía no: telescópica de obra, con su pluma de cuatro tramos ———
class Grua:
    def __init__(s, P, donde):
        s.f = donde; s.o = []; pon = lambda m, n: s.o.append(pieza(m, None, n)) or s.o[-1]
        s.a = pon(P['gruaA'], 'gruaA'); s.b = pon(P['gruaB'], 'gruaB'); s.pl = []
        for i, (an, l) in enumerate(((.92, 11.8), (.81, 11.8), (.71, 11.8), (.61, 11.8), (.52, 11.8), (.43, 11.8))):
            m = Malla(); mt = 'AMARILLO' if not i & 1 else 'BLANCO'; w, h = an / 2, an * .46; m.perfilz([(-w, -h), (-w * .6, -h * 1.25), (w * .6, -h * 1.25), (w, -h), (w, h), (-w, h)], 0, l, mt); m.caja(-w * 1.07, w * 1.07, -h * 1.3, h * 1.08, l - .35, l, 'NEGRO')
            if i == 0: m.caja(-w * 1.02, w * 1.02, -h * .2, h * .2, 3.2, 7.4, 'MARINO')
            if i == 5:
                for x in (-.17, .17): m.torno((x - .05, .10, l + .12), (1, 0, 0), [(.28, 0), (.28, .1)], 'GRISO', 18)
                m.caja(-.28, .28, -.30, .30, l - .1, l + .10, 'AMARILLO')
            s.pl.append(pon(m, 'pluma%d' % i))
        m = Malla(); m.tubo((0, 0, 0), (0, 0, 1), .17, 'AMARILLO', 14); s.cil = pon(m, 'cilindro'); m = Malla(); m.tubo((0, 0, 0), (0, 0, 1), .11, 'CROMO', 14); s.vas = pon(m, 'vastago')
        m = Malla(); [m.tubo((x, 0, 0), (x, 0, 1), .022, 'CABLE', 6) for x in (-.16, -.05, .05, .16)]; s.cab = pon(m, 'cable'); m = Malla(); m.caja(-.24, .24, -.10, .62, -.15, .15, 'AMARILLO'); m.caja(-.26, .26, .05, .45, -.17, .17, 'NEGRO', 'tb'); m.cano([(0, -.1, 0), (0, -.34, 0), (.13, -.5, 0), (.02, -.66, 0), (-.13, -.54, 0)], .05, 'GRISO', 8); s.gan = pon(m, 'gancho')
    def mueve(s, t):
        r = s.f(t)
        for o in s.o: o.hide_render = r is None
        if r is None: return
        x, z, g, tip, cuelga = r; B = T(x, 0, z) @ RY(g); s.a.matrix_world = B; c = B @ T(0, 1.5, -1.6); cw = c.translation; h = (tip[0] - cw.x, tip[2] - cw.y); gi = math.atan2(h[0], h[1]) / GR; S_ = T(cw.x, cw.z, cw.y) @ RY(gi); s.b.matrix_world = S_; p = S_ @ T(0, 1.55, -1.1); pv = (p.translation.x, p.translation.z, p.translation.y)
        M = entre_puntos(pv, tip); l = math.dist(pv, tip); paso = max(.35, (l - 11.9) / 5)
        for i, o in enumerate(s.pl): o.matrix_world = M @ T(0, 0, i * paso)
        a = S_ @ Vector((0, .55, .50)); b = M @ Vector((0, 4.6, -.45)); a, b = (a.x, a.z, a.y), (b.x, b.z, b.y); lc = math.dist(a, b); K = entre_puntos(a, b); s.cil.matrix_world = K @ Matrix.Diagonal((1, min(3.1, lc * .62), 1, 1)); s.vas.matrix_world = K @ Matrix.Diagonal((1, lc, 1, 1)); e = (tip[0], tip[1] - .2, tip[2]); k = (tip[0], tip[1] - cuelga, tip[2]); s.cab.matrix_world = entre_puntos(e, k) @ Matrix.Diagonal((1, math.dist(e, k), 1, 1)); s.gan.matrix_world = T(k[0], k[1] - .62, k[2]) @ RY(gi)
def acero_(t):                                              # la que pone las armaduras: un módulo del fondo al frente y el siguiente de regreso
    g = ss(.445, .50, t)
    if g >= 1: return None
    m = cl((t - .0725) / .0215, 0, 4) if t < PT0 else cl(4 + max(0., t - PT0 - .03) / .052, 0, 7.999); j = math.floor(m); q = m - j; u = PA - 7.5 - W0 * min(7., j + ss(.72, 1, q)); aw = mz(PL - .25, .25, ss(0, 1, 1 - q if j & 1 else q)); y = mz(20.6 + 5. * ss(0, 1, abs(aw - PL) / PL), 9., g); aw = mz(aw, 58., g); return (u + 6 + 16 * g, 60.6, -90, (mz(u, u - 6, g), y, aw), mz(4.3, 2., g))
def techo_(t):                                              # la que sube la lámina
    e, g = ss(.24, .31, t), ss(.60, .665, t)
    if e <= 0 or g >= 1: return None
    r = max(g, 1 - e); m = cl((t - .33) / .25); u = PA - 7.5 - m * (PA - W0); aw = PL * (.5 + .36 * math.cos(t * 92)); return (u + 9 + 20 * (1 - e) + 12 * g, 60.6, -90, (mz(u, u - 4, r), mz(25., 8.5, r), mz(aw, 57.5, r)), mz(7., 1.8, r))
# ——— plataforma de tijera ———
class Tijera:
    def __init__(s, donde, gente=()):
        s.f = donde; s.gente = gente; m = Malla(); m.caja(-1.18, 1.18, .28, .66, -.58, .58, 'NARANJA'); m.caja(-1.2, 1.2, .5, .56, -.6, .6, 'NEGRO')
        for x in (-.82, .82):
            for z in (-.52, .52): m.torno((x, .22, z - .11), (0, 0, 1), [(1e-4, 0), (.22, 0), (.22, .22), (1e-4, .22)], 'GOMA', 16); m.torno((x, .22, z - .12), (0, 0, 1), [(1e-4, 0), (.11, 0), (.11, .24), (1e-4, .24)], 'GRISO', 12)
        for k in range(5): m.caja(-.95 + k * .42, -.72 + k * .42, .40, .46, -.592, -.57, 'NEGRO')
        s.base = pieza(m, None, 'tijeraB'); b = Malla(); b.barra((-1.08, 0, 0), (1.08, 0, 0), .06, .11, 'NARANJA'); b = b.datos('brazo'); s.br = [pieza(b, None, 'brazo') for _ in range(16)]; m = Malla(); m.caja(-1.22, 1.22, 0, .11, -.60, .60, 'NARANJA'); m.caja(-1.2, 1.2, .11, .125, -.58, .58, 'GALV')
        for y in (.62, 1.12): [m.barra((-1.2, y, z), (1.2, y, z), .035, .035, 'NARANJA') for z in (-.58, .58)]; [m.barra((x, y, -.58), (x, y, .58), .035, .035, 'NARANJA') for x in (-1.2, 1.2)]
        for x in (-1.2, -.4, .4, 1.2): [m.barra((x, .1, z), (x, 1.12, z), .035, .035, 'NARANJA') for z in (-.58, .58)]
        m.caja(.95, 1.12, .8, 1.1, -.58, -.44, 'NEGRO'); s.pla = pieza(m, None, 'tijeraP')
    def mueve(s, t):
        r = s.f(t); ve = r is not None
        for o in [s.base, s.pla, *s.br, *[g[0] for g in s.gente]]: o.hide_render = not ve
        if not ve: return
        x, z, g, h = r; B = T(x, .02, z) @ RY(g); s.base.matrix_world = B; n = 4; e = max(.12, (h - .75) / n); a = math.asin(min(.95, e / 2.16)) / GR; w = 1.08 * (1 - math.cos(a * GR))
        for i in range(n):
            for k, (zz, sg) in enumerate(((-.47, 1), (-.40, -1), (.40, 1), (.47, -1))): s.br[i * 4 + k].matrix_world = B @ T(-w * .5, .70 + e * (i + .5), zz) @ RZ(a * sg)
        s.pla.matrix_world = B @ T(0, .72 + e * n, 0)
        for o, gx, gz, gg in s.gente: o.matrix_world = B @ T(gx, .72 + e * n + .125, gz) @ RY(gg)
def andamio(vanos, pisos):
    m = Malla()
    for i in range(vanos + 1):
        x = i * 2.1
        for z in (-.5, .5): m.tubo((x, .05, z), (x, pisos * 1.9 + 1.0, z), .026, 'GALV', 7); m.caja(x - .09, x + .09, 0, .05, z - .09, z + .09, 'GALV')
        for p in range(pisos): [m.tubo((x, .35 + p * 1.9 + q * .45, -.5), (x, .35 + p * 1.9 + q * .45, .5), .017, 'GALV', 6) for q in range(4)]
    for i in range(vanos):
        x = i * 2.1
        for p in range(pisos): y = p * 1.9; m.tubo((x, y + .35, -.5), (x + 2.1, y + 1.75, -.5), .014, 'GALV', 5); m.tubo((x + 2.1, y + .35, -.5), (x, y + 1.75, -.5), .014, 'GALV', 5); [m.caja(x + .03, x + 2.07, y + 1.86, y + 1.91, -.5 + q * .25 + .01, -.5 + (q + 1) * .25 - .01, 'MADERA') for q in range(4)]
        [m.tubo((x, pisos * 1.9 + h, -.5), (x + 2.1, pisos * 1.9 + h, -.5), .02, 'AMARILLO', 6) for h in (.5, .98)]
    return m
class Excavadora:                                           # abre las rampas: orugas, tornamesa, aguilón, brazo y cucharón
    def __init__(s, donde):
        s.f = donde; m = Malla()
        for x in (-1.15, 1.15):
            P = [(-1.75 + .42 * math.cos(a), .46 + .42 * math.sin(a)) for a in np.linspace(math.pi / 2, 3 * math.pi / 2, 9)] + [(1.75 + .42 * math.cos(a), .46 + .42 * math.sin(a)) for a in np.linspace(-math.pi / 2, math.pi / 2, 9)]; m.perfil(P, x - .28, x + .28, 'NEGRO'); m.caja(x - .22, x + .22, .28, .66, -1.6, 1.6, 'GRISO')
            for k in range(22): z = -1.9 + k * .18; m.caja(x - .30, x + .30, .87, .915, z - .03, z + .03, 'GRISO')
        m.caja(-.9, .9, .45, .95, -1., 1., 'GRISO'); m.torno((0, .95, 0), (0, 1, 0), [(.62, 0), (.62, .14)], 'NEGRO', 20); s.base = pieza(m, None, 'excB'); m = Malla(); m.caja(-1.25, 1.25, 1.09, 1.32, -1.9, 1.35, 'AMARILLO'); m.caja(-1.25, 1.25, 1.32, 2.12, -2.25, -.55, 'AMARILLO'); m.perfil([(-2.25, 1.15), (-2.6, 1.3), (-2.6, 2.0), (-2.25, 2.12)], -1.2, 1.2, 'GRISO'); m.caja(.35, 1.25, 1.32, 2.05, -.55, .9, 'AMARILLO')
        P = [(-.5, 1.32), (1.3, 1.32), (1.36, 2.05), (1.02, 2.92), (-.45, 2.96)]; m.perfil(P, -1.25, -.28, 'AMARILLO'); [m.cara([(x, 1.75, -.38), (x, 1.75, 1.22), (x, 2.05, 1.26), (x, 2.80, .96), (x, 2.84, -.36)], 'VIDRIOALTO') for x in (-1.257, -.273)]; m.cara([(-1.18, 1.5, 1.335), (-.35, 1.5, 1.335), (-.35, 2.02, 1.375), (-1.18, 2.02, 1.375)], 'VIDRIOALTO'); m.cara([(-1.18, 2.10, 1.36), (-.35, 2.10, 1.36), (-.35, 2.86, 1.065), (-1.18, 2.86, 1.065)], 'VIDRIOALTO'); m.tubo((.8, 2.1, -1.2), (.8, 2.6, -1.2), .06, 'NEGRO', 10); s.tor = pieza(m, None, 'excT')
        m = Malla(); m.perfil([(-.05, -.22), (.25, .28), (2.3, 1.45), (3.0, 1.5), (5.2, .42), (5.25, .1), (5.0, .05), (2.9, 1.0), (2.45, .95), (.3, -.28)], -.20, .20, 'AMARILLO'); m.tubo((-.27, -.15, .9), (-.27, .95, 2.5), .07, 'CROMO', 8); m.tubo((.27, -.15, .9), (.27, .95, 2.5), .07, 'CROMO', 8); m.tubo((0, 1.62, 2.9), (0, 1.18, 4.9), .09, 'GRISO', 8); s.agu = pieza(m, None, 'aguilon'); m = Malla(); m.perfil([(-.75, .12), (-.2, .26), (2.5, .12), (2.6, -.08), (-.1, -.24)], -.15, .15, 'AMARILLO'); m.tubo((0, .30, -.3), (0, .28, 1.7), .07, 'CROMO', 8); s.bra = pieza(m, None, 'brazoE'); m = Malla(); m.perfil([(0, .12), (.34, .02), (.74, -.42), (.66, -.95), (.22, -1.12), (-.16, -.98), (-.05, -.4)], -.52, .52, 'GRISO'); [m.perfil([(-.12, -.95), (-.34, -1.10), (-.10, -1.05)], x - .05, x + .05, 'GALV') for x in (-.42, -.2, 0, .2, .42)]; s.cuc = pieza(m, None, 'cucharon')
    def mueve(s, t):
        r = s.f(t); ve = r is not None
        for o in (s.base, s.tor, s.agu, s.bra, s.cuc): o.hide_render = not ve
        if not ve: return
        x, z, g, gt, a, b, c = r; B = T(x, 0, z) @ RY(g); s.base.matrix_world = B; C = B @ RY(gt); s.tor.matrix_world = C; A = C @ T(.05, 1.75, .55) @ RX(a); s.agu.matrix_world = A; D = A @ T(0, .25, 5.1) @ RX(b); s.bra.matrix_world = D; s.cuc.matrix_world = D @ T(0, .0, 2.52) @ RX(c)
def excava_(t):
    a, b = .415, .60
    if not a < t < b: return None
    m = cl((t - .425) / .15) * 7.999; j = int(m); q = m - j; c = PAN[7 - j]; c2 = PAN[max(0, 6 - j)]; x = mz(c, c2, ss(.80, 1, q)) if j < 7 else c; s = .5 + .5 * math.sin(t * 620); return (x, -LR - 3.6 + 4.4 * (1 - ss(0, .8, q)) * 0 + 1.5 * math.sin(q * 3.1), 0, mz(-4, -62, ss(.55, .95, s)), mz(8, 24, ss(.45, .9, s)), mz(-78, -52, s), mz(-30, 40, s))
# ——— materiales en espera ———
def atado_columnas(n):
    m = Malla()
    for k in range(3):
        for i in range(max(0, n - k)): x = i * .44 + k * .22; m.caja(x - .17, x + .17, .14 + k * .36, .48 + k * .36, 0, 6.6, 'ACERO'); m.caja(x - .22, x + .22, .10 + k * .36, .52 + k * .36, -.03, 0, 'ACERO')
    [m.caja(-.4, n * .44, 0, .13, z - .07, z + .07, 'MADERA') for z in (.9, 3.3, 5.7)]; return m
def atado_largueros(n, l=9.):
    m = Malla(); [m.caja(i * .09, i * .09 + .07, .13 + k * .21, .13 + k * .21 + .2, 0, l, 'POLIN') for k in range(4) for i in range(n)]; [m.caja(-.1, n * .09 + .1, 0, .12, z - .06, z + .06, 'MADERA') for z in (1, l / 2, l - 1)]; [m.caja(-.01, n * .09, .12, .99, z - .02, z + .02, 'NEGRO', 'b') for z in (2., l - 2)]; return m
def atado_lamina(n, l=7.5):
    m = Malla()
    for k in range(n): y = .14 + k * .055; m.perfilz([(x + d, y + h) for x in np.arange(0, 1., .25) for d, h in ((0, 0), (.12, 0), (.15, .035), (.21, .035), (.24, 0))] + [(1., y - .012), (0, y - .012)], 0, l, 'TECHO' if k % 5 else 'BLANCO')
    [m.caja(-.1, 1.1, 0, .13, z - .06, z + .06, 'MADERA') for z in (.8, l / 2, l - .8)]; [m.caja(-.01, 1.01, .1, .15 + n * .055, z - .015, z + .015, 'NEGRO') for z in (1.6, l - 1.6)]; return m
def atado_varilla(n=46, l=9.):
    m = Malla(); r = azar(3)
    for i in range(n): a = r.random() * 6.28; q = .19 * math.sqrt(r.random()); m.barra((q * math.cos(a), .32 + q * math.sin(a) * .8, r.normal(0, .08)), (q * math.cos(a), .32 + q * math.sin(a) * .8, l + r.normal(0, .1)), .026, .026, 'VARILLA')
    [m.caja(-.35, .35, 0, .12, z - .06, z + .06, 'MADERA') for z in (1, l / 2, l - 1)]; return m
def tarima(tipo, s=1):
    m = Malla(); r = azar(s); [m.caja(x - .05, x + .05, 0, .11, -.6, .6, 'MADERA') for x in (-.45, 0, .45)]; [m.caja(-.5, .5, .11, .135, -.6 + i * .178, -.6 + i * .178 + .11, 'MADERA') for i in range(7)]
    if tipo == 'block': [m.caja(-.48 + i * .41, -.48 + i * .41 + .39, .14 + k * .2, .14 + k * .2 + .19, -.58 + j * .155, -.58 + j * .155 + .14, 'CONCRETO2') for k in range(5) for i in range(2) for j in range(7) if not (k == 4 and r.random() < .3)]
    if tipo == 'cemento': [m.caja(-.47 + i * .48 + r.normal(0, .01), -.47 + i * .48 + .45, .14 + k * .125, .14 + k * .125 + .115, -.58 + j * .29, -.58 + j * .29 + .275, 'PAPEL') for k in range(8) for i in range(2) for j in range(4)]
    if tipo == 'ladrillo': [m.caja(-.48 + i * .125, -.48 + i * .125 + .115, .14 + k * .07, .14 + k * .07 + .062, -.58 + j * .25, -.58 + j * .25 + .238, 'LADRILLO') for k in range(12) for i in range(8) for j in range(5) if not (k == 11 and r.random() < .4)]
    return m
def contenedor(c, l=6.05, oficina=False):
    m = Malla(); w, h = 1.22, 2.6
    for z in (-l / 2, l / 2): [m.caja(s * w - .06, s * w + .06, 0, h, z - .06, z + .06, c) for s in (-1, 1)]
    for y in (.07, h - .05): [m.caja(s * w - .05, s * w + .05, y - .07, y + .07, -l / 2, l / 2, c) for s in (-1, 1)]; [m.caja(-w, w, y - .07, y + .07, z - .05, z + .05, c) for z in (-l / 2, l / 2)]
    n = int(l / .28)
    for i in range(n): z = -l / 2 + .05 + i * (l - .1) / n; p = (l - .1) / n; [m.caja(s * (w - .035), s * (w + (.0 if i & 1 else .035)), .1, h - .1, z, z + p * (.5 if 0 else 1), c) for s in (-1, 1)]
    m.caja(-w, w, h - .03, h, -l / 2, l / 2, c); m.caja(-w + .04, w - .04, .1, h - .1, -l / 2 - .0, -l / 2 + .03, c); [m.caja(x - .02, x + .02, .15, h - .12, -l / 2 - .05, -l / 2 - .02, 'GALV') for x in (-.75, -.25, .25, .75)]
    if oficina:
        for z in (-1.6, 1.5): [m.caja(s * (w + .03), s * (w + .07), 1.0, 1.95, z - .7, z + .7, 'BLANCO2') for s in (-1, 1)]; [m.caja(s * (w + .065), s * (w + .08), 1.07, 1.88, z - .62, z + .62, 'VIDRIOALTO') for s in (-1, 1)]
        m.caja(w + .02, w + .07, .12, 2.15, -.45, .42, 'PUERTA'); m.caja(-.5, .4, h, h + .6, -1, .1, 'BLANCO2')
    return m
def baño():
    m = Malla(); m.caja(-.55, .55, 0, .12, -.6, .6, 'GRISO'); m.caja(-.52, .52, .12, 2.15, -.55, .55, 'AZUL'); m.caja(-.40, .40, .18, 2.0, -.575, -.55, 'BLANCO2'); m.perfil([(-.6, 2.15), (0, 2.36), (.6, 2.15)], -.57, .57, 'BLANCO2'); m.tubo((.4, 2.1, .4), (.4, 2.65, .4), .05, 'BLANCO2', 8); return m
def cono(m, x, z): m.caja(x - .18, x + .18, 0, .03, z - .18, z + .18, 'NEGRO'); m.torno((x, .03, z), (0, 1, 0), [(.13, 0), (.095, .25)], 'NARANJA', 12); m.torno((x, .03, z), (0, 1, 0), [(.095, .25), (.065, .45)], 'BLANCO', 12); m.torno((x, .03, z), (0, 1, 0), [(.065, .45), (.03, .7), (1e-4, .7)], 'NARANJA', 12)

ACTORES = []
def arma(M, P):
    C = {k: de_cpp(k, P[k], .16 if k.startswith('gente') else .22, 40 if k.startswith('gente') else 32) for k in P if k in ('gruaA', 'gruaB', 'tripie') or k.startswith('gente')}; r = azar(9)
    ACTORES.extend([Grua(C, acero_), Grua(C, techo_), Excavadora(excava_)])
    def persona(x, z, g, a, b, po=0, c=0, y=.0, va=None):   # va: función del tiempo que da (x, z, giro)
        k = pieza(C['gente%d%d' % (po, c)], None, 'gente'); M0 = T(x, y, z) @ RY(g)
        def f(t):
            e = esta(t, a, b)
            if e <= .02: return None
            m = M0 if va is None else (lambda q: T(q[0], y, q[1]) @ RY(q[2]))(va(t)); return m @ Matrix.Diagonal((e, e, e, 1))
        PIEZAS[-1][1] = f; return k
    def fijo(m, a, b, x, z, g=0, y=-.01):                     # material que llega y se gasta
        pieza(m, lambda t, a=a, b=b: None if not a < t < b else Matrix.Diagonal((1, 1, max(.02, esta(t, a, b)), 1)), 'material', sitio(x, y, z, g))
    # quién anda en la obra, desde el trazo hasta la entrega
    pieza(C['tripie'], lambda t: None if t > .30 else (), 'tripie', sitio(38, 0, -6, 20)); persona(38.5, -6.9, 20, -1, .30, 6, 1); persona(8, 3, 200, -1, .22, 2, 0)
    for x, z, g, a, b, po, c in ((70, -30.5, 200, -1, .44, 2, 0), (66.2, -31.4, 120, -1, .44, 4, 1), (51, -3.6, 10, .14, .37, 2, 1), (54.5, -5.0, 300, .10, .36, 4, 2), (33, -4.2, -14, .28, .46, 2, 0), (100, -6, 24, .18, .42, 0, 2), (84, -7.2, 340, .05, .30, 1, 0), (108, -4.5, 60, -1, .20, 1, 1), (112, -9, 200, -1, .26, 5, 0), (21, -8, 30, .34, .60, 4, 1), (23, -7.3, 250, .34, .60, 0, 0), (90.5, -28.6, 180, .28, .58, 2, 2), (126, 12, 250, .2, .5, 4, 1), (4.6, -6.6, 190, .60, .80, 2, 1), (5.9, -7.4, 330, .60, .80, 4, 2), (30.5, -40.5, 20, .55, .80, 2, 0), (12.3, -9.0, 320, .64, .82, 6, 0), (60, -22, 200, .44, .62, 2, 0), (28, -30, 180, .62, .80, 1, 1), (-4, 12, 90, .66, .84, 5, 2)): persona(x, z, g, a, b, po, c)
    for k, (dz, po, c) in enumerate(((7, 6, 0), (21, 5, 1), (35, 6, 2), (48, 2, 0))): persona(0, dz, 90, .245, .475, po, c, .02, lambda t, dz=dz, k=k: (PA - PA * cl((t - .25) / .20) - 3.4 + .8 * k % 2, dz + 1.5 * math.sin(t * 90 + k), 90))      # los que extienden el concreto, junto al frente de colado
    for k, (dz, po, c) in enumerate(((-36, 6, 1), (-28, 5, 0), (-19, 2, 2))): persona(0, dz, 90, .605, .785, po, c, .02, lambda t, dz=dz, k=k: (mz(PP1, PP0, cl((t - .60) / .18)) - 2.6 - k % 2, dz + math.sin(t * 90 + k), 90))
    for x, z, g, po, c in ((6.0, -5.0, 185, 1, 2), (7.1, -5.4, 12, 1, 1), (35.1, -41.3, 200, 0, 1), (52.5, -14.6, 240, 4, 0), (53.6, -15.4, 60, 2, 1), (66.9, -17.5, 30, 1, 0), (22.6, -7.4, 95, 1, 2)): persona(x, z, g, .93, 9, po, c, .02 if z < -6.6 else .10)      # ya terminada: quien llega, el vigilante y los de andenes
    for i in range(PN):                                     # los que fijan la lámina arriba, detrás del frente de colocación
        for n, (dx, z) in enumerate(((4.2, 47.), (10.6, 41.), (6.4, 27.), (11.2, 20.), (3.6, 9.), (8.8, 6.))): x = i * W0 + dx + r.uniform(-.8, .8); e = .32 + .19 * (PN - 1 - i) / (PN - 1) + .0055 * (11 - z / 4.5) + .078; persona(x, z + r.uniform(-1.5, 1.5), r.uniform(0, 360), e, e + .085 + .02 * (n & 1), (5, 2, 0, 1, 5, 4)[n], int(r.integers(3)), techoY(x) + .07)
    for x, z, g, a, b, po, c in ((57, -4.4, 190, .20, .40, 5, 0), (58.3, -5.1, 30, .20, .40, 1, 1), (73, -3.8, 350, .24, .47, 2, 2), (88, -4.6, 200, .16, .40, 1, 0), (47, -10.5, 120, .22, .46, 1, 2), (64, -11.5, 260, .30, .47, 4, 0), (17, -14.2, 200, .12, .46, 5, 1), (40.5, -28.5, 340, -1, .24, 5, 2), (56, -28., 20, -1, .32, 1, 0), (97.5, -30.2, 160, .02, .42, 2, 1), (109, -24, 220, .08, .52, 1, 2), (121, -5, 300, .1, .44, 2, 0), (30, -22, 15, .30, .60, 1, 1), (44, -21, 100, .46, .66, 0, 0), (78, -26, 330, .46, .63, 1, 1)): persona(x, z, g, a, b, po, c)
    def tj(a, b, x0, x1, z, h0, h1, g=0, fr=70):
        gs = [(pieza(C['gente20' if x0 > x1 else 'gente21'], None, 'gente'), -.5, .05, 180 + g * 0), (pieza(C['gente51'], None, 'gente'), .55, .08, 160)]; ACTORES.append(Tijera(lambda t: None if esta(t, a, b) < .5 else (mz(x0, x1, ss(0, 1, (t - a) / (b - a))), z if not callable(z) else z(t), g, mz(1.2, h0 + (h1 - h0) * (.5 + .5 * math.sin(t * fr)), esta(t, a, b, .03))), gs))
    tj(.50, .655, 112, 62, -2.0, 4.2, 6.6); tj(.57, .745, 46, 14, -2.0, 3.6, 6.2, 0, 60); tj(.33, .52, 104, 22, 24, 5.6, 6.8, 90, 50)
    gs = [(pieza(C['gente22'], None, 'gente'), 0, 0, 90)]; ACTORES.append(Tijera(lambda t: None if esta(t, .45, .575) < .5 else (PA + 2.2, mz(PL - 5, 6, cl((t - .46) / .1)), 90, mz(1.2, 4.9, esta(t, .45, .575, .02))), gs))
    pieza(andamio(5, 3), lambda t: None if not .615 < t < .795 else Matrix.Diagonal((1, 1, max(.02, esta(t, .615, .795, .015)), 1)), 'andamio', sitio(1.1, .0, -3.1)); [persona(x, -3.1, g, .63, .785, po, c, y) for x, g, po, c, y in ((3.2, 5, 2, 0, 3.81), (7.9, 350, 5, 1, 5.71), (10.2, 20, 6, 2, 1.91))]
    # materiales: llegan, se gastan
    for i in range(3): fijo(atado_columnas(6), -1, .07 + .03 * i, 74 + i * 9, -38.5, 90)
    ar = armadura()
    for k in range(6): m = Malla(); m.mete(ar, lambda p, k=k: (p[0], p[1] - 6.5, k * .32)); fijo(m, -1, .10 + .055 * k, 96, -33.5, 0)
    for i in range(5): fijo(atado_largueros(12), -1, .14 + .05 * i, 58 - i * 2.6, -31, 0)
    for i in range(6): fijo(atado_lamina(22 - i), .05, .36 + .045 * i, 84 + (i % 3) * 2.2, -24.5 - 8.6 * (i // 3), 0)
    for i in range(5): fijo(atado_varilla(), -1, .05 + .05 * i, 41 - i * 1.3, -33, 0)
    for i in range(7): fijo(tarima(('ladrillo', 'block', 'cemento')[i % 3], i), .10, .47 + .03 * i, 20 + (i % 4) * 1.9, -12 - 2. * (i // 4), 4 * i)
    for i in range(4): fijo(tarima(('cemento', 'block')[i % 2], 20 + i), -1, .33 + .03 * i, 12 + i * 1.8, -16.5, 7 * i)
    fijo(contenedor('MARINO'), -1, .60, 7.5, -25.6, 90); fijo(contenedor('BLANCO', 6.05, True), -1, .605, 7.2, -34.2, 90); fijo(contenedor('BLANCO', 6.05, True), -1, .61, 7.9, -30.0, 90); [fijo(baño(), -1, .615, 13.2 + i * 1.35, -35.3, 180) for i in range(3)]; fijo(tarima('block', 31), -1, .59, 13.4, -27.4, 12); fijo(tarima('cemento', 32), -1, .59, 15.2, -27., -8); persona(11.9, -32.2, 60, -1, .50, 4, 2); persona(12.8, -31.7, 240, -1, .50, 0, 1)
    m = Malla(); z = -LR - 8.2                               # malla naranja que cierra el paso a las excavaciones
    for k in range(25): x = 46 + k * 3.0; m.caja(x - .03, x + .03, 0, 1.25, z - .03, z + .03, 'MADERA')
    for k in range(24):
        x = 46 + k * 3.0
        for h in range(7): y = [.30 + h * .13 - .05 * math.sin(u * math.pi) for u in (0, .33, .67, 1)]; [m.cara([(x + u0 * 3, y0, z - .035), (x + u1 * 3, y1, z - .035), (x + u1 * 3, y1 + .055, z - .035), (x + u0 * 3, y0 + .055, z - .035)], 'NARANJA') for (u0, y0), (u1, y1) in zip(zip((0, .33, .67), y[:3]), zip((.33, .67, 1), y[1:]))]
        for q in range(10): u = x + .15 + q * .3; m.cara([(u - .02, .26, z - .037), (u + .02, .26, z - .037), (u + .02, 1.12, z - .037), (u - .02, 1.12, z - .037)], 'NARANJA')
    fijo(m, .425, .598, 0, 0)
    m = Malla(); [cono(m, x, z) for x, z in [(22.6 + i * 2.2, -40.2) for i in range(6)] + [(46 + i * 7.5, -16.4) for i in range(9)]]; fijo(m, .39, .70, 0, 0); m = Malla(); [cono(m, 23 + i * 2.2, -41.6) for i in range(6)]; fijo(m, -1, .385, 0, 0)
    from patio import monton
    m = Malla(); monton(m, 124, -20, 5.6, 2.9, 77, K=60, R=20); monton(m, 129, -13, 4., 2.2, 78, K=50, R=16); fijo(m, -1, .58, 0, 0); m = Malla(); monton(m, 112, -36, 3.2, 1.7, 79, 'GRAVA', K=40, R=12); fijo(m, -1, .60, 0, 0)
def acomoda_obra(t): [a.mueve(t) for a in ACTORES]
