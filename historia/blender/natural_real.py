# Acabado real de la portada natural: materiales con textura, piso pintado con la planta exacta, pasto de verdad (briznas), árboles con ramas y hojas, y cielo físico
import bpy, math, random, os, json, numpy as np
from mathutils import Vector
import insti_color as ic, natural as N, piezas as pz
from base import *
lin = ic.lin
class Red:
    """atajo para armar redes de nodos"""
    def __init__(s, m): s.t = m.node_tree; s.pos = s.n("ShaderNodeNewGeometry").outputs["Position"]
    def n(s, tipo, **k):
        q = s.t.nodes.new(tipo)
        for a, v in k.items(): setattr(q, a, v)
        return q
    def pon(s, e, v): s.t.links.new(v, e) if hasattr(v, "links") else setattr(e, "default_value", v)
    def m(s, op, a, b=0, c=0, cl=False): q = s.n("ShaderNodeMath", operation=op, use_clamp=cl); [s.pon(q.inputs[i], v) for i, v in enumerate((a, b, c))]; return q.outputs[0]
    def esc(s, v, x, y, z): q = s.n("ShaderNodeVectorMath", operation="MULTIPLY"); s.pon(q.inputs[0], v); q.inputs[1].default_value = (x, y, z); return q.outputs[0]
    def ruido(s, esc=1, det=4, rug=.55, v=None): q = s.n("ShaderNodeTexNoise"); s.pon(q.inputs["Vector"], v or s.pos); q.inputs["Scale"].default_value = esc; q.inputs["Detail"].default_value = det; q.inputs["Roughness"].default_value = rug; return q.outputs[0]
    def rango(s, x, a, b, c=0, d=1, suave=True): q = s.n("ShaderNodeMapRange", interpolation_type="SMOOTHSTEP" if suave else "LINEAR"); s.pon(q.inputs[0], x); [setattr(q.inputs[i + 1], "default_value", v) for i, v in enumerate((a, b, c, d))]; return q.outputs[0]
    def mez(s, f, a, b, modo="MIX"): q = s.n("ShaderNodeMix", data_type="RGBA", blend_type=modo); s.pon(q.inputs[0], f); [s.pon(q.inputs[i], (*v, 1) if isinstance(v, tuple) and len(v) == 3 else v) for i, v in ((6, a), (7, b))]; return q.outputs[2]
    def gris(s, x): q = s.n("ShaderNodeCombineColor"); [s.pon(q.inputs[i], x) for i in range(3)]; return q.outputs[0]
    def por(s, c, x): return s.mez(1.0, c, s.gris(x), "MULTIPLY")
    def bulto(s, h, fuerza, dist=.02, normal=None): q = s.n("ShaderNodeBump"); q.inputs["Strength"].default_value = fuerza; q.inputs["Distance"].default_value = dist; s.pon(q.inputs["Height"], h); normal and s.pon(q.inputs["Normal"], normal); return q.outputs[0]
    def isla(s): return s.n("ShaderNodeNewGeometry").outputs["Random Per Island"]
    def xyz(s, v=None): q = s.n("ShaderNodeSeparateXYZ"); s.pon(q.inputs[0], v or s.pos); return q.outputs
def prin(m): q = ic.nodos(m, "BSDF_PRINCIPLED"); return q[0] if q else None
def viste():
    """a cada material, el desgaste y el relieve que tiene en la vida real"""
    def base(n): m = MAT[n]; b = prin(m); return Red(m), b, tuple(b.inputs["Base Color"].default_value[:3])
    for n, r in dict(panel=.36, marino=.38, marino2=.42, azul1=.30, azul2=.30, azul3=.30, puerta=.42, cubierta=.40).items():          # lámina pintada: escurrimientos, polvo abajo y ondas leves
        R, b, c = base(n); e = R.ruido(1, 6, .6, R.esc(R.pos, 2.6, 2.6, .16)); g = R.ruido(.35, 3); z = R.xyz()[2]; k = R.m("MULTIPLY", R.rango(e, .30, .72, .86, 1.04), R.m("MULTIPLY", R.rango(g, .3, .7, .94, 1.03), R.rango(z, 0, 1.6, .84, 1)))
        if n.startswith("azul"): k = R.m("MULTIPLY", k, R.rango(R.isla(), 0, 1, .92, 1.07, False))
        R.pon(b.inputs["Base Color"], R.por((*c, 1), k)); R.pon(b.inputs["Roughness"], R.rango(e, .25, .75, r + .16, r - .06)); R.pon(b.inputs["Normal"], R.bulto(R.ruido(.9, 2), .10, .05)); b.inputs["Specular IOR Level"].default_value = .5
    for n in ("losa", "rampa", "firme", "gris2", "piso_i"):          # concreto: manchas, poro y juntas suaves
        R, b, c = base(n); a, d, f = R.ruido(.5, 6, .62), R.ruido(3.2, 6, .6), R.ruido(38, 3); k = R.m("MULTIPLY", R.rango(a, .3, .72, .80, 1.07), R.m("MULTIPLY", R.rango(d, .28, .7, .90, 1.04), R.rango(f, .3, .7, .95, 1.03))); R.pon(b.inputs["Base Color"], R.por((*c, 1), k)); b.inputs["Roughness"].default_value = .30 if n == "piso_i" else .82; R.pon(b.inputs["Normal"], R.bulto(f, .25, .008)); b.inputs["Specular IOR Level"].default_value = .4
    for n in ("blanco", "gris", "marco_b", "caja_t"): R, b, c = base(n); R.pon(b.inputs["Base Color"], R.por((*c, 1), R.rango(R.ruido(1.3, 5, .6), .28, .72, .90, 1.02))); b.inputs["Roughness"].default_value = .45; b.inputs["Specular IOR Level"].default_value = .45
    for n in ("madera", "madera2", "plafon"):          # madera: veta a lo largo y cada tabla de un tono
        R, b, c = base(n); v = R.ruido(1, 6, .65, R.esc(R.pos, 9, 9, 1.1) if n != "plafon" else R.esc(R.pos, 9, 1.1, 9)); k = R.m("MULTIPLY", R.rango(v, .28, .72, .62, 1.12), R.rango(R.isla(), 0, 1, .74, 1.12, False)); R.pon(b.inputs["Base Color"], R.por((*c, 1), k)); b.inputs["Roughness"].default_value = .52; R.pon(b.inputs["Normal"], R.bulto(v, .25, .01))
    for n in ("piedra", "piedra2", "piedra3"): R, b, c = base(n); a, d = R.ruido(2.2, 8, .65), R.ruido(14, 6, .6); k = R.m("MULTIPLY", R.rango(a, .28, .72, .66, 1.12), R.m("MULTIPLY", R.rango(d, .3, .7, .82, 1.06), R.rango(R.isla(), 0, 1, .72, 1.14, False))); R.pon(b.inputs["Base Color"], R.por((*c, 1), k)); b.inputs["Roughness"].default_value = .9; R.pon(b.inputs["Normal"], R.bulto(R.m("ADD", a, R.m("MULTIPLY", d, .5)), .8, .06))
    R, b, c = base("corteza"); a = R.ruido(1, 6, .65, R.esc(R.pos, 9, 9, 1.6)); R.pon(b.inputs["Base Color"], R.por((*c, 1), R.rango(a, .3, .7, .55, 1.15))); R.pon(b.inputs["Normal"], R.bulto(a, .9, .04)); b.inputs["Roughness"].default_value = .95
    # cristal: refleja según el ángulo y deja ver adentro
    for n, ti, fo in (("cristal", (.70, .80, .84), 1), ("cristal_c", (.50, .66, .76), 1), ("cristal_n", (.012, .022, .040), 0)):
        m = MAT[n]; t = m.node_tree; t.nodes.clear(); R = Red(m); o = R.n("ShaderNodeOutputMaterial"); x = R.n("ShaderNodeMixShader"); f = R.n("ShaderNodeFresnel"); f.inputs[0].default_value = 1.52; g = R.n("ShaderNodeBsdfGlossy"); g.inputs["Roughness"].default_value = .012; nb = R.bulto(R.ruido(.42, 1), .055, .05); R.pon(g.inputs["Normal"], nb); q = R.n("ShaderNodeBsdfTransparent" if fo else "ShaderNodeBsdfDiffuse"); q.inputs[0].default_value = (*ti, 1); R.pon(x.inputs[0], R.m("ADD", R.m("MULTIPLY", f.outputs[0], 1.35), .15, 0, True)); R.pon(x.inputs[1], q.outputs[0]); R.pon(x.inputs[2], g.outputs[0]); R.pon(o.inputs[0], x.outputs[0])
    m = MAT["agua"]; b = prin(m); R = Red(m); b.inputs["Base Color"].default_value = (*lin("#16405c"), 1); b.inputs["Roughness"].default_value = .015; b.inputs["Specular IOR Level"].default_value = .8; R.pon(b.inputs["Normal"], R.bulto(R.ruido(1.6, 3), .05, .03))
    # hojas: cada una de un verde distinto, dejan pasar la luz y brillan un poco
    for n, (a, d, e, br) in dict(hoja_i=("#34531b", "#6b9032", "#c6b44c", .22), hoja_2=("#54651f", "#959d38", "#d8ba55", .22), hoja_b=("#33601f", "#5b8c2e", "#8cb045", .12), hoja1=("#40641f", "#6f9733", "#a0b04a", .1), hoja2=("#5a6e24", "#8f9d38", "#b3b04e", .1), seto=("#34601f", "#5b8a2e", "#86aa42", .12), agave=("#4c6a5c", "#6f9080", "#93ab92", .16), zacate=("#7a7434", "#b59a52", "#d8bd76", .06)).items():
        m = MAT[n]; m.node_tree.nodes.clear(); hoja(m, a, d, e, br)
