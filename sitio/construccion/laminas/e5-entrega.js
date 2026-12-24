// Etapa 5: la nave operando. Mismo lugar, misma cámara
import * as o from "./obra.js"; import * as e from "./etapas-modelo.js"; const { H, D, L, B } = e, T = 15;
export default { tam: e.tam, camara: e.camara, celular: e.celular, ajustes: e.ajustes, densidad: e.densidad,
  rutas: { patio: [[-30, -25], [100, -25]] }, moviles: { trailer: { dibuja: (M) => o.trailer(M, 0, 0, -90) } },
  dibuja(M) {
    e.frente(M, { abre: [38] }); e.predio(M); M.losa(-6, -30, 71, 0, .04, { d: [14, 5], f: 15, jt: .24 }); M.losa(L, 0, 71, D + 4, .04, { d: [1, 6], f: 15, jt: .24 }); M.losa(B[0], B[1], B[2], -32, .02, { t: .03, d: [1, 1], f: 4, lt: .5 });
    e.nave(M); o.oficinas(M, -3, -6, 12, 2); o.simbolo(M, "i", 0, 18, 6.2, 4.6); o.atracado(M, 24, 0); o.atracado(M, 45, 0, { tinta: .08, logo: false }); o.atracado(M, 52, 0); o.persona(M, 40.4, -7, 60, { z: .05 }); o.persona(M, 41.4, -6.5, 210, { z: .05 }); o.montacargas(M, 59.2, -5, 160, .05); o.persona(M, 3.2, -11.4, 20, { z: .05 }); o.persona(M, 4.4, -11, 200, { z: .05 });
    for (let i = 0; i < 6; i++) { M.hilo([-4.4 + 2.9 * i, -19.6, .06], [-4.4 + 2.9 * i, -14.6, .06], { g: .9, t: .7 }); if (i < 5 && i !== 3) o.auto(M, -2.95 + 2.9 * i, -17, 0, { tinta: [.05, .82, .3, 0, .08][i], alto: i === 1 }); } o.subestacion(M, 74.6, 30); for (let i = 0; i < 3; i++) o.luminaria(M, 8 + 26 * i, -31, { giro: 90, h: 8.5 }); for (let i = 0; i < 6; i++) o.arbol(M, -10.4, -29 + 13 * i, { h: 6, s: i + 1 }); for (let i = 0; i < 5; i++) o.arbol(M, 74.6, -24 + 11 * i, { h: 5.4, s: i + 11 }); for (let i = 0; i < 7; i++) o.arbol(M, -2 + 12 * i, 41, { h: 6.4, s: i + 21 });
    o.pasto(M, B[0] + .3, -31.6, -6.6, B[3] - .3, { por: 2, alto: .5 }); o.pasto(M, 71.4, -31.6, B[2] - .3, B[3] - .3, { por: 2, alto: .5, s: 2 }); o.reja(M, -13, -32, 56, -32, { paso: 4 });
  } };
