# Las tomas que cambian de verdad: la armadura que sube, la fachada que se cierra pieza por pieza y la entrega con fondo que se recorre.
from escenas import *
C = lambda q: [(280 + x / 4, y / 4) for x, y in q]                                          # del recorte de medir (doble de 1920, corrido 560) a 960 × 540
BULTO = C([(735,-20),(770,-20),(772,360),(800,480),(1003,775),(1008,850),(1100,1158),(1462,1288),(1462,1372),(1440,1370),(866,1301),(640,1275),(388,1244),(122,1212),(104,1206),(100,1198),(100,812),(125,810),(374,903),(478,725),(486,672),(716,478),(716,372),(742,352)])
CUERDAS = [[(641,601),(644,609),(700,674),(750,732),(820,820),(880,890),(927.5,951)], [(1270,674),(1271,679),(1300,730),(1320,770),(1350,817.5),(1385,872.5),(1422.5,942.5)]]
class Sube:
    """La armadura sube despacio colgada del gancho y se mece apenas; las cuerdas guía la siguen."""
    def arma(s, n):
        T = Plana(n); H, W = T.H, T.W; k = W / 1920; po = masca(H, W, BULTO) > 0; nada = T.c > .5; m = po & ~nada; a = cv2.GaussianBlur(cv2.dilate(m.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), .9); s.a = np.clip((1 - T.c) * cv2.GaussianBlur(po.astype(np.float32), (0, 0), .8), 0, 1).astype(np.float32); s.im = T.im.copy()
        cu = np.zeros((H, W), np.uint8); [cv2.polylines(cu, [np.int32(np.array(q[1:]) * k)], False, 1, int(6 * k), cv2.LINE_AA) for q in CUERDAS]; [cv2.circle(cu, (int(x * k), int(y * k)), int(r * k), 1, -1) for x, y, r in ((639, 617, 10), (643, 604, 8), (1268.5, 688, 9), (1271, 676, 6))]
        mala = cv2.dilate(m.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0; pl = np.where(mala[..., None], T.placa, T.im).astype(np.uint8); pl = np.where((cu > 0)[..., None], cv2.inpaint(pl, cu, 4, cv2.INPAINT_TELEA), pl).astype(np.uint8); c0 = np.where(mala, 1, np.where(cu > 0, cv2.inpaint((np.where(mala, 1, T.c) * 255).astype(np.uint8), cu, 4, cv2.INPAINT_TELEA) / 255., T.c)).astype(np.float32)
        for (x0, y0), (x1, y1), g in (((590, 599.7), (664, 621), 7.2), ((1026, 676.5), (1077.5, 657.5), 5.2), ((1077.5, 657.5), (1154, 680.5), 5.2), ((1076.5, 658), (1076.5, 672), 4.6), ((1080, 661), (1091, 680), 3.6), ((661, 623), (751, 736), 3.8)):      # lo que tapaba la armadura: el larguero de atrás, la cumbrera y una diagonal
            p = lambda dy: [tuple(np.int32(np.array(q) * k * 16)) for q in ((x0, y0 + dy), (x1, y1 + dy))]; z = np.zeros((H, W), np.uint8); cv2.line(z, *p(0), 255, max(2, int(round(g * k))), cv2.LINE_AA, 4); w = (z / 255.)[..., None]; som = np.zeros((H, W), np.uint8); cv2.line(som, *p(g * .32), 255, max(1, int(round(g * k * .3))), cv2.LINE_AA, 4); col = np.float32([240, 239, 236]) * (1 - .17 * np.minimum(som, z)[..., None] / 255.); pl = (pl * (1 - w) + col * w).astype(np.uint8); c0 = np.minimum(c0, 1 - z / 255.).astype(np.float32)
        s.pl, s.c0, s.k, s.piv = pl, c0, k, (946 * k, 0.); return T
    def __call__(s, T, t):
        k = s.k; H, W = T.H, T.W; dy = (-3 - 15.5 * t) * k; an = .16 * np.sin(1.5 * t + .4); M = cv2.getRotationMatrix2D(s.piv, float(an), 1); M[1, 2] += dy + 24 * k; a = cv2.warpAffine(s.a, M, (W, H), flags=cv2.INTER_LINEAR); f = cv2.warpAffine(s.im, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); im = s.pl.copy(); cu = np.zeros((H, W), np.uint8)
        for q in CUERDAS:
            p = np.array(q) * k; p0 = M @ np.array([p[0][0], p[0][1], 1]); u = np.linspace(0, 1, len(p))[:, None]; d = (p0 - p[0])[None] * (1 - u) ** 1.0; w = p + d; x = np.linspace(0, len(w) - 1, 60); w = np.stack([np.interp(x, range(len(w)), w[:, i]) for i in (0, 1)], 1)
            for col, gr, des in (((38, 62, 150), 2.2, .5), ((74, 112, 226), 1.7, 0)): cv2.polylines(im, [np.int32((w + des * k) * 16)], False, col, max(1, int(round(gr * k))), cv2.LINE_AA, 4)
            cv2.polylines(cu, [np.int32(w * 16)], False, 255, int(round(3 * k)), cv2.LINE_AA, 4)
        a3 = a[..., None]; y1 = int(760 * k); im[:y1] = (im[:y1] * (1 - a3[:y1]) + f[:y1] * a3[:y1] + .5).astype(np.uint8); T.c = np.minimum(np.minimum(s.c0, 1 - np.clip(a * 1.4, 0, 1)), 1 - cu / 255.).astype(np.float32); return im

def celda(u, v, du, dv, sem): i, j = np.floor(u / du).astype(int) % 97, np.floor(v / dv).astype(int) % 89; return np.random.default_rng(sem).random((97, 89)).astype(np.float32)[i, j]
class Cierra:
    hasta = .53                                      # la fachada queda cerrada; el patio se ve pavimentar desde el aire, en la toma que sigue
    """La fachada a medio levantar se vuelve la terminada: ladrillo, lámina, ventanas, cortinas, pavimento y al final los vehículos."""
    def arma(s, n):
        T = Plana(n); H, W = T.H, T.W; B = abre("frente-obra"); s.B = cv2.resize(B, (W, H)) if B.shape[:2] != (H, W) else B; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); x, y = xx / A3, yy / A3; z = lambda *p, d=0: masca(H, W, *p, d=d) > 0
        lejos = 1 / np.maximum(y - 196, 4); u = (x - 900) * lejos; v = lejos * 340; o = .52 + .30 * np.clip(1 - (np.log(np.clip(v, 1, 16)) / np.log(16)), 0, 1) + .07 * celda(u, v, .42, .36, 5); o = np.where(y < 196, .5, o)
        casa = z([(60,108),(412,132),(620,146),(755,158),(866,186),(862,292),(620,300),(520,318),(380,340),(232,360),(116,470),(66,372)], d=3); hoja = lambda a, b, n: np.floor(np.clip((x - a) / (b - a), 0, 1) * n) / n; sube = np.clip((300 - y) / 150, 0, 1); lam = np.where(x < 616, .02 + .06 * hoja(66, 616, 40), .08 + .33 * hoja(616, 868, 22) + .045 * sube); o = np.where(casa | (z([(408,140),(866,186),(866,292),(620,300),(612,322),(408,300)], d=2) & (x > 408)), lam, o)
        for p, q in (([(272,232),(390,232),(390,262),(272,262)], .13), ([(316,286),(390,286),(390,318),(316,318)], .17), ([(528,226),(604,226),(604,252),(528,252)], .21), ([(556,270),(604,270),(604,294),(556,294)], .25), ([(134,280),(206,280),(206,352),(134,346)], .33), ([(272,302),(298,302),(298,350),(272,350)], .29), ([(290,148),(410,140),(410,196),(330,180)], .10), ([(512,152),(620,156),(620,196),(560,186)], .19), ([(690,164),(752,168),(752,194),(716,188)], .37)): o = np.where(z(p, d=2), q + .03 * np.clip((x - 134) / 600, 0, 1), o)
        o = np.where(z([(0,205),(66,205),(66,372),(20,382),(0,384)]), .80 + .05 * celda(x, y, 14, 12, 3), o); o = np.where(z([(640,300),(704,300),(712,380),(645,380)], d=2), .46, o)
        carros = z([(330,328),(410,328),(414,382),(330,382)], d=2), z([(432,270),(655,270),(700,300),(770,350),(770,412),(690,414),(560,372),(436,334)], d=3), z([(874,266),(948,266),(948,296),(874,296)], d=2)
        for i, m in enumerate(carros): o = np.where(m & (o < 2), (.955, .915, .9)[i], o)
        arb = z([(332,250),(374,250),(376,320),(332,320)], [(596,248),(634,248),(634,276),(596,276)], [(748,240),(774,240),(774,296),(748,296)], [(850,236),(876,236),(876,284),(850,284)], d=2); o = np.where(arb & ~carros[1], np.maximum(o, .84), o); s.o = o.astype(np.float32); s.S = .02; s.dura = 3.8; s.cA = None; return T
    def __call__(s, T, t):
        from armado import _mezcla
        p = s.hasta * float(np.clip((t - .3) / (s.dura - .95), 0, 1)); return np.clip(_mezcla(s.B, T.im, s.o, p, s.S), 0, 255).astype(np.uint8)

