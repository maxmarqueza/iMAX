#!/usr/bin/env node
// El plano en líneas de la portada, para su entrada «Del plano a la nave». Uso: node tools/plano-entrada.mjs [--solo-convierte carpeta]   (antes, si cambió la escena: node tools/hornea-natural.mjs c-ancha c-alta)
// Escena y líneas a la vista: historia/blender/plano.py. Aquí se quitan las que no se alcanzan a ver, se aclaran donde se juntan muchas y a cada una se le da su turno: cuándo se traza y cuándo se borra (cuando la nave real llega a ese punto)
// Sale historia/entrada/plano-ancha.bin y plano-alta.bin: cuántas líneas (uint32) y luego, por columnas, x0 y0 dx dy (en 1/8192 del ancho de la imagen, byte bajo y byte alto por separado, cada una como diferencia con la anterior), turno, salida y tinta
import { execFileSync, spawnSync } from "node:child_process"; import { homedir, tmpdir } from "node:os"; import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib"; import { fileURLToPath } from "node:url";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..") + "/", ff = homedir() + "/.local/bin/ffmpeg", ar = process.argv.slice(2), ya = ar.includes("--solo-convierte") && ar[ar.indexOf("--solo-convierte") + 1], dir = ya || fs.mkdtempSync(path.join(tmpdir(), "plano-"));
// [empieza, según el lugar a lo largo de la nave, según la altura] de cada pieza: ejes y trama, estructura, muros, vidrio, techo, jardín, vehículos
const TURNO = { 9: [0, .10, 0], 10: [.02, .14, 0], 1: [.10, .42, .06], 2: [.22, .46, .08], 3: [.32, .46, .05], 4: [.34, .46, .06], 5: [.30, .30, .05], 6: [.50, .22, 0], 7: [.60, .30, 0], 8: [.55, .10, .16] }, TINTA = { 9: .34, 10: .62, 1: .95, 2: .72, 3: .66, 4: .95, 5: .85, 6: .62, 7: .60, 8: .70 };
// las curvas (el punto del logo, las ruedas) vienen en pedacitos: se juntan los que siguen uno del otro hasta que se alcancen a ver
function cadenas(P, e) {
  const en = new Map(), llave = (p) => Math.round(p[0] * e * 3) + "," + Math.round(p[1] * e * 3), sale = []; for (const l of P) for (const f of [l.a, l.b]) { const q = llave(f); en.has(q) ? en.get(q).push(l) : en.set(q, [l]); } const vec = (l, de) => { const [p, q] = llave(l.a) === de ? [l.a, l.b] : [l.b, l.a]; return [p, q]; };
  for (const l0 of P) { if (l0.ya) continue; l0.ya = true; let ini = l0.a, fin = l0.b, d = [fin[0] - ini[0], fin[1] - ini[1]], u = Math.hypot(...d) || 1e-9, vueltas = 0; const emite = () => { const l = Math.hypot(ini[0] - fin[0], ini[1] - fin[1]) * e; if (l > 0) sale.push({ ...l0, a: ini, b: fin, l }); };
    for (;;) { if (Math.hypot(ini[0] - fin[0], ini[1] - fin[1]) * e >= 2.3) { emite(); ini = fin; } let mejor = null, mc = .72; for (const c of en.get(llave(fin)) || []) { if (c.ya) continue; const [p, q] = vec(c, llave(fin)), v = [q[0] - p[0], q[1] - p[1]], n = Math.hypot(...v) || 1e-9, co = (v[0] * d[0] + v[1] * d[1]) / n / u; if (co > mc) { mc = co; mejor = { c, q, v, n }; } } if (!mejor || ++vueltas > 400) { emite(); break; } mejor.c.ya = true; fin = mejor.q; d = mejor.v; u = mejor.n; } }
  return sale;
}
for (const [v, PX, w, h] of [["ancha", 1483, 1728, 726], ["alta", 431, 780, 936]]) {
  const b0 = `${dir}/plano-${v}.bin`; if (!ya) { const r = spawnSync("/Applications/Blender.app/Contents/MacOS/Blender", ["-b", "--factory-startup", "-P", R + "historia/blender/plano.py", "--", "c-" + v, b0], { encoding: "utf8", maxBuffer: 1e9 }); if (!fs.existsSync(b0)) { console.log(r.stdout.slice(-3000), r.stderr.slice(-3000)); process.exit(1); } }
  const b = fs.readFileSync(b0), M = execFileSync(ff, ["-v", "error", "-nostdin", "-i", `${R}historia/natural/c-${v}-m.webp`, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1e9 }), L = [], T = [], es = PX < 800 ? 2.2 : 1;          // en celular la pantalla tiene el triple de puntos: se mide más fino
  for (let i = 0; i < b.length; i += 12) { const q = (o) => b.readUInt16LE(i + o) / 65535 * 2 - .5, l = { a: [q(0), q(2)], b: [q(4), q(6)], k: b[i + 8], u: b[i + 9] / 255, h: b[i + 10] / 255, g: b[i + 11] }; l.l = Math.hypot(l.a[0] - l.b[0], l.a[1] - l.b[1]) * PX * es; T.push(l); }
  for (const l of [...T.filter((l) => l.l >= 1.3), ...cadenas(T.filter((l) => l.l < 1.3), PX * es)]) if (l.l >= (l.k === 7 ? 2.1 : 1.3)) L.push(l);
  // cada línea se traza del piso hacia arriba o de izquierda a derecha
  for (const l of L) { const dx = l.b[0] - l.a[0], dy = l.b[1] - l.a[1]; if (Math.abs(dy) > Math.abs(dx) * 1.2 ? dy > 0 : dx < 0) [l.a, l.b] = [l.b, l.a]; }
  // cuánta línea hay en cada cuadrito de 6 puntos: donde se juntan muchas, cada una pesa menos
  const D = new Map(), pasos = (l) => Math.max(1, Math.ceil(l.l / 3)), cel = (l, t) => Math.floor((l.a[0] + (l.b[0] - l.a[0]) * t) * PX * es / 6) + "," + Math.floor((l.a[1] + (l.b[1] - l.a[1]) * t) * PX * es / 6); for (const l of L) { const n = pasos(l); for (let i = 0; i < n; i++) { const c = cel(l, (i + .5) / n); D.set(c, (D.get(c) || 0) + l.l / n); } }
  const al = M.length / 4 / w, az = (n) => { const s = Math.sin(n * 91.345 + 12.7) * 47453.5453; return s - Math.floor(s); };
  L.forEach((l, i) => {
    let d = 0; const n = pasos(l); for (let j = 0; j < n; j++) d += D.get(cel(l, (j + .5) / n)) / 36 / n; const [t0, tu, th] = TURNO[l.k]; l.t = Math.min(.96, Math.max(0, t0 + tu * l.u + th * l.h + .05 * az(i))); l.tinta = TINTA[l.k] * (l.g > 1 ? 1 : .72) * Math.min(1, (.19 / Math.max(d, .02)) ** .72);
    // la salida: el turno más tarde de la nave terminada (canal verde) alrededor de la línea; 0 = ahí solo hay campo
    let s = 0; for (const t of [.15, .5, .85]) for (const [dx, dy] of [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]]) { const x = Math.round((l.a[0] + (l.b[0] - l.a[0]) * t) * w) + dx, y = Math.round((l.a[1] + (l.b[1] - l.a[1]) * t) * w) + dy; if (x >= 0 && y >= 0 && x < w && y < al) { const g = M[(y * w + x) * 4 + 1]; if (g < 253) s = Math.max(s, g); } } l.s = l.k > 8 ? 0 : s;
  });
  const Q = (c) => Math.round(c * 8192); L.sort((a, b) => Math.floor(a.t * 24) - Math.floor(b.t * 24) || a.k - b.k || a.a[0] - b.a[0]); const n = L.length, o = Buffer.alloc(4 + n * 11); o.writeUInt32LE(n, 0); let px = 0, py = 0; const pon = (c, i, x) => { x &= 65535; o[4 + n * 2 * c + i] = x & 255; o[4 + n * (2 * c + 1) + i] = x >> 8; };
  L.forEach((l, i) => { const x = Q(l.a[0]), y = Q(l.a[1]); pon(0, i, x - px); pon(1, i, y - py); px = x; py = y; pon(2, i, Q(l.b[0]) - x); pon(3, i, Q(l.b[1]) - y); o[4 + n * 8 + i] = Math.round(l.t * 255); o[4 + n * 9 + i] = l.s; o[4 + n * 10 + i] = Math.round(Math.min(1, l.tinta) * 255); });
  fs.mkdirSync(R + "historia/entrada", { recursive: true }); fs.writeFileSync(`${R}historia/entrada/plano-${v}.bin`, o); console.log(v, "líneas", b.length / 12, "→", n, "·", Math.round(o.length / 1024), "KB, comprimido", Math.round(zlib.gzipSync(o, { level: 9 }).length / 1024), "KB");
}
