import numpy as np, cv2, sys
# puntos en la imagen de 1664 px: u por el lado largo (0 esquina cercana, 1 fondo), v por el frente (0 esquina cercana, 1 izquierda), z alto
X = np.array([[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]], float); x = np.array([[758,657],[1213,411],[410,527],[757,512],[1222,317],[396,408],[916,273]], float)
def dlt(X, x):
    A = []
    for (a, b, c), (u, v) in zip(X, x): A += [[a, b, c, 1, 0, 0, 0, 0, -u*a, -u*b, -u*c, -u], [0, 0, 0, 0, a, b, c, 1, -v*a, -v*b, -v*c, -v]]
    P = np.linalg.svd(np.array(A))[2][-1].reshape(3, 4); return P / P[2, 3]
P = dlt(X, x); pr = lambda q: (lambda h: h[..., :2] / h[..., 2:])(np.concatenate([np.asarray(q, float), np.ones(np.shape(q)[:-1] + (1,))], -1) @ P.T)
print("error", np.abs(pr(X) - x).max(1).round(1)); np.save("P.npy", P)
im = cv2.imread(sys.argv[1]); L = lambda a, b, c, g=2: cv2.line(im, tuple(np.int32(pr(np.array(a, float)))), tuple(np.int32(pr(np.array(b, float)))), c, g, cv2.LINE_AA)
for a in (0, 1):
    for b in (0, 1): L((a, b, 0), (a, b, 1), (0, 0, 255)); L((0, a, b), (1, a, b), (0, 0, 255)); L((a, 0, b), (a, 1, b), (0, 0, 255))
for i in range(-6, 13): L((i / 10, -1, 0), (i / 10, 1.3, 0), (255, 120, 0), 1)
for i in range(-10, 14): L((-.6, i / 10, 0), (1.2, i / 10, 0), (0, 200, 255), 1)
cv2.imwrite("calibra.jpg", im)
# cortes de los dientes: puntas de arriba, lado derecho (v=0) y lado izquierdo (v=1)
for q in ([834,467],[932,424],[1015,390],[1085,357],[1146,331]):
    r = min(((np.hypot(*(pr(np.array([u, 0, 1.])) - q)), u) for u in np.linspace(0, 1, 1001))); print("derecha", q, "u", round(r[1], 3), "a", round(r[0], 1))
for q in ([493,383],[597,355],[689,332],[768,311],[840,291]):
    r = min(((np.hypot(*(pr(np.array([u, 1, 1.])) - q)), u) for u in np.linspace(0, 1, 1001))); print("izquierda", q, "u", round(r[1], 3), "a", round(r[0], 1))
