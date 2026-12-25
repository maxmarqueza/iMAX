# Mueve la cámara dentro de una foto: con su profundidad, cada cosa se recorre lo que le toca y lo que queda destapado se rellena con lo de al lado.
import numpy as np, cv2
from numba import njit, prange
from scipy.ndimage import distance_transform_edt

@njit(cache=True, fastmath=True, parallel=True)
def _afina(chico, img, base, h, w, r, sc, tau):
    H, W = img.shape[:2]; o = np.empty((H, W), np.float32); fy, fx = h / H, w / W
    for y in prange(H):
        cy = (y + .5) * fy - .5
        for x in range(W):
            cx = (x + .5) * fx - .5; iy, ix = int(cy + .5), int(cx + .5); a, b = 1e9, -1e9
            for j in range(-r, r + 1):
                yy = min(max(iy + j, 0), h - 1)
                for i in range(-r, r + 1):
                    v = chico[yy, min(max(ix + i, 0), w - 1)]
                    if v < a: a = v
                    if v > b: b = v
            if b - a < tau: o[y, x] = base[y, x]; continue
            m = (a + b) / 2; s0 = s1 = v0 = v1 = 0.
            for j in range(-r, r + 1):
                yy = min(max(iy + j, 0), h - 1); Y = min(int((yy + .5) / fy), H - 1)
                for i in range(-r, r + 1):
                    xx = min(max(ix + i, 0), w - 1); X = min(int((xx + .5) / fx), W - 1); v = chico[yy, xx]; q = 0.
                    for k in range(3): t = float(img[y, x, k]) - float(img[Y, X, k]); q += t * t
                    p = np.exp(-q * sc - ((yy - cy) ** 2 + (xx - cx) ** 2) * .22)
                    if v > m: s1 += p; v1 += p * v
                    else: s0 += p; v0 += p * v
            o[y, x] = v1 / s1 if s1 > s0 else v0 / max(s0, 1e-9)
    return o

def afina(d, img, r=2, sigma=22, tau=.03):
    """Lleva la profundidad (chica) al tamaño de la foto, con las orillas pegadas a las de la foto."""
    H, W = img.shape[:2]; h, w = d.shape; base = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC)
    return _afina(d.astype(np.float32), cv2.GaussianBlur(img, (0, 0), 1.0), base.astype(np.float32), h, w, r, 1 / (2 * sigma * sigma), tau)

def refleja(zonas, mala, maxd=1e9):
    """Rellena lo marcado con el reflejo de lo que tiene al lado (guarda la textura; no embarra)."""
    dist, (iy, ix) = distance_transform_edt(mala, return_indices=True); H, W = mala.shape; y, x = np.nonzero(mala)
    a, b = iy[y, x], ix[y, x]; ry, rx = np.clip(2 * a - y, 0, H - 1), np.clip(2 * b - x, 0, W - 1); s = mala[ry, rx]; ry[s], rx[s] = a[s], b[s]; sal = []
    for z, espejo in zonas: z = z.copy(); z[y, x] = z[ry, rx] if espejo else z[a, b]; sal.append(z)
    return sal, dist

@njit(cache=True, fastmath=True)
def _salpica(d, vale, o, par, w2, h2, k, gor):
    # deja en o la profundidad vista desde la cámara nueva: gana lo más cercano
    H, W = d.shape; OH, OW = o.shape; Tx, Ty, Tz, d0, Z, cx, cy = par
    for y in range(H):
        Y = (y - h2) * k
        for x in range(W):
            if vale[y, x] == 0: continue
            v = d[y, x]; q = v - d0; e = Z / (1 - Tz * q); u = ((x - w2) * k - Tx * q) * e + cx; t = (Y - Ty * q) * e + cy
            a, b = int(np.floor(u)), int(np.floor(t))
            for j in range(b, b + gor):
                if j < 0 or j >= OH: continue
                for i in range(a, a + gor):
                    if 0 <= i < OW and v > o[j, i]: o[j, i] = v

