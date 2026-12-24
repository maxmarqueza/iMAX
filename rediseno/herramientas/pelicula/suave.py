# Movimiento de cámara sin romper nada: el relieve va alisado, así ninguna viga se dobla ni se abre un hueco; las nubes caminan aparte.
from toma import *
class Suave:
    def __init__(s, n, sigma=46, gana=1.0):
        s.n = n; im = abre(n); d = np.load(f"{HONDO}/{n}.npy"); d = d / np.percentile(d, 99.8); s.im = im; s.H, s.W = im.shape[:2]; D = afina(d, im); s.c = None
        if TOPE[n]:
            c, _ = cielo_de(im, D, TOPE[n] * s.H); D = np.where(c > .5, 0, np.maximum(D, .012)); D, _ = delgados(D, c > .5); s.c = c; pl = c < .98
            (p,), dist = refleja([(im, True)], pl); p = cv2.GaussianBlur(p, (0, 0), 3); m = np.clip(dist / 30, 0, 1)[..., None].astype(np.float32); lisa = cv2.GaussianBlur(p, (0, 0), 24); s.placa = np.where(pl[..., None], p * (1 - m) + lisa * m, im).astype(np.uint8)
        s.D = D; k = 4; ch = cv2.resize(D.astype(np.float32), (s.W // k, s.H // k), interpolation=cv2.INTER_AREA); s.d = np.clip(cv2.GaussianBlur(ch, (0, 0), sigma / k), 0, 1.1).astype(np.float32) * gana; s.k = k
    def cuadro(s, OW, OH, Tx=0, Ty=0, Tz=0, d0=.4, Z=1.05, x=0, y=0, viento=0, img=None):
        k = max(OW / s.W, OH / s.H); e = OW / 1920; X, Y = np.meshgrid(np.arange(OW, dtype=np.float32), np.arange(OH, dtype=np.float32)); X = (X + .5 - OW / 2 - x * e) / Z; Y = (Y + .5 - OH / 2 - y * e) / Z; mx, my = X / k + s.W / 2, Y / k + s.H / 2
        for _ in range(6): q = cv2.remap(s.d, mx / s.k, my / s.k, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) - d0; mx, my = (X * (1 - Tz * q) + Tx * e * q) / k + s.W / 2, (Y * (1 - Tz * q) + Ty * e * q) / k + s.H / 2
        im = s.im if img is None else img; r = k * Z
        if not hasattr(s, "sub") or abs(s.sub[0] - round(r, 1)) > .01: b = lambda z: cv2.GaussianBlur(z, (0, 0), max(.36 / r, .3)) if r < .8 else z; s.sub = (round(r, 1), b(im), b(s.placa) if s.c is not None else None)
        f = cv2.remap(s.sub[1] if img is None else im, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
        if s.c is not None and viento: c = cv2.remap(s.c, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)[..., None]; f = (f * (1 - c) + cv2.remap(s.sub[2], mx + viento * e / k, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT) * c + .5).astype(np.uint8)
        s.marco = (float(mx.min()), float(s.W - mx.max()), float(my.min()), float(s.H - my.max())); return f
if __name__ == "__main__":
    n, TX, TZ, sg = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]); t = time.time(); T = Suave(n, sg); print(n, "lista", round(time.time() - t, 1)); q = []
    for i in range(2): t = time.time(); f = T.cuadro(1920, 1080, Tx=TX * (2 * i - 1), Tz=TZ * i, Z=1.045, viento=30 * (i - .5)); print("cuadro", i, round(time.time() - t, 2), [round(z) for z in T.marco]); cv2.imwrite(f"s-{n}-{i}.jpg", f, [cv2.IMWRITE_JPEG_QUALITY, 93])
