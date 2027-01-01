# Junta todo y toma fotos sueltas o la película. Se corre con Blender sin ventana: ver LEEME.md
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
from base import *
import base, materiales, nave, patio, verde, obra
def terreno(M):                                             # las lomas: tapan lo que queda detrás y se reflejan en los cristales, pero no se dibujan
    for n, (x0, z0, p, h) in enumerate(M.red):
        k = 2 if n == 0 else 2; g = h[::k, ::k].copy(); b, a = g.shape; x, z = np.meshgrid(x0 + np.arange(a) * p * k, z0 + np.arange(b) * p * k); V = np.stack([x, g - (.02 if n == 0 else .9), z], -1).reshape(-1, 3); i = np.arange(a * b).reshape(b, a); F = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)
        if n == 1: c = V[F].mean(1); F = F[~((c[:, 0] > -146) & (c[:, 0] < 346) & (c[:, 2] > -256) & (c[:, 2] < 156))]
        ob = bpy.data.objects.new('terreno%d' % n, mallanp('terreno%d' % n, V, F, ['CAMPO'], suave=True)); bpy.context.scene.collection.objects.link(ob); ob.is_holdout = True
def arma(tmp):
    t0 = time.time(); M = Maqueta(tmp + '/maqueta.bin'); mp = tmp + '/patio.png'
    if not os.path.exists(mp): patio.mapa_patio(mp)
    materiales.todos(mp); terreno(M); nave.arma(nave.cifras()); patio.arma(M, mp); verde.arma(M)
    obra.arma(M, lee_piezas(tmp + '/piezas.bin'))
    luz(); print('armado en %.1f s: %d piezas, %d mallas' % (time.time() - t0, len(PIEZAS), len(bpy.data.meshes)), flush=True); return M
def foto(M, cam, t, v, an, al, sale, muestras=64, corte=None):
    motor(an, al, muestras); r = bpy.context.scene.render; r.use_border = bool(corte)
    if corte: r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = corte; r.use_crop_to_border = True
    apunta(cam, v); acomoda(t); obra.acomoda_obra(t); r = bpy.context.scene.render; r.filepath = sale; t0 = time.time(); bpy.ops.render.render(write_still=True); print('foto %s: %.1f s' % (sale, time.time() - t0), flush=True)
if __name__ == '__main__':
    a = sys.argv[sys.argv.index('--') + 1:]; tmp = a[0]; M = arma(tmp); cam = camara()
    for q in a[1:]:                                         # toma:cuadro:ancho:alto:muestras:archivo[:avance[:corte x0,x1,y0,y1 desde abajo]]
        p = q.split(':'); k = int(p[1]); to = int(p[0]); foto(M, cam, float(p[6]) if len(p) > 6 and p[6] else float(M.pt[to][k]), M.cam[to][k] if k >= 0 else M.quieta[to], int(p[2]), int(p[3]), p[5], int(p[4]), [float(x) for x in p[7].split(',')] if len(p) > 7 else None)