def n_lejos(m): return m.name.split(".")[0] in ("hoja_i", "hoja_2")
def hoja(m, a, d, e, br=.1, tr=.42):
    br *= .30
    R = Red(m); o = R.n("ShaderNodeOutputMaterial"); i = R.isla(); u = R.n("ShaderNodeObjectInfo").outputs["Random"]; nu = R.n("ShaderNodeAttribute", attribute_name="nube").outputs["Fac"]; w = R.m("ADD", R.m("MULTIPLY", i, .62), R.rango(nu, -1, 1, 0, .38, False)); c = R.mez(R.rango(w, 0, .72, 0, 1, False), lin(a), lin(d)); c = R.mez(R.rango(w, .72, 1.0, 0, .85, False), c, lin(e)); c = R.por(c, R.m("MULTIPLY", R.rango(u, 0, 1, .82, 1.14, False), R.rango(nu, -1, 1, .86, 1.10, False))); di = R.n("ShaderNodeBsdfDiffuse"); tl = R.n("ShaderNodeBsdfTranslucent"); g = R.n("ShaderNodeBsdfGlossy"); g.inputs["Roughness"].default_value = .62; R.pon(di.inputs[0], c); R.pon(tl.inputs[0], R.mez(1.0, c, (1.5, 1.45, .55), "MULTIPLY")); x = R.n("ShaderNodeMixShader"); x.inputs[0].default_value = tr; R.pon(x.inputs[1], di.outputs[0]); R.pon(x.inputs[2], tl.outputs[0]); y = R.n("ShaderNodeMixShader"); y.inputs[0].default_value = br; R.pon(y.inputs[1], x.outputs[0]); R.pon(y.inputs[2], g.outputs[0]); R.pon(o.inputs[0], bruma(R, y.outputs[0]) if n_lejos(m) else y.outputs[0])
# ---------------- surcos: el pasto va peinado en renglones finos que siguen el relieve, parejos en la imagen de cerca a lejos: la cresta agarra el sol y el fondo queda en sombra
PASO = {"ancha": .0029, "alta": .0062}; CUAL = "a-ancha"; INCL = {"b": .13}; ONDAS = ((2.6, 5, 9, .6), (1.1, -11, 19, 2.0), (.45, 23, 31, 4.1)); CERCA = {"a-ancha": 50, "b-ancha": 50, "a-alta": 27, "b-alta": 27, "c-ancha": 42, "d-ancha": 22, "e-ancha": 66, "c-alta": 27, "d-alta": 16, "e-alta": 39}
def _toma(): p, g, le, al, sx, sy = N.CAM[CUAL]; g = math.radians(g); return p, math.sin(g), math.cos(g), le / 36, PASO.get(CUAL[2:], .0021)
def plano(): return 20.0 if CUAL[0] in "ab" else 1.22 * N.CAM[CUAL][0][2]          # con esto los surcos miden lo mismo en la imagen aunque cambie la altura de la cámara
PEGA = {"a": 0, "b": 0}          # cuánto siguen los renglones a la imagen y cuánto al terreno: 0, solo al terreno (se amontonan donde la loma da la espalda) · 1, siempre a la misma distancia uno de otro
def pega(): return PEGA.get(N.OP, .6)
def fase(x, y):
    """en qué renglón va cada punto del terreno (entero = cresta)"""
    p, s, c, k, pa = _toma(); X, Y = x - p[0], y - p[1]; d = np.maximum(X * s + Y * c, 4); u, v = k * (X * c - Y * s) / d, k * (plano() - (pega() * N.suelo_z(x, y) if pega() else 0)) / d; return (v + INCL.get(N.OP, -.24) * u) / pa + sum(a * np.sin(b * u + e * v + f) for a, b, e, f in ONDAS)
