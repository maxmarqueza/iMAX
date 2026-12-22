# De las placas (EXR) a lo que carga la página: luces en imágenes ligeras, profundidad e identidad en un solo archivo, y el plano a línea.
# Blender -b --factory-startup -P codifica.py -- <carpeta de EXR> <carpeta de salida> <d|m>        d = computadora · m = celular
import sys, os, json, gzip, struct, subprocess, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, OpenImageIO as oi
ent, sal, eq = sys.argv[sys.argv.index("--") + 1:][:3]; os.makedirs(sal, exist_ok=True); FF = os.path.expanduser("~/.local/bin/ffmpeg"); FF = FF if os.path.exists(FF) else "ffmpeg"; TMP = ent + "/tmp"; os.makedirs(TMP, exist_ok=True)
IZQ, DER, ARR, ABA = .25, .10, .02, .04; KW, KH = 1 + IZQ + DER, 1 + ARR + ABA
K = dict(cielo=.5, sol=1.0, luces=1.0, todo=1.0)
def lee(r, canales=None):
    i = oi.ImageInput.open(r); out = {}; k = 0
    while i.seek_subimage(k, 0): s = i.spec(); d = np.array(i.read_image(oi.FLOAT), np.float32).reshape(s.height, s.width, -1); out.update({n: d[..., q] for q, n in enumerate(s.channelnames)}); k += 1
    return out
def rgb(r): d = lee(r); q = {k.split(".")[-1]: v for k, v in d.items()}; return np.stack([q["R"], q["G"], q["B"]], -1)
def a_png(a, ruta): h, w = a.shape[:2]; n = 1 if a.ndim == 2 else a.shape[2]; o = oi.ImageOutput.create(ruta); o.open(ruta, oi.ImageSpec(w, h, n, oi.UINT8)); o.write_image(np.ascontiguousarray(a.reshape(h, w, n))); o.close()
def escala(a, w, h):
    if a.shape[1] == w and a.shape[0] == h: return a
    b = oi.ImageBuf(oi.ImageSpec(a.shape[1], a.shape[0], 1 if a.ndim == 2 else a.shape[2], oi.FLOAT)); b.set_pixels(oi.ROI(), np.ascontiguousarray(a.reshape(a.shape[0], a.shape[1], -1), np.float32)); r = oi.ImageBufAlgo.resize(b, "lanczos3" if w < a.shape[1] else "cubic", 0, oi.ROI(0, w, 0, h, 0, 1, 0, b.nchannels)); q = np.array(r.get_pixels(oi.FLOAT)).reshape(h, w, -1); return q[..., 0] if a.ndim == 2 else q
