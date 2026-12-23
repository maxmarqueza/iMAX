# Colores, sol, cielo y capas de la portada con colores reales. La imagen de la nave sale con transparencia; el terreno solo entrega su luz (blanco = sol pleno)
import bpy, math, numpy as np
import insti_color as ic, insti_luz as il, luz, natural as N, natural_real as RE
N.REAL = RE
from base import *
SOLES = {"a": (156, 21), "b": (128, 23), "b-alta": (118, 24)}; SOL = SOLES["a"]; COLOR = {**ic.CLARO, **dict(panel="#e2e4e3", blanco="#e9e9e6", cubierta="#dadddd", losa="#e4e0d8", marino="#12305f", marino2="#0c2249", marco="#1a2a44", acero_b="#41618c", rack="#41618c", junta="#b9c0c8", cab_tinta="#12326a", gris="#aeb6bf", gris2="#d5d9dc", puerta="#e9edef", firme="#d0ccc3", interior="#e9e2d4",
    cristal_n="#35597f", cristal_c="#6f97bb", solar_n="#142a50", plafon="#a97f58", madera="#95704c", madera2="#8a6443", piedra="#a99a86", piedra2="#b8aa96", piedra3="#8f8170", deck="#b9a78c", piso_i="#cfc5b4", azul1="#1a4182", azul2="#1e498b", azul3="#173c78", corteza="#6a5442", auto_bla="#eef0f1", auto_neg="#15181d", auto_pla="#b9bec4", auto_azu="#17356a", auto_gri="#5d646c", caja_t="#ebebe8",
    camisa_b="#eef1f4", camisa_a="#24467e", camisa_g="#4a5563", mezclilla="#22304a", piel1="#b88763", piel2="#8f6244", pelo="#1d1713", zapato="#17120f", bulto3="#2b4a78")}
HOJA = dict(hoja_b="#4f7a2c", hoja_i="#5d7f33", hoja_2="#86963a", hoja1="#5f8238", hoja2="#7a9440", agave="#7f9a86", zacate="#c2ab62", seto="#46692c")
def pinta():
    P = dict(pinta=COLOR, hoja=HOJA["hoja_i"], cristal="#5d86ad", agua="#1d4a7c"); ic.pinta(P)
    for n, c in HOJA.items():
        for q in ic.nodos(MAT[n], "BSDF_DIFFUSE"): q.inputs[0].default_value = (*ic.lin(c), 1)
        for q in ic.nodos(MAT[n], "BSDF_TRANSLUCENT"): v = ic.lin(c); q.inputs[0].default_value = (min(1, v[0] * 1.5), min(1, v[1] * 1.35), v[2] * .7, 1)
    for q in ic.nodos(MAT["cristal"], "BSDF_TRANSPARENT"): q.inputs[0].default_value = (.86, .93, .97, 1)
    for q in ic.nodos(MAT["cristal"], "MIX_SHADER"): q.inputs[0].default_value = .74
    for q in ic.nodos(MAT["cristal_c"], "BSDF_TRANSPARENT"): q.inputs[0].default_value = (.80, .88, .95, 1)
def lamparas():
    for z, y1, w in ((8.35, 14, 1000), (4.3, 14, 720)): ic.lampara("adentro", -18.5, -.5, 5, y1, z, w * 3.6, (1, .80, .54))
    ic.lampara("sala", -12, 5.5, 3, 12, 12.6, 1300, (1, .80, .54)); ic.lampara("andenes", 9, 10.6, 96, 13, 5.3, 500, (1, .86, .68))
def revela(L, exp):
    """de luz a color: curva de película (la misma de historia/src/natural/glsl.js)"""
    x = np.maximum(L * exp, 0) * .72; t = np.clip(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0, 1); return np.where(t <= .0031308, t * 12.92, 1.055 * np.maximum(t, 1e-6) ** (1 / 2.4) - .055)
def preparar(cual, w, n):
    p, g, l, al, sx, sy = N.CAM[cual]; g = math.radians(g); luz.camara(p, (p[0] + math.sin(g), p[1] + math.cos(g), p[2]), l, sx, sy); bpy.context.scene.camera.data.clip_end = 6000; luz.preparar(w, round(w * al), n); s = bpy.context.scene; s.view_settings.view_transform = "Raw"; s.view_settings.look = "None"; s.view_settings.exposure = 0; luz.sol(*SOL, FS, CS, .55); RE.cielo(*SOL, FC); s.cycles.max_bounces = 7; s.render.film_transparent = True; return s
def escena(cual):
    global SOL
    if cual[1:2] == "-": N.OP, N.TOMA = cual[0], cual
    RE.CUAL = cual; SOL = SOLES.get(cual, SOLES[N.OP]); r = N.escena(cual); I = N.I; I.mat("rampa", .6); COLOR["rampa"] = "#c8c3b8"; pinta(); lamparas()
    for o in capa("estructura").objects:          # las rampas son concreto, no terreno
        for i, m in enumerate(o.data.materials):
            if m.name.startswith("suelo"): o.data.materials[i] = MAT["rampa"]
    RE.viste(); RE.suelo(); RE.pasto(cual); return r
FS, CS, FC, EXP = 5.3, (1, .81, .56), .092, 1.04          # sol, su color, cielo y exposición
