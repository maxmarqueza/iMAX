#!/usr/bin/env node
// Calcula la luz fija de la portada reticulada (sol y cielo de cada cara) y la guarda en historia/reticula/luz-<letra>.webp (a y b: opciones con letras; m: los acomodos, solo con logo). Uso: node tools/luz-reticula.mjs [a | b | m]
// Hay que volver a correrlo cada vez que cambie historia/src/reticula/nave.js, piezas.js o atlas.js
import { Worker, isMainThread, parentPort, workerData } from "node:worker_threads";
import { execFileSync } from "node:child_process";
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { escena, LUZ } from "../historia/src/reticula/nave.js"; import { TOMAS } from "../historia/src/reticula/tomas.js"; import { acomoda, AN } from "../historia/src/reticula/atlas.js"; import { NC, CL, GR } from "../historia/src/reticula/modelo.js";
const yo = fileURLToPath(import.meta.url), raiz = path.resolve(path.dirname(yo), ".."), letra = isMainThread ? process.argv[2] : workerData.letra;
if (isMainThread && !letra) { for (const l of new Set(Object.keys(TOMAS).map((k) => TOMAS[k].luz || k))) execFileSync(process.execPath, [yo, l], { stdio: "inherit" }); process.exit(0); }
const { M, gotas } = escena((TOMAS[letra] || Object.values(TOMAS).find((t) => t.luz === letra)).escena), { r, alto } = acomoda([M.c[0], M.c[2]]);

