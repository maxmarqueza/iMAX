# Limpia y saca las fotos de obra a los tamaños del sitio, desde los originales en 8K (no van en el repositorio: pesan más de 100 MB cada uno).
#   python3 saca-obra.py <carpeta con los originales .png> <nombre> ...        escribe recursos/obra/<nombre>.webp y <nombre>-ch.webp
# Necesita: pip install numpy opencv-python-headless pillow
import os, sys, numpy as np, cv2
from PIL import Image
Image.MAX_IMAGE_PIXELS = None; S = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../recursos/obra/")
# Insignias y letreros que la imagen trae de más, en pixeles del original: copia (de al lado: dx, dy), tapa (con lo que la rodea) o borra (difumina)
QUITA = {
    "frente": [("copia", 4420, 4100, 22, 22, -41, 5), ("copia", 8440, 4069, 37, 20, 66, -11), ("tapa", 10082, 3153, 14, 7)],
    "grua": [("tapa", 2074, 5372, 32, 14), ("borra", 2072, 5427, 62, 30, 9), ("tapa", 2360, 5457, 32, 14), ("borra", 2075, 5496, 98, 20, 6), ("tapa", 2717, 5495, 25, 15)],
    "bomba": [("tapa", 5630, 4071, 36, 17)],
    "entrega": [("borra", 5352, 3377, 62, 38, 7)],
}
def limpia(im, r):
    k, x, y, rx, ry = r[:5]; m = 60; a, b = x - rx - m, y - ry - m; z = im[b:y + ry + m, a:x + rx + m]; h, w = z.shape[:2]
    v, u = np.mgrid[0:h, 0:w]; d = ((u - x + a) / rx) ** 2 + ((v - y + b) / ry) ** 2
    if k == "copia": o = im[b + r[6]:b + r[6] + h, a + r[5]:a + r[5] + w].astype(np.float32)
    else:
        o = (cv2.inpaint(z, (d <= 1.05).astype(np.uint8) * 255, 9, cv2.INPAINT_TELEA) if k == "tapa" else cv2.GaussianBlur(z, (0, 0), r[5])).astype(np.float32)
        g = z.astype(np.float32) - cv2.GaussianBlur(z, (0, 0), 2.2).astype(np.float32); s = 1.4826 * np.median(np.abs(g[(d > 1.3) & (d < 2.6)]), 0)
        o += cv2.GaussianBlur(np.random.default_rng(7).normal(0, 1, (h, w, 1)).astype(np.float32), (0, 0), .8)[..., None] * s * 1.6
    p = np.clip((1.12 - d) / .24, 0, 1)[..., None]; z[:] = np.clip(z * (1 - p) + o * p, 0, 255).astype(np.uint8)
def corta(im, w, h):
    W, H = im.size; k = max(w / W, h / H); a, b = round(w / k), round(h / k); x, y = (W - a) // 2, (H - b) // 2
    return im.crop((x, y, x + a, y + b)).resize((w, h), Image.LANCZOS, reducing_gap=3)
if __name__ == "__main__":
    for n in sys.argv[2:]:
        z = cv2.imread(os.path.join(sys.argv[1], n + ".png"))
        for r in QUITA.get(n, []): limpia(z, r)
        im = Image.fromarray(z[..., ::-1])
        for w, h, s in ((3200, 1371, ""), (1000, 429, "-ch")) if n == "ancha" else ((2400, 1350, ""), (1200, 675, "-ch")):
            corta(im, w, h).save(f"{S}{n}{s}.webp", "WEBP", quality=78, method=6); print(n + s, w, h)
