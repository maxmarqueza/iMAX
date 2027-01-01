# El predio: terracería, cimentación, piso, patio de maniobras con sus juntas y rayas, banquetas, rejas, caseta, letrero, luminarias.
from base import *
from nave import oC, orden, simbolo, _rib
import OpenImageIO as oiio
OX, OZ = 3.75, 4.0                                          # losas del patio: 3.75 × 4 m, a eje con los andenes
def nudo(h, w, cel, s):                                     # ruido parejo para el mapa del patio
    r = azar(s).random((int(h / cel) + 3, int(w / cel) + 3)); y, x = np.arange(h) / cel, np.arange(w) / cel; i, j = y.astype(int), x.astype(int); u, v = y - i, x - j; u = (u * u * (3 - 2 * u))[:, None]; v = (v * v * (3 - 2 * v))[None]; return (r[i][:, j] * (1 - v) + r[i][:, j + 1] * v) * (1 - u) + (r[i + 1][:, j] * (1 - v) + r[i + 1][:, j + 1] * v) * u
def borra(a, n):                                            # desenfoque de caja, tres pasadas
    for _ in range(3):
        for e in (0, 1): c = np.cumsum(np.concatenate([np.repeat(np.take(a, [0], e), n + 1, e), a, np.repeat(np.take(a, [-1], e), n, e)], e), e); a = (np.take(c, range(2 * n + 1, c.shape[e]), e) - np.take(c, range(0, c.shape[e] - 2 * n - 1), e)) / (2 * n + 1)
    return a
def mapa_patio(ruta, paso=.04):                             # color del concreto: tono por losa, juntas sucias, aceite, huellas de llanta y escurrimientos
    w, h = int((PP1 - PP0) / paso), int(-PF0 / paso); X = PP0 + (np.arange(w) + .5) * paso; Z = PF0 + (np.arange(h) + .5) * paso; r = azar(4); n = nudo(h, w, 90, 1) * .5 + nudo(h, w, 34, 2) * .3 + nudo(h, w, 11, 3) * .2; f = nudo(h, w, 3, 5) * .6 + nudo(h, w, 1.4, 6) * .4
    i, j = np.floor((X - PP0) / OX).astype(int), np.floor((Z - PF0) / OZ).astype(int); tono = r.random((j.max() + 1, i.max() + 1))[j][:, i]; k = .955 + .06 * tono; k *= 1 - .11 * (n - .38).clip(0) / .5; k *= .97 + .06 * f
    dx = np.abs((X - PP0) / OX - np.round((X - PP0) / OX)) * OX; dz = np.abs((Z - PF0) / OZ - np.round((Z - PF0) / OZ)) * OZ; d = np.minimum(dx[None], dz[:, None]); k *= 1 - .10 * np.exp(-(d / .16) ** 2) * (.4 + nudo(h, w, 20, 8)); k = np.where(d < .016, k * .55, k)
    m = np.zeros((h, w)); ac = np.zeros((h, w))
    def huella(P, fuerza):                                  # dos pares de llantas a lo largo de un camino
        P = np.array(P, float); s = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))]); u = np.arange(0, s[-1], .03); x, z = np.interp(u, s, P[:, 0]), np.interp(u, s, P[:, 1]); tx, tz = np.gradient(x), np.gradient(z); l = np.hypot(tx, tz) + 1e-9
        for o in (-1.05, -.74, .74, 1.05):
            for e in np.arange(-.12, .121, .04):
                a = ((x + tz / l * (o + e) - PP0) / paso).astype(int); b = ((z - tx / l * (o + e) - PF0) / paso).astype(int); q = (a >= 0) & (a < w) & (b >= 0) & (b < h); m[b[q], a[q]] += fuerza * (.5 + .5 * np.sin(u[q] * .8 + o) ** 2)
    def curva(P, n=60):
        P = [np.array(p, float) for p in P]; t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 3 * P[0] + 3 * (1 - t) ** 2 * t * P[1] + 3 * (1 - t) * t * t * P[2] + t ** 3 * P[3]
    for c in PAN:
        for q in range(5): e = r.normal(0, .22); y = r.uniform(-19, -14); huella(np.concatenate([curva([(28 + r.normal(0, 1.4), PF0), (30, -28), (c - 9 - r.random() * 5, -34 + r.random() * 5), (c + 7, -27 + r.random() * 4)]), curva([(c + 7, -27), (c + 3, -26), (c + e, -24), (c + e, y)])[1:], [(c + e * .4, 0)]]), .10)
        for q in range(7): a, b = c + r.normal(0, .5), r.uniform(-21, -13); g = r.uniform(.15, .55); ac += np.exp(-(((X - a) / g) ** 2)[None] - (((Z - b) / (g * r.uniform(.8, 2.2))) ** 2)[:, None]) * r.uniform(.2, .8)
    for q in range(9): huella(curva([(28 + r.normal(0, 1.5), PF0), (29, -32), (34 + r.random() * 20, -30 + r.random() * 6), (128, -27 + r.normal(0, 3))]), .09)
    for q in range(6): huella(curva([(28 + r.normal(0, 1.2), PF0), (27, -30), (20, -24), (2 + r.random() * 20, -15)]), .07)
    m = borra(np.minimum(m, 1.3), 1) * (.45 + .8 * nudo(h, w, 8, 9)); k *= 1 - .20 * np.minimum(m, 1.); k *= 1 - .34 * np.minimum(ac, 1) * (.5 + nudo(h, w, 5, 12) * .8)
    for q in range(26):                                     # grietas finas
        x, z = r.uniform(PP0 + 4, PP1 - 4), r.uniform(PF0 + 6, -14); g = r.uniform(0, 6.28)
        for _ in range(int(r.uniform(40, 130))): g += r.normal(0, .25); x += math.cos(g) * .05; z += math.sin(g) * .05; a, b = int((x - PP0) / paso), int((z - PF0) / paso); (k.__setitem__((b, a), k[b, a] * .62) if 0 <= a < w and 0 <= b < h else None)
    c = np.array((219, 212, 197)) * k[..., None] + (n[..., None] - .5) * np.array((6, 2, -6)); im = c.clip(0, 255).astype(np.uint8)[::-1]; o = oiio.ImageOutput.create(ruta); o.open(ruta, oiio.ImageSpec(w, h, 3, 'uint8')); o.write_image(np.ascontiguousarray(im)); o.close()
def rejilla(m, xs, zs, tapa, y, mat):                       # piso plano con huecos: pone cada cuadro que tapa(x, z) deje
    for a, b in zip(xs[:-1], xs[1:]):
        for c, d in zip(zs[:-1], zs[1:]):
            if tapa((a + b) / 2, (c + d) / 2): m.cara([(a, y, c), (b, y, c), (b, y, d), (a, y, d)], mat)
