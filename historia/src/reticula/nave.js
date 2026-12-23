// La escena: una nave grande con oficinas de vidrio, andenes con rampa hacia abajo, patio, estacionamiento, caseta y calle
import { modelo, mat, CL, GR, FILO } from "./modelo.js";
import * as pz from "./piezas.js";
export const X1 = 72, Y0 = 13.8, Y1 = 60, H = 12.2, PR = 13.3, PUERTAS = [1, 2, 3, 4, 5].map((i) => 12 * i + 3.14), SOL = [128, 38].map((g) => g * Math.PI / 180), LUZ = [Math.sin(SOL[0]) * Math.cos(SOL[1]), Math.cos(SOL[0]) * Math.cos(SOL[1]), Math.sin(SOL[1])];
export const MESA = [-15, -55, 90, 63.6];                                          // la base sobre la que descansa todo
const T = FILO.todo, W = CL.blanco, PI = Math.PI, AZ = .8;
const LETRAS = { I: [.25, [[0, .25, 0, .25, 0, 1]]], M: [1.1, [[0, .24, 0, .24, 0, 1], [.86, 1.1, .86, 1.1, 0, 1], [.405, .695, 0, .29, 0, 1], [.405, .695, .81, 1.1, 0, 1]]], A: [1.12, [[0, .27, .4, .67, 0, 1], [.85, 1.12, .45, .72, 0, 1], [.2, .92, .2, .92, .2, .385]]], X: [1.1, [[0, .31, .79, 1.1, 0, 1], [.79, 1.1, 0, .31, 0, 1]]] };
export const LIBRES = [1, 4];                                                      // andenes sin tráiler fijo (2 y 5): sus cortinas suben y bajan
export const rampaZ = (y) => { const t = Math.min(1, Math.max(0, (y + 3.2) / 11.8)); return -1.2 * t * t * (3 - 2 * t); };
const azar = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

