# Junta las luces de una placa y la pasa por el mismo tono que usará la página: Blender -b -P ver.py -- <carpeta> <placa> <salida.png> <cielo> <sol> <luces>
import sys, numpy as np, OpenImageIO as oi
a = sys.argv[sys.argv.index("--") + 1:]
def lee(r): i = oi.ImageInput.open(r); s = i.spec(); d = np.array(i.read_image(oi.FLOAT)).reshape(s.height, s.width, s.nchannels); return d, s.channelnames
def agx(c, contraste=1.0):
    M = np.array([[.856627153315983, .0951212405381588, .0482516061458583], [.137318972929847, .761241990602591, .101439036467562], [.11189821299995, .0767994186031903, .811302368396859]]); I = np.array([[1.1271005818144368, -.11060664309660323, -.016493938717834573], [-.1413297634984383, 1.157823702216272, -.016493938717834257], [-.14132976349843826, -.11060664309660294, 1.2519364065950405]])
    c = np.maximum(c @ M.T, 1e-10); c = np.clip((np.log2(c) + 12.47393) / (4.026069 + 12.47393), 0, 1); x2 = c * c; x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + .4298 * x2 + .1191 * c - .00232
    l = (c @ np.array([.2126, .7152, .0722]))[..., None]; c = np.maximum(c, 0) ** 1.12 * 1.04; l = (c @ np.array([.2126, .7152, .0722]))[..., None]; c = l + (c - l) * 1.18; c = c @ I.T; return np.clip(c, 0, 1)
if __name__ == "__main__":
    f = [float(x) for x in a[3:6]]; t = 0
    for q, k in zip(("cielo", "sol", "luces"), f):
        if k: t = t + lee(f"{a[0]}/{a[1]}_{q}.exr")[0][..., :3] * k
    o = agx(t * 1.55); o = (np.clip(o, 0, 1) * 255 + .5).astype(np.uint8); w = oi.ImageOutput.create(a[2]); w.open(a[2], oi.ImageSpec(o.shape[1], o.shape[0], 3, oi.UINT8)); w.write_image(o); w.close()
