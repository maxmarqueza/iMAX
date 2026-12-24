// «Qué hacemos»: un solo terreno y cuatro maneras de ocuparlo. Metros; x = a lo largo de la calle, y = a lo hondo, z = altura. El corte del terreno está en y = F.
// Dibujo oblicuo (perspectiva caballera): el corte y las fachadas van de frente, sin deformarse, y lo hondo sube recargado a la derecha. Así las cuatro partes quedan justo arriba de su columna de texto
import * as p from "../../comun/laminas/piezas.js"; const { CL, mat, FILO } = p, T = FILO.todo;
import { F, KX, PASO, OBL, GIRA, NAVE, GRUA, cercha } from "./sesgo.js"; export { F, KX, PASO, OBL, GIRA, NAVE, GRUA };
export const LOTE = 40.7, CALLE = [-48, -37.6], FRENTE = -35.2, SOL = { giro: 215, alto: 44 }, CEPA = [6, 14.5, 23, 31.5], CY = -14.4;
export const AND = [8, 16, 24];
const azar = p.azar;

// ———— el suelo: calle con guarnición y, al frente, el corte con sus capas, su drenaje y sus pozos ————
export const capa = (x, k) => -1.5 - k * 1.55 + .34 * Math.sin(x * .061 + k * 1.3) + .16 * Math.sin(x * .17 + k * 2.1);
export function suelo(M, a, b, { pozos = [], tomas = [], redes = [] } = {}) {
  M.piso(a, F, b, CALLE[1], 0, { t: .03 }); for (let x = Math.ceil(a / 7) * 7; x < b; x += 7) M.piso(x, -43.1, x + 3.4, -42.88, .03, { cl: CL.solido, t: .6 });
  M.caja(a, CALLE[1], 0, b, CALLE[1] + .35, .16, { t: .02, f: 5, g: .7, lt: .8 }, "tf"); M.piso(a, CALLE[1] + .35, b, FRENTE, .15, { t: .02, d: [Math.round((b - a) / 2), 1], j: .5, jt: .22, f: 4, g: .6, lt: .6 });
  // el corte: carpeta, base y tierra natural que se va aclarando
  const w = b - a, z = (z0, z1, t, o = {}) => M.cara([a, F, z1], [w, 0, 0], [0, 0, z0 - z1], { cl: CL.tinta, t, ...o }); z(0, -.24, .9); z(-.24, -.8, .5); z(-.8, -1.35, .3); const n = 26, D = 11.6; for (let i = 0; i < n; i++) { const u = i / n, q = -1.35 - (D - 1.35) * u; z(q, q - (D - 1.35) / n, .36 * (1 - u) ** 1.5 * (.82 + .18 * Math.sin(i * 1.9))); }
  M.hilo([a, F - .06, 0], [b, F - .06, 0], { g: 1.5, t: 1 }); for (const [q, g] of [[-.24, .8], [-.8, .7], [-1.35, .7]]) M.hilo([a, F - .06, q], [b, F - .06, q], { g, t: .8 });
  for (let k = 1; k < 6; k++) for (let x = a; x < b; x += 1.6) M.hilo([x, F - .06, capa(x, k)], [Math.min(b, x + 1.6), F - .06, capa(Math.min(b, x + 1.6), k)], { g: .7, t: .62 - .1 * k });
  const r = azar(77 + Math.round(a)); for (let i = 0; i < w * 1.5; i++) { const x = a + r() * w, q = -1.8 - r() * 7.6, s = .1 + r() * .17, l = []; for (let j = 0; j < 7; j++) { const g = j / 7 * 6.283; l.push([x + Math.cos(g) * s * (1 + r() * .5), F - .06, q + Math.sin(g) * s * .72]); } M.cadena(l, { g: .6, t: .75 * (1 - (-q - 1.8) / 9.4) }, true); }
  // red: tubo corrido con sus campanas; pozos de visita; tomas que suben al lote
  const tubo = (x0, x1, zc, R, cam = 5.5) => { M.cara([x0, F - .08, zc - R], [x1 - x0, 0, 0], [0, 0, 2 * R], { t: .03, f: 5, g: 1, lt: .95 }); M.cara([x0, F - .09, zc - R], [x1 - x0, 0, 0], [0, 0, R * .55], { t: .3 }); if (cam) for (let x = Math.ceil(x0 / cam) * cam; x < x1; x += cam) M.caja(x - .22, F - .13, zc - R - .12, x + .22, F - .09, zc + R + .12, { t: .06, f: T, g: .7 }, "f"); };
  tubo(a, b, -4.5, .62); for (const [x0, x1, zc, R] of redes) tubo(x0, x1, zc, R, R > .3 ? 5.5 : 0);
  for (const x of pozos) { M.cara([x - .95, F - .14, -5.5], [1.9, 0, 0], [0, 0, 4.1], { t: .05, f: 11, g: 1, lt: .95 }); M.cara([x - .7, F - .15, -5.3], [1.4, 0, 0], [0, 0, 3.9], { t: .42 }); M.cara([x - .5, F - .15, -1.45], [1, 0, 0], [0, 0, 1.4], { t: .42, f: 10, g: 1 }); M.hilo([x - .95, F - .16, -1.4], [x - .5, F - .16, -1.4], { g: 1 }); M.hilo([x + .5, F - .16, -1.4], [x + .95, F - .16, -1.4], { g: 1 }); M.caja(x - .62, F - .17, -.1, x + .62, F - .1, .08, { t: .95 }, "tf"); for (let q = -4.9; q < -.5; q += .5) M.hilo([x - .3, F - .17, q], [x + .3, F - .17, q], { g: .9, t: 0 }); }
  for (const [x, zc] of tomas) { M.cara([x - .14, F - .1, zc], [.28, 0, 0], [0, 0, -zc], { t: 0, f: 10, g: .8, lt: .9 }); }
}
// jardín: sin papel, deja ver el gris de la página; lleva sombra y pasto grabado
export const verde = (M, x0, y0, x1, y1, o = {}) => { M.piso(x0, y0, x1, y1, .01, { cl: CL.suelo }); p.pasto(M, x0, y0, x1, y1, { por: .8, alto: .7, t: .5, ...o }); };
const sombra = (M, x0, y0, x1, y1) => M.piso(x0, y0, x1, y1, .005, { cl: CL.suelo });

