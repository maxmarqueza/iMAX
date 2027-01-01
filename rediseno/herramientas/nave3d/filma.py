# La película completa, cuadro por cuadro, en EXR con transparencia. Si se corta, al repetirla sigue donde iba.
# blender -b --factory-startup -P filma.py -- <carpeta con maqueta.bin y piezas.bin> <carpeta de salida> <toma:ancho:alto:muestras> …      tomas: ancha, alta (el scroll) · arranque, arranque-alto (la obra que empieza sola)
import sys, os, time, subprocess; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from escena import *
VISTO = {'ancha': 484, 'alta': 491, 'arranque': 165, 'arranque-alto': 165}        # de ahí en adelante ya solo hay cielo
def libre():                                                # qué tanta memoria le queda a la máquina, en %
    try: return int(subprocess.run(['memory_pressure'], capture_output=True, text=True, timeout=20).stdout.strip().split()[-1].strip('%'))
    except Exception: return 100
def pila():                                                 # con qué batería anda: 100 si está conectada
    try: t = subprocess.run(['pmset', '-g', 'ps'], capture_output=True, text=True, timeout=20).stdout; return 100 if 'AC Power' in t or '%' not in t else int(t.split('%')[0].split()[-1])
    except Exception: return 100
def orden_(n):                                              # primero uno de cada ocho, luego los de en medio: así se ve pronto la película entera
    v = [0, n - 1]; p = 16
    while p: v += [k for k in range(0, n, p) if k not in set(v)]; p //= 2
    return v
def filma(M, cam, sale, toma, an, al, mu):
    d = sale + '/' + toma; os.makedirs(d, exist_ok=True); q = 1 if 'alt' in toma else 0; n = VISTO[toma]; motor(an, al, mu); r = bpy.context.scene.render; r.use_border = False; t0 = time.time(); h = 0
    for k in orden_(n):
        f = '%s/b%04d.exr' % (d, k)
        if os.path.exists(f): continue
        while pila() < 15: print('espero: está sin cargador y con poca batería', flush=True); time.sleep(60)
        for _ in range(40):
            if libre() > 9: break
            print('espero: la máquina anda corta de memoria', flush=True); time.sleep(15)
        if toma.startswith('arranque'): t = mz(PTA, PT0, 1 - (1 - k / (n - 1)) ** 1.3); v = M.quieta[q]
        else: t = float(M.pt[q][k]); v = M.cam[q][k]
        apunta(cam, v); acomoda(t); obra.acomoda_obra(t); r.filepath = f + '.x.exr'; bpy.ops.render.render(write_still=True); os.rename(f + '.x.exr', f); h += 1
        print('%s %d listo · %d hechos · %.1f s por cuadro' % (toma, k, h, (time.time() - t0) / h), flush=True)
if __name__ == '__main__':
    a = sys.argv[sys.argv.index('--') + 1:]; M = arma(a[0]); cam = camara()
    for q in a[2:]: to, an, al, mu = q.split(':'); filma(M, cam, a[1], to, int(an), int(al), int(mu))
    print('TODO LISTO', flush=True)
