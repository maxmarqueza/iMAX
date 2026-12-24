// Etapa 3: lo que revisa la autoridad. El volumen en su lote, con sus restricciones, su acceso, sus árboles y sus conexiones
import * as o from "./obra.js"; import * as e from "./etapas-modelo.js"; const z = o.loma, C = () => 0;
export default { tam: [820, 425], camara: e.camara, celular: e.celular, ajustes: e.ajustes, densidad: 2, dibuja(M) {
  e.predio(M, C); o.terreno(M, e.B, z, { solo: "lineas", g: .5, t: .22 }); e.linderos(M, C); e.volumen(M); const d = { g: 1, t: .85, tramo: 1.5, hueco: 1 }; o.cadenaCortada(M, [[-6, -27, .03], [70, -27, .03], [70, 38.4, .03], [-6, 38.4, .03]], d, true);
  for (let x = -9; x < 73; x += 2) M.hilo([x, -32, .02], [x + 4, -27.2, .02], { g: .5, t: .4 }); for (let y = -26; y < 36; y += 2.4) { M.hilo([-10, y, .02], [-6, y + 2.4, .02], { g: .5, t: .4 }); M.hilo([70, y, .02], [74, y + 2.4, .02], { g: .5, t: .4 }); }
  // acceso: el radio con que da vuelta un tráiler
  const giro = (cx, cy, r, a, b, q) => { const P = Array.from({ length: 19 }, (_, i) => { const g = (a + (b - a) * i / 18) * Math.PI / 180; return [cx + Math.cos(g) * r, cy + Math.sin(g) * r, .05]; }); M.cadena(P, q); return P; }; M.cara([57, -36, .025], [12, 0, 0], [0, 9, 0], { t: .3 }); giro(48, -36, 9, 0, 90, { g: 1.6, t: .95 }); giro(48, -36, 21, 6, 90, { g: 1.6, t: .95 }); for (const [r, s] of [[9, 0], [21, 0]]) M.hilo([48, -36 + r, .05], [30, -36 + r, .05], { g: 1.6, t: .95 }); for (let k = 0; k < 3; k++) M.cadena([[34 - k * 2, -23.4, .06], [32 - k * 2, -21, .06], [34 - k * 2, -18.6, .06]], { g: 1.6, t: .95 });
  for (const [i, x] of [[1, -8], [2, 2], [3, 12], [4, 22]].entries()) o.arbol(M, x[1], -29.6, { h: 5, s: i + 3 }); for (let i = 0; i < 6; i++) o.arbol(M, -8, -20 + 11 * i, { h: 5, s: i + 20 }); for (let i = 0; i < 6; i++) o.arbol(M, 72, -18 + 10.5 * i, { h: 5, s: i + 30 });
  for (const [x, y] of [[20, -2.4], [44, -2.4]]) { M.cil([x, y, 0], [x, y, .9], .2, { t: .9 }, 10, .16, 1); M.cil([x - .3, y, .6], [x + .3, y, .6], .1, { t: .9 }, 8, .1, 1); }
} };
