# Materiales: todo procedural (sin texturas bajadas de internet), salvo el logo.
import bpy, math
from base import MAT

class N:
    """Atajos para armar nodos: cada función regresa la salida lista para conectar"""
    def __init__(s, nt): s.nt = nt; s.n = nt.nodes; s.l = nt.links
    def nodo(s, tipo, **p):
        x = s.n.new(tipo)
        for k, v in p.items(): setattr(x, k, v)
        return x
    def pon(s, sock, v):
        if v is None: return
        if hasattr(v, "is_output"): s.l.new(v, sock)
        elif isinstance(v, (tuple, list)) and len(v) == 3 and sock.type == "RGBA": sock.default_value = (*v, 1)
        else: sock.default_value = v
    def mat(s, op, a, b=0.0, c=None, tope=False):
        x = s.nodo("ShaderNodeMath", operation=op, use_clamp=tope); s.pon(x.inputs[0], a); s.pon(x.inputs[1], b)
        if c is not None: s.pon(x.inputs[2], c)
        return x.outputs[0]
    def vec(s, op, a, b=(0, 0, 0)): x = s.nodo("ShaderNodeVectorMath", operation=op); s.pon(x.inputs[0], a); s.pon(x.inputs[1], b); return x.outputs[0]
    def mezcla(s, a, b, f, modo="MIX"):
        x = s.nodo("ShaderNodeMix", data_type="RGBA", blend_type=modo); s.pon(x.inputs[0], f); s.pon(x.inputs[6], a); s.pon(x.inputs[7], b); return x.outputs[2]
    def mundo(s): return s.nodo("ShaderNodeNewGeometry").outputs["Position"]
    def objeto(s): return s.nodo("ShaderNodeTexCoord").outputs["Object"]
    def normal(s): return s.nodo("ShaderNodeNewGeometry").outputs["Normal"]
    def azar(s): return s.nodo("ShaderNodeObjectInfo").outputs["Random"]
    def isla(s): return s.nodo("ShaderNodeNewGeometry").outputs["Random Per Island"]
    def escala(s, v, e): x = s.nodo("ShaderNodeMapping"); s.pon(x.inputs[0], v); x.inputs[3].default_value = e; return x.outputs[0]
    def giro(s, v, r): x = s.nodo("ShaderNodeMapping"); s.pon(x.inputs[0], v); x.inputs[2].default_value = r; return x.outputs[0]
    def ruido(s, v, e, d=4, r=0.55, dist=0): x = s.nodo("ShaderNodeTexNoise"); s.pon(x.inputs["Vector"], v); x.inputs["Scale"].default_value = e; x.inputs["Detail"].default_value = d; x.inputs["Roughness"].default_value = r; x.inputs["Distortion"].default_value = dist; return x.outputs[0]
    def voro(s, v, e, que="F1", salida=0): x = s.nodo("ShaderNodeTexVoronoi", feature=que); s.pon(x.inputs["Vector"], v); x.inputs["Scale"].default_value = e; return x.outputs[salida]
    def rampa(s, f, puntos):
        x = s.nodo("ShaderNodeValToRGB"); s.pon(x.inputs[0], f); e = x.color_ramp.elements
        while len(e) < len(puntos): e.new(0.5)
        for q, (p, c) in zip(e, puntos): q.position = p; q.color = (c, c, c, 1) if not isinstance(c, (tuple, list)) else (*c, 1)
        return x.outputs[0]
    def rango(s, f, a, b, c=0.0, d=1.0): x = s.nodo("ShaderNodeMapRange", clamp=True); s.pon(x.inputs[0], f); [s.pon(x.inputs[i + 1], v) for i, v in enumerate((a, b, c, d))]; return x.outputs[0]
    def ejes(s, v): x = s.nodo("ShaderNodeSeparateXYZ"); s.pon(x.inputs[0], v); return x.outputs
    def junta(s, x, y, z): q = s.nodo("ShaderNodeCombineXYZ"); s.pon(q.inputs[0], x); s.pon(q.inputs[1], y); s.pon(q.inputs[2], z); return q.outputs[0]
    def relieve(s, h, fuerza=0.3, dist=0.02): x = s.nodo("ShaderNodeBump"); x.inputs["Strength"].default_value = fuerza; x.inputs["Distance"].default_value = dist; s.pon(x.inputs["Height"], h); return x.outputs[0]
    def mugre(s, d=0.6): x = s.nodo("ShaderNodeAmbientOcclusion", samples=6); x.inputs["Distance"].default_value = d; return x.outputs["AO"]
    def matiz(s, c, h=0.5, sat=1.0, v=1.0): x = s.nodo("ShaderNodeHueSaturation"); s.pon(x.inputs["Color"], c); s.pon(x.inputs["Hue"], h); s.pon(x.inputs["Saturation"], sat); s.pon(x.inputs["Value"], v); return x.outputs[0]

