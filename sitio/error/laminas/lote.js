// La 404: un lote que nadie ha trazado todavía. Los vecinos ya están en el plano; este solo tiene sus estacas, su hilo y a los topógrafos midiendo
import * as p from "../../comun/laminas/piezas.js";
const { CL, FILO } = p, T = FILO.todo, r = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const L = 62, W = 44;                                                               // el lote vacío va del 0,0 al L,W
const lomo = (x, y) => Math.sin(x * .052 + .6) * Math.cos(y * .061 - .4) + .5 * Math.sin(y * .083 + x * .031);
function curvas(M, x0, y0, x1, y1, paso = .2) {                                     // curvas de nivel dentro del lote
  const N = 72, n = Math.round(N * (y1 - y0) / (x1 - x0)), P = (i, j) => [x0 + (x1 - x0) * i / N, y0 + (y1 - y0) * j / n], G = Array.from({ length: n + 1 }, (_, j) => Array.from({ length: N + 1 }, (_, i) => lomo(...P(i, j))));
  let k = 0; for (let c = -1.6; c < 1.6; c += paso, k++) for (let j = 0; j < n; j++) for (let i = 0; i < N; i++) { const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], h = q.map(([a, b]) => G[b][a] - c), o = []; for (let e = 0; e < 4; e++) { const a = h[e], b = h[(e + 1) % 4]; if (a < 0 !== b < 0) { const t = a / (a - b), A = P(...q[e]), B = P(...q[(e + 1) % 4]); o.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, .05]); } } for (let e = 0; e + 1 < o.length; e += 2) M.hilo(o[e], o[e + 1], { g: k % 4 === 0 ? 1.2 : .7, t: k % 4 === 0 ? .8 : .5 }); }
}
const estaca = (M, x, y, h = 1.5, bandera = true) => { M.caja(x - .13, y - .13, 0, x + .13, y + .13, h, { t: 0, f: T, g: 1, D: { t: .5 }, F: { t: .1 } }, "tfid"); M.cara([x - .13, y - .14, h - .35], [.26, 0, 0], [0, 0, .35], { t: .95 }); if (bandera) { M.hilo([x, y, h], [x, y, h + 1.7], { g: 1.3, t: .95 }); M.cuatro([x, y, h + 1.7], [x, y, h + .95], [x + 1.35, y - .2, h + 1.05], [x + 1.35, y - .2, h + 1.6], { t: .9 }); } };
function vecina(M, x, y, l, w, h, s) {                                              // las naves de junto, a medias en la orilla: apenas su bulto
  p.muro(M, "x", y, x, x + l, h, { cols: Math.round(l / 9) }); p.muro(M, "y", x, y, y + w, h, { cols: Math.round(w / 10) }); p.muro(M, "y", x + l, y, y + w, h, { v: -1 }); p.muro(M, "x", y + w, x, x + l, h, { v: -1 }); p.sierra(M, x, y, x + l, y + w, h, { dientes: Math.round(l / 9) }); for (let i = 0; i < s; i++) p.cortina(M, x + 8 + 7 * i, y, { ancho: 3.4, alto: 4 });
}
export default {
  tam: [1600, 900], camara: { giro: 28, alto: 32, metros: 128, mira: [14, 21, 0] },
  celular: { tam: [390, 400], camara: { metros: 84, mira: [31, 20, 0] } }, ajustes: { borde: 60, calidad: .8 },
  dibuja(M) {
    for (const [a, b, c, d] of [[-90, -15, 160, -5]]) M.piso(a, b, c, d, .02, { t: .1, f: 5, g: .8, lt: .6 });
    for (let x = -86; x < 158; x += 9) M.piso(x, -10.2, x + 4.5, -9.9, .05, { cl: CL.blanco });
    M.piso(-90, -4.4, 160, -2.6, .16, { t: 0, d: [84, 1], j: .5, jt: .3, f: T, g: .8, lt: .7 }); M.piso(0, 0, L, W, .02, { t: 0 });
    curvas(M, .6, .6, L - .6, W - .6);
    for (const [a, b] of [[[0, 0], [L, 0]], [[L, 0], [L, W]], [[L, W], [0, W]], [[0, W], [0, 0]]]) { for (const z of [.95]) M.hilo([...a, z], [...b, z], { g: 1.1, t: .95 }); const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 10.5); for (let i = 1; i < n; i++) estaca(M, a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 1.15, false); }
    for (const x of [0, L]) for (const y of [0, W]) estaca(M, x, y, 1.9);
    const x = 25, y = 13; for (let i = 0; i < 3; i++) { const q = i * 2.094 + .5; M.hilo([x + Math.cos(q) * .85, y + Math.sin(q) * .85, 0], [x, y, 1.45], { g: 1.7, t: .95 }); } M.caja(x - .24, y - .2, 1.45, x + .24, y + .2, 1.98, { t: .9 }); M.cil([x - .42, y + .1, 1.76], [x + .42, y - .1, 1.76], .1, { t: .95 }, 8, .1, true); p.persona(M, x - .95, y + .5, -100);
    const u = 47, v = 29; p.persona(M, u + .5, v + .3, 60); M.hilo([u, v, 0], [u, v, 3.6], { g: 2, t: .95 }); for (let i = 0; i < 6; i++) M.caja(u - .1, v - .06, .6 * i, u + .1, v + .06, .6 * i + .3, { t: i % 2 ? .1 : .9 }); for (let i = 0; i < 16; i++) { const f = (k) => [x + (u - x) * k, y + (v - y) * k, 1.76 + .3 * k]; M.hilo(f(i / 16), f((i + .5) / 16), { g: .9, t: .7 }); }
    vecina(M, L + 9, 4, 54, 21, 9, 5); vecina(M, -61, 4, 50, 21, 9, 4); for (let i = 0; i < 3; i++) p.arbol(M, L + 4.6, 6 + 9 * i, { h: 5.6, s: i + 3 });
  },
};
