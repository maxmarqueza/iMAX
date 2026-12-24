// El parque entero, funcionando: nueve naves, dos glorietas, caseta, patios, verdes y servicios. El plano vive en plan.js y el tránsito en transito.js
import * as p from "../../comun/laminas/piezas.js"; import * as k from "./kit.js"; import * as L from "./plan.js"; import { vias, PLUMAS } from "./transito.js"; import { flota, plumas } from "./flota.js";
const { CL, FILO } = p, T = FILO.todo, YB = L.YB;
export function parque(M, { paso = 3, verde = true } = {}) {
  const caja = [-58, -110, 380, 350];
  // piso: calles, guarniciones y banquetas
  const calle = k.contorno(L.piso, caja, 1); k.area(M, calle, .03, { t: .07 }); k.orilla(M, calle, .12, { g: .8, t: .9 });
  const dentro = L.rect(1.5, 2, 377, 235), ban = (a, b) => k.contorno((x, y) => Math.max(a - L.piso(x, y), L.piso(x, y) - b, dentro(x, y)), [0, 0, 378, 236], 1); k.area(M, ban(.02, 2.6), .1, { t: 0 }); const b2 = k.contorno((x, y) => Math.max(L.piso(x, y), -dentro(x, y) - 1e3), [0, 0, 378, 236], 1, 2.6); for (const l of b2.lineas) for (let i = 1; i < l.length; i++) if (dentro(...l[i]) < 0 && dentro(...l[i - 1]) < 0) M.hilo([...l[i - 1], .12], [...l[i], .12], { g: .5, t: .45 });
  // patios de concreto con sus juntas
  for (const q of Object.values(L.PATIOS)) M.losa(q[0], q[1], q[2], q[3], .05, { d: [Math.round((q[2] - q[0]) / 6), Math.round((q[3] - q[1]) / 6)], j: .45, jt: .3 }); for (const q of L.COCHES) M.piso(...q, .05, { t: .01 });
  // glorietas
  for (const [x, y] of [L.G1, L.G2]) { k.aro(M, x, y, L.RI + 1.6, .1, { g: .6, t: .6 }, 60); k.aro(M, x, y, L.RI - .5, .3, { g: .7, t: .8 }, 60); k.plato(M, x, y, L.RI - .5, .28, { t: 0 }); k.aro(M, x, y, 5.6, .32, { g: .6, t: .6 }); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; M.bola(x + 7.4 * Math.cos(a), y + 7.4 * Math.sin(a), .6, .8, { n: 1, t: .16, e: [1, 1, .8] }); } }
  for (let i = 0; i < 5; i++) k.arbolito(M, L.G1[0] + 3 * Math.cos(i * 1.257), L.G1[1] + 3 * Math.sin(i * 1.257), { h: 7.4 + (i % 3), s: 40 + i }); k.cipres(M, ...L.G2, { h: 11, s: 3 }); for (let i = 0; i < 5; i++) k.cipres(M, L.G2[0] + 3.2 * Math.cos(i * 1.257), L.G2[1] + 3.2 * Math.sin(i * 1.257), { h: 7, s: 5 + i });
  // señales en el piso
  const bl = { g: .8, t: .62 }; for (const y of [117, 129]) { k.raya(M, [30, y], [150, y], .09, bl, 4, 6); k.raya(M, [210, y], [322, y], .09, bl, 4, 6); } k.raya(M, [14, 8.5], [170, 8.5], .09, bl, 4, 6); k.raya(M, [192, 8.5], [340, 8.5], .09, bl, 4, 6); for (const g of [180, 352]) k.raya(M, [g, 24], [g, 92], .09, bl, 4, 6); k.raya(M, [352, 150], [352, 182], .09, bl, 4, 6);
  for (const x of [-45.8, -46.2]) k.raya(M, [x, -110], [x, 350], .09, { g: .8, t: .75 }); for (const x of [-40.4, -51.6]) k.raya(M, [x, -110], [x, 350], .09, bl, 5, 7); k.raya(M, [-36.7, -110], [-36.7, 82], .09, { g: .7, t: .6 }); k.raya(M, [-36.7, 82], [-36.7, 164], .09, bl, 2, 3); k.raya(M, [-36.7, 164], [-36.7, 350], .09, { g: .7, t: .6 });
  for (const [x, y0, y1] of [[148, 113.6, 120.6], [148, 125.4, 132.6], [212, 113.6, 120.6], [212, 125.4, 132.6], [318, 113.6, 120.6], [318, 125.4, 132.6]]) k.cebra(M, x, y0, x + 3, y1, "y"); for (const x of [175.4, 347.4]) k.cebra(M, x, 88, x + 9.4, 91, "x");
  // andenes, naves y su gente
  for (const [n, q] of Object.entries(L.NAVES)) if (q.techo !== "obra") k.nave(M, q, { norte: n[0] === "n", paso }); obra(M, L.NAVES.n4);
  for (const [x, y, t, lo] of L.QUIETOS) p.atracado(M, x, y, { tinta: t, logo: !!lo }); L.CAJAS.forEach(([x, y, g], i) => { M.dentro(p.mat(x, y, .05, g * Math.PI / 180), () => p.soloCaja(M, i === 1)); });
  // estacionamientos
  L.COCHES.forEach((q, i) => k.cajones(M, q[0] + .4, q[1] + 2.8, Math.floor((q[2] - q[0] - .8) / 2.7), { s: i + 3, dir: 0, lleno: .74 })); k.cajones(M, 17, 163.5, 7, { s: 21, dir: 0 }); k.cajones(M, 119, 163.5, 6, { s: 22, dir: 0 }); k.cajones(M, 201.5, 163.5, 6, { s: 23, dir: 0 }); for (const [x0, x1] of [[16, 37], [118, 136.4], [200.4, 219]]) M.hilo([x0, 160.6, .1], [x1, 160.6, .1], { g: .8, t: .7 });
  // caseta, barda y servicios
  k.caseta(M, 11, 113, 133, { yc: YB }); k.barda(M, [[0, 105.5], [0, 0], [378, 0], [378, 236], [0, 236], [0, 140.5]]); M.caja(-9.6, 84, 0, -8.6, 101, 6.6, { t: 0, f: T, g: 1 }); M.caja(-10, 83, 0, -8.2, 102, .7, { t: .3, f: T, g: .7 }); p.simbolo(M, "i", -9.6, 92.5, 3.7, 4.8);
  k.tanque(M, 366, 214); k.subestacion(M, 338, 190, { w: 20, l: 30 }); M.cil([369, 192, 0], [369, 192, 1.6], 5, { t: .03, tapa: { t: .12 } }, 30, 5, 1); M.cil([369, 192, 1.6], [369, 192, 1.65], 4.4, { t: .3, tapa: { t: .34 } }, 30, 4.4, 1); M.hilo([364, 192, 2.2], [374, 192, 2.2], { g: 2, t: .9 });
  let an; for (let i = 0; i < 7; i++) { const q = k.poste(M, 372 - 6 - i * 68, 243, { giro: 90 }); if (an) q.forEach((b, j) => k.cable(M, an[j], b)); else q.forEach((b, j) => k.cable(M, b, [348 + (j - 1) * 3, 210, 9], 1.2)); an = q; }
  // alumbrado
  for (const x of [34, 62, 90, 118, 146, 216, 244, 272, 300]) k.farol(M, x, YB); for (const x of [26, 60, 94, 128, 206, 240, 274, 308]) k.farol(M, x, 2.9, { doble: false, h: 8 }); for (const y of [30, 60, 90]) for (const x of [172.6, 359.4]) k.farol(M, x, y, { doble: false, giro: x < 200 ? 0 : 180, h: 8 }); for (const x of [40, 80, 120, 228, 268, 306]) k.farol(M, x, 138, { doble: false, h: 8 });
  // árboles: en banquetas, camellón, linderos y jardines; nunca sobre una calle ni frente a una boca
  const libre = (x, y, d = 1.5) => L.pisoSin(x, y) > d && Object.values(L.NAVES).every((n) => x < n.x0 - 2.6 || x > n.x1 + 2.6 || y < n.y0 - 2 || y > n.y1 + 2); let s = 1; const planta = (x, y, h = 6.6, d) => { s++; if (libre(x, y, d)) k.arbolito(M, x, y, { h: h * (.86 + (s * 37 % 29) / 100), s }); };
  for (let x = 20; x < 332; x += 7) { planta(x + 2, 136.6, 6, 1.1); planta(x, 111.6, 6, .9); } for (let x = 41; x < 145; x += 14) { k.arbolito(M, x + 7, YB, { h: 5.4, s: x }); k.seto(M, x - 4, YB, x + 4, YB, { h: .7, s: x }); } for (let x = 223; x < 300; x += 14) { k.arbolito(M, x + 7, YB, { h: 5.4, s: x }); k.seto(M, x - 4, YB, x + 4, YB, { h: .7, s: x }); } for (let x = 6; x < 374; x += 8.5) planta(x, 231.4, 8); for (let y = 8; y < 100; y += 8.5) planta(6, y, 7.4); for (let y = 146; y < 228; y += 8.5) planta(7, y, 7.4); for (let y = 14; y < 186; y += 9) planta(369, y, 7.6); for (let y = 58; y < 98; y += 8) { planta(170, y, 6.4); planta(190.5, y, 6.4); planta(341, y, 6.4); planta(91, y, 6); planta(362.5, y, 6.4); } for (let y = 182; y < 226; y += 8) { planta(112, y, 6.2); planta(174, y, 7); planta(184, y + 3, 7); planta(193, y, 7); planta(274, y, 6.2); } for (const [x, y] of [[176, 150], [184, 152], [180, 160], [190, 162], [172, 166], [182, 170], [365, 150], [372, 158], [364, 166], [340, 146], [338, 158], [342, 170]]) planta(x, y, 7.6, 1);
  for (let i = 0; i < 26; i++) { const y = -70 + i * 15; if (y < 62 || y > 160) k.arbolito(M, -24 + (i * 7 % 9), y, { h: 7 + (i * 5 % 4), s: 300 + i }); if (y > -40 && y < 300) k.arbolito(M, -66 - (i * 5 % 12), y + 4, { h: 7 + (i * 3 % 5), s: 360 + i }); } for (let i = 0; i < 22; i++) k.arbolito(M, 10 + i * 17 + (i * 5 % 7), -9 - (i * 7 % 12), { h: 7 + (i * 3 % 4), s: 400 + i });
  if (verde) { const F = (x, y) => L.pisoSin(x, y) < 2.8 || !libre(x, y, 2.8); p.pasto(M, 2, 2, 376, 234, { por: .1, alto: 1, fuera: F, s: 2, t: .42 }); p.pasto(M, -31, -80, -1, 330, { por: .09, alto: 1.1, s: 3, t: .4, fuera: (x, y) => L.pisoSin(x, y) < 1 }); p.pasto(M, 0, -30, 390, -1.4, { por: .08, alto: 1.1, s: 4, t: .38 }); p.pasto(M, -84, -60, -57.5, 320, { por: .07, alto: 1.1, s: 5, t: .36 }); }
  return M;
}
// la nave que apenas se levanta: firme, estructura, una parte ya techada y material en el piso
function obra(M, { x0, y0, x1, y1, H }) { M.piso(x0 - 1, y0 - 1, x1 + 1, y1 + 1, .22, { t: .04, d: [10, 8], j: .45, jt: .3, f: T, g: .8 }); const e = k.estructura(M, x0 + 1, y0 + 1, x1 - 1, y1 - 1, H, { nx: 6, ny: 2 }); e.largueros(0, 0, 6); const a = x0 + 1, m = (y0 + y1) / 2, w = (x1 - x0 - 2) / 6 * 2; M.cara([a, y0 + .4, H + .1], [w, 0, 0], [0, m - y0 - .4, 2.3], { t: .01, d: [6, 1], j: .4, jt: .26, f: T, g: .8 }); for (let i = 0; i < 4; i++) M.caja(x0 + 8 + i * 9, y0 - 14, .05, x0 + 14 + i * 9, y0 - 11.6, .8 + (i % 2) * .5, { t: .1 + .5 * (i % 2), f: T, g: .7, d: [6, 1], j: .6, jt: .5 }); return M; }
export const RUTAS = () => Object.fromEntries(Object.entries(vias()).map(([n, puntos]) => [n, { puntos, ancho: n.endsWith("b") ? 3 : 5.6, alto: 4.5 }]).concat([["plumas", { puntos: [[9, 112], [9, 134]], ancho: 5, alto: 5 }]]));
export default {
  tam: [1600, 1010], densidad: 1.55, camara: { giro: 35, alto: 40, metros: 520, mira: [170, 106, 0] }, ajustes: { borde: 150, calidad: 0.17 },
  celular: { tam: [243, 292], camara: { metros: 250, mira: [92, 118, 0] }, ajustes: { borde: 38, calidad: 0.05 } },
  rutas: RUTAS(), moviles: { ...flota, ...plumas },
  dibuja(M) { parque(M); },
};