LUCES = {}                                       # materiales que alumbran: nombre -> (nodo, fuerza)
def nuevo(nombre, color=(0.8, 0.8, 0.8), rug=0.5, metal=0.0, esp=0.5, capa=0.0, luz=None, normal=None, extra=None):
    m = bpy.data.materials.new(nombre); m.use_nodes = True; n = N(m.node_tree); b = n.n["Principled BSDF"]
    n.pon(b.inputs["Base Color"], color); n.pon(b.inputs["Roughness"], rug); n.pon(b.inputs["Metallic"], metal); n.pon(b.inputs["Specular IOR Level"], esp); n.pon(b.inputs["Coat Weight"], capa); b.inputs["Coat Roughness"].default_value = 0.06
    if normal is not None: n.pon(b.inputs["Normal"], normal)
    if luz: b.inputs["Emission Color"].default_value = (*luz[0], 1); b.inputs["Emission Strength"].default_value = luz[1]; LUCES[nombre] = (b, luz[1])
    MAT[nombre] = m; return m, n, b

def lin(h): h = h.lstrip("#"); return tuple((c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)))

def crear(raiz):
    # ---------------------------------------------------------------- metal pintado
    def pintado(nombre, color, rug=0.36, suc=0.35, mancha=(0.33, 0.30, 0.26), correr=(0.35, 0.35, 0.05), esp=0.45):
        m, n, b = nuevo(nombre); w = n.mundo(); a = n.ruido(n.escala(w, correr), 6, 5, 0.6); g = n.ruido(w, 0.35, 3); s = n.mat("MULTIPLY", n.rango(a, 0.45, 0.85), n.rango(g, 0.35, 0.75)); ao = n.rango(n.mugre(0.35), 0.25, 0.95, 1.0, 0.0)
        tono = n.matiz(color, 0.5, 1.0, n.rango(n.azar(), 0, 1, 0.94, 1.04)); c = n.mezcla(tono, mancha, n.mat("MULTIPLY", n.mat("ADD", s, n.mat("MULTIPLY", ao, 0.8)), suc, tope=True))
        n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Roughness"], n.rango(a, 0.2, 0.8, rug - 0.06, rug + 0.16)); b.inputs["Specular IOR Level"].default_value = esp; return m
    pintado("lamina", (0.74, 0.755, 0.765), 0.36, 0.30, correr=(0.5, 0.5, 0.05))
    t = pintado("techo", (0.60, 0.625, 0.65), 0.30, 0.40, mancha=(0.33, 0.32, 0.30), correr=(0.12, 0.6, 0.6)); t.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 0.30
    pintado("acero", (0.80, 0.80, 0.79), 0.42, 0.22); pintado("acero_ama", lin("#ffb400"), 0.4, 0.25); pintado("acero_azul", lin("#1f4f9e"), 0.4, 0.2); pintado("acero_nar", lin("#e8571c"), 0.4, 0.2)
    pintado("negro", (0.022, 0.024, 0.028), 0.42, 0.10, (0.2, 0.19, 0.18)); pintado("grafito", (0.075, 0.085, 0.10), 0.45, 0.12, (0.25, 0.24, 0.22)); pintado("galva", (0.50, 0.52, 0.54), 0.38, 0.2)
    pintado("fascia", (0.80, 0.81, 0.82), 0.4, 0.15); pintado("cortina", (0.66, 0.675, 0.69), 0.42, 0.3); pintado("rojo", (0.45, 0.02, 0.015), 0.4, 0.15); pintado("verde_m", (0.03, 0.16, 0.08), 0.45, 0.15); pintado("gris_m", (0.30, 0.32, 0.34), 0.45, 0.2)
    nuevo("cromo", (0.75, 0.76, 0.78), 0.12, 1.0); nuevo("aluminio", (0.62, 0.63, 0.65), 0.32, 1.0); nuevo("hule", (0.018, 0.018, 0.02), 0.72, esp=0.3); nuevo("plastico", (0.03, 0.032, 0.036), 0.5)
    # ---------------------------------------------------------------- ladrillo (dos tonos, como en las naves reales) con junta y relieve
    def ladrillo(nombre, c1, c2, c3):
        m, n, b = nuevo(nombre, rug=0.88, esp=0.25); w = n.mundo(); e = n.ejes(w); no = n.ejes(n.normal()); u = n.mezcla(n.junta(e[0], e[2], 0), n.junta(e[1], e[2], 0), n.mat("GREATER_THAN", n.mat("ABSOLUTE", no[0]), 0.7))
        t = n.nodo("ShaderNodeTexBrick", offset=0.5, offset_frequency=2, squash=1.0); n.pon(t.inputs["Vector"], u); t.inputs["Scale"].default_value = 1.0; t.inputs["Brick Width"].default_value = 0.30; t.inputs["Row Height"].default_value = 0.105; t.inputs["Mortar Size"].default_value = 0.009; t.inputs["Mortar Smooth"].default_value = 0.2; t.inputs["Bias"].default_value = 0.0
        t.inputs["Color1"].default_value = (*c1, 1); t.inputs["Color2"].default_value = (*c2, 1); t.inputs["Mortar"].default_value = (*c3, 1)
        g = n.ruido(w, 0.8, 4); f = n.ruido(w, 14, 3); c = n.mezcla(t.outputs[0], (0.16, 0.11, 0.09), n.mat("MULTIPLY", n.rango(g, 0.45, 0.8), 0.30)); c = n.matiz(c, 0.5, 1.0, n.rango(f, 0.25, 0.75, 0.82, 1.14)); c = n.mezcla(c, (0.55, 0.50, 0.46), n.mat("MULTIPLY", n.rango(e[2], 0.0, 0.7, 1, 0), 0.22))
        n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Normal"], n.relieve(n.mat("ADD", n.mat("MULTIPLY", t.outputs[1], -1.0), n.mat("MULTIPLY", f, 0.35)), 0.55, 0.012))
    ladrillo("ladrillo", (0.335, 0.125, 0.088), (0.43, 0.185, 0.13), (0.46, 0.41, 0.37)); ladrillo("ladrillo2", (0.41, 0.235, 0.145), (0.50, 0.31, 0.20), (0.50, 0.46, 0.41))
    # ---------------------------------------------------------------- pisos
    m, n, b = nuevo("patio", rug=0.85, esp=0.3); w = n.mundo(); t = n.nodo("ShaderNodeTexBrick", offset=0.0, squash=1.0); n.pon(t.inputs["Vector"], w); t.inputs["Scale"].default_value = 1; t.inputs["Brick Width"].default_value = 4.0; t.inputs["Row Height"].default_value = 4.0; t.inputs["Mortar Size"].default_value = 0.014; t.inputs["Mortar Smooth"].default_value = 0.3
    t.inputs["Color1"].default_value = (0.335, 0.33, 0.315, 1); t.inputs["Color2"].default_value = (0.41, 0.40, 0.385, 1); t.inputs["Mortar"].default_value = (0.10, 0.10, 0.10, 1)
    a, g, f, h = n.ruido(w, 0.16, 5, 0.6), n.ruido(w, 1.1, 5, 0.65), n.ruido(w, 22, 3), n.ruido(n.escala(w, (0.05, 0.7, 1)), 2.4, 5, 0.65)
    c = n.matiz(t.outputs[0], 0.5, 1, n.rango(g, 0.3, 0.72, 0.84, 1.12)); c = n.mezcla(c, (0.14, 0.135, 0.13), n.mat("MULTIPLY", n.rango(a, 0.48, 0.72), 0.38)); c = n.mezcla(c, (0.11, 0.108, 0.105), n.mat("MULTIPLY", n.rango(h, 0.52, 0.76), 0.34)); c = n.mezcla(c, (0.05, 0.048, 0.046), n.mat("MULTIPLY", n.rango(n.voro(w, 0.23), 0.0, 0.10, 1, 0), 0.40)); c = n.matiz(c, 0.5, 1, n.rango(f, 0.3, 0.7, 0.92, 1.08))
    n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Roughness"], n.rango(a, 0.35, 0.75, 0.9, 0.58)); n.pon(b.inputs["Normal"], n.relieve(n.mat("ADD", f, n.mat("MULTIPLY", t.outputs[1], -2.0)), 0.25, 0.006))
    m, n, b = nuevo("asfalto", rug=0.88, esp=0.25); w = n.mundo(); a, g, f = n.ruido(w, 0.25, 5, 0.6), n.ruido(w, 2.0, 5), n.ruido(w, 60, 2); c = n.mezcla((0.050, 0.052, 0.056), (0.105, 0.106, 0.108), n.rango(a, 0.3, 0.75)); c = n.matiz(c, 0.5, 1, n.rango(g, 0.3, 0.7, 0.85, 1.15)); c = n.matiz(c, 0.5, 1, n.rango(f, 0.3, 0.7, 0.75, 1.3)); n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Normal"], n.relieve(f, 0.35, 0.006))
    m, n, b = nuevo("pulido", rug=0.22, esp=0.5); w = n.mundo(); a, g = n.ruido(w, 0.22, 5, 0.6), n.ruido(w, 2.6, 6, 0.65); t = n.nodo("ShaderNodeTexBrick", offset=0.0, squash=1.0); n.pon(t.inputs["Vector"], w); t.inputs["Scale"].default_value = 1; t.inputs["Brick Width"].default_value = 6.0; t.inputs["Row Height"].default_value = 7.0; t.inputs["Mortar Size"].default_value = 0.012; t.inputs["Color1"].default_value = (0.40, 0.405, 0.40, 1); t.inputs["Color2"].default_value = (0.45, 0.455, 0.45, 1); t.inputs["Mortar"].default_value = (0.16, 0.16, 0.16, 1)
    c = n.matiz(t.outputs[0], 0.5, 1, n.rango(g, 0.3, 0.7, 0.88, 1.08)); c = n.mezcla(c, (0.22, 0.215, 0.205), n.mat("MULTIPLY", n.rango(a, 0.45, 0.75), 0.35)); n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Roughness"], n.rango(g, 0.3, 0.75, 0.16, 0.38))
    def concreto(nombre, base, rug=0.8, esc=1.0):
        m, n, b = nuevo(nombre, rug=rug, esp=0.3); w = n.mundo(); a, g, f = n.ruido(w, 0.5 * esc, 5, 0.6), n.ruido(w, 5 * esc, 5, 0.65), n.ruido(w, 40, 2); c = n.matiz(base, 0.5, 1, n.rango(g, 0.3, 0.7, 0.86, 1.1)); c = n.mezcla(c, tuple(q * 0.45 for q in base), n.mat("MULTIPLY", n.rango(a, 0.45, 0.78), 0.4)); c = n.mezcla(c, (0.10, 0.095, 0.085), n.mat("MULTIPLY", n.rango(n.mugre(0.4), 0.2, 0.9, 1, 0), 0.35)); n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Normal"], n.relieve(f, 0.2, 0.004))
    concreto("concreto", (0.46, 0.455, 0.44)); concreto("banqueta", (0.56, 0.55, 0.53)); concreto("concreto_osc", (0.27, 0.27, 0.265)); concreto("guarnicion", (0.60, 0.59, 0.57))
    m, n, b = nuevo("adoquin", rug=0.82, esp=0.3); w = n.mundo(); t = n.nodo("ShaderNodeTexBrick", offset=0.5, squash=1.0); n.pon(t.inputs["Vector"], w); t.inputs["Scale"].default_value = 1; t.inputs["Brick Width"].default_value = 0.8; t.inputs["Row Height"].default_value = 0.4; t.inputs["Mortar Size"].default_value = 0.008; t.inputs["Color1"].default_value = (0.42, 0.40, 0.37, 1); t.inputs["Color2"].default_value = (0.58, 0.56, 0.53, 1); t.inputs["Mortar"].default_value = (0.2, 0.19, 0.18, 1); n.pon(b.inputs["Base Color"], n.matiz(t.outputs[0], 0.5, 1, n.rango(n.ruido(w, 1.5, 5), 0.3, 0.7, 0.85, 1.1))); n.pon(b.inputs["Normal"], n.relieve(n.mat("MULTIPLY", t.outputs[1], -1), 0.4, 0.008))
    # pintura vial gastada
    for q, c in (("raya_ama", lin("#f5b20a")), ("raya_bla", (0.74, 0.74, 0.72)), ("raya_azul", lin("#1f5fb8")), ("raya_roja", (0.5, 0.03, 0.02)), ("raya_verde", (0.05, 0.28, 0.12))):
        m, n, b = nuevo(q, c, 0.6); w = n.mundo(); g = n.mat("MULTIPLY", n.rango(n.ruido(w, 3.2, 6, 0.7), 0.44, 0.56), n.rango(n.ruido(w, 26, 3, 0.6), 0.28, 0.48)); n.pon(b.inputs["Alpha"], n.rango(g, 0.0, 1.0, 0.45, 0.97))
    m, n, b = nuevo("huella", (0.025, 0.025, 0.026), 0.8); w = n.mundo(); n.pon(b.inputs["Alpha"], n.mat("MULTIPLY", n.rango(n.ruido(w, 0.5, 5, 0.6), 0.35, 0.75), n.rango(n.ruido(w, 9, 4), 0.3, 0.8, 0.05, 0.30)))
    m, n, b = nuevo("tierra", rug=0.95, esp=0.15); w = n.mundo(); a, g, f = n.ruido(w, 0.18, 6, 0.62), n.ruido(w, 1.6, 6, 0.65), n.ruido(w, 18, 5, 0.7); c = n.mezcla((0.235, 0.158, 0.100), (0.43, 0.325, 0.228), n.rango(a, 0.34, 0.68)); c = n.mezcla(c, (0.16, 0.112, 0.075), n.mat("MULTIPLY", n.rango(n.ruido(n.escala(w, (0.12, 1.4, 1)), 0.9, 6, 0.7), 0.50, 0.72), 0.65)); c = n.matiz(c, 0.5, 1, n.rango(g, 0.28, 0.72, 0.70, 1.22)); c = n.matiz(c, 0.5, 1, n.rango(f, 0.3, 0.7, 0.8, 1.2)); n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Normal"], n.relieve(n.mat("ADD", n.mat("MULTIPLY", g, 2.0), f), 0.7, 0.05))
    m, n, b = nuevo("pasto", rug=0.9, esp=0.2); w = n.mundo(); a, g, f = n.ruido(w, 0.3, 5, 0.6), n.ruido(w, 3, 5, 0.6), n.ruido(w, 40, 4, 0.8); c = n.mezcla((0.075, 0.108, 0.036), (0.155, 0.190, 0.072), n.rango(a, 0.3, 0.7)); c = n.mezcla(c, (0.25, 0.225, 0.115), n.mat("MULTIPLY", n.rango(g, 0.46, 0.72), 0.55)); c = n.matiz(c, 0.5, 1, n.rango(f, 0.3, 0.7, 0.45, 1.5)); n.pon(b.inputs["Base Color"], c); n.pon(b.inputs["Normal"], n.relieve(f, 0.9, 0.05))
    m, n, b = nuevo("grava", rug=0.9, esp=0.2); w = n.mundo(); v = n.voro(w, 14, "F1", 1); n.pon(b.inputs["Base Color"], n.matiz(n.mezcla((0.42, 0.37, 0.31), (0.60, 0.57, 0.52), n.ejes(v)[0]), 0.5, 1, n.rango(n.voro(w, 14), 0, 0.6, 1.1, 0.5))); n.pon(b.inputs["Normal"], n.relieve(n.voro(w, 14), 0.8, -0.03))
    # ---------------------------------------------------------------- vidrio: transparente con reflejo; deja pasar la luz
    def vidrio(nombre, tinte, base=0.06, rug=0.0):
        m = bpy.data.materials.new(nombre); m.use_nodes = True; n = N(m.node_tree); n.n.remove(n.n["Principled BSDF"]); s = n.n["Material Output"]; f = n.nodo("ShaderNodeFresnel"); f.inputs[0].default_value = 1.5; tr = n.nodo("ShaderNodeBsdfTransparent"); tr.inputs[0].default_value = (*tinte, 1); gl = n.nodo("ShaderNodeBsdfGlossy"); gl.inputs["Roughness"].default_value = rug; gl.inputs["Color"].default_value = (0.95, 0.98, 1, 1)
        x = n.nodo("ShaderNodeMixShader"); atras = n.nodo("ShaderNodeNewGeometry").outputs["Backfacing"]; n.pon(x.inputs[0], n.mat("MULTIPLY", n.mat("ADD", f.outputs[0], base, tope=True), n.mat("SUBTRACT", 1.0, atras))); n.l.new(tr.outputs[0], x.inputs[1]); n.l.new(gl.outputs[0], x.inputs[2]); n.l.new(x.outputs[0], s.inputs[0]); MAT[nombre] = m
    vidrio("vidrio", (0.74, 0.82, 0.84), 0.06); vidrio("vidrio_claro", (0.90, 0.94, 0.94), 0.05); vidrio("vidrio_auto", (0.10, 0.12, 0.13), 0.05); 
    m = bpy.data.materials.new("tragaluz"); m.use_nodes = True; n = N(m.node_tree); b = n.n["Principled BSDF"]; b.inputs["Base Color"].default_value = (0.20, 0.25, 0.28, 1); b.inputs["Roughness"].default_value = 0.12; t = n.nodo("ShaderNodeBsdfTranslucent"); t.inputs[0].default_value = (0.72, 0.82, 0.86, 1); q = n.nodo("ShaderNodeBsdfTransparent"); q.inputs[0].default_value = (0.75, 0.85, 0.88, 1)
    x = n.nodo("ShaderNodeMixShader"); x.inputs[0].default_value = 0.40; n.l.new(t.outputs[0], x.inputs[1]); n.l.new(q.outputs[0], x.inputs[2]); y = n.nodo("ShaderNodeMixShader"); y.inputs[0].default_value = 0.62; n.l.new(b.outputs[0], y.inputs[1]); n.l.new(x.outputs[0], y.inputs[2]); n.l.new(y.outputs[0], n.n["Material Output"].inputs[0]); MAT["tragaluz"] = m
    # ---------------------------------------------------------------- panel solar
    m, n, b = nuevo("solar", rug=0.12, esp=0.6, capa=0.6); e = n.ejes(n.objeto())
    def reja(s, p, w): return n.mat("LESS_THAN", n.mat("ABSOLUTE", n.mat("SUBTRACT", n.mat("FRACT", n.mat("DIVIDE", s, p)), 0.5)), w / p)
    l = n.mat("MAXIMUM", reja(e[0], 0.168, 0.005), reja(e[1], 0.168, 0.005)); n.pon(b.inputs["Base Color"], n.mezcla(n.matiz((0.012, 0.020, 0.052), 0.5, 1, n.rango(n.azar(), 0, 1, 0.8, 1.25)), (0.16, 0.18, 0.22), l))
    # ---------------------------------------------------------------- vehículos
    AUTOS = {"auto_bla": (0.78, 0.78, 0.77), "auto_neg": (0.012, 0.013, 0.015), "auto_gri": (0.20, 0.21, 0.22), "auto_pla": (0.48, 0.49, 0.50), "auto_roj": (0.36, 0.018, 0.015), "auto_azu": (0.02, 0.06, 0.20), "auto_are": (0.40, 0.33, 0.25), "auto_ver": (0.05, 0.09, 0.075)}
    for q, c in AUTOS.items(): nuevo(q, c, 0.32, 0.35 if q in ("auto_gri", "auto_pla", "auto_azu", "auto_are") else 0.0, 0.5, 1.0)
    pintado("caja_t", (0.80, 0.81, 0.82), 0.3, 0.3, correr=(0.4, 0.4, 0.06)); nuevo("cab_azul", lin("#143e86"), 0.28, 0.1, 0.5, 1.0); nuevo("cab_bla", (0.78, 0.79, 0.80), 0.28, 0, 0.5, 1.0); nuevo("cab_tinta", lin("#12243b"), 0.28, 0.15, 0.5, 1.0); nuevo("cab_roja", (0.40, 0.02, 0.018), 0.28, 0.0, 0.5, 1.0)
    nuevo("faro", (0.75, 0.77, 0.80), 0.08, 0.6, luz=((1.0, 0.95, 0.85), 30)); nuevo("calavera", (0.35, 0.01, 0.01), 0.2, luz=((1, 0.03, 0.01), 5)); nuevo("ambar", (0.7, 0.25, 0.01), 0.25, luz=((1, 0.4, 0.03), 4))
    # ---------------------------------------------------------------- mercancía, madera, plantas, gente
    m, n, b = nuevo("carton", rug=0.85, esp=0.2); r = n.azar(); i = n.isla(); w = n.objeto(); c = n.mezcla((0.36, 0.225, 0.115), (0.52, 0.37, 0.22), i); c = n.matiz(c, 0.5, 1, n.mat("MULTIPLY", n.rango(r, 0, 1, 0.75, 1.2), n.rango(n.ruido(w, 8, 4), 0.3, 0.7, 0.88, 1.1))); n.pon(b.inputs["Base Color"], c)
    m, n, b = nuevo("cinta", (0.50, 0.38, 0.22), 0.3); m, n, b = nuevo("etiqueta", (0.8, 0.8, 0.78), 0.5)
    m, n, b = nuevo("emplaye", rug=0.16, esp=0.6); w = n.mundo(); n.pon(b.inputs["Base Color"], n.mezcla((0.50, 0.56, 0.62), (0.72, 0.76, 0.80), n.ruido(w, 5, 4, 0.7))); n.pon(b.inputs["Normal"], n.relieve(n.ruido(n.escala(w, (1, 1, 6)), 7, 4, 0.7), 0.5, 0.03))
    for q, c in (("bulto_azul", lin("#1c4f94")), ("bulto_bla", (0.7, 0.7, 0.68)), ("bulto_ver", (0.06, 0.24, 0.15)), ("bulto_nar", lin("#d9601a")), ("bulto_neg", (0.04, 0.042, 0.05)), ("bulto_ama", lin("#e8a80c"))): nuevo(q, c, 0.5)
    m, n, b = nuevo("madera", rug=0.8, esp=0.2); w = n.mundo(); n.pon(b.inputs["Base Color"], n.matiz(n.mezcla((0.34, 0.215, 0.115), (0.52, 0.36, 0.21), n.ruido(n.escala(w, (1, 7, 7)), 3, 5, 0.6)), 0.5, 1, n.rango(n.isla(), 0, 1, 0.75, 1.15)))
    m, n, b = nuevo("deck", rug=0.6, esp=0.3); w = n.mundo(); n.pon(b.inputs["Base Color"], n.matiz(n.mezcla((0.20, 0.105, 0.05), (0.33, 0.19, 0.10), n.ruido(n.escala(w, (0.6, 8, 8)), 3, 5, 0.6)), 0.5, 1, n.rango(n.isla(), 0, 1, 0.75, 1.2)))
    m, n, b = nuevo("corteza", rug=0.95, esp=0.1); w = n.mundo(); c = n.ruido(n.escala(w, (1, 1, 0.25)), 16, 5, 0.7); n.pon(b.inputs["Base Color"], n.mezcla((0.07, 0.05, 0.036), (0.22, 0.17, 0.125), c)); n.pon(b.inputs["Normal"], n.relieve(c, 0.8, 0.03))
    def hojas(nombre, a, z, tr=0.35):
        m = bpy.data.materials.new(nombre); m.use_nodes = True; n = N(m.node_tree); b = n.n["Principled BSDF"]; s = n.n["Material Output"]; i = n.isla(); c = n.matiz(n.mezcla(a, z, i), n.rango(n.azar(), 0, 1, 0.485, 0.515), 1.0, n.rango(n.ruido(n.mundo(), 0.9, 3), 0.3, 0.7, 0.78, 1.22)); n.pon(b.inputs["Base Color"], c); b.inputs["Roughness"].default_value = 0.55; b.inputs["Specular IOR Level"].default_value = 0.35
        t = n.nodo("ShaderNodeBsdfTranslucent"); n.pon(t.inputs[0], n.matiz(c, 0.49, 1.15, 1.5)); x = n.nodo("ShaderNodeMixShader"); x.inputs[0].default_value = tr; n.l.new(b.outputs[0], x.inputs[1]); n.l.new(t.outputs[0], x.inputs[2]); n.l.new(x.outputs[0], s.inputs[0]); MAT[nombre] = m
    hojas("hoja1", (0.058, 0.108, 0.030), (0.150, 0.215, 0.068)); hojas("hoja2", (0.085, 0.125, 0.052), (0.195, 0.235, 0.105)); hojas("jacaranda", (0.235, 0.165, 0.375), (0.46, 0.37, 0.62), 0.4); hojas("agave", (0.10, 0.175, 0.145), (0.20, 0.30, 0.25), 0.1); hojas("zacate", (0.15, 0.19, 0.05), (0.40, 0.36, 0.16), 0.3); hojas("seto", (0.035, 0.085, 0.022), (0.085, 0.155, 0.04))
    for q, c in (("piel1", (0.36, 0.19, 0.115)), ("piel2", (0.25, 0.125, 0.075)), ("pelo", (0.015, 0.011, 0.009)), ("mezclilla", (0.035, 0.055, 0.11)), ("caqui", (0.30, 0.235, 0.15)), ("camisa_b", (0.68, 0.69, 0.70)), ("camisa_a", (0.10, 0.20, 0.40)), ("camisa_g", (0.13, 0.14, 0.15)), ("chaleco", (0.85, 0.35, 0.01)), ("chaleco2", (0.62, 0.80, 0.03)), ("casco", (0.80, 0.80, 0.78)), ("casco_a", lin("#ffb400")), ("reflejante", (0.75, 0.77, 0.78)), ("zapato", (0.02, 0.018, 0.016))): nuevo(q, c, 0.7, esp=0.25)
    for q, c in (("tela_g", (0.09, 0.10, 0.115)), ("tela_a", lin("#ffc20e")), ("mesa", (0.62, 0.60, 0.56)), ("muro_int", (0.70, 0.695, 0.68)), ("alfombra", (0.15, 0.17, 0.195)), ("tabla", (0.42, 0.28, 0.16)), ("azul_i", lin("#1457b8"))): nuevo(q, c, 0.75, esp=0.3)
    # ---------------------------------------------------------------- luces y pantallas
    nuevo("led", (0.9, 0.9, 0.9), 0.4, luz=((1.0, 0.88, 0.72), 34)); nuevo("led_nave", (0.9, 0.9, 0.9), 0.4, luz=((1.0, 0.90, 0.76), 330)); nuevo("led_logo", (0.9, 0.9, 0.9), 0.4, luz=((1.0, 0.93, 0.84), 130)); nuevo("led_f", (0.9, 0.9, 0.9), 0.4, luz=((0.92, 0.96, 1.0), 22)); nuevo("led_calle", (0.9, 0.9, 0.9), 0.4, luz=((1.0, 0.80, 0.55), 330)); nuevo("luz_verde", (0.02, 0.4, 0.1), 0.3, luz=((0.05, 1.0, 0.25), 6)); nuevo("luz_roja", (0.4, 0.02, 0.02), 0.3, luz=((1.0, 0.04, 0.02), 6)); nuevo("luz_verde_a", (0.03, 0.10, 0.05), 0.15); nuevo("luz_roja_a", (0.12, 0.02, 0.02), 0.15); nuevo("letrero", (0.75, 0.76, 0.78), 0.4, luz=((1.0, 0.98, 0.95), 5))
    m, n, b = nuevo("pantalla", (0.01, 0.012, 0.015), 0.15, luz=((0.4, 0.65, 1.0), 3)); w = n.objeto(); e = n.voro(n.escala(w, (9, 9, 14)), 1, "F1", 1); n.pon(b.inputs["Emission Color"], n.mezcla((0.05, 0.12, 0.25), (0.55, 0.80, 1.0), n.ejes(e)[0]))
    # logo real de IMAX (imagen del sitio) para la fachada y las cajas de tráiler
    for q, arch, base in (("logo", "logo", (0.78, 0.79, 0.80)), ("logo_b", "logo-blanco", lin("#12243b"))):
        m, n, b = nuevo(q, rug=0.35); im = bpy.data.images.load(f"{raiz}/{arch}.png"); t = n.nodo("ShaderNodeTexImage", image=im, extension="CLIP"); n.pon(b.inputs["Base Color"], t.outputs[0]); n.pon(b.inputs["Alpha"], t.outputs[1]); LUCES[q] = (b, 1.6); n.pon(b.inputs["Emission Color"], t.outputs[0]); b.inputs["Emission Strength"].default_value = 1.4
    # ambiente: estudio blanco y naves vecinas en blanco, como maqueta
    nuevo("estudio", (0.80, 0.81, 0.82), 0.9, esp=0.1); nuevo("contexto", (0.70, 0.71, 0.725), 0.9, esp=0.15)