function arma(caras, esferas) {                                                  // árbol de cajas para lanzar rayos rápido
  const P = []; for (const q of caras) P.push({ q, t: q[13] === CL.libre ? 1 : 0 }); for (const e of esferas) P.push({ e }); const cj = (p) => { if (p.e) return [0, 1, 2].map((i) => p.e[i] - p.e[3]).concat([0, 1, 2].map((i) => p.e[i] + p.e[3])); const q = p.q, b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const [u, v] of p.t ? [[0, 0], [1, 0], [0, 1]] : [[0, 0], [1, 0], [0, 1], [1, 1]]) for (let i = 0; i < 3; i++) { const x = q[i] + q[3 + i] * u + q[6 + i] * v; b[i] = Math.min(b[i], x - 1e-4); b[3 + i] = Math.max(b[3 + i], x + 1e-4); } return b; };
  for (const p of P) { p.b = cj(p); p.c = [0, 1, 2].map((i) => (p.b[i] + p.b[3 + i]) / 2); } const nodos = [], N = (l) => { const b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const p of l) for (let i = 0; i < 3; i++) { b[i] = Math.min(b[i], p.b[i]); b[3 + i] = Math.max(b[3 + i], p.b[3 + i]); } const k = nodos.push({ b }) - 1; if (l.length <= 4) { nodos[k].l = l; return k; } const e = [0, 1, 2].sort((i, j) => (b[3 + j] - b[j]) - (b[3 + i] - b[i]))[0]; l.sort((x, y) => x.c[e] - y.c[e]); const m = l.length >> 1; nodos[k].a = N(l.slice(0, m)); nodos[k].z = N(l.slice(m)); return k; }; N(P); return nodos;
}
function toca(nodos, o, d) {
  const id = [1 / d[0], 1 / d[1], 1 / d[2]], pila = [0]; while (pila.length) {
    const n = nodos[pila.pop()], b = n.b; let t0 = 0, t1 = 1e9; for (let i = 0; i < 3; i++) { let a = (b[i] - o[i]) * id[i], z = (b[3 + i] - o[i]) * id[i]; if (a > z) { const w = a; a = z; z = w; } if (a > t0) t0 = a; if (z < t1) t1 = z; } if (t0 > t1) continue; if (!n.l) { pila.push(n.a, n.z); continue; }
    for (const p of n.l) {
      if (p.e) { const x = o[0] - p.e[0], y = o[1] - p.e[1], z = o[2] - p.e[2], B = x * d[0] + y * d[1] + z * d[2], C = x * x + y * y + z * z - p.e[3] * p.e[3]; if (C > 0 && B < 0 && B * B > C) return true; continue; }
      const q = p.q, ux = q[3], uy = q[4], uz = q[5], vx = q[6], vy = q[7], vz = q[8], hx = d[1] * vz - d[2] * vy, hy = d[2] * vx - d[0] * vz, hz = d[0] * vy - d[1] * vx, de = ux * hx + uy * hy + uz * hz; if (de > -1e-9 && de < 1e-9) continue; const f = 1 / de, sx = o[0] - q[0], sy = o[1] - q[1], sz = o[2] - q[2], u = f * (sx * hx + sy * hy + sz * hz); if (u < 0 || u > 1) continue; const qx = sy * uz - sz * uy, qy = sz * ux - sx * uz, qz = sx * uy - sy * ux, v = f * (d[0] * qx + d[1] * qy + d[2] * qz); if (v < 0 || v > 1 || (p.t && u + v > 1)) continue; if (f * (vx * qx + vy * qy + vz * qz) > .01) return true;
    }
  } return false;
}
const lista = (c) => { const l = []; for (let i = 0; i < c.length; i += NC) l.push(c.slice(i, i + NC)); return l; }, uni = (v) => { const l = Math.hypot(...v) || 1; return v.map((a) => a / l); }, cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const vdc = (i) => { let b = i; b = ((b << 16) | (b >>> 16)) >>> 0; b = (((b & 0x55555555) << 1) | ((b & 0xAAAAAAAA) >>> 1)) >>> 0; b = (((b & 0x33333333) << 2) | ((b & 0xCCCCCCCC) >>> 2)) >>> 0; b = (((b & 0x0F0F0F0F) << 4) | ((b & 0xF0F0F0F0) >>> 4)) >>> 0; b = (((b & 0x00FF00FF) << 8) | ((b & 0xFF00FF00) >>> 8)) >>> 0; return b * 2.3283064365386963e-10; };
if (isMainThread) {
  const t0 = Date.now(), n = 10, sal = Buffer.alloc(AN * alto * 3), hechos = await Promise.all(Array.from({ length: n }, (_, k) => new Promise((ok, no) => { const w = new Worker(yo, { workerData: { k, n, letra } }); w.on("message", ok); w.on("error", no); })));
  for (const h of hechos) for (let i = 0; i < h.length; i += 3) { sal[h[i] * 3] = h[i + 1]; sal[h[i] * 3 + 1] = h[i + 2]; } const car = path.join(raiz, "historia/reticula"); fs.mkdirSync(car, { recursive: true });
  execFileSync(process.env.HOME + "/.local/bin/ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${AN}x${alto}`, "-i", "-", "-c:v", "libwebp", "-lossless", "1", "-compression_level", "6", path.join(car, `luz-${letra}.webp`)], { input: sal }); console.log(`${letra}: ${AN}×${alto}, ${Math.round(fs.statSync(path.join(car, `luz-${letra}.webp`)).size / 1024)} KB, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
} else {
  const { k, n } = workerData, opaca = (q) => ![CL.vidrio, CL.malla, CL.logo].includes(q[13]), esf = gotas.filter((g) => g[4] === 0), c0 = lista(M.c[0]), c2 = lista(M.c[2]), A = [arma(c0.filter(opaca), esf), arma([...c0.filter((q) => opaca(q) && q[18] !== GR.techo), ...c2.filter(opaca)], [])], sal = [], T = uni(cruz([0, 0, 1], LUZ)), B = cruz(LUZ, T), soles = Array.from({ length: 24 }, (_, i) => { const a = i * 2.39996, q = Math.sqrt((i + .5) / 24) * .035; return uni(LUZ.map((v, j) => v + T[j] * Math.cos(a) * q + B[j] * Math.sin(a) * q)); }), ND = 96; const orilla = (u, L) => { const m = Math.min(.3, .16 / Math.hypot(...L)); return Math.min(1 - m, Math.max(m, u)); }; let v = 0;   // se mide un poco hacia adentro: la orilla no se hace sombra sola
  [c0, c2].forEach((L, e) => L.forEach((q, i) => {
    if (v++ % n !== k) return; const [x0, y0, w, h] = r[e].slice(i * 4, i * 4 + 4), U = q.slice(3, 6), V = q.slice(6, 9), N = uni(cruz(U, V)), t = uni(Math.abs(N[2]) < .9 ? cruz([0, 0, 1], N) : [1, 0, 0]), b = cruz(N, t), dirs = Array.from({ length: ND }, (_, j) => { const f = vdc(j) * 2 * Math.PI, s = (j + .5) / ND, c = Math.sqrt(1 - s), z = Math.sqrt(s); return N.map((nn, m) => nn * c + t[m] * z * Math.cos(f) + b[m] * z * Math.sin(f)); });
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const tri = q[13] === CL.libre, u = tri ? 1 / 3 : w === 1 ? .5 : orilla(x / (w - 1), U), vv = tri ? 1 / 3 : h === 1 ? .5 : orilla(y / (h - 1), V), o = [0, 1, 2].map((j) => q[j] + U[j] * u + V[j] * vv + N[j] * .03); let s = 0, c = 0; if (N[0] * LUZ[0] + N[1] * LUZ[1] + N[2] * LUZ[2] > 0) for (const d of soles) if (!toca(A[e], o, d)) s++; for (const d of dirs) if (d[2] < 0) c += .4; else if (!toca(A[e], o, d)) c++; sal.push((y0 + y) * AN + x0 + x, Math.round(255 * s / soles.length), Math.round(255 * c / ND)); }
  })); parentPort.postMessage(sal);
}
