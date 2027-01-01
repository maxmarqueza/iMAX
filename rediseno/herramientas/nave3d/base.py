# Lo básico para dibujar la nave en Blender sin abrir su ventana: juntar piezas, materiales, tiempos de obra, luz y cámara.
# Todo se mide en metros en el marco de la nave: x a lo largo del frente, y arriba, z hacia el fondo (a Blender pasa como x, z, y).
import bpy, math, os, struct
import numpy as np
from mathutils import Matrix, Vector
GR = math.pi / 180
# ——— medidas de la nave (las de ../fotos/NAVE.md y ../dibujo/portada.h; no se cambian) ———
PN, PK, W0 = 8, 7, 15.0
PL, PA = 54.0, 120.0
PP0, PP1, PF0, PF1, PG0, PG1, PGC = -14.0, 134.0, -44.0, 66.0, 22.0, 34.0, 28.0
ALTA, CANAL, ZOC, HONDO, FONDO, LR, CW, CH = 10.2, 7.4, 1.2, 1.2, 3.6, 12.4, 5.0, 5.2
PAN = [48.75, 56.25, 63.75, 71.25, 78.75, 86.25, 93.75, 101.25]
PTA, PT0 = -.06, .19
def techoY(x): q = x / W0; q -= math.floor(q); return ALTA + (CANAL - ALTA) * q
def marco_(k): return .25 if k == 0 else PL - .25 if k == PK - 1 else k * 9.0
def cl(x, a=0., b=1.): return a if x < a else b if x > b else x
def mz(a, b, t): return a + (b - a) * t
def ss(a, b, x): t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t)
def cae(q): return 1 - (1 - q) ** 3
def lin(c): c = np.asarray(c, float) / 255; return tuple(float(v) for v in np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4))
def azar(s): return np.random.default_rng(s)

# ——— materiales ———
MAT = {}
class Nodos:
    def __init__(s, nombre):
        s.m = bpy.data.materials.new(nombre); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear(); s.sale = s.t.nodes.new('ShaderNodeOutputMaterial'); MAT[nombre] = s.m
    def pon(s, sock, v):
        if v is None: return
        if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, sock)
        elif isinstance(v, (tuple, list)) and sock.type == 'RGBA' and len(v) == 3: sock.default_value = (*v, 1)
        else: sock.default_value = v
    def n(s, tipo, e=None, **kw):
        q = s.t.nodes.new('ShaderNode' + tipo)
        for k, v in kw.items(): setattr(q, k, v)
        for k, v in (e or {}).items(): s.pon(q.inputs[k], v)
        return q
    def mate(s, op, a, b=None, c=None, tope=False):
        q = s.n('Math', operation=op, use_clamp=tope); s.pon(q.inputs[0], a); s.pon(q.inputs[1], b); s.pon(q.inputs[2], c); return q.outputs[0]
    def mezcla(s, f, a, b, modo='MIX'):
        q = s.n('Mix', data_type='RGBA', blend_type=modo); q.inputs[0].default_value = 0; s.pon(q.inputs[0], f); s.pon(q.inputs[6], a); s.pon(q.inputs[7], b); return q.outputs[2]
    def rango(s, x, a, b, c=0., d=1.):
        q = s.n('MapRange', clamp=True); s.pon(q.inputs[0], x); s.pon(q.inputs[1], a); s.pon(q.inputs[2], b); s.pon(q.inputs[3], c); s.pon(q.inputs[4], d); return q.outputs[0]
    def suave(s, x, a, b, c=0., d=1.):
        q = s.n('MapRange', clamp=True, interpolation_type='SMOOTHSTEP'); s.pon(q.inputs[0], x); s.pon(q.inputs[1], a); s.pon(q.inputs[2], b); s.pon(q.inputs[3], c); s.pon(q.inputs[4], d); return q.outputs[0]
    def coord(s): return s.n('TexCoord').outputs['Object']
    def sep(s, v): q = s.n('SeparateXYZ'); s.pon(q.inputs[0], v); return q.outputs
    def comb(s, x=0., y=0., z=0.): q = s.n('CombineXYZ'); s.pon(q.inputs[0], x); s.pon(q.inputs[1], y); s.pon(q.inputs[2], z); return q.outputs[0]
    def ruido(s, v, esc, det=3., rug=.55, dist=0.):
        q = s.n('TexNoise'); s.pon(q.inputs['Vector'], v); s.pon(q.inputs['Scale'], esc); q.inputs['Detail'].default_value = det; q.inputs['Roughness'].default_value = rug; q.inputs['Distortion'].default_value = dist; return q.outputs[0]
    def suerte(s, v): q = s.n('TexWhiteNoise', noise_dimensions='3D'); s.pon(q.inputs['Vector'], v); return q.outputs[0]
    def estira(s, v, x=1., y=1., z=1.): q = s.n('Mapping'); s.pon(q.inputs['Vector'], v); q.inputs['Scale'].default_value = (x, y, z); return q.outputs[0]
    def bache(s, h, fuerza=.3, dist=.01, nor=None): q = s.n('Bump'); s.pon(q.inputs['Height'], h); q.inputs['Strength'].default_value = fuerza; q.inputs['Distance'].default_value = dist; s.pon(q.inputs['Normal'], nor); return q.outputs[0]
    def pinta(s, color, rug=.5, met=0., esp=.5, nor=None, **kw):
        q = s.n('BsdfPrincipled'); s.pon(q.inputs['Base Color'], color); s.pon(q.inputs['Roughness'], rug); s.pon(q.inputs['Metallic'], met); s.pon(q.inputs['Specular IOR Level'], esp); s.pon(q.inputs['Normal'], nor)
        for k, v in kw.items(): s.pon(q.inputs[k.replace('_', ' ')], v)
        return q.outputs[0]
    def fin(s, sh): s.t.links.new(sh, s.sale.inputs[0]); return s.m
