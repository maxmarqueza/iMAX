# Convierte las placas del parque (parque_placas.py) y sus cantos (parque_lineas.py) en partículas: lugar en metros, radio, estado y tipo de cada una.
# <python de Blender> parque_puntos.py <carpeta, ruta completa> <separación en px de diseño> <salida.npz> [imagen]
# Estados: 0 siempre está · 1 se quita al abrir la nave · 2 aparece al abrirla · 3 se quita al terminar la obra · 4 aparece al terminarla (ahora: 3 y 4 son la nave en obra) · 5 se quita en los dos casos
# Tipos:   0 superficie · 1 follaje · 2 línea · 3 retícula del terreno · 4 punteado (pasto, gente) · 5 letreros y franjas azules
import numpy as np, OpenImageIO as oi, ctypes, gzip, json, os, sys, time, subprocess
AQUI = os.path.dirname(os.path.abspath(__file__)); f32 = np.float32

# ------------------------------------------------------------------ herramientas
def lib(sal):
    so = sal + "/puntos.so"
    if not os.path.exists(so) or os.path.getmtime(so) < os.path.getmtime(AQUI + "/puntos.c"): subprocess.run(["clang", "-O3", "-ffast-math", "-shared", "-o", so, AQUI + "/puntos.c"], check=True)
    return ctypes.CDLL(so)
def p_(a): return a.ctypes.data_as(ctypes.c_void_p)
def lee(r):
    i = oi.ImageInput.open(r); out = {}; k = 0
    while i.seek_subimage(k, 0): s = i.spec(); d = np.array(i.read_image(oi.FLOAT), f32).reshape(s.height, s.width, -1); out.update({n: d[..., q] for q, n in enumerate(s.channelnames)}); k += 1
    return out
def amplia(a, H, W):
    """La luz se calcula a menos tamaño que los datos: se interpola"""
    h, w = a.shape; y = (np.arange(H) + .5) * h / H - .5; x = (np.arange(W) + .5) * w / W - .5; j = np.clip(np.floor(y).astype(int), 0, h - 2); i = np.clip(np.floor(x).astype(int), 0, w - 2); v = np.clip(y - j, 0, 1).astype(f32)[:, None]; u = np.clip(x - i, 0, 1).astype(f32); f = a[j] * (1 - v) + a[j + 1] * v; return f[:, i] * (1 - u) + f[:, i + 1] * u
