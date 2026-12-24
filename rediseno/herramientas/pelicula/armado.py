# El estado de la obra en cualquier momento entre una foto y la siguiente (t de 0 a 5), con su profundidad.
import numpy as np, cv2, os
from etapas import *
from camara import refleja
from numba import njit, prange
A = os.path.dirname(os.path.abspath(__file__)); FOTOS = os.environ.get("ETAPAS", A + "/etapas8")
pol = lambda *q, d=0: (lambda m: cv2.dilate(m, np.ones((d * 2 + 1,) * 2, np.uint8)) if d else m)(cv2.fillPoly(np.zeros((H, W), np.uint8), [np.int32(np.array(q) * K)], 1)) > 0
APLANADORA = pol((610,622),(618,612),(632,609),(634,594),(675,594),(676,602),(678,622),(700,624),(714,640),(714,650),(772,672),(752,682),(700,676),(668,672),(640,656),(622,650),(612,636), d=5)
MOTO = pol((975,668),(978,645),(995,628),(1016,625),(1018,602),(1034,583),(1078,579),(1103,590),(1116,608),(1116,614),(1106,624),(1146,632),(1170,642),(1186,652),(1180,656),(1192,666),(1178,680),(1154,690),(1106,694),(1098,697),(1040,700),(1014,684),(992,672), d=7)
OLLA = pol((598,618),(610,586),(636,588),(690,612),(700,622),(744,612),(776,612),(782,642),(766,662),(794,690),(760,692),(716,692),(690,678),(640,668),(612,654), d=5)
GRUA = pol((1040,205),(1068,205),(1112,330),(1176,490),(1240,520),(1240,562),(1088,556),(1090,505),(1135,495),(1112,380),(1062,350),(1046,322),(992,386),(972,372),(1036,290), d=5)
CARROS = [(pol((393,652),(414,636),(452,642),(466,652),(488,664),(484,686),(440,694),(410,686),(396,672), d=4), (-.80, .44)), (pol((608,640),(632,624),(668,626),(674,644),(690,658),(664,674),(636,666),(612,656), d=4), (-.80, .44)), (pol((554,742),(570,728),(606,718),(622,724),(622,742),(604,753),(566,755), d=3), (.80, -.44)), (pol((860,646),(880,632),(906,634),(920,648),(916,662),(898,668),(866,656), d=4), (.88, .42))]
suave = lambda x: x * x * (3 - 2 * x); sale = lambda x: 1 - (1 - np.clip(x, 0, 1)) ** 3

E = [cv2.imread(f"{FOTOS}/etapa-{n}.png") for n in range(1, 7)]
def sin(img, m): (r,), _ = refleja([(img, True)], cv2.dilate(m.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0); a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2)[..., None]; return (img * (1 - a) + r * a).astype(np.uint8)
def clona(img, m, s, V=(1536., 320.)):
    """Tapa un hueco con el mismo carril, más adelante: una homotecia hacia el punto donde se juntan los carriles los deja pasar derechos."""
    H0, W0 = img.shape[:2]; y, x = np.mgrid[0:H0, 0:W0].astype(np.float32); vx, vy = V[0] * K, V[1] * K; r = cv2.remap(img, vx + (x - vx) * s, vy + (y - vy) * s, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32); m = m.astype(np.uint8); d = cv2.dilate(m, np.ones((41, 41), np.uint8)); w = ((d > 0) & (m == 0)).astype(np.float32); g = lambda z: cv2.GaussianBlur(z, (0, 0), 28); f = img.astype(np.float32); dif = g((f - r) * w[..., None]) / np.maximum(g(w), 1e-3)[..., None]; a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3)[..., None]; return np.clip(f * (1 - a) + (r + dif) * a, 0, 255).astype(np.uint8)
