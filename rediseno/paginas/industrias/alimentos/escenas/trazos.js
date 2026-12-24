// Ayudas para dibujar los íconos de las tres columnas en la cuadrícula de 72×72. Los pinta y los hace aparecer la plantilla (comun/industria/iconos.js).
//   export const nombre = trazo({ quieto: [celdas…], accion: t => [celdas…], ciclo: 4200, pose: .8 })
// quieto: lo que no se mueve.  accion: lo que cambia; t va de 0 a 1 y se repite cada «ciclo» milésimas.  pose: en qué punto se queda con «reducir movimiento».
// Con qué dibujar: L línea, P línea quebrada, R rectángulo, C arco, E elipse, B bloque relleno, H rayado, parte (un pedazo del trazo), mueve y recorta.
import { acota, quieto as calma } from "../../../../comun/guion/utiles.js";
export const L = (x0, y0, x1, y1) => { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const r = [], dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (;;) { r.push([x0, y0]); if (x0 === x1 && y0 === y1) return r; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } };
export const P = (...p) => p.slice(1).flatMap((q, i) => L(...p[i], ...q));
export const R = (x, y, w, h) => P([x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]);
export const C = (cx, cy, r, a = 0, b = 360) => E(cx, cy, r, r, 0, a, b);
export const E = (cx, cy, rx, ry, giro = 0, a = 0, b = 360) => { const n = Math.max(12, Math.ceil(Math.abs(b - a) / 360 * 2 * Math.PI * Math.max(rx, ry) / 1.6)), g = giro * Math.PI / 180, p = []; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * Math.PI / 180, x = Math.cos(t) * rx, y = Math.sin(t) * ry; p.push([cx + x * Math.cos(g) - y * Math.sin(g), cy + x * Math.sin(g) + y * Math.cos(g)]); } return P(...p); };
export const B = (x, y, w = 2, h = w) => { const r = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) r.push([Math.round(x) + i, Math.round(y) + j]); return r; };
export const H = (x, y, w, h, paso = 3) => { const r = []; for (let j = paso - 1; j < h; j += paso) r.push(...L(x + 2, y + j, x + w - 2, y + j)); return r; };
export const parte = (c, p) => c.slice(0, Math.round(c.length * acota(p)));
export const mueve = (c, x, y) => c.map(([a, b]) => [a + Math.round(x), b + Math.round(y)]);
export const recorta = (c, x0, y0, x1, y1) => c.filter(([a, b]) => a >= x0 && a <= x1 && b >= y0 && b <= y1);
export const tramo = (t, a, b) => acota((t - a) / (b - a));
export const suave = p => p * p * (3 - 2 * p);
export const trazo = ({ quieto = [], accion, ciclo = 4200, pose = 0, desde }) => ({ dura: ciclo / 1000, desde, dibuja(d, t) { const pinta = c => c.forEach(([x, y]) => d.punto(x, y)); quieto.forEach(pinta); accion?.(calma() ? pose : t * 1000 / ciclo % 1).forEach(pinta); } });