def losas(m, x0, x1, z0, z1, H, mat='LOSA', y=.02, g=.011):     # losas con junta; se recortan donde hay rampa
    xs = np.arange(math.floor((x0 - PP0) / OX + .01), math.ceil((x1 - PP0) / OX - .01)) * OX + PP0; zs = np.arange(math.floor((z0 - PF0) / OZ + .01), math.ceil((z1 - PF0) / OZ - .01)) * OZ + PF0
    for a in xs:
        for c in zs:
            R = [(max(a, x0), min(a + OX, x1), max(c, z0), min(c + OZ, z1))]
            for h in H:
                N = []
                for r in R:
                    if h[1] <= r[0] or h[0] >= r[1] or h[3] <= r[2] or h[2] >= r[3]: N.append(r); continue
                    if r[0] < h[0]: N.append((r[0], h[0], r[2], r[3]))
                    if r[1] > h[1]: N.append((h[1], r[1], r[2], r[3]))
                    k0, k1 = max(r[0], h[0]), min(r[1], h[1])
                    if r[2] < h[2]: N.append((k0, k1, r[2], h[2]))
                    if r[3] > h[3]: N.append((k0, k1, h[3], r[3]))
                R = N
            for r in R:
                if r[1] - r[0] > .05 and r[3] - r[2] > .05: m.caja(r[0] + g, r[1] - g, y - .06, y, r[2] + g, r[3] - g, mat, 'b')
RAM = [(c - CW / 2 + .0, c + CW / 2 - .0, -LR, FONDO) for c in PAN]
def raya(m, a, b, an, mat='RAYA', y=.024):
    d = np.array([b[0] - a[0], b[1] - a[1]], float); l = np.hypot(*d); d /= l; n = np.array([-d[1], d[0]]) * an / 2; m.cara([(a[0] + n[0], y, a[1] + n[1]), (b[0] + n[0], y, b[1] + n[1]), (b[0] - n[0], y, b[1] - n[1]), (a[0] - n[0], y, a[1] - n[1])], mat)
def flecha(m, x, z, g, mat='RAYA', k=1.):                   # flecha de circulación
    f = mueve((x, .024, z), g, (k, 1, k)); m.cara([f(p) for p in ((-.11, 0, -1.7), (.11, 0, -1.7), (.11, 0, .5), (-.11, 0, .5))], mat); m.cara([f(p) for p in ((-.45, 0, .5), (.45, 0, .5), (0, 0, 1.7))], mat)
def orilla(M):                                              # el borde del predio, que se pierde en el pasto del campo
    V, F = [], []; r = azar(3); e = 1.0; P = []
    def lado(ax, az, bx, bz): n = int(max(abs(bx - ax), abs(bz - az)) / .5); [P.append((mz(ax, bx, i / n), mz(az, bz, i / n))) for i in range(n)]
    x0, x1, z0, z1 = PP0 - .1, PP1 + .1, PF0 - .1, PF1 + .1; lado(x0, z0, x1, z0); lado(x1, z0, x1, z1); lado(x1, z1, x0, z1); lado(x0, z1, x0, z0); n = len(P); D = (0, .35, .8, 1.4, 2.1, 2.9); su = np.convolve(np.tile(r.normal(0, 1, n), 3), np.ones(7) / 7, 'same')[n:2 * n]
    for i, (x, z) in enumerate(P):
        a, b = P[i - 1], P[(i + 1) % n]; t = np.array([b[0] - a[0], b[1] - a[1]]); t /= np.hypot(*t) + 1e-9; nx, nz = t[1], -t[0]
        for j, d in enumerate(D): k = d * (1 + .9 * su[i]) if j else 0; X, Z = x + nx * k, z + nz * k; y = -.02 if not j else mz(-.02, M.alto(X, Z) + .035, j / 4) + r.normal(0, .012) if j < 5 else M.alto(X, Z) - .10; V.append((X, y, Z))
    m = len(D); C = np.zeros((len(V), 3)); C[:, 1] = np.tile((1, 1, .86, .62, .30, 0.), n)
    for i in range(n):
        if P[i][1] < PF0 and abs(P[i][0] - PGC) < 6.6: continue
        for j in range(m - 1): a, b = i * m + j, ((i + 1) % n) * m + j; F.append((a, a + 1, b + 1, b))
    return mallanp('orilla', V, F, ['ORILLA'], suave=True, color=C)
def barro(M, x0, x1, z0, z1, paso=.5, lado=1.6, fin=6.):     # tierra que se embarra en el asfalto de la entrada: se pierde hacia los lados y hacia la carretera
    X = np.arange(x0, x1 + .01, paso); Z = np.arange(z0, z1 + .01, paso); V = np.array([(x, max(M.alto(x, z), -.03 if z > PF0 - 1 else -9) + .045, z) for z in Z for x in X]); C = np.zeros((len(V), 3)); C[:, 1] = np.minimum(np.clip((V[:, 0] - x0) / lado, 0, 1) * np.clip((x1 - V[:, 0]) / lado, 0, 1), np.clip((V[:, 2] - z0) / fin, 0, 1)); i = np.arange(len(V)).reshape(len(Z), len(X)); return mallanp('barro', V, np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4), ['BARRO'], suave=True, color=C)
def zapatas():
    T = {k: Malla() for k in ('tapa', 'pozo', 'varilla', 'dado', 'relleno', 'monton')}; a = 1.05
    T['tapa'].cara([(-a, -.02, -a), (a, -.02, -a), (a, -.02, a), (-a, -.02, a)], 'TIERRA'); T['relleno'].cara([(-a, -.012, -a), (a, -.012, -a), (a, -.012, a), (-a, -.012, a)], 'SUELTA'); h = -1.3; q = T['pozo']; i = .88
    for s in ((-1, -1, 1, -1), (1, -1, 1, 1), (1, 1, -1, 1), (-1, 1, -1, -1)): q.cara([(s[0] * a, -.02, s[1] * a), (s[2] * a, -.02, s[3] * a), (s[2] * i, h, s[3] * i), (s[0] * i, h, s[1] * i)], 'SUELTA')
    q.cara([(-i, h, -i), (i, h, -i), (i, h, i), (-i, h, i)], 'SUELTA'); v = T['varilla']
    for k in range(9): x = -.8 + k * .2; v.barra((x, h + .10, -.84), (x, h + .10, .84), .028, .028, 'VARILLA'); v.barra((-.84, h + .13, x), (.84, h + .13, x), .028, .028, 'VARILLA')
    for x in (-.2, 0, .2):
        for z in (-.2, .2) if x else (-.2, .2): v.barra((x, h + .1, z), (x, .48, z), .03, .03, 'VARILLA')
    for y in np.arange(h + .3, .45, .2):
        for s in ((-1, -1, 1, -1), (1, -1, 1, 1), (1, 1, -1, 1), (-1, 1, -1, -1)): v.barra((s[0] * .22, y, s[1] * .22), (s[2] * .22, y, s[3] * .22), .018, .018, 'VARILLA')
    d = T['dado']; d.caja(-.86, .86, h, -.92, -.86, .86, 'CONCRETO2'); d.caja(-.32, .32, -.92, .02, -.32, .32, 'CONCRETO')
    for x in (-.23, .23):
        for z in (-.23, .23): d.tubo((x, .0, z), (x, .17, z), .017, 'GALV', 6)
    monton(T['monton'], 1.75, 1.5, .95, .62, 3); return {k: m.datos(k) for k, m in T.items()}
