// Íconos de las tres columnas: dibujos a línea en una cuadrícula de 72×72, sin suavizar.
// Cada uno tiene una parte quieta, que se traza sola al aparecer, y una acción corta que se repite.
//   trazos({ nombre: { quieto: [celdas, celdas…], accion: (t, D) => [celdas…], ciclo: 4200 } })   con <canvas data-trazo="nombre">
// D trae con qué dibujar: L línea, P línea quebrada, R rectángulo, C arco, E elipse, B bloque relleno, H rayado, parte (un pedazo del trazo) y sube/baja para mover.
import { $$, alVer, cuadro, acota, quieto } from "../../../../comun/guion/utiles.js";
const N = 72, DIBUJA = 1300;

const L = (x0, y0, x1, y1) => { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const r = [], dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy; for (;;) { r.push([x0, y0]); if (x0 === x1 && y0 === y1) return r; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } };
const P = (...p) => p.slice(1).flatMap((q, i) => L(...p[i], ...q));
const R = (x, y, w, h) => P([x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]);
const C = (cx, cy, r, a = 0, b = 360) => E(cx, cy, r, r, 0, a, b);
const E = (cx, cy, rx, ry, giro = 0, a = 0, b = 360) => { const n = Math.max(12, Math.ceil(Math.abs(b - a) / 360 * 2 * Math.PI * Math.max(rx, ry) / 1.6)), g = giro * Math.PI / 180, p = []; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * Math.PI / 180, x = Math.cos(t) * rx, y = Math.sin(t) * ry; p.push([cx + x * Math.cos(g) - y * Math.sin(g), cy + x * Math.sin(g) + y * Math.cos(g)]); } return P(...p); };
const B = (x, y, w = 2, h = w) => { const r = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) r.push([Math.round(x) + i, Math.round(y) + j]); return r; };
const H = (x, y, w, h, paso = 3) => { const r = []; for (let j = paso - 1; j < h; j += paso) r.push(...L(x + 2, y + j, x + w - 2, y + j)); return r; };
const parte = (c, p) => c.slice(0, Math.round(c.length * acota(p)));
const mueve = (c, x, y) => c.map(([a, b]) => [a + Math.round(x), b + Math.round(y)]);
const recorta = (c, x0, y0, x1, y1) => c.filter(([a, b]) => a >= x0 && a <= x1 && b >= y0 && b <= y1);
const tramo = (t, a, b) => acota((t - a) / (b - a)), suave = p => p * p * (3 - 2 * p);
export const D = { L, P, R, C, E, B, H, parte, mueve, recorta, tramo, suave };

export function trazos(lista) {
  for (const c of $$("canvas[data-trazo]")) {
    const d = lista[c.dataset.trazo]; if (!d) continue;
    const g = c.getContext("2d"), ciclo = d.ciclo || 4200, trazo = d.quieto.filter(q => q.length); let lado = 0, k = 1, t0 = 0, u = "", ve = false, corre = false;
    const mide = () => { const w = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1)); if (w && w !== lado) { c.width = c.height = lado = w; k = w / N; u = ""; } };
    const pinta = celdas => { g.clearRect(0, 0, lado, lado); g.fillStyle = "#0b1220"; for (const [x, y] of celdas) { if (x < 0 || y < 0 || x >= N || y >= N) continue; const a = Math.round(x * k), b = Math.round(y * k); g.fillRect(a, b, Math.round((x + 1) * k) - a, Math.round((y + 1) * k) - b); } };
    const celdas = t => {
      if (t < DIBUJA) { const p = suave(t / DIBUJA), r = []; for (const q of trazo) { const n = q.length * p, orilla = Math.min(7, q.length * .2); for (let i = 0; i < q.length && i < n + orilla; i++) if (i < n - orilla || (i * 7919 % 97) / 97 > (i - n + orilla) / (2 * orilla)) r.push(q[i]); } return r; }
      return [...trazo.flat(), ...(d.accion ? d.accion((t - DIBUJA) % ciclo / ciclo, D, Math.floor((t - DIBUJA) / ciclo)).flat() : [])];
    };
    const paso = ahora => { if (!ve) { corre = false; return false; } const v = Math.floor((ahora - t0) / 42); if (v === u) return; u = v; mide(); pinta(celdas(ahora - t0)); };
    new ResizeObserver(() => { mide(); if (quieto()) pinta(celdas(DIBUJA + ciclo * (d.fin ?? .8))); }).observe(c); if (quieto()) continue;
    alVer(c, (_, si) => { ve = si; if (si && !corre) { corre = true; t0 ||= performance.now(); cuadro(paso); } }, { umbral: .3, una: false });
  }
}