@njit(cache=True, fastmath=True, parallel=True)
def _busca(o, mx, my, par, w2, h2, k):
    H, W = o.shape; Tx, Ty, Tz, d0, Z, cx, cy = par
    for y in prange(H):
        for x in range(W):
            v = o[y, x]
            if v < -5: mx[y, x] = my[y, x] = -9; continue
            q = v - d0; e = (1 - Tz * q) / Z; mx[y, x] = ((x - cx) * e + Tx * q) / k + w2; my[y, x] = ((y - cy) * e + Ty * q) / k + h2

@njit(cache=True)
def _tapa(o):
    # cierra los poros de un pixel que deja el reparto
    H, W = o.shape; p = o.copy()
    for y in range(1, H - 1):
        for x in range(1, W - 1):
            if p[y, x] < -5:
                n = 0; s = 0.
                for j, i in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                    v = p[y + j, x + i]
                    if v > -5: n += 1; s += v
                if n >= 3: o[y, x] = s / n

class Toma:
    """Una foto con su profundidad (0 lejos, 1 cerca), lista para moverle la cámara."""
    def __init__(s, img, d, tau=.05, banda=70, engorda=2, cielo=None):
        s.img, s.H, s.W = img, *img.shape[:2]; d = cv2.dilate(d, np.ones((2 * engorda + 1,) * 2, np.uint8)) if engorda else d; s.d = d.astype(np.float32)
        ch = cv2.resize(s.d, (s.W // 4, s.H // 4), interpolation=cv2.INTER_AREA); r = max(3, banda // 4); fondo = cv2.erode(ch, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1,) * 2)); fondo = cv2.resize(fondo, (s.W, s.H), interpolation=cv2.INTER_LINEAR)
        gx, gy = cv2.Sobel(cv2.GaussianBlur(ch, (0, 0), 6), cv2.CV_32F, 1, 0, ksize=3) / 8, cv2.Sobel(cv2.GaussianBlur(ch, (0, 0), 6), cv2.CV_32F, 0, 1, ksize=3) / 8
        orilla = cv2.dilate(s.d, np.ones((3, 3))) - cv2.erode(s.d, np.ones((3, 3))) > tau * .7; cerca = distance_transform_edt(~orilla) < banda
        s.tapa = (s.d - fondo > tau) & cerca; (s.atras, s.da), _ = refleja([(img, True), (s.d, False)], s.tapa); s.da = cv2.GaussianBlur(s.da, (0, 0), 2)
        s.vale = np.ones(s.d.shape, np.uint8); lim = cv2.dilate(s.tapa.astype(np.uint8), np.ones((9, 9), np.uint8)); s.valeA = lim; s.cielo = None
        if cielo is not None:
            s.cielo = cielo.astype(np.float32); pl = cielo < .98; (s.placa,), dist = refleja([(img, True)], pl); s.placa = cv2.GaussianBlur(s.placa, (0, 0), 3); m = np.clip(dist / 30, 0, 1)[..., None].astype(np.float32); lisa = cv2.GaussianBlur(s.placa, (0, 0), 24)
            s.placa = np.where(pl[..., None], s.placa * (1 - m) + lisa * m, img).astype(np.uint8)
    def cuadro(s, OW, OH, Tx=0, Ty=0, Tz=0, d0=.3, Z=1.04, x=0, y=0, viento=0, sub=1.5, img=None):
        w, h = int(OW * sub), int(OH * sub); k = max(w / s.W, h / s.H); e = w / 1920; par = (Tx * e, Ty * e, Tz, d0, Z, w / 2 + x * e, h / 2 + y * e); w2, h2 = s.W / 2, s.H / 2; gor = int(np.ceil(k * Z * 1.25)) + 1
        o = np.full((h, w), -9, np.float32); _salpica(s.d, s.vale, o, par, w2, h2, k, gor); _tapa(o); mx, my = np.empty_like(o), np.empty_like(o); _busca(o, mx, my, par, w2, h2, k)
        im = s.img if img is None else img; f = cv2.remap(im, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
        if s.cielo is not None and viento:
            c = cv2.remap(s.cielo, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)[..., None]; f = (f * (1 - c) + cv2.remap(s.placa, mx + viento * e / k, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT) * c).astype(np.uint8)
        hueco = o < -5
        if hueco.any():
            b = np.full((h, w), -9, np.float32); _salpica(s.da, s.vale, b, par, w2, h2, k, gor); _tapa(b); ax, ay = np.empty_like(o), np.empty_like(o); _busca(b, ax, ay, par, w2, h2, k); g = cv2.remap(s.atras, ax, ay, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT); m = cv2.GaussianBlur(hueco.astype(np.float32), (0, 0), .7)[..., None]; m = np.maximum(m, hueco[..., None]); f = (f * (1 - m) + g * m).astype(np.uint8); s.falta = float((hueco & (b < -5)).mean())
        return cv2.resize(f, (OW, OH), interpolation=cv2.INTER_AREA)

def empareja(d, cel=40, paso=.07, vueltas=2):
    """Alisa la profundidad dentro de cada cosa (para que una viga siga recta) sin juntar lo cercano con lo lejano."""
    H, W = d.shape; gh, gw, gd = H // cel + 3, W // cel + 3, int(1.2 / paso) + 4; y, x = np.mgrid[0:H, 0:W].astype(np.float32); v = np.clip(d, 0, 1.15)
    for _ in range(vueltas):
        a, b, c = (y / cel + 1), (x / cel + 1), (v / paso + 1.5); i = (np.rint(a).astype(np.int64) * gw + np.rint(b).astype(np.int64)) * gd + np.rint(c).astype(np.int64)
        s = np.bincount(i.ravel(), v.ravel(), gh * gw * gd).reshape(gh, gw, gd); n = np.bincount(i.ravel(), None, gh * gw * gd).astype(np.float64).reshape(gh, gw, gd)
        for e in range(3):
            for q in (s, n): p = np.pad(q, [(1, 1) if k == e else (0, 0) for k in range(3)], mode="edge"); q[:] = (np.take(p, range(0, q.shape[e]), e) + 2 * q + np.take(p, range(2, q.shape[e] + 2), e)) / 4
        from scipy.ndimage import map_coordinates
        k = np.stack([a.ravel(), b.ravel(), c.ravel()]); v = (map_coordinates(s, k, order=1, mode="nearest") / np.maximum(map_coordinates(n, k, order=1, mode="nearest"), 1e-6)).reshape(H, W).astype(np.float32)
    return v

def cielo_de(img, d, tope, lejos=.05, a=12, b=30):
    """Qué es cielo: lejos, azulado y parecido al cielo de junto. Regresa 1 en cielo y 0 en lo demás, y la profundidad con el cielo en 0."""
    H, W = d.shape; B, G, R = [img[..., k].astype(np.float32) for k in range(3)]; y = np.arange(H)[:, None]; s0 = ((d < lejos) & (B >= R + 4) & (B > 95) & (y < tope)).astype(np.float32); s0 = cv2.erode(s0, np.ones((5, 5)))
    k = 4; ch = cv2.resize(img, (W // k, H // k), interpolation=cv2.INTER_AREA).astype(np.float32); m = cv2.resize(s0, (W // k, H // k), interpolation=cv2.INTER_AREA); num = np.zeros_like(ch); den = np.zeros_like(m)
    for s, w in ((6, 1), (18, .05), (60, .002)): num += w * cv2.GaussianBlur(ch * m[..., None], (0, 0), s); den += w * cv2.GaussianBlur(m, (0, 0), s)
    pl = cv2.resize(num / np.maximum(den, 1e-6)[..., None], (W, H), interpolation=cv2.INTER_LINEAR); hay = cv2.resize((den > 2e-4).astype(np.float32), (W, H)) > .5
    q = np.abs(img.astype(np.float32) - pl).max(2); c = np.clip((b - q) / (b - a), 0, 1) * hay * (y < tope); c = c * c * (3 - 2 * c); return c.astype(np.float32), pl