def monton(m, x, z, r, h, s, mat='SUELTA', y=-.02, K=30, R=9):     # tierra amontonada: lomo irregular y falda que se riega
    q = azar(s); f = q.random(6) * 6.28; b = len(m.v); i = m.im(mat); on = [(2 * math.pi / l, a, p, k) for l, k in ((2.3, .16), (1.5, .11), (.95, .07), (.62, .045), (.40, .03)) for a, p in zip(q.random(3) * 6.28, q.random(3) * 6.28)]; es = h / 1.55; R = int(R * 1.3); K = int(K * 1.25)
    for j in range(R + 1):
        for k in range(K):
            t = j / R; a = (k + .5 * (j & 1)) * 2 * math.pi / K; w = 1 + .12 * math.sin(2 * a + f[0]) + .08 * math.sin(3 * a + f[1]) + .05 * math.sin(5 * a + f[2]); rr = r * t * w; px, pz = rr * math.cos(a), rr * math.sin(a); n = sum(c * math.sin(u * (px * math.cos(v) + pz * math.sin(v)) + p) for u, v, p, c in on) * es; u = max(0, 1 - t); al = h * (u ** 1.25 * .62 + .38 * math.exp(-(t / .42) ** 2) * u ** .3); m.v.append((x + px, y + al * (1 + .10 * math.sin(a + f[3])) + n * min(1, u * 2.4) * min(1, .35 + t * 2), z + pz))
    for j in range(R):
        for k in range(K): m.f.append((b + j * K + k, b + j * K + (k + 1) % K, b + (j + 1) * K + (k + 1) % K, b + (j + 1) * K + k)); m.m.append(i); m.s.append(True)
def malla_piso(x0, x1, z0, z1, y=.0, p=.30):                # malla electrosoldada que espera el colado
    m = Malla()
    for x in np.arange(x0 + .1, x1, p): m.barra((x, y, z0 + .05), (x, y, z1 - .05), .012, .012, 'VARILLA')
    for z in np.arange(z0 + .1, z1, p): m.barra((x0 + .05, y + .012, z), (x1 - .05, y + .012, z), .012, .012, 'VARILLA')
    return m
def piedras(x0, x1, z0, z1, s, densidad=.34, huecos=()):       # piedritas y terrones regados sobre la tierra, mientras no se cuela
    r = azar(s); n = int((x1 - x0) * (z1 - z0) * densidad); g = (1 + 5 ** .5) / 2; B = np.array([(-1, g, 0), (1, g, 0), (-1, -g, 0), (1, -g, 0), (0, -1, g), (0, 1, g), (0, -1, -g), (0, 1, -g), (g, 0, -1), (g, 0, 1), (-g, 0, -1), (-g, 0, 1)]) / 1.9; C = np.array([(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)])
    x, z = r.uniform(x0, x1, n), r.uniform(z0, z1, n); ok = np.ones(n, bool)
    for a, b, c, d in huecos: ok &= ~((x > a) & (x < b) & (z > c) & (z < d))
    x, z = x[ok], z[ok]; n = len(x)
    if not n: return None
    t = .022 + .055 * r.random(n) ** 3 + .05 * (r.random(n) < .05); an = r.random(n) * 6.283; V = B[None] * r.uniform(.72, 1.22, (n, 12, 1)) * np.stack([t * r.uniform(.8, 1.4, n), t * r.uniform(.5, .8, n), t], 1)[:, None]; c, s_ = np.cos(an)[:, None], np.sin(an)[:, None]; P = np.stack([V[..., 0] * c - V[..., 2] * s_ + x[:, None], V[..., 1] + (t * .25)[:, None] - .02, V[..., 0] * s_ + V[..., 2] * c + z[:, None]], 2)
    return mallanp('piedras', P.reshape(-1, 3), (C[None] + np.arange(n)[:, None, None] * 12).reshape(-1, 3), ['SUELTA', 'TIERRA', 'PIEDRA'], np.repeat(r.choice(3, n, p=[.45, .3, .25]), 20))
def regadas():
    def pon(t, *a, **k):
        m = piedras(*a, **k)
        if m: pieza(m, hasta(t), 'piedras')
    HZ = [(g * W0 - 1.1, g * W0 + 1.1, marco_(k) - 1.1, marco_(k) + 1.1) for g in range(PN + 1) for k in range(PK)]; RQ = [(a - .2, b + .2, c - .2, d + .2) for a, b, c, d in RAM]
    for j in range(PN * 2):
        for k in range(PK - 1): pon(.24 + .20 * (1 - (j + .5) / (PN * 2)) + .07 * (PK - 2 - k) / (PK - 1) - .037, j * 7.5, j * 7.5 + 7.5, k * 9., k * 9. + 9, 900 + j * 8 + k, huecos=HZ + RQ)
    an = (PP1 - PP0) / 20
    for i in range(20): x1 = PP1 - i * an; pon(.60 + .18 * (i + .5) / 20 - .032, x1 - an, x1, PF0 + 5, -.2, 1100 + i, .30, huecos=HZ + RQ)
    pon(.60, PP0, PP1, PF0 + .6, PF0 + 5, 1130, .30); pon(.655, PA + .3, PP1, .2, PF1, 1131, .26, huecos=HZ); pon(.70, PP0, -.3, .2, PF1, 1132, .26, huecos=HZ); pon(.70, .2, PA, PL + .3, PF1, 1133, .22, huecos=HZ)
# ——— linderos ———
def reja(m, a, b, h=2.35, k0=2.5):                          # de (x, z) a (x, z): guarnición, postes, rieles y barrotes
    a, b = np.array(a, float), np.array(b, float); l = np.hypot(*(b - a)); d = (b - a) / l; n = max(1, round(l / k0)); P = lambda s, y: (a[0] + d[0] * s, y, a[1] + d[1] * s); m.barra(P(0, .12), P(l, .12), .26, .42, 'GUARNICION')
    for i in range(n + 1): s = l * i / n; x, _, z = P(s, 0); m.caja(x - .045, x + .045, .2, h + .08, z - .045, z + .045, 'REJA'); m.caja(x - .055, x + .055, h + .08, h + .11, z - .055, z + .055, 'REJA'); m.caja(x - .10, x + .10, .33, .345, z - .10, z + .10, 'REJA')
    for y in (.52, h - .22): m.barra(P(0, y), P(l, y), .03, .045, 'REJA')
    for i in range(int(l / .125)): s = .0625 + i * .125; m.barra(P(s, .42), P(s, h), .018, .018, 'REJA')
