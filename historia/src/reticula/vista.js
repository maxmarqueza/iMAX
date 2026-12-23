// La toma: una cámara fija por opción y por forma de pantalla. El dibujo se acomoda a la pantalla moviendo y escalando la imagen
const uni = (v) => { const l = Math.hypot(...v); return v.map((a) => a / l); }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// cámara por ángulos: giro (0 = de frente a los andenes, 90 = de frente a IMAX), altura sobre el horizonte y distancia
export function desde({ giro, alto, dist, mira }) { const g = giro * Math.PI / 180, a = alto * Math.PI / 180; return { mira, trato: dist, cam: [mira[0] - Math.sin(g) * Math.cos(a) * dist, mira[1] - Math.cos(g) * Math.cos(a) * dist, mira[2] + Math.sin(a) * dist] }; }
export function crearVista({ cam: cam0, mira: mira0, cerca = 8, lejos = 700, trato = 185, marco }) {
  let cam, F, R, U; const V = { marco, lejos: trato, W: 1, H: 1, k: 1, cx: 0, cy: 0, VP: new Float32Array(16),
    plano(p) { const d = [p[0] - cam[0], p[1] - cam[1], p[2] - cam[2]], w = pp(d, F); return [pp(d, R) / w, -pp(d, U) / w, w]; },
    ver(p) { const q = V.plano(p); return [q[0] * V.k + V.cx, q[1] * V.k + V.cy, q[2]]; },
    encuadra(W, H, t) {
      V.W = W; V.H = H; const m = V.marco(W, H, t), mira = m.mira || mira0; cam = V.ojo = m.cam || cam0; V.lejos = m.trato || trato; F = uni(mira.map((v, i) => v - cam[i])); R = uni(cruz(F, [0, 0, 1])); U = cruz(R, F);
      const P = m.puntos.map(V.plano), x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), y0 = Math.min(...P.map((p) => p[1])), y1 = Math.max(...P.map((p) => p[1])); V.k = m.k ? m.k((x1 - x0), (y1 - y0)) : m.ancho / (x1 - x0); V.cx = m.der !== undefined ? m.der - x1 * V.k : m.cen !== undefined ? m.cen - (x0 + x1) / 2 * V.k : m.izq - x0 * V.k; V.cy = m.aba !== undefined ? m.aba - y1 * V.k : m.arr - y0 * V.k; V.alto = W / H < 1.02;
      const ce = m.cerca || cerca, le = m.lejos || lejos, a = (le + ce) / (le - ce), b = -2 * le * ce / (le - ce), fila = (v, c) => [v[0], v[1], v[2], c - pp(v, cam)], X = R.map((r, i) => (2 / W) * (V.k * r + V.cx * F[i]) - F[i]), Y = U.map((u, i) => F[i] - (2 / H) * (V.cy * F[i] - V.k * u)), Z = F.map((f) => a * f), M = [fila(X, 0), fila(Y, 0), fila(Z, b), fila(F, 0)]; for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) V.VP[c * 4 + f] = M[f][c]; return V;
    },
  }; return V;
}
