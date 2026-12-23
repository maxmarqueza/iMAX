# Opción B: la misma nave separada en cuatro capas (terreno, nave, estructura y cubierta), cada una fotografiada sola con la misma cámara.
# Blender -b --factory-startup -P capas_placas.py -- <carpeta> <ancho> <muestras> <capa>     deja <carpeta>/<capa>/ con placas, cantos y datos; después, capas_web.py
import sys, os, json, math, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, parque_placas as pp, parque_lineas as pl
from base import *; import tintas, luz, piezas as pz, escena as e, parque as modelo, parque_nave as n
from parque import hilo, cadena, pon, rect, zona, copia, redondo
CAM = dict(p=(-212, -258, 204), t=(34, 22, 14), lente=85.7, sx=-.2113, sy=.0638); pp.CAM.update(CAM)
BASE = (-3.0, -8.5, 74.5, 61.5)                       # la base de la maqueta
CAPA = {"terreno": lambda c: not c.startswith(("n1_muros", "n1_techo", "n1_interior", "n1_piso", "ob_")), "nave": lambda c: c.startswith(("n1_muros", "n1_interior", "n1_piso")), "estructura": lambda c: c == "ob_estructura", "cubierta": lambda c: c == "n1_techo"}
def terreno():
    zona("suelo"); m = Malla(); rect(m, -900, -900, 900, 900, -2.6, "estudio"); pon(m, "mesa", "mesa", tipo="mesa"); x0, y0, x1, y1 = BASE; e.PATIO = (x0, y0, x1, 0.0); copia(e.suelo, None, "", lambda q, c, m, k: q not in ("calle", "registros") and k.get("tipo") != "pintura")
    m = Malla(); [m.caja(12 * i + 6.03, 0, -.3, 12 * i + 12.25, n.Y0, .012, "patio", "b") for i in range(1, 6)]; m.caja(x0, 0, -.3, 12.25, n.Y0, .012, "patio", "b"); m.caja(x0, n.Y0, -.3, x1, y1, .011, "patio", "b"); m.caja(n.X1 + .3, 0, -.3, x1, n.Y0, .011, "patio", "b"); pon(m, "losa_g", "suelo", tipo="losa")
    m = Malla(); p = redondo(x0, y0, x1, y1, .05, 1); k = len(p); [m.cara([(*p[i], -2.6), (*p[(i + 1) % k], -2.6), (*p[(i + 1) % k], .012), (*p[i], .012)], "fascia") for i in range(k)]; pon(m, "canto", "suelo", tipo="muro"); [hilo((*p[i], z), (*p[(i + 1) % k], z), "orilla") for i in range(k) for z in (.02, -2.6)]
    # cimentación: zapatas y contratrabes en la huella de la nave
    m = Malla(); rect(m, 0, n.Y0, n.X1, n.Y1, .02, "asfalto"); ys = [n.Y0 + (n.Y1 - n.Y0) * j / 4 for j in range(5)]
    for y in ys: m.caja(0, y - .35, .02, n.X1, y + .35, .35, "concreto")
    for i in range(7): m.caja(12 * i - .35, n.Y0, .02, 12 * i + .35, n.Y1, .35, "concreto"); [m.caja(12 * i - 1.3, y - 1.3, .02, 12 * i + 1.3, y + 1.3, .6, "gris_m") for y in ys]
    pon(m, "cimientos", "suelo", tipo="suelo"); m = Malla()
    for i in range(1, 6):
        for x in (12 * i + .25, 12 * i + 6.03): m.caja(x - .14, -1.2, 0, x + .14, n.Y0, .55, "concreto")
    pon(m, "pretiles", "sitio", tipo="suelo")
def todo():
    n.COMPLETA = True; terreno(); n.nave(); zona("n1_piso"); m = Malla(); m.caja(0, n.Y0, -.55, n.X1, n.Y1, .02, "pulido"); m.caja(-1.6, -2.4, -.55, 12, n.Y0 + 4, .02, "pulido"); pon(m, "firme", "n1_piso", tipo="losa")
    zona("n1_techo"); m = Malla(); x0, y0, x1, y1 = .4, n.Y0 + .4, n.X1 - .4, n.Y1 - .4; m.caja(x0, y0, n.H - .7, x1, y1, n.H - .01, "fascia"); pon(m, "canto_t", "n1_techo", tipo="muro"); [hilo((12 * i, y0, n.H + .01), (12 * i, y1, n.H + .01), "junta") for i in range(1, 6)]; n.obra()
    zona("lote1"); e.pon = modelo._pon; c = "n1_camiones"; e.camion_en(1, 0, "cab_bla", "logo", "cab_azul", c); e.camion_en(3, 0, "cab_tinta", None, "cab_tinta", c); e.camion_en(4, 0, "cab_azul", "logo", "cab_azul", c)
if __name__ == "__main__":
    a = sys.argv[sys.argv.index("--") + 1:]; sal, w, mu, capa = a[0] + "/" + a[3], int(a[1]), int(a[2]), a[3]; os.makedirs(sal, exist_ok=True); si = CAPA[capa]; mats = tintas.crear(os.environ["IMAX_LOGOS"]); todo(); pp.identidades(); h = round(w / pp.ASP); luz.preparar(w, h, mu); cam = pp.camara_placa(); s = bpy.context.scene; bpy.context.view_layer.update()
    s.view_settings.view_transform = "Raw"; s.view_settings.look = "None"; s.view_settings.exposure = 0; s.cycles.adaptive_threshold = .02; pl.saca(sal + "/lineas.npz", si); zonas = {"terreno": ("suelo", "lote1"), "nave": ("n1_muros", "n1_interior", "n1_piso"), "estructura": ("ob_estructura",), "cubierta": ("n1_techo",)}[capa]
    json.dump(dict(cam=CAM, sol=pp.SOL, margen=[pp.IZQ, pp.DER, pp.ARR, pp.ABA], ancho=w * 3 // 2, alto=h * 3 // 2, materiales=mats, quietos=[[pp.pieza(o), *(round(v, 4) for q in list(o.matrix_world)[:3] for v in q)] for c, col in CAPAS.items() if si(c) for o in col.objects if pp.pieza(o)], hilos=[[*(round(v, 3) for v in x), *(round(v, 3) for v in y), k, 0] for x, y, k, c in modelo.HILOS if c in zonas]), open(sal + "/parque.json", "w"))
    for c, col in CAPAS.items(): col.hide_render = not si(c)
    pp.pases(sal, capa, w, h, mu)