def motas(du=.00092, lejos=1500):
    """puntitos sobre la cresta de cada surco: el grabado del pasto está hecho de partículas muy finas, del mismo tamaño en la imagen desde el primer plano hasta el horizonte. Regresa lugar, radio y distancia"""
    p, s, c, k, pa = _toma(); du *= pa / .0028; az = np.random.default_rng(9); D = 15 * (lejos / 15) ** np.linspace(0, 1, 2800); U = np.arange(-.60, .60, du); en = lambda u, d: (p[0] + d * s + u * d / k * c, p[1] + d * c - u * d / k * s); u, d = np.meshgrid(U, D); F = fase(*en(u, d)); i, j = np.nonzero(np.floor(F[:-1]) != np.floor(F[1:])); a, b = F[i, j], F[i + 1, j]; d0, dd = D[i], D[i + 1] - D[i]; Fd = (b - a) / dd; d = d0 + (np.ceil(np.minimum(a, b)) - a) / Fd
    # cada punto se recorre un poco sobre su renglón, para que no se vean columnas
    j1 = np.minimum(j + 1, len(U) - 1); j0 = j1 - 1; Fu = (F[i, j1] - F[i, j0]) / du; q = (az.random(len(d)) - .5) * du; d = d - Fu * q / Fd; u = U[j] + q; ok = (d > 15) & (np.abs(Fu * q / Fd) < 12 * dd); u, d, Fd = u[ok], d[ok], Fd[ok]; x, y = en(u, d); z = N.suelo_z(x, y); e = d * .002; z1 = N.suelo_z(*en(u, d + e)); pas = (k * (p[2] - z) / d - k * (p[2] - z1) / (d + e)) / e / np.abs(Fd); q = (pas > 0) & (az.random(len(d)) < np.clip(pas / pa / .9, .10, 1)); return np.stack([x, y, z], -1)[q], (np.clip(pas, .55 * pa, 1.25 * pa) * d / k)[q], d[q]
def en_abanico(R):
    """N.abanico() en nodos: a los lados, al fondo y distancia"""
    p, s, c, k, pa = _toma(); M = R.m; X, Y, Z = R.xyz(); X, Y = M("SUBTRACT", X, p[0]), M("SUBTRACT", Y, p[1]); f = M("ADD", M("MULTIPLY", X, s), M("MULTIPLY", Y, c)); l = M("SUBTRACT", M("MULTIPLY", X, c), M("MULTIPLY", Y, s)); m = M("MAXIMUM", f, N.D0); return M("DIVIDE", M("MULTIPLY", l, N.D0), m), M("SUBTRACT", M("ADD", M("MINIMUM", f, N.D0), N.D0), M("DIVIDE", N.D0 ** 2, m)), f, l
def relieve(R):
    """tono (0: hondonada verde oscuro · 1: loma dorada) y altura del terreno, leídos de la imagen que hace mapa()"""
    a, b, _, _ = en_abanico(R); v = R.n("ShaderNodeCombineXYZ"); R.pon(v.inputs[0], R.m("ADD", R.m("DIVIDE", a, 2 * N.AM), .5)); R.pon(v.inputs[1], R.m("DIVIDE", b, 2 * N.D0)); t = R.n("ShaderNodeTexImage", interpolation="Linear", extension="EXTEND"); t.image = mapa(); R.pon(t.inputs[0], v.outputs[0]); s = R.n("ShaderNodeSeparateColor"); R.pon(s.inputs[0], t.outputs[0]); return s.outputs[0], s.outputs[1]
def tonos(R): return relieve(R)[0]
def mapa():
    if not hasattr(mapa, "im"):
        t, z = N.campo().t, N.campo().z; h, w = t.shape; im = bpy.data.images.new("relieve", w, h, alpha=True, float_buffer=True); im.colorspace_settings.name = "Non-Color"; im.alpha_mode = "CHANNEL_PACKED"; im.pixels.foreach_set(np.stack([t, z, t, np.ones_like(t)], -1).astype(np.float32).ravel()); im.update(); mapa.im = im
    return mapa.im
def surco(R):
    """0 en el fondo del surco, 1 en la cresta"""
    p, s, c, k, pa = _toma(); M = R.m; A, B, f0, l = en_abanico(R); d = M("MAXIMUM", f0, 4); u = M("DIVIDE", M("MULTIPLY", l, k), d); v = M("DIVIDE", M("MULTIPLY", M("SUBTRACT", plano(), M("MULTIPLY", relieve(R)[1], pega())), k), d) if pega() else M("DIVIDE", k * plano(), d); f = M("DIVIDE", M("ADD", v, M("MULTIPLY", u, INCL.get(N.OP, -.24))), pa)
    for a, b, e, q in ONDAS: f = M("ADD", f, M("MULTIPLY", M("SINE", M("ADD", M("ADD", M("MULTIPLY", u, b), M("MULTIPLY", v, e)), q)), a))
    g = R.n("ShaderNodeCombineXYZ"); R.pon(g.inputs[0], A); R.pon(g.inputs[1], B); h = M("ADD", M("MULTIPLY", M("COSINE", M("MULTIPLY", f, 2 * math.pi)), .5), .5); return M("ADD", h, M("MULTIPLY", M("SUBTRACT", R.ruido(1.9, 4, .7, g.outputs[0]), .5), .75)), d
def raya(R, h, l):
    """ancho del renglón según el tono, como en un grabado: en la loma casi todo es luz y en la hondonada casi todo es sombra"""
    q = R.m("MULTIPLY", l, .33); return R.m("SMOOTH_MIN", R.m("MAXIMUM", R.m("DIVIDE", R.m("SUBTRACT", h, R.m("SUBTRACT", .56, q)), .36), 0), 1, .12)
VER = dict(jardin=("#0e2b13", "#5a5a1d", "#6fa23e", "#f6d676"), prado=("#10290f", "#4c541c", "#749a3c", "#e8c566"), campo=("#12301a", "#39501d", "#64913a", "#d6b956"))
def verdor(R, cual, h=None):
    """color del pasto según el surco y la loma"""
    if h is None: h, _ = surco(R)
    a, b, e, f = [lin(c) for c in VER[cual]]; l = tonos(R); return R.mez(raya(R, h, l), R.mez(l, a, b), R.mez(l, e, f)), h
