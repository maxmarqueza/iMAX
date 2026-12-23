// Lo que se mueve solo, todo con el mismo reloj: un tráiler entra por la caseta y se acomoda de reversa en su andén, otro termina de descargar y sale; cortinas, plumas, montacargas, gente y el techo que se abre por módulos
import { mat } from "../reticula/modelo.js"; import { PUERTAS, Y0, rampaZ } from "../reticula/nave.js"; import { llegada, salida, SEP, EJE, MUELLE, ATRACA, SALIDA, TR } from "./maniobra.js"; import { lim, mez, suave } from "../util.js";
const PI = Math.PI, RUE = 4.75, slot = (x) => { const q = x - Math.floor(x / 12) * 12; return x > 12 && x < 72 && q > .2 && q < 6.1; }, piso = (x, y) => (y > -3.2 && slot(x) ? rampaZ(y) : y < -39.5 ? -.12 : .02), MC = [[10.3, 28, 55, 2.6, 0], [27.5, 56, 28, 2.9, .4], [44.7, 28, 55, 2.7, .7]], N = 5;
// tráileres que se quedan descargando: su sombra va en la luz fija (por eso se dibujan con visibilidad 2)
export const FIJOS = [[15.14, "caja", "tractorF"], [51.14, "caja2", "tractorB"], [63.14, "caja", "tractorF"]], VIA = [["auto", 0], ["camioneta", 44], ["auto2", 86]], LARGO = 132, orilla = (x) => lim((x + 14.5) / 6) * lim((89 - x) / 6);
// por dónde camina la gente: [de, a, metros por segundo, desfase]; nunca por donde pasan los tráileres
const PASEO = [[[-8.7, 40], [-8.7, 4], 1.25, 0], [[-3.4, -10.6], [9.6, -10.6], 1.2, .55], [[45.4, 1.2], [45.4, 12.2], 1.05, .2], [[73.6, 6], [73.6, 44], 1.3, .5]];
export function crearVida(X) {
  const S = { t: 0, r: 0, vent: [0, 0], F: X.fase(0), rutas: [-1, -1, -1] }; let cort = [1, 0], pluma = [1, 0], n = 0;
  const ruedas = (x, y, z, g, cab, k, v, ve) => { const d = Math.atan(RUE * k), c = Math.cos(cab); for (const s of [-1, 1]) { const u = s * 1.03, w = RUE * c; X.pon("llanta", mat(x + u * Math.cos(g) - w * Math.sin(g), y + u * Math.sin(g) + w * Math.cos(g), z + RUE * Math.sin(cab), g + d), v, ve); } };
  // el tractor se apoya en sus dos ejes y la caja en la quinta rueda y en sus ejes: por eso se inclinan solos en la rampa
  const trailer = (q, caja, tractor, v, sueltas) => {
    const ex = q.x + Math.sin(q.c) * SEP, ey = q.y - Math.cos(q.c) * SEP, zk = piso(q.x, q.y), ze = piso(ex, ey), zd = piso(q.x - Math.sin(q.g) * RUE, q.y + Math.cos(q.g) * RUE), cab = Math.asin(lim((zd - zk) / RUE * .5 + .5) * 2 - 1) + (q.a || 0) * .012, ve = q.v || 0; X.pon(tractor, mat(q.x, q.y, zk, q.g, cab), v, ve); if (sueltas) ruedas(q.x, q.y, zk, q.g, cab, q.k, v, ve);
    const m = mat(ex, ey, ze, q.c, Math.asin((zk - ze) / SEP)); for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * EJE; X.pon(caja, m, v, ve);
  };
  return Object.assign(S, {
    avanza(dt) {
      // el ciclo espera a que la nave esté repartida; mientras, ya corre la corriente
      S.t += dt; S.r = X.sembrada ? S.r + dt : Math.min(.85, S.r + dt); const F = S.F = X.fase(S.r), m = F.m; if (F.n !== n) { n = F.n; cort = [1, 0]; pluma = [1, 0]; }
      // el techo: una ventana de dos módulos que recorre la nave, con pausa en cada marco; se abre cuando la nave ya quedó
      const u = Math.max(0, m - 2.2), D = 6.2, k = Math.floor(u / D), f = u / D - k, lugar = (i) => { const p = N * 2 - 2, j = ((i + 2) % p + p) % p; return j < N ? j : p - j; }, q = mez(lugar(k), lugar(k + 1), suave(lim((f - .5) / .5))), ab = suave(lim((m - .6) / 2)); S.vent = ab <= 0 ? [0, 0] : [Math.max(.45, 12 * q + 12 - 12 * ab), Math.min(71.55, 12 * q + 12 + 12 * ab)];
      const sale = salida(m), va = (v, meta, s) => lim(v + (meta ? dt : -dt) / s); S.L = m > -5 ? llegada(m) : null; S.S = sale.fin ? null : sale;
      cort = [va(cort[0], m < SALIDA - 2.2, 1.6), va(cort[1], m > ATRACA + .1, .9)]; pluma = [va(pluma[0], S.L && m < 3.4, 1.1), va(pluma[1], S.S && S.S.v > .5 && S.S.y < -9 && m < 19.3, 1.2)];
      S.rutas = [S.L && S.L.tramo === 0 && m > .1 ? S.L.s : -1, S.L && S.L.tramo === 1 && m < ATRACA - .4 ? S.L.s : m > TR - .5 && m < TR ? 0 : -1, S.S && m > SALIDA - 1 ? S.S.s : -1];
    },
    pinta() {
      const { t, F, L } = S, m = F.m; X.empieza(); [27.14, 39.14].forEach((x, i) => { const e = 1 - .94 * suave(cort[i]); X.pon("cortina", [1, 0, 0, x, 0, 1, 0, Y0 - .36, 0, 0, e, 3.7 * (1 - e)]); });
      for (const [x, c, tr] of FIJOS) trailer({ x, y: MUELLE, g: PI, c: PI, k: 0 }, c, tr, 2); if (L) trailer(L, "caja", "tractor", lim((L.y + 52) / 6), true); if (S.S) trailer(S.S, "caja2", "tractor2", orilla(S.S.x), true);
      for (const [n, s0] of VIA) { const x = -18 + (t * 10.5 + s0) % LARGO, v = orilla(x); if (v > 0) X.pon(n, mat(x, -52.6, -.1, -PI / 2), v, 10.5); }
      for (const [[x0, y0], [x1, y1], v, f] of PASEO) { const l = Math.hypot(x1 - x0, y1 - y0), T = l / v + 2.4, p = (t / T + f * 2) % 2, i = p < 1, s = (p % 1) * T, u = lim(s * v / l), quieto = s * v > l, w = i ? u : 1 - u, g0 = Math.atan2(-(x1 - x0), y1 - y0) + (i ? 0 : PI), g = quieto ? g0 + PI * suave(lim((s - l / v - .9) / 1.2)) : g0, a = Math.floor(s * v / .37) % 4; X.pon(quieto ? "pasoB" : a === 0 ? "pasoA" : a === 2 ? "pasoC" : "pasoB", mat(mez(x0, x1, w), mez(y0, y1, w), y0 < -8 && x0 < 12 ? .03 : .04, g)); }
      for (const [x, a, b, v, o] of MC) { const l = Math.abs(b - a), p = ((t * v / l + o * 2) % 2 + 2) % 2, u = p < 1 ? suave(p) : 1 - suave(p - 1), g = (p < 1) === (b > a) ? 0 : PI; X.pon("montacargas", mat(x, mez(a, b, u), .04, g), x > S.vent[0] - 6 && x < S.vent[1] + 6 ? 1 : 0); }
      const pl = (k, x, d) => { const q = suave(pluma[k]) * 1.32, c = Math.cos(q), s = Math.sin(q); X.pon("pluma", [d * c, 0, -d * s, x, 0, d, 0, -36.2, s, 0, c, 1]); }; pl(0, 29, -1); pl(1, 12.8, 1); X.dibuja(S);
    },
  });
}
