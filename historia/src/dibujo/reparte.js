// Reparte los puntos de una opción para un tamaño de pantalla; cada punto lleva el color de su pieza. Corre aparte (obrero.js) y, si no se puede, en la página
import { NC, CL, GR } from "../reticula/modelo.js"; import { acomoda } from "../reticula/atlas.js"; import { siembra, siembraPieza } from "../portada/siembra.js"; import { deMovil, ID } from "./colores.js";
// las hojas de luz se calcularon con las dos capas; aquí solo se usa la nave cerrada
export const hojas = (M) => acomoda([M.c[0], M.c[2]]).r[0];
export function entinta(e) { const c = e.M.c[0]; for (let i = 0; i < c.length / NC; i++) { const k = i * NC, cl = c[k + 13]; if (cl === CL.logo || c[k + 18] === GR.movil || (c[k + 18] >= GR.piso && c[k + 18] <= GR.calle)) continue; const t = e.tinta(0, i); if (cl === CL.vidrio) c[k + 12] = t - .1; else c[k + 12] = t; } return e; }
export function reparte({ e, mv, luz, O }, { W, H, VP, ojo, ppm, ra }) {
  const t0 = performance.now(), { M, ids } = e, area = Math.PI * ra * ra * 1.04, S = siembra({ caras: [M.c[0]], rect: [e.rect], hilos: [M.h[0]], luz, VP, ojo, W, H, area, fuerza: 1, aire: .4, radio: ra, tenue: O.tenue ?? .5, suelto: true, maciza: !!O.maciza, pinta: (l, i) => (l < 0 ? ID.marino + 96 : ids[l][i] + 32 * e.ejes[l][i]) }), { f } = S.revuelve();
  const l = mv.map(([c, i, v]) => siembraPieza(c, i, v, ppm * 1.1, area, ra, 46000, deMovil)), d = new Float32Array(l.reduce((a, q) => a + q.length, 0)); let o = 0; for (const q of l) { d.set(q, o); o += q.length; } return { f, d, ms: Math.round(performance.now() - t0), donde: "página" };
}
