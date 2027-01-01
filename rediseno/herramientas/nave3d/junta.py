# Monta lo dibujado en Blender (luz lineal, con transparencia) sobre el campo del dibujador en C++ y lo revela.
import sys, numpy as np, OpenImageIO as oiio
def lee(r): b = oiio.ImageBuf(r); return b.get_pixels(oiio.FLOAT)
def alin(s): return np.where(s <= .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4)
def asrgb(l): l = np.clip(l, 0, 1); return np.where(l <= .0031308, l * 12.92, 1.055 * l ** (1 / 2.4) - .055)
def revela(c, ex=1., hombro=.52, tinte=(1., 1., 1.), sat=1.06):       # recto en los tonos medios y suave en los blancos, para que la lámina no se queme
    c = np.maximum(c, 0) * ex * np.array(tinte, np.float32); y = c @ np.array((.2126, .7152, .0722), np.float32); c = np.maximum(y[..., None] + (c - y[..., None]) * sat, 0); return np.where(c > hombro, hombro + (1 - hombro) * (1 - np.exp(-(c - hombro) / (1 - hombro))), c)
def suaviza(y): y = np.pad(y, 1, 'edge'); y = (y[:-2] + 2 * y[1:-1] + y[2:]) * .25; return (y[:, :-2] + 2 * y[:, 1:-1] + y[:, 2:]) * .25
def junta(rgba, fondo, ex=1., filo=0.):                               # filo: lo que Blender suaviza de más en las orillas, devuelto solo donde hay nave
    a = np.clip(rgba[..., 3:4], 0, 1); c = rgba[..., :3] / np.maximum(a, 1e-4); o = asrgb(alin(fondo) * (1 - a) + revela(c, ex) * a)
    if filo: y = (o @ np.array((.2126, .7152, .0722), o.dtype)); o = np.clip(o + ((y - suaviza(y)) * filo)[..., None] * a, 0, 1)
    return o
if __name__ == '__main__':
    f = lee(sys.argv[2])[..., :3]; r = lee(sys.argv[1]); o = (junta(r, f, float(sys.argv[4]) if len(sys.argv) > 4 else 1., float(sys.argv[5]) if len(sys.argv) > 5 else .8) * 255 + .5).astype(np.uint8); w = oiio.ImageOutput.create(sys.argv[3]); w.open(sys.argv[3], oiio.ImageSpec(o.shape[1], o.shape[0], 3, 'uint8')); w.write_image(np.ascontiguousarray(o)); w.close()
