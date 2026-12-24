// El mismo encuadre de la toma «obra-frente»: la hilera vista de frente, para que el dibujo se vuelva obra. Se hornea sin fuga, un poco más ancha que la toma, y después sitio/trabajos/ajusta.mjs la acomoda al cuadro del video
import { p, T, CL, W, H, SUBE, POSTE, ENT, PRE, cubierta, costado, hastial, frente, columna, monton, escombro, tabique, olla, ventila } from "./piezas.js";
import { lugar } from "./encuadre.js";
const PI = Math.PI;
export default {
  tam: [1124, 578], camara: { giro: 0, alto: 13, metros: 52, mira: [15.1, 0, 4.8] }, celular: { tam: [562, 289], camara: { giro: 0, alto: 13, metros: 52, mira: [15.1, 0, 4.8] } , ajustes: { calidad: .3 } },
  ajustes: { sol: { giro: 205, alto: 40 }, calidad: .5 },
  dibuja(M) {
    for (let i = -2; i < 4; i++) { const x = i * W; cubierta(M, x, { y0: -.7, y1: 4.6, ventilas: [] }); frente(M, x, { tono: i & 1 ? .16 : .26 }); costado(M, x + W, { y1: 4.4 }); hastial(M, x, 4.4, 0, { t: .55 }); M.cara([x, 4.9, H - .4], [W, 0, 0], [0, 0, SUBE + .4], { t: 0 }); M.hilo([x, 4.88, H + SUBE], [x + W, 4.88, H + SUBE], { g: .6, t: .7 }); M.caja(x + .2, .2, ENT, x + W - .2, 4.4, ENT + .2, { t: .2 }); columna(M, x + W * POSTE, 3.6, { a: .2, b: .2, h: ENT }); }
    for (const [x, y, a, h] of [[-13.5, 2.6, 1.5, .4], [-8.6, 3.4, 1.3, .3], [-1.7, 2.4, 2.4, .42], [4.4, 3.4, 1.6, .3], [9.3, 2.6, 1.4, .45], [11.6, 3.6, .9, .35], [26, 2.4, 1.2, .5], [31.5, 3.6, 1.1, .3], [36.8, 2.4, 2.4, .5]]) { M.caja(x - a, y - .7, H + .55, x + a, y + .7, H + SUBE + h, { t: .02, f: T, g: .7, F: { t: x > 20 ? .85 : .05 } }); }
    M.losa(-2 * W - 4, -1.2, 4 * W + 4, 0, .02, { t: .02, f: 1 });
    // lo que hay en la tierra, en el mismo lugar que en la toma (pixeles del cuadro de 1920 x 1080)
    const en = (px, py, fn, s = 1) => { const [x, y] = lugar(px, py); M.dentro(p.mat(x, y, 0, 0, 0, s), fn); };
    en(530, 932, () => M.dentro(p.mat(0, 0, 0, PI / 2), () => olla(M, .2, { t: .5 })), 1.2);
    en(205, 775, () => { M.caja(-1.55, -.9, .35, 1.55, .9, 2.0, { t: .02, f: T, g: .8 }); M.cara([-1.7, -1, 2], [.75, 0, .35], [0, 2, 0], { t: .02, f: T, g: .8 }); M.cara([-.95, -1, 2.35], [1.9, 0, 0], [0, 2, 0], { t: .02, f: T, g: .8 }); M.cara([.95, -1, 2.35], [.75, 0, -.35], [0, 2, 0], { t: .02, f: T, g: .8 }); for (const s of [-1, 1]) M.cil([s * .5, -.95, .22], [s * .5, -.7, .22], .22, { t: .9 }, 12); });
    en(760, 774, () => { M.cil([0, 0, 0], [0, 0, .85], .26, { t: .5 }, 12, .1, 1); M.cil([0, 0, .3], [0, 0, .5], .2, { t: 0 }, 12, .16, false); });
    en(815, 838, () => monton(M, 0, 0, 1, .95, 3)); en(935, 850, () => escombro(M, 0, 0, 1.7, 46, 4)); en(1102, 808, () => monton(M, 0, 0, 1.05, .8, 6));
    en(1187, 858, () => p.persona(M, 0, 0, 90)); en(1262, 872, () => { M.cara([-.6, 0, .1], [1.1, 0, 0], [.35, .7, 1.5], { t: .5, d: [6, 8], j: .5, jt: .7, f: T, g: 1 }); M.hilo([.5, 0, .1], [.7, 1.1, .1], { g: 1.2 }); });
    for (const [px, py, h, g] of [[1475, 880, 2.1, 14], [1578, 808, 1.5, -10], [1680, 880, 2.25, 18], [1868, 886, 2.1, 12]]) en(px, py, () => tabique(M, 0, 0, g, h), 1.12);
    en(850, 1075, () => monton(M, 0, 0, 4.6, 3, 8)); en(1530, 1040, () => escombro(M, 0, 0, 2.6, 80, 11)); en(230, 1060, () => escombro(M, 0, 0, .9, 5, 13)); en(1130, 1046, () => escombro(M, 0, 0, 1.2, 10, 15));
    { const [x, y] = lugar(130, 985), [u, v] = lugar(720, 1000); M.hilo([x, y, .05], [u, v, .05], { g: 1.2, t: .7 }); }
    for (const [x, h, s] of [[-13, 12.6, 2], [-9.6, 11, 6], [-6.6, 11.6, 3], [-3.4, 14, 4], [-.6, 13.2, 5]]) p.arbol(M, x, 14, { h: h - 3.2, s, ancho: .24 });
  },
};