def barda(m, x, z0, z1, h=2.6):                             # block con castillos y cadena, por los dos lados
    m.caja(x - .10, x + .10, -.3, h, z0, z1, 'BLOCK'); m.caja(x - .14, x + .14, h, h + .14, z0 - .05, z1 + .05, 'CONCRETO')
    for k in range(int((z1 - z0) / 4) + 1): z = min(z0 + k * 4., z1); m.caja(x - .15, x + .15, -.3, h, z - .14, z + .14, 'CONCRETO')
def caseta(x, z):                                           # la caseta: muro bajo, cristal por los cuatro lados y techo volado
    m = Malla(); a, b, c, d = x - 1.7, x + 1.7, z - 1.4, z + 1.4; h = 2.75; m.caja(a - .35, b + .35, -.05, .16, c - .35, d + .9, 'CONCRETO')
    for x0, x1, z0, z1 in ((a, b, c, c + .14), (a, b, d - .14, d), (a, a + .14, c, d), (b - .14, b, c, d)): m.caja(x0, x1, .16, 1.0, z0, z1, 'BLANCO')
    m.caja(a - .03, b + .03, 1.0, 1.05, c - .03, d + .03, 'GALV'); m.caja(a, b, .16, .2, c, d, 'PISO')
    for px in (a + .06, x, b - .06):
        for pz in (c + .06, d - .06): m.caja(px - .05, px + .05, 1.05, h, pz - .05, pz + .05, 'BLANCO')
    for pz in (z,):
        for px in (a + .06, b - .06): m.caja(px - .05, px + .05, 1.05, h, pz - .05, pz + .05, 'BLANCO')
    m.cara([(a + .05, 1.05, c + .05), (b - .05, 1.05, c + .05), (b - .05, h, c + .05), (a + .05, h, c + .05)], 'CRISTAL'); m.cara([(a + .05, 1.05, d - .05), (b - .05, 1.05, d - .05), (b - .05, h, d - .05), (a + .05, h, d - .05)], 'CRISTAL'); m.cara([(a + .05, 1.05, c + .05), (a + .05, 1.05, d - .05), (a + .05, h, d - .05), (a + .05, h, c + .05)], 'CRISTAL'); m.cara([(b - .05, 1.05, c + .05), (b - .05, 1.05, d - .05), (b - .05, h, d - .05), (b - .05, h, c + .05)], 'CRISTAL')
    m.caja(a - .75, b + .75, h, h + .26, c - .95, d + .75, 'BLANCO'); m.caja(a - .68, b + .68, h - .025, h + .002, c - .88, d + .68, 'MADERA'); m.caja(a - .77, b + .77, h + .26, h + .30, c - .97, d + .77, 'GALV'); m.caja(x + .2, x + 1.1, h + .3, h + .92, z - .3, z + .45, 'BLANCO2'); m.torno((x + .65, h + .61, z - .3), (0, 0, -1), [(.24, 0), (.24, .02), (1e-4, .02)], 'GRISO', 16)
    m.caja(a + .25, b - .25, .92, .97, c + .2, c + .85, 'PAPEL'); m.caja(x - .7, x - .2, 1.12, 1.45, c + .5, c + .54, 'NEGRO'); m.caja(x + .15, x + .65, 1.12, 1.45, c + .5, c + .54, 'NEGRO'); m.caja(x - .3, x + .3, h - .04, h - .02, z - .5, z + .3, 'LUZF'); m.caja(x - .25, x + .25, .62, .70, z, z + .45, 'NEGRO'); m.caja(x - .25, x + .25, .7, 1.25, z + .4, z + .47, 'NEGRO'); return m
def pluma(m, x, z, s, l=5.4):                               # barrera: gabinete, brazo a franjas y su apoyo
    m.caja(x - .19, x + .19, .02, 1.12, z - .17, z + .17, 'AMARILLO'); m.caja(x - .21, x + .21, 1.12, 1.17, z - .19, z + .19, 'NEGRO'); m.caja(x - .15, x + .15, .35, .8, z - .18, z - .165, 'GRISO'); m.caja(x - .24, x + .24, -.02, .04, z - .22, z + .22, 'CONCRETO'); m.barra((x - s * .55, .98, z - .22), (x + s * l, .98, z - .22), .045, .11, 'PLUMA'); m.caja(x - s * .62, x - s * .35, .84, 1.12, z - .28, z - .16, 'NEGRO'); m.torno((x, .98, z - .16), (0, 0, -1), [(.10, 0), (.10, .12), (1e-4, .12)], 'GRISO', 14); e = x + s * (l - .12); m.caja(e - .05, e + .05, 0, .9, z - .26, z - .18, 'AMARILLO'); m.bola((x, 1.24, z), .07, 'ROJO', 10)
def luminaria(m, x, z, g=0, h=8.6, brazos=(0,)):            # poste con su base y lámpara de LED
    m.torno((x, 0, z), (0, 1, 0), [(.30, 0), (.30, .55), (.27, .6), (1e-4, .6)], 'CONCRETO', 18); m.caja(x - .2, x + .2, .6, .63, z - .2, z + .2, 'GALV'); m.torno((x, .63, z), (0, 1, 0), [(.10, 0), (.055, h - .63), (1e-4, h - .6)], 'BLANCO2', 14)
    for b in brazos: f = mueve((x, 0, z), g + b); p, q = f((0, h - .25, 0)), f((0, h + .05, 1.5)); m.barra(p, q, .06, .06, 'BLANCO2'); e = f((0, h + .09, 2.05)); m.barra(q, e, .34, .09, 'GRISO'); a = f((0, h - .005, 1.56)); c = f((0, h + .03, 2.0)); m.barra(a, c, .27, .012, 'LUZF')
def letrero(x, z):                                          # monolito de la entrada, solo con el símbolo
    m = Malla(); m.caja(-2.5, 2.5, -.3, .42, -.62, .62, 'LADRILLO'); m.caja(-2.58, 2.58, .42, .50, -.70, .70, 'CONCRETO'); m.caja(-1.75, 1.75, .5, 5.7, -.24, .24, 'BLANCO'); m.caja(-1.80, 1.80, 5.7, 5.78, -.29, .29, 'GALV'); m.caja(-1.75, 1.75, .5, .74, -.255, .255, 'MARINO'); m.caja(1.50, 1.58, .74, 5.7, -.25, .25, 'GRIS')
    for s in (-1, 1): m.caja(s * 1.1 - .12, s * 1.1 + .12, .42, .55, -.66, -.5, 'NEGRO')
    m.mete(simbolo(-.08, 3.35, -.27, 1.12, .10)); g = simbolo(.08, 3.35, 0, 1.12, .10); o = Malla(); f = mueve((0, 0, .27), 180); o.mete(g, f); m.mete(o); return m

def letras(txt, tam):                                       # un letrero con la letra de Blender
    c = bpy.data.curves.new('t', 'FONT'); c.body = txt; c.size = tam; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.offset = .012 * tam; o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); r = ([tuple(v.co) for v in me.vertices], [tuple(p.vertices) for p in me.polygons]); bpy.data.objects.remove(o); return r