export function escena({ gente = true, autos = true, trailers = [1, 3, 4], verde = true, cerco = true, bordo = .62, letras = true, flujo = false, simbolo = false, libres = LIBRES, gentes = null, base = MESA } = {}) {
  const M = modelo(), gotas = [];
  // ---- base, calle y lote
  const [bx, by, bX, bY] = base; M.con({ gr: GR.mesa }, () => { M.caja(bx, by, -1.5, bX, bY, -.14, { t: .02, f: 0, F: { t: .3 }, I: { t: .45 } }, "fi"); });
  M.con({ gr: GR.calle }, () => { M.piso(bx, by, bX, -39.5, -.12, { t: .13, d: [13, 2] }); for (let x = bx + 2; x < bX - 3; x += 7) M.piso(x, -47.4, x + 3.4, -47.15, -.1, { cl: W }); M.piso(bx, by + .5, bX, by + .72, -.1, { cl: W }); });
  M.con({ gr: GR.sitio }, () => {
    M.piso(bx, -39.5, 3, -36, .1, { t: .01, d: [6, 1], j: .7, jt: .25, f: 1, lt: .7 }); M.piso(29, -39.5, bX, -36, .1, { t: .01, d: [20, 1], j: .7, jt: .25, f: 1, lt: .7 }); M.piso(3, -39.5, 29, -36, .0, { t: .08, d: [8, 1] });
    M.piso(bx, -36, 1.4, -16, verde ? .08 : .02, verde ? { t: .17, d: [3, 4], f: T, lt: .6 } : { t: .035, d: [3, 4], j: .7, jt: .2 }); M.piso(bx, -16, -8, 62, .02, { t: .035, d: [1, 13], j: .7, jt: .2 }); M.piso(-8, 18, -2.2, 62, .02, { t: .035, d: [1, 7], j: .7, jt: .2 }); M.piso(-2.2, 18, 0, 62, .1, { t: 0, d: [1, 22], j: .7, jt: .25, f: FILO.izq, lt: .7 }); M.piso(-8, -8.5, 12, 18, .08, { t: .01, d: [8, 10], j: .7, jt: .16 }); M.piso(bx, 62, bX, bY, .04, { t: .1, d: [22, 1] }); M.piso(84.4, -36, bX, 62, .05, { t: .17, d: [1, 16] });
  });
  M.con({ gr: GR.piso }, () => {                                                  // patio de concreto: losas parejas
    M.piso(1.4, -36, 12, -16, .02, { t: .035, d: [2, 4], j: .7, jt: .2 }); M.piso(-8, -16, 12, -8.5, .02, { t: .035, d: [4, 1], j: .7, jt: .2 }); M.piso(12, -36, 84.4, -3.2, .02, { t: .035, d: [12, 5], j: .7, jt: .2 }); M.piso(72, -3.2, 84.4, 62, .02, { t: .035, d: [2, 10], j: .7, jt: .2 });
    for (let i = 1; i <= 5; i++) { const x = 12 * i; M.piso(x, -3.2, x + .25, Y0, .02, { t: .03 }); M.piso(x + 6.03, -3.2, x + 12, Y0, .02, { t: .03, d: [1, 3], j: .7, jt: .2 }); const n = 6; for (let k = 0; k < n; k++) { const a = -3.2 + 11.8 * k / n, b = a + 11.8 / n; M.cara([x + .25, a, rampaZ(a) + .02], [5.78, 0, 0], [0, b - a, rampaZ(b) - rampaZ(a)], { t: .1, f: k ? 0 : 1, lt: .6 }); } M.piso(x + .25, 8.6, x + 6.03, Y0, -1.18, { t: .14 }); }
  });
  M.con({ gr: GR.muro }, () => { for (let i = 1; i <= 5; i++) for (const x of [12 * i + .25, 12 * i + 6.03]) { M.caja(x - .16, -1.2, -1.2, x + .16, Y0, bordo, { t: .04, f: T, g: .7 }, "tfid"); if (bordo > .3) M.cil([x, -1.9, 0], [x, -1.9, 1.05], .13, { t: .85 }, 8, .13, 1); } });
  // cajones de estacionamiento junto a la nave
  M.con({ gr: GR.sitio }, () => { for (let k = 0; k <= 13; k++) { const y = 19.6 + 3.1 * k; M.piso(-7.6, y - .07, -2.5, y + .07, .04, { cl: CL.solido, t: .55 }); } for (const x of [18, 25]) M.piso(x - .1, -34, x + .1, -12, .035, { t: .45, cl: CL.solido }); });

  // ---- nave
  M.con({ gr: GR.nave }, () => {
    if (simbolo) { const m = (Y1 - Y0) / 16; M.cara([0, Y1, 0], [0, -5 * m, 0], [0, 0, H + .35], { t: AZ, d: [5, 1], j: 1 }); M.cara([0, Y1 - 10 * m, 0], [0, -6 * m, 0], [0, 0, H + .35], { t: AZ, d: [6, 1], j: 1 }); } else M.cara([0, Y1, 0], [0, -(Y1 - Y0), 0], [0, 0, H + .35], { t: AZ, d: [16, 1], j: 1 }); M.cara([X1, Y1, 0], [-X1, 0, 0], [0, 0, H + .35], { t: AZ, d: [24, 1], j: 1 }); M.cara([X1, Y0, -1.2], [0, Y1 - Y0, 0], [0, 0, H + 1.55], { t: AZ, d: [16, 1], j: 1 });
    if (simbolo) for (const [a, b] of [[0, 36], [48, X1]]) M.cara([a, Y0, 5.3], [b - a, 0, 0], [0, 0, H - 4.95], { t: AZ, d: [(b - a) / 3, 1], j: 1 }); else M.cara([0, Y0, 5.3], [X1, 0, 0], [0, 0, H - 4.95], { t: AZ, d: [24, 1], j: 1 }); M.cara([12, Y0 + .02, -1.2], [X1 - 12, 0, 0], [0, 0, 6.5], { t: .05, d: [60, 1], j: .6, jt: .3 }); M.caja(-.1, Y0 - .1, 0, 0, Y1 + .1, .8, { t: .05, f: 4, g: .8 }, "ti");
    for (const [a, b, c, d, q] of [[-.25, Y0 - .25, X1 + .25, Y0 + .45, "tfdia"], [-.25, Y1 - .45, X1 + .25, Y1 + .25, "tfdia"], [-.25, Y0 + .45, .45, Y1 - .45, "tid"], [X1 - .45, Y0 + .45, X1 + .25, Y1 - .45, "tid"]]) M.caja(a, b, H + .35, c, d, PR, { cl: W, F: { f: 5, g: .9 }, I: { f: 5, g: .9 }, T: { f: 5, g: .8 }, D: { cl: 0, t: .06 }, A: { cl: 0, t: .06 } }, q);
    // IMAX de lado a lado, en letras blancas (versión anterior)
    if (letras) { const h = 7.5, g = .15; let s = 0; const an = [..."IMAX"].reduce((a, c) => a + LETRAS[c][0], 0) + 3 * g, y0 = (Y0 + 4 + Y1) / 2 + an * h / 2; for (const c of "IMAX") { const [w, l] = LETRAS[c]; for (const [a, b, A, B, z0, z1] of l) M.cara([-.3, y0 - (s + a) * h, 2.6 + z0 * h], [0, -(b - a) * h, 0], [0, -(A - a) * h, (z1 - z0) * h], { cl: W, x: 1 }); s += w + g; } }
    // sin letras: solo el logo, fino, uno por fachada
    if (simbolo) {                                                               // el símbolo solo, uno por fachada, sobre un paño liso que ocupa el lugar exacto de los paneles que quita
      const m = (Y1 - Y0) / 16, pr = 627 / 695, a = 7, b = 5.1, y = Y1 - 7.5 * m; M.cara([0, Y1 - 5 * m, 0], [0, -5 * m, 0], [0, 0, H + .35], { cl: CL.solido, t: .985 }); M.cara([-.06, y + a * pr / 2, 6.45 - a / 2], [0, -a * pr, 0], [0, 0, a], { cl: CL.logo, t: 0 });
      M.cara([36, Y0, 5.3], [12, 0, 0], [0, 0, H - 4.95], { cl: CL.solido, t: .985 }); M.cara([42 - b * pr / 2, Y0 - .06, 8.92 - b / 2], [b * pr, 0, 0], [0, 0, b], { cl: CL.logo, t: 0 });
    } else if (letras) { const w = 15, q = w * 132 / 372; M.cara([39.5, Y0 - .08, 6.3], [w, 0, 0], [0, 0, q], { cl: CL.logo, t: 0 }); } else { const w = 14, q = w * 132 / 372, u = 11.4, e = u * 132 / 372, m = (Y1 - Y0) / 16, y1 = Y1 - 4 * m, n = X1 / 24, x0 = 12 * n;   // cada logo va sobre un paño liso que mide paneles completos, sin puntos ni juntas que lo ensucien
      M.cara([-.04, y1, .8], [0, -7 * m, 0], [0, 0, H - .45], { cl: CL.solido, t: .95 }); M.cara([-.08, y1 - 3.5 * m + w / 2, 6.2 - q / 2], [0, -w, 0], [0, 0, q], { cl: CL.logo, t: 0 }); M.cara([x0, Y0 - .04, 5.3], [6 * n, 0, 0], [0, 0, H - 4.95], { cl: CL.solido, t: .95 }); M.cara([x0 + 3 * n - u / 2, Y0 - .08, 8.9 - e / 2], [u, 0, 0], [0, 0, e], { cl: CL.logo, t: 0 }); }
    // andenes: sello, cortina, topes, puerta de personal y marquesina
    PUERTAS.forEach((x, i) => { M.caja(x - 1.95, Y0 - .32, -.3, x + 1.95, Y0, 4.35, { t: .9, f: T }); if (!flujo || !libres.includes(i)) M.cara([x - 1.4, Y0 - .36, 0], [2.8, 0, 0], [0, 0, 3.7], { t: .04, d: [1, 7], j: .7, jt: .5, f: T }); for (const k of [-1, 1]) M.caja(x + k * 1.6 - .2, Y0 - .5, -1.15, x + k * 1.6 + .2, Y0, -.35, { t: .95 }); const u = x + 5.9; M.cara([u - .55, Y0 - .02, .02], [1.1, 0, 0], [0, 0, 2.3], { t: .85, f: T }); });
    M.caja(12.2, Y0 - 2.4, 4.85, X1 + .1, Y0, 5.2, { t: 0, f: T, g: .8, T: { t: .02, d: [20, 1], j: .7, jt: .25 } }, "tfdb");
  });
  // ---- techo: módulos, tragaluces corridos y equipos de aire
  M.con({ gr: GR.techo, e: 0 }, () => {
    M.piso(.45, Y0 + .45, X1 - .45, Y1 - .45, H, { t: .015, d: [6, 4], j: .8, jt: .3 });
    for (let i = 0; i < 6; i++) for (const [a, b] of [[Y0 + 5, Y0 + 20.5], [Y0 + 25.7, Y1 - 5]]) { const x = 6 + 12 * i; M.caja(x - .95, a, H, x + .95, b, H + .3, { t: .03, f: T, g: .7, T: { t: .52, d: [1, 8], j: 1 } }, "tfi"); }
    for (const [x, y] of [[12, Y0 + 23], [36, Y0 + 23], [60, Y0 + 23]]) { M.caja(x - 1.9, y - 1.4, H + .3, x + 1.9, y + 1.4, H + 1.9, { t: .04, f: T, g: .8, F: { d: [2, 5], j: .6, jt: .5 } }, "tfi"); for (const s of [-.85, .85]) M.cil([x + s, y, H + 1.9], [x + s, y, H + 2], .6, { t: .85 }, 14, .6, 1); }
  });
  // ---- por dentro (solo se ve donde el techo está abierto)
  M.con({ gr: GR.dentro, e: 2 }, () => {
    const r = azar(77); M.piso(.3, Y0 + .3, X1 - .3, Y1 - .3, .03, { t: .02, d: [12, 8], j: .7, jt: .16 }); M.cara([.3, Y1 - .3, 0], [X1 - .6, 0, 0], [0, 0, H], { t: .05, d: [24, 1], j: .7, jt: .25 }); M.cara([X1 - .3, Y1 - .3, 0], [0, -(Y1 - Y0 - .6), 0], [0, 0, H], { t: .05, d: [16, 1], j: .7, jt: .25 });
    const n = 10, b = 3, y0 = 27; for (const x of [6, 14.6, 23.2, 31.8, 40.4, 49, 57.6, 66.2]) {
      for (let k = 0; k <= n; k++) for (const s of [-1.2, 1.2]) M.hilo([x + s, y0 + b * k, 0], [x + s, y0 + b * k, 8.6], { g: .8 }); for (const z of [2.05, 4.2, 6.35]) for (const s of [-1.2, 1.2]) M.hilo([x + s, y0, z], [x + s, y0 + b * n, z], { g: 1 });
      for (let k = 0; k < n; k++) for (const z of [.12, 2.15, 4.3, 6.45]) if (r() > .14) { const q = r(); M.caja(x - 1.08, y0 + b * k + .22, z, x + 1.08, y0 + b * (k + 1) - .22, z + (q > .3 ? 1.6 : 1.2), { t: r() < .3 ? .72 : .05, f: T, g: .6 }, "tfi"); }
    }
    for (let i = 1; i <= 5; i++) for (const s of [-1, 1.6]) if (r() > .2) { const x = PUERTAS[i - 1] + s * 2.2; M.caja(x - .6, 17.2, .15, x + .6, 18.4, 1.5, { t: .06, f: T, g: .6 }, "tfi"); }
    for (let i = 0; i <= 6; i++) { const x = Math.min(X1 - .5, Math.max(.5, 12 * i)), m = 20, a = Y0 + .5, w = (Y1 - Y0 - 1) / m; M.hilo([x, a, H - .15], [x, Y1 - .5, H - .15], { g: 1.3 }); M.hilo([x, a, H - 1.5], [x, Y1 - .5, H - 1.5], { g: 1.1 }); for (let k = 0; k < m; k++) { M.hilo([x, a + w * k, H - 1.5], [x, a + w * (k + .5), H - .15], { g: .7 }); M.hilo([x, a + w * (k + .5), H - .15], [x, a + w * (k + 1), H - 1.5], { g: .7 }); } for (const y of [Y0 + 11.5, Y0 + 34.6]) M.caja(x - .2, y - .2, 0, x + .2, y + .2, H - 1.5, { t: .7 }, "fi"); }
  });
  // ---- oficinas de vidrio en la esquina, dos niveles
  M.con({ gr: GR.oficina }, () => {
    const a = -1.6, b = -2.4, c = 12, d = Y0 + 4, z = 8.4; for (const [p, q] of [[.3, 3.9], [4.4, z]]) { M.cara([a, b, p], [c - a, 0, 0], [0, 0, q - p], { cl: CL.vidrio, t: .34, d: [8, 1], f: T, g: 1 }); M.cara([a, d, p], [0, b - d, 0], [0, 0, q - p], { cl: CL.vidrio, t: .42, d: [12, 1], f: T, g: 1 }); M.cara([c, b, p], [0, Y0 - b, 0], [0, 0, q - p], { cl: CL.vidrio, t: .34, d: [9, 1], f: T, g: 1 }); for (let i = 0; i <= 8; i++) { const x = a + (c - a) * i / 8; M.hilo([x, b - .03, p], [x, b - .03, q], { g: 1 }); } for (let i = 0; i <= 12; i++) { const y = b + (d - b) * i / 12; M.hilo([a - .03, y, p], [a - .03, y, q], { g: 1 }); } }
    M.caja(a - .12, b - .12, 3.9, c + .06, d, 4.4, { cl: W, f: 5, g: .8 }, "tfid"); M.caja(a - .06, b - .06, 0, c + .04, d, .3, { t: .5 }, "tfid"); M.caja(a - .9, b - .9, z, c + .4, d + .3, z + .85, { cl: W, f: T, g: .9, T: { cl: 0, t: .015, d: [2, 3], j: .7, jt: .25 } }); M.caja(3, 4, z + .85, 6.4, 7, z + 2.1, { t: .04, f: T });
    for (const u of [.32, 4.42]) { M.piso(a + .1, b + .1, c - .1, d, u, { t: .06, d: [4, 5] }); M.cara([a + 4.6, d, u], [0, -14, 0], [0, 0, 3.4], { t: .16, d: [5, 1], j: .8, jt: .5 }); M.cara([a + 4.6, 3.8, u], [c - a - 4.7, 0, 0], [0, 0, 3.4], { t: .1, d: [4, 1], j: .8, jt: .5 }); for (let k = 0; k < 3; k++) { M.caja(a + 1, 1 + 5 * k, u + .7, a + 2.6, 2.6 + 5 * k, u + .8, { t: .8 }); M.caja(5.4 + 2.2 * k, -.9, u + .7, 6.9 + 2.2 * k, .2, u + .8, { t: .8 }); } }
    M.caja(2.2, b - 3.4, 3.2, 8.4, b, 3.5, { cl: W, f: T, g: .8 }, "tfidb"); for (const x of [2.6, 8]) M.cil([x, b - 3, 0], [x, b - 3, 3.2], .12, { t: .85 }, 8, .12, false);
  });
  // ---- barda de malla, caseta y plumas (las plumas se mueven aparte)
  const barda = (x0, y0, x1, y1) => { const l = Math.hypot(x1 - x0, y1 - y0), n = Math.round(l / 6); M.cara([x0, y0, .1], [x1 - x0, y1 - y0, 0], [0, 0, 2.1], { cl: CL.malla, t: .16, d: [n, 1] }); M.hilo([x0, y0, 2.2], [x1, y1, 2.2], { g: 1 }); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; M.hilo([x, y, .05], [x, y, 2.4], { g: 1.3 }); } };
  if (cerco) M.con({ gr: GR.muro }, () => { barda(-14.6, -36, 2, -36); barda(29.6, -36, 84.4, -36); barda(84.4, -36, 84.4, 62); barda(-14.6, 62, 84.4, 62); barda(-14.6, -36, -14.6, 62); });
  M.con({ gr: GR.oficina }, () => {
    const a = 3, c = 9.6, b = -36.6, d = -32.4; M.caja(a - .5, b - .5, 0, c + .5, d + .5, .18, { t: .03, f: T }); M.caja(a, b, .18, c, d, 1.15, { t: AZ }, "fid"); for (const [o, u, v, n] of [[[a, b, 1.15], [c - a, 0, 0], [0, 0, 1.75], 5], [[a, d, 1.15], [0, b - d, 0], [0, 0, 1.75], 3], [[c, b, 1.15], [0, d - b, 0], [0, 0, 1.75], 3]]) M.cara(o, u, v, { t: .45, d: [n, 1], j: 1.4, f: T }); M.caja(a - .9, b - .9, 2.9, c + .9, d + .9, 3.45, { cl: W, f: T, g: .9, T: { cl: 0, t: .02 } }); M.caja(5.2, -35.6, 3.45, 7.4, -33.6, 4.2, { t: .05, f: T });
    for (const x of [12.8, 29]) M.caja(x - .3, -36.5, 0, x + .3, -35.9, 1.15, { t: .9 });
  });
  // ---- gente, autos estacionados y tráileres en su andén
  M.con({ gr: GR.movil }, () => {
    for (const i of trailers) { const x = PUERTAS[i - 1 + (i > 0 ? 0 : 0)], zk = rampaZ(-.08), ze = -1.2, cab = Math.asin((zk - ze) / 11.2); const m = mat(x, 13.32 - 2.3, ze + .02, PI, cab); for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * 2.3; M.mete(pz.caja(i % 2 === 1), m); M.mete(pz.tractor(i === 3 ? .06 : .82), mat(x, -.18, zk + .02, PI, Math.asin((rampaZ(-4.3) - zk) / 4.14))); }
    if (autos) [0, 1, 3, 4, 6, 7, 8, 10, 12].forEach((k, i) => M.mete(pz.auto([.04, .8, .05, .32, .04, .8, .06][i % 7], i % 3 === 1), mat(-5.1, 21.15 + 3.1 * k, .03, i % 4 === 2 ? PI / 2 : -PI / 2)));
    if (gente) for (const [x, y, z, g] of gentes || [[5.4, -7, .1, .4], [6.3, -6.7, .1, 2.6], [1.2, 1.5, 4.5, 1], [9.2, 1.4, .4, 2], [33.2, -5, .02, 1], [46, -6.2, .02, 3], [58.3, -7, .02, .4], [-10.6, 30, .03, 0]]) M.mete(pz.persona(i_t(x)), mat(x, y, z, g));
  });
  M.con({ gr: GR.dentro, e: 2 }, () => { for (const [x, y, g] of [[20, 22, .3], [36.4, 21, 2], [52, 23, 1]]) M.mete(pz.persona(.9), mat(x, y, .04, g)); });
  // ---- recorrido de la carga: de la calle, por la caseta, a cada andén. b = tramo × 1000 + metros recorridos
  if (flujo && !simbolo) M.con({ gr: GR.piso }, () => {
    const raya = (p, r, s = .01) => { for (let i = 1; i < p.length; i++) { M.hilo(p[i - 1], p[i], { g: 3.2, t: 1, b: r * 1000 + s }); s += Math.hypot(...p[i].map((v, k) => v - p[i - 1][k])); } return s; }, curva = (a, b, c, d, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
    const z = (l, h = .07) => l.map(([x, y]) => [x, y, y < -39.5 ? -.06 : h]), s = raya(z([[89, -44], [70, -44], [52, -44], [38, -44], ...curva([33, -44], [23, -44], [21.5, -42], [21.5, -35], 12), [21.5, -31]]), 0);
    PUERTAS.forEach((x, i) => { const y = LIBRES.includes(i) ? 6 : -7.4, l = curva([21.5, -31], [21.5, -20], [x, -26], [x, -12], 18); for (let k = 1; k <= 6; k++) l.push([x, -12 + (y + 12) * k / 6]); raya(l.map(([X, Y]) => [X, Y, .07 + rampaZ(Y)]), i + 1, s); });
  });
  // ---- árboles: pocos y ordenados
  const T1 = (x, y, h, s, z = .1) => { const a = pz.arbol(x, y, z, h, s); gotas.push(...a.gotas); M.hilo(...a.tronco, { g: 1.6, gr: GR.sitio }); };
  if (verde) { [[-11, -32], [-3.6, -32.6], [-11, -20], [-3.8, -21.4]].forEach(([x, y], i) => T1(x, y, 5.4, i + 11)); for (let i = 0; i < 4; i++) T1(37 + 14 * i, -37.8, 4.8, i + 21); }
  return { M, gotas };
}
const i_t = (x) => (Math.round(x) % 2 ? .1 : .9);
