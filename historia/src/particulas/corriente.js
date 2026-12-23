// Corrientes: los caminos por donde corren las partículas. Cada camino es una fila de puntos ya repartidos por distancia
import { X1, Y0, Y1, PR, PUERTAS, LIBRES, rampaZ } from "../reticula/nave.js";
export const PASOS = 128;
const mz = (a, b, t) => a + (b - a) * t, lim = (v) => Math.min(1, Math.max(0, v));
function reparte(p, n = PASOS) { const d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2])); const L = d[d.length - 1], o = []; let k = 0; for (let i = 0; i < n; i++) { const s = L * i / (n - 1); while (k < p.length - 2 && d[k + 1] < s) k++; const u = lim((s - d[k]) / ((d[k + 1] - d[k]) || 1)); o.push([0, 1, 2].map((j) => mz(p[k][j], p[k + 1][j], u))); } return { p: o, L }; }
const bez = (a, b, c, d, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [0, 1, 2].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]); });
// 1. La carga: de la calle, por la caseta, a cada andén y hasta los racks. La salida regresa por el otro carril
export function carga() {
  const l = []; PUERTAS.forEach((x, i) => { const y = LIBRES.includes(i) ? 7 : -7.6, z = 1.1; l.push([...[[118, -44.4, z], [70, -44.4, z], [40, -44.4, z]], ...bez([34, -44.4, z], [24, -44.4, z], [21.5, -42, z], [21.5, -34, z], 12), [21.5, -31, z], ...bez([21.5, -30, z], [21.5, -18, z], [x, -27, z], [x, -11, z], 18), ...Array.from({ length: 6 }, (_, k) => { const Y = mz(-10, y, k / 5); return [x, Y, z + rampaZ(Y)]; })]); });
  l.push([[78, -14, 1.1], ...bez([70, -12, 1.1], [40, -12, 1.1], [16.5, -10, 1.1], [16, -28, 1.1], 18), [15.6, -34, 1.1], ...bez([15.5, -38, 1.1], [15.5, -50, 1.1], [30, -50, 1.1], [46, -50, 1.1], 14), [118, -50, 1.1]]); return l.map((p) => ({ ...reparte(p), clase: 0 }));
}
// 2. La corriente: hilos que llegan por la izquierda, rodean la nave y siguen. Se calculan avanzando cada hilo en un campo de velocidad
const ruido = (p) => [Math.sin(p[1] * .052 + 1.3) + Math.sin(p[2] * .11 + p[1] * .03), Math.sin(p[2] * .09 + 2.1) + Math.sin(p[0] * .047 + p[2] * .05), Math.sin(p[0] * .061 + .7) + Math.sin(p[1] * .049 + p[0] * .021)];
const C = [X1 / 2, (Y0 - 4 + Y1) / 2, PR / 2], R = [X1 / 2 + 3, (Y1 - Y0 + 8) / 2 + 2, PR / 2 + 1.5];
function hueco(p) { const q = [0, 1, 2].map((i) => Math.abs(p[i] - C[i]) - R[i]), f = q.map((v) => Math.max(v, 0)), l = Math.hypot(...f); if (l < 1e-6) { return { d: Math.max(...q), n: [0, 0, 1] }; } return { d: l, n: f.map((v, i) => v / l * Math.sign(p[i] - C[i])) }; }
export const VIENTO = [.722, -.692, 0];
export function corriente(hojas) {                                             // hojas: { n hilos, ancho [a, b] de lado, z(u) altura, ini, fin }
  const l = []; hojas.forEach((h, c) => { for (let i = 0; i < h.n; i++) {
    const u = i / (h.n - 1), s = mz(h.lado[0], h.lado[1], u); let p = [C[0] + VIENTO[0] * h.ini - VIENTO[1] * s, C[1] + VIENTO[1] * h.ini + VIENTO[0] * s, h.z(u)]; const t = [p], paso = 1.5, m = Math.ceil((h.fin - h.ini) / paso); for (let k = 0; k < m; k++) {
      const { d, n } = hueco(p), a = ruido(p), k1 = h.rizo ?? .2, v = [VIENTO[0] + a[0] * k1, VIENTO[1] + a[1] * k1, a[2] * k1 * .55 + (h.z(u) - p[2]) * .012], e = Math.exp(-Math.max(0, d) / 7), q = Math.min(0, v[0] * n[0] + v[1] * n[1] + v[2] * n[2]); if (e > .02) { for (let j = 0; j < 3; j++) v[j] -= n[j] * q * e * 1.05; v[2] += e * (Math.abs(n[2]) < .5 ? .85 : .05) * (h.sube ?? 1); if (d < 1) for (let j = 0; j < 3; j++) v[j] += n[j] * .8; }
      const w = Math.hypot(...v); p = [0, 1, 2].map((j) => p[j] + v[j] / w * paso); if (p[2] < .6) p[2] = .6; t.push(p); }
    l.push({ ...reparte(t), clase: c + 1, env: Math.min(1, .06 + 5 * Math.min(u, 1 - u)) }); } }); return l;
}
