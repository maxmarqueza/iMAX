// La nave de ejemplo de /contacto/, para quien no puede ver el dibujo vivo (sin WebGL o sin JavaScript)
import * as p from "../../comun/laminas/piezas.js"; import { nave, medidasNave, PASO, FONDO } from "../plano/dibujos.js";
const m = medidasNave({ m2: 5000, andenes: 6, oficinas: 1 }), AND = Array.from({ length: m.frente }, (_, i) => ({ x: 30 + PASO * 1.5 * i, a: 1, abre: i % 5 === 3 }));
export default {
  tam: [1240, 860], camara: { giro: -39, alto: 36, metros: 150, mira: [m.L / 2, m.W / 2 - 15, 2] }, celular: { tam: [390, 264] }, ajustes: { calidad: .8 },
  dibuja(M) {
    nave(M, { ...m, H: 9, paso: m.L / m.dientes, niv: 1, patio: FONDO, andenes: AND, obra: 0, energia: 0, cerca: 0 }, 9);
    for (const i of [0, 2, 4]) p.atracado(M, AND[i].x, 0, { tinta: i === 2 ? .06 : .82, logo: false }); p.persona(M, 29, -20, 80); p.persona(M, 30.2, -20.4, 250); p.montacargas(M, 11, -5.5, 160);
    for (let i = 0; i < 4; i++) p.auto(M, m.L - m.of + 1.6 + 2.95 * i, -13.8, i % 2 ? 180 : 0, { tinta: [.05, .8, .3, .06][i] }); for (let i = 0; i < 5; i++) p.arbol(M, m.L + 8.6, m.W * (i + .7) / 5 + 1, { h: 6.2, s: i + 2 });
  },
};