// techo de sierra con el vidrio viendo a la derecha
export function sierraD(M, x0, y0, x1, y1, H, { dientes = 4, sube = 2.8, vuelo = .4 } = {}) {
  const w = (x1 - x0) / dientes, q = y1 - y0; for (let i = 0; i < dientes; i++) { const a = x0 + w * i, b = a + w;
    M.cara([a, y0 - vuelo, H], [w, 0, sube], [0, q + 2 * vuelo, 0], { t: .01, d: [Math.round(w / 1.15), 1], j: .45, jt: .26, f: T, g: .8, lt: .8 });
    M.cara([b, y0, H], [0, q, 0], [0, 0, sube], { cl: CL.vidrio, t: .5, d: [Math.round(q / 1.6), 2], j: .6, jt: .8, f: T, g: .8 }); M.caja(b - .05, y0 - vuelo, H + sube - .26, b + .24, y1 + vuelo, H + sube + .08, { t: 0, f: T, g: .7 }, "tfd");
    M.tri([a, y0, H], [b, y0, H], [b, y0, H + sube], { t: .015 }); const m = Math.round(w / .9); for (let k = 1; k < m; k++) M.hilo([a + w * k / m, y0 - .01, H], [a + w * k / m, y0 - .01, H + sube * k / m], { g: .5, t: .22 }); M.hilo([a, y0 - vuelo, H], [b, y0 - vuelo, H + sube], { g: 1.1, t: .95 }); }
}
export function nave(M, x0, y0, x1, y1, H, { dientes = 4, sube = 2.8, cols } = {}) { p.muro(M, "x", y0, x0, x1, H, { cols: cols ?? dientes }); p.muro(M, "y", x1, y0, y1, H, { v: -1, cols: Math.round((y1 - y0) / 7) }); sierraD(M, x0, y0, x1, y1, H, { dientes, sube }); }

