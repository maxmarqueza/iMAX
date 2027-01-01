# Árboles, arbustos, magueyes y pasto: cada hoja es una hoja. El color de cada una va en su punto: r suerte, g qué tan afuera está.
from base import *
def hojas(P, D, largo, ancho, r, afuera, doblez=.25):       # una hoja de cuatro puntos en cada lugar P, hacia D
    n = len(P); D = D / (np.linalg.norm(D, axis=1, keepdims=True) + 1e-9); A = r.normal(size=(n, 3)); S = np.cross(D, A); S /= np.linalg.norm(S, axis=1, keepdims=True) + 1e-9; N = np.cross(S, D); l = (largo * r.uniform(.7, 1.25, n))[:, None]; a = (ancho * r.uniform(.75, 1.2, n))[:, None]
    V = np.stack([P, P + D * l * .45 + S * a * .5 + N * l * doblez * .3, P + D * l, P + D * l * .45 - S * a * .5 + N * l * doblez * .3], 1).reshape(-1, 3); F = np.arange(n * 4).reshape(n, 4); C = np.zeros((n * 4, 3)); C[:, 0] = np.repeat(r.random(n), 4); C[:, 1] = np.repeat(afuera, 4); return V, F, C
def tubos(seg, k=7):                                        # ramas: lista de (a, b, r0, r1)
    V, F = [], []
    for a, b, r0, r1 in seg:
        d = b - a; d = d / (np.linalg.norm(d) + 1e-9); u = np.cross(d, (1, 0, 0) if abs(d[1]) > .8 else (0, 1, 0)); u /= np.linalg.norm(u); w = np.cross(d, u); i = len(V); q = np.arange(k) * 2 * math.pi / k; c, s = np.cos(q)[:, None], np.sin(q)[:, None]; V.extend(a + (u * c + w * s) * r0); V.extend(b + (u * c + w * s) * r1); F.extend([(i + j, i + (j + 1) % k, i + k + (j + 1) % k, i + k + j) for j in range(k)])
    return np.array(V), np.array(F)
def arbol(nombre, alto, ancho, s, tronco=.13, nh=18000, hoja=.13, mat='HOJA', fuste=.32, L=12, plano=.80, m=22, abre=1.0):     # copa por gajos: del tronco sale una rama a cada gajo, de ahí ramitas a cada racimo, y en los racimos las hojas; entre gajo y gajo quedan huecos
    r = azar(s); R = ancho / 2; top = np.array([r.normal(0, .035) * alto, alto * fuste, r.normal(0, .035) * alto]); seg = []; Q, W, RC, AF = [], [], [], []; f0 = r.random() * 6.28
    curva = lambda a, b, k, n, g0, g1: [(p_(a, b, k, i / n), p_(a, b, k, (i + 1) / n), mz(g0, g1, i / n), mz(g0, g1, (i + 1) / n)) for i in range(n)]
    def p_(a, b, k, t): return a * (1 - t) ** 2 + k * 2 * t * (1 - t) + b * t * t
    base = np.array([0, -.15, 0.]); pie = np.array([0, .10, 0.]); med = (pie + top) / 2 + r.normal(0, .03 * alto, 3) * np.array([1, 0, 1]); seg += [(base, pie, tronco * 1.8, tronco * 1.15)] + curva(pie, top, med, 4, tronco * 1.15, tronco * .82)
    for i in range(L):
        t = (i + .5) / L; an = f0 + i * 2.39996 + r.normal(0, .28); rl = R * r.uniform(.30, .47) * (1.06 - .30 * t); ra = R * .66 * abre * math.sqrt(max(0, 1 - (t * .97) ** 2)) * r.uniform(.72, 1.18); y = alto * (fuste + .13 + (1 - fuste - .30) * t ** .82) + r.normal(0, .03 * alto); c = np.array([top[0] + ra * math.cos(an), y, top[2] + ra * math.sin(an)]); k = top + (c - top) * .45 + np.array([0, .10 * alto * (1 - t), 0]) + r.normal(0, .03 * ancho, 3); g = tronco * r.uniform(.42, .58); ini = top if i % 2 == 0 else p_(pie, top, med, .86); seg += curva(ini, c, k, 5, g, g * .36); fu = (c - top) / (np.linalg.norm(c - top) + 1e-9)
        for j in range(int(m * r.uniform(.75, 1.2))):
            d = r.normal(size=3) + fu * .55 + np.array([0, .30, 0]); d /= np.linalg.norm(d); q = c + d * rl * r.uniform(.55, 1.05) * np.array([1.08, plano, 1.08]); o = p_(ini, c, k, r.uniform(.62, 1.)); md = (o + q) / 2 + r.normal(0, .05 * rl, 3) + np.array([0, .10 * rl, 0]); seg += curva(o, q, md, 2, g * .22, g * .07); Q.append(q); W.append(d); RC.append(rl * r.uniform(.20, .36)); AF.append(np.clip(.52 + .30 * d[1] + .25 * float(d @ fu), .08, 1))
    Q, W, RC, AF = map(np.array, (Q, W, RC, AF)); pe = RC ** 2; i = r.choice(len(Q), nh, p=pe / pe.sum()); o = r.normal(size=(nh, 3)); o *= (r.random(nh) ** .40 / np.linalg.norm(o, axis=1))[:, None]; P = Q[i] + o * RC[i][:, None] * np.array([1.3, .74, 1.3]); af = np.clip(AF[i] * .72 + .30 * np.clip(.5 + .5 * o[:, 1] + .25 * (o * W[i]).sum(1), 0, 1), 0, 1); D = W[i] * .55 + o * .9 + r.normal(0, .45, (nh, 3)) + np.array([0, -.34, 0]); V, F, K = hojas(P, D, hoja, hoja * .56, r, af); vt, ft = tubos(seg); return mallanp(nombre, np.concatenate([V, vt]), np.concatenate([F, ft + len(V)]), [mat, 'CORTEZA'], np.concatenate([np.zeros(len(F)), np.ones(len(ft))]), color=np.concatenate([K, np.ones((len(vt), 3))]))
