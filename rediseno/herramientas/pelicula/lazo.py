# Dibuja la vuelta de 15 segundos (o un pedazo de cuadros) y la manda a un archivo sin pérdida.
import subprocess, time; from aerea import *
N = 448; FPS = 30
def paso(s):
    """Del segundo a la etapa: cada tramo arranca y termina suave, con una pausa corta al completarse."""
    for a, b, k in ((1.0, 3.35, 0), (3.6, 5.95, 1), (6.15, 9.35, 2), (9.55, 11.45, 3), (11.6, 13.5, 4)):
        if s < a: return float(k)
        if s < b: x = (s - a) / (b - a); return k + (x * .72 + .28 * x * x * (3 - 2 * x))
    return 5.
def vista(i, OW=1920, OH=1080):
    s = i / FPS; q = s / (N / FPS); return aerea(paso(s), s, OW, OH, Tx=-95 + 190 * q, Tz=.03 + .27 * q, Z=1.07, y=31 + 6 * q)[0]
def cuadro(i, OW=1920, OH=1080):
    f = vista(i, OW, OH); D = 24
    if i >= N - D: m = (i - (N - D) + 1) / (D + 1); m = m * m * (3 - 2 * m); f = np.clip(f * (1 - m) + PRIMERO.astype(np.float32) * m, 0, 255).astype(np.uint8)
    return f
if __name__ == "__main__":
    a, b, sale = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]; PRIMERO = vista(0); t = time.time()
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "1920x1080", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "ultrafast", "-qp", "6", "-pix_fmt", "yuv444p", sale], stdin=subprocess.PIPE)
    for i in range(a, b): p.stdin.write(cuadro(i).tobytes())
    p.stdin.close(); p.wait(); print("listo", a, b, round(time.time() - t), "s")