def bruma(R, sh, d=None):
    """el aire aclara lo lejano (solo a la vista de la cámara)"""
    if d is None: _, d = surco(R)
    e = R.n("ShaderNodeEmission"); e.inputs[0].default_value = (*lin("#4f8fd8"), 1); e.inputs[1].default_value = .55; x = R.n("ShaderNodeMixShader"); f = R.m("SUBTRACT", 1, R.m("EXPONENT", R.m("MULTIPLY", R.m("MAXIMUM", R.m("SUBTRACT", d, 150), 0), -.00010))); R.pon(x.inputs[0], R.m("MULTIPLY", f, R.n("ShaderNodeLightPath").outputs[0])); R.pon(x.inputs[1], sh); R.pon(x.inputs[2], e.outputs[0]); return x.outputs[0]
# ---------------- piso: la planta exacta en una imagen de distancias, para que las orillas salgan limpias
AREA = (-60, -40, 150, 92); PX = .05
def planta():
    x0, y0, x1, y1 = AREA; w, h = int((x1 - x0) / PX), int((y1 - y0) / PX); X, Y = np.meshgrid(np.float32(x0 + (np.arange(w) + .5) * PX), np.float32(y0 + (np.arange(h) + .5) * PX)); e = lambda d, r=1.0: np.clip(.5 + d / (2 * r), 0, 1)
    ci = lambda a, b, c, d: -np.maximum(np.abs(X - (a + c) / 2) - (c - a) / 2, np.abs(Y - (b + d) / 2) - (d - b) / 2); M = np.maximum; mi = np.minimum; dv = N.duro(X, Y); pi = np.full(X.shape, -9.0, np.float32); dk = np.mod(X, 12.0)
    pi = M(pi, mi(M(.06 - np.abs(dk - .4), .06 - np.abs(dk - 6.1)), ci(12.6, -12, 95, -3.9))); cj = .06 - np.abs(np.abs(np.mod(Y - 25.6, 2.75) - 1.375) - 1.375); pi = M(pi, mi(cj, M(ci(-43.6, 25, -37.8, 62), ci(-32.4, 25, -26.6, 62)))); pi = M(pi, mi(.07 - np.abs(X - 130), .9 - np.abs(np.mod(Y, 4.0) - 2)) * 1.0 + np.where((Y > -16) & (Y < 70), 0, -9)); pi = M(pi, ci(123.9, 12.3, 129.6, 12.7))
    # rodada: donde siempre pasan las llantas (las rutas de historia/src/natural/rutas.js)
    hu = np.zeros(X.shape, np.float32); ru = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "natural", "huellas.json")
    if os.path.exists(ru):
        q = np.array(json.load(open(ru)), np.float32); i, j = ((q[:, 0] - x0) / PX).astype(int), ((q[:, 1] - y0) / PX).astype(int); k = (i > 0) & (i < w) & (j > 0) & (j < h); np.add.at(hu, (j[k], i[k]), 1.0); hu = np.minimum(hu, 6)
        for eje in (0, 1):
            for r in (5, 4): c = np.cumsum(np.pad(hu, [(r + 1, r) if a == eje else (0, 0) for a in (0, 1)]), eje); n = hu.shape[eje]; hu = (np.take(c, np.arange(2 * r + 1, n + 2 * r + 1), eje) - np.take(c, np.arange(0, n), eje)) / (2 * r + 1)
        hu = np.clip(hu / max(1e-6, float(np.percentile(hu[hu > 0], 92))), 0, 1)
    hp = np.exp(-((np.abs(np.abs(dk - 3.14) - 1.05)) / .34) ** 2) * (dv > 0) * np.clip((Y + 20) / 8, 0, 1) * (Y < 14) * (X > 12) * (X < 96); im = bpy.data.images.new("planta", w, h, alpha=True, float_buffer=False); im.colorspace_settings.name = "Non-Color"; im.alpha_mode = "CHANNEL_PACKED"; im.pixels.foreach_set(np.stack([e(dv), e(N.plaza(X, Y)), e(pi, .5), M(hu * .9, hp * .7)], -1).astype(np.float32).ravel()); im.update(); return im
def suelo():
    m = MAT["suelo"]; m.node_tree.nodes.clear(); R = Red(m); o = R.n("ShaderNodeOutputMaterial"); b = R.n("ShaderNodeBsdfPrincipled"); x0, y0, x1, y1 = AREA; q = R.n("ShaderNodeMapping"); R.pon(q.inputs[0], R.pos); q.inputs["Location"].default_value = (-x0 / (x1 - x0), -y0 / (y1 - y0), 0); q.inputs["Scale"].default_value = (1 / (x1 - x0), 1 / (y1 - y0), 0); t = R.n("ShaderNodeTexImage", interpolation="Linear", extension="EXTEND"); t.image = planta(); R.pon(t.inputs[0], q.outputs[0]); s = R.n("ShaderNodeSeparateColor"); R.pon(s.inputs[0], t.outputs[0]); ch = [*s.outputs, t.outputs[1]]
    vac = R.n("ShaderNodeValue"); vac.name = "vacio"; vac.outputs[0].default_value = 0; lleno = R.m("SUBTRACT", 1, vac.outputs[0]); co = lambda c, r=1.0: R.m("MULTIPLY", R.rango(c, .5 - .03 / r, .5 + .03 / r, 0, 1), lleno); kd, kp, pt = co(ch[0]), co(ch[1]), co(ch[2], .5); hu = ch[3]; X, Y, _ = R.xyz()
    f1, f2, f3, f4 = R.ruido(.055, 5, .6), R.ruido(.42, 6, .62), R.ruido(4.5, 6, .62), R.ruido(46, 3, .6); jun = lambda v, p, a, d=0: R.rango(R.m("ABSOLUTE", R.m("SUBTRACT", R.m("FRACT", R.m("DIVIDE", R.m("ADD", v, d), p)), .5)), .5 - a / p, .5 - a / p * .45, 1, 0)          # 0 en la junta
    cel = lambda px, py: (lambda w: w.outputs[0])((lambda w, v: (R.pon(w.inputs[0], v), w)[1])(R.n("ShaderNodeTexWhiteNoise", noise_dimensions="2D"), (lambda c: (R.pon(c.inputs[0], R.m("FLOOR", R.m("DIVIDE", X, px))), R.pon(c.inputs[1], R.m("FLOOR", R.m("DIVIDE", Y, py))), c.outputs[0])[2])(R.n("ShaderNodeCombineXYZ"))))
    P = lambda *v: __import__("functools").reduce(lambda a, c: R.m("MULTIPLY", a, c), v)
    # concreto del patio: paños, juntas, manchas y rodada
    con = R.por(lin("#c9c3b8"), P(R.rango(cel(6, 6.5), 0, 1, .92, 1.04, False), R.rango(f2, .28, .72, .82, 1.05), R.rango(f3, .3, .7, .93, 1.03), R.rango(f4, .3, .7, .94, 1.03), R.rango(jun(X, 6, .035), 0, 1, .50, 1, False), R.rango(jun(Y, 6.5, .035), 0, 1, .50, 1, False), R.rango(R.m("MULTIPLY", hu, R.rango(f3, .25, .7, .4, 1)), 0, 1, 1, .62, False)))
    los = R.por(lin("#d6cdbd"), P(R.rango(cel(1.6, .8), 0, 1, .82, 1.06, False), R.rango(f2, .28, .72, .88, 1.05), R.rango(f4, .3, .7, .93, 1.03), R.rango(jun(X, 1.6, .012), 0, 1, .55, 1, False), R.rango(jun(Y, .8, .012), 0, 1, .55, 1, False)))
    hs, dist = surco(R); cer, _ = verdor(R, "jardin", hs); pas = R.por(cer, .56); pas = R.por(pas, R.m("MULTIPLY", R.rango(f3, .3, .7, .74, 1.12), R.rango(f1, .3, .7, .84, 1.12)))
    c = R.mez(kd, pas, con); c = R.mez(R.m("MULTIPLY", kp, R.m("SUBTRACT", 1, kd)), c, los); pin = R.m("MULTIPLY", pt, R.rango(f3, .26, .52, .35, .92)); c = R.mez(pin, c, (.80, .79, .75)); R.pon(b.inputs["Base Color"], c); b.inputs["Roughness"].default_value = .86; b.inputs["Specular IOR Level"].default_value = .35; R.pon(b.inputs["Normal"], R.bulto(f4, .35, .012, R.bulto(f3, .12, .03))); R.pon(o.inputs[0], bruma(R, b.outputs[0], dist))