def guarda(a, r): h, w = a.shape[:2]; o = oi.ImageOutput.create(r); o.open(r, oi.ImageSpec(w, h, 3, oi.UINT8)); o.write_image(np.ascontiguousarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))); o.close()
def suave(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def difumina(a, r):
    n = int(np.ceil(2.5 * r)); k = np.exp(-.5 * (np.arange(-n, n + 1) / r) ** 2).astype(f32); k /= k.sum()
    for eje in (0, 1):
        o = np.zeros_like(a)
        for i, q in zip(range(-n, n + 1), k): o += q * np.roll(a, i, eje)
        a = o
    return a
def engorda(m, n=1):
    for _ in range(n): m = m | np.roll(m, 1, 0) | np.roll(m, -1, 0) | np.roll(m, 1, 1) | np.roll(m, -1, 1)
    return m
class Vista:
    """La cámara del encuadre: de metros a pixeles de diseño (1440 x 900) y a pixeles de la placa"""
    def __init__(s, J):
        c = J["cam"]; s.C = np.array(c["p"], f32); F = np.array(c["t"], float) - np.array(c["p"], float); F /= np.linalg.norm(F); R = np.cross(F, [0, 0, 1]); R /= np.linalg.norm(R); s.F, s.R, s.U = F.astype(f32), R.astype(f32), np.cross(R, F).astype(f32); s.f = c["lente"] / 36; s.sx, s.sy = c["sx"], c["sy"]; s.W, s.H = J["ancho"], J["alto"]; s.izq, s.der, s.arr, s.aba = J["margen"]; s.esc = s.W / (1440 * (1 + s.izq + s.der))
    def proy(s, P): d = P - s.C; w = d @ s.F; return ((d @ s.R) / w * s.f - s.sx + .5) * 1440, (.3125 - (d @ s.U) / w * s.f + s.sy) * 1440, w
    def placa(s, x, y): return (x + s.izq * 1440) * s.esc, (y + s.arr * 900) * s.esc
def tonos(J):
    """Por número de material: qué tan claro es y cuánta tinta propia lleva (de tintas.py)"""
    z = {}; exec("\n".join(q for q in open(AQUI + "/tintas.py").read().split("def liso")[0].splitlines() if not q.startswith(("import", "from"))), z); tono, base = np.full(400, .5, f32), np.zeros(400, f32); TT = {**z["TONO"], **z["HOJAS"], "vidrio": .05, "vidrio_claro": .1, "solar": .035, "logo": .03, "logo_b": .97}
    for k, i in J["materiales"].items(): tono[i] = TT.get(k, .5); base[i] = z["TINTA"].get(k, .3)
    return tono, base

# ------------------------------------------------------------------ de luz a tinta
CIL = np.array([(1e5, 1e5)], f32)                                  # tanques: la retícula va enrollada
def sombra(c, s, tono, N, sol):
    """Qué tan en sombra está: 0 = a pleno sol, 1 = lo más oscuro. Lo asoleado casi no lleva tinta; lo que está en sombra sí, y más donde el cielo no llega"""
    nl = N @ sol; asoleado = np.clip(s / (tono * np.maximum(nl, .12)), 0, 1) * suave(0, .12, nl); return asoleado * .15 * np.clip(1 - nl / .75, 0, 1) + (1 - asoleado) * (.28 + .62 * (1 - np.clip(c / tono, 0, 1)))
def lejania(w): return 1 - .42 * suave(290, 560, w)                             # lo del fondo se aclara, como en el aire
def orilla_parque(P):
    """La maqueta no termina en un corte: el jardín de afuera y las calles del fondo se deshacen en la retícula"""
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; f = np.where(x > -84.5, suave(-73.2, -68.2, y), 1) * (1 - suave(215, 300, y)) * (1 - suave(236, 300, x)); return np.where(z < .4, f, 1)
class Placa:
    def __init__(s, sal, estado, J, V):
        D = lee(f"{sal}/{estado}_ids.exr"); g = lambda n: next(v for k, v in D.items() if k.endswith(n)); s.J, s.V, s.estado = J, V, estado; W, H, E = V.W, V.H, V.esc
        s.P = P = np.stack([g("Position.X"), g("Position.Y"), g("Position.Z")], -1); s.N = N = np.stack([g("Normal.X"), g("Normal.Y"), g("Normal.Z")], -1); I = np.round(g("Object Index.X")).astype(np.int32); s.M = M = np.clip(np.round(g("Material Index.X")).astype(np.int32), 0, 399); s.clase, s.grupo = I % 10, I // 10; s.hay = hay = (np.abs(P).sum(-1) > 0) & (np.linalg.norm(N, axis=-1) > .5)
        c, l = (amplia(np.mean([v for k, v in lee(f"{sal}/{estado}_{q}.exr").items() if k.split(".")[-1] in "RGB"], 0).astype(f32), H, W) for q in ("cielo", "sol")); nm = J["materiales"]; tono, base = tonos(J); s.tm = tm = base[M]; to = np.maximum(tono[M], .02); az, el = np.radians(J["sol"]); sol = np.array((np.sin(az) * np.cos(el), np.cos(az) * np.cos(el), np.sin(el)), f32); luz = .42 * c + .95 * l
        T = tm + (1 - tm) * np.clip(sombra(c, l, to, N, sol), 0, .82); q = np.isin(s.clase, (3, 7)); T[q] = (tm + (1 - tm) * np.clip((1 - np.sqrt(np.clip(luz / to, 0, 1.15)) - .10) * 1.75, 0, .92))[q]; q = np.isin(M, [nm["vidrio"], nm["vidrio_claro"]]); T[q] = (tm - .55 * np.clip(luz, 0, 1))[q]
        for k in ("logo", "logo_b"):                                          # letreros: se lee la imagen del logo, sin sombras
            q = np.nonzero((M == nm[k]) & hay)
            if not len(q[0]): continue
            n = np.round(N[q] * 4).astype(int); kk = n @ (100, 10, 1) + s.grupo[q] * 10000
            for u in np.unique(kk): z = kk == u; L = luz[q[0][z], q[1][z]]; T[q[0][z], q[1][z]] = .95 * (1 - suave(.10, .80, L / max(1e-3, np.percentile(L, 97))))
        q = (s.grupo == 3) & (s.clase == 8); T[q] = np.where(N[..., 2] > .6, .0, np.where(np.abs(N[..., 1]) > .6, .16, .42) + .34 * (tm > .5))[q]          # lo guardado en la nave: un tono por cara, para que se lean los racks
        q = (P[..., 2] < .4) & (P[..., 0] > .3) & (P[..., 0] < 71.7) & (P[..., 1] > 14.2) & (P[..., 1] < 59.6) & (s.clase == 1); T[q] = np.maximum(T[q], .40)      # y el piso de los pasillos, más oscuro
        T[M == nm["muro_int"]] *= .42                                         # los muros por dentro, ligeros
        T[M == nm["letra"]] = 0                                               # las letras del muro son papel blanco
        T[~hay] = 0; s.T = difumina(T.astype(f32), .30 * E) * lejania((P - V.C) @ V.F) * orilla_parque(P); s.w = np.where(hay, (P - V.C) @ V.F, 1e5).astype(f32)
        s.letrero = np.isin(M, [nm[q] for q in ("azul_i", "piedra", "logo", "logo_b")]) & hay; s.cesped = np.isin(M, [nm["pasto"], nm["tierra"]]) & hay; s.libre = M == nm["estudio"]
        # orillas visibles: cambio de plano, de dirección o de material
        hoja = np.isin(s.clase, (3, 7)); B = np.zeros((H, W), np.uint8)
        for ax in (0, 1): P2, N2, h2, t2, hy, l2 = (np.roll(a, -1, ax) for a in (P, N, hoja, tm, hay, s.letrero)); B |= (((np.sum(N * N2, -1) < .90) | (np.abs(np.sum((P2 - P) * N, -1)) > .06) | (np.abs(t2 - tm) > .075)) & ~(hoja & h2) & ~(s.letrero & l2 & (np.sum(N * N2, -1) > .9)) | (hay != hy)).astype(np.uint8)
        s.B = B
def cambio(a, b):
    """Lo que se ve distinto entre dos estados: otra pieza u otra sombra"""
    d = b.hay & ((np.abs(a.P - b.P).max(-1) > .12) | (np.abs(difumina(a.T, 2) - difumina(b.T, 2)) > .09)); return engorda(d, 1)

# ------------------------------------------------------------------ de tinta a partículas
def piezas(ruta=AQUI + "/../parque/moviles.bin"):
    """Las partículas propias de cada vehículo (parque_moviles.py)"""
    b = gzip.decompress(open(ruta, "rb").read()); l = int.from_bytes(b[:4], "little"); j = json.loads(b[4:4 + l]); a = np.frombuffer(b, np.uint8, j["n"] * 16, 4 + l).reshape(16, -1).T.copy(); p = a[:, :6].copy().view("<i2").astype(f32) / 512
    return j["piezas"], p, a[:, 9].astype(f32) / 255, a[:, 10] & 3, a[:, 10] >> 2, a[:, 11] & 15, a[:, 11] >> 4, a[:, 12:16].copy().view("<u4")[:, 0]
def quietos(Q, fz, todo):
    """Autos estacionados y tráileres en andén: mismas partículas y mismo acomodo que los que circulan (moviles.js), con la luz de la placa"""
    V = Q.V; PZ, p, ink, cara, tipo, lu, lv, ve = piezas(); X, R, K = [np.zeros((0, 3), f32)], [np.zeros(0, f32)], [np.zeros(0, np.uint8)]; dd = 1.34 * fz; W, H = V.W, V.H; vec = [(0, 0), (1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)]
    for k, *m in Q.J["quietos"]:
        M = np.array(m, f32).reshape(3, 4); o = M[:, 3]; x, y, w = V.proy(o[None])
        if not (-V.izq * 1440 - 90 < x[0] < 1440 * (1 + V.der) + 90 and -140 < y[0] < 1100 and w[0] > 20): continue
        a, n = PZ[k]; q = slice(a, a + n); l = M[:, :3].T @ (V.C - o); t = int(np.arctan2(l[0], l[1]) / (2 * np.pi) % 1 * 32) % 32; xr, yu = (o - V.C) @ V.R / w[0], (o - V.C) @ V.U / w[0]; J = [np.array([(M[:, e] @ V.R - xr * (M[:, e] @ V.F)) / w[0], -(M[:, e] @ V.U - yu * (M[:, e] @ V.F)) / w[0]]) * V.f * 1440 for e in range(3)]; b = .13 if k in ("sedan", "suv", "pickup", "hatch") else .14; pm = V.f * 1440 / w[0]
        P = p[q] @ M[:, :3].T + o; x, y, w = V.proy(P); u, v = V.placa(x, y); i, j = np.floor(u).astype(int), np.floor(v).astype(int); ok = (i > 1) & (j > 1) & (i < W - 2) & (j < H - 2); i, j = np.clip(i, 2, W - 3), np.clip(j, 2, H - 3); ok &= ((ve[q] >> t) & 1 | (ve[q] >> (t + 1) % 32) & 1 | (ve[q] >> (t - 1) % 32) & 1) > 0
        ok &= todo[j, i] & (w < Q.w[j, i] + .40) & np.any([(Q.clase[j + g, i + f] == 9) & (np.abs(Q.w[j + g, i + f] - w) < .55) for f, g in vec], 0); T = np.max([np.where(Q.clase[j + g, i + f] == 9, Q.T[j + g, i + f], 0) for f, g in vec[:1]], 0); r = np.zeros(n, f32); T = np.where(T > 0, T, .3)
        for c, (e, f) in enumerate(((1, 2), (0, 2), (0, 1))):
            A, D = J[e], J[f]; la, ld = np.linalg.norm(A), np.linalg.norm(D); ar = abs(A[0] * D[1] - A[1] * D[0]); sn = np.sqrt(np.clip(ar / (la * ld), .10, 1)); zu, zv = max(0, np.log2(dd / (b * la * sn))), max(0, np.log2(dd / (b * ld * sn))); ku, kv = np.floor(zu), np.floor(zv); s = (tipo[q] == 0) & (cara[q] == c); ou, ov = 1 - suave(.25, .75, zu - ku), 1 - suave(.25, .75, zv - kv); pe = np.where(lu[q] > ku, 1, ou) * np.where(lv[q] > kv, 1, ov) * (lu[q] >= ku) * (lv[q] >= kv); aa = ar * b * b * 2 ** (ku + kv) * pe / ((1 + ou) * (1 + ov) * .25); rr = np.minimum(np.maximum(np.sqrt(T * aa / np.pi), .20 * np.sqrt(pe)), .485 * dd); r = np.where(s, np.where(pe > .03, rr, 0), r)
        z = max(0, np.floor(np.log2(1.28 * fz ** .5 / (.14 * pm)))); r = np.where((tipo[q] == 1) & (lu[q] >= z), .46 * np.clip(pm / 7.5, .4, 1.5) ** .4 * fz ** .5, r); r = np.where(tipo[q] == 2, .060 * pm * np.sqrt(ink[q]), r); r = r * np.sqrt(lejania(w)); s = ok & (r > .12); X.append(P[s].astype(f32)); R.append(r[s].astype(f32)); K.append(np.where(tipo[q][s] == 1, 2, 0).astype(np.uint8))
    return np.concatenate(X), np.concatenate(R), np.concatenate(K)
def particulas(Q, S, d, L, solo=None, quita=()):
    """solo: parte de la placa que interesa; quita: grupos cuyos cantos no están en este estado"""
    t0 = time.time(); V, J = Q.V, Q.J; W, H, E = V.W, V.H, V.esc; P, N, T, hay, clase = Q.P, Q.N, Q.T, Q.hay, Q.clase; fz = d / 2.1; X, R, K = [], [], []; todo = np.ones((H, W), bool) if solo is None else solo; dist = np.zeros((H, W), f32); L.distancia(p_(Q.B), W, H, p_(dist)); dist /= E; B2 = engorda(Q.B > 0, 2)
    def suma(x, r, k): X.append(x.astype(f32)); R.append(np.asarray(r, f32)); K.append(np.full(len(x), k, np.uint8))
    # ---- 1. líneas: cantos del modelo e hilos (postes, rejas, estructura, juntas)
    def muestrea(a, b, peso, fino, paso=.42):
        xa, ya, wa = V.proy(a); xb, yb, wb = V.proy(b); ok = (wa > 20) & (wb > 20) & (np.maximum(xa, xb) > -V.izq * 1440) & (np.minimum(xa, xb) < 1440 * (1 + V.der)) & (np.maximum(ya, yb) > -V.arr * 900) & (np.minimum(ya, yb) < 900 * (1 + V.aba)); lp = np.hypot(xb - xa, yb - ya); ok &= lp > (.8 if fino else 1.6); a, b, wa, wb, lp, peso = (q[ok] for q in (a, b, wa, wb, lp, peso)); o = np.argsort(-(peso * 100 + np.minimum(lp, 90)), kind="stable"); a, b, wa, wb, lp, peso = (q[o] for q in (a, b, wa, wb, lp, peso))
        n = np.ceil(lp / paso).astype(int) + 1; k = np.repeat(np.arange(len(n)), n); s = ((np.arange(n.sum()) - np.repeat(np.cumsum(n) - n, n)) / np.maximum(1, np.repeat(n - 1, n))).astype(f32); t = s / wb[k] / ((1 - s) / wa[k] + s / wb[k]); return a[k] + (b[k] - a[k]) * t[:, None], peso[k]
    def visibles(p, eps, canto):
        x, y, w = V.proy(p); u, v = V.placa(x, y); i, j = np.floor(u).astype(int), np.floor(v).astype(int); ok = (i >= 1) & (j >= 1) & (i < W - 1) & (j < H - 1); i, j = np.clip(i, 1, W - 2), np.clip(j, 1, H - 2); ok &= (w < Q.w[j, i] + eps) & todo[j, i]
        if canto: ok &= B2[j, i]
        ok &= (clase[j, i] != 9) | (w < Q.w[j, i] - .5)
        return ok, u.astype(f32), v.astype(f32), w
    ocup = np.zeros((H, W), np.uint8); cerca = engorda(clase == 9, round(.7 * E)).astype(np.uint8); x, r, k = quietos(Q, fz, todo); X.append(x); R.append(r); K.append(k); n0 = len(x)
    def traza(p, pe, eps, canto, radio, junto):
        ok, u, v, w = visibles(p, eps, canto); p, pe, u, v, w = (z[ok] for z in (p, pe, u, v, w)); sale = np.zeros(len(u) + 1, np.int32); D = (junto(pe) * fz ** .5 * E).astype(f32); n = L.seguidos(p_(u), p_(v), p_(D), len(u), W, H, p_(ocup), p_(sale)); q = sale[:n]
        r = (radio(pe[q]) * np.clip(V.f * 1440 / w[q] / 7.5, .4, 1.5) ** .4 * np.sqrt(lejania(w[q]) * orilla_parque(p[q])) * fz ** .5).astype(f32); suma(p[q], r, 2); L.discos(p_(u[q]), p_(v[q]), p_(((r + .55) * E).astype(f32)), n, W, H, p_(cerca)); return n
    q = ~np.isin(S["k"][:, 0], quita) & ((S["k"][:, 0] != 3) | (np.linalg.norm(S["a"][:, 1] - S["a"][:, 0], axis=1) > .95)); n1 = traza(*muestrea(S["a"][q][:, 0], S["a"][q][:, 1], S["k"][q][:, 1], False), .22, True, lambda e: .26 + .32 * e, lambda e: np.full(len(e), 1.28))
    HI = J["hilos"]; cl = np.array([h[6] for h in HI]); a = np.array([h[:3] for h in HI], f32); b = np.array([h[3:6] for h in HI], f32); gr = np.array([h[7] for h in HI]); PH = dict(columna=.66, alma=.26, linea=.46, orilla=.42, fina=.26, junta=.24, reja=.38, barra=.20, poste=.60, gruesa=.70, acero=.46)
    q = (cl != "clara") & ~np.isin(gr, quita) & ~((cl == "alma") & (gr == 3)); n2 = traza(*muestrea(a[q], b[q], np.array([PH[z] for z in cl[q]], f32), True), .30, False, lambda e: e, lambda e: np.where(e < .3, 1.9, 1.28))
    q = cl == "clara"; p, _ = muestrea(a[q], b[q], np.ones(q.sum(), f32), True); ok, u, v, w = visibles(p, .30, False); m = np.zeros((H, W), np.uint8); L.discos(p_(u[ok].copy()), p_(v[ok].copy()), p_(np.full(ok.sum(), .8, f32)), int(ok.sum()), W, H, p_(m)); dc = np.zeros((H, W), f32); L.distancia(p_(m), W, H, p_(dc)); dist = np.minimum(dist, dc / E)          # canceles: se quedan en blanco
    # ---- 2. superficies: retícula pegada a cada plano; al alejarse, una fila sí y una no se desvanece
    m = hay & todo & np.isin(clase, (1, 2, 6, 8)) & (T > .012) & ~Q.cesped & ~Q.letrero & ~Q.libre; yy, xx = np.nonzero(m); p, n_ = P[m], N[m]; hor = np.abs(n_[:, 2]) > .97; u = np.stack([-n_[:, 1], n_[:, 0], np.zeros(len(n_), f32)], -1); u[hor] = (1, 0, 0); u /= np.maximum(np.linalg.norm(u, axis=1, keepdims=True), 1e-6); v = np.cross(n_, u); v[hor] = (0, 1, 0); UU, VV = np.sum(p * u, 1), np.sum(p * v, 1); dc = np.linalg.norm(p[:, None, :2] - CIL[None], axis=2); ci = (dc.min(1) < 6.8) & ~hor & (p[:, 2] < 40)
    if ci.any(): o = p[ci][:, :2] - CIL[np.argmin(dc[ci], 1)]; UU[ci] = np.arctan2(o[:, 1], o[:, 0]) * np.linalg.norm(o, axis=1); VV[ci] = p[ci][:, 2] / np.maximum(.3, np.sqrt(1 - n_[ci][:, 2] ** 2))
    def jac(e): h = .02; xa, ya, _ = V.proy(p - e * h); xb, yb, _ = V.proy(p + e * h); return np.stack([xb - xa, yb - ya], 1) / (2 * h)
    ju, jv = jac(u), jac(v); lu, lv = np.linalg.norm(ju, axis=1), np.linalg.norm(jv, axis=1); ar = np.abs(ju[:, 0] * jv[:, 1] - ju[:, 1] * jv[:, 0]); sn = np.clip(ar / (lu * lv), .08, 1); dd = d * np.choose(clase[m], [1, 1.10, .72, 1, 1, 1, 1.0, 1, .62])
    def nivel(l): z = np.log2(dd / (l * np.sqrt(sn))); k = np.floor(z); return 2. ** k, 1 - suave(.25, .75, z - k)
    su, ou = nivel(lu); sv, ov = nivel(lv); i, j = np.round(UU / su), np.round(VV / sv); e = ju * (i * su - UU)[:, None] + jv * (j * sv - VV)[:, None]; peso = np.where(i % 2 == 0, 1, ou) * np.where(j % 2 == 0, 1, ov); q = np.nonzero((np.abs(e[:, 0]) <= .52 / E) & (np.abs(e[:, 1]) <= .52 / E) & (peso > .03))[0]
    pn = p[q] + u[q] * (i * su - UU)[q, None] + v[q] * (j * sv - VV)[q, None]; pn[ci[q]] = p[q][ci[q]]; key = np.round(pn * 25).astype(np.int64); _, s1 = np.unique((key[:, 0] + 200000) * 4000000000 + (key[:, 1] + 200000) * 10000 + key[:, 2] + 100, return_index=True); q, pn = q[s1], pn[s1]
    area = (ar * su * sv)[q] * peso[q] / ((1 + ou[q]) / 2 * (1 + ov[q]) / 2); r = np.maximum(np.sqrt(T[yy[q], xx[q]] * area / np.pi), .20 * np.sqrt(peso[q])); r = np.minimum(r, np.minimum(.485 * dd[q], dist[yy[q], xx[q]] * .92 + .18)); ok = (r > .15) & (cerca[yy[q], xx[q]] == 0); suma(pn[ok], r[ok], 0); n3 = ok.sum()
    # ---- 3. punteado: vehículos y gente, palmas y plantas, árboles, pasto y tierra
    rn = np.random.default_rng(3); oc = cerca.copy(); n4 = []
    for cs, r0, ga in ((4, .27, 1.0), (7, .34, 1.1), (3, .44, 1.0), (1, .42, 1.0)):
        r0 *= fz; m = hay & todo & (clase == cs) & (Q.cesped if cs == 1 else True); t = np.clip(T * ga, 0, 1); rr = (r0 * (.88 + .5 * t)).astype(f32); Dm = np.where(m & (t > .03), np.clip(np.sqrt(.72 * np.pi * rr * rr / np.maximum(t, .02)), 1.9 * rr, 9) * E, 0).astype(f32); o = np.nonzero(Dm.ravel() > 0)[0].astype(np.int32); rn.shuffle(o); sale = np.zeros(len(o) + 1, np.int32); n = L.punteado(p_(Dm), p_(o), len(o), W, H, p_(oc), p_(sale)); q = sale[:n]; suma(P.reshape(-1, 3)[q], rr.ravel()[q], 1 if cs in (3, 7) else 4); n4.append(n)
    # ---- 4. letreros y franjas azules: relleno parejo y cerrado, para que el logo se lea
    e_ = max(2, round(.86 * E)); jj, ii = np.nonzero(Q.letrero & todo & (clase != 9)); k = ii + (jj // e_ % 2) * (e_ // 2); q = (jj // e_ * e_ + e_ // 2 == jj) & (k // e_ * e_ + e_ // 2 == k); jj, ii = jj[q], ii[q]; t = T[jj, ii]; r = np.sqrt(np.clip(t, 0, 1)) * .60 * e_ / E; ok = (t > .12) & (dist[jj, ii] > .25) & (cerca[jj, ii] == 0); suma(P[jj[ok], ii[ok]], r[ok], 5); n5 = ok.sum(); n6 = 0
    # ---- 5. retícula del terreno: alrededor del parque y en los lotes libres
    if solo is None:
        for paso in (4.0, 8.0, 16.0, 32.0):
            gx, gy = np.meshgrid(np.arange(-640, 1280, paso, dtype=f32), np.arange(-640, 1600, paso, dtype=f32)); p = np.stack([gx.ravel(), gy.ravel(), np.zeros(gx.size, f32)], 1); x, y, w = V.proy(p); u, v = V.placa(x, y); i, j = np.floor(u).astype(int), np.floor(v).astype(int); ok = (w > 20) & (i >= 0) & (j >= 0) & (i < W) & (j < H); p, i, j, w = p[ok], i[ok], j[ok], w[ok]; nv = np.log2(6.6 / (V.f * 1440 / w * paso * np.clip(V.C[2] / w, 0, 1)))
            ok = (nv <= 0) & ((paso == 4) | (nv > -1)) & (Q.libre[j, i] & (w < Q.w[j, i] + 12) | ~hay[j, i] | (orilla_parque(p) < .35) & (np.abs(P[j, i, 2]) < .4)) & (cerca[j, i] == 0); suma(p[ok], (.66 * np.clip(210 / w, .5, 1.2))[ok], 3); n6 += ok.sum()
    print(Q.estado, "vehículos", n0, "cantos", n1, "hilos", n2, "superficies", n3, "punteado", n4, "letreros", n5, "retícula", n6, round(time.time() - t0, 1), "s", flush=True); return np.concatenate(X), np.concatenate(R), np.concatenate(K)
def dibuja(X, R, V, L, ruta, esc=2, x0=0, y0=0, w=1440, h=900, claro=(.13, .33, .74), oscuro=(.055, .17, .43)):
    """Imagen de prueba, con los mismos colores de la página"""
    x, y, _ = V.proy(X); q = R > .1; t = suave(.22, .85, R[q])[:, None]; col = (np.array(claro) * (1 - t) + np.array(oscuro) * t).astype(f32); im = np.ones((int(h * esc), int(w * esc), 3), f32); L.pinta(p_(((x[q] - x0) * esc).astype(f32)), p_(((y[q] - y0) * esc).astype(f32)), p_((R[q] * esc).astype(f32)), p_(col), int(q.sum()), im.shape[1], im.shape[0], p_(im)); guarda(im, ruta)
def en(m, X, V): x, y, _ = V.proy(X); u, v = V.placa(x, y); return m[np.clip(np.floor(v).astype(int), 0, V.H - 1), np.clip(np.floor(u).astype(int), 0, V.W - 1)]
def carga(sal):
    """Las tres placas y lo que cambia entre ellas"""
    J = json.load(open(sal + "/parque.json")); V = Vista(J); L = lib(sal); S = dict(np.load(sal + "/lineas.npz")); a, b, c = (Placa(sal, q, J, V) for q in ("base", "abierta", "terminada")); return V, L, S, a, b, c, cambio(a, b), cambio(a, c)
def todo(C, d):
    V, L, S, a, b, c, ca, ct = C; X, R, K = particulas(a, S, d, L, None, (6,)); A, F = en(ca, X, V), en(ct, X, V); G = np.where(A & F, 5, np.where(A, 1, np.where(F, 3, 0))); s = [(X, R, K, G)]
    for p, m, q, g in ((b, ca, (6, 2), 2), (c, ct, (2, 3, 4), 4)): x, r, k = particulas(p, S, d, L, m, q); s.append((x, r, k, np.full(len(x), g)))
    X, R, K, G = (np.concatenate(z) for z in zip(*s)); return X, R, K.astype(np.uint8), G.astype(np.uint8)
if __name__ == "__main__":
    t0 = time.time(); sal, d, npz = sys.argv[1], float(sys.argv[2]), sys.argv[3]; C = carga(sal); V, L = C[:2]; X, R, K, G = todo(C, d); np.savez(npz, x=X, r=R, k=K, g=G); print("TOTAL", len(X), [int((G == q).sum()) for q in range(6)], round(time.time() - t0, 1), "s")
    if len(sys.argv) > 4:
        for n, q in (("", (0, 1, 3, 5)), ("_abierta", (0, 2, 3)), ("_terminada", (0, 1, 4))): z = np.isin(G, q); dibuja(X[z], R[z], V, L, sys.argv[4].replace(".png", n + ".png"))
