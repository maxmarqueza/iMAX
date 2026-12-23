// Abre los archivos de partículas (ver historia/blender/parque_web.py y parque_moviles.py)
import { RANGO } from "./vista.js";
export const IW0 = __CAPAS__ ? 1 / 560 : 1 / 1100, IW1 = __CAPAS__ ? 1 / 280 : 1 / 85, PX0 = -440, PY0 = -40;
export async function abre(ruta) { const r = await fetch(ruta); if (!r.ok) throw new Error(`${ruta}: ${r.status}`); return new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()); }
export function particulas(b) {
  const n = new DataView(b.buffer, b.byteOffset).getUint32(0, true), d = new Uint16Array(n * 4); let o = 4;
  for (let c = 0; c < 3; c++) { let v = 0; for (let i = 0; i < n; i++) { const z = b[o + i] | b[o + n + i] << 8; v = (v + (z & 1 ? -(z + 1 >> 1) : z >> 1)) & 65535; d[i * 4 + c] = v; } o += 2 * n; }
  for (let i = 0; i < n; i++) d[i * 4 + 3] = b[o + i] | b[o + n + i] << 8; return { n, d };
}
// Mapa de distancias a la mitad del tamaño de diseño: sirve para saber qué se tapa con qué y qué hay bajo el cursor. cerrado = como se ve al inicio
export function mapa(P, gordo = 1) {
  const W = (RANGO.x1 - RANGO.x0) / 2, H = (RANGO.y1 - RANGO.y0) / 2 + 1, m = new Float32Array(W * H).fill(1e4), d = P.d;
  for (let i = 0; i < P.n; i++) {
    const s = d[i * 4 + 3] >> 8, g = s & 7; if (g === 2 || g === 4 || s >> 3 === 3) continue; const w = 1 / (IW0 + (IW1 - IW0) * d[i * 4 + 2] / 4095), x = (d[i * 4] / 16 + PX0 - RANGO.x0) / 2, y = (d[i * 4 + 1] / 16 + PY0 - RANGO.y0) / 2, x0 = Math.max(0, Math.floor(x - gordo + .5)), x1 = Math.min(W - 1, Math.floor(x + gordo - .5)), y0 = Math.max(0, Math.floor(y - gordo + .5)), y1 = Math.min(H - 1, Math.floor(y + gordo - .5));
    for (let j = y0; j <= y1; j++) for (let k = x0; k <= x1; k++) { const q = j * W + k; if (w < m[q]) m[q] = w; }
  }
  return { W, H, m, en(x, y) { const i = Math.floor((x - RANGO.x0) / 2), j = Math.floor((y - RANGO.y0) / 2); let r = 1e4; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (i + a >= 0 && j + b >= 0 && i + a < W && j + b < H) r = Math.min(r, m[(j + b) * W + i + a]); return r; } };
}
export function moviles(b) {
  const l = new DataView(b.buffer, b.byteOffset).getUint32(0, true), j = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + l))), n = j.n, d = new Uint8Array(n * 16), o = 4 + l; for (let c = 0; c < 16; c++) for (let i = 0; i < n; i++) d[i * 16 + c] = b[o + c * n + i]; return { ...j, d };
}
