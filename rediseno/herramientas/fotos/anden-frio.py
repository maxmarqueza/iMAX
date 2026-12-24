# El andén frío visto desde adentro (recursos/industrias/alimentos/detalle-2). La foto traía el sello de hule por dentro de la nave
# y dejaba ver el día alrededor de la caja, justo donde el texto dice que el andén no pierde el frío. Se corrigió a mano, sin gastar créditos:
# el hule va por fuera y pegado a la caja; adentro se ve el muro, las guías y la cortina enrollada, y las defensas amarillas se quedan.
#   python3 anden-frio.py <original.png de 2720×1530> <salida.png>   (con numpy y opencv). De ahí salen las dos medidas en webp, calidad 80.
import numpy as np, cv2, sys
o = cv2.imread(sys.argv[1]); F = o.astype(np.float32); im = F.copy(); H, W = im.shape[:2]; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X = xx; rng = np.random.default_rng(4); HZ, K = 736., .000208
def pol(q, s=1.0): m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.int32(np.array(q, float) * 16)], 255, cv2.LINE_AA, 4); return (cv2.GaussianBlur(m, (0, 0), s) if s else m).astype(np.float32) / 255
def pon(im, capa, m): return im * (1 - m[..., None]) + capa * m[..., None]
def lin(p, q): return lambda x: p[1] + (np.asarray(x, np.float32) - p[0]) * (q[1] - p[1]) / (q[0] - p[0])
toma = lambda x, y, f=o: cv2.remap(f, np.asarray(x, np.float32), np.asarray(y, np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT).astype(np.float32)
g0 = F[300:500, 280:320]; RU = float((g0 - cv2.GaussianBlur(g0, (0, 0), 2)).std()); grano = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), .7); grano = (grano * RU / grano.std())[..., None]; G = lambda capa: capa + grano * np.clip(.22 + .78 * np.sqrt(np.clip(capa.mean(-1, keepdims=True), 0, 255) / 105), 0, 1.2)
liso = cv2.GaussianBlur(o, (0, 0), 1.3)
# los broches del hule que quedaban en el muro
base = o.copy()
def borra(x, y, w, h, dx, dy): global base; q = toma(X + dx, yy + dy, base); base = np.clip(pon(base.astype(np.float32), q, pol([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], 2)), 0, 255).astype(np.uint8)
borra(140, 676, 34, 34, 0, 46); borra(140, 978, 32, 34, 34, 0); borra(428, 676, 30, 34, 0, 46); borra(424, 962, 34, 36, -34, 0); borra(1276, 980, 26, 26, 28, 0)

# ——— 1. El sello, por fuera: el faldón baja hasta la caja y las cortinas llegan a sus costados
a, b, c = lin((566, 392), (1131, 436))(X), lin((566, 473), (1131, 506))(X), lin((592, 531), (1096, 555))(X) + 3; t = np.clip((yy - a) / (c - a), 0, 1); fald = G(toma(X, a + t * (b - a - 5), liso))
im = pon(im, fald, pol([(562, 400), (1140, 446), (1140, 562), (1096, 557), (592, 533), (562, 533)], .8))
refl = lambda y, lo, hi: lo + np.abs((y - lo) % (2 * (hi - lo)) - (hi - lo)) * -1 + (hi - lo)
xl = np.interp(yy, [505, 1040], [1131, 1146]).astype(np.float32); t = np.clip((X - 1096) / 85, 0, 1); cort = toma(xl + 5 + t * (1180 - xl - 5), np.where(yy > 1005, 2010 - yy, np.maximum(yy, 470)), liso); cort = G(cort * (1 - .72 * np.clip((yy - 960) / 40, 0, 1))[..., None]); som = (1 - .55 * np.exp(-np.clip(X - 1096, 0, 200) / 9))[..., None]
im = pon(im, cort * som, pol([(1097, 545), (1140, 500), (1181, 500), (1181, 1052), (1097, 1058)], .8))
t = np.clip((592 - X) / 47, 0, 1); izq = toma(1150 + t * 26, np.where(yy > 1005, 2010 - yy, np.maximum(yy, 470)), liso) * .5; izq = G(izq * (1 - .6 * np.clip((yy - 960) / 40, 0, 1))[..., None]); izq *= (1 - .5 * np.exp(-np.clip(592 - X, 0, 200) / 9))[..., None]
im = pon(im, izq, pol([(546, 392), (570, 396), (570, 470), (592, 531), (591, 1099), (546, 1099)], .8))

