// Una cámara que se fija una vez a la pantalla y después solo gira despacio alrededor de la nave, sin que el encuadre brinque
import { medidas, D } from "./piezas.js"; const PI = Math.PI, uni = (v) => { const l = Math.hypot(...v); return v.map((a) => a / l); }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export function crearCamara(op, fija = null) {
  const { L } = medidas(op); let T; const C = { VP: new Float32Array(16), ojo: [0, 0, 0], W: 1, H: 1 }; let F, R, U, k = 1, cx = 0, cy = 0;
  const ojoDe = (dg = 0, da = 0) => { const g = (T.giro + dg) * PI / 180, a = (T.alto + da) * PI / 180, m = T.mira; return [m[0] - Math.sin(g) * Math.cos(a) * T.dist, m[1] - Math.cos(g) * Math.cos(a) * T.dist, m[2] + Math.sin(a) * T.dist]; };
  const base = (cam) => { C.ojo = cam; F = uni(T.mira.map((v, i) => v - cam[i])); R = uni(cruz(F, [0, 0, 1])); U = cruz(R, F); }, plano = (p) => { const d = [p[0] - C.ojo[0], p[1] - C.ojo[1], p[2] - C.ojo[2]], w = pp(d, F); return [pp(d, R) / w, -pp(d, U) / w, w]; };
  C.ver = (p) => { const q = plano(p); return [q[0] * k + cx, q[1] * k + cy, q[2]]; }; C.ojos = () => T.rango.map(([g, a]) => ojoDe(g, a));
  // caja: el lugar del lienzo donde va el dibujo
  C.fija = (W, H, caja) => {
    const an = caja.w / caja.h, alta = an < 1.25; C.W = W; C.H = H; C.alta = alta;
    T = fija || (op === "a" ? (alta ? { giro: -58, alto: 33, dist: 190, mira: [L * .5, 8, 2], pts: [[-16, -20, 0], [-16, 40, 0], [L + 6, -34, 0], [L + 4, D, 0], [L * .55, D, 24]], rango: [[-6, 0], [0, 0], [6, 0]] } : { giro: -31, alto: 17.5, dist: 172, mira: [L * .46, 4, 3], pts: [[-34, -20, 0], [-6, 44, 0], [L + 7, -30, 0], [L + 4, D, 12], [L * .62, D, 30]], rango: [[-9, 0], [0, 0], [6, 2]] })
      : (alta ? { giro: -40, alto: 29, dist: 200, mira: [L * .5, 12, 12], pts: [[0, -20, -1], [L + 7, -25, -1], [L + 17, D, 0], [0, D, 38.5], [L, D, 38.5]], rango: [[-13, 0], [0, 0], [13, 0]] } : { giro: -36, alto: 23, dist: 185, mira: [L * .5, 12, 14], pts: [[0, -20, -1], [L + 7, -25, -1], [L + 17, D, 0], [0, D, 38.5], [L, D, 38.5]], rango: [[-16, 0], [0, 0], [16, 0]] }));
    const P = T.rango.flatMap(([g, a]) => { base(ojoDe(g, a)); return T.pts.map(plano); }), x0 = Math.min(...P.map((p) => p[0])), x1 = Math.max(...P.map((p) => p[0])), y0 = Math.min(...P.map((p) => p[1])), y1 = Math.max(...P.map((p) => p[1])); k = Math.min(caja.w / (x1 - x0), caja.h / (y1 - y0)); cx = caja.x + caja.w / 2 - (x0 + x1) / 2 * k; cy = caja.y + caja.h - y1 * k; C.k = k; C.dist = T.dist; C.ppm = k / T.dist; base(ojoDe()); return C.gira();
  };
  C.gira = (dg = 0, da = 0, z = 1) => {
    base(ojoDe(dg, da)); const K = k * z, ce = T.dist * .3, le = T.dist + 330, a = (le + ce) / (le - ce), b = -2 * le * ce / (le - ce), cam = C.ojo, fila = (v, c) => [v[0], v[1], v[2], c - pp(v, cam)], X = R.map((r, i) => (2 / C.W) * (K * r + cx * F[i]) - F[i]), Y = U.map((u, i) => F[i] - (2 / C.H) * (cy * F[i] - K * u)), M = [fila(X, 0), fila(Y, 0), fila(F.map((f) => a * f), b), fila(F, 0)]; for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) C.VP[c * 4 + f] = M[f][c]; return C;
  }; return C;
}