def arbusto(nombre, rad, alto, s, n=2600, hoja=.065, mat='SETO'):
    r = azar(s); a = r.random(n) * 6.28; z = r.random(n) ** .8; lob = 1 + .16 * np.sin(3 * a + s) + .10 * np.sin(5 * a + 7 * z); q = np.sqrt(1 - (z * .92) ** 2) * rad * lob * r.uniform(.70, 1.02, n); P = np.stack([q * np.cos(a), z * alto * (1 + .08 * np.sin(4 * a + 2 * s)) + .02, q * np.sin(a)], 1); D = P - np.array([0, alto * .3, 0]) + r.normal(0, .3, (n, 3)); V, F, K = hojas(P, D, hoja, hoja * .6, r, .35 + .65 * z); return mallanp(nombre, V, F, [mat], color=K)
def seto(nombre, l, h, a, s, n=5200, hoja=.06):             # tramo de seto recortado
    r = azar(s); k = r.random(n); P = np.empty((n, 3)); x = r.uniform(0, l, n); i = k < .34; P[:] = np.stack([x, r.uniform(.03, h, n), np.where(r.random(n) < .5, -a / 2, a / 2)], 1); P[i, 1] = h; P[i, 2] = r.uniform(-a / 2, a / 2, i.sum()); P += r.normal(0, .022, (n, 3)); D = np.stack([r.normal(0, .5, n), np.where(i, 1., .25), np.where(i, 0, np.sign(P[:, 2]))], 1) + r.normal(0, .5, (n, 3)); V, F, K = hojas(P, D, hoja, hoja * .6, r, .4 + .6 * P[:, 1] / h); return mallanp(nombre, V, F, ['SETO'], color=K)