for x, y in ((1131, 433), (1177, 451), (1154, 460), (1178, 479)): im = pon(im, cv2.GaussianBlur(cv2.medianBlur(np.clip(im, 0, 255).astype(np.uint8), 15), (0, 0), 1).astype(np.float32), pol([(x - 9, y - 9), (x + 9, y - 9), (x + 9, y + 9), (x - 9, y + 9)], 2) * (X < 1181))

# ——— 2. Adentro, el muro donde estaba el hule: tramos limpios del mismo muro, con su perspectiva
alto = lambda x: 1 - K * (x - 150)
def tramo(xs): return toma(xs, HZ + (yy - HZ) * alto(xs) / alto(X), base)
espejo = lambda c, s: c + (c - X) * s
lar1, lar2 = 193 + .093 * (X - 25), 229 + .109 * (X - 335)   # filo de arriba del larguero en cada tramo
cen = tramo(espejo(436, .86)); m = pol([(436, 180), (500, 180), (500, 300), (552, 300), (552, 1140), (436, 1140)], 1.6); im = pon(im, cen, m * (yy > lar2))
m = pol([(430, 150), (500, 150), (500, 262), (430, 262)], .8) * np.clip((yy - 176) / 14, 0, 1) * (yy <= lar2) * np.clip((X - 430) / 10, 0, 1); im = pon(im, toma(X, yy - 58, base), m)
izm = tramo(espejo(170, .54)); m = pol([(-5, 120), (172, 120), (172, 1190), (-5, 1190)], 1.4); im = pon(im, izm, m * (yy > lar1))
m = np.clip((yy - 134) / 12, 0, 1) * (yy <= lar1) * np.clip((186 - X) / 14, 0, 1); im = pon(im, toma(X, yy - 58, base), m)
zona = lambda q, s: pol(q, s)[..., None]
def limpia(im, x0, x1, xa, xb, sube, y1):   # x0–x1: tramo limpio; xa–xb: lo que se empareja
    B = cv2.GaussianBlur(im, (0, 0), sigmaX=15, sigmaY=.1); xm = (x0 + x1) / 2; L = im[:, x0:x1].mean(1, keepdims=True).astype(np.float32); ren = (HZ + (yy - HZ) * alto(xm) / alto(X)).astype(np.float32); T = cv2.remap(np.concatenate([L, L], 1), np.zeros_like(X), ren, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    k = cv2.GaussianBlur(np.clip(T / np.maximum(B, 1), .45, 2.2), (0, 0), 2.2); p = (np.clip((X - xa) / 24, 0, 1) * (X < xb) if xa > x0 else np.clip((xb - X) / 24, 0, 1)) * (yy > sube) * (yy < y1); return im * (1 + (k - 1) * p[..., None])
im = limpia(im, 345, 392, 392, 546, lar2 + 44, 1120); im = limpia(im, 190, 255, -9, 190, lar1 + 44, 1160)
im = pon(im, base.astype(np.float32), pol([(1281, 960), (1310, 960), (1310, 1020), (1281, 1020)], 1))
q = toma(338 + (X - 1199) * 1.08, HZ + (yy + np.interp(yy, [600, 830, 1060], [-2, 4, 4]).astype(np.float32) - HZ) * alto(338 + (X - 1199) * 1.08) / alto(X), base); g = cv2.GaussianBlur(F[:, 1308:1340].mean(1, keepdims=True), (1, 61), 0) / np.maximum(cv2.GaussianBlur(q[:, 1215:1270].mean(1, keepdims=True), (1, 61), 0), 1); mq = pol([(1199, 288), (1300, 297), (1300, 1068), (1199, 1068)], .8) * np.clip((1289 - X) / 8, 0, 1); im = pon(im, q * np.clip(g, .75, 1.35), mq)
orilla = 208 + .112 * (X - 455); m = pol([(500, 120), (1300, 200), (1300, 345), (500, 262)], .8) * np.clip((yy - orilla + 52) / 48, 0, 1) * np.clip((1289 - X) / 8, 0, 1); m = m * m * (3 - 2 * m); im = pon(im, toma(X, yy - 60, base), m)

# ——— 3. La cortina, enrollada arriba del claro, con sus ménsulas, y las guías a los lados
BL = F[500:560, 285:320].mean((0, 1))
def cilindro(im, x0, x1, ar, ab, luz):   # rollo de duelas
    A, B = ar(X), ab(X); v = np.clip((yy - A) / (B - A), 0, 1); th = np.arcsin(np.clip(v * 2 - 1, -1, 1)); n = 11; f = (th / np.pi + .5) * n; r = f - np.floor(f); fino = np.clip(np.cos(th) * 2.6 - .5, 0, 1); sh = .30 + .62 * np.clip(np.cos(th + .62), 0, 1) ** .9 + .10 * np.clip(np.cos(th + .95), 0, 1) ** 14
    ranura = np.clip(1 - np.abs(r - .06) / .10, 0, 1) * .42 + np.clip(1 - np.abs(r - .20) / .10, 0, 1) * -.10; s = sh * (1 - ranura * fino) * luz(X); capa = G(BL * s[..., None]); m = pol([(x0, ar(x0)), (x1, ar(x1)), (x1, ab(x1)), (x0, ab(x0))], .7); return pon(im, capa, m)
def sombra(im, q, s, k, dx=0, dy=0): m = pol([(x + dx, y + dy) for x, y in q], 0); m = cv2.GaussianBlur(m, (0, 0), s) * k; return im * (1 - m[..., None])
ar, ab = lin((520, 246), (1226, 322)), lin((520, 377), (1226, 434)); caja = lambda x0, x1, u, w: [(x0, float(ar(x0)) - u), (x1, float(ar(x1)) - u), (x1, float(ab(x1)) + w), (x0, float(ab(x0)) + w)]
im = sombra(im, caja(512, 1232, -10, 26), 20, .55, 0, 14); im = sombra(im, caja(500, 1236, 0, 0), 9, .35, 0, 6)
def guia(im, x0, x1, y0, y1, luz):   # canal de lámina: dos aristas y el fondo en sombra
    u = (X - x0) / (x1 - x0); s = np.interp(u, [0, .10, .16, .30, .36, .62, .70, .84, .92, 1], [.55, .92, .98, .95, .62, .58, .90, .97, .86, .50]).astype(np.float32); v = np.clip((yy - y0) / 130, 0, 1); s = s * (.45 + .55 * v) * luz; m = pol([(x0, y0), (x1, y0), (x1, y1 - (x1 - x0) * .10), (x0, y1)], .7); return pon(sombra(im, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], 7, .38, -3, 0), G(BL * s[..., None]), m)