class Capas(Suave):
    """Dos planos: la gente al frente, quieta, y la nave atrás, que se recorre."""
    def __init__(s, n): im = abre(n); d = np.load(f"{HONDO}/{n}.npy"); d = d / np.percentile(d, 99.8); s.n, s.im = n, im; s.H, s.W = im.shape[:2]; D = afina(d, im); s.c = None; s.D = D; E = empareja(D); E = np.where(E > .42, .42 + (E - .42) * .3, E); s.T = Toma(im, E.astype(np.float32), banda=90)
    def cuadro(s, OW, OH, Tx=0, Ty=0, Tz=0, d0=.4, Z=1.05, x=0, y=0, viento=0, img=None): f = s.T.cuadro(OW, OH, Tx=Tx, Ty=Ty, Tz=Tz, d0=d0, Z=Z, x=x, y=y, sub=1.35); s.marco = (0, 0, 0, 0); return f
class Llaves:
    def arma(s, n): return Capas(n)
    def __call__(s, T, t): return None
class Aire:
    """Vista aérea del parque: cruzan sombras de nube."""
    def __call__(s, T, t):
        if not hasattr(s, "n"):
            import aerea; H, W = T.H, T.W; yy, xx = np.mgrid[0:H // 4, 0:W // 4].astype(np.float32); y = np.maximum(yy * 4 / A3 - 62, 6); s.u, s.v = ((xx * 4 / A3 - 480) / y * 95).astype(np.float32), (9000 / y).astype(np.float32); s.n = aerea.NUBE; s.f = np.clip((yy * 4 / A3 - 84) / 90, 0, 1)
        a = cv2.GaussianBlur(cv2.remap(s.n, np.mod(s.u + 20 * t + 90, 512).astype(np.float32), np.mod(s.v - 26 * t, 512).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP), (0, 0), 4) * s.f; a = cv2.resize(a.astype(np.float32), (T.W, T.H), interpolation=cv2.INTER_CUBIC)[..., None] * .24; return np.clip(T.im * (1 - a * np.float32([.82, .96, 1.06])), 0, 255).astype(np.uint8)
HAZ = dict(
    topografos=lambda: Escena("topografos", 2.7, (1.05, 0, 0, -10, 0), (1.13, -14, -6, 10, .10), 9, Pasto()), plataforma=lambda: Escena("plataforma", 2.6, (1.04, 0, 0, -10, 0), (1.12, 10, -4, 10, .1), 8, Polvo()),
    bomba=lambda: Escena("bomba", 2.6, (1.12, 0, 8, 10, .08), (1.05, 0, 0, -10, 0), 10), grua=lambda: Escena("grua", 3.2, (1.09, 0, 24, 8, 0), (1.05, 0, 10, -8, 0), 9, Sube()), colado=lambda: Escena("colado", 2.6, (1.05, 0, 0, 10, 0), (1.12, 0, -8, -10, .1), 0, Brillo()),
    lamina=lambda: Escena("lamina", 2.5, (1.05, 14, 0, -16, 0), (1.12, 30, -6, 16, .1), 9), frente=lambda: Escena("frente", 3.8, (1.04, 0, 0, -8, 0), (1.08, 0, -4, 8, .05), 9, Cierra()), anden=lambda: Escena("anden", 2.5, (1.04, 0, 0, 8, 0), (1.10, 0, -6, -8, .06), 7), entrega=lambda: Escena("entrega", 2.4, (1.05, 0, 0, -16, 0), (1.09, 0, 0, 16, 0), 0, Llaves()), parque=lambda: Escena("parque", 3.6, (1.05, -10, 0, -34, 0), (1.10, 10, 0, 34, .12), 6, Aire()))
if __name__ == "__main__":
    q = sys.argv[1]; E = HAZ[q](); f = []
    for t in (0, E.dura * .35, E.dura * .65, E.dura - .01): a = time.time(); f.append(E.cuadro(t)); print(q, round(time.time() - a, 2), [round(z) for z in E.T.marco])
    cv2.imwrite(f"e-{q}.jpg", np.vstack([np.hstack(f[:2]), np.hstack(f[2:])])[::2, ::2], [cv2.IMWRITE_JPEG_QUALITY, 90]); cv2.imwrite(f"g-{q}.jpg", f[int(sys.argv[2]) if len(sys.argv) > 2 else 3], [cv2.IMWRITE_JPEG_QUALITY, 92])
