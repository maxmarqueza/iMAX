import { paso } from "../util.js";
// dónde se deshacen las partículas para dejar limpio el texto. r: parque · g: retícula del terreno
export function mascara(G, tex, V, medir, T) {
  const { gl } = G, { W, H } = medir, q = 6, w = Math.ceil(W / q) + 1, h = Math.ceil(H / q) + 1, d = new Uint8Array(w * h * 2), s = V.s; if (!T.length) d.fill(255); else {
    T = T.map((r) => [...r]).sort((a, b) => a[1] - b[1]); const lado = (f) => Math.max(0, ...T.filter(f).map((r) => r[2])), D = T.map((r) => { const c = (r[1] + r[3]) / 2, a = r[3] - r[1]; return Math.max(r[2], Math.min(lado((q) => q[3] < c + a * .3 && q[3] > c - a * 1.6), lado((q) => q[1] > c - a * .3 && q[1] < c + a * 1.6))); }), y1 = Math.max(...T.map((r) => r[3])), k = Math.min(1.25, W / 1440), top = V.alto ? 0 : 1;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const x = i * q, y = j * q, o = (Math.sin(x * .021 + y * .013) + Math.sin(y * .033 - x * .009 + 2)) * 5 * k; let g = 1, e = 1e4; for (let n = 0; n < T.length; n++) { const r = T[n], a = Math.max(r[0] - x, x - D[n], 0), b = Math.max(r[1] - y, y - r[3], 0), l = Math.hypot(a, b); g = Math.min(g, paso(4, 34, l)); e = Math.min(e, Math.hypot(Math.max(x - D[n], 0), b * 1.1)); }
      let m = V.alto ? paso(4, 50, y - y1 + o) : (__CAPAS__ ? paso(5 * k, 22 * k, e) : paso(14 * k, 104 * k, e + o)); if (top) m *= paso(52, 100, y); g *= paso(60, 110, y); d[(j * w + i) * 2] = m * 255; d[(j * w + i) * 2 + 1] = g * 255;
    }
  }
  tex.tMascara?.borra(); tex.tMascara = G.textura({ w, h, int: gl.RG8, fmt: gl.RG, tipo: gl.UNSIGNED_BYTE, datos: d }); V.mk = [q * (w), q * (h)];
}
