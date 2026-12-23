# Cantos vivos de todo lo construido (naves, caseta, vehículos, guarniciones) para trazarlos con partículas.
# Blender -b --factory-startup -P parque_lineas.py -- <carpeta>
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import numpy as np, parque_placas as pp
from base import *; import tintas, parque_nave as parque
cache = {}
# peso del trazo por tipo de pieza: 1 = silueta marcada, menos = línea fina
PESO = dict(hoja=.35, solar=.30, muro=.8, lamina=.45, cancel=.7, remate=1, caballete=.0, canalon=.6, equipo=.7, caseta=1, cubierta=1, letrero=1, muro_logo=1, camion=.8, auto=.7, gente=.6, suelo=.9, losa=.6, rampa=.7, patio=.5, pintura=0, calle=0, mesa=0, arbol=0, palma=0, planta=0, logo=0, mueble=.4, rack=.5, tarima=.4, maquina=.6, turbina=.5, poste=0, barda=.8, tanque=.8, techo=.8, mob=.7, bloque=.6)
def cantos(me):
    """Aristas con ángulo marcado (o de orilla) de una malla, en coordenadas propias"""
    if me.name in cache: return cache[me.name]
    nv, ne, nl, nf = len(me.vertices), len(me.edges), len(me.loops), len(me.polygons); v = np.zeros(nv * 3, np.float32); me.vertices.foreach_get("co", v); v = v.reshape(-1, 3); e = np.zeros(ne * 2, np.int32); me.edges.foreach_get("vertices", e); e = e.reshape(-1, 2); le = np.zeros(nl, np.int32); me.loops.foreach_get("edge_index", le); fn = np.zeros(nf * 3, np.float32); me.polygons.foreach_get("normal", fn); fn = fn.reshape(-1, 3); lt = np.zeros(nf, np.int32); me.polygons.foreach_get("loop_total", lt); lf = np.repeat(np.arange(nf), lt)
    o = np.argsort(le, kind="stable"); a = le[o]; f = lf[o]; ini = np.searchsorted(a, np.arange(ne)); cu = np.bincount(a, minlength=ne); viva = cu == 1; dos = cu == 2; q = np.nonzero(dos)[0]; viva[q] = np.sum(fn[f[ini[q]]] * fn[f[ini[q] + 1]], 1) < .82; cache[me.name] = np.stack([v[e[viva, 0]], v[e[viva, 1]]], 1); return cache[me.name]
def saca(ruta, si=lambda c: True):
    """Guarda los cantos de las capas que pasen el filtro"""
    A, K = [np.zeros((0, 2, 3), np.float32)], [np.zeros((0, 2), np.float32)]
    for c, col in CAPAS.items():
        g = pp.grupo(c)
        for o in col.objects if si(c) else ():
            w = PESO.get(o.get("tipo"), .7)
            if w <= 0 or o.pass_index % 10 in (5, 9): continue
            s = cantos(o.data)
            if not len(s): continue
            M = np.array(o.matrix_world, np.float32); q = s @ M[:3, :3].T + M[:3, 3]; A.append(q); K.append(np.tile([g, w], (len(q), 1)))
    A = np.concatenate(A); K = np.concatenate(K); L = np.linalg.norm(A[:, 1] - A[:, 0], axis=1); ok = L > .05; np.savez(ruta, a=A[ok].astype(np.float32), k=K[ok].astype(np.float32)); print("CANTOS", ok.sum(), "metros", round(L.sum()))
if __name__ == "__main__":
    sal = sys.argv[sys.argv.index("--") + 1]; tintas.crear(os.environ.get("IMAX_LOGOS", pp.RAIZ + "/historia/blender/salida/logos")); parque.todo(("terminada",)); pp.identidades(); bpy.context.view_layer.update(); saca(sal + "/lineas.npz")