MONTON = pol((890,720),(905,700),(925,685),(968,655),(985,648),(1010,668),(1046,690),(1016,712),(960,734),(912,730), d=5)
E2 = clona(clona(sin(E[1], APLANADORA), MOTO, .70), MONTON & ~MOTO, .72); MOTO = MOTO | MONTON; E3 = sin(E[2], OLLA); E6 = sin(E[5], np.any([c[0] for c in CARROS], 0))
def pieza(img, m): y, x = np.nonzero(m); a, b, c, d = max(y.min() - 12, 0), y.max() + 12, max(x.min() - 12, 0), x.max() + 12; f = cv2.GaussianBlur(cv2.erode(m[a:b, c:d].astype(np.uint8), np.ones((5, 5), np.uint8)).astype(np.float32), (0, 0), 2.2); return img[a:b, c:d], np.minimum(f, 1), a, c
P2, P2m, P3 = pieza(E[1], APLANADORA), pieza(E[1], MOTO), pieza(E[2], OLLA); P6 = [(pieza(E[5], m), d) for m, d in CARROS]
def pega(o, p, dx=0, dy=0, alfa=1):
    """Pone un vehículo recorrido (dx, dy) sobre el piso ya limpio; el tamaño cambia con la distancia."""
    if alfa <= 0: return
    im, m, a, c = p; h, w = m.shape; bx, by = c + w / 2, a + h; e = (1 + dy / K * .00135); M = np.float32([[e, 0, bx + dx - e * w / 2], [0, e, by + dy - e * h]]); x0, y0, x1, y1 = int(M[0, 2]) - 2, int(M[1, 2]) - 2, int(M[0, 2] + e * w) + 3, int(M[1, 2] + e * h) + 3
    if x0 < 0 or y0 < 0 or x1 > W or y1 > H: return
    M[0, 2] -= x0; M[1, 2] -= y0; q = cv2.warpAffine(m, M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR)[..., None] * alfa; o[y0:y1, x0:x1] = o[y0:y1, x0:x1] * (1 - q) + cv2.warpAffine(im, M, (x1 - x0, y1 - y0), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE) * q

O = [orden12(), orden23(), orden34(), orden45(), orden56()]
def orden34b():
    o = .20 + .22 * celdas(U, V, .09, .12, 7) + .25 * (1 - LARGO)
    for i in range(5, 0, -1): u0, u1 = DIENTES[i], DIENTES[i + 1]; _, v = en(z=.9); o = np.where(caja(u0, u1, -.12, 1.01, 0, 1.05), .34 + .1 * (5 - i) + .10 * esc(v + .02, 6), o)
    v, z = en(u=0); return np.where(caja(0, DIENTES[1], -.02, 1.01, 0, 1.05), .83 + .11 * np.clip(z, 0, 1) + .02 * esc(v, 6), o)
O[2] = orden34b(); O[2] = np.where(GRUA, .16, O[2]); O[3] = np.where(GRUA, .03, O[3]); O = [o.astype(np.float32) for o in O]

SOL = np.array([U[int(743 * K), int(1082 * K)], V[int(743 * K), int(1082 * K)]])      # hasta dónde llega la sombra de algo de altura 1
ZAPATAS = [(.962, .802), (.959, .454), (.776, .793), (.960, .110), (.646, .795), (.771, .442), (.519, .798), (.646, .446), (.775, .097), (.395, .814), (.520, .453), (.647, .105), (.262, .821), (.393, .461), (.520, .109), (.133, .831), (.265, .471), (.393, .118), (.0, .838), (.134, .480), (.265, .123), (.003, .492), (.137, .133), (.0, .145)]   # medidas en la foto de la etapa 3
COL = sorted([(u, v, max(i for i in range(6) if DIENTES[i] <= u + .02)) for u, v in ZAPATAS], key=lambda c: (-c[0], -c[1]))
def columnas(o, p):
    """Las columnas se paran una por una sobre sus zapatas; cuando llega su tramo de techo, la foto toma su lugar."""
    som = np.zeros((H, W), np.uint8); q = []
    for u, v, k in COL:
        t0 = .03 + .20 * (1 - u) + .04 * v; h = float(sale((p - t0) / .07)); fin = (.34 + .1 * (6 - k) + .05) if k > 1 else .85; f = float(np.clip((p - fin) / .05, 0, 1))
        if h <= 0 or f >= 1: continue
        a, b = px([(u, v, 0), (u, v, h * .93)]); s = px([(u + SOL[0] * h, v + SOL[1] * h, 0)])[0]; g = np.hypot(*(px([(u, v + .014, 0)])[0] - a)); q.append((a, b, g, f)); cv2.line(som, tuple(np.int32(a * 8)), tuple(np.int32(s * 8)), int(95 * (1 - f)), max(2, int(g * .8)), cv2.LINE_AA, 3)
    if not q: return o
    r = cv2.GaussianBlur(som, (0, 0), 1.2).astype(np.float32)[..., None] / 255; o = o * (1 - r)
    for a, b, g, f in q:
        n = np.array([1, 0]) * g / 2; z = o if f == 0 else o.copy()
        for lado, col in ((0, (222, 226, 226)), (1, (168, 172, 172))): cv2.fillConvexPoly(z, np.int32(np.array([a - n + lado * n * 1.25, a + n, b + n, b - n + lado * n * 1.25]) * 8), col, cv2.LINE_AA, 3)
        if f: o = o * f + z * (1 - f)
    return o