def liso(nombre, c, rug=.5, met=0., esp=.5): q = Nodos(nombre); return q.fin(q.pinta(lin(c), rug, met, esp))
def prende(nombre, c, k): q = Nodos(nombre); e = q.n('Emission', {'Color': lin(c), 'Strength': k}); return q.fin(e.outputs[0])

# ——— juntar caras ———
def a_bl(p): return (p[0], p[2], p[1])
class Malla:
    def __init__(s): s.v = []; s.f = []; s.m = []; s.s = []; s.mats = []
    def im(s, mat):
        if mat not in s.mats: s.mats.append(mat)
        return s.mats.index(mat)
    def cara(s, pts, mat, suave=False):
        b = len(s.v); s.v.extend(pts); s.f.append(tuple(range(b, b + len(pts)))); s.m.append(s.im(mat)); s.s.append(suave)
    def caja(s, x0, x1, y0, y1, z0, z1, mat, sin=''):
        if x1 < x0: x0, x1 = x1, x0
        if y1 < y0: y0, y1 = y1, y0
        if z1 < z0: z0, z1 = z1, z0
        b = len(s.v); s.v.extend([(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]); i = s.im(mat)
        for c, q in (('f', (0, 1, 2, 3)), ('a', (5, 4, 7, 6)), ('i', (4, 0, 3, 7)), ('d', (1, 5, 6, 2)), ('t', (3, 2, 6, 7)), ('b', (4, 5, 1, 0))):
            if c not in sin: s.f.append(tuple(b + k for k in q)); s.m.append(i); s.s.append(False)
    def barra(s, a, b, an, al, mat, arriba=(0, 1, 0)):      # barra de sección an × al entre dos puntos
        a, b = np.array(a, float), np.array(b, float); d = b - a; l = np.linalg.norm(d)
        if l < 1e-6: return
        d /= l; u = np.array(arriba, float)
        if abs(d @ u) > .95: u = np.array((1., 0, 0)) if abs(d[0]) < .9 else np.array((0, 0, 1.))
        x = np.cross(d, u); x /= np.linalg.norm(x); y = np.cross(x, d); q = [x * an / 2 + y * al / 2, -x * an / 2 + y * al / 2, -x * an / 2 - y * al / 2, x * an / 2 - y * al / 2]
        k = len(s.v); s.v.extend([tuple(a + p) for p in q] + [tuple(b + p) for p in q]); i = s.im(mat)
        for f in ((0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (3, 2, 1, 0), (4, 5, 6, 7)): s.f.append(tuple(k + j for j in f)); s.m.append(i); s.s.append(False)
    def torno(s, o, eje, perf, mat, k=16, liso_=True):      # perfil [(radio, altura)…] alrededor de un eje
        o = np.array(o, float); e = np.array(eje, float); e /= np.linalg.norm(e); u = np.cross((1., 0, 0) if abs(e[1]) > .9 else (0, 1., 0), e); u /= np.linalg.norm(u); w = np.cross(e, u); i = s.im(mat); an = np.arange(k) * 2 * math.pi / k; b = len(s.v)
        for r, h in perf:
            for a in an: s.v.append(tuple(o + (u * math.cos(a) + w * math.sin(a)) * r + e * h))
        for j in range(len(perf) - 1):
            for q in range(k): s.f.append((b + j * k + q, b + j * k + (q + 1) % k, b + (j + 1) * k + (q + 1) % k, b + (j + 1) * k + q)); s.m.append(i); s.s.append(liso_)
    def tubo(s, a, b, r, mat, k=10, r1=None, tapas=True):
        a = np.array(a, float); b = np.array(b, float); d = b - a; l = float(np.linalg.norm(d)); r1 = r if r1 is None else r1
        if l > 1e-6: s.torno(a, d, ([(1e-4, 0)] if tapas else []) + [(r, 0), (r1, l)] + ([(1e-4, l)] if tapas else []), mat, k)
    def cano(s, pts, r, mat, k=8):
        for a, b in zip(pts[:-1], pts[1:]): s.tubo(a, b, r, mat, k)
        for p in pts[1:-1]: s.bola(p, r, mat, k)
    def bola(s, c, r, mat, k=12, a0=-90, a1=90, n=6): s.torno(c, (0, 1, 0), [(max(1e-4, r * math.cos(q * GR)), r * math.sin(q * GR)) for q in np.linspace(a0, a1, n + 1)], mat, k)
    def perfil(s, pts, x0, x1, mat, tapas=True):            # silueta de lado (z, y) estirada a lo largo de x
        n = len(pts)
        for i in range(n): p, q = pts[i], pts[(i + 1) % n]; s.cara([(x0, p[1], p[0]), (x0, q[1], q[0]), (x1, q[1], q[0]), (x1, p[1], p[0])], mat)
        if tapas: s.cara([(x0, p[1], p[0]) for p in pts], mat); s.cara([(x1, p[1], p[0]) for p in pts[::-1]], mat)
    def perfilz(s, pts, z0, z1, mat, tapas=True):           # silueta de frente (x, y) estirada hacia el fondo
        n = len(pts)
        for i in range(n): p, q = pts[i], pts[(i + 1) % n]; s.cara([(p[0], p[1], z0), (q[0], q[1], z0), (q[0], q[1], z1), (p[0], p[1], z1)], mat)
        if tapas: s.cara([(p[0], p[1], z0) for p in pts], mat); s.cara([(p[0], p[1], z1) for p in pts[::-1]], mat)
    def planta(s, pts, y0, y1, mat, arriba=None):           # figura vista desde arriba (x, z) levantada
        n = len(pts)
        if y1 > y0:
            for i in range(n): p, q = pts[i], pts[(i + 1) % n]; s.cara([(p[0], y0, p[1]), (q[0], y0, q[1]), (q[0], y1, q[1]), (p[0], y1, p[1])], mat)
        s.cara([(p[0], y1, p[1]) for p in pts], arriba or mat)
    def mete(s, o, mueve=None):                             # junta otra malla, movida
        b = len(s.v); s.v.extend([mueve(p) for p in o.v] if mueve else o.v); idx = [s.im(q) for q in o.mats]; s.f.extend([tuple(b + k for k in f) for f in o.f]); s.m.extend([idx[q] for q in o.m]); s.s.extend(o.s); return s
    def datos(s, nombre):
        me = bpy.data.meshes.new(nombre); v = np.array(s.v, np.float64).reshape(-1, 3)[:, [0, 2, 1]]; me.from_pydata(v.tolist(), [], [f[::-1] for f in s.f])
        for q in s.mats: me.materials.append(MAT[q])
        me.polygons.foreach_set('material_index', np.array(s.m, np.int32)); me.polygons.foreach_set('use_smooth', np.array(s.s, bool)); me.update(); return me
def mueve(o=(0, 0, 0), g=0., k=(1, 1, 1)):
    c, s = math.cos(g * GR), math.sin(g * GR)
    def f(p): x, y, z = p[0] * k[0], p[1] * k[1], p[2] * k[2]; return (o[0] + x * c + z * s, o[1] + y, o[2] - x * s + z * c)
    return f
def mallanp(nombre, v, f, mats, mi=None, suave=False, color=None):       # mallas grandes: v (n,3) en marco de la nave, f (m,3|4)
    me = bpy.data.meshes.new(nombre); v = np.asarray(v, np.float32)[:, [0, 2, 1]]; f = np.asarray(f, np.int32)[:, ::-1]; n, k = f.shape
    me.vertices.add(len(v)); me.vertices.foreach_set('co', v.ravel()); me.loops.add(n * k); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(n); me.polygons.foreach_set('loop_start', np.arange(0, n * k, k, dtype=np.int32))
    for q in mats: me.materials.append(MAT[q])
    if mi is not None: me.polygons.foreach_set('material_index', np.asarray(mi, np.int32))
    me.polygons.foreach_set('use_smooth', np.full(n, suave, bool))
    if color is not None: a = me.color_attributes.new('col', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([color, np.ones((len(v), 1))], 1).astype(np.float32).ravel())
    me.update(calc_edges=True); return me

# ——— las piezas y su tiempo: cada una dice, para un avance de obra, si se ve y dónde va ———
PIEZAS = []
def pieza(malla, t=None, nombre='p', mat=None):
    me = malla.datos(nombre) if isinstance(malla, Malla) else malla; ob = bpy.data.objects.new(nombre, me); bpy.context.scene.collection.objects.link(ob)
    if mat is not None: ob.matrix_world = mat
    PIEZAS.append([ob, t, mat, None]); return ob
def sitio(x=0, y=0, z=0, g=0, k=1.):                        # matriz de una copia
    kk = (k, k, k) if isinstance(k, (int, float)) else k; return Matrix.Translation((x, z, y)) @ Matrix.Rotation(-g * GR, 4, 'Z') @ Matrix.Diagonal((kk[0], kk[2], kk[1], 1))
def q_(t, a, d): return cl((t - a) / d)
def nace(q): return max(.02, ss(0, .16, q))
def desde(a): return lambda t: None if t < a else ()
def entre(a, b): return lambda t: () if a <= t < b else None
def hasta(b): return lambda t: () if t < b else None
def llega(a, d, c, dy=0., dz=0., dx=0., giro=0., incl=0., crece=True):       # llega volando a su lugar: c es su centro
    C = Vector(a_bl(c)); ida = Matrix.Translation(-C)
    def f(t):
        q = q_(t, a, d)
        if q <= 0: return None
        if q >= 1: return ()
        r = 1 - cae(q); k = nace(q) if crece else 1; return Matrix.Translation(C + Vector((dx * r, dz * r, dy * r))) @ Matrix.Rotation(-giro * r * GR, 4, 'Z') @ Matrix.Rotation(incl * r * GR, 4, 'X') @ Matrix.Diagonal((k, k, k, 1)) @ ida
    return f
def brota(a, d, c, kx=False, ky=True, kz=False, curva=cae):                 # crece desde un punto, en los ejes que se digan
    C = Vector(a_bl(c)); ida = Matrix.Translation(-C)
    def f(t):
        q = q_(t, a, d)
        if q <= 0: return None
        if q >= 1: return ()
        e = max(.001, curva(q)); return Matrix.Translation(C) @ Matrix.Diagonal((e if kx else 1, e if kz else 1, e if ky else 1, 1)) @ ida
    return f
COLORES = []                                                # (objeto, función): un número de 0 a 1 que el material lee como color del objeto (colado fresco, pasto que prende)
def tiñe(ob, f): COLORES.append([ob, f, None]); return ob
def fresco(a, d): return lambda t: 1 - ss(0, 1, (t - a) / d)
LEJOS = Matrix.Translation((0, 0, -4000))                   # las piezas que no tocan no se apagan, se mandan lejos, bajo tierra: si Blender quita y pone piezas entre un cuadro y otro, a veces otras pierden su color y salen negras
def esconde(L):
    for o in L: o.matrix_world = LEJOS
def acomoda(t):                                             # pone todo como va en ese avance; lo que devuelve cada pieza se mide desde su propio sitio
    for p in COLORES:
        v = round(p[1](t), 3)
        if v != p[2]: p[0].color = (v, v, v, 1); p[2] = v
    for p in PIEZAS:
        ob, f, mat, est = p
        if f is None: continue
        r = f(t)
        if r is None:
            if est != 2: ob.matrix_world = LEJOS; p[3] = 2
        elif isinstance(r, Matrix) or est != 0:
            ob.matrix_world = (mat @ r if mat is not None else r) if isinstance(r, Matrix) else (mat if mat is not None else Matrix.Identity(4)); p[3] = 1 if isinstance(r, Matrix) else 0

# ——— lo que sale del dibujador en C++ ———
class Maqueta:
    def __init__(s, ruta):
        b = open(ruta, 'rb').read(); i = 0; s.quieta = []; s.cam = []; s.pt = []
        for q in range(2):
            s.quieta.append(np.frombuffer(b, np.float32, 6, i)); i += 24; a = np.frombuffer(b, np.float32, 536 * 7, i).reshape(536, 7); i += 536 * 28; s.cam.append(a[:, :6]); s.pt.append(a[:, 6])
        n, = struct.unpack_from('i', b, i); i += 4; s.via = np.frombuffer(b, np.float32, n * 3, i).reshape(n, 3); i += n * 12; s.red = []
        for q in range(2):
            x0, z0, p, nx, nz = np.frombuffer(b, np.float32, 5, i); i += 20; nx, nz = int(nx), int(nz); s.red.append((float(x0), float(z0), float(p), np.frombuffer(b, np.float32, nx * nz, i).reshape(nz, nx))); i += nx * nz * 4
        n, = struct.unpack_from('i', b, i); i += 4; s.arbol = np.frombuffer(b, np.float32, n * 3, i).reshape(-1, 2, 3)
    def alto(s, x, z):
        for x0, z0, p, h in s.red:
            a, b = (x - x0) / p, (z - z0) / p
            if 0 <= a < h.shape[1] - 1 and 0 <= b < h.shape[0] - 1: i, j = int(a), int(b); u, v = a - i, b - j; return float((h[j, i] * (1 - u) + h[j, i + 1] * u) * (1 - v) + (h[j + 1, i] * (1 - u) + h[j + 1, i + 1] * u) * v)
        return 0.
def lee_piezas(ruta):
    b = open(ruta, 'rb').read(); i = 0; r = {}
    while i < len(b): n = b[i:i + 24].split(b'\0')[0].decode(); m, = struct.unpack_from('i', b, i + 24); i += 28; r[n] = np.frombuffer(b, np.float32, m * 33, i).reshape(-1, 11); i += m * 132
    return r

# ——— cámara, luz y motor ———
def camara():
    c = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', c); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o; c.sensor_fit = 'HORIZONTAL'; c.clip_start = .5; c.clip_end = 4000; return o
def apunta(o, v):                                           # v: x, y, z, giro, sube, campo (radianes), como en C++
    g, s = float(v[3]), float(v[4]); d = Vector((math.sin(g) * math.cos(s), math.cos(g) * math.cos(s), math.sin(s))); r = Vector((math.cos(g), -math.sin(g), 0)); u = r.cross(d); m = Matrix((r, u, -d)).transposed().to_4x4(); m.translation = (float(v[0]), float(v[2]), float(v[1])); o.matrix_world = m; o.data.angle = float(v[5])
SOL = np.array((-.76, .47, -.46)); SOL /= np.linalg.norm(SOL)      # el mismo sol que da la sombra en el campo (../dibujo/portada.h)
def luz(sol=4.6, cielo=.80):
    s = bpy.context.scene; l = bpy.data.lights.new('sol', 'SUN'); l.energy = sol; l.color = (1, .875, .69); l.angle = .9 * GR; o = bpy.data.objects.new('sol', l); d = Vector(a_bl(SOL)); o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); s.collection.objects.link(o)
    w = bpy.data.worlds.new('cielo'); s.world = w; w.use_nodes = True; t = w.node_tree; t.nodes.clear(); sale = t.nodes.new('ShaderNodeOutputWorld'); tc = t.nodes.new('ShaderNodeTexCoord'); se = t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(tc.outputs['Generated'], se.inputs[0]); ra = t.nodes.new('ShaderNodeValToRGB'); t.links.new(se.outputs[2], ra.inputs[0]); cr = ra.color_ramp; cr.elements[0].position = 0; cr.elements[0].color = (.60, .70, .83, 1); cr.elements[1].position = 1; cr.elements[1].color = (.07, .19, .45, 1); e = cr.elements.new(.22); e.color = (.27, .44, .71, 1)
    b1 = t.nodes.new('ShaderNodeBackground'); t.links.new(ra.outputs[0], b1.inputs[0]); b1.inputs[1].default_value = 1.15; b2 = t.nodes.new('ShaderNodeBackground'); b2.inputs[0].default_value = (.50, .62, .86, 1); b2.inputs[1].default_value = cielo; lp = t.nodes.new('ShaderNodeLightPath'); mx = t.nodes.new('ShaderNodeMixShader'); t.links.new(lp.outputs['Is Glossy Ray'], mx.inputs[0]); t.links.new(b2.outputs[0], mx.inputs[1]); t.links.new(b1.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], sale.inputs[0])
def motor(an, al, muestras=64, rayos=6):
    bpy.ops.preferences.addon_enable(module='cycles') if 'cycles' not in bpy.context.preferences.addons else None; p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = d.type == 'METAL'
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles; c.device = 'GPU'; c.samples = muestras; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.adaptive_min_samples = 16; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_use_gpu = True; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'; c.denoising_prefilter = 'FAST'; c.max_bounces = rayos; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.transmission_bounces = 4; c.transparent_max_bounces = 12; c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 4; c.seed = 7
    r = s.render; r.film_transparent = True; r.use_persistent_data = True; r.resolution_x = an; r.resolution_y = al; r.resolution_percentage = 100; r.filter_size = 1.3; i = r.image_settings; i.file_format = 'OPEN_EXR'; i.color_mode = 'RGBA'; i.color_depth = '16'; i.exr_codec = 'DWAB'; s.view_settings.view_transform = 'Raw' if 'Raw' in [q.name for q in type(s.view_settings).bl_rna.properties['view_transform'].enum_items] else 'Standard'