def hebras(nombre, P, alto, ancho, s, cae_=.5, mat='PASTO', espiga=None, k=4, flores=0):    # matas de zacate: cada hebra se dobla con su peso
    r = azar(s); n = len(P); a = r.random(n) * 6.28; h = alto * r.uniform(.6, 1.15, n); w = ancho * r.uniform(.7, 1.2, n); c = cae_ * r.uniform(.4, 1.3, n); d = np.stack([np.cos(a), np.sin(a)], 1); pe = np.stack([-d[:, 1], d[:, 0]], 1); V = []
    for j in range(k + 1): t = j / k; x = d * (c * h * t ** 1.9)[:, None]; y = h * t * (1 - .32 * c * t * t); e = pe * (w * (1 - t) ** .7 * .5)[:, None]; V += [np.stack([P[:, 0] + x[:, 0] + e[:, 0], P[:, 1] + y, P[:, 2] + x[:, 1] + e[:, 1]], 1), np.stack([P[:, 0] + x[:, 0] - e[:, 0], P[:, 1] + y, P[:, 2] + x[:, 1] - e[:, 1]], 1)]
    V = np.stack(V, 1).reshape(-1, 3); m = 2 * (k + 1); b = np.arange(n)[:, None] * m; F = np.concatenate([b + np.array([[2 * j, 2 * j + 1, 2 * j + 3, 2 * j + 2]]) for j in range(k)]); K = np.zeros((n * m, 3)); K[:, 0] = np.repeat(r.random(n), m); K[:, 1] = np.tile(np.repeat(np.linspace(.35, 1, k + 1), 2), n); mi = np.zeros(len(F)); mats = [mat]
    if espiga: mats.append(espiga); q = np.concatenate([np.arange(n) + n * (k - 1)]); mi[q[r.random(n) < .5]] = 1
    if flores:                                              # florecitas como las del campo: blancas, amarillas y naranjas
        q = r.choice(n, flores, replace=False); g = .045 + .05 * r.random(flores) ** 2; C = np.stack([P[q, 0], alto * r.uniform(.55, 1.15, flores), P[q, 2]], 1); w = np.arange(6) * math.pi / 3; D = np.stack([np.cos(w), .35 * np.sin(w * 1 + .6), np.sin(w)], 1); b = np.arange(flores)[:, None] * 6 + len(V); V = np.concatenate([V, (C[:, None] + D[None] * g[:, None, None]).reshape(-1, 3)]); F = np.concatenate([F, b + np.array([[0, 1, 2, 3]]), b + np.array([[0, 3, 4, 5]])]); K = np.concatenate([K, np.ones((flores * 6, 3))]); z = len(mats) + r.choice(3, flores, p=[.52, .36, .12]); mats += ['FLORB', 'FLORA', 'FLORN']; mi = np.concatenate([mi, z, z])
    return mallanp(nombre, V, F, mats, mi, color=K)
def pasto(nombre, lado, n, s, alto=.10, ancho=.014): r = azar(s); return hebras(nombre, np.stack([r.uniform(-lado / 2, lado / 2, n), np.zeros(n), r.uniform(-lado / 2, lado / 2, n)], 1), alto, ancho, s, .7, k=2)
def macollo(nombre, s, n=170, alto=1.0, mat='PASTO', espiga='ESPIGA'): r = azar(s); a = r.random(n) * 6.28; q = .10 * np.sqrt(r.random(n)); return hebras(nombre, np.stack([q * np.cos(a), np.zeros(n), q * np.sin(a)], 1), alto, .016, s, .62, mat, espiga, 6)
def maguey(nombre, s, n=34, l=.95):                         # roseta de pencas gruesas
    r = azar(s); V, F, K = [], [], []
    for i in range(n):
        a = i * 2.39996 + r.normal(0, .05); t = i / n; e = mz(.12, 1.25, t); L_ = l * mz(.85, 1.05, math.sin(t * 3.1)) * r.uniform(.92, 1.06); d = np.array([math.cos(a), 0, math.sin(a)]); p = np.array([-d[2], 0, d[0]]); b = len(V); m = 7; x = 0.; y = .06; an = e
        for j in range(m + 1): u = j / m; w = .085 * (.75 + 1.1 * u - 1.95 * u ** 2.2) * (1 - u ** 6) + .003; c = d * (.04 + x) + np.array([0, y, 0]); n_ = d * math.sin(an) + np.array([0, math.cos(an), 0]); V += [c + p * w + n_ * w * .35, c - n_ * .012, c - p * w + n_ * w * .35]; K += [(r.random() * .2 + .25 + .5 * u, .55 + .45 * u, 0)] * 3; an = e * (1 - .28 * u); x += L_ / m * math.sin(mz(an, e, .5) if False else 1.571 - (1.571 - e) * 1. ) * math.cos(0) * 0 + L_ / m * math.cos(1.5 - 1.45 * (1 - t) - .22 * u); y += L_ / m * math.sin(1.5 - 1.45 * (1 - t) - .22 * u)
        for j in range(m): F += [(b + j * 3, b + j * 3 + 1, b + j * 3 + 4, b + j * 3 + 3), (b + j * 3 + 1, b + j * 3 + 2, b + j * 3 + 5, b + j * 3 + 4)]
    return mallanp(nombre, V, F, ['AGAVE'], suave=True, color=np.array(K))

