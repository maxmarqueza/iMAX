// Muestra: una nave como las de IMAX, con sus andenes en rampa, su patio y sus oficinas
import * as p from "../laminas/piezas.js";
const X0 = 0, X1 = 72, Y0 = 0, Y1 = 40, H = 9, AND = [22, 30, 38, 46, 54];
export default {
  tam: [1600, 940], camara: { giro: 38, alto: 25, metros: 140, mira: [17, -8, 9] },
  celular: { tam: [390, 420], camara: { metros: 92, mira: [31, 6, 4] } },
  rutas: { patio: [[-60, -26], [140, -26]] },
  moviles: { trailer: { dibuja: (M) => p.trailer(M, 0, 0, -90) } },
  dibuja(M) {
    for (const x of AND) p.anden(M, x, Y0, { abre: x === 38 ? 1 : 0 }); M.losa(-6, -34, 84, Y0, .02, { d: [15, 6], f: 15 });
    p.muro(M, "x", Y0, X0, X1, H, { cols: 8 }); p.muro(M, "y", X0, Y0, Y1, H, { cols: 5 }); p.muro(M, "y", X1, Y0, Y1, H, { v: -1 }); p.muro(M, "x", Y1, X0, X1, H, { v: -1 }); p.sierra(M, X0, Y0, X1, Y1, H, { dientes: 8 });
    p.marquesina(M, 18.5, 57.5, Y0); p.cortina(M, 63.5, Y0, { ancho: 4.4, alto: 5 }); p.oficinas(M, -3, -7, 14, 3); p.simbolo(M, "i", X0, 22, 6, 4.4);
    p.atracado(M, 22, Y0); p.atracado(M, 46, Y0, { tinta: .06, logo: false }); p.persona(M, 41, -6, 60); p.persona(M, 42, -5.6, 200); p.montacargas(M, 62, -7, 150);
    for (let i = 0; i < 5; i++) p.auto(M, 1 + 3 * i, -14, 0, { tinta: [.05, .8, .3, .06, .85][i], alto: i === 2 }); for (let i = 0; i < 6; i++) p.arbol(M, -11, -12 + 11 * i, { h: 6.4, s: i + 1 }); for (let i = 0; i < 3; i++) p.luminaria(M, 10 + 30 * i, -33, { giro: 90 }); p.pasto(M, -20, -34, -6.5, 44);
  },
};
