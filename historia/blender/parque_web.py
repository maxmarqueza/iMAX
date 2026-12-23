# Empaca las partículas para la página: ordenadas por cercanía, en diferencias y comprimidas.
# <python de Blender> parque_web.py <carpeta de placas, ruta completa> <carpeta de salida> <nombre>:<separación>[:x0:x1] …
# Cada partícula: x, y en 1/16 de px de diseño (desde -440, -40), inverso de la distancia, radio en 1/128 px y estado + tipo·8
import sys, json, gzip, time, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); sys.dont_write_bytecode = True
import parque_puntos as pp
X0, Y0, PX, IW0, IW1 = -440.0, -40.0, 16.0, 1 / 1100, 1 / 85
def hilbert(x, y, n=12):
    """Orden que recorre el plano sin brincos: vecinas en la lista, vecinas en la imagen"""
    x, y = x.astype(np.int64).copy(), y.astype(np.int64).copy(); d = np.zeros(len(x), np.int64); s = 1 << (n - 1)
    while s: rx = ((x & s) > 0).astype(np.int64); ry = ((y & s) > 0).astype(np.int64); d += s * s * ((3 * rx) ^ ry); f = (ry == 0) & (rx == 1); m = (1 << n) - 1; x[f], y[f] = m - x[f], m - y[f]; q = ry == 0; x[q], y[q] = y[q].copy(), x[q].copy(); s >>= 1
    return d
def zig(a): d = np.diff(a.astype(np.int64), prepend=0); d = (d + 32768) % 65536 - 32768; z = np.where(d >= 0, 2 * d, -2 * d - 1).astype(np.uint16); return (z & 255).astype(np.uint8).tobytes() + (z >> 8).astype(np.uint8).tobytes()
def empaca(X, R, K, G, V, ruta, x0=-1e9, x1=1e9, IW0=IW0, IW1=IW1):
    x, y, w = V.proy(X); q = (x > x0) & (x < x1); x, y, w, R, K, G = (a[q] for a in (x, y, w, R, K, G)); a, b = (np.clip(np.round((x - X0) * PX), 0, 65535).astype(np.uint16), np.clip(np.round((y - Y0) * PX), 0, 65535).astype(np.uint16)); c = np.clip(np.round((1 / w - IW0) / (IW1 - IW0) * 4095), 0, 4095).astype(np.uint16); r = np.clip(np.round(R * 128 / 2) * 2, 2, 255).astype(np.uint8); s = (G + K * 8).astype(np.uint8)
    o = np.argsort(hilbert(a >> 4, b >> 4), kind="stable"); a, b, c, r, s = (z[o] for z in (a, b, c, r, s)); n = len(a); crudo = np.array([n], np.uint32).tobytes() + zig(a) + zig(b) + zig(c) + r.tobytes() + s.tobytes(); d = gzip.compress(crudo, 9, mtime=0); open(ruta, "wb").write(d); print(ruta.rsplit("/", 1)[-1], n, "partículas", round(len(d) / 1024), "KB", flush=True); return n
if __name__ == "__main__":
    t0 = time.time(); sal, web = sys.argv[1:3]; C = pp.carga(sal); print("placas", round(time.time() - t0, 1), "s", flush=True)
    for q in sys.argv[3:]: n, d, *r = q.split(":"); empaca(*pp.todo(C, float(d)), C[0], f"{web}/{n}.bin", *map(float, r))
    print(round(time.time() - t0, 1), "s")