im = guia(im, 527, 553, 372, 1112, .80); im = guia(im, 1198, 1219, 428, 1062, .84)
luz = lambda x: np.interp(x, [520, 700, 1000, 1226], [.74, .90, .98, .90]).astype(np.float32)
im = cilindro(im, 520, 1226, ar, ab, luz)
for x0, x1, L in ((508, 524, .70), (1220, 1234, .80)): q = caja(x0, x1, 5, 5); im = pon(sombra(im, q, 5, .35, 2, 4), BL * L * np.interp(yy, [float(ar(x0)), float(ab(x0))], [1.05, .72])[..., None].astype(np.float32), pol(q, .7))
# el otro andén, a la izquierda: se asoman su guía y la ménsula de su cortina
im = guia(im, -6, 17, 296, 1186, .62); q = [(-9, 178), (22, 181), (22, 306), (-9, 304)]; im = pon(sombra(im, q, 8, .4, 4, 8), BL * .56 * np.interp(yy, [178, 306], [1.05, .72])[..., None].astype(np.float32), pol(q, .7))

# ——— 4. Las defensas amarillas se quedan, delante de las guías
for q in ([(517, 979), (539, 979), (539, 1126), (516, 1129)], [(1221, 935), (1235, 935), (1234, 1056), (1222, 1058)], [(19, 1004), (47, 1004), (48, 1163), (19, 1166)]): im = pon(sombra(im, q, 6, .45, 3, 2), F * 1.12, pol(q, .7))
# ——— 5. Ya no entra el rayo de luz por el hueco: su reflejo en el piso se apaga
m = cv2.GaussianBlur(pol([(540, 1108), (622, 1106), (632, 1240), (622, 1390), (600, 1480), (540, 1480), (524, 1330), (528, 1170)], 0), (0, 0), 11)[..., None]; B = cv2.GaussianBlur(im, (0, 0), sigmaX=5, sigmaY=18)
sua = lambda q: cv2.GaussianBlur(np.repeat(q, 3, 1), (0, 0), sigmaX=.1, sigmaY=20)[:, :1]; Li, Ld = sua(im[:, 470:515].mean(1, keepdims=True).astype(np.float32)), sua(im[:, 660:720].mean(1, keepdims=True).astype(np.float32)); u = np.clip((X - 520) / 170, 0, 1)[..., None] * np.clip((yy - 1290) / 90, 0, 1)[..., None]; T = Li * (1 + .22 * np.clip((X - 530) / 90, 0, 1))[..., None] * (1 - u) + Ld * u; im = im * (1 + (np.clip(T / np.maximum(B, 1), .3, 1.25) - 1) * m)
cv2.imwrite(sys.argv[2], np.clip(im, 0, 255).astype(np.uint8))