def rotulo(m, txt, x, y, z, tam, mat='BLANCO2'): v, f = letras(txt, tam); [m.cara([(x - v[k][0] * -1, y + v[k][1], z) for k in p][::-1], mat) for p in f]
def poste(m, x, z, h=2.3): m.tubo((x, 0, z), (x, h, z), .03, 'GALV', 8); m.caja(x - .11, x + .11, 0, .03, z - .11, z + .11, 'GALV')
def muebles():                                              # lo que se ve de cerca: bancas, botes, bicis, bolardos, toma de bomberos, hidrante, cámaras, coladeras y señales
    m = Malla()
    for x in (16.2, 21.4):
        for k in range(4): m.caja(x - .9, x + .9, .53, .565, -2.02 + k * .115, -1.92 + k * .115, 'MADERA')
        for k in range(3): m.caja(x - .9, x + .9, .66 + k * .12, .75 + k * .12, -1.54 + k * .03, -1.505 + k * .03, 'MADERA')
        for s in (-.7, .7): m.barra((x + s, .1, -1.95), (x + s, .53, -1.95), .05, .05, 'GRISO'); m.barra((x + s, .1, -1.55), (x + s, 1.02, -1.44), .05, .05, 'GRISO'); m.barra((x + s, .51, -2.02), (x + s, .51, -1.52), .05, .05, 'GRISO')
    for x, c in ((18.4, 'GRISO'), (18.95, 'VERDE'), (12.6, 'GRISO')): m.torno((x, .1, -1.72), (0, 1, 0), [(.19, 0), (.21, .74), (.215, .76), (.17, .86), (1e-4, .88)], c, 18)
    for k in range(5): x = 13.1 + k * .38; m.cano([(x, .1, -1.9), (x, .82, -1.9), (x, .92, -1.78), (x, .92, -1.42), (x, .82, -1.3), (x, .1, -1.3)], .024, 'ACERO' if 0 else 'GALV', 8)
    for k in range(5): x = 4.25 + k * 1.04; m.tubo((x, .05, -6.05), (x, .95, -6.05), .057, 'CROMO', 14); m.torno((x, .95, -6.05), (0, 1, 0), [(.057, 0), (.03, .03), (1e-4, .034)], 'CROMO', 14); m.torno((x, .80, -6.05), (0, 1, 0), [(.059, 0), (.059, .07)], 'AMARILLO', 14)
    x = 43.6; m.tubo((x, .1, -.2), (x, .95, -.2), .06, 'ROJO', 12); m.tubo((x - .22, .95, -.24), (x + .22, .95, -.24), .065, 'ROJO', 12); [m.torno((x + s * .15, .95, -.26), (0, 0, -1), [(.055, 0), (.055, .16), (.065, .17), (.065, .21), (1e-4, .21)], 'CROMO', 14) for s in (-1, 1)]; m.caja(x - .28, x + .28, 1.25, 1.5, -.16, -.13, 'ROJO')
    x, z = 26.6, -1.1; m.torno((x, .02, z), (0, 1, 0), [(.17, 0), (.17, .05), (.11, .06), (.11, .56), (.15, .58), (.15, .64), (.10, .70), (.04, .78), (.04, .84), (1e-4, .84)], 'ROJO', 18); [m.torno((x, .44, z), d, [(.065, .05), (.065, .19), (.08, .19), (.08, .24), (1e-4, .24)], 'ROJO', 12) for d in ((1, 0, 0), (-1, 0, 0), (0, 0, -1))]
    for s in (-1, 1): m.tubo((x + s * .75, 0, z - .5), (x + s * .75, .95, z - .5), .06, 'AMARILLO', 12); m.torno((x + s * .75, .6, z - .5), (0, 1, 0), [(.062, 0), (.062, .12)], 'NEGRO', 12)
    for x, y in ((.45, 6.3), (14.7, 6.9), (44.7, 6.9), (74.7, 6.9), (104.7, 6.9)): m.caja(x - .05, x + .05, y - .03, y + .09, -.42, -.25, 'BLANCO2'); m.torno((x, y - .04, -.42), (0, -1, 0), [(.075, 0), (.07, .05), (.035, .10), (1e-4, .11)], 'NEGRO', 14)
    for c in PAN:                                           # canaleta para la lluvia antes de cada rampa
        m.caja(c - CW / 2 + .05, c + CW / 2 - .05, .012, .022, -LR - .52, -LR - .18, 'GRISO', 't'); [m.caja(c - CW / 2 + .1 + k * .1, c - CW / 2 + .14 + k * .1, .02, .026, -LR - .50, -LR - .20, 'GALV', 't') for k in range(int((CW - .2) / .1))]
    for x, z in ((20.5, -17.5), (39.5, -24.5), (66, -22.5), (92, -24.5), (118, -20), (48, -36.5)): m.torno((x, .02, z), (0, 1, 0), [(.46, 0), (.46, .006), (.37, .006), (.37, .004), (1e-4, .004)], 'GRISO', 26); [m.caja(x - .26, x + .26, .024, .029, z - .24 + k * .12, z - .20 + k * .12, 'GALV', 't') for k in range(5)]
    poste(m, 7.7, -8.35); m.caja(7.45, 7.95, 1.75, 2.35, -8.40, -8.375, 'AZUL'); m.torno((7.68, 2.22, -8.402), (0, 0, -1), [(1e-4, .002), (.045, .002)], 'BLANCO2', 12); [m.barra(p, q, .045, .004, 'BLANCO2') for p, q in (((7.68, 2.17, -8.404), (7.69, 2.02, -8.404)), ((7.69, 2.02, -8.404), (7.80, 2.0, -8.404)), ((7.80, 2.0, -8.404), (7.85, 1.87, -8.404)))]
    for x, z, t in ((PG1 + .62, PF0 - 1.5, 'ALTO'),): poste(m, x, z, 2.5); O = [(x + .36 * math.cos(a), 2.25 + .36 * math.sin(a)) for a in np.arange(math.pi / 8, 6.3, math.pi / 4)]; m.cara([(a, b, z - .045) for a, b in O], 'BLANCO2'); m.cara([(x + (a - x) * .92, 2.25 + (b - 2.25) * .92, z - .050) for a, b in O], 'ROJO'); m.cara([(a, b, z - .038) for a, b in O[::-1]], 'GALV'); rotulo(m, t, x, 2.25, z - .055, .205)
    return m
