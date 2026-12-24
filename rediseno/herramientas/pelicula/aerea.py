# La toma aérea completa: el armado visto con una cámara que avanza despacio y con sombras de nubes que cruzan el campo.
import sys; from armado import *
XX, YY = xx.astype(np.float32), yy.astype(np.float32); uno = np.stack([xx.ravel(), yy.ravel(), np.ones(xx.size)])
def lejania(M): return (np.linalg.inv(M) @ uno)[2].reshape(H, W).astype(np.float32)      # 1 / distancia de ese plano en cada pixel
Mz = lambda z: np.stack([P[:, 0], P[:, 1], P[:, 3] + z * P[:, 2]], 1)
Mu = lambda u: np.stack([P[:, 1], P[:, 2], P[:, 3] + u * P[:, 0]], 1)
Mv = lambda v: np.stack([P[:, 0], P[:, 2], P[:, 3] + v * P[:, 1]], 1)
def relieve():
    """Qué tan cerca está cada punto, con la geometría de la obra: el piso es un plano y la nave son sus tres caras; el salto entre las dos se reparte en el campo de alrededor."""
    s = lejania(Mz(0)); esc = s[int(1660), int(1240)]; s = np.clip(s / esc, .0, 1.15); casa = caja(0, 1, 0, 1, 0, 1.03)
    v, z = en(u=0); f = (v > -.004) & (v < 1.004) & (z > -.01) & (z < 1.0); u, z2 = en(v=0); g = (u > -.004) & (u < 1.004) & (z2 > -.01) & (z2 < 1.03) & ~f
    n = np.where(f, lejania(Mu(0)), np.where(g, lejania(Mv(0)), lejania(Mz(.93)))) / esc; m = casa.astype(np.float32); n = np.where(casa, n, 0).astype(np.float32); n = np.where(casa, cv2.GaussianBlur(n, (0, 0), 4) / np.maximum(cv2.GaussianBlur(m, (0, 0), 4), 1e-3), 0)
    num = sum(cv2.GaussianBlur(n * m, (0, 0), q) * w for q, w in ((12, 1), (40, .05), (110, .002))); den = sum(cv2.GaussianBlur(m, (0, 0), q) * w for q, w in ((12, 1), (40, .05), (110, .002))); fuera = num / np.maximum(den, 1e-5)
    dist = cv2.distanceTransform((~casa).astype(np.uint8), cv2.DIST_L2, 5); w = np.clip(1 - dist / 170, 0, 1); w = w * w * (3 - 2 * w); con = np.where(casa, n, fuera * w + s * (1 - w)).astype(np.float32); return s.astype(np.float32), cv2.GaussianBlur(con, (0, 0), 2.5)
SUELO, CASA = relieve()
_n = np.random.default_rng(12); NUBE = sum(cv2.GaussianBlur(np.tile(_n.normal(0, 1, (512, 512)).astype(np.float32), (3, 3)), (0, 0), s)[512:1024, 512:1024] * s * p for s, p in ((34, 1), (15, .42), (6, .13))); NUBE = (NUBE - NUBE.mean()) / NUBE.std(); NUBE = np.clip((NUBE - .25) / 1.1, 0, 1); NUBE = NUBE * NUBE * (3 - 2 * NUBE)
LEJOS = np.clip((yy - 60) / 420, 0, 1).astype(np.float32); PU, PV = (np.clip(U, -8, 14) * 62).astype(np.float32), (np.clip(V, -14, 14) * 62).astype(np.float32)
def sombra(t): return cv2.GaussianBlur(cv2.remap(NUBE, np.mod(PU + 40 * t, 512).astype(np.float32), np.mod(PV - 78 * t, 512).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP), (0, 0), 5) * LEJOS
def aerea(t, seg, OW=1920, OH=1080, Tx=0, Ty=0, Tz=0, Z=1.1, x=0, y=31, d0=.55, giro=0, nubes=.26):
    e = estado(t); g = np.float32(np.clip((t - 1.6) / 1.2, 0, 1)); d = (SUELO * (1 - g) + CASA * g).astype(np.float32); k = OW / W; r = OW / 1920; X, Y = np.meshgrid(np.arange(OW, dtype=np.float32), np.arange(OH, dtype=np.float32)); X = (X - OW / 2 - x * r) / Z; Y = (Y - OH / 2 - y * r) / Z
    if giro: c, s = np.float32(np.cos(giro)), np.float32(np.sin(giro)); X, Y = X * c - Y * s, X * s + Y * c
    mx, my = X / k + W / 2, Y / k + H / 2
    for _ in range(6): q = cv2.remap(d, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) - d0; mx, my = ((X * (1 - Tz * q) + Tx * r * q) / k + W / 2).astype(np.float32), ((Y * (1 - Tz * q) + Ty * r * q) / k + H / 2).astype(np.float32)
    e = cv2.GaussianBlur(e, (0, 0), .55) if k * Z < .8 else e; f = cv2.remap(e, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
    if nubes: s = cv2.remap(sombra(seg), mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)[..., None] * nubes; f *= 1 - s * np.float32([.82, .96, 1.06])
    return np.clip(f, 0, 255).astype(np.uint8), (mx.min(), mx.max(), my.min(), my.max())
if __name__ == "__main__":
    print("suelo", SUELO.min(), SUELO.max(), "arriba", SUELO[:, 1248][[0, 200, 600, 1100, 1660]]); cv2.imwrite("relieve.jpg", np.hstack([cv2.resize((np.clip(z, 0, 1.1) / 1.1 * 255).astype(np.uint8), (1248, 832)) for z in (SUELO, CASA)]))
    f = []
    for q in (0., .5, 1.): im, b = aerea(5, 14.9 * q, 1920, 1080, Tx=-90 + 180 * q, Tz=.05 + .22 * q, Z=1.09); print([round(float(z)) for z in b]); f.append(np.hstack([im[250:560, 380:1000], im[300:610, 1150:1770]]))
    cv2.imwrite("ver1.jpg", np.vstack(f), [cv2.IMWRITE_JPEG_QUALITY, 90])