def brote(a, d): return lambda t: None if t < a else () if t > a + d else Matrix.Diagonal((cae(q_(t, a, d)) * .999 + .001,) * 3 + (1,))
def arma(M):
    r = azar(21); q = lambda x: .84 + .07 * (1 - (x - PP0) / (PP1 - PP0))
    A = [arbol('arbolA%d' % k, al, an, 11 + k, .125, 21000, .125, mt, .31, 12 + k, .80, 24) for k, (al, an, mt) in enumerate(((6.9, 5.4, 'HOJA2'), (6.3, 5.9, 'HOJA'), (7.6, 5.7, 'HOJA2')))]
    for i, (x, z, k) in enumerate(((3.2, -41.3, .94), (PG1 + 8.6, -41.2, .90), (127.5, -41.0, 1.), (118.4, -41.3, .86), (-9.2, 14.5, .9), (-9.0, 24.5, 1.02), (-9.3, 34.5, .95), (-9., 44.5, 1.05), (-9.2, 54.5, .98), (-9., 62., .9))): pieza(A[i % 3], brote(q(x) + .0006 * max(0, z), .075), 'arbol', sitio(x, .10, z, r.uniform(0, 360), k))
    # jardineras: setos, magueyes, zacate de espiga y lavanda, con grava clara
    S = [seto('seto%d' % k, 1.5, .78, .62, 31 + k) for k in range(4)]; G = [maguey('maguey%d' % k, 41 + k, 34, .85) for k in range(3)]; Z = [macollo('macollo%d' % k, 51 + k) for k in range(4)]; L = [macollo('lavanda%d' % k, 61 + k, 210, .62, 'SETO', 'FLORLILA') for k in range(3)]; B = [arbusto('arbusto%d' % k, .55, .72, 71 + k) for k in range(3)]; P = [pasto('pasto%d' % k, 1.5, 1500, 81 + k) for k in range(5)]
    def pon(L_, x, z, k=1., y=.10, g=None, a=None): pieza(L_[int(r.integers(len(L_)))], brote((q(x) if a is None else a) + r.uniform(0, .03), .05), 'mata', sitio(x, y, z, r.uniform(0, 360) if g is None else g, k * r.uniform(.88, 1.12) if g is None else k))
    F = [(PP0 + .5, PG0 - 2.2), (PG1 + 5.2, PP1 - .5)]
    for a, b in F:
        for x in np.arange(a, b - 1.4, 1.5): pon(S, x, PF0 + .78, 1., .05, 0.)
        for x in np.arange(a + 1, b - .6, 3.0): pon(G if int(x * 7) % 3 else Z, x + r.uniform(-.3, .3), PF0 + 2.0 + r.uniform(-.15, .2), 1.)
        for x in np.arange(a + .5, b - .6, .62): pon(L if int(x / 6) & 1 else Z, x, PF0 + 4.35 + r.uniform(-.08, .08), .62 if int(x / 6) & 1 == 0 else .8)
    for a, b in ((.3, 3.6), (9.1, 24.9)):
        for x in np.arange(a, b - 1.2, 1.5): pon(S, x, -3.25, .72, .05, 0.)
        for x in np.arange(a + .5, b, .8): pon(L, x, -5.75, .9)
        for x in np.arange(a + .9, b, 2.1): pon(G, x, -4.65, 1.)
    for s in (-1, 1): pon(G, PG0 - 8.4 + s * 3.5, PF0 - 3.2, 1.1, 0); pon(L, PG0 - 8.4 + s * 2.9, PF0 - 4.3, 1., 0); pon(Z, PG0 - 8.4 + s * 3.2, PF0 - 2.3, .9, 0)
    for k in range(7): pon(L, PG0 - 8.4 - 2.1 + k * .7, PF0 - 4.55 + .05 * (k & 1), .85, 0)
    m = Malla()                                             # tierra de las jardineras y prado
    for a, b in F: m.caja(a - .3, b + .3, -.05, .07, PF0 + .15, PF0 + 4.85, 'CESPED', 'b'); m.caja(a, b, .05, .085, PF0 + 1.25, PF0 + 2.75, 'GRAVA', 'b')
    for a, b in ((0., 3.8), (8.8, 25.1)): m.caja(a, b, -.05, .07, -6.25, -2.75, 'GRAVA', 'b')
    pieza(m, desde(.805), 'jardin')
    for i in range(6): z1 = PF1 - i * PF1 / 6; m = Malla(); m.caja(PP0 + .1, -1.6, -.05, .05, z1 - PF1 / 6, z1, 'CESPED', 'b'); pieza(m, desde(.80 + .08 * i / 6), 'prado')
    m = Malla(); m.caja(-1.6, PA + .2, -.05, .05, PL + .3, PF1, 'CESPED', 'b'); pieza(m, desde(.82), 'prado')
    for x in np.arange(PP0 + .8, -1.9, 1.5):
        for z in np.arange(.8, PF1, 1.5): pieza(P[int(r.integers(5))], desde(.80 + .08 * (1 - z / PF1) + r.uniform(0, .02)), 'pasto', sitio(x, .045, z, r.choice([0, 90, 180, 270]), 1.))
    for a, b in F:
        for x in np.arange(a + .4, b, 1.5):
            for z in (PF0 + 1.3, PF0 + 3.45): pieza(P[int(r.integers(5))], desde(.81 + r.uniform(0, .03)), 'pasto', sitio(x, .065, z, r.choice([0, 90, 180, 270]), 1.))
    # el pasto alto que tapa la costura entre el predio y el campo, y el que nace dentro de la orilla al terminar
    def tira(k, n=820, l=1.9, an=1.5, h=.60): rr = azar(91 + k); return hebras('paja%d' % k, np.stack([rr.uniform(-l / 2, l / 2, n), np.zeros(n) - .03, rr.normal(0, an / 4, n)], 1), h, .034, 95 + k, .75, 'PAJA', None, 3, 2)
    J = [tira(k) for k in range(6)]; x0, x1, z0, z1 = PP0 - .1, PP1 + .1, PF0 - .1, PF1 + .1
    for ax, az, bx, bz in ((x0, z0, x1, z0), (x1, z0, x1, z1), (x1, z1, x0, z1), (x0, z1, x0, z0)):
        l = math.hypot(bx - ax, bz - az); tx, tz = (bx - ax) / l, (bz - az) / l; nx, nz = tz, -tx; g = math.degrees(math.atan2(tz, tx))
        for d, paso, k in ((2.0, .95, .62), (2.7, .8, .85), (3.5, .85, 1.0), (4.4, 1.1, .95)):
            for u in np.arange(-1, l + 1, paso):
                u = u + r.uniform(-.4, .4); e = d + r.normal(0, .34); x, z = ax + tx * u + nx * e, az + tz * u + nz * e
                if abs(x - PGC) < 7.2 and z < PF0 + 1: continue
                pieza(J[int(r.integers(6))], None, 'paja', sitio(x, M.alto(x, z) - .02, z, -g + r.uniform(-14, 14) + (180 if r.random() < .5 else 0), k * r.uniform(.72, 1.22)))
        for u in np.arange(.7, l, 1.45):
            for d in (.72, 1.75):
                x, z = ax + tx * u + nx * d, az + tz * u + nz * d
                if abs(x - PGC) < 7.0 and z < PF0 + 1: continue
                pieza(P[int(r.integers(5))], brota(.80 + r.uniform(0, .09), .05, (0, 0, 0)), 'pastoO', sitio(x, mz(-.01, M.alto(x, z) + .02, d / 2.6), z, r.choice([0, 90, 180, 270]), 1.1))
    # los árboles del campo
    X = [arbol('campo0', 15, 17.5, 5, .40, 80000, .24, 'HOJAC', .17, 20, .62, 28, 1.05), arbol('campo1', 11, 12.5, 6, .28, 30000, .25, 'HOJAC', .17, 14, .66, 20), arbol('campo2', 11, 13.5, 7, .28, 30000, .25, 'HOJAC', .15, 15, .62, 20)]
    for i, (p, d) in enumerate(M.arbol): g = bool(d[2]); pieza(X[0] if i == 0 else X[1 + i % 2], None, 'campo', sitio(float(p[0]), float(p[1]) - .25, float(p[2]), i * 77., 1. if i == 0 else (float(d[0]) / 11, float(d[0]) / 11, float(d[0]) / 11)))