# ---------------- pasto: parches de briznas repartidos con nodos de geometría
def parche(nombre, sem, lado, n, h0, h1, an, mats, flores=0):
    rn = np.random.default_rng(sem); V, F, K = [], [], []
    for k in range(n):
        p = rn.uniform(-lado / 2, lado / 2, 2); g = rn.uniform(0, 6.283); h = rn.uniform(h0, h1) * (.65 + .55 * float(N.ruido(np.array([p[0] * 2.3 + sem * 9]), np.array([p[1] * 2.3]))[0])); d = rn.uniform(.15, .75) * h; a = an * rn.uniform(.6, 1.3); u = np.array([math.cos(g), math.sin(g)]); s = np.array([-u[1], u[0]]) * a / 2; q = p + u * d * .35; r = p + u * d; i = len(V); V += [(*(p - s), -.02), (*(p + s), -.02), (*(q + s * .8), h * .62), (*(q - s * .8), h * .62), (*r, h)]; F += [(i, i + 1, i + 2, i + 3), (i + 3, i + 2, i + 4)]; K += [0, 0]
    for k in range(flores):
        p = rn.uniform(-lado / 2, lado / 2, 2); h = rn.uniform(h1 * .75, h1 * 1.35); i = len(V); w = .004; e = rn.uniform(-.06, .06, 2); V += [(p[0] - w, p[1], 0), (p[0] + w, p[1], 0), (p[0] + e[0] + w, p[1] + e[1], h), (p[0] + e[0] - w, p[1] + e[1], h)]; F.append((i, i + 1, i + 2, i + 3)); K.append(0); c = 1 + (rn.random() < .30); R = rn.uniform(.011, .019)
        for t in range(9): z = rn.normal(size=3); z /= np.linalg.norm(z); o = np.array([p[0] + e[0], p[1] + e[1], h]) + z * R * .6; x = np.cross(z, (0, 0, 1.01)); x /= np.linalg.norm(x) + 1e-6; y = np.cross(z, x); i = len(V); V += [tuple(o - x * R * .7), tuple(o + y * R * .5), tuple(o + x * R * .7), tuple(o - y * R * .5)]; F.append((i, i + 1, i + 2, i + 3)); K.append(c)
    me = bpy.data.meshes.new(nombre); me.from_pydata(V, [], F); [me.materials.append(MAT[m]) for m in mats]; me.polygons.foreach_set("material_index", K); me.update(); o = bpy.data.objects.new(nombre, me); return o
def reparte(nombre, capa_, P, parches, s0, s1, alto=None):
    """un punto por parche; cada uno gira y cambia de tamaño al azar"""
    c = bpy.data.collections.new("p_" + nombre); [c.objects.link(o) for o in parches]; me = bpy.data.meshes.new(nombre); me.vertices.add(len(P)); me.vertices.foreach_set("co", np.float32(P).ravel()); me.attributes.new("alto", "FLOAT", "POINT").data.foreach_set("value", np.float32(np.ones(len(P)) if alto is None else alto)); o = bpy.data.objects.new(nombre, me); capa(capa_).objects.link(o); g = bpy.data.node_groups.new(nombre, "GeometryNodeTree"); g.interface.new_socket("Geometry", in_out="INPUT", socket_type="NodeSocketGeometry"); g.interface.new_socket("Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry"); A = g.nodes.new; i, u, k, q = A("NodeGroupInput"), A("NodeGroupOutput"), A("GeometryNodeInstanceOnPoints"), A("GeometryNodeCollectionInfo"); q.inputs[0].default_value = c; q.inputs[1].default_value = True; q.inputs[2].default_value = True
    ro = A("FunctionNodeRandomValue"); ro.data_type = "FLOAT_VECTOR"; ro.inputs[0].default_value = (-.05, -.05, 0); ro.inputs[1].default_value = (.05, .05, 6.283); es = A("FunctionNodeRandomValue"); es.data_type = "FLOAT"; e = [s for s in es.inputs if s.type == "VALUE"]; e[0].default_value = s0; e[1].default_value = s1; L = g.links.new; L(i.outputs[0], k.inputs["Points"]); L(q.outputs[0], k.inputs["Instance"]); k.inputs["Pick Instance"].default_value = True; L(ro.outputs[0], k.inputs["Rotation"]); na = A("GeometryNodeInputNamedAttribute"); na.data_type = "FLOAT"; na.inputs["Name"].default_value = "alto"; mu = A("ShaderNodeMath"); mu.operation = "MULTIPLY"; L([s for s in es.outputs if s.type == "VALUE"][0], mu.inputs[0]); L([s for s in na.outputs if s.type == "VALUE"][0], mu.inputs[1]); L(mu.outputs[0], k.inputs["Scale"]); L(k.outputs[0], u.inputs[0]); o.modifiers.new("reparte", "NODES").node_group = g; return o
