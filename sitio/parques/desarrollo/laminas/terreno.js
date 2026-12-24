// Leer el terreno: la parcela en planta, con sus curvas de nivel, su escurrimiento, el camino, la línea de energía y su lindero medido
import * as p from "../../../comun/laminas/piezas.js"; import * as k from "../../laminas/kit.js"; import * as D from "./predio.js"; const { CL, FILO } = p, T = FILO.todo;
export default {
  tam: [980, 860], camara: { giro: 0, alto: 89.9, metros: 226, mira: [74, 52, 0] }, ajustes: { borde: 70, calidad: .4, suelo: false }, celular: { tam: [390, 420], camara: { metros: 216, mira: [74, 52, 0] }, ajustes: { borde: 26, calidad: .22 } },
  dibuja(M) {
    const fuera = (x, y) => !D.dentroDe(x, y) && x > -13; const nv = Array.from({ length: 30 }, (_, i) => -1.6 + i * .34); for (let x = 0; x < 168; x += 3) for (let y = 0; y < 108; y += 3) if (D.dentroDe(x + 1.5, y + 1.5)) M.piso(x, y, x + 3, y + 3, 0, { t: 0 });
    for (const [n, s] of D.curvas(D.loma, [-12, -60, 200, 170], 2, nv)) for (const [a, b] of s) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ad = D.dentroDe(...m), g5 = Math.round((n + 1.6) / .34) % 5 === 0; M.hilo([...a, .2], [...b, .2], ad ? { g: g5 ? 1.2 : .6, t: g5 ? .95 : .62 } : { g: .5, t: g5 ? .4 : .26 }); }
    D.LINDE.forEach((a, i) => { const b = D.LINDE[(i + 1) % D.LINDE.length]; M.hilo([...a, .5], [...b, .5], { g: 2.6, t: 1 }); M.cil([...a, 0], [...a, 2], 1.7, { t: 0, tapa: { t: 0 } }, 24, 1.7, 1); k.aro(M, ...a, 1.7, 2.1, { g: 1.2, t: 1 }, 24); k.plato(M, ...a, .6, 2.1, { t: 1 }, 14); });
    // camino al frente (a la izquierda) y acceso
    M.piso(-26, -70, -13, 180, 0, { t: .16 }); for (const x of [-26, -13]) M.hilo([x, -70, .2], [x, 180, .2], { g: 1.2, t: .95 }); k.raya(M, [-19.5, -70], [-19.5, 180], .2, { g: 1.1, t: .85 }, 5, 5); for (const y of [49, 59]) k.raya(M, [-13, y], [26, y], .3, { g: 1.2, t: .95 }, 3, 2);
    // línea de energía por el lindero de abajo y derecho de vía
    for (let x = -34; x < 200; x += 34) { M.caja(x - 1.5, -12.5, 0, x + 1.5, -9.5, 3, { t: .9 }); } M.hilo([-60, -11, 3], [210, -11, 3], { g: 1.2, t: .95 }); for (const y of [-17, -5]) k.raya(M, [-12, y], [210, y], .2, { g: .7, t: .5 }, 3, 3);
    const r = p.azar(5); for (let i = 0; i < 26; i++) { const x = 6 + r() * 156, y = 6 + r() * 96; r(); if (D.dentroDe(x, y)) k.arbolito(M, x, y, { h: 6, s: i + 40 }); } for (let i = 0; i < 16; i++) k.arbolito(M, -34 - r() * 10, -40 + i * 13, { h: 6, s: i + 80 });
  },
};
