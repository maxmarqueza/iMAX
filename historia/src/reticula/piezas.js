// Piezas sueltas de la escena: tráiler, autos, montacargas, gente y árboles. Frente hacia +y, piso en z = 0, medidas en metros
import { modelo, CL, FILO } from "./modelo.js";
const S = CL.solido, W = CL.blanco, T = FILO.todo;
const hoja = (fn) => { const M = modelo(); fn(M); return M; };
const rueda = (M, x, y, r = .52, a = .3) => { const s = Math.sign(x); M.cil([x - s * a, y, r], [x, y, r], r, { t: .9, tapa: { t: .82 } }, 12, r, 1); M.cil([x, y, r], [x + s * .02, y, r], r * .45, { t: 0, cl: W }, 8, r * .45, 1); };

export const caja = (logo = true) => hoja((M) => {                               // caja seca: el origen es la defensa trasera
  const L = 14.6, a = 1.3, z0 = 1.12, z1 = 4.1;
  M.caja(-a, 0, z0, a, L, z1, { t: 0, x: .5, f: T, g: .8, T: { t: .02, d: [1, 6], j: .8, jt: .35 }, I: { d: [12, 1], j: .7, jt: .3 }, D: { d: [12, 1], j: .7, jt: .3 }, A: { d: [2, 1], j: .8, jt: .6 }, F: { d: [2, 1], j: .8, jt: .6 } });
  // cada costado se lee desde fuera: a la izquierda (-x) corre de adelante hacia atrás y a la derecha al revés
  for (const s of [-1, 1]) { const y0 = s < 0 ? L : 0; M.cara([s * (a + .02), y0, z0], [0, s * L, 0], [0, 0, .34], { t: .86 }); if (logo) { const w = 6.4, h = w * 132 / 372; M.cara([s * (a + .05), 7.6 - s * w / 2, 1.72], [0, s * w, 0], [0, 0, h], { cl: CL.logo, t: 1 }); } }
  M.caja(-.5, .4, .72, .5, L - .6, z0, { t: .8 }); for (const y of [1.55, 2.9]) for (const s of [-1, 1]) rueda(M, s * 1.25, y); for (const s of [-1, 1]) M.caja(s * .95 - .08, L - 4.2, .1, s * .95 + .08, L - 4, z0, { t: .8 });
  M.caja(-1.2, .02, .5, 1.2, .12, .64, { t: .85 });
});
export const tractor = (t = .8) => hoja((M) => {                                 // el origen es la quinta rueda
  M.caja(-.5, -1, .62, .5, 5.2, .95, { t: .85 }); const o = { t, f: T, g: .7, lt: .95 };
  M.caja(-1.22, 1.3, .8, 1.22, 3.5, 3.95, { ...o, F: { t: .7 } });                // dormitorio y cabina
  M.cuatro([-1.2, 3.5, 3.95], [1.2, 3.5, 3.95], [1.12, 4.15, 2.45], [-1.12, 4.15, 2.45].slice(), { t: .3, f: 0 }, [1, 0, 0]); M.cuatro([1.22, 3.5, 2.45], [1.12, 4.15, 2.45], [1.22, 3.5, 3.95], [1.22, 3.5, 3.95], o); M.cuatro([-1.12, 4.15, 2.45], [-1.22, 3.5, 2.45], [-1.22, 3.5, 3.95], [-1.22, 3.5, 3.95], o);
  M.caja(-1.0, 3.5, .8, 1.0, 5.4, 2.3, { ...o, T: { t: t * .8 } }); M.caja(-.62, 5.4, 1.0, .62, 5.46, 2.1, { t: .25, f: T, d: [6, 1], j: .8, jt: .8 }); M.caja(-1.2, 5.2, .45, 1.2, 5.62, .95, { t: .1, f: T });
  for (const s of [-1, 1]) { M.cara([s * 1.24, s < 0 ? 3.4 : 2.5, 2.5], [0, s * .9, 0], [0, 0, .95], { cl: W, f: T, g: .6 }); rueda(M, s * 1.18, 4.75); rueda(M, s * 1.22, .65); rueda(M, s * 1.22, -.65); M.cil([s * 1.12, 1.12, 1], [s * 1.12, 1.12, 4.35], .09, { t: .2 }, 6); }
});
// auto: perfil de lado [y, z] con medio ancho en cada punto
export const auto = (t = .1, alto = false) => hoja((M) => {
  const a = .9, z = alto ? .12 : 0, h = alto ? 1.72 : 1.42, b = { t, f: 0 };
  M.caja(-a, -2.2, .32 + z, a, 2.2, .86 + z, { ...b, f: T, g: .7, T: { f: 0 } });
  const p = alto ? [[-2.15, .86 + z], [-2.0, h - .02], [.35, h], [1.15, .92 + z]] : [[-1.75, .86], [-1.05, h - .04], [.25, h], [1.1, .9]], c = [a - .04, .7, .7, a - .05], q = (i, s) => [s * c[i], p[i][0], p[i][1]];
  M.cuatro(q(0, -1), q(0, 1), q(1, 1), q(1, -1), { t: .78 }); M.cuatro(q(1, -1), q(1, 1), q(2, 1), q(2, -1), { t }); M.cuatro(q(2, -1), q(2, 1), q(3, 1), q(3, -1), { t: .78 });
  for (const s of [-1, 1]) { const w = [q(0, s), q(1, s), q(2, s), q(3, s)]; if (s > 0) w.reverse(); M.cuatro(...w, { t: .72 }); M.cadena([q(0, s), q(1, s), q(2, s), q(3, s)], { g: .7 }); M.hilo([s * .8, -.35, .9 + z], [s * .71, -.35, h], { g: 1, t: t > .4 ? 1 : .2 }); }
  for (const i of [1, 2]) M.hilo(q(i, -1), q(i, 1), { g: .7 }); for (const y of [-1.35, 1.35]) for (const s of [-1, 1]) rueda(M, s * .88, y, .34, .2);
});
export const montacargas = () => hoja((M) => {
  M.caja(-.55, -1.1, .22, .55, .7, .95, { t: .75, f: T }); M.caja(-.5, -1.1, .95, .5, -.5, 1.35, { t: .85 }); for (const s of [-1, 1]) { M.cadena([[s * .5, -.9, 1.3], [s * .5, -.5, 2.15], [s * .5, .5, 2.15], [s * .5, .62, .95]], { g: 1 }); M.hilo([s * .35, .85, .1], [s * .35, .85, 2.9], { g: 1.4 }); rueda(M, s * .52, .45, .3, .18); rueda(M, s * .5, -.75, .25, .16); M.caja(s * .3 - .06, .9, .1, s * .3 + .06, 2.0, .16, { t: .9 }); }
  M.caja(-.52, -.5, 2.13, .52, .52, 2.18, { t: .2, f: T }); M.caja(-.5, .95, .18, .5, 1.95, .3, { t: .5 }); M.caja(-.46, 1, .3, .46, 1.9, 1.25, { t: .05, f: T });
});
// persona: silueta de escala, caminando, con casco blanco
export const persona = (t = .85) => hoja((M) => {
  const o = { t: .95 }, c = { t: t > .5 ? .95 : t }; for (const s of [-1, 1]) { M.cil([s * .1, s * .2, .02], [s * .09, s * .02, .5], .055, o, 6, .075, false); M.cil([s * .09, s * .02, .5], [s * .08, 0, .9], .075, o, 6, .1, false); M.caja(s * .1 - .05, s * .2 - .08, 0, s * .1 + .05, s * .2 + .17, .07, o); M.cil([s * .2, 0, 1.4], [s * .26, -s * .07, 1.12], .055, c, 6, .05, false); M.cil([s * .26, -s * .07, 1.12], [s * .24, -s * .02 + .1, .88], .05, c, 6, .035, 1); }
  M.cil([0, 0, .86], [0, 0, 1.15], .15, c, 8, .16, false); M.cil([0, 0, 1.15], [0, 0, 1.4], .16, c, 8, .2, false); M.cil([0, 0, 1.4], [0, 0, 1.49], .2, c, 8, .07, false); M.cil([0, .01, 1.48], [0, .02, 1.6], .06, o, 8, .1, false); M.cil([0, .02, 1.6], [0, .02, 1.67], .1, o, 8, .105, false); M.cil([0, .02, 1.66], [0, .02, 1.76], .13, { t: 0, cl: W }, 8, .1, false); M.cil([0, .02, 1.76], [0, .02, 1.81], .1, { t: 0, cl: W }, 8, .04, 1);
});
// árbol: copa hecha de gotas [x, y, z, radio, tinta]; primero el cuerpo blanco y encima sus puntos
export function arbol(x, y, z, h = 5, semilla = 1) {
  let s = semilla * 9301 + 49297; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280), g = [], R = h * .34, L = [[0, 0, h * .66, R]]; for (let i = 0; i < 5; i++) { const a = i * 1.257 + r(), k = R * (.5 + r() * .16); L.push([Math.cos(a) * R * .72, Math.sin(a) * R * .72, h * (.56 + r() * .22), k]); }
  for (const l of L) g.push([x + l[0], y + l[1], z + l[2], l[3], 0]);
  for (const l of L) { const n = Math.round(30 + 46 * l[3] * l[3]); for (let i = 0; i < n; i++) { const c = 1 - 2 * (i + .5) / n, q = Math.sqrt(1 - c * c), a = i * 2.39996 + r() * .3, N = [q * Math.cos(a), q * Math.sin(a), c], p = N.map((v, k) => v * l[3] * 1.01 + l[k]); if (L.some((o) => o !== l && Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]) < o[3] * .97)) continue; const luz = Math.max(0, N[0] * .62 - N[1] * .485 + N[2] * .616), e = .12 + .88 * luz; g.push([x + p[0], y + p[1], z + p[2], .035 + .085 * (1 - e), 1]); } }
  return { gotas: g, tronco: [[x, y, z], [x, y, z + h * .5]] };
}