def arma(M, mapa):
    q = Nodos('ORILLA'); t = MAT['TIERRA']
    def pierde(q, sh, orden=.55):                            # se desvanece con manchas hacia la orilla (col.g: 1 adentro, 0 afuera)
        at = q.sep(q.n('Attribute', attribute_name='col').outputs['Color'])[1]; c = q.coord(); r = q.mate('ADD', q.mate('MULTIPLY', q.ruido(c, 1.1, 5, .7), .62), q.mate('MULTIPLY', q.ruido(c, 13., 3, .7), .38)); k = q.suave(q.mate('SUBTRACT', q.mate('MULTIPLY', at, 1.25), q.mate('MULTIPLY', q.mate('SUBTRACT', r, .2), 1.3)), -.10, .16); m = q.n('MixShader'); q.pon(m.inputs[0], k); q.pon(m.inputs[1], q.n('BsdfTransparent').outputs[0]); q.pon(m.inputs[2], sh); return m.outputs[0]
    c = q.coord(); oi = q.n('ObjectInfo'); fr = q.sep(oi.outputs['Color'])[0]; a = q.ruido(c, .8, 5, .65); d = q.ruido(c, 9., 4, .65); ti = q.mezcla(q.suave(a, .35, .66), lin((186, 146, 102)), lin((160, 118, 78))); pa = q.mezcla(q.suave(a, .35, .66), lin((50, 66, 16)), lin((84, 84, 22))); k = q.rango(d, .28, .72, .74, 1.14); fuera = q.mate('SUBTRACT', 1.25, q.mate('MULTIPLY', q.sep(q.n('Attribute', attribute_name='col').outputs['Color'])[1], 1.35)); col = q.mezcla(q.suave(q.mate('SUBTRACT', q.mate('MAXIMUM', fr, fuera), a), -.12, .12), ti, pa); q.fin(pierde(q, q.pinta(q.mezcla(1., col, q.comb(k, k, k), 'MULTIPLY'), .95, 0, .1, q.bache(d, .6, .05))))
    q = Nodos('BARRO'); c = q.coord(); a = q.ruido(c, .8, 5, .65); d = q.ruido(c, 9., 4, .65); k = q.rango(d, .28, .72, .78, 1.12); q.fin(pierde(q, q.pinta(q.mezcla(1., q.mezcla(q.suave(a, .35, .66), lin((180, 140, 98)), lin((152, 110, 72))), q.comb(k, k, k), 'MULTIPLY'), .95, 0, .12, q.bache(d, .5, .04)))); liso('REJA', (46, 54, 68), .42, .2)
    regadas()
    ob = pieza(orilla(M), None, 'orilla'); tiñe(ob, lambda t: 1.35 * ss(.70, .94, t) - .1)
    # el suelo: todo el predio, con los huecos de zapatas y rampas, que se tapan aparte
    ex = [PP0 - .1, PP1 + .1, 0., PA]; ez = [PF0 - .1, PF1 + .1, 0., PL]; HZ = [(g * W0, marco_(k)) for g in range(PN + 1) for k in range(PK)]; a = 1.05
    for g in range(PN + 1): ex += [g * W0 - a, g * W0 + a]
    for k in range(PK): ez += [marco_(k) - a, marco_(k) + a]
    for r in RAM: ex += r[:2]
    ez += [-LR, FONDO]; ex, ez = sorted(set(round(v, 4) for v in ex)), sorted(set(round(v, 4) for v in ez)); m = Malla(); rejilla(m, ex, ez, lambda x, z: not any(abs(x - u) < a and abs(z - w) < a for u, w in HZ) and not any(r[0] < x < r[1] and r[2] < z < r[3] for r in RAM), -.02, 'TIERRA'); pieza(m, None, 'suelo')
    # trazo con cal y zapatas
    for g in range(PN + 1): m = Malla(); raya(m, (g * W0, -2), (g * W0, PL + 2), .12, 'CAL', -.014); pieza(m, (lambda b: lambda t: None if t > .60 else b(t))(brota(PTA + .028 * (1 - g / PN), .018, (0, 0, PL + 2), ky=False, kz=True, curva=lambda q: q)), 'cal')
    for k in range(PK): m = Malla(); raya(m, (-2, marco_(k)), (PA + 2, marco_(k)), .12, 'CAL', -.014); pieza(m, (lambda b: lambda t: None if t > .60 else b(t))(brota(PTA + .003 * (PK - 1 - k), .034, (PA + 2, 0, 0), kx=True, ky=False, curva=lambda q: q)), 'cal')
    Z = zapatas(); r = azar(8)
    for g in range(PN + 1):
        for k in range(PK):
            a0, d0 = -.035 + .10 * (1 - g / PN) + .004 * (PK - 1 - k), .05; P = sitio(g * W0, 0, marco_(k)); o = 1 - g / PN; pi = .24 + .20 * o
            pieza(Z['tapa'], hasta(a0), 'tapa', P); pieza(Z['pozo'], entre(a0, a0 + d0), 'pozo', P); pieza(Z['varilla'], entre(a0 + .35 * d0, a0 + d0 + .0), 'varilla', P); pieza(Z['dado'], desde(a0 + .72 * d0), 'dado', P); pieza(Z['relleno'], desde(a0 + d0), 'relleno', P); pieza(Z['monton'], (lambda a0=a0, d0=d0: lambda t: None if not a0 < t < a0 + d0 * 1.3 else Matrix.Diagonal((1, 1, max(.02, ss(0, .3, (t - a0) / d0) * (1 - ss(1, 1.3, (t - a0) / d0))), 1)))(), 'monton', P @ Matrix.Rotation(r.choice([0, 1.57, 3.14, 4.71]), 4, 'Z'))
    # piso de la nave, tablero por tablero: primero la malla y luego el colado, que se aclara
    for j in range(PN * 2):
        o = 1 - (j + .5) / (PN * 2)
        for k in range(PK - 1):
            a0 = .24 + .20 * o + .07 * (PK - 2 - k) / (PK - 1); x0, x1, z0, z1 = j * 7.5, j * 7.5 + 7.5, k * 9., k * 9. + 9; m = Malla()
            H = [(r[0], r[1]) for r in RAM if r[0] < (x1 - .1) and r[1] > x0 + .1] if k == 0 else []; xs = sorted({x0 + .008, x1 - .008, *[v for h in H for v in h if x0 < v < x1]})
            for xa, xb in zip(xs[:-1], xs[1:]): m.caja(xa, xb, -.05, .02, FONDO + .31 if any(h[0] < (xa + xb) / 2 < h[1] for h in H) else z0 + .008, z1 - .008, 'PISO')
            ob = pieza(m, desde(a0), 'piso'); tiñe(ob, fresco(a0, .075)); pieza(malla_piso(x0, x1, z0 + (FONDO + .3 if H else 0), z1, -.008), entre(a0 - .035, a0 + .002), 'mallaP')
    # excavación de las rampas: se abre del andén hacia el patio; el terraplén queda a la vista hasta que se cuela
    for n, c in enumerate(PAN):
        o = oC(c); e0 = .42 + .14 * o; co = .49 + .14 * o + .02; x0, x1 = c - CW / 2, c + CW / 2
        for i in range(4): zb = mz(FONDO, -LR, i / 4); za = mz(FONDO, -LR, (i + 1) / 4); m = Malla(); m.cara([(x0, -.02, za), (x1, -.02, za), (x1, -.02, zb), (x0, -.02, zb)], 'TIERRA'); pieza(m, hasta(e0 + .05 * i / 4), 'tapaR')
        m = Malla(); m.cara([(x0, -.04, -LR), (x1, -.04, -LR), (x1, -HONDO - .12, FONDO), (x0, -HONDO - .12, FONDO)], 'SUELTA'); [m.cara([(x, -.02, -LR), (x, -.02, FONDO), (x, -HONDO - .12, FONDO)], 'SUELTA') for x in (x0, x1)]; m.cara([(x0, -HONDO - .12, FONDO), (x1, -HONDO - .12, FONDO), (x1, .0, FONDO), (x0, .0, FONDO)], 'CONCRETO2'); pieza(m, entre(e0, .66 + .14 * o + .05), 'excava')
        m = malla_piso(x0 + .3, x1 - .3, -LR, FONDO, 0, .25); m.v = [(p[0], p[1] - .0 - (p[2] + LR) * (HONDO + .02) / (LR + FONDO) - .0, p[2]) for p in m.v]; pieza(m, entre(co - .022, co), 'varillaR')
        m = Malla(); monton(m, c - 3.75, -LR - 3.4, 2.3, 1.55, 40 + n, K=44, R=14); f0 = e0 + .01; f1 = .54 + .14 * o; pieza(m, (lambda a, b, c_: lambda t: None if not a < t < b + .05 else Matrix.Translation(Vector(a_bl(c_))) @ Matrix.Diagonal((.55 + .45 * ss(a, a + .05, t),) * 2 + (max(.02, ss(a, a + .05, t) * (1 - ss(b, b + .05, t))), 1)) @ Matrix.Translation(-Vector(a_bl(c_))))(f0, f1, (c - 3.75, -.02, -LR - 3.4)), 'montonR')
    # patio: se cuela por franjas, de la derecha al portón; el costado derecho, después
    F = 20; an = (PP1 - PP0) / F
    for i in range(F):
        x1 = PP1 - i * an; x0 = x1 - an; a0 = .60 + .18 * (i + .5) / F; m = Malla(); x0q, x1q = round((x0 - PP0) / OX) * OX + PP0, round((x1 - PP0) / OX) * OX + PP0
        if i == 0: x1q = PP1
        losas(m, max(x0q, PP0 + .15), min(x1q, PP1 - .1), PF0 + .1, -.02, [*RAM, (PP0, PG0 - 2, PF0, PF0 + 4.9), (PG1 + 5, PP1, PF0, PF0 + 4.9), (-.2, 3.9, -6.3, -2.7), (8.7, 25.2, -6.3, -2.7), (-.2, 25.2, -2.7, 0)]); ob = pieza(m, desde(a0), 'patio'); tiñe(ob, fresco(a0, .055)); pieza(malla_piso(max(x0q, PP0 + .2), min(x1q, PP1 - .2), PF0 + 5, -LR - .2, -.008, .4), entre(a0 - .03, a0), 'mallaPa')
    for i in range(8): z1 = PF1 - i * PF1 / 8; z0 = z1 - PF1 / 8; a0 = .66 + .08 * (i + .5) / 8; m = Malla(); m.caja(PA + .25, PP1 - .1, -.04, .02, z0 + .01, z1 - .01, 'LOSA2'); ob = pieza(m, desde(a0), 'patioD'); tiñe(ob, fresco(a0, .05))
    # guarniciones, banqueta, adoquín y rayas
    m = Malla()
    for x0, x1 in ((PP0 + .1, PG0 - 2), (PG1 + 5, PP1 - .1)): m.caja(x0, x1, -.05, .17, PF0 + 4.84, PF0 + 4.99, 'GUARNICION'); m.caja(x0 if x0 > 0 else x1 - .15, x0 + .15 if x0 > 0 else x1, -.05, .17, PF0 + .3, PF0 + 4.9, 'GUARNICION')
    for x0, x1 in ((-.15, 3.95), (8.65, 25.25)): m.caja(x0, x1, -.05, .17, -6.38, -6.23, 'GUARNICION'); m.caja(x0, x1, -.05, .17, -2.77, -2.62, 'GUARNICION'); m.caja(x0, x0 + .15, -.05, .17, -6.3, -2.7, 'GUARNICION'); m.caja(x1 - .15, x1, -.05, .17, -6.3, -2.7, 'GUARNICION')
    for i in range(17): m.caja(-.1 + i * 1.49 + .008, -.1 + (i + 1) * 1.49 - .008, -.05, .10, -2.62, -.14, 'CONCRETO')
    m.caja(3.95, 8.65, -.05, .10, -6.38, -2.62, 'ADOQUIN'); m.caja(-1.55, -.14, -.05, .06, .2, PL - .2, 'GRAVA'); pieza(m, llega(.795, .03, (10, 0, -20), -.3, crece=False), 'guarniciones')
    for a0, pts in ((.835, 'cajones'), (.80, 'andenes'), (.85, 'flechas')):
        m = Malla()
        if pts == 'cajones':
            for i in range(10): raya(m, (1.2 + i * 2.6, -8.1), (1.2 + i * 2.6, -13.2), .11)
            raya(m, (1.2, -8.1), (1.2 + 9 * 2.6, -8.1), .11)
            for i in range(9): x = 1.2 + (i + .5) * 2.6; m.caja(x - .85, x + .85, .02, .15, -8.95, -8.78, 'CONCRETO'); [m.caja(x + s * .6 - .12, x + s * .6 + .12, .022, .153, -8.955, -8.775, 'AMARILLO') for s in (-1, 1)]
            m.cara([(6.46, .0235, -13.1), (8.94, .0235, -13.1), (8.94, .0235, -9.2), (6.46, .0235, -9.2)], 'RAYAZ'); [raya(m, (9.1 + k * .55, -8.3), (8.99 + k * .55 + .0, -8.3), .01) for k in range(0)]
            T = [(.18 * math.cos(a), .18 * math.sin(a)) for a in np.linspace(0, 6.28, 14)]; m.cara([(7.7 + a, .026, -10.1 + b) for a, b in T], 'RAYA'); raya(m, (7.7, -10.3), (7.7, -11.2), .16, 'RAYA', .026); raya(m, (7.7, -11.2), (8.15, -11.35), .14, 'RAYA', .026); raya(m, (8.15, -11.35), (8.3, -12.0), .14, 'RAYA', .026); A = [(7.62 + .62 * math.cos(a), -11.55 + .62 * math.sin(a)) for a in np.linspace(-3.9, .9, 15)]; [raya(m, p, q, .13, 'RAYA', .026) for p, q in zip(A[:-1], A[1:])]
            for k in range(9): raya(m, (4.1 + k * .55, -6.55), (4.1 + k * .55, -7.95), .26)
        if pts == 'andenes':
            for c in PAN: [raya(m, (c + s * 1.75, -LR - .5), (c + s * 1.75, -LR - 12), .14) for s in (-1, 1)]; [raya(m, (c + s * 2.9, -LR + .2), (c + s * 2.9 + (.55 if s < 0 else -.55), -LR - .9), .12, 'RAYAM') for s in (-1, 1)]
            for k in range(7): a, b = PAN[k] + CW / 2 + .35, PAN[k + 1] - CW / 2 - .35; [raya(m, (a, -11.2 + q * .95), (b, -11.2 + q * .95 + .95), .10, 'RAYAM') for q in range(9)]; raya(m, (a, -11.5), (a, -1.4), .10, 'RAYAM'); raya(m, (b, -11.5), (b, -1.4), .10, 'RAYAM')
        if pts == 'flechas':
            for x, z, g in ((25.2, -36.5, 0), (30.8, -36.5, 180), (44, -33.0, 90), (76, -33.0, 90), (108, -33.0, 90), (60, -28.6, 270), (92, -28.6, 270), (14, -18.5, 270)): flecha(m, x, z, g)
            for k in range(24): raya(m, (40 + k * 3.6, -30.8), (42 + k * 3.6, -30.8), .12, 'RAYAM')
            raya(m, (28, -43.2), (28, -39.2), .12, 'RAYAM'); [raya(m, (22.6 + k * .9, -38.6), (22.6 + k * .9, -38.1), .45) for k in range(13)]
        pieza(m, desde(a0), pts)
    m = Malla()
    for z in (PF0 + 1.15,):                                 # reductor en la entrada
        for k in range(22): x = PG0 + .5 + k * .5; m.perfil([(z - .28, .02), (z - .14, .085), (z + .14, .085), (z + .28, .02)], x + .005, x + .495, 'AMARILLO' if k & 1 else 'NEGRO')
    pieza(m, desde(.80), 'tope')
    # linderos: barda al fondo y a la derecha; reja al frente y del lado de la oficina
    for i in range(9): z1 = PF1 - i * 110 / 9; m = Malla(); barda(m, PP1, z1 - 110 / 9, z1); pieza(m, brota(.66 + .012 * i, .03, (PP1, -.3, 0)), 'barda')
    for i in range(8): x1 = PP1 - i * 18.5; m = Malla(); m.caja(x1 - 18.5, x1, -.3, 2.6, PF1 - .1, PF1 + .1, 'BLOCK'); m.caja(x1 - 18.5, x1, 2.6, 2.74, PF1 - .14, PF1 + .14, 'CONCRETO'); pieza(m, brota(.67 + .01 * i, .03, (0, -.3, PF1)), 'bardaF')
    def tramos(a, b, t0, t1, n):
        for i in range(n): p = (mz(a[0], b[0], i / n), mz(a[1], b[1], i / n)); q = (mz(a[0], b[0], (i + 1) / n), mz(a[1], b[1], (i + 1) / n)); m = Malla(); reja(m, p, q); c = ((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2); pieza(m, llega(mz(t0, t1, i / n), .035, c, 2.2), 'reja')
    tramos((PP1, PF0), (PG1 + 4.4, PF0), .74, .805, 10); tramos((PP0, PF0), (PG0 - .9, PF0), .745, .80, 4); tramos((PP0, PF1), (PP0, PF0), .73, .80, 12)
    v = M.via[M.via[:, 2] < PF0 + .2][-7:]; d = np.gradient(v, axis=0); l = np.hypot(d[:, 0], d[:, 2])[:, None]; no = np.stack([d[:, 2], -d[:, 0]], 1) / l; m = Malla()      # acceso: se abre de los 8.8 m de la carretera a los 12 del portón
    for i in range(6): w = [mz(4.45, 6.35, ss(0, 1, (i + k) / 6)) for k in (0, 1)]; A = [(v[i + k][0] + no[i + k][0] * s_ * w[k], .035 if i + k else .0, v[i + k][2] + no[i + k][1] * s_ * w[k]) for k, s_ in ((0, -1), (0, 1), (1, 1), (1, -1))]; m.cara(A, 'LOSA2'); [m.barra((A[a][0], .05, A[a][2]), (A[b][0], .05, A[b][2]), .16, .22, 'GUARNICION') for a, b in ((0, 3), (1, 2))]
    m.cara([(PGC - 6.35, .035, v[-1][2]), (PGC + 6.35, .035, v[-1][2]), (PGC + 6.1, .03, PF0 + .25), (PGC - 6.1, .03, PF0 + .25)], 'LOSA2'); ob = pieza(m, desde(.775), 'acceso'); pieza(barro(M, PGC - 7.6, PGC + 7.6, PF0 - 10.5, PF0 + .6), hasta(.785), 'accesoT')
    # portón corredizo, abierto detrás de la reja; postes, caseta, plumas, letrero y luminarias
    m = Malla(); [m.caja(u - .28, u + .28, -.2, 3.0, PF0 - .28, PF0 + .28, 'CONCRETO') for u in (PG0 - .55, PG1 + .55)]; [m.caja(u - .33, u + .33, 3.0, 3.10, PF0 - .33, PF0 + .33, 'BLANCO') for u in (PG0 - .55, PG1 + .55)]; [foco(m, u) for u in ()]; pieza(m, brota(.765, .04, (0, -.2, PF0)), 'postes')
    m = Malla(); a, b, z = PG0 - 13.1, PG0 - .9, PF0 + .42; [m.barra((a, y, z), (b, y, z), .06, .08, 'REJA') for y in (.16, 1.25, 2.3)]; [m.caja(x - .035, x + .035, .12, 2.34, z - .035, z + .035, 'REJA') for x in np.linspace(a, b, 6)]; [m.barra((x, .16, z), (x, 2.3, z), .02, .02, 'REJA') for x in np.arange(a + .12, b, .14)]; [m.torno((x, .09, z - .04), (0, 0, 1), [(.08, 0), (.08, .08)], 'GALV', 12) for x in (a + .8, b - .8)]; pieza(m, llega(.79, .04, (16, 0, PF0), 0, 0, 12), 'porton')
    pieza(caseta(PG1 + 2.75, PF0 + .6), llega(.78, .05, (PG1 + 2.7, 1.3, PF0), 5), 'caseta'); m = Malla(); pluma(m, PG1 + .15, PF0 + 2.2, -1); pluma(m, PG0 - .05, PF0 + 2.2, 1); pieza(m, brota(.81, .03, (0, 0, 0)), 'plumas')
    pieza(muebles(), brota(.865, .03, (0, 0, 0)), 'muebles')
    pieza(letrero(0, 0), llega(.875, .05, (0, 2.4, 0), 2.6), 'letrero', sitio(PG0 - 8.4, 0, PF0 - 3.4, 8)); m = Malla()
    for i, (x, z, g, br) in enumerate(((52., PF0 + 2.6, 0, (0,)), (84., PF0 + 2.6, 0, (0,)), (116., PF0 + 2.6, 0, (0,)), (131.5, -18, 270, (0,)), (131.5, 22, 270, (0,)))): m = Malla(); luminaria(m, x, z, g, 8.6, br); pieza(m, llega(.79 + .008 * i, .045, (x, 0, z), 6), 'luminaria')
