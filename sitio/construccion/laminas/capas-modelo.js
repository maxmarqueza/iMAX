// La nave de la portada de Construcción, separada en capas. Vista isométrica de verdad (giro 45, alto 35.26). Cada capa se hornea aparte y la página las separa: como el dibujo no tiene fuga, mover una capa en metros es moverla derecho en la pantalla
import * as o from "./obra.js"; const { CL, FILO } = o, T = FILO.todo;
export const X = 36, D = 27, H = 9, S = 2.7, EJES = [0, 9, 18, 27, 36], AND = [15.5, 22.5, 29.5];
// a dónde se va cada capa al separarse: [x, y, z] en metros
export const LEJOS = { fondo: [0, 9, 12.6], derecha: [9, 0, 12.6], cimientos: [0, 0, 0], firme: [0, 0, 6], estructura: [0, 0, 12.6], red: [0, 0, 22.6], frente: [0, -13, 12.6], lado: [-13, 0, 12.6], oficinas: [-4, -20, 6], cubierta: [0, 0, 32] };
// armada, la nave se queda a media altura: al separarse, lo de arriba sube y lo de abajo baja
export const J = 13, JUNTA = { fondo: [0, .3, J], derecha: [.3, 0, J], cimientos: [0, 0, J], firme: [0, 0, J], estructura: [0, 0, J], red: [0, 0, J], frente: [0, -.3, J], lado: [-.3, 0, J], oficinas: [0, -.3, J], cubierta: [0, 0, J + .34] };
export const CAPAS = {
  fondo(M) { o.muro(M, "x", D, 0, X, H, { v: -1, cols: 4 }); M.cara([X, D - .3, 0], [-X, 0, 0], [0, 0, 0.01], {}); M.cara([0, D - .3, 0], [X, 0, 0], [0, 0, H], { t: .12, d: [36, 1], j: .5, jt: .3, f: T, g: .8 }); },
  derecha(M) { o.muro(M, "y", X, 0, D, H, { v: -1, cols: 3 }); M.cara([X - .3, D, 0], [0, -D, 0], [0, 0, H], { t: .2, d: [28, 1], j: .5, jt: .3, f: T, g: .8 }); },
  cimientos(M) { for (const x of EJES) { for (const y of [0, D]) o.zapata(M, x, y, { tope: -.42 }); for (const y of [9, 18]) if (x === 0 || x === X) o.zapata(M, x, y, { tope: -.42, ancho: 1.8 }); } for (const y of [0, D]) for (let i = 0; i < 4; i++) o.contratrabe(M, [EJES[i] + .5, y], [EJES[i + 1] - .5, y], { z1: -.45 }); for (const x of [0, X]) for (let k = 0; k < 3; k++) o.contratrabe(M, [x, 9 * k + .5], [x, 9 * k + 8.5], { z1: -.45 }); },
  firme(M) { M.caja(-.4, -.4, -.4, X + .4, D + .4, 0, { t: .1, f: T, g: .9, T: { t: .015, d: [8, 6], j: .7, jt: .3 } }, "tfi"); for (const x of EJES) for (const y of [0, D]) { M.caja(x - .5, y - .5, 0, x + .5, y + .5, .05, { t: .75 }, "tfi"); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) M.hilo([x + u * .26, y + v * .26, .05], [x + u * .26, y + v * .26, .5], { g: 1.1, t: .95 }); } },
  estructura(M) { o.esqueleto(M, EJES, [0, D], H, S, { vientos: [0, 3], paso: 1.5 }); for (const x of [0, X]) for (const y of [9, 18]) o.columna(M, x, y, H, { r: .15 }); for (const x of [0, X]) for (const z of [3, 5.4, 7.8]) M.hilo([x, 0, z], [x, D, z], { g: .9, t: .72 }); },
  red(M) { o.red(M, .6, .6, X - .6, D - .6, H - .55, { ramales: 4.5, baja: 0 }); },
  lado(M) { o.muro(M, "y", 0, 0, D, H, { cols: 3 }); o.simbolo(M, "i", 0, 13.5, 5.9, 4.4); },
  frente(M) { o.muro(M, "x", 0, 0, X, H, { cols: 4 }); for (const [i, x] of AND.entries()) { o.cortina(M, x, 0, { ancho: 2.9, alto: 3.5, abre: i === 1 ? 1 : 0 }); for (const s of [-1, 1]) M.caja(x + s * 1.8 - .28, -.62, .1, x + s * 1.8 + .28, 0, 3.8, { t: .9 }, "tfid"); M.caja(x - 2.08, -.7, 3.7, x + 2.08, 0, 4.3, { t: .9 }, "tfid"); } o.marquesina(M, 12.4, 32.6, 0, { z: 5.4, sale: 3, tirantes: 5 }); },
  oficinas(M) { o.oficinas(M, -2.6, -6, 9.4, 1.4, { H: 7 }); M.caja(-3.2, -6.8, -.35, 10, 1.4, 0, { t: .08, f: T, g: .8 }, "tfid"); },
  cubierta(M) { o.sierra(M, 0, 0, X, D, H, { dientes: 4, sube: S }); for (let i = 0; i < 4; i++) M.caja(9 * i + 8.55, -.35, H - .06, 9 * i + 9.05, D + .35, H + .2, { t: .5, f: T, g: .6 }, "tf"); },
};
export const ORDEN = ["fondo", "derecha", "cimientos", "firme", "estructura", "red", "lado", "frente", "oficinas", "cubierta"];
export const camara = { giro: 45, alto: 35.264, metros: 80, mira: [23.3, 8.2, 14.6] };
