// El patio trabaja en un ciclo real de 68 segundos: un tráiler llega por la avenida y se acomoda de reversa en un andén mientras otro sale; después se invierten los andenes. Nadie aparece ni desaparece a la vista
// Las cuatro rutas usan la geometría de un tractor con caja (portada/maniobra.js) y se calcularon para no tocar postes, muretes ni otros tráileres
import { rueda, marcha, DS, MUELLE } from "../portada/maniobra.js";
const PI = Math.PI, V2 = 2 * PI, A2 = 27.14, A3 = 39.14, AV = 46, lugar = (R, s) => { const q = Math.min(R.n - 1.001, Math.max(0, s / DS)), i = Math.floor(q), f = q - i, m = (A) => A[i] + (A[i + 1] - A[i]) * f; return { x: m(R.X), y: m(R.Y), g: m(R.H), c: m(R.C), k: m(R.K) }; };
const calle = [[20.85881 + AV, 0], [5, .06476], [0, .06476], [5, 0], [5.64945, 0], [5, -.10809], [14.47575, -.10809], [5, 0]], fuera = [[5, -.11585], [7.13454, -.11585], [5, 0], [104, 0]];
const entra = (t) => rueda([72 + AV, -44.75107, PI / 2, PI / 2], [...calle, ...t]), saca = (x, t) => rueda([x, MUELLE, PI, PI], t);
const L3 = entra([[17.95112, 0], [5, -.08223], [21.30273, -.08223], [7, .11085], [7.45041, .11085], [5, 0]]), R3 = saca(A3, [[7, 0], [5, .11724], [8.25518, .11724], [7, .08459], [0, .08459], [5, 0], [7.15105, 0]]);
const L2 = entra([[16.05197375994986, 0], [5, -.093899655366809], [15.609092639643633, -.093899655366809], [7, .09797471500647606], [5.314635826434671, .09797471500647606], [5, 0]]), R2 = saca(A2, [[7, 0], [5, .1065627140491816], [8.674612722556581, .1065627140491816], [7, .07445841206556786], [0, .07445841206556786], [5, 0], [12.706695258968683, 0]]);
const S2 = saca(A2, [[6.44993, 0], [5, .01151], [.14562, .01151], [7, -.05996], [6.4486, -.05996], [5, 0], [.14668, 0], [5, .08353], [.33824, .08353], [5, 0], ...fuera]), S3 = saca(A3, [[4.13598714856043, 0], [5, -.10626638901388485], [7.343434015884407, -.10626638901388485], [7, .07601108251563904], [9.631664857139517, .07601108251563904], [5, 0], [9.522377337954829, 0], ...fuera]);
for (const [L, R] of [[L3, R3], [L2, R2]]) { const n = L.n, m = Math.round(12 / DS), v = (a) => a - V2 * Math.round(a / V2), d = [R.fin[0] - L.fin[0], R.fin[1] - L.fin[1], v(R.fin[2] - L.fin[2]), v(R.fin[3] - L.fin[3])]; for (let i = n - m; i < n; i++) { const u = (i - n + m + 1) / m, e = u * u * (3 - 2 * u); L.X[i] += d[0] * e; L.Y[i] += d[1] * e; L.H[i] += d[2] * e; L.C[i] += d[3] * e; } }
const PAUSA = .55, mL = (R) => marcha(R, { v: 8.2, ac: 1.3, fr: 1.35, lat: 3.3, v0: 8.2 }), mR = (R) => marcha(R, { v: 5, ac: 1.35, fr: 1.05, lat: 3.6 }), mS = (R) => marcha(R, { v: 8, ac: 1.05, fr: 1.3, lat: 2.8, v1: 8 });
// llega: por la avenida, se detiene y entra de reversa · sale: del andén a la avenida
const llega = (L, R) => { const a = mL(L), b = mR(R), T = a.dur + PAUSA; return { dur: T + b.dur, puerta: L.Y.findIndex((y, i) => i > 500 && y > -38.5) * DS, reloj: a, en(t) { if (t < T - PAUSA) { const s = a.s(t); return { ...lugar(L, s), v: a.v(t), a: a.v(t + .12) - a.v(t - .12) }; } const u = t - T, s = b.L - (u > 0 ? b.s(u) : 0), p = lugar(R, s), w = Math.min(1, Math.max(0, (u + PAUSA) / PAUSA)); return { ...p, k: u < 0 ? lugar(L, 1e9).k * (1 - w) + p.k * w : p.k, v: u > 0 ? -b.v(u) : 0, a: u > 0 ? b.v(u - .12) - b.v(u + .12) : 0 }; } }; };
const sale = (R) => { const m = mS(R); return { dur: m.dur, en: (t) => ({ ...lugar(R, m.s(t)), v: t > 0 ? m.v(t) : 0, a: t > 0 ? m.v(t + .12) - m.v(t - .12) : 0 }) }; };
const cuando = (l) => { let t = 0; while (l.reloj.s(t) < l.puerta) t += .05; return t; }, E3 = llega(L3, R3), E2 = llega(L2, R2), F2 = sale(S2), F3 = sale(S3), g3 = cuando(E3), g2 = cuando(E2);
// horario: segundos en que empieza cada viaje. P: segundos entre que uno pasa por la entrada y el otro arranca; así nunca se estorban
export const P = { sale2: 6.4, entra2: 17.6, descarga: 3.5 };
const atraca3 = E3.dur, sal3 = atraca3 + P.descarga, ini2 = sal3 + P.entra2 - g2, atraca2 = ini2 + E2.dur; export const CICLO = atraca2 + P.descarga - P.sale2 - g3;
export const VIAJES = [{ q: 0, anden: 1, ini: 0, v: E3 }, { q: 1, anden: 0, ini: g3 + P.sale2, v: F2, va: true }, { q: 0, anden: 1, ini: sal3, v: F3, va: true }, { q: 1, anden: 0, ini: ini2, v: E2 }];
// qué hay en el segundo t del ciclo: los que van en camino y los que están descargando. q: 0 tráiler con símbolo, 1 el otro
export function patio(t) {
  const o = [], c = ((t % CICLO) + CICLO) % CICLO; for (const k of [-1, 0, 1]) for (const [i, w] of VIAJES.entries()) { const u = c + k * CICLO - w.ini; if (u >= 0 && u < w.v.dur) o.push({ ...w.v.en(u), q: w.q, i }); }
  // parado en su andén desde que llega hasta que le toca salir
  const quieto = (x, q, a, b) => { for (const k of [-1, 0, 1]) { const u = c + k * CICLO; if (u >= a && u < b) o.push({ x, y: MUELLE, g: PI, c: PI, k: 0, v: 0, a: 0, q, quieto: true, u: u - a, falta: b - u }); } }; quieto(A3, 0, atraca3, sal3); quieto(A2, 1, atraca2, CICLO + VIAJES[1].ini);
  return o;
}
export const DATOS = { g3, g2, atraca3, sal3, ini2, atraca2, CICLO, dur: VIAJES.map((v) => v.v.dur) };
