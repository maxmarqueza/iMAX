// Portada de las preguntas: alguien parado frente a un terreno donde la nave todavía no existe. Lo real va sólido (la tierra, las estacas, la gente, la camioneta); lo que falta decidir, en raya fina
import { p, CL, T, SI, NO, COR, mat, azar, barra, veta, raya } from "./taller.js";
const A = -14, B = 34, D = 26, H = 9.4, V = [[0, 0], [1, 0], [1, 1], [0, 1]];
export default {
  tam: [1600, 620], densidad: 2, camara: { giro: 11, alto: 9, metros: 74, mira: [4.6, 0, 7.4] }, celular: { tam: [390, 380], camara: { metros: 41, mira: [-5.6, 0, 7.6] } }, ajustes: { suelo: false, linea: 1, borde: 0, calidad: .5 },
  dibuja(M) {
    const f = { g: 1.7, t: 1, paso: .95, lleno: .62 }, F = { g: 1, t: .62, paso: .8, lleno: .5 }, R = (a, b, o = f) => raya(M, a, b, o), vuelta = (P, o) => P.forEach((q, i) => R(q, P[(i + 1) % P.length], o));
    // el terreno en corte, con lomo suave y su línea bien marcada
    const X0 = -62, X1 = 74, Y0 = -16, n = 16, FON = -9; for (let k = 0; k < n; k++) M.cara([X0, Y0, FON * (k + 1) / n], [X1 - X0, 0, 0], [0, 0, -FON / n], { t: .3 * (1 - k / n) ** 2, f: 0 }); veta(M, "f", Y0, X0, X1, -4.4, -.5, { por: 1.3, t: .5 }); M.hilo([X0, Y0 - .02, 0], [X1, Y0 - .02, 0], { g: 1.6, t: 1 });
    for (const [z, o] of [[36, .6], [58, .42], [86, .26]]) M.cadena(Array.from({ length: 60 }, (_, i) => [X0 + 136 * i / 59, z + 2.4 * Math.sin(i * .21 + z), 0]), { g: .8, t: o });
    p.pasto(M, X0, Y0 + .2, X1, Y0 + 6, { por: .9, alto: .5, s: 4, fuera: (x, y) => x > -12 && x < 14 && y < Y0 + 5 }); p.pasto(M, X0, Y0 + 6, X1, 30, { por: .16, alto: .45, s: 7 }); for (const [x, y, h, s] of [[-30, 30, 6, 3], [-36, 40, 7, 8], [44, 30, 6.4, 5], [50, 40, 7, 2]]) p.arbol(M, x, y, { h, s });
    // la nave que todavía no es: volumen, dientes, marcos, andenes y oficinas en raya
    const w = (B - A) / 6, s = 2.8; for (const y of [0, D]) { const o = y ? F : f; R([A, y, 0], [A, y, H + s], o); R([B, y, 0], [B, y, H], o); for (let i = 0; i < 6; i++) { const a = A + w * i; R([a, y, H + s], [a + w, y, H], o); if (i) R([a, y, H], [a, y, H + s], o); } } for (let i = 0; i < 6; i++) R([A + w * i, 0, H + s], [A + w * i, D, H + s], i ? F : f); R([B, 0, H], [B, D, H]); R([A, D, 0], [B, D, 0], F);
    for (let i = 1; i < 6; i++) { R([A + w * i, 0, 0], [A + w * i, 0, H], F); R([A + w * i, D, 0], [A + w * i, D, H], { ...F, t: .3 }); }
    for (let i = 0; i < 4; i++) { const x = A + w * (i + .5); vuelta([[x - 1.8, 0, 0], [x - 1.8, 0, 4.4], [x + 1.8, 0, 4.4], [x + 1.8, 0, 0]], { ...f, paso: .7 }); } R([A + 1, -3.2, 5.2], [A + w * 4 - 1, -3.2, 5.2]); R([A + 1, 0, 5.2], [A + 1, -3.2, 5.2]); R([A + w * 4 - 1, 0, 5.2], [A + w * 4 - 1, -3.2, 5.2]);
    const o0 = A + w * 4 + .6, o1 = B; for (const z of [0, 3.6, 7]) R([o0, -6, z], [o1, -6, z], z ? f : F); for (const x of [o0, o1]) { R([x, -6, 0], [x, -6, 7]); R([x, -6, 7], [x, 0, 7]); } for (let i = 1; i < 5; i++) R([o0 + (o1 - o0) * i / 5, -6, 0], [o0 + (o1 - o0) * i / 5, -6, 7], F);
    // lo que sí hay: estacas con su hilo en las esquinas y la cal del trazo
    const E = [[A, 0], [A + w * 2, 0], [A + w * 4, 0], [o0, -6], [B, -6], [B, D], [A, D]]; for (const [x, y] of E) { M.caja(x - .12, y - .12, 0, x + .12, y + .12, 1.5, { t: .55, f: T }, "tfid"); M.cara([x + .12, y, .95], [.95, 0, 0], [0, 0, .5], { t: .9 }); } const c = [[A, 0], [o0, 0], [o0, -6], [B, -6], [B, D], [A, D]]; c.forEach((a, i) => { const b = c[(i + 1) % c.length]; M.hilo([...a, .8], [...b, .8], { g: 1, t: .9 }); M.hilo([...a, .01], [...b, .01], { g: 2.2, t: .42 }); });
    // la persona con el plano abierto, el topógrafo con su aparato y la camioneta
    const px = -20.6, py = -11.4; p.persona(M, px, py, 130); M.dentro(mat(px + .5, py + .42, 1.14, -.85), () => { M.cuatro([-.62, -.02, 0], [.62, -.02, 0], [.62, .5, .3], [-.62, .5, .3], { t: 0, f: T, g: 1.2, lt: 1 }); for (const [a, b] of [[-.4, .1], [.05, .45]]) M.hilo([a, .12, .1], [b, .12, .1], { g: .8 }); }); p.persona(M, -19.2, -10.4, 215);
    const t = [11.6, -11.4]; for (const [a, b] of [[-.75, -.4], [.75, -.4], [0, .8]]) M.hilo([t[0] + a, t[1] + b, 0], [t[0], t[1], 1.45], { g: 2, t: 1 }); M.caja(t[0] - .2, t[1] - .2, 1.45, t[0] + .2, t[1] + .2, 1.95, { t: .7, f: T }, "tfid"); M.cil([t[0] - .34, t[1], 1.72], [t[0] + .34, t[1], 1.72], .1, { t: .9 }, 10); p.persona(M, t[0] + 1.05, t[1] - .2, 90); M.hilo([t[0] - .3, t[1], 1.72], [A, 0, 1.5], { g: .7, t: .45 });
    p.auto(M, -27.6, -6.4, 80, { tinta: .72, alto: true });
  },
};
