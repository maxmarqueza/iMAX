# Opción B: junta las cuatro capas (capas_placas.py) en un archivo de partículas; el estado de cada partícula es el número de su capa.
# <python de Blender> capas_web.py <carpeta de placas, ruta completa> <carpeta de salida> <nombre>:<separación>[:x0:x1] …     con IMAGEN=<ruta.png> dibuja la prueba separada
import sys, os, json, time, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0]); sys.dont_write_bytecode = True
import parque_puntos as pp, parque_web as pw
CAPAS = ("terreno", "nave", "estructura", "cubierta"); IW0, IW1 = 1 / 560, 1 / 280; ALTO = (0, 12, 26, 40)
pp.lejania = lambda w: np.ones_like(w); pp.orilla_parque = lambda P: np.ones(P.shape[:-1], np.float32)
def carga(sal, k): d = f"{sal}/{k}"; J = json.load(open(d + "/parque.json")); V = pp.Vista(J); return V, pp.lib(sal), dict(np.load(d + "/lineas.npz")), pp.Placa(d, k, J, V)
def capa(C, i, d):
    V, L, S, Q = C; todo = None if i == 0 else np.ones((V.H, V.W), bool); X, R, K = pp.particulas(Q, S, d, L, todo); return X, R, K, np.full(len(X), i, np.uint8)
if __name__ == "__main__":
    from concurrent.futures import ThreadPoolExecutor as TP
    t0 = time.time(); sal, web = sys.argv[1:3]; pp.lib(sal)          # se compila una vez, antes de repartir el trabajo
    with TP(4) as t: CC = list(t.map(lambda k: carga(sal, k), CAPAS))
    V, L = CC[0][:2]
    for q in sys.argv[3:]:
        n, d, *r = q.split(":")
        with TP(4) as t: s = list(t.map(lambda i: capa(CC[i], i, float(d)), range(4)))
        X, R, K, G = (np.concatenate(z) for z in zip(*s)); pw.empaca(X, R, K, G, V, f"{web}/{n}.bin", *(list(map(float, r)) or [-1e9, 1e9]), IW0, IW1)
        if os.environ.get("IMAGEN"): X = X.copy(); X[:, 2] += np.array(ALTO, np.float32)[G] * (K != 3); pp.dibuja(X, R, V, L, os.environ["IMAGEN"])
    print(round(time.time() - t0, 1), "s")