def brillo(a):                                                              # halo de las lámparas: lo que pasa de 3 se derrama en tres tamaños
    f = np.maximum(a - 3.0, 0); f = np.minimum(f, 60); h, w = a.shape[:2]; o = a.copy(); b = w / 3456
    for r, p in ((5, .020), (18, .010), (60, .0045)):
        r = max(1.0, r * b); q = max(1, int(r / 3)); s = escala(f, max(1, w // q), max(1, h // q)); s = np.maximum(s, 0); ib = oi.ImageBuf(oi.ImageSpec(s.shape[1], s.shape[0], 3, oi.FLOAT)); ib.set_pixels(oi.ROI(), np.ascontiguousarray(s, np.float32)); n = int(2 * round(2.6 * r / q) + 1); k = oi.ImageBufAlgo.make_kernel("gaussian", n, n); g = np.array(oi.ImageBufAlgo.convolve(ib, k).get_pixels(oi.FLOAT)).reshape(s.shape); o += np.maximum(escala(g, w, h), 0) * p * 10
    return o
RECORTE = {"d": (0, 1), "m": (round((.13 + IZQ) / KW * 1152) / 1152, round((.90 + IZQ) / KW * 1152) / 1152)}[eq]; ESC = {"d": 1.0, "m": .80}[eq]                     # el celular usa la parte central y menos puntos
def corta(a, c): h, w = a.shape[:2]; return a[round(c[1] * h):round(c[3] * h), round(c[0] * w):round(c[2] * w)]
def guarda(nombre, a, k, c, esc, q):
    h0, w0 = a.shape[:2]; x0, x1, y0, y1 = round(c[0] * w0), round(c[2] * w0), round(c[1] * h0), round(c[3] * h0); a = a[y0:y1, x0:x1]; e = np.sqrt(np.maximum(a, 0) / (np.maximum(a, 0) + k)); h, w = 2 * round(a.shape[0] * esc / 2), 2 * round(a.shape[1] * esc / 2); e = np.clip(escala(e, w, h), 0, 1); p = f"{TMP}/{eq}-{nombre}.png"; a_png((e * 255 + .5).astype(np.uint8), p)
    s = f"{sal}/{nombre}-{eq}"; subprocess.run([FF, "-y", "-loglevel", "error", "-i", p, "-c:v", "libwebp", "-quality", str(q), "-compression_level", "6", "-preset", "photo", s + ".webp"], check=True)
    subprocess.run([FF, "-y", "-loglevel", "error", "-i", p, "-c:v", "libsvtav1", "-crf", str(round(63 - q * .52)), "-preset", "4", "-pix_fmt", "yuv420p10le", "-frames:v", "1", "-f", "avif", s + ".avif"], check=True)
    print("IMG", nombre, w, h, os.path.getsize(s + ".webp") // 1024, os.path.getsize(s + ".avif") // 1024, "KB", flush=True)

# ---------------- identidad y profundidad
def ids(pl): d = lee(f"{ent}/{pl}_ids.exr"); g = lambda n: next(v for k, v in d.items() if k.endswith(n)); return np.round(g("Object Index.X")).astype(np.int32), np.stack([g("Position.X"), g("Position.Y"), g("Position.Z")], -1), np.stack([g("Normal.X"), g("Normal.Y"), g("Normal.Z")], -1)
import bpy, render; bpy.ops.wm.read_factory_settings(use_empty=True); import luz; luz.preparar(3456, round(3456 / render.ASP)); cam = render.camara_placa(); bpy.context.view_layer.update(); C0 = np.array(cam.matrix_world.translation); F = -np.array(cam.matrix_world.to_3x3().col[2])
WM = 1 / 24.0                                                                  # 1/z más grande que se guarda (lo más cercano: 24 m)
def inversa(P): z = (P - C0) @ F; return np.where(z > 1, 1 / np.maximum(z, 1), 0)
def comprime(nombre, idn, w, partes):
    """Cada identidad plana se guarda como un plano (1/z cambia parejo en la imagen) y solo se anota lo que se sale de él"""
    idn, w = np.ascontiguousarray(idn), np.ascontiguousarray(w); h, a = idn.shape; q = np.clip(np.round(w / WM * 65535), 0, 65535).astype(np.int64); Y, X = np.mgrid[0:h, 0:a]; plano = {}; res = np.zeros_like(q); usa = np.zeros(idn.shape, bool); f = idn.ravel(); orden = np.argsort(f, kind="stable"); fo = f[orden]; cor = np.flatnonzero(np.diff(fo)) + 1; ini = np.concatenate([[0], cor]); fin = np.concatenate([cor, [len(fo)]])
    for s, e in zip(ini, fin):
        k = int(fo[s]); ii = orden[s:e]
        if e - s < 24: continue
        x, y, v = X.ravel()[ii].astype(float), Y.ravel()[ii].astype(float), q.ravel()[ii].astype(float); sel = np.linspace(0, len(ii) - 1, min(len(ii), 6000)).astype(int); A = np.stack([np.ones(len(sel)), x[sel], y[sel]], 1); b = v[sel]; m = np.ones(len(sel), bool); c = None
        for _ in range(9):
            if m.sum() < 12: break
            c = np.linalg.lstsq(A[m], b[m], rcond=None)[0]; r = np.abs(A @ c - b); t = max(np.quantile(r[m], .72) * 1.6, 3.0); m = r < t
        if c is None: continue
        c = np.array(c, np.float32).astype(np.float64); p = np.floor(c[0] + c[1] * x + c[2] * y + .5); z = 1 / np.maximum(v / 65535 * WM, 1e-6); tol = .11 / (z * z) / WM * 65535 * .8 + 1.5; ok = np.abs(p - v) < tol
        if ok.mean() < .25: continue
        plano[k] = c; usa.ravel()[ii] = True; res.ravel()[ii] = np.where(ok, 0, v - p)
    # lo que no es plano: se predice con sus vecinos
    P = np.zeros_like(q); P[1:, 1:] = q[1:, :-1] + q[:-1, 1:] - q[:-1, :-1]; P[0, 1:] = q[0, :-1]; P[1:, 0] = q[:-1, 0]; qq = (q // 8) * 8                                      # 13 bits bastan (≈1.5 cm)
    V = np.where(usa, 0, qq); L = np.zeros_like(V); L[:, 1:] = V[:, :-1]; T_ = np.zeros_like(V); T_[1:] = V[:-1]; usaL = np.zeros_like(usa); usaL[:, 1:] = usa[:, :-1]; r2 = np.where(usa, np.where(res == 0, 0, np.sign(res) * np.maximum(1, np.abs(res) // 8)), (V - L) // 8); r2 = ((r2 + 32768) % 65536 - 32768); zz = np.where(r2 >= 0, r2 * 2, -r2 * 2 - 1).astype(np.uint32); zz = np.minimum(zz, 65535).astype(np.uint16)
    ks = sorted(plano); r3 = np.where(zz & 1, -((zz.astype(np.int64) + 1) // 2), zz.astype(np.int64) // 2); pl_ = np.zeros_like(q)
    for k in ks: m = idn == k; pl_[m] = np.floor(plano[k][0] + plano[k][1] * X[m] + plano[k][2] * Y[m] + .5)
    A_ = np.where(usa, 0, r3 * 8); A_ = np.cumsum(A_, 1); base_ = np.maximum.accumulate(np.where(usa, np.arange(a), -1), 1); corte = np.where(base_ >= 0, np.take_along_axis(A_, np.maximum(base_, 0), 1), 0); vuelta = np.where(usa, pl_ + r3 * 8, A_ - corte) & 65535; ze = lambda v: 1 / np.maximum(v / 65535 * WM, 1 / 1400); er = np.abs(ze(vuelta) - ze(q))[q > 300]; print("ERROR", nombre, "m: medio", round(float(er.mean()), 4), "p99", round(float(np.quantile(er, .99)), 3), "p99.9", round(float(np.quantile(er, .999)), 3), "máx", round(float(er.max()), 2))
    partes.append((nombre, dict(w=a, h=h, planos=len(ks)), [np.array(ks, np.uint16).tobytes(), np.array([plano[k] for k in ks], np.float32).tobytes(), idn.astype(np.uint16).tobytes(), (zz >> 8).astype(np.uint8).tobytes(), (zz & 255).astype(np.uint8).tobytes()])); print("DATOS", nombre, a, h, "planos", len(ks), "sin plano", round(100 * (~usa).mean(), 1), "%", "fuera", round(100 * (usa & (res != 0)).mean(), 1), "%", [len(gzip.compress(x, 9)) // 1024 for x in partes[-1][2]], "KB", flush=True)
def cierra(w, n=4):
    """Rendijas de hasta tres puntos entre dos cosas que están a la misma distancia (bajante y columna, barras de una armadura): se mueven con ellas al correr la cámara"""
    o = w.copy()
    for e in (0, 1): d = np.max([np.roll(w, k, e) for k in range(n)], 0); o = np.maximum(o, np.min([np.roll(d, -k, e) for k in range(n)], 0))
    print("CIERRA", round(100 * float((o > w * 1.01).mean()), 2), "%"); return o
def cerca(a, w, h): Y = ((np.arange(h) + .5) * a.shape[0] / h).astype(int); X = ((np.arange(w) + .5) * a.shape[1] / w).astype(int); return np.ascontiguousarray(a[Y][:, X])
def tapa(ids_): return (ids_ > 0) & (ids_ < 2000)
que = sys.argv[sys.argv.index("--") + 4].split(",") if len(sys.argv) > sys.argv.index("--") + 4 else ["img", "datos", "plano"]
def islas(m, corto):
    """Manchas sueltas de la máscara con menos de `corto` puntos"""
    d = np.diff(np.pad(m, ((0, 0), (1, 1))).astype(np.int8), axis=1); f0, a = np.where(d == 1); _, b = np.where(d == -1); n = len(a); p = list(range(n)); ini = np.searchsorted(f0, np.arange(m.shape[0] + 1))
    def r(i):
        while p[i] != i: p[i] = p[p[i]]; i = p[i]
        return i
    for y in range(1, m.shape[0]):
        i, j = ini[y - 1], ini[y]
        while i < ini[y] and j < ini[y + 1]:
            if a[i] <= b[j] and a[j] <= b[i]: p[r(i)] = r(j)
            if b[i] < b[j]: i += 1
            else: j += 1
    q = np.array([r(i) for i in range(n)]); t = np.bincount(q, weights=b - a, minlength=n); o = np.zeros_like(m)
    for i in np.flatnonzero(t[q] < corto): o[f0[i], a[i]:b[i]] = True
    return o
def limpia(i, p, hojas=720, n=1335):
    """Puntitos del canalón que asoman entre las ondas de la lámina: pasan a ser de la lámina, para que se abran con ella. Copas detrás de la nave: como las naves vecinas"""
    i = i.copy(); s = islas((i > hojas) & (i <= n), 170); print("PUNTITOS", int(s.sum())); g = (i >= 805) & (i <= 884); e = g.copy()          # el canalón que solo asoma como una rayita entre láminas también se va con ellas
    for dy, dx in ((1, 0), (0, 1), (-1, 0), (0, -1)):
        for r in (1, 2, 3): e &= np.roll(g, (dy * r, dx * r), (0, 1))
    d = e.copy()
    for _ in range(4):
        for dy, dx in ((1, 0), (0, 1), (-1, 0), (0, -1)): d |= np.roll(d, (dy, dx), (0, 1))
    s |= g & ~d; print("RAYITAS", int((g & ~d).sum()), "de", int(g.sum()))
    for _ in range(9):
        for dy, dx in ((1, 0), (0, 1), (-1, 0), (0, -1)): v = np.roll(i, (dy, dx), (0, 1)); k = s & (v > 0) & (v <= hojas); i[k] = v[k]; s &= ~k
    a = (i >= 3400) & (i < 3500); c = islas(a, 9000);
    c &= (p[..., 0] > 0) & (p[..., 1] > 42.4); print("COPAS", int(c.sum())); i[c] = 4001; v = c.copy()
    for _ in range(2):
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)): v |= np.roll(v, (dy, dx), (0, 1))
    i[v & ((i == 0) | (i >= 4000))] = 4001; return i
def rendijas(i, p, n=1335, corto=160):
    """Huecos de uno o dos puntos entre dos piezas por donde se cuela el piso o lo de adentro: se cierran con la pieza de junto. Devuelve la mancha para remendar también el color"""
    m = (i >= 3100) & (i < 3400); pie = (i > 0) & (i <= n); H_, W_ = i.shape; d = np.diff(np.pad(m, ((0, 0), (1, 1))).astype(np.int8), axis=1); f0, a = np.where(d == 1); _, b = np.where(d == -1); q = list(range(len(a))); ini = np.searchsorted(f0, np.arange(H_ + 1))
    def r(k):
        while q[k] != k: q[k] = q[q[k]]; k = q[k]
        return k
    for y in range(1, H_):
        u, v = ini[y - 1], ini[y]
        while u < ini[y] and v < ini[y + 1]:
            if a[u] <= b[v] and a[v] <= b[u]: q[r(u)] = r(v)
            if b[u] < b[v]: u += 1
            else: v += 1
    q = np.array([r(k) for k in range(len(a))]); tam = np.bincount(q, weights=b - a, minlength=len(a)); cs = lambda z: np.cumsum(np.pad(z, ((0, 0), (1, 0))).astype(np.int32), 1); cp, cm = cs(pie), cs(m); up, dn = np.maximum(f0 - 1, 0), np.minimum(f0 + 1, H_ - 1)
    e = lambda c, y: c[y, b] - c[y, a]; pz = e(cp, up) + e(cp, dn) + pie[f0, np.maximum(a - 1, 0)] + pie[f0, np.minimum(b, W_ - 1)]; pe = 2 * (b - a) - e(cm, up) - e(cm, dn) + 2; sp, st = np.bincount(q, weights=pz, minlength=len(a)), np.bincount(q, weights=pe, minlength=len(a)); o = np.zeros_like(m)
    for k in np.flatnonzero((tam[q] < corto) & (sp[q] > .8 * st[q])): o[f0[k], a[k]:b[k]] = True
    i, p, s = i.copy(), p.copy(), o.copy()
    for _ in range(12):
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)): v = np.roll(i, (dy, dx), (0, 1)); k = s & (v > 0) & (v <= n); i[k] = v[k]; p[k] = np.roll(p, (dy, dx), (0, 1))[k]; s &= ~k
    print("RENDIJAS", int(o.sum())); return i, p, o
def remienda(a, m):
    """Rellena la mancha (y un punto alrededor) con el color de junto"""
    if m.shape != a.shape[:2]: y, x = np.where(m); m = np.zeros(a.shape[:2], bool); m[y * a.shape[0] // H, x * a.shape[1] // W] = True      # placas de menos tamaño
    g = m.copy()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)): g |= np.roll(m, (dy, dx), (0, 1))
    a = a.copy(); ys, xs = np.where(g); H_, W_ = g.shape; g = g.copy()
    while len(ys):
        so, no = np.zeros((len(ys), 3), np.float32), np.zeros(len(ys), np.float32)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1): y, x = np.clip(ys + dy, 0, H_ - 1), np.clip(xs + dx, 0, W_ - 1); v = ~g[y, x]; so[v] += a[y, x][v]; no += v
        k = no > 0
        if not k.any(): break
        a[ys[k], xs[k]] = so[k] / no[k][:, None]; g[ys[k], xs[k]] = False; ys, xs = ys[~k], xs[~k]
    return a
iC, pC, nC = ids("C"); iC, pC, hC = rendijas(iC, pC); iC = limpia(iC, pC); iO, pO, nO = ids("O"); iO, pO, hO = rendijas(iO, pO); H, W = iC.shape; info = None; bx = (RECORTE[0], 0, RECORTE[1], 1)
# recorte de la nave: donde el techo tapa (O) y donde hay piezas (M)
te = tapa(iC); ys, xs = np.where(te); cN = (max(bx[0], xs.min() / W - .012), max(0, ys.min() / H - .02), min(bx[2], (xs.max() + 1) / W + .012), min(1, (ys.max() + 1) / H + .02)); hoja = (iC >= 1) & (iC <= 720 + 420); ys, xs = np.where(hoja); cT = (max(bx[0], xs.min() / W - .008), max(0, ys.min() / H - .012), min(bx[2], (xs.max() + 1) / W + .008), min(1, (ys.max() + 1) / H + .012)); 
def enc(c, h): y0, y1 = int(c[1] * h), int(np.ceil(c[3] * h)); y1 += (y1 - y0) % 2; return (float(np.floor(c[0] * 576) / 576), y0 / h, float(np.ceil(c[2] * 576) / 576), y1 / h)      # medidas pares para los dos tamaños
cN, cT = enc(cN, 1131), enc(cT, H); print("RECORTES", [round(x, 3) for x in cN], [round(x, 3) for x in cT])
if "img" in que:
    LIS = (("C", "cielo", bx, 1, 90), ("C", "sol", bx, 1, 90), ("C", "luces", bx, 1, 86), ("O", "cielo", cT, 1, 88), ("O", "sol", cT, 1, 88), ("O", "luces", cT, 1, 84), ("G", "cielo", bx, 1, 74), ("G", "sol", bx, 1, 74), ("T", "todo", bx, 1, 76), ("M", "cielo", cN, 1, 74), ("M", "sol", cN, 1, 74))
    for pl, lz, c, e, q in [x for x in LIS if len(sys.argv) <= sys.argv.index("--") + 5 or x[0] in sys.argv[-1]]:                        # último dato: qué placas (COGTM)
        r = f"{ent}/{pl}_{lz}.exr"; a = rgb(f"{ent}/T_cielo.exr") + rgb(f"{ent}/T_sol.exr") if lz == "todo" else rgb(r); a = remienda(a, hO if pl == "O" else hC) if pl in "COM" else a; a = brillo(a) if lz == "luces" else a; guarda(f"{pl.lower()}-{lz}", a, K[lz], c, ESC, q)
if "datos" in que:
    P = []; w, h = round((bx[2] - bx[0]) * W * ESC), round(H * ESC); comprime("C", cerca(corta(iC, bx), w, h), cerca(corta(cierra(np.where(iC > 0, inversa(pC), 0)), bx), w, h), P); a = corta(iO, cT); w, h = round(a.shape[1] * ESC), round(a.shape[0] * ESC); comprime("O", cerca(a, w, h), cerca(corta(cierra(np.where(iO > 0, inversa(pO), 0)), cT), w, h), P)
    cab = {n: dict(i, tam=[len(x) for x in q]) for n, i, q in P}; cab.update(wm=WM, caja=dict(C=bx, O=cT, M=cN)); j = json.dumps(cab).encode(); j += b" " * (-len(j) % 4); z = gzip.compress(struct.pack("<I", len(j)) + j + b"".join(x for _, _, q in P for x in q), 9); open(f"{sal}/datos-{eq}.bin", "wb").write(z); print("DATOS total", len(z) // 1024, "KB")
if "plano" in que:                                                             # plano a línea: orillas de cada pieza, de cada quiebre y de cada silueta
    w = inversa(pC); g = (iC < 3900) | (iC >= 4000); L = np.zeros((H, W), np.float32)
    def sig(a, dy, dx): return np.roll(a, (dy, dx), (0, 1))
    clase = np.where(iC >= 3400, iC, np.where(iC >= 3000, 3000, iC))
    for dy, dx in ((1, 0), (0, 1)):
        ib = sig(clase, dy, dx); wb = sig(w, dy, dx); nb = sig(nC, dy, dx); wc = sig(w, -dy, -dx); di = clase != ib; dn = (nC * nb).sum(-1) < .82; z = 1 / np.maximum(w, 1e-4); dobla = np.abs(2 * w - wb - wc) * z; salto = dobla > .012; dn &= dobla > 6e-5; hojas = tapa(iC) & tapa(ib)
        f = np.where(di, np.where(hojas, .42, .95), 0); f = np.maximum(f, np.where(salto, .95, 0)); f = np.maximum(f, np.where(dn & ~hojas & (clase == ib), .55, 0)); ar = ((iC >= 3400) & (iC < 3500)) | ((ib >= 3400) & (ib < 3500)) | (iC == 3600) | (ib == 3600); f = np.where(ar, np.where(di, .55, .10 * salto), f); f = np.where((iC >= 4000) & (ib >= 4000), f * .5, f); L = np.maximum(L, f)
    L[:2] = L[-2:] = 0; L[:, :2] = L[:, -2:] = 0; e = {"d": .66, "m": .60}[eq]; a = corta(L, bx); w2, h2 = 2 * round(a.shape[1] * e / 2), 2 * round(a.shape[0] * e / 2); a = np.clip(escala(a, w2, h2) * 1.25, 0, 1); p = f"{TMP}/{eq}-plano.png"; a_png((a * 255 + .5).astype(np.uint8), p); s = f"{sal}/plano-{eq}"
    subprocess.run([FF, "-y", "-loglevel", "error", "-i", p, "-c:v", "libwebp", "-quality", "62", "-compression_level", "6", "-preset", "drawing", s + ".webp"], check=True); subprocess.run([FF, "-y", "-loglevel", "error", "-i", p, "-c:v", "libsvtav1", "-crf", "36", "-preset", "4", "-pix_fmt", "yuv420p10le", "-frames:v", "1", "-f", "avif", s + ".avif"], check=True); print("PLANO", w2, h2, os.path.getsize(s + ".webp") // 1024, os.path.getsize(s + ".avif") // 1024, "KB")
