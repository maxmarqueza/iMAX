// El dibujo del menú: una nave corta de frente bajo, con un tráiler en su rampa
import * as p from "./piezas.js"; const L = 27, D = 18, H = 7.6;
export default { tam: [420, 280], camara: { giro: 24, alto: 22, metros: 49, mira: [12, -3.4, 3] }, ajustes: { suelo: false, calidad: .55, linea: 1.1 }, celular: { tam: [210, 140] },
  dibuja(M) { for (const x of [13, 21]) p.anden(M, x, 0, { abre: x === 21 ? .85 : 0 }); M.losa(-6, -21.6, 30, 0, 0, { t: .01, d: [6, 4], j: .5, jt: .2, f: 9, g: .9 }); p.muro(M, "x", 0, 0, L, H, { cols: 4 }); p.muro(M, "y", 0, 0, D, H, { cols: 3 }); p.sierra(M, 0, 0, L, D, H, { dientes: 4, sube: 2.4 }); p.simbolo(M, "f", 4.8, 0, 5, 2.8); p.atracado(M, 13, 0, { tinta: .82 }); p.persona(M, 17, -4, 160); p.auto(M, -2.4, -6, 0, { tinta: .6 }); } };
