// «La visita»: la nave vacía, con los muros cortados a media altura, y el recorrido que conviene hacer antes de firmar. Dos personas lo caminan (visita.vida.js)
import * as p from "./piezas.js"; import { CAMINO } from "./visita-camino.js"; const T = p.FILO.todo, { CL, mat } = p, L = 46, D = 30, AND = [24.4, 32.2, 40];
// el camino: de los cajones a la oficina, al centro de la nave, al fondo, a los andenes y al patio

export default {
  tam: [1000, 700], camara: { giro: 0, alto: 57, metros: 70, mira: [18, 6.2, 0] }, ajustes: { calidad: .5, borde: 24 }, celular: { tam: [360, 380], camara: { giro: 0, alto: 60, metros: 62, mira: [19, 6, 0] }, ajustes: { calidad: .45, borde: 10 } },
  moviles: Object.fromEntries([["sube", 0], ["baja", 180], ["va", -90], ["viene", 90]].map(([n, g]) => [n, { cuadros: 8, cierra: true, dibuja: (M, u) => p.camina(M, u, g) }])),
  dibuja(M) {
    for (const x of AND) p.rampa(M, x);
    M.losa(-13, -24, 56, 0, .02, { t: .012, d: [14, 4], j: .5, jt: .18 }); M.losa(-13, 0, 0, D + 3, .02, { t: .012, d: [2, 6], j: .5, jt: .18 });
    // piso de la nave: losas grandes, juntas finas
    M.piso(0, 0, L, D, .06, { t: .012, d: [12, 8], j: .55, jt: .24 });
    // muros cortados, con sus puertas
    const h = 1.5, m = (a, b, c, d) => p.muroCorto(M, a, b, c, d, h, .34); m(0, D, L, D); m(L, 0, L, D); m(0, 0, 0, 5.8); m(0, 8.2, 0, D); m(0, 0, 16.6, 0); let x0 = 18.6; for (const x of AND) { m(x0, 0, x - 1.5, 0); x0 = x + 1.5; } m(x0, 0, L, 0);
    for (let i = 0; i <= 4; i++) for (const y of [0, D / 2, D]) p.columna(M, Math.min(L - .1, Math.max(.1, i * L / 4)), y, y === D / 2 ? 2.4 : 1.8, .26);
    // oficinas de un lado del pasillo y baños del otro
    const o = (a, b, c, d) => p.muroCorto(M, a, b, c, d, 1.3, .18); o(0, 8.4, 1.4, 8.4); o(2.6, 8.4, 7.4, 8.4); o(8.6, 8.4, 11.4, 8.4); o(5, 8.4, 5, 14); o(0, 14, 11.4, 14); o(11.4, 8.4, 11.4, 14); o(0, 5.6, 1.6, 5.6); o(2.8, 5.6, 7, 5.6); o(8.2, 5.6, 11.4, 5.6); o(11.4, 0, 11.4, 5.6); o(5, 0, 5, 5.6);
    for (const [x, y, g] of [[1.8, 12, 0], [3.4, 12, 0], [7, 12, 0], [9.4, 12, 0]]) p.escritorio(M, x, y, .06, g); for (const x of [.8, 2.2, 3.6, 5.8, 7.2, 8.6]) { M.caja(x, .5, .06, x + .5, 1.1, .5, { t: .1, f: T, g: .6 }, "tfid"); M.caja(x - .3, .3, .06, x - .24, 1.8, 1.2, { t: .1, f: T, g: .5 }, "tfid"); }
    // tablero, transformador, extintores y bajadas de agua
    M.caja(12.2, D - .8, .06, 14.4, D - .2, 2, { t: .5, f: T, g: .8, F: { d: [3, 1], j: .8, jt: .9 } }, "tfid"); p.transformador(M, 13.3, D + 2.6, 0); M.cadena([[13.3, D + 1.4, .1], [13.3, D + .1, .1]], { g: 1.6 }); for (const [x, y] of [[L - .5, 9], [L - .5, 21], [.5, 20]]) M.cil([x, y, .3], [x, y, 1.1], .16, { t: .85 }, 10, .16, 1);
    // el camino punteado
    for (let i = 1; i < CAMINO.length; i++) p.trazos(M, [...CAMINO[i - 1], .1], [...CAMINO[i], .1], { largo: .7, hueco: .55, g: 1.7, t: .95 });
    // afuera: coches, árboles, un tráiler en su andén
    p.cajones(M, -12.4, -17.6, 5, { a: 2.8, h: 5.2 }); p.auto(M, -11, -15, 0, { tinta: .78 }); p.auto(M, -5.4, -15, 0, { tinta: .06, alto: true }); p.auto(M, -2.6, -15, 180, { tinta: .4 }); for (const [x, y, s, a] of [[-15.6, 6, 3, 5.4], [-15.4, 17, 7, 6], [50.6, 12, 4, 6], [51, 24, 9, 5.4]]) p.arbol(M, x, y, { h: a, s }); p.pasto(M, -20, 0, -13, 36, { por: 1.6 }); p.pasto(M, L + .4, 0, 56, 36, { por: 1.6 });
  },
};
