# Prepara una foto para moverle la cámara: profundidad fina, cielo aparte, cables y fierros delgados con la distancia de lo que los sostiene.
import sys, time, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2; from camara import *
AQUI = os.path.dirname(os.path.abspath(__file__)); OBRA = os.environ.get("OBRA8", AQUI + "/obra8"); HONDO = os.environ.get("HONDO", AQUI + "/hondo"); WEB = AQUI + "/../../recursos/obra"; W = 3264
TOPE = dict(topografos=.62, plataforma=.6, bomba=.62, grua=.75, colado=0, lamina=.6, frente=.6, entrega=0, parque=.4, estructura=.6, anden=.45, ancha=.6); TOPE["frente-obra"] = .6; TOPE["anden-obra"] = .5
def abre(n, W=W):
    f = f"base-{n}.png"
    if os.path.exists(f): return cv2.imread(f)
    im = cv2.imread(f"{OBRA}/{n}.png"); im = cv2.imread(f"{WEB}/{n}.webp") if im is None else im; w = W; im = cv2.resize(im, (w, round(w * im.shape[0] / im.shape[1])), interpolation=cv2.INTER_AREA if im.shape[1] > w else cv2.INTER_CUBIC); cv2.imwrite(f, im, [cv2.IMWRITE_PNG_COMPRESSION, 1]); return im
def delgados(D, nada, lim=.06):
    """Cables, cuerdas y barandales contra el cielo: toman la distancia de lo más cercano que sí se midió bien."""
    n = (~nada).astype(np.uint8); fino = (n > 0) & (cv2.morphologyEx(n, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17))) == 0); bien = ((n > 0) & (D > lim * 1.6)).astype(np.float32); k = 4; H, W = D.shape; ch = lambda z: cv2.resize(z, (W // k, H // k), interpolation=cv2.INTER_AREA); a, b = ch(D * bien), ch(bien); num = den = 0
    for s, w in ((5, 1), (16, .04), (50, .0016), (150, .00006)): num = num + w * cv2.GaussianBlur(a, (0, 0), s); den = den + w * cv2.GaussianBlur(b, (0, 0), s)
    r = cv2.resize(num / np.maximum(den, 1e-9), (W, H)); mal = fino & (D < lim) & (r > lim); return np.where(mal, r, D).astype(np.float32), mal
def prepara(n, banda=70):
    im = abre(n); d = np.load(f"{HONDO}/{n}.npy"); d = d / np.percentile(d, 99.8); D = afina(d, im); c = None; tope = TOPE[n]; mal = None
    if tope: c, _ = cielo_de(im, D, tope * im.shape[0]); nada = c > .5; D = np.where(nada, 0, np.maximum(D, .012)); D, mal = delgados(D, nada)
    E = empareja(D); E = np.where(D < .006, 0, E) if tope else E; return im, D, E, c, mal, Toma(im, E, cielo=c, banda=banda)
if __name__ == "__main__":
    n, TX, TZ = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]); t = time.time(); im, D, E, c, mal, T = prepara(n); print(n, "lista", round(time.time() - t, 1)); s = lambda z: cv2.resize(z, (1088, 612), interpolation=cv2.INTER_AREA); g = lambda z: cv2.cvtColor(s((np.clip(z, 0, 1) * 255).astype(np.uint8)), cv2.COLOR_GRAY2BGR); ve = [g(E), g(c if c is not None else E * 0)]
    if mal is not None: ve[1][s((mal * 255).astype(np.uint8)) > 40] = (0, 0, 255)
    cv2.imwrite(f"m-{n}.jpg", np.hstack(ve)); q = []
    for i, (tx, tz) in enumerate([(-TX, 0), (TX, TZ)]): t = time.time(); f = T.cuadro(1920, 1080, Tx=tx, Tz=tz, d0=.4, Z=1.05, viento=30 * (i - .5)); print("cuadro", i, round(time.time() - t, 2), getattr(T, "falta", 0)); cv2.imwrite(f"c-{n}-{i}.jpg", f, [cv2.IMWRITE_JPEG_QUALITY, 93])