// ———— 1. renta: la nave operando ————
export function renta(M, { quieto } = {}) { M.huecos.length = 0; // los huecos se registran en las medidas de cada lote: se limpian para que no corten el piso del vecino
  for (const x of AND) p.anden(M, x, 0, { abre: x === AND[1] ? 0 : 1 }); M.losa(-60, FRENTE, LOTE + 1.2, 0, .02, { d: [17, 6], f: 0, j: .55, jt: .24 }); sombra(M, -60, 0, LOTE + 1.2, 40);
  nave(M, 0, 0, 36, 26, 9.6, { dientes: 4, sube: 2.8 }); p.marquesina(M, 3.6, 28, 0, { z: 5.2, sale: 3.4, tirantes: 6 }); p.oficinas(M, 28.8, -5.4, 38.6, 3, { H: 7 }); p.simbolo(M, "f", 4.6, 0, 7.7, 2.7);
  p.atracado(M, AND[2], 0, { tinta: .1, logo: false }); if (quieto) p.atracado(M, AND[0], 0); p.persona(M, 13.2, -4, 40); p.persona(M, 34, -11, 60); p.persona(M, 35, -10.6, 210); p.montacargas(M, 19.9, -5.6, 160);
  for (let i = 0; i < 3; i++) p.auto(M, 30.4 + 2.9 * i, -14, 0, { tinta: [.8, .05, .3][i], alto: i === 1 }); for (const x of [-9, 20, 38]) p.luminaria(M, x, -34, { giro: 90, h: 8.5 });
  for (const [x, y, h, s] of [[-7, 6, 8, 3], [-13, 14, 9, 5], [-6, 22, 7.6, 8], [-20, 8, 8.4, 11], [-15, 27, 8, 14]]) p.arbol(M, x, y, { h, s });
}
// ———— 2. venta: su propio lote, con reja, jardín y acceso ————
export function venta(M) { M.huecos.length = 0;
  const [a, b, c, d] = [0, FRENTE, LOTE, 30]; M.losa(22.6, b, 34.4, -5, .02, { d: [3, 6], j: .55, jt: .24, f: 10, g: .7, lt: .6 }); M.losa(3.2, -22.6, 22.6, -17.4, .02, { d: [7, 1], j: .7, jt: .6, f: 5, g: .7, lt: .6 }); M.losa(3.2, -17.4, 22.6, -12.4, .03, { d: [8, 2], j: .5, jt: .2 }); M.losa(9.6, b, 12.6, -22.6, .03, { d: [1, 6], j: .5, jt: .3, f: 10, g: .6, lt: .5 });
  for (const q of [[a, b, 9.6, -22.6], [12.6, b, 22.6, -22.6], [34.4, b, c, d], [a, -22.6, 3.2, d]]) verde(M, ...q, { s: Math.round(q[0] + 9) }); sombra(M, 3.2, -12.4, 34.4, d); p.pasto(M, 3.2, 23, 34, d, { por: .8, alto: .7 });
  nave(M, 5, -5, 34, 22, 8.6, { dientes: 3, sube: 3 }); p.oficinas(M, 4, -12.4, 20, -4.4, { H: 7.6 }); p.cortina(M, 28.6, -5, { ancho: 4.6, alto: 5, abre: .35 });
  for (let i = 0; i < 6; i++) if (i !== 2 && i !== 4) p.auto(M, 5.4 + 2.77 * i, -20, i % 2 ? 180 : 0, { tinta: [.05, .82, 0, .3, 0, .06][i], alto: i === 1 });
  // lindero: reja en los cuatro lados y portón corredizo
  p.reja(M, a, d, c, d, { h: 2.4, paso: 3.4 }); p.reja(M, a, d, a, b, { h: 2.4, paso: 3.4 }); p.reja(M, c, b, c, d, { h: 2.4, paso: 3.4 }); for (const [x0, x1] of [[a, 9.2], [13, 22.2], [34.8, c]]) { M.caja(x0, b - .12, .1, x1, b + .12, .62, { t: 0, f: T, g: .7 }, "tfd"); p.reja(M, x0, b, x1, b, { h: 2.4, paso: 3 }); } for (const x of [a, 9.3, 12.9, 22.3, 34.7, c]) M.caja(x - .32, b - .32, .1, x + .32, b + .32, 3, { t: 0, f: T, g: .8 }, "tfd"); M.caja(29, b + .3, .25, 34.6, b + .42, 2.4, { t: .02, f: T, g: .8, F: { d: [14, 1], j: .7, jt: .7 } }, "tfd");
  for (const [x, y, h, s] of [[4.4, -28.6, 6.4, 2], [16, -28.4, 6.8, 9], [37.6, -26, 7, 4], [37.6, -15, 7.6, 6], [37.6, -3, 7, 12], [37.8, 9, 7.6, 15], [37.6, 21, 7.2, 21]]) p.arbol(M, x, y, { h, s }); for (let i = 0; i < 5; i++) p.arbusto(M, 14.6 + 1.7 * i, -33, { r: .62, s: i + 3 }); for (let i = 0; i < 5; i++) p.arbusto(M, 1.8 + 1.6 * i, -33, { r: .62, s: i + 23 }); p.persona(M, 11, -25.6, 170); p.persona(M, 12, -25, 190);
}
// ———— 3. a la medida: a media obra ————
export function medida(M, { conGrua = true } = {}) { M.huecos.length = 0;
  const { x0, x1, H, ejes } = NAVE, { L, al, c } = cercha(), y0 = -5; for (const x of CEPA) M.hueco(x - 1.6, CY - 1.6, x + 1.6, CY + 1.6);
  M.losa(0, FRENTE, LOTE + 1.2, y0, .01, { t: .08, d: [1, 1], j: 0 }); sombra(M, 0, y0, LOTE + 1.2, 40); M.caja(x0 - .8, y0, -.1, x1 + .8, 29, .16, { t: .015, f: T, g: .8, T: { t: .015, d: [6, 6], j: .6, jt: .3 } }, "tfd");
  // cimentación abierta: zapata con su armado
  for (const x of CEPA) { const q = [x - 1.6, CY - 1.6, x + 1.6, CY + 1.6]; M.piso(...q, -1.7, { t: .35 }); M.cara([q[0], q[3], -1.7], [3.2, 0, 0], [0, 0, 1.7], { t: .6 }); M.cara([q[0], q[1], -1.7], [0, 3.2, 0], [0, 0, 1.7], { t: .5 }); M.cadena([[q[0], q[1], .03], [q[2], q[1], .03], [q[2], q[3], .03], [q[0], q[3], .03]], { g: 1, t: .9 }, true); for (const u of [-.45, .45]) for (const v of [-.45, .45]) M.hilo([x + u, CY + v, -1.6], [x + u, CY + v, 2], { g: 1.2, t: 1 }); for (let z = -1.2; z < 1.9; z += .42) M.cadena([[x - .45, CY - .45, z], [x + .45, CY - .45, z], [x + .45, CY + .45, z], [x - .45, CY + .45, z]], { g: .7, t: .9 }, true); }
  // columnas de todos los ejes; armaduras de los ejes de atrás
  const poste = (x, y) => { M.caja(x - .7, y - .7, .16, x + .7, y + .7, .5, { t: .05, f: T, g: .7 }, "tfd"); M.caja(x - .26, y - .26, .5, x + .26, y + .26, H, { t: .5, f: 10, g: .8, lt: .95 }, "tfd"); };
  for (const [i, y] of ejes.entries()) { for (const x of [x0, x1]) { poste(x, y); if (i < 4) M.caja(x - .26, y - .26, H, x + .26, y + .26, al(x), { t: .5, f: 10, g: .8 }, "tfd"); } if (i < 4) for (const [a, z, b, q, g] of L) M.hilo([a, y, z], [b, y, q], { g: g === 2 ? 1.7 : .9, t: 1 }); }
  for (let i = 0; i < 3; i++) { const a = ejes[i + 1], b = ejes[i]; for (let k = 0; k <= 12; k++) { const x = x0 + (x1 - x0) * k / 12; M.hilo([x, a, al(x) + .1], [x, b, al(x) + .1], { g: 1, t: .95 }); } for (const z of [3.4, 6.6]) M.hilo([x1 + .28, a, z], [x1 + .28, b, z], { g: .9 }); }
  for (const [y, z] of [[-2, 4], [4, 10]]) for (const w of [3.4, 6.6]) M.hilo([x1 + .28, y, w], [x1 + .28, z, w], { g: .9 }); M.hilo([x1 + .28, 10, .5], [x1 + .28, 16, H], { g: .8 }); M.hilo([x1 + .28, 16, .5], [x1 + .28, 10, H], { g: .8 });
  // lo que ya se cubrió: la lámina del techo al fondo y media fachada del costado
  const n = 10; for (const s of [0, 1]) for (let k = 0; k < n; k++) { const a = s ? c + (x1 + .5 - c) * k / n : x0 - .5 + (c - x0 + .5) * k / n, b = s ? c + (x1 + .5 - c) * (k + 1) / n : x0 - .5 + (c - x0 + .5) * (k + 1) / n, y = s && k > 5 ? 22 : s || k < 3 ? 16 : 19; M.cara([a, y, al(a) + .22], [b - a, 0, al(b) - al(a)], [0, 28.6 - y, 0], { t: .01, d: [2, 1], j: .45, jt: .25, f: T, g: .7, lt: .7 }); }
  M.cara([x1 + .3, 16, .16], [0, 12, 0], [0, 0, 2.6], { t: .16, d: [1, 9], j: .5, jt: .4, f: T, g: .7 }); M.cara([x1 + .3, 22, 2.76], [0, 6, 0], [0, 0, H - 1.5], { t: .015, d: [7, 1], j: .5, jt: .3, f: T, g: .7 });
  // la grúa: camión con sus estabilizadores (la pluma se mueve aparte) y lo que hay en una obra
  if (conGrua) M.dentro(mat(GRUA[0], GRUA[1], .02, 0), () => { M.caja(-1.3, -6.4, .8, 1.3, 5.2, 1.5, { t: .7, f: T, g: .8 }, "tfd"); M.caja(-1.25, -8.4, .7, 1.25, -6.3, 2.9, { t: .03, f: T, g: .9 }, "tfd"); M.cara([-1.1, -8.45, 1.7], [2.2, 0, 0], [0, 0, 1], { t: .8, f: T }); for (const v of [-7.2, -3.4, 2.6, 4]) for (const s of [-1, 1]) M.cil([s * .9, v, .55], [s * 1.32, v, .55], .55, { t: .9, tapa: { t: .8 } }, 12, .55, 1); for (const v of [-4.8, 4.9]) { M.caja(-2.9, v - .18, .8, 2.9, v + .18, 1.12, { t: .8, f: T }, "tfd"); for (const s of [-1, 1]) { M.cil([s * 2.8, v, .1], [s * 2.8, v, 1], .12, { t: .8 }, 8); M.caja(s * 2.8 - .45, v - .45, 0, s * 2.8 + .45, v + .45, .14, { t: .3, f: T }, "tfd"); } } M.cil([0, 0, 1.5], [0, 0, 2], 1.1, { t: .85 }, 16, 1.1, 1); M.caja(.2, -1.3, 2, 1.3, 1, 3.7, { t: .04, f: T, g: .8, F: { t: .6 }, D: { t: .7 } }, "tfd"); M.caja(-1.1, -.4, 2, .2, 2.4, 3.1, { t: .35, f: T, g: .8 }, "tfd"); });
  M.caja(2, -31, .2, 11, -27.4, 3, { t: .03, f: T, g: .9, F: { d: [8, 1], j: .6, jt: .35 } }, "tfd"); M.cara([4, -31.05, 1], [2.4, 0, 0], [0, 0, 1.2], { t: .75, f: T }); M.cara([8.2, -31.05, .2], [1.1, 0, 0], [0, 0, 2.1], { t: .85, f: T }); for (let k = 0; k < 5; k++) M.caja(15, -29, .1 + .26 * k, 24, -26, .3 + .26 * k, { t: .02, f: T, g: .7, T: { d: [9, 1], j: .5, jt: .3 } }, "tfd"); for (let i = 0; i < 3; i++) M.caja(27 + 2.3 * i, -28.6, .05, 28.8 + 2.3 * i, -26.8, 1.5, { t: .06, f: T, g: .7, F: { d: [4, 5], j: .6, jt: .5 }, D: { d: [4, 5], j: .6, jt: .5 } }, "tfd");
  for (const [x, y, g] of [[10.4, -18.6, 40], [18.6, -19.4, 200], [19.8, -19, 160], [20.6, 7, 90], [30, 2, 20], [27.4, -11.4, 60]]) p.persona(M, x, y, g, { z: y > y0 ? .18 : .03 }); p.reja(M, 0, FRENTE, 13, FRENTE, { h: 2.1, paso: 3.2 }); p.reja(M, 25, FRENTE, LOTE, FRENTE, { h: 2.1, paso: 3.2 });
}
// ———— 4. parque: caseta, calle arbolada y varias naves ————
export function parque(M, { fondo = 70 } = {}) { M.huecos.length = 0;
  const A = [5, 18], md = (A[0] + A[1]) / 2; sombra(M, -70, 40, 70, fondo + 20); sombra(M, 0, FRENTE, 70, 40); M.losa(A[0], CALLE[1], A[1], fondo, .02, { t: .03, d: [1, 14], j: .4, jt: .16, f: 10, g: .9, lt: .85 }); for (let y = -22; y < fondo - 6; y += 7) M.piso(md - .11, y, md + .11, y + 3.4, .05, { cl: CL.solido, t: .6 });
  for (const x of [A[0] - 1.8, A[1]]) M.caja(x, FRENTE, 0, x + 1.8, fondo, .16, { t: .015, T: { d: [1, 40], j: .5, jt: .22 }, f: T, g: .6, lt: .7 }, "tfd");
  // pórtico de acceso con su caseta
  M.caja(md - .9, -33.4, 0, md + .9, -27.4, .3, { t: .02, f: T, g: .7 }, "tfd"); M.caja(md - .7, -32.4, .3, md + .7, -28.6, 3, { cl: CL.vidrio, t: .5, f: T, g: .8, F: { d: [2, 1], j: .8, jt: .9 }, D: { d: [4, 1], j: .8, jt: .9 } }, "fd"); M.caja(A[0] - 2.6, -34, 5.2, A[1] + 2.6, -27, 6.5, { t: 0, f: T, g: 1 }, "tfdb"); for (const x of [A[0] - 1.9, A[1] + 1.5]) for (const y of [-33, -28.2]) M.caja(x - .3, y - .3, 0, x + .7, y + .3, 5.2, { t: .02, f: T, g: .8 }, "fd"); p.simbolo(M, "f", md, -34, 5.85, 1); for (const s of [-1, 1]) { M.caja(md + s * 1.4 - .16, -31.2, 0, md + s * 1.4 + .16, -30.8, 1.1, { t: .85 }, "tfd"); if (s < 0) M.caja(md - 5.4, -31.05, .92, md - 1.4, -30.95, 1.08, { t: .05, f: T, g: .7 }, "tf"); else M.caja(md + 1.32, -31.05, 1.1, md + 1.48, -30.95, 5, { t: .05, f: T, g: .7 }, "fd"); }
  for (const [x0, x1] of [[A[1] + 2.6, 70]]) { M.caja(x0, FRENTE - .1, .1, x1, FRENTE + .15, .6, { t: 0, f: T, g: .7 }, "tf"); p.reja(M, x0, FRENTE, x1, FRENTE, { h: 2.3, paso: 3 }); }
  // naves del lado derecho, una detrás de otra
  nave(M, 24, -22, 47, -2, 8, { dientes: 3, sube: 2.5 }); p.oficinas(M, 23, -26, 32, -20, { H: 6.4 }); for (const x of [36, 42.4]) p.cortina(M, x, -22, { ancho: 4.2, alto: 4.6 });
  nave(M, 24, 13, 47, 32, 8, { dientes: 3, sube: 2.5 }); p.oficinas(M, 23, 9, 32, 15, { H: 6.4 }); nave(M, 24, 46, 47, 64, 8, { dientes: 3, sube: 2.5 }); p.oficinas(M, 23, 42, 32, 48, { H: 6.4 });
  for (let y = -20, i = 0; y < fondo; y += 9, i++) { p.arbol(M, A[1] + 3, y + 2, { h: 6.4 + (i % 3) * .5, s: i + 31 }); if (y > 12) p.arbol(M, A[0] - 3.4, y - 6, { h: 6.2 + (i % 2) * .7, s: i + 51 }); } for (const [x, y, h, k] of [[-9, 34, 7, 71], [-8.4, 47, 7.6, 72], [-9.6, 58, 7.2, 73], [1.4, 72, 7, 74], [7, 74.4, 7.6, 75], [13, 73, 7.2, 76], [18.6, 74.6, 7.4, 77]]) p.arbol(M, x, y, { h, s: k }); verde(M, .4, FRENTE, A[0] - 1.8, 35, { s: 3 }); p.pasto(M, -13, 30, A[0] - 1.8, fondo, { por: .8, alto: .7 }); p.pasto(M, A[1] + 1.8, -20, 23.6, 60, { por: .8, alto: .7 });
  p.trailer(M, 14.8, 20, 0, { tinta: .82 }); p.auto(M, 8.2, 2, 180, { tinta: .82 }); p.auto(M, 8.2, 50, 180, { tinta: .05 }); for (const y of [-14, 20, 54]) p.luminaria(M, A[0] - .8, y, { giro: 0, h: 8 });
}
