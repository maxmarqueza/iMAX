# La obra vista desde el aire: seis fotos con la misma cámara. Cada paso cambia pieza por pieza, en el orden en que se construye.
import numpy as np, cv2, os
W, H, K = 2496, 1664, 1.5; P = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), "P.npy")); P = np.diag([K, K, 1]) @ P
yy, xx = np.mgrid[0:H, 0:W].astype(np.float64); rng = np.random.default_rng(5)
def plano(M): q = np.linalg.inv(M) @ np.stack([xx.ravel(), yy.ravel(), np.ones(xx.size)]); return (q[0] / q[2]).reshape(H, W).astype(np.float32), (q[1] / q[2]).reshape(H, W).astype(np.float32)
def en(u=None, v=None, z=None):
    if z is not None: return plano(np.stack([P[:, 0], P[:, 1], P[:, 3] + z * P[:, 2]], 1))      # (u, v)
    if u is not None: return plano(np.stack([P[:, 1], P[:, 2], P[:, 3] + u * P[:, 0]], 1))      # (v, z)
    return plano(np.stack([P[:, 0], P[:, 2], P[:, 3] + v * P[:, 1]], 1))                         # (u, z)
def px(q): h = np.concatenate([np.asarray(q, float), np.ones((len(q), 1))], 1) @ P.T; return h[:, :2] / h[:, 2:]
def caja(u0, u1, v0, v1, z0, z1): m = np.zeros((H, W), np.uint8); cv2.fillConvexPoly(m, cv2.convexHull(px([(a, b, c) for a in (u0, u1) for b in (v0, v1) for c in (z0, z1)]).astype(np.int32)), 1); return m > 0
def cuadro(x0, y0, x1, y1): m = np.zeros((H, W), bool); m[int(y0 * K):int(y1 * K), int(x0 * K):int(x1 * K)] = True; return m
def ruido(esc, sem=1): r = np.random.default_rng(sem).normal(0, 1, (H // esc + 3, W // esc + 3)).astype(np.float32); r = cv2.resize(r, (W, H), interpolation=cv2.INTER_CUBIC); return r / np.abs(r).max()
def celdas(u, v, du, dv, sem): i, j = np.floor(u / du).astype(int) % 97, np.floor(v / dv).astype(int) % 89; return np.random.default_rng(sem).random((97, 89)).astype(np.float32)[i, j]
s01 = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1); esc = lambda x, n: np.floor(np.clip(x, 0, .9999) * n) / n
U, V = en(z=0); DIENTES = [0, .133, .297, .464, .628, .798, 1.0]; LARGO = s01(-.55, 1.2, U); ANCHO = s01(-1.0, 1.1, V); nave = caja(-.01, 1.01, -.02, 1.01, -.02, 1.04)
def orden12():
    n = 9; q = (1 - ANCHO) * n + ruido(40, 3) * .12; c = np.floor(np.clip(q, 0, n - .001)); p = np.where(c % 2 == 0, 1 - LARGO, LARGO); return (c + np.clip(p + ruido(24, 4) * .05, 0, 1)) / n
def orden23():
    o = .06 + .72 * esc(1 - LARGO + ruido(90, 8) * .01, 11) + .12 * celdas(U + .03, V + .02, .11, .155, 2)
    der, izq, fon, fre = V < -.78, V > .93, U > 1.0, U < -.38; m = np.zeros((H, W), bool)
    o = np.where(fre, .05 + .22 * s01(-.95, 1.1, V), o); o = np.where(izq & ~fre, .27 + .3 * LARGO, o); o = np.where(fon & ~izq, .57 + .12 * (1 - ANCHO), o); o = np.where(der, .62 + .3 * (1 - LARGO), o); return o
def orden34():
    o = .04 + .5 * celdas(U, V, .09, .12, 7) * .5 + .3 * (1 - LARGO); 
    for i in range(5, -1, -1):
        u0, u1 = DIENTES[i], DIENTES[i + 1]; m = caja(u0, u1, -.12 if 1 <= i <= 5 else -.02, 1.01, 0, 1.05); v, z = en(u=u0); o = np.where(m, .14 + .13 * (5 - i) + .15 * np.clip(z, 0, 1.0) + .02 * celdas(v, z, .125, .3, 11 + i), o)
    grua = np.zeros((H, W), np.uint8); cv2.fillPoly(grua, [np.int32(np.array([(1040, 205), (1068, 205), (1112, 330), (1176, 490), (1240, 520), (1240, 562), (1088, 556), (1090, 505), (1135, 495), (1112, 380), (1062, 350), (1040, 300), (985, 385), (975, 372), (1030, 280)]) * K)], 1); return np.where(grua > 0, .03, o)
def orden45():
    o = .05 + .55 * celdas(U, V, .1, .13, 21); u, v = en(z=.92)
    for i in range(5, -1, -1): m = caja(DIENTES[i], DIENTES[i + 1], 0, 1, .7, 1.03); o = np.where(m, .1 + .1 * (5 - i) + .16 * esc(v + .001, 16), o)
    a, z = en(v=0); m = caja(0, 1, -.13, 0, 0, .8) | (caja(0, 1, -.01, .01, 0, 1.0)); o = np.where(m, .3 + .42 * esc(1 - a, 24) + .1 * np.clip(z, 0, 1), o); b, z = en(u=0); o = np.where(caja(-.01, .01, 0, 1, 0, 1.0), np.where(z < .26, .1 + .25 * esc(1 - b, 20), .4 + .42 * esc(1 - b, 26) + .05 * np.clip(z, 0, 1)), o); return o
def orden56():
    o = .22 + .46 * esc(1 - LARGO, 12) + .1 * celdas(U, V, .1457, .15, 31); a, z = en(v=0); o = np.where(caja(0, 1, -.13, 0, 0, .8) | caja(0, 1, -.01, .01, 0, 1.0), .04 + .4 * esc(1 - a, 24) + .05 * np.clip(z, 0, 1), o); b, z = en(u=0); o = np.where(caja(-.01, .01, 0, 1, 0, 1.0), .02 + .34 * esc(1 - b, 26) + .05 * np.clip(z, 0, 1), o)
    o = np.where(caja(-.01, .12, -.01, .19, 0, .55), .42 + .1 * np.clip(en(u=0)[1], 0, 1), o); return o
if __name__ == "__main__":
    for n, f in (("12", orden12), ("23", orden23), ("34", orden34), ("45", orden45), ("56", orden56)): o = f().astype(np.float32); print(n, o.min().round(3), o.max().round(3)); np.save(f"o{n}.npy", o); cv2.imwrite(f"o{n}.jpg", cv2.applyColorMap(cv2.resize((np.clip(o, 0, 1) * 255).astype(np.uint8), (1248, 832)), cv2.COLORMAP_TURBO))