def brizna(m, cual, z0, z1, br=.03, tr=.45):
    R = Red(m); o = R.n("ShaderNodeOutputMaterial"); c, h = verdor(R, cual); z = R.xyz(R.n("ShaderNodeTexCoord").outputs["Object"])[2]; t = R.rango(z, z0, z1); i = R.isla(); c = R.por(c, R.m("MULTIPLY", R.rango(i, 0, 1, .66, 1.30, False), R.rango(z, 0, z1, .42, 1.12))); c = R.mez(R.m("MULTIPLY", R.m("MULTIPLY", t, R.m("MULTIPLY", R.rango(h, .50, .90), R.m("ADD", .25, R.m("MULTIPLY", tonos(R), .75)))), R.rango(i, .35, .9, .0, .85)), c, lin("#ecd27c")); di = R.n("ShaderNodeBsdfDiffuse"); tl = R.n("ShaderNodeBsdfTranslucent"); R.pon(di.inputs[0], c); R.pon(tl.inputs[0], R.mez(1.0, c, (1.45, 1.35, .6), "MULTIPLY")); x = R.n("ShaderNodeMixShader"); x.inputs[0].default_value = tr; R.pon(x.inputs[1], di.outputs[0]); R.pon(x.inputs[2], tl.outputs[0]); R.pon(o.inputs[0], x.outputs[0])
def flor(nombre, sem, mat, R=.045, h=.5):
    """umbela: tallo delgado y una cabeza de florecitas"""
    rn = np.random.default_rng(sem); V, F, K = [], [], []; e = rn.uniform(-.07, .07, 2); w = .0035; V += [(-w, 0, 0), (w, 0, 0), (e[0] + w, e[1], h), (e[0] - w, e[1], h)]; F.append((0, 1, 2, 3)); K.append(0)
    for t in range(22): g, r = t * 2.399, R * math.sqrt((t + .5) / 22); o = np.array([e[0] + r * math.cos(g), e[1] + r * math.sin(g), h + (1 - (r / R) ** 2) * R * .45]); z = np.array([math.cos(g) * r / R * .7, math.sin(g) * r / R * .7, 1]) + rn.normal(size=3) * .25; z /= np.linalg.norm(z); x = np.cross(z, (.3, .1, 1)); x /= np.linalg.norm(x) + 1e-6; y = np.cross(z, x); q = R * .30; i = len(V); V += [tuple(o - x * q), tuple(o - y * q), tuple(o + x * q), tuple(o + y * q)]; F.append((i, i + 1, i + 2, i + 3)); K.append(1)
    me = bpy.data.meshes.new(nombre); me.from_pydata(V, [], F); me.materials.append(MAT["brizna_s"]); me.materials.append(MAT[mat]); me.polygons.foreach_set("material_index", K); me.update(); return bpy.data.objects.new(nombre, me)
