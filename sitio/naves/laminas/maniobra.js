// «El patio decide la vuelta»: planta exacta. El recorrido es el de un tractor con caja de verdad; las posiciones van marcadas en el piso y el tráiler lo recorre (maniobra.vida.js)
import * as p from "./piezas.js"; import { REC, FIN, PERNO, CARRIL } from "./camion.js";
const T = p.FILO.todo, PI = Math.PI, { CL, mat } = p, AND = [-9, 0, 9, 18, 27, 36], contorno = (M, i, t) => { const dibuja = (x0, y0, x1, y1, g) => M.cadena([[x0, y0, .06], [x1, y0, .06], [x1, y1, .06], [x0, y1, .06], [x0, y0, .06]], { g, t }), m = mat(REC.X[i], REC.Y[i], 0, REC.C[i]); m[3] -= m[1] * PERNO; m[7] -= m[5] * PERNO; M.dentro(m, () => dibuja(-1.3, 0, 1.3, 14.6, 1)); M.dentro(mat(REC.X[i], REC.Y[i], 0, REC.H[i]), () => dibuja(-1.25, 1.4, 1.25, 5.6, 1)); };
export default {
  tam: [680, 640], camara: { giro: 0, alto: 89.9, metros: 58, mira: [16.5, -18.6, 0] }, ajustes: { calidad: .5, borde: 26, sol: { giro: 205, alto: 60 } }, celular: { tam: [350, 330], ajustes: { calidad: .45, borde: 12 } },
  moviles: { caja: { ajustes: { suelo: false }, dibuja: (M) => M.dentro(mat(0, -PERNO, 0, 0), () => p.soloCaja(M, false)) }, tractor: { ajustes: { suelo: false }, dibuja: (M) => p.soloTractor(M, .82) } },
  dibuja(M) {
    for (const x of AND) p.anden(M, x, 0, {}); M.losa(-30, -42, 64, 0, .02, { t: .01, d: [16, 8], j: .6, jt: .24 }); M.caja(-30, -42.5, 0, 64, -42, .18, { t: .3, f: 5, g: .8 }, "t"); p.pasto(M, -30, -54, 64, -42.8, { por: 2 });
    p.sierra(M, -31, 0, 64, 22, 9, { dientes: 13, sube: 2.7 }); M.caja(-31, -.35, 8.6, 64, 0, 9.1, { t: 0, f: T, g: 1 }, "tf");
    for (const x of [-13.5, ...AND.map((v) => v + 4.5)]) M.caja(x - .07, -22, .02, x + .07, -15.4, .035, { t: .5 }, "t");
    // las posiciones por las que pasa y las dos huellas: la de la quinta rueda y la de los ejes de la caja
    for (const [u, t] of [[1, .55], [.79, .5], [.6, .5], [.42, .5], [.24, .45]]) contorno(M, Math.round(FIN * u), t);
    for (let i = 0; i + 6 <= FIN; i += 12) { M.hilo([REC.X[i], REC.Y[i], .07], [REC.X[i + 6], REC.Y[i + 6], .07], { g: 1.5, t: .95 }); const q = (j) => [REC.X[j] + Math.sin(REC.C[j]) * 11.2, REC.Y[j] - Math.cos(REC.C[j]) * 11.2, .07]; if (REC.Y[i] < -17) M.hilo(q(i), q(i + 6), { g: 1.5, t: .95 }); }
  },
};
