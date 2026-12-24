# Las tomas a nivel de piso: la cámara avanza despacio y algo se mueve de verdad (nubes, pasto, polvo, la armadura que sube, la fachada que se cierra).
from suave import *
A3 = 3264 / 960                                     # las medidas de las piezas están tomadas sobre 960 × 540
def ruido3(n, w, h, esc, sem):                      # n campos de ruido suave que se repiten en círculo
    r = np.random.default_rng(sem); g = [cv2.resize(cv2.GaussianBlur(r.normal(0, 1, (h // esc + 4, w // esc + 4)).astype(np.float32), (0, 0), 1.1), (w, h), interpolation=cv2.INTER_CUBIC) for _ in range(n)]; return [z / np.abs(z).max() for z in g]
def recta(D, vale, H, W):
    """La distancia como un plano inclinado: todo lo recto sigue recto al mover la cámara."""
    y, x = np.nonzero(vale[::16, ::16]); d = D[::16, ::16][y, x]; A = np.stack([np.ones(len(x)), x * 16 / W - .5, y * 16 / H - .5], 1); p = np.ones(len(x))
    for _ in range(12): q = np.linalg.lstsq(A * p[:, None], d * p, rcond=None)[0]; p = 1 / np.sqrt(1 + ((d - A @ q) / .12) ** 2)
    yy, xx = np.mgrid[0:H // 4, 0:W // 4].astype(np.float32); return (q[0] + q[1] * (xx * 4 / W - .5) + q[2] * (yy * 4 / H - .5)).astype(np.float32), q
class Plana(Suave):
    def __init__(s, n): super().__init__(n, 46); vale = np.ones(s.D.shape, bool) if s.c is None else s.c < .5; s.d, q = recta(s.D, vale, s.H, s.W); s.alto = s.H; print(n, "plano", np.round(q, 2))
def masca(H, W, *pol, d=0, b=0):
    m = np.zeros((H, W), np.uint8); [cv2.fillPoly(m, [np.int32(np.array(p) * A3)], 1) for p in pol]; m = cv2.dilate(m, np.ones((2 * d + 1,) * 2, np.uint8)) if d else m; m = m.astype(np.float32); return cv2.GaussianBlur(m, (0, 0), b) if b else m
class Escena:
    """n: foto; de y a: cámara al empezar y al terminar (Z, x, y, Tx, Tz); viento: pixeles por segundo de las nubes."""
    def __init__(s, n, dura, de, a, viento=9, vive=None): s.n, s.dura, s.de, s.a, s.viento, s.vive, s.T = n, dura, np.array(de, float), np.array(a, float), viento, vive, None
    def prepara(s): s.T = Plana(s.n) if s.vive is None or not hasattr(s.vive, "arma") else s.vive.arma(s.n); return s
    def cuadro(s, t, OW=1920, OH=1080):
        if s.T is None: s.prepara()
        q = t / s.dura; Z, x, y, Tx, Tz = map(float, s.de * (1 - q) + s.a * q); img = s.vive(s.T, t) if s.vive else None; return s.T.cuadro(OW, OH, Tx=Tx, Tz=Tz, Z=Z, x=x, y=y, viento=s.viento * (t - s.dura / 2) or .001, img=img)

class Pasto:
    """El viento pasa por el pasto en ondas; las estacas, el topógrafo y los árboles se quedan quietos."""
    def __call__(s, T, t):
        if not hasattr(s, "m"):
            H, W = T.H, T.W; m = masca(H, W, [(405,172),(690,178),(740,184),(960,190),(960,322),(890,345),(740,392),(690,398),(560,418),(505,428),(420,398),(350,262),(330,200),(330,176)], [(0,212),(168,212),(160,300),(150,392),(0,402)], b=22); m *= 1 - masca(H, W, *[[(x - 9, y - 4), (x + 9, y - 4), (x + 9, y + 74), (x - 9, y + 74)] for x, y in ((395, 306), (531, 338), (731, 316), (870, 286), (281, 264))], [(690,130),(722,130),(722,220),(690,220)], b=8); h = cv2.cvtColor(T.im, cv2.COLOR_BGR2HSV); g = ((h[..., 0] > 9) & (h[..., 0] < 32)).astype(np.float32); s.m = m * cv2.GaussianBlur(g, (0, 0), 3); s.n = ruido3(2, W * 2, H, 120, 4); s.f = ruido3(1, W * 2, H, 44, 9)[0]; s.X, s.Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); s.k = (.35 + .65 * np.clip((s.Y / A3 - 165) / 220, 0, 1)); y0, y1 = int(160 * A3), int(440 * A3); s.y = (y0, y1)
        y0, y1 = s.y; v = int(330 * t); o = np.s_[y0:y1, v:v + T.W]; o2 = np.s_[y0:y1, int(190 * t):int(190 * t) + T.W]; ola = np.clip(s.n[0][o] * 2.1, -1, 1); fina = s.f[o2]; dx = (ola * 6.5 + fina * 3.2 * (1 + ola)) * s.m[y0:y1] * s.k[y0:y1]; dy = np.abs(ola) * 1.6 * s.m[y0:y1]
        im = T.im.copy(); z = cv2.remap(T.im, s.X[y0:y1] + dx.astype(np.float32), s.Y[y0:y1] - dy.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32); z *= (1 + .055 * ola * s.m[y0:y1])[..., None]; im[y0:y1] = np.clip(z, 0, 255); return im
class Polvo:
    """El polvo que levanta la motoconformadora se va con el viento."""
    def __call__(s, T, t):
        H, W = T.H, T.W; k = 4; h, w = H // k, W // k
        if not hasattr(s, "n"): s.n = [ruido3(1, w * 2, h * 2, e, 20 + e)[0] for e in (60, 26, 11)]; a = lambda *p, b: cv2.resize(masca(H, W, *p), (w, h), interpolation=cv2.INTER_AREA) if not b else cv2.GaussianBlur(cv2.resize(masca(H, W, *p), (w, h), interpolation=cv2.INTER_AREA), (0, 0), b); s.z = a([(60,150),(200,140),(290,300),(180,326),(60,300)], b=26) * .9 + a([(200,292),(420,300),(420,326),(200,330)], b=9) * .55 + a([(545,196),(612,200),(612,246),(545,248)], b=8) * .6; s.z = s.z * (1 - .86 * a([(212,132),(372,132),(372,200),(505,215),(545,250),(545,318),(400,326),(206,300)], b=3))
        v = lambda n, a, b: n[int(h * .5 + b * t):int(h * .5 + b * t) + h, int(a * t):int(a * t) + w]; p = np.clip(.42 + .6 * v(s.n[0], 46, 9) + .34 * v(s.n[1], 70, 16) + .16 * v(s.n[2], 98, 22), 0, 1); a = cv2.resize((s.z * p * .62).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC)[..., None]; y0, y1 = int(90 * A3), int(350 * A3); im = T.im.copy(); im[y0:y1] = np.clip(im[y0:y1] * (1 - a[y0:y1]) + np.float32([172, 196, 214]) * a[y0:y1], 0, 255); return im
CO = lambda q: [(620 + x / 4.412, 60 + y / 4.412) for x, y in q]
class Corre:
    """Un material que corre por un canal: su propia textura avanza en dos fases que se relevan, sin perder contraste."""
    def __init__(s, im, pol, eje, vel, b=2.2):
        H, W = im.shape[:2]; m = masca(H, W, pol, b=b); y, x = np.nonzero(masca(H, W, pol, d=6) > 0); s.y0, s.y1, s.x0, s.x1 = y.min(), y.max() + 1, x.min(), x.max() + 1; o = np.s_[s.y0:s.y1, s.x0:s.x1]; s.o, s.m = o, m[o][..., None]; e = np.array(eje) * A3; d = np.diff(e, axis=0); L = np.hypot(*d.T); s.L = L.sum(); ac = np.r_[0, np.cumsum(L)]
        yy, xx = np.mgrid[s.y0:s.y1, s.x0:s.x1].astype(np.float32); mejor = np.full(yy.shape, 1e9, np.float32); s.S = np.zeros_like(yy); s.N = np.zeros_like(yy)
        for i in range(len(d)): u, v = d[i] / L[i]; px, py = xx - e[i, 0], yy - e[i, 1]; a = px * u + py * v; n = -px * v + py * u; q = np.clip(a, 0 if i else -1e9, L[i] if i < len(d) - 1 else 1e9); r = np.hypot(a - q, n); k = r < mejor; mejor = np.where(k, r, mejor); s.S = np.where(k, ac[i] + q, s.S); s.N = np.where(k, n, s.N)
        s.e, s.d, s.Ls, s.ac, s.vel = e, d, L, ac, vel * A3; f = im[o].astype(np.float32); s.lo = cv2.GaussianBlur(f, (0, 0), 14); s.im = im
    def toma(s, z):
        z = np.abs(np.mod(z, 2 * s.L)); z = np.where(z > s.L, 2 * s.L - z, z); i = np.clip(np.searchsorted(s.ac, z.ravel(), "right").reshape(z.shape) - 1, 0, len(s.d) - 1); u = (s.d / s.Ls[:, None])[i]; b = s.e[i]; q = (z - s.ac[i])[..., None]; p = b + u * q + np.stack([-u[..., 1], u[..., 0]], -1) * s.N[..., None]; return cv2.remap(s.im, p[..., 0].astype(np.float32), p[..., 1].astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
    def __call__(s, im, t, T=.62):
        a = np.mod(t / T, 1); b = np.mod(a + .5, 1); w = [1 - abs(2 * q - 1) for q in (a, b)]; r = 0
        for q, g in zip((a, b), w): z = s.toma(s.S - s.vel * T * (q - .5)); r = r + g * (z - cv2.GaussianBlur(z, (0, 0), 14))
        r = s.lo + r / np.sqrt(w[0] ** 2 + w[1] ** 2); im[s.o] = np.clip(im[s.o] * (1 - s.m) + r * s.m, 0, 255).astype(np.uint8); return im
class Brillo:
    """El concreto baja por el canal, cae y el que ya está tendido apenas se mueve."""
    def __call__(s, T, t):
        if not hasattr(s, "m"):
            H, W = T.H, T.W; s.m = masca(H, W, [(0,350),(180,345),(260,372),(300,398),(415,440),(560,475),(640,540),(0,540)], b=26); s.n = ruido3(2, W * 2, H, 70, 6); s.X, s.Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32)); s.y = int(330 * A3)
            s.canal = Corre(T.im, CO([(915,700),(1040,680),(1000,722),(915,800),(872,848),(745,962),(640,1062),(560,1140),(540,1165),(470,1182),(520,1120),(600,1040),(700,920),(790,822),(850,765)]), CO([(985,690),(700,980),(478,1185)]), 62); s.cae = Corre(T.im, CO([(412,1204),(470,1184),(538,1170),(536,1215),(500,1278),(474,1330),(442,1410),(424,1466),(375,1462),(368,1375),(380,1290),(392,1235)]), CO([(488,1180),(430,1290),(400,1470)]), 88, 2.6)
        y = s.y; v = int(80 * t); a = s.n[0][y:, v:v + T.W]; b = s.n[1][y:, T.W - v:2 * T.W - v]; q = (a + b) * s.m[y:]; im = T.im.copy(); im[y:] = cv2.remap(T.im, s.X[y:] + (q * 3.2).astype(np.float32), s.Y[y:] + (q * 7).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); im = s.canal(im, t); return s.cae(im, t)
if __name__ == "__main__":
    q = sys.argv[1]; E = dict(topografos=lambda: Escena("topografos", 2.7, (1.05, 0, 0, -10, 0), (1.13, -14, -6, 10, .10), 9, Pasto()), plataforma=lambda: Escena("plataforma", 2.6, (1.04, 0, 0, -10, 0), (1.12, 10, -4, 10, .1), 8, Polvo()), colado=lambda: Escena("colado", 2.6, (1.05, 0, 0, 10, 0), (1.12, 0, -8, -10, .1), 0, Brillo()))[q]()
    f = []
    for t in (0, E.dura / 2, E.dura): a = time.time(); f.append(E.cuadro(t)); print(q, round(time.time() - a, 2), [round(z) for z in E.T.marco])
    d = cv2.absdiff(E.vive(E.T, .4), E.T.im); cv2.imwrite(f"e-{q}.jpg", np.vstack([np.hstack([f[0], f[2]]), np.hstack([f[1], cv2.resize(d, (1920, 1080)) * 4])])[::2, ::2], [cv2.IMWRITE_JPEG_QUALITY, 88])
