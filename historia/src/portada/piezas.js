// Las piezas que se mueven, solo para la portada: tráiler con el símbolo, tractor, ruedas que giran con el volante, autos, gente que camina, montacargas, cortina y pluma. Frente hacia +y, piso en z = 0, medidas en metros
import { modelo, CL, FILO } from "../reticula/modelo.js"; import * as pz from "../reticula/piezas.js";
const W = CL.blanco, T = FILO.todo, hoja = (fn) => { const M = modelo(); fn(M); return M; };
const rueda = (M, x, y, r = .52, a = .3) => { const s = Math.sign(x); M.cil([x - s * a, y, r], [x, y, r], r, { t: .9, tapa: { t: .82 } }, 14, r, 1); M.cil([x, y, r], [x + s * .02, y, r], r * .45, { t: 0, cl: W }, 8, r * .45, 1); };
export const caja = (logo) => hoja((M) => {                                      // caja seca de 14.6 m: el origen es la defensa trasera
  const L = 14.6, a = 1.3, z0 = 1.12, z1 = 4.1; M.caja(-a, 0, z0, a, L, z1, { t: 0, x: .5, f: T, g: 1.1, T: { t: .02, d: [1, 6], j: .8, jt: .3 }, A: { t: .1 }, F: { d: [2, 1], j: .8, jt: .6 } });
  for (const s of [-1, 1]) { const y0 = s < 0 ? L : 0; M.cara([s * (a + .02), y0, z0], [0, s * L, 0], [0, 0, .26], { t: .86 }); M.caja(s * 1.2 - .04, 4.4, .42, s * 1.2 + .04, L - 5, .98, { t: .3, f: T, g: .6 }, "tid"); if (logo) { const h = 2.05, w = h * 627 / 695; M.cara([s * (a + .05), 7.9 - s * w / 2, 1.58], [0, s * w, 0], [0, 0, h], { cl: CL.logo, t: 1 }); } }   // el símbolo se lee derecho por los dos costados
  M.caja(-.5, .4, .72, .5, L - .6, z0, { t: .8 }); for (const y of [1.55, 2.9]) for (const s of [-1, 1]) rueda(M, s * 1.25, y); M.caja(-1.2, .02, .5, 1.2, .12, .64, { t: .85 });
});
export const tractor = (t, llantas) => hoja((M) => {                              // el origen es la quinta rueda, sobre los ejes de atrás
  M.caja(-.5, -1, .62, .5, 5.2, .95, { t: .85 }); const o = { t, f: T, g: .9, lt: .95 }; M.caja(-1.22, 1.3, .8, 1.22, 3.5, 3.95, { ...o, F: { t: .7 } });
  M.cuatro([-1.2, 3.5, 3.95], [1.2, 3.5, 3.95], [1.12, 4.15, 2.45], [-1.12, 4.15, 2.45], { t: .3, f: 0 }); M.cuatro([1.22, 3.5, 2.45], [1.12, 4.15, 2.45], [1.22, 3.5, 3.95], [1.22, 3.5, 3.95], o); M.cuatro([-1.12, 4.15, 2.45], [-1.22, 3.5, 2.45], [-1.22, 3.5, 3.95], [-1.22, 3.5, 3.95], o);
  M.caja(-1, 3.5, .8, 1, 5.4, 2.3, { ...o, T: { t: t * .8 } }); M.caja(-.62, 5.4, 1, .62, 5.46, 2.1, { t: .25, f: T, d: [6, 1], j: .8, jt: .8 }); M.caja(-1.2, 5.2, .45, 1.2, 5.62, .95, { t: .1, f: T });
  M.cuatro([-1.1, 1.5, 3.95], [1.1, 1.5, 3.95], [1, 3.3, 4.02], [-1, 3.3, 4.02], { t: t * .7 }); M.cuatro([-1.1, 1.42, 4.35], [-1.1, 1.42, 3.95], [1.1, 1.42, 3.95], [1.1, 1.42, 4.35], { t: t * .9 }); M.cuatro([-1, 3.3, 4], [1, 3.3, 4], [1.1, 1.45, 4.4], [-1.1, 1.45, 4.4], { t: t * .75 });   // deflector del techo
  for (const s of [-1, 1]) { M.cara([s * 1.24, s < 0 ? 3.4 : 2.5, 2.5], [0, s * .9, 0], [0, 0, .95], { cl: W, f: T, g: .6 }); if (llantas) rueda(M, s * 1.18, 4.75); rueda(M, s * 1.22, .65); rueda(M, s * 1.22, -.65); M.cil([s * 1.12, 1.12, 1], [s * 1.12, 1.12, 4.45], .09, { t: .2 }, 6); M.cil([s * .98, 1.5, .62], [s * .98, 3.1, .62], .32, { t: .15 }, 10, .32, true); M.caja(s * 1.42 - .1, 3.72, 2.5, s * 1.42 + .1, 3.84, 3.2, { t: .85 }, "tfaid"); }
});
export const llanta = () => hoja((M) => { rueda(M, .15, 0); rueda(M, -.15, 0); });
// persona: silueta a escala con casco. paso 1 y -1: un pie adelante; 0: pies juntos. Alternarlas la hace caminar
export const persona = (paso, t = .85) => hoja((M) => {
  const o = { t: .95 }, c = { t }; for (const s of [-1, 1]) { const y = s * paso * .24; M.cil([s * .09, y, .02], [s * .09, y * .35, .5], .055, o, 6, .075, false); M.cil([s * .09, y * .35, .5], [s * .08, 0, .9], .075, o, 6, .1, false); M.caja(s * .09 - .05, y - .08, 0, s * .09 + .05, y + .17, .07, o); M.cil([s * .2, 0, 1.4], [s * .25, -y * .45, 1.12], .055, c, 6, .05, false); M.cil([s * .25, -y * .45, 1.12], [s * .24, -y * .8 + .06, .88], .05, c, 6, .035, 1); }
  M.cil([0, 0, .86], [0, 0, 1.15], .15, c, 8, .16, false); M.cil([0, 0, 1.15], [0, 0, 1.4], .16, c, 8, .2, false); M.cil([0, 0, 1.4], [0, 0, 1.49], .2, c, 8, .07, false); M.cil([0, .01, 1.48], [0, .02, 1.6], .06, o, 8, .1, false); M.cil([0, .02, 1.6], [0, .02, 1.67], .1, o, 8, .105, false); M.cil([0, .02, 1.66], [0, .02, 1.76], .13, { t: 0, cl: W }, 8, .1, false); M.cil([0, .02, 1.76], [0, .02, 1.81], .1, { t: 0, cl: W }, 8, .04, 1);
});
export function piezas() {
  const pl = modelo(); pl.caja(0, -.07, 0, 7.7, .07, .16, { t: .06, f: 15, g: .8, F: { d: [6, 1] } }); for (let i = 0; i < 4; i++) pl.caja(.9 + i * 1.8, -.09, -.01, 1.8 + i * 1.8, .09, .17, { t: .9 });
  const co = modelo(); co.cara([-1.4, 0, 0], [2.8, 0, 0], [0, 0, 3.7], { t: .04, d: [1, 7], j: .7, jt: .5, f: 15 });
  return [["cortina", co, 2], ["caja", caja(true), 3], ["caja2", caja(false), 2], ["tractorF", tractor(.82, true), 2], ["tractorB", tractor(.06, true), 1], ["tractor", tractor(.82, false), 1], ["tractor2", tractor(.06, false), 1], ["llanta", llanta(), 4], ["auto", pz.auto(.05), 1], ["auto2", pz.auto(.8), 1], ["camioneta", pz.auto(.06, true), 1], ["pasoA", persona(1), 4], ["pasoB", persona(0), 4], ["pasoC", persona(-1), 4], ["montacargas", pz.montacargas(), 3], ["pluma", pl, 2]];
}