@njit(cache=True, fastmath=True, parallel=True)
def _mezcla(a, b, o, p, S):
    H, W = o.shape; r = np.empty((H, W, 3), np.float32)
    for y in prange(H):
        for x in range(W):
            m = (p * (1 + S) - o[y, x]) / S; m = 0. if m < 0 else 1. if m > 1 else m
            for c in range(3): r[y, x, c] = a[y, x, c] * (1 - m) + b[y, x, c] * m
    return r
def estado(t):
    k = min(int(t), 4); p = t - k
    if k == 0:
        o = _mezcla(E[0], E2, O[0], p, .012); g = sale((p - .30) / .7)
        pega(o, P2, -95 * (1 - g), -33 * (1 - g), np.clip((p - .46) / .04, 0, 1)); pega(o, P2m, 100 * (1 - g), -62 * (1 - g), np.clip((p - .86) / .04, 0, 1))
    elif k == 1:
        o = _mezcla(E2, E3, O[1], p, .03); g = p / .3; pega(o, P2, 30 * g, 10 * g, 1 - np.clip((p - .24) / .05, 0, 1)); pega(o, P2m, -40 * g, 25 * g, 1 - np.clip((p - .2) / .05, 0, 1)); g = sale((p - .5) / .5); pega(o, P3, -120 * (1 - g), -44 * (1 - g), np.clip((p - .72) / .05, 0, 1))
    elif k == 2:
        o = _mezcla(E3, E[3], O[2], p, .03); pega(o, P3, 40 * p / .2, 14 * p / .2, 1 - np.clip((p - .1) / .05, 0, 1)); o = columnas(o, p)
    elif k == 3: o = _mezcla(E[3], E[4], O[3], p, .03)
    else:
        o = _mezcla(E[4], E6, O[4], min(p / .84, 1), .03)
        for i, (q, d) in enumerate(P6): g = sale((p - .78 - .045 * i) / .2); pega(o, q, d[0] * 130 * (1 - g), d[1] * 130 * (1 - g), np.clip((p - .8 - .045 * i) / .04, 0, 1))
    return np.clip(o, 0, 255).astype(np.uint8)
if __name__ == "__main__":
    import time; f = []; estado(.5)
    for k, ps in enumerate([(.3, .55, .9), (.12, .5, .85), (.15, .3, .45, .62, .8, .93), (.1, .4, .7), (.4, .82, .95)]):
        for p in ps: t = time.time(); e = estado(k + p); f.append(cv2.resize(e[230:1130, 230:2230], (800, 360), interpolation=cv2.INTER_AREA)); print(k, p, round(time.time() - t, 2), end=" | ")
    cv2.imwrite("tira.jpg", np.vstack([np.hstack(f[i:i + 3]) for i in range(0, len(f), 3)]), [cv2.IMWRITE_JPEG_QUALITY, 90])
