// El punteado y el empaque de las láminas: la misma cuenta con que se hizo la nave de la portada (tools/particulas-marino.mjs). No editar sin avisar al coordinador
export const lim = (v) => Math.min(1, Math.max(0, v)), azarDe = (q) => () => ((q = (Math.imul(q, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff), tinta = (L, [a, p, q, m]) => m * lim(1 - Math.max(0, L / a) ** p) ** q;
// reparte las partículas según cuánta tinta hay en cada lugar (difusión del error)
export function siembra(d, W, Al, azar, o = []) { let ac = azar(); for (let y = 0; y < Al; y++) for (let k = 0; k < W; k++) { const x = y & 1 ? W - 1 - k : k; ac += d[y * W + x]; if (ac >= 1) { ac -= 1; o.push(x + azar(), Math.min(Al - .01, Math.max(0, y + azar() * 6 - 3))); } } return o; }
// cada partícula se va al centro de lo que le toca: así quedan todas parejas, como en un grabado fino
// solo: da nada más esa pasada de las n (para repartirlas en ratos libres; queda idéntico a darlas de un jalón)
export function acomoda(d, W, Al, n, puntos, solo = -1) {
  const P = Float32Array.from(puntos), M = P.length / 2, L = new Int32Array(W * Al), sx = new Float64Array(M), sy = new Float64Array(M), sw = new Float64Array(M), toca = (x, y, i, j) => { const b = L[j]; if (b < 0) return; const a = L[i]; if (a === b) return; if (a < 0) { L[i] = b; return; } const bx = P[b * 2] - x - .5, by = P[b * 2 + 1] - y - .5, ax = P[a * 2] - x - .5, ay = P[a * 2 + 1] - y - .5; if (bx * bx + by * by < ax * ax + ay * ay) L[i] = b; };
  for (let v = Math.max(0, solo); v < (solo < 0 ? n : solo + 1); v++) {
    L.fill(-1); for (let k = 0; k < M; k++) L[Math.min(Al - 1, Math.max(0, P[k * 2 + 1] | 0)) * W + Math.min(W - 1, Math.max(0, P[k * 2] | 0))] = k;
    for (let y = 0; y < Al; y++) { const f = y * W; for (let x = 0; x < W; x++) { const i = f + x; if (x) toca(x, y, i, i - 1); if (y) { toca(x, y, i, i - W); if (x) toca(x, y, i, i - W - 1); if (x < W - 1) toca(x, y, i, i - W + 1); } } for (let x = W - 2; x >= 0; x--) toca(x, y, f + x, f + x + 1); }
    for (let y = Al - 1; y >= 0; y--) { const f = y * W; for (let x = W - 1; x >= 0; x--) { const i = f + x; if (x < W - 1) toca(x, y, i, i + 1); if (y < Al - 1) { toca(x, y, i, i + W); if (x) toca(x, y, i, i + W - 1); if (x < W - 1) toca(x, y, i, i + W + 1); } } for (let x = 1; x < W; x++) toca(x, y, f + x, f + x - 1); }
    sx.fill(0); sy.fill(0); sw.fill(0); for (let y = 0, i = 0; y < Al; y++) for (let x = 0; x < W; x++, i++) { const w = d[i]; if (!w) continue; const k = L[i]; if (k < 0) continue; sx[k] += w * (x + .5); sy[k] += w * (y + .5); sw[k] += w; }
    const b = v < n - 2 ? 1.4 : 1; for (let k = 0; k < M; k++) if (sw[k] > 0) { P[k * 2] += (sx[k] / sw[k] - P[k * 2]) * b; P[k * 2 + 1] += (sy[k] / sw[k] - P[k * 2 + 1]) * b; }
  }
  if (solo >= 0 && solo < n - 1) return P; const o = []; for (let k = 0; k < M; k++) if (sw[k] > 0) o.push(P[k * 2], P[k * 2 + 1]); return o;
}
// de una imagen de luz a partículas. D: tinta de cada lugar (0 a 1) · g: grueso · devuelve [x, y…] solo dentro de lo que lleva tinta
export const radio = (c, g) => (.94 + .54 * c) * g;
export function puntea(D, W, H, g, vueltas, semilla = 20261224) {
  let x0 = W, y0 = H, x1 = 0, y1 = 0; for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) if (D[i]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 < x0) return [];
  const w = x1 - x0 + 1, h = y1 - y0 + 1, d = new Float32Array(w * h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const c = D[(y + y0) * W + x + x0]; if (c) d[i] = c / (Math.PI * radio(c, g) ** 2); }
  const P = acomoda(d, w, h, vueltas, siembra(d, w, h, azarDe(semilla))); for (let i = 0; i < P.length; i += 2) { P[i] += x0; P[i + 1] += y0; } return P;
}
// orden de Morton: las vecinas quedan juntas y cada una se guarda como diferencia con la anterior, en octavos de punto
const morton = (x, y) => { let r = 0, m = 1; x |= 0; y |= 0; for (let b = 0; b < 13; b++) { r += ((x >> b) & 1) * m; m *= 2; r += ((y >> b) & 1) * m; m *= 2; } return r; };
export function empaca(P, tam) { const n = P.length / 2, id = Array.from({ length: n }, (_, i) => i), k = id.map((i) => morton(P[i * 2] / 2, P[i * 2 + 1] / 2)); id.sort((a, b) => k[a] - k[b]); const dx = new Int8Array(n), dy = new Int8Array(n), r = new Uint8Array(n), ab = []; let x = 0, y = 0; id.forEach((i, j) => { const a = Math.round(P[i * 2] * 8), b = Math.round(P[i * 2 + 1] * 8), u = a - x, v = b - y; if (Math.abs(u) > 127 || Math.abs(v) > 127) { dx[j] = -128; ab.push(a, b); } else { dx[j] = u; dy[j] = v; } x = a; y = b; r[j] = Math.min(255, Math.round(tam(P[i * 2], P[i * 2 + 1]) * 100)); }); return { n, saltos: ab.length / 2, partes: [dx, dy, r, new Uint16Array(ab)] }; }
// todo junto en un solo archivo: cabeza en JSON y luego las partes, cada una alineada a 4
export function junta(cab, partes) { const largos = partes.map((p) => p.byteLength), e = new TextEncoder().encode(JSON.stringify({ ...cab, largos })), z = 4 + Math.ceil(e.length / 4) * 4, t = largos.reduce((a, l) => a + Math.ceil(l / 4) * 4, z), b = new Uint8Array(t).fill(32, 0, z); new DataView(b.buffer).setUint32(0, z - 4, true); b.set(e, 4); let o = z; partes.forEach((p, i) => { b.set(new Uint8Array(p.buffer, p.byteOffset, p.byteLength), o); o += Math.ceil(largos[i] / 4) * 4; }); return b; }
export function separa(buf) { const n = new DataView(buf).getUint32(0, true), cab = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); let o = 4 + n; return { cab, partes: cab.largos.map((l) => { const p = [o, l]; o += Math.ceil(l / 4) * 4; return p; }) }; }
