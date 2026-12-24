# Dónde empieza el cielo en las fotos de la portada: para la estela del cursor, las nubes vivas y el lugar de la frase.
# uso: cielos.py <ancha> <alta> <horizonte ancho> <horizonte alto> <sale.json>   (horizonte: a qué altura queda, de 0 a 1, cuando la frase está completa)
import json, sys
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
def perfil(ruta, n=320, alto=600):
    im = Image.open(ruta).convert("RGB"); W, H = im.size; a = np.asarray(im.resize((n * 3, alto), Image.LANCZOS)).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    azul = (b > 100) & (b > r + 40) & (b > g + 14); out = []
    for i in range(n):
        m = 1.0
        for j in range(i * 3, i * 3 + 3):
            c = azul[:, j]; y = alto - 1; seguidos = 0                      # de abajo hacia arriba, hasta encontrar cielo de verdad
            while y > 0 and seguidos < 5: seguidos = seguidos + 1 if c[y] else 0; y -= 1
            m = min(m, (y + seguidos + 1) / alto)
        out.append(round(m, 4))
    return W, H, out
o = {}
for k, f, h in (("ancho", sys.argv[1], sys.argv[3]), ("alto", sys.argv[2], sys.argv[4])):
    W, H, p = perfil(f); o[k] = {"ancho": W, "alto": H, "horizonte": float(h), "perfil": p}
open(sys.argv[5], "w").write(json.dumps(o, separators=(",", ":")) + "\n")
