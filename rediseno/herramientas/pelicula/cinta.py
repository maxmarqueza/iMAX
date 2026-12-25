# Arma una toma cuadro por cuadro y la guarda sin pérdida visible. Uso: cinta.py <nombre> [cuantos cuadros por segundo de muestra]
import sys, subprocess; q = sys.argv[1]; sys.argv = [sys.argv[0]]
from anden import *
import cv2; cv2.setNumThreads(1)
PASO = dict(  # las vistas desde el aire: segundos, etapa al empezar y al terminar, cámara al empezar y al terminar (Tx, Tz, Z)
    terreno=(2.8, 0, 0, (-95, .0, 1.07), (-40, .06, 1.07)), cimientos=(4.0, .5, 2, (-46, .05, 1.07), (22, .15, 1.07)), estructura=(3.6, 2, 3, (10, .10, 1.07), (72, .22, 1.07)), remate=(4.4, 4, 5, (28, .12, 1.07), (96, .30, 1.07)))
def saca(nom, dura, cuadro, fps=30):
    N = round(dura * fps); p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "1920x1080", "-r", str(fps), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "6", "-pix_fmt", "yuv444p", "-threads", "2", f"sale/{nom}.mkv"], stdin=subprocess.PIPE); a = time.time()
    for i in range(N): p.stdin.write(cuadro(i / fps).tobytes())
    p.stdin.close(); p.wait(); print(nom, N, "cuadros", round(time.time() - a), "s", flush=True)
if __name__ == "__main__":
    if q in PASO:
        import aerea; dura, a, b, ca, cb = PASO[q]
        def cuadro(t):
            r = t / dura; m = float(np.clip((t - .25) / (dura - .75), 0, 1)); e = a + (b - a) * (m if b - a <= 1 else m); c = [u * (1 - r) + v * r for u, v in zip(ca, cb)]; return aerea.aerea(e, t + 20 * list(PASO).index(q), 1920, 1080, Tx=c[0], Tz=c[1], Z=c[2])[0]
        saca(q, dura, cuadro)
    else: E = HAZ[q]().prepara(); saca(q, E.dura, lambda t: E.cuadro(t))
