// Reparte la luz de cada cara en una sola hoja. Lo usan igual la herramienta que calcula la luz (tools/luz-reticula.mjs) y la página: el orden debe salir idéntico
import { NC, CL } from "./modelo.js";
export const AN = 1024;
const largo = (v) => Math.hypot(v[0], v[1], v[2]);
export function reparte(c, x0 = 0) {                                             // c: lista de números de las caras
  const n = c.length / NC, L = []; for (let i = 0; i < n; i++) { const q = c.slice ? c.slice(i * NC, i * NC + NC) : c.subarray(i * NC, i * NC + NC), lu = largo(q.slice(3, 6)), lv = largo(q.slice(6, 9)), cl = q[13], uno = cl === CL.libre || cl === CL.blanco || cl === CL.logo || cl === CL.solido; const f = (l) => (uno || l < 1.1 ? 1 : Math.min(420, 1 + Math.ceil(l / (l > 30 ? .42 : l > 6 ? .36 : .5)))); L.push({ i, w: f(lu), h: f(lv) }); }
  return L;
}
export function acomoda(listas) {                                                // listas: [caras cerradas, caras de adentro]
  const T = []; listas.forEach((c, k) => reparte(c).forEach((o) => T.push({ ...o, k }))); T.sort((a, b) => b.h - a.h || b.w - a.w || a.k - b.k || a.i - b.i);
  const r = listas.map((c) => new Float32Array(c.length / NC * 4)); let x = 0, y = 0, fila = 0; for (const o of T) { if (x + o.w > AN) { x = 0; y += fila; fila = 0; } r[o.k].set([x, y, o.w, o.h], o.i * 4); x += o.w; fila = Math.max(fila, o.h); }
  return { r, alto: y + fila };
}
