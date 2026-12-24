// «Renta»: la nave en plena jornada, vista desde la derecha. Dos tráileres ya están cargando; en los otros tres andenes entran y salen de verdad (renta.vida.js)
import * as p from "./piezas.js"; import { REC, CC, CT, PERNO, CARRIL, cabCaja, cabTractor } from "./camion.js";
const T = p.FILO.todo, { CL, mat } = p, L = 60, D = 30, H = 9.2, AND = [13, 22, 31, 40, 49], piso = (M, x0, y0, x1, y1) => M.cara([x0, y0, .004], [x1 - x0, 0, 0], [0, y1 - y0, 0], { t: 0, cl: CL.suelo, f: 0 });
const ruta = (x) => ({ puntos: [[x, .2, -1.2], [x, -5.2, -1.2], [x, -17.2, 0]], ancho: 2.7, alto: 4.2 });
export default {
  tam: [1600, 880], camara: { giro: -28, alto: 27, metros: 116, mira: [38, -8, 7.7] }, ajustes: { calidad: .5, borde: 60 },
  celular: { tam: [390, 500], camara: { giro: -28, alto: 34, metros: 58, mira: [40, -11, 6] }, ajustes: { calidad: .3, borde: 14 } },
  rutas: Object.fromEntries([1, 2, 3].map((i) => ["a" + i, ruta(AND[i])])),
  moviles: {
    caja: { cuadros: CC.length, ajustes: { suelo: false }, dibuja: (M, u, i) => { const k = CC[i], m = mat(0, 0, 0, REC.C[k], cabCaja(k)[1]); for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * PERNO; M.dentro(m, () => { p.soloCaja(M); piso(M, -4.6, -4, 4.6, 16.5); }); } },
    tractor: { cuadros: CT.length, ajustes: { suelo: false }, dibuja: (M, u, i) => { const k = CT[i]; M.dentro(mat(0, 0, 0, REC.H[k], cabTractor(k)[1]), () => { p.soloTractor(M, .82); piso(M, -4.4, -4.4, 4.4, 8.4); }); } },
  },
  dibuja(M, { celular } = {}) {
    for (const x of AND) p.anden(M, x, 0, { abre: x === 31 ? .92 : x === 22 ? .4 : 0 });
    // patio de concreto con sus juntas, carril y guarnición
    M.losa(-60, -42, 150, 0, .02, { t: .015, d: [42, 8], j: .5, jt: .2 }); M.caja(-60, -42.5, 0, 150, -42, .18, { t: .02, f: 5, g: .7 }, "tf"); M.losa(L, 0, L + 7, D + 4, .02, { t: .015, d: [1, 7], j: .5, jt: .2, f: 2 });
    for (let x = -58; x < 148; x += 6) M.caja(x, -27.55, .02, x + 3, -27.4, .035, { t: .5 }, "t"); for (const x of [...AND.map((v) => v - 4.5), AND[4] + 4.5]) M.caja(x - .07, -24, .02, x + .07, -15.6, .035, { t: .55 }, "t");
    for (const x of [2, 88]) { M.caja(x, CARRIL - .12, .02, x + 3.4, CARRIL + .12, .035, { t: .55 }, "t"); M.cara([x + 3.3, CARRIL - .6, .035], [1.7, .6, 0], [0, 1.2, 0], { t: .55 }); }
    M.caja(-60, -21.2, .02, AND[0] - 6, -21, .06, { t: .5 }, "t");
    // la nave
    p.muro(M, "x", 0, 0, L, H, { cols: 10 }); p.muro(M, "y", L, 0, D, H, { v: -1, cols: 5 }); p.sierraD(M, 0, 0, L, D, H, { dientes: 8, sube: 2.7 }); p.marquesina(M, AND[0] - 4, AND[4] + 4, 0, { z: 5.5, sale: 3.4, tirantes: 5 });
    p.simbolo(M, "f", celular ? 3.6 : 3, 0, 5.7, 3); for (const y of [10.6, 21.5]) M.caja(L, y - .09, .2, L + .2, y + .09, H, { t: .06, f: T, g: .6 }, "tfid");
    p.cortina(M, 55.5, 0, { ancho: 3.6, alto: 4.4, abre: .1 }); M.caja(L, 15, 0, L + .12, 16.1, 2.2, { t: .5, f: T, g: .8 }, "tfd"); M.caja(L, 14.6, 2.7, L + 1.2, 16.5, 2.85, { t: 0, f: T, g: .7 }, "tfd");
    for (const x of AND) { M.caja(x - .5, -.4, 6.6, x + .5, -.05, 6.85, { t: .7, f: T, g: .6 }, "tfid"); }
    // dos tráileres cargando
    p.atracado(M, AND[0], 0, { tinta: .82 }); p.atracado(M, AND[4], 0, { tinta: .12 });
    // oficinas al frente y su estacionamiento
    p.oficinas(M, -17, -3, 0, 12, { H: 7.6 }); p.cajones(M, -21, -20.6, 8, { a: 2.9, h: 5.2 }); [[0, .1], [1, .75], [3, .04], [4, .5], [6, .85], [7, .08]].forEach(([i, t], k) => p.auto(M, -21 + 2.9 * (i + .5), -18, k % 3 ? 0 : 180, { tinta: t, alto: k % 2 === 1 })); p.persona(M, -10, -9.5, 20); p.persona(M, -8.8, -9.2, 30); p.persona(M, 3.4, -20, 250);
    for (const [x, y, h, s] of [[-24, 4, 6.4, 2], [-31, -4, 7, 5], [-27, 13, 7.4, 8]]) p.arbol(M, x, y, { h, s });
    // gente de patio
    p.persona(M, AND[2] + 3.9, -1.6, 200); p.persona(M, AND[3] - 4.4, -15.4, 150); p.persona(M, 57.6, -3.4, 90); p.montacargas(M, 55.2, -6.4, 160);
    // jardín y reja atrás y a la derecha
    p.pasto(M, L + 7, 1, 118, 44, { por: 1.5 }); M.caja(L + 7, 0, 0, 150, .3, .16, { t: .02, f: 5, g: .6 }, "tf"); p.reja(M, L + 7, 40, 128, 40); for (const [x, y, h, s] of [[74, 9, 6.6, 3], [83, 21, 7.4, 6], [96, 10, 6.8, 9], [72, 29, 7, 12]]) p.arbol(M, x, y, { h, s });
    p.pasto(M, -60, -50, 130, -42.6, { por: 1.6 }); for (const x of [-4, 32, 68]) p.luminaria(M, x, -43.6, { h: 8, giro: 90 });
  },
};