def pasto(cual):
    for n, t in dict(brizna_c=("jardin", .05, .15), brizna=("prado", .12, .42), brizna_s=("prado", .08, .34)).items(): m = bpy.data.materials.new(n); MAT[n] = m; m.use_nodes = True; m.node_tree.nodes.clear(); brizna(m, *t)
    for n, c in dict(flor_a="#f0c64a", flor_b="#fbf4e2").items(): m = bpy.data.materials.new(n); MAT[n] = m; m.use_nodes = True; m.node_tree.nodes.clear(); hoja(m, c, c, c, .02, .45)
    cam, g, le, al, sx, sy = N.CAM[cual]; g = math.radians(g); f = np.array([math.sin(g), math.cos(g)]); r = np.array([f[1], -f[0]]); rn = np.random.default_rng(3); kl = le / 36; CE = CERCA.get(cual, 50)
    def puntos(paso, cerca, lejos, cond):
        x0, y0 = cam[0] + min(0, f[0] * lejos, *(f[0] * lejos + s * r[0] * lejos * .7 for s in (-1, 1))), cam[1] + min(0, f[1] * lejos, *(f[1] * lejos + s * r[1] * lejos * .7 for s in (-1, 1))); x1, y1 = cam[0] + max(0, f[0] * lejos, *(f[0] * lejos + s * r[0] * lejos * .7 for s in (-1, 1))), cam[1] + max(0, f[1] * lejos, *(f[1] * lejos + s * r[1] * lejos * .7 for s in (-1, 1))); P = []
        for yy in np.array_split(np.arange(y0, y1, paso), max(1, int((y1 - y0) / 12))): x, y = np.meshgrid(np.arange(x0, x1, paso), yy); x = (x + rn.uniform(-.5, .5, x.shape) * paso).ravel(); y = (y + rn.uniform(-.5, .5, y.shape) * paso).ravel(); d = (x - cam[0]) * f[0] + (y - cam[1]) * f[1]; l = (x - cam[0]) * r[0] + (y - cam[1]) * r[1]; k = (d > cerca) & (d < lejos) & (np.abs(l / np.maximum(d, 1) - sx / kl) < .5 / kl + 3 / np.maximum(d, 1)); x, y = x[k], y[k]; k = cond(x, y); P.append(np.stack([x[k], y[k]], -1))
        x, y = np.concatenate(P).T; return np.stack([x, y, N.altura(x, y)], -1)
    lod = 60 * .0029 / _toma()[4]          # desde aquí la mata crece con la distancia: se ve del mismo tamaño hasta el horizonte
    def parejo(cerca, lejos, por, cond):
        """matas parejas en la imagen, no en el terreno: el campo de atrás sale igual de tupido y de fino que el de enfrente. Regresa lugar y cuánto crece cada una"""
        p, s, c, k, pa = _toma(); U = np.arange(-.585, .585, pa * .32); D = cerca * (lejos / cerca) ** np.linspace(0, 1, 2600); u, d = np.meshgrid(U, D); u = u + rn.random(u.shape) * pa * .32; d = d * (lejos / cerca) ** (rn.random(d.shape) / 2600); l = u * d / k; x, y = p[0] + d * s + l * c, p[1] + d * c - l * s; z = N.suelo_z(x, y); Y = k * (p[2] - z) / d; e = np.maximum(1, d / lod); ve = Y < np.minimum.accumulate(Y, 0) + k * .22 * e / d; q = np.zeros_like(Y); q[:-1] = np.maximum(Y[:-1] - Y[1:], 0); q = q * .32 / pa * por; q = np.maximum(q, .03 * (q > 0)); n = (rn.random(q.shape) < q) & ve & cond(x, y, e); return np.stack([x[n], y[n], z[n]], -1), e[n]
    dist = lambda P: (P[:, 0] - cam[0]) * f[0] + (P[:, 1] - cam[1]) * f[1]; borde = lambda x, y: N.verde(x, y) > .10; ho = lambda P, a, b: a + b * (.5 + .5 * np.cos(2 * np.pi * fase(P[:, 0], P[:, 1])))
    peina = lambda x, y: rn.random(x.shape) < .30 + .70 * N.sm(-.75, .25, np.cos(2 * np.pi * fase(x, y)))          # entre renglón y renglón casi no hay matas: la línea se ve limpia
    ced = [parche(f"cesped{i}", i, .34, 120, .042, .110, .010, ("brizna_c", "flor_a", "flor_b"), int(i > 9)) for i in range(11)]; pra = [parche(f"prado{i}", 20 + i, .52, 120, .16, .42, .011, ("brizna_s" if i % 2 else "brizna", "flor_a", "flor_b"), 0) for i in range(8)]
    A, ea = parejo(CE - 5, 1700, 12, lambda x, y, e: (N.verde(x, y) > .08 + .13 * e) & peina(x, y)); reparte("cesped", "pasto", A, ced, .8, 1.25, ho(A, .44, .88) * ea)
    # primer plano: pasto alto con flores silvestres, más denso y dorado en la cresta
    B = puntos(.20, 9, CE + 7, borde); k = rn.random(len(B)) < 1 - N.sm(CE - 3, CE + 7, dist(B)); B = B[k]; reparte("prado", "prado", B, pra, .75, 1.2, ho(B, .72, .46) * (1 - .45 * N.sm(CE - 14, CE + 6, dist(B)))); fl = [flor(f"flor{i}", 60 + i, "flor_b" if i % 3 else "flor_a", (.036, .046, .030, .052, .040, .033)[i], (.46, .54, .40, .58, .48, .42)[i]) for i in range(6)]
    F = puntos(.30, 9, CE + 26, borde); d = dist(F); mo = N.ruido(F[:, 0] / 5.5 + 3, F[:, 1] / 5.5 + 9) * .6 + N.ruido(F[:, 0] / 1.7, F[:, 1] / 1.7) * .4; k = rn.random(len(F)) < np.clip((mo - .37) * 2.9, .03, .9) * (1 - .82 * N.sm(CE - 16, CE + 24, d)); F = F[k]; reparte("flores", "prado", F, fl, .8, 1.35, (1 - .35 * N.sm(CE - 14, CE + 6, d[k])))
    # partículas del grabado: una bolita por punto, dorada en la loma y verde claro en la hondonada
    m = bpy.data.materials.new("mota"); MAT["mota"] = m; m.use_nodes = True; m.node_tree.nodes.clear(); R = Red(m); o = R.n("ShaderNodeOutputMaterial"); cm = R.mez(tonos(R), lin("#86b04c"), lin("#f7d98a")); di = R.n("ShaderNodeBsdfDiffuse"); em = R.n("ShaderNodeEmission"); R.pon(di.inputs[0], cm); R.pon(em.inputs[0], cm); em.inputs[1].default_value = .16; su = R.n("ShaderNodeAddShader"); R.pon(su.inputs[0], di.outputs[0]); R.pon(su.inputs[1], em.outputs[0]); R.pon(o.inputs[0], bruma(R, su.outputs[0]))
    q = [(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)]; ca8 = [(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5)]; me = bpy.data.meshes.new("mota"); me.from_pydata(q, [], ca8); me.materials.append(m); me.polygons.foreach_set("use_smooth", np.ones(8, bool)); mo = bpy.data.objects.new("mota", me); xyz, pas, D = motas(); tn = N.tono(xyz[:, 0], xyz[:, 1])
    aa, bb, _ = N.abanico(xyz[:, 0], xyz[:, 1]); man = N.sm(.50, .74, N.ruido(aa / 5.2 + 2, bb / 3.4 + 5) * .72 + N.ruido(aa / 1.7 + 9, bb / 1.3 + 1) * .28)
    def siembra(nombre, capa_, k, alto):
        k = k & (rn.random(len(D)) < .66 * (.55 + .45 * tn)); ch = rn.random(k.sum()) < .015 + .30 * man[k]; rr = pas[k] * np.where(ch, .225, .130) * rn.uniform(.74, 1.26, k.sum()) * (.80 + .30 * tn[k]); reparte(nombre, capa_, xyz[k] + np.stack([0 * rr, 0 * rr, alto * np.maximum(1, D[k] / lod) + rr], -1), [mo] if nombre == "motas" else [mo.copy()], 1, 1, rr); print("MOTAS", nombre, k.sum())
    ce = D < CE; siembra("motas", "pasto", borde(xyz[:, 0], xyz[:, 1]) & ~ce, .15); siembra("motas_p", "prado", borde(xyz[:, 0], xyz[:, 1]) & ce & (rn.random(len(D)) < .30), .34)
    # el terreno vacío, antes de la obra: pradera en todo el lote
    E, ee = parejo(CE - 5, 1700, 6, lambda x, y, e: x > -1e9); reparte("prado_v", "campo_v", E, ced, 1.0, 1.5, ho(E, .62, .66) * ee); siembra("motas_v", "campo_v", ~ce, .15); print("PASTO", len(A), len(B), len(F), len(E))
# ---------------- árboles: encinos y jacarandas de copa ancha, con nubes de follaje separadas que dejan ver ramas y cielo, el lado del sol encendido y la panza en sombra
def _abre(cand, n, rn):
    """de muchos lugares posibles, n bien repartidos"""
    q = [int(rn.integers(len(cand)))]; d = np.linalg.norm(cand - cand[q[0]], axis=1)
    while len(q) < n: i = int(np.argmax(d * rn.uniform(.86, 1, len(d)))); q.append(i); d = np.minimum(d, np.linalg.norm(cand - cand[i], axis=1))
    return cand[q]
