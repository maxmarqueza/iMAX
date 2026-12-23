// El patio sin avenida: los tráileres llegan por atrás de la nave, rodean la torre, pasan despacio la caseta y se acomodan de reversa; salen por el mismo acceso, cada quien por su carril (se maneja por la derecha)
// Usa la geometría de un tractor con caja de portada/maniobra.js. x = largo de la nave, y = fondo, en metros; rumbo 0 = +y y crece a la izquierda
import { rueda, marcha, DS, MUELLE } from "../portada/maniobra.js";
const PI = Math.PI, W = PI / 2, V2 = 2 * PI; export const ANDEN = [51.14, 63.14], ACCESO = { entra: 126.7, sale: 133.4, caseta: 18 };
const lugar = (R, s) => { const q = Math.min(R.n - 1.001, Math.max(0, s / DS)), i = Math.floor(q), f = q - i, m = (A) => A[i] + (A[i + 1] - A[i]) * f; return { x: m(R.X), y: m(R.Y), g: m(R.H), c: m(R.C), k: m(R.K) }; };
const vuelta = (k) => [[5, k], [W / Math.abs(k) - 5, k], [5, 0]], avance = (g, t) => rueda([0, 0, g, g], t).fin;          // un cuarto de vuelta, con el volante entrando y saliendo parejo
// reversa, escrita saliendo del andén: recto, y el tractor empuja la caja hasta quedar de frente a la puerta
const REV = [[10.5, 0], [5, -.11724], [8.25518, -.11724], [7, -.08459], [5, 0], [7.15105, 0]];
// llegada: atrás de la nave hacia la torre, baja por el acceso y entra al patio; pasa el andén, abre un poco a la izquierda y mete la trompa a la derecha
const ABRE = [[5, .053795], [4, .053795], [7, -.1], [5.459725, -.1], [5, 0]];
function entra(x) {
  const R = rueda([x, MUELLE, PI, PI], REV), q = avance(W, ABRE), yp = R.fin[1] - q[1], xs = R.fin[0] - q[0], A = vuelta(-1 / 14), B = vuelta(-1 / 12.5), a = avance(3 * W, A), b = avance(PI, B), x0 = 84, ya = 76.6;
  const L = rueda([x0, ya, 3 * W, 3 * W], [[ACCESO.entra - x0 - a[0], 0], ...A, [ya + a[1] + b[1] - yp, 0], ...B, [ACCESO.entra + b[0] - xs, 0], ...ABRE]);
  // lo que falta para empatar (milímetros) se reparte en 12 m
  const n = L.n, m = Math.round(12 / DS), v = (d) => d - V2 * Math.round(d / V2), d = [R.fin[0] - L.fin[0], R.fin[1] - L.fin[1], v(R.fin[2] - L.fin[2]), v(R.fin[3] - L.fin[3])]; for (let i = n - m; i < n; i++) { const u = (i - n + m + 1) / m, e = u * u * (3 - 2 * u); L.X[i] += d[0] * e; L.Y[i] += d[1] * e; L.H[i] += d[2] * e; L.C[i] += d[3] * e; }
  return { L, R, falta: Math.hypot(...d) };
}
function saca(x) { const A = [[9.8, 0], [5, .112], [W / .112 - 5, .112], [5, 0]], B = vuelta(1 / 12.5), C = vuelta(1 / 12.5), a = avance(PI, A), b = avance(3 * W, B), c = avance(0, C), y1 = MUELLE + a[1]; return rueda([x, MUELLE, PI, PI], [...A, [ACCESO.sale - x - a[0] - b[0], 0], ...B, [80.2 - y1 - b[1] - c[1], 0], ...C, [30, 0]]); }
const PAUSA = .7, lento = (R, desde) => (i) => (i > desde && Math.abs(R.Y[i] - ACCESO.caseta) < 5 && R.X[i] > 120 ? 3.4 : 99), viaje = (m, R) => (t) => ({ ...lugar(R, m.s(t)), s: m.s(t), v: t > 0 ? m.v(t) : 0, a: t > 0 ? m.v(t + .12) - m.v(t - .12) : 0 });
const llega = (x) => { const { L, R, falta } = entra(x), a = marcha(L, { v: 7.6, ac: 1.15, fr: 1.15, lat: 2.9, v0: 7.6, tope: lento(L, 100) }), b = marcha(R, { v: 3.9, ac: .95, fr: .75, lat: 2.4 }), T = a.dur + PAUSA, ida = viaje(a, L); return { dur: T + b.dur, falta, L, R, fin: a.L - b.L, en(t) { if (t < T - PAUSA) return ida(t); const u = t - T, s = b.L - (u > 0 ? b.s(u) : 0), p = lugar(R, s), w = Math.min(1, Math.max(0, (u + PAUSA) / PAUSA)); return { ...p, s: a.L - (u > 0 ? b.s(u) : 0), k: u < 0 ? lugar(L, 1e9).k * (1 - w) + p.k * w : p.k, v: u > 0 ? -b.v(u) : 0, a: u > 0 ? b.v(u - .12) - b.v(u + .12) : 0 }; } }; };
const sale = (x) => { const R = saca(x), m = marcha(R, { v: 7.6, ac: .95, fr: 1.2, lat: 2.7, v1: 7.6 }); return { dur: m.dur, R, en: viaje(m, R) }; };
export const E = ANDEN.map(llega), F = ANDEN.map(sale);
// horario, en segundos: llega uno al primer andén mientras el que estaba ahí ya salió; a media vuelta llega el otro. Cada tráiler descarga un buen rato antes de irse
export const CICLO = 92, HORA = { llega: [0, CICLO / 2], sale: [3, 34.5] };
export function patio(t) {
  const o = [], c = ((t % CICLO) + CICLO) % CICLO; for (const i of [0, 1]) {
    for (const k of [-1, 0, 1]) { const u = c + k * CICLO - HORA.llega[i], w = c + k * CICLO - HORA.sale[i]; if (u >= 0 && u < E[i].dur) o.push({ ...E[i].en(u), q: i, i }); if (w >= 0 && w < F[i].dur) { const p = F[i].en(w); o.push({ ...p, s: E[i].fin + p.s, q: i, i: i + 2, va: true }); } }
    // en su andén desde que llega hasta que le toca salir
    const a = HORA.llega[i] + E[i].dur, b = HORA.sale[i] + CICLO; for (const k of [-1, 0, 1, 2]) { const u = c + k * CICLO; if (u >= a && u < b) { o.push({ x: ANDEN[i], y: MUELLE, g: PI, c: PI, k: 0, v: 0, a: 0, s: E[i].fin, q: i, i: 4 + i, quieto: true }); break; } }
  } return o;
}
