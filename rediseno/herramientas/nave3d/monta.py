# Junta la película: el campo (lomas, pasto, carretera y cielo, del dibujador en C++) y encima la nave y la obra (Blender). Deja un maestro de alta calidad por tramo; los tramos se hacen al mismo tiempo.
# <python de Blender> monta.py <carpeta de trabajo> <toma> <ancho> <alto> <tramo>      tomas: ancha, alta (tramos 0 a 7) · arranque, arranque-alto (tramo 0)
#   lee <carpeta>/campo/<toma>-NNN.mkv (o <toma>.ppm si la cámara no se mueve) y <carpeta>/peli/<toma>/bNNNN.exr; escribe <carpeta>/maestro/<toma>-NNN.mp4
import sys, os, subprocess, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from junta import lee, junta
T, toma, W, H, n = sys.argv[1:]; W, H, n = int(W), int(H), int(n); N = W * H * 3; fija = toma.startswith('arranque'); a, b = (0, 165) if fija else (n * 67, min(536, n * 67 + 67)); sale = '%s/maestro/%s-%03d.mp4' % (T, toma, a); os.makedirs(T + '/maestro', exist_ok=True)
if fija: campo = lee('%s/campo/%s.ppm' % (T, toma))[..., :3]
else: c = subprocess.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-i', '%s/campo/%s-%03d.mkv' % (T, toma, a), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
o = subprocess.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (W, H), '-r', '30' if fija else '48', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '7', '-pix_fmt', 'yuv444p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', sale + '.x.mp4'], stdin=subprocess.PIPE); falta = []
for k in range(a, b):
    if not fija: r = c.stdout.read(N); assert len(r) == N, (k, len(r)); f = np.frombuffer(r, np.uint8).reshape(H, W, 3)
    e = '%s/peli/%s/b%04d.exr' % (T, toma, k)
    if os.path.exists(e): f = (junta(lee(e), campo if fija else f.astype(np.float32) / 255, 1., .8) * 255 + .5).astype(np.uint8)
    else: falta.append(k)                                   # al final de la toma ya solo hay cielo
    o.stdin.write(np.ascontiguousarray(f).tobytes())
o.stdin.close(); assert o.wait() == 0; os.rename(sale + '.x.mp4', sale); print('%s %d a %d listo%s' % (toma, a, b - 1, ' · sin nave: %d a %d' % (falta[0], falta[-1]) if falta else ''), flush=True)
