// La toma: una cámara fija por opción. El dibujo se acomoda a la pantalla moviendo y escalando la imagen, nunca la cámara
const uni = (v) => { const l = Math.hypot(...v); return v.map((a) => a / l); }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export function crearVista({ cam, mira, cerca = 8, lejos = 700, trato = 185, marco }) {
  const F = uni(mira.map((v, i) => v - cam[i])), R = uni(cruz(F, [0, 0, 1])), U = cruz(R, F), V = { lejos: trato, cam, F, R, U, W: 1, H: 1, k: 1, cx: 0, cy: 0, VP: new Float32Array(16),
    plano(p) { const d = [p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]], w = pp(d, F); return [pp(d, R) / w, -pp(d, U) / w, w]; },
    ver(p) { const q = V.plano(p); return [q[0] * V.k + V.cx, q[1] * V.k + V.cy, q[2]]; },
    encuadra(W, H, t) {
      V.W = W; V.H = H; const m = marco(W, H, t), P = m.puntos.map(V.plano), x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), y0 = Math.min(...P.map((p) => p[1])), y1 = Math.max(...P.map((p) => p[1])); V.k = m.k ? m.k((x1 - x0), (y1 - y0)) : m.ancho / (x1 - x0); V.cx = m.der !== undefined ? m.der - x1 * V.k : m.izq - x0 * V.k; V.cy = m.aba !== undefined ? m.aba - y1 * V.k : m.arr - y0 * V.k; V.alto = W / H < 1.02;
      const a = (lejos + cerca) / (lejos - cerca), b = -2 * lejos * cerca / (lejos - cerca), fila = (v, c) => [v[0], v[1], v[2], c - pp(v, cam)], X = R.map((r, i) => (2 / W) * (V.k * r + V.cx * F[i]) - F[i]), Y = U.map((u, i) => F[i] - (2 / H) * (V.cy * F[i] - V.k * u)), Z = F.map((f) => a * f), M = [fila(X, 0), fila(Y, 0), fila(Z, b), fila(F, 0)]; for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) V.VP[c * 4 + f] = M[f][c]; return V;
    },
  }; return V;
}