def _u(v): return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)
def arbol(sem=0, alto=7.5, hoja="hoja1", n=150000, tam=.10):
    def hace():
        rn = np.random.default_rng(100 + sem); r = random.Random(sem); m = Malla(); lejos = n < 40000; R = alto * rn.uniform(.46, .56); zb = alto * rn.uniform(.22, .28); zc = zb + (alto - zb) * .34; sube, baja = (alto - zc) * .90, (zc - zb) * .92; ov = np.array([rn.uniform(.92, 1.12), rn.uniform(.88, 1.06), 1])
        # nubes de follaje sobre una copa de sombrilla, dispareja a propósito
        c = _u(rn.normal(size=(900, 3))); c = c[c[:, 2] > -.42]; t = rn.uniform(.42, 1, (len(c), 1)) ** .45; c = c * t * np.where(c[:, 2:] > 0, np.array([[R * .88, R * .88, sube]]), np.array([[R * .88, R * .88, baja]])) * ov + (0, 0, zc); c[:, 2] += np.sin(np.arctan2(c[:, 1], c[:, 0]) * 2 + sem) * alto * .05 + rn.normal(size=len(c)) * alto * .02; nn = 19 if lejos else 34; c = _abre(c, nn, rn); rc = R * (.15 + .17 * rn.random(nn) ** .8) * (1.15 - .28 * np.clip((c[:, 2] - zc) / sube, 0, 1))
        # ramas: del tronco a cada nube y de ahí a su orilla
        pts = [tuple(p) for p in c] + ([] if lejos else [tuple(c[i] + _u(rn.normal(size=3) + (0, 0, .35)) * rc[i] * .86 * (1, 1, .72)) for i in range(nn) for _ in range(9)]); pts = sorted(pts[:nn], key=lambda p: p[0] ** 2 + p[1] ** 2 + (p[2] - alto * .3) ** 2) + pts[nn:]
        nd = [np.array([0, 0, 0.]), np.array([.016 * alto * r.uniform(-1, 1), .016 * alto * r.uniform(-1, 1), alto * .11]), np.array([.03 * alto * r.uniform(-1, 1), .03 * alto * r.uniform(-1, 1), zb * .92])]; pa = [-1, 0, 1]; pun = []
        for p in pts:
            p = np.array(p); A = np.array(nd); d = np.linalg.norm(A - p, axis=1) + 1.5 * np.maximum(0, A[:, 2] - p[2]); d[0] = d[1] = 1e9; j = int(np.argmin(d)); a = nd[j]; L = np.linalg.norm(p - a); k = max(1, int(L / (alto * .07))); prev = j
            for t in range(1, k + 1): u = t / k; q = a + (p - a) * u + np.array([0, 0, .13 * L * math.sin(math.pi * u)]) + (rn.normal(size=3) * L * .045 if t < k else 0); nd.append(q); pa.append(prev); prev = len(nd) - 1
            pun.append(prev)
        w = np.zeros(len(nd)); w[pun] = 1
        for i in range(len(nd) - 1, 0, -1): w[pa[i]] += w[i]
        ra = np.maximum(alto * (.0052 if lejos else .0021) * w ** .47, .007)
        for i in range(1, len(nd)): j = pa[i]; m.cil(tuple(nd[j]), tuple(nd[i]), float(min(ra[j], ra[i] * 1.5) * (1.45 if j == 0 else 1)), "corteza", 12 if w[i] > 40 else 5, r2=float(ra[i]), tapas=False); w[i] > 25 and m.esfera(tuple(nd[i]), float(ra[i]) * .995, "corteza", 12, 8)
        # hojas: en la cáscara de cada nube, más arriba que abajo, con bultos chicos y ramitas que se salen
        V = []; G = []; peso = rc ** 2 / np.sum(rc ** 2)
        for i in range(nn):
            k = int(n * peso[i]); d = _u(rn.normal(size=(k * 2, 3))); d = d[rn.random(len(d)) < np.where(d[:, 2] > -.15, 1, .34)][:k]; k = len(d); q = d * 2.1 + sem * 3.7 + i; bu = N.ruido(q[:, 0] + q[:, 2] * .9, q[:, 1] - q[:, 2] * .6) * .62 + N.ruido(q[:, 0] * 2.6 + 5, q[:, 1] * 2.6 + q[:, 2] * 2.2) * .38; ho = rc[i] * (.46 + 1.02 * bu) * (1 - .50 * rn.random(k) ** 2.4); ho = np.where(rn.random(k) < .05, ho * rn.uniform(1.05, 1.42, k), ho); s = c[i] + d * ho[:, None] * (1, 1, .70); a = _u(d * .75 + rn.normal(size=(k, 3)) * .62 + (0, 0, .42)); b = _u(np.cross(a, rn.normal(size=(k, 3)))); z = np.cross(a, b); t = tam * rn.uniform(.62, 1.25, (k, 1)); V.append(np.stack([s - b * t * .5, s + z * t * .27 + a * t * .10, s + b * t * .5, s - z * t * .27 + a * t * .10], 1).reshape(-1, 3)); G.append(np.full(k, rn.uniform(-1, 1)) * .8 + .5 * (bu - .5))
        # tronco y hojas en una sola malla, de golpe; «nube» es el tono de cada racimo
        T0 = np.array([tuple(v) for v in m.v], np.float32); V = np.concatenate([T0, np.concatenate(V).astype(np.float32)]); G = np.concatenate(G); nh = len(G); lt = np.array([len(f) for f in m.f] + [4] * nh); li = np.concatenate([np.concatenate([np.array(f) for f in m.f]), len(T0) + np.arange(4 * nh)]); me = bpy.data.meshes.new(f"arbolr_{sem}_{hoja}"); me.vertices.add(len(V)); me.vertices.foreach_set("co", V.ravel()); me.loops.add(len(li)); me.loops.foreach_set("vertex_index", li.astype(np.int32)); me.polygons.add(len(lt)); me.polygons.foreach_set("loop_start", (np.cumsum(lt) - lt).astype(np.int32)); me.materials.append(MAT["corteza"]); me.materials.append(MAT[hoja]); me.polygons.foreach_set("material_index", np.r_[np.zeros(len(m.f), np.int32), np.ones(nh, np.int32)]); me.attributes.new("nube", "FLOAT", "FACE").data.foreach_set("value", np.r_[np.zeros(len(m.f)), G].astype(np.float32)); me.update(calc_edges=True); me.polygons.foreach_set("use_smooth", np.ones(len(lt), bool)); return me
    return pz.una(("arbolr", sem, hoja, alto, n), hace)
# ---------------- cielo físico; en los reflejos lleva nubes
def cielo(az, el, f):
    s = bpy.context.scene; w = s.world or bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; w.node_tree.nodes.clear(); R = Red(w); o = R.n("ShaderNodeOutputWorld"); b = R.n("ShaderNodeBackground"); b.name = "cielo"; k = R.n("ShaderNodeTexSky"); tipos = [e.identifier for e in k.bl_rna.properties["sky_type"].enum_items]; k.sky_type = "MULTIPLE_SCATTERING" if "MULTIPLE_SCATTERING" in tipos else "NISHITA"; k.sun_disc = False; k.sun_elevation = math.radians(el); k.sun_rotation = math.radians(az); g = R.n("ShaderNodeTexCoord").outputs["Generated"]; x, y, z = R.xyz(g); zz = R.m("MAXIMUM", z, .06); v = R.n("ShaderNodeCombineXYZ"); R.pon(v.inputs[0], R.m("DIVIDE", x, zz)); R.pon(v.inputs[1], R.m("DIVIDE", y, zz)); nu = R.m("MULTIPLY", R.rango(R.ruido(.55, 7, .58, v.outputs[0]), .50, .66), R.rango(z, .02, .12)); c = R.mez(nu, k.outputs[0], (9.0, 8.6, 8.0)); R.pon(b.inputs[0], c); b.inputs[1].default_value = f; R.pon(o.inputs[0], b.outputs[0]); return b
