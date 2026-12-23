// La toma: una sola cámara fija. De metros a px de la página y de regreso, y el acomodo según la forma de la pantalla
import { lim, mez } from "../util.js";
export const CAM = [-115.9, -197.4, 92.2], MIRA = [10, 0, 0], FO = 42 / 36, SX = -.195, SY = .024, SOL = [128, 38].map((g) => g * Math.PI / 180);
export const RANGO = { x0: -432, x1: 1728, y0: -27, y1: 981 };                 // lo que cubren las partículas, en px de diseño (1440 × 900)
const uni = (v) => { const l = Math.hypot(...v); return v.map((a) => a / l); }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const F = uni(MIRA.map((v, i) => v - CAM[i])), R = uni(cruz(F, [0, 0, 1])), U = cruz(R, F), LUZ = [Math.sin(SOL[0]) * Math.cos(SOL[1]), Math.cos(SOL[0]) * Math.cos(SOL[1]), Math.sin(SOL[1])];
const pp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export function crearVista() {
  const V = { W: 1, H: 1, s: 1, x0: 0, y0: 0, alto: false,
    encuadra(W, H) {
      V.W = W; V.H = H; const a = W / H; V.alto = a < 1.02;
      if (V.alto) { const f = lim(Math.min(W * .105, H * .059), 30, 84), an = lim(W * 745 / Math.max(1, H - 183 - 3.09 * f), 650, 1010), t = (an - 650) / 360; V.s = W / an; V.x0 = mez(572, 420, t); V.y0 = mez(912, 905, t) - H / V.s; }          // en vertical el texto va arriba: el parque ocupa lo que queda
      else { V.s = Math.max(H / 900, W / (RANGO.x1 - RANGO.x0 - 20)); const an = W / V.s; V.x0 = an > 1440 ? Math.max(RANGO.x0 + 10, -(an - 1440) * .6) : (1440 - an) * .58; V.y0 = 900 - H / V.s; }
      return V;
    },
    // metros → px de diseño (con distancia) → px de la página
    disenio(p, o = {}) { const d = [p[0] - CAM[0], p[1] - CAM[1], p[2] - CAM[2]], w = pp(d, F); o.w = w; o.x = (pp(d, R) / w * FO - SX + .5) * 1440; o.y = (.3125 - pp(d, U) / w * FO + SY) * 1440; return o; },
    ver(p, o = {}) { V.disenio(p, o); o.x = (o.x - V.x0) * V.s; o.y = (o.y - V.y0) * V.s; return o; },
    rayo(x, y) { const a = (x / 1440 - .5 + SX) / FO, b = (.3125 + SY - y / 1440) / FO; return [0, 1, 2].map((i) => F[i] + R[i] * a + U[i] * b); },
    en(x, y, w) { const r = V.rayo(x, y); return [0, 1, 2].map((i) => CAM[i] + r[i] * w); },
    piso(x, y, z = 0) { const r = V.rayo(x, y), w = (z - CAM[2]) / Math.min(r[2], -1e-3); return [CAM[0] + r[0] * w, CAM[1] + r[1] * w, z]; },
    aDisenio: (px, py) => [px / V.s + V.x0, py / V.s + V.y0],
  };
  return V;
}
