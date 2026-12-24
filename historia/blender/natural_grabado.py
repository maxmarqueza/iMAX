# Color plano y sombras de la nave, para dibujarla en grabado (historia/src/carga/estilos.js). Lo llama tools/traza-natural.mjs después de natural_traza.py
# python -I natural_grabado.py <c-ancha|c-alta> <carpeta> <imagen terminada, en rgba crudo> <ancho>
# Deja en la carpeta: <toma>-t.png, igual que llegó y además con la clase 12 (los cantos delgados) · <toma>-g.png, la misma imagen con la nave sin luz ni sombra, solo su color · <toma>-s.png, a la mitad: cuánta sombra lleva cada punto
import sys, zlib, struct, numpy as np
toma, dir, cruda, W = sys.argv[1:]; W = int(W); n = f"{dir}/{toma}"
def png(a, ruta):
    a = np.clip(np.asarray(a) + .5, 0, 255).astype(np.uint8); a = a[..., None] if a.ndim == 2 else a; h, w, c = a.shape; q = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d)); open(ruta, "wb").write(b"\x89PNG\r\n\x1a\n" + q(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, {1: 0, 3: 2, 4: 6}[c], 0, 0, 0)) + q(b"IDAT", zlib.compress(np.concatenate([np.zeros((h, 1), np.uint8), a.reshape(h, -1)], 1).tobytes(), 4)) + q(b"IEND", b""))
I = np.load(n + "-ids.npy"); H = I.shape[0]; K = np.load(n + "-clase.npy"); nave = K > 0; f = np.fromfile(cruda, np.uint8).reshape(H, W, 4).astype(np.float32) / 255; a = f[..., 3:]; C = f[..., :3]
L = np.load(n + "-luz.npy")[..., :3]; E = np.repeat(np.repeat(L, 2, 0), 2, 1)[:H, :W]; E = np.pad(E, ((0, H - E.shape[0]), (0, W - E.shape[1]), (0, 0)), "edge"); Lw = E.mean(-1); c01 = lambda v: np.clip(v, 0, 1)
# el revelado de natural_luz.py, de ida y de regreso
x = np.linspace(0, 6, 6001); q = x * .72; t = c01(q * (2.51 * q + .03) / (q * (2.43 * q + .59) + .14)); v = np.where(t <= .0031308, t * 12.92, 1.055 * np.maximum(t, 1e-6) ** (1 / 2.4) - .055); EXP = 1.04
color = np.clip(np.interp(C, v, x) / EXP / np.maximum(E, .12), 0, 1.05); plano = np.interp(color * np.array([2.55, 2.42, 2.25]) * EXP, x, v)
# lo que mide de ancho y de alto cada pedazo parejo
def largo(M):
    d = np.diff(np.pad(M, ((0, 0), (1, 1))).astype(np.int8), axis=1); i, f = np.argwhere(d == 1), np.argwhere(d == -1); l = f[:, 1] - i[:, 1]; o = np.zeros(M.shape, np.int32); o[M] = np.repeat(l, l); return o
# junta los tableros de la torre azul: las juntas de unos cuantos puntos no parten la pared en pedazos. En lo blanco no, que ahí son las costillas de la lámina
def cierra(M, n):
    caja = lambda X: (lambda s: s[:, 2 * n + 1:] - s[:, :-2 * n - 1] > 0)(np.cumsum(np.pad(X.astype(np.int32), ((0, 0), (n + 1, n))), 1)); return ~caja(~caja(M)) | M
fino = W / 3456 if W > 2000 else 1.0; canto = np.zeros(K.shape, bool)
madera = color[..., 0] > 1.7 * color[..., 2]; claro = color.mean(-1) > .25
for k in (1, 2, 4, 6, 7):          # grueso: lo que mide atravesado, vaya para donde vaya. Un vidrio angosto sigue siendo vidrio: ahí solo cuentan los marcos y las duelas de madera
    M = K == k; J = M | cierra(M & ~claro, max(2, round(3 * fino))) if k == 2 else M; h, w = largo(J).astype(np.float32), largo(J.T).T.astype(np.float32); grueso = h * w / np.maximum(np.hypot(h, w), 1e-3); d = M & (grueso < fino * (np.where(madera, 15, 6) if k > 5 else 30 if k in (2, 4) else np.where(claro, 13, 3))); canto |= d | M & (cierra(d, 2) | cierra(d.T, 2).T)          # lo que queda justo en la medida no se parte en rayitas
# junto al logotipo el muro va limpio
logo = K == 10; cerca = logo.copy(); r = round(22 * fino)
for e in (0, 1):
    s = np.cumsum(np.pad(cerca.astype(np.int32), [(r + 1, r) if e == j else (0, 0) for j in (0, 1)]), e); cerca = (np.take(s, range(2 * r + 1, s.shape[e]), e) - np.take(s, range(0, s.shape[e] - 2 * r - 1), e)) > 0
lum = c01(color @ np.array([.3, .59, .11])); frente, lado, piso = np.isin(K, (1, 5, 6, 10)), np.isin(K, (2, 7)), np.isin(K, (3, 8, 9))
D = np.where(frente, .80 * c01((1.80 - Lw) / 1.35), np.where(lado, .24 + .46 * c01((1.10 - Lw) / .85), np.where(piso, .06 + .72 * c01((.90 - Lw) / .52), .75 * c01((1.7 - Lw) / 1.4)))); D = 1 - (1 - D) * (1 - .17 * c01((.42 - lum) / .40)); D = np.where(np.isin(K, (6, 7)), D * .74, D)
# en los vidrios la sombra va pareja: lo que se refleja ya trae su dibujo
def borra(X, n):
    for e in (0, 1): s = np.cumsum(np.pad(X.astype(np.float64), [(n + 1, n) if e == j else (0, 0) for j in (0, 1)]), e); X = (np.take(s, range(2 * n + 1, s.shape[e]), e) - np.take(s, range(0, s.shape[e] - 2 * n - 1), e)) / (2 * n + 1)
    return X
for k in (6, 7):
    M = (K == k) & ~canto; R = max(4, round(20 * fino)); D = np.where(M, borra(borra(D * M, R), R) / np.maximum(borra(borra(M, R), R), 1e-4), D)
D = np.where(cerca & (K == 1), 0, np.where(cerca & (K == 5), np.median(D[K == 5]) if (K == 5).any() else 0, D)); D[~nave | logo] = 0; canto &= ~cerca; K = np.where(canto, 12, K)
png(np.stack([K * 16, np.zeros(K.shape), nave * 255], -1), n + "-t.png"); png(np.concatenate([np.where(nave[..., None], plano, C), a], -1) * 255, n + "-g.png"); h2, w2 = H // 2, W // 2; png(D[:h2 * 2, :w2 * 2].reshape(h2, 2, w2, 2).mean((1, 3)) * 255, n + "-s.png")
print("LISTA", toma, {int(k): int((K == k).sum()) for k in np.unique(K)}, "tono", [round(float(D[K == k].mean()), 2) if (K == k).any() else 0 for k in range(1, 13)])
