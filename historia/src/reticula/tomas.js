// Encuadre de cada opción según la forma de la pantalla
import { X1, Y1, PR } from "./nave.js";
const caja = (x0, y0, z0, x1, y1, z1) => { const l = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) l.push([x, y, z]); return l; }, NAVE = caja(-2, -4, 0, X1, Y1, PR);
export const TOMAS = {
  // B: a la altura de la calle, con la esquina de oficinas al centro; las verticales quedan derechas
  b: { op: 1, cam: [-31, -36, 3.2], mira: [10, 15, 3.2], cerca: 3, lejos: 400, trato: 62, escena: { verde: false, cerco: false, bordo: .14, trailers: [3, 4, 5] }, marco(W, H, t) { const P = [[-2.5, -3.3, 0], [-2.5, -3.3, 9.25]]; if (W / H < 1.02) { const k = Math.min(W * 1.58, H * 1.2); return { puntos: P, k: () => k, izq: (W - k * .58) / 2 + k * .384, aba: H * .845 }; } if (H < 480) return { puntos: P, k: () => Math.min(W * .74, H * 1.7), izq: W * .74, aba: H * .86 }; return { puntos: P, k: () => Math.min(W * .92, H * 1.56), izq: W * .53, aba: H * .86 }; } },
  a: { cam: [-85.9, -143.5, 118.5], mira: [30, 16, 0], cerca: 60, lejos: 420, marco(W, H, t) { if (W / H < 1.02) { const te = (t ? t[3] : H * .39) + 6; return { puntos: NAVE, k: (w, h) => Math.min(W * 1.03 / w, (H - te) * .8 / h), der: W * 1.005, arr: te }; } return { puntos: NAVE, k: (w, h) => Math.min(W * .575 / w, H * .69 / h), der: W * 1.03, arr: H * .125 }; } },
};
