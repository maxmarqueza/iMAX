// Reparte los puntos de una opción para un tamaño de pantalla. Corre en un proceso aparte (obrero.js) y, si no se puede, en la página
import { acomoda } from "../reticula/atlas.js"; import { siembra, siembraPieza } from "../portada/siembra.js";
export function reparte({ M, mv, luz, O }, { W, H, VP, ojo, ppm, ra }) {
  const t0 = performance.now(), area = Math.PI * ra * ra * 1.04, { r: rect } = acomoda([M.c[0], M.c[2]]), S = siembra({ caras: [M.c[0], M.c[2]], rect, hilos: [M.h[0], M.h[2]], luz, VP, ojo, W, H, area, fuerza: O.fuerza, aire: O.aire, radio: ra, tenue: O.tenue ?? 1, suelto: true }); const { f } = S.revuelve();
  const l = mv.map(([c, i, v]) => siembraPieza(c, i, v, ppm * 1.1, area, ra)), d = new Float32Array(l.reduce((a, q) => a + q.length, 0)); let o = 0; for (const q of l) { d.set(q, o); o += q.length; } return { f, d, ms: Math.round(performance.now() - t0), donde: "página" };
}
