#!/usr/bin/env node
// Acomoda miles de esferas dentro de cada figura (IMAX, tráiler, llave, nave en obra) como canicas en un molde: se empujan hasta que caben sin encimarse.
// Escribe historia/esferas-d.bin (computadora) y historia/esferas-m.bin (celular). Uso: node tools/viva-figuras.mjs [d|m] [figura]
// Formato: por figura, N esferas de 12 bytes: x, y, z (Int16, 1/512 m), radio (Uint8, 1/500 m), color (Uint8, número de paleta) y cuánta luz le llega entre sus
// vecinas (4 × Uint8: dirección libre x, y, z y promedio). «node tools/viva-figuras.mjs luz» solo vuelve a calcular esa luz.
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), [cual = "", sola = ""] = process.argv.slice(2);
export const ORDEN = { d: ["imax", "trailer", "llave", "obra"], m: ["imax", "trailer", "llave", "obra"] }, N = { d: 8192, m: 4096 };
const K = { tinta: 0, azul: 1, logo: 2, amarillo: 3, ambar: 4, blanco: 5, gris: 6, goma: 7, rojo: 8, acero: 9 };
let sem = 7; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647, lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// ------------------------------------------------------------------ Distancias con signo (negativo = adentro)
const caja = (x, y, z, cx, cy, cz, a, b, c, r = 0) => { const p = Math.abs(x - cx) - a + r, q = Math.abs(y - cy) - b + r, s = Math.abs(z - cz) - c + r; return Math.hypot(Math.max(p, 0), Math.max(q, 0), Math.max(s, 0)) + Math.min(Math.max(p, q, s), 0) - r; };
const extruir = (d, w) => Math.min(Math.max(d, w), 0) + Math.hypot(Math.max(d, 0), Math.max(w, 0));
const poligono = (pts) => (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [ax, ay] = pts[i], [bx, by] = pts[j], ex = bx - ax, ey = by - ay, wx = x - ax, wy = y - ay, t = lim((wx * ex + wy * ey) / (ex * ex + ey * ey)), dx = wx - ex * t, dy = wy - ey * t; d = Math.min(d, dx * dx + dy * dy); const c1 = y >= ay, c2 = y < by, c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) s = -s; } return s * Math.sqrt(d); };
const cascara = (d, t) => Math.max(d, -d - t);
// distancia exacta a partir de una imagen en blanco y negro
function edt(f, w, h) {
  const d1 = (g, n) => { const v = new Int32Array(n), z = new Float64Array(n + 1), o = new Float64Array(n); let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let q = 1; q < n; q++) { let s; do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const r = v[k]; o[q] = (q - r) * (q - r) + g[r]; } return o; };
  const o = Float64Array.from(f), c = new Float64Array(h); for (let x = 0; x < w; x++) { for (let y = 0; y < h; y++) c[y] = o[y * w + x]; const r = d1(c, h); for (let y = 0; y < h; y++) o[y * w + x] = r[y]; } for (let y = 0; y < h; y++) o.set(d1(o.slice(y * w, y * w + w), w), y * w); return o;
}
// Las letras se dibujan una sola vez con la tipografía del sitio y se comparten entre procesos
const LADO = { d: { ancho: 1.2, espacio: 0.09, peso: 800 }, m: { ancho: 1.42, espacio: 0.11, peso: 720 } };   // letrero del tráiler: en celular va más ancho porque el costado se ve más de lado
const PIDE = [[["IMAX"], {}], [["IM", "AX"], { entre: 0.13, ancho: 0.95 }], [["IMAX"], LADO.d], [["IMAX"], LADO.m]], moldes = path.join(raiz, "historia/.esferas-letras.tmp"), nombre = (l, o) => JSON.stringify([l, o]);
async function dibujarLetras() {
  const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true }); let p = null;
  for (let i = 0; i < 4 && !p; i++) { const q = await b.newPage(); try { await q.goto("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&display=swap", { timeout: 8000 }); await q.setContent(`<style>${await q.evaluate(() => document.body.innerText)}</style><p style="font:900 40px Archivo">IMAX</p>`, { timeout: 8000 }); await q.waitForFunction(() => document.fonts.status === "loaded" && document.fonts.check("900 100px Archivo") && [...document.fonts].some((f) => f.status === "loaded"), null, { timeout: 9000 }); p = q; } catch (e) { console.log("la tipografía no bajó, otra vez…", String(e).slice(0, 90)); await q.close(); } }
  if (!p) throw new Error("no se pudo cargar la tipografía Archivo"); const o = {};
  for (const [lineas, op] of PIDE) o[nombre(lineas, op)] = await p.evaluate(({ lineas, px, ancho, espacio, estira, entre, peso }) => {
    const c = document.createElement("canvas"), g = c.getContext("2d"), f = () => { g.fontStretch = estira; g.font = `${peso} ${px * 1.43}px Archivo`; g.letterSpacing = `${px * espacio}px`; g.textBaseline = "alphabetic"; g.textAlign = "left"; };
    f(); const W = lineas.map((t) => (g.measureText(t).width - px * espacio) * ancho), m = 24, w = Math.ceil(Math.max(...W)) + m * 2, paso = Math.round(px * (1 + entre)), h = paso * (lineas.length - 1) + px + m * 2; c.width = w; c.height = h; f(); g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.fillStyle = "#fff";
    lineas.forEach((t, i) => { g.save(); g.translate((w - W[i]) / 2, m + px + paso * i); g.scale(ancho, 1); g.fillText(t, 0, -px * 0.012); g.restore(); }); const d = g.getImageData(0, 0, w, h).data; let s = ""; for (let i = 0; i < d.length; i += 4) s += String.fromCharCode(d[i]); return { w, h, m, px, s: btoa(s) };
  }, { lineas, px: 220, ancho: 0.95, espacio: 0.05, estira: "ultra-expanded", entre: 0.12, peso: 900, ...op });
  await b.close(); fs.writeFileSync(moldes, JSON.stringify(o));
}
let LETRAS = null;
function letrero(lineas, op = {}) {
  const r = (LETRAS ||= JSON.parse(fs.readFileSync(moldes, "utf8")))[nombre(lineas, op)], px = r.px;
  const { w, h, m } = r, a = Buffer.from(r.s, "base64"), de = new Float64Array(w * h), fu = new Float64Array(w * h); for (let i = 0; i < w * h; i++) { de[i] = a[i] > 127 ? 1e12 : 0; fu[i] = a[i] > 127 ? 0 : 1e12; }
  const D = edt(de, w, h), F = edt(fu, w, h), S = new Float32Array(w * h); for (let i = 0; i < w * h; i++) S[i] = Math.sqrt(F[i]) - Math.sqrt(D[i]);
  // x centrada, y desde la base; ambas en altos de letra
  return { alto: (h - 2 * m) / px, ancho: (w - 2 * m) / px, d(x, y) { const u = lim(x * px + w / 2 - 0.5, 0, w - 1.001), v = lim(h - m - y * px - 0.5, 0, h - 1.001), i = Math.floor(u), j = Math.floor(v), fx = u - i, fy = v - j, k = j * w + i; return ((S[k] * (1 - fx) + S[k + 1] * fx) * (1 - fy) + (S[k + w] * (1 - fx) + S[k + w + 1] * fx) * fy) / px; } };
}

// ------------------------------------------------------------------ Acomodo: crecen y se empujan hasta llenar el molde
function empacar({ sdf, lim3, n, dens = 0.60, var_ = [0.62, 1.28], sesgo = 1.6, iter = 420 }) {
  const [x0, y0, z0, x1, y1, z1] = lim3, R = new Float64Array(n), P = new Float64Array(n * 3); let dentro = 0, tot = 0, k = 0; const pts = [];
  while (pts.length < n * 6) { const x = x0 + (x1 - x0) * az(), y = y0 + (y1 - y0) * az(), z = z0 + (z1 - z0) * az(); tot++; if (sdf(x, y, z) < 0) { dentro++; pts.push([x, y, z]); } if (tot > 4e7) break; }
  const V = (x1 - x0) * (y1 - y0) * (z1 - z0) * dentro / tot; let s3 = 0; for (let i = 0; i < n; i++) { R[i] = var_[0] + (var_[1] - var_[0]) * Math.pow(az(), sesgo); s3 += R[i] ** 3; } const esc = Math.cbrt(dens * V / (4.18879 * s3)); for (let i = 0; i < n; i++) R[i] *= esc;
  for (let i = 0; i < n; i++) P.set(pts[i * 6 % pts.length], i * 3);
  const rm = Math.max(...R), c = rm * 2.02, nx = Math.ceil((x1 - x0) / c) + 3, ny = Math.ceil((y1 - y0) / c) + 3, nz = Math.ceil((z1 - z0) / c) + 3, cab = new Int32Array(nx * ny * nz), sig = new Int32Array(n), e = 0.004;
  const cel = (i) => (lim(Math.floor((P[i * 3] - x0) / c) + 1, 0, nx - 1)) + nx * ((lim(Math.floor((P[i * 3 + 1] - y0) / c) + 1, 0, ny - 1)) + ny * (lim(Math.floor((P[i * 3 + 2] - z0) / c) + 1, 0, nz - 1)));
  let enc = 0;
  for (let it = 0; it < iter; it++) {
    const g = Math.min(1, 0.55 + 0.45 * it / (iter * 0.62)); cab.fill(-1); for (let i = 0; i < n; i++) { const q = cel(i); sig[i] = cab[q]; cab[q] = i; } enc = 0; const agita = it < iter * 0.6 ? 0.02 * rm * (1 - it / (iter * 0.6)) : 0;
    for (let i = 0; i < n; i++) {
      const a = i * 3; if (agita) { P[a] += (az() - 0.5) * agita; P[a + 1] += (az() - 0.5) * agita; P[a + 2] += (az() - 0.5) * agita; }
      const cx = lim(Math.floor((P[a] - x0) / c) + 1, 1, nx - 2), cy = lim(Math.floor((P[a + 1] - y0) / c) + 1, 1, ny - 2), cz = lim(Math.floor((P[a + 2] - z0) / c) + 1, 1, nz - 2);
      for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (let w = -1; w < 2; w++) for (let j = cab[cx + w + nx * (cy + v + ny * (cz + u))]; j >= 0; j = sig[j]) {
        if (j <= i) continue; const b = j * 3, dx = P[a] - P[b], dy = P[a + 1] - P[b + 1], dz = P[a + 2] - P[b + 2], d2 = dx * dx + dy * dy + dz * dz, rr = (R[i] + R[j]) * g; if (d2 >= rr * rr) continue;
        const d = Math.sqrt(d2) || 1e-6, m = (rr - d) / d * 0.5; enc += (rr - d) / rr; P[a] += dx * m; P[a + 1] += dy * m; P[a + 2] += dz * m; P[b] -= dx * m; P[b + 1] -= dy * m; P[b + 2] -= dz * m;
      }
    }
    for (let i = 0; i < n; i++) for (let q = 0; q < 2; q++) { const a = i * 3, x = P[a], y = P[a + 1], z = P[a + 2], d = sdf(x, y, z) + R[i] * g * 0.97; if (d <= 0) break; let gx = sdf(x + e, y, z) - sdf(x - e, y, z), gy = sdf(x, y + e, z) - sdf(x, y - e, z), gz = sdf(x, y, z + e) - sdf(x, y, z - e); const l = Math.hypot(gx, gy, gz) || 1; P[a] -= gx / l * d; P[a + 1] -= gy / l * d; P[a + 2] -= gz / l * d; }
  }
  const out = []; for (let i = 0; i < n; i++) out.push([P[i * 3], P[i * 3 + 1], P[i * 3 + 2], R[i]]); console.log(`   volumen ${V.toFixed(1)} m³ · radio medio ${(esc * (var_[0] + var_[1]) / 2).toFixed(3)} · encimado por esfera ${(enc / n).toFixed(4)}`); return out;
}
// hilera de esferas entre dos puntos
const hilera = (a, b, r, c, out) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / (r * 1.86))); for (let i = 0; i <= n; i++) { const t = i / n; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, r, c]); } };

// ------------------------------------------------------------------ Figuras. Cada una devuelve [x, y, z, radio, color]
const FIG = {
  async imax(n, m) {
    const L = m ? await letrero(["IM", "AX"], { entre: 0.13, ancho: 0.95 }) : await letrero(["IMAX"]), A = m ? 6.0 : 6.35, W = L.ancho * A / 2, H = L.alto * A, T = m ? 0.62 : 0.66;
    const e = empacar({ sdf: (x, y, z) => extruir(L.d(x / A, y / A) * A, Math.abs(z) - T), lim3: [-W, 0, -T, W, H, T], n, sesgo: 1.5 }); console.log(`   ${(W * 2).toFixed(1)} × ${H.toFixed(1)} m`);
    return e.map(([x, y, z, r]) => { const t = y / H + (az() - 0.5) * 0.42, q = az(); return [x, y, z, r, q < 0.035 ? K.amarillo : q < 0.06 ? K.blanco : t < 0.30 ? K.tinta : t < 0.68 ? K.azul : K.logo]; });
  },
  async trailer(n, m) {
    const L = await letrero(["IMAX"], m ? LADO.m : LADO.d), AL = 2.12, yl = 1.67, zl = 7.1, e = 1.24, zc = 9.4, w = 1.32, enL = (y, z) => L.d((zl - z) / AL, (y - yl) / AL) * AL;
    // letrero del costado que se ve: cuentas chicas en relieve, en una sola capa, para que IMAX se lea completo
    let tinta = 0; for (let u = -L.ancho / 2; u < L.ancho / 2; u += 0.01) for (let v = 0; v < 1; v += 0.01) if (L.d(u, v) < 0) tinta += 1e-4 * AL * AL;
    const nl = m ? 460 : 680, gl = Math.sqrt(0.80 * tinta / (nl * Math.PI)) * 1.12, W = L.ancho * AL / 2; console.log(`   letrero ${(W * 2).toFixed(1)} m de 14.2`);
    const letras = empacar({ sdf: (x, y, z) => extruir(enL(y, z), Math.abs(x - w - gl) - gl), lim3: [w, yl, zl - W, w + 2 * gl, yl + AL, zl + W], n: nl, var_: [0.88, 1.08], sesgo: 1, dens: 0.476 });
    const cab = poligono([[14.35, 0.9], [14.35, 3.62], [14.7, 4.0], [15.45, 4.02], [16.1, 3.66], [16.62, 2.42], [16.7, 0.9]]), cof = poligono([[16.5, 0.72], [16.5, 2.34], [17.45, 2.2], [18.15, 1.92], [18.4, 1.55], [18.45, 0.72]]);
    const rueda = (x, y, z, cz, cx) => extruir(Math.hypot(y - 0.53, z - cz) - 0.55, Math.abs(Math.abs(x) - cx) - 0.33), EJES = [[1.65, 0.98], [3.0, 0.98], [12.35, 0.96], [13.7, 0.96], [17.25, 1.0]];
    const partes = (x, y, z) => { const c = cascara(caja(x, y, z, 0, 2.66, 7.1, w, 1.56, 7.1, 0.06), 0.40), t = Math.min(extruir(cab(z, y), Math.abs(x) - 1.22), extruir(cof(z, y), Math.abs(x) - 0.98)), t2 = cascara(t, 0.5), b = caja(x, y, z, 0, 0.62, 18.5, 1.22, 0.27, 0.22, 0.1), f = caja(x, y, z, 0, 0.86, 9.0, 0.42, 0.24, 8.4), s = caja(Math.abs(x), y, z, 1.16, 0.74, 7.5, 0.12, 0.34, 3.0, 0.05), k = caja(Math.abs(x), y, z, 1.06, 0.72, 15.3, 0.18, 0.34, 1.0, 0.08); let r = 1e9; for (const [cz, cx] of EJES) r = Math.min(r, rueda(x, y, z, cz, cx)); return [c, t2, b, f, s, r, k]; };
    const ex = []; for (const s of [-1, 1]) { hilera([s * 1.12, 1.2, 14.08], [s * 1.12, 4.35, 14.08], 0.09, K.acero, ex); hilera([s * 1.42, 2.55, 16.35], [s * 1.42, 3.2, 16.35], 0.11, K.tinta, ex); }
    const q = empacar({ sdf: (x, y, z) => Math.min(...partes(x, y, z)), lim3: [-1.7, 0, -0.1, 1.7, 4.3, 18.8], n: n - ex.length - nl, sesgo: 1.6, dens: 0.58 });
    const out = q.map(([x, y, z, r]) => {
      const p = partes(x, y, z), i = p.indexOf(Math.min(...p)); let c = K.tinta;
      if (i === 0) { c = y < 1.52 && y > 1.2 ? K.amarillo : y > 3.95 ? K.logo : K.azul; if (c === K.azul && az() < 0.4) c = K.tinta; }
      else if (i === 1) { const vid = (z > 14.95 && z < 16.35 && y > 2.36 && y < 3.42 && Math.abs(x) > 0.95 && cab(z, y) < -0.16) || (y > 2.45 && y < 3.55 && z > 15.7 && cab(z, y) > -0.34 && Math.abs(x) < 1.02), par = z > 18.05 && y > 0.8 && y < 1.75 && Math.abs(x) < 0.62; c = vid ? K.goma : par ? K.acero : y < 1.14 ? K.tinta : az() < 0.16 ? K.ambar : K.amarillo; }
      else if (i === 2) c = Math.abs(x) > 0.72 && y > 0.6 ? K.blanco : K.acero; else if (i === 3) c = K.goma; else if (i === 4) c = az() < 0.75 ? K.tinta : K.azul; else if (i === 5) { const [cz] = EJES.reduce((a, b) => Math.abs(b[0] - z) < Math.abs(a[0] - z) ? b : a); c = Math.hypot(y - 0.53, z - cz) < 0.27 ? K.acero : K.goma; } else c = K.amarillo;
      if (i === 0 && z < 0.3 && y < 1.6 && Math.abs(x) > 0.9) c = K.rojo; return [x * e, y * e, (z - zc) * e, r * e, c];
    });
    return out.concat(ex.concat(letras.map((q) => [...q, K.blanco])).map(([x, y, z, r, c]) => [x * e, y * e, (z - zc) * e, r * e, c]));
  },
  async llave(n) {
    const cx = -7.6, cy = 3.95, hex = (x, y, r) => Math.max(Math.abs(x) * 0.8660254 + Math.abs(y) * 0.5, Math.abs(y)) - r, cu = (x, y, a, b, c, d) => { const p = Math.abs(x - a) - c, q = Math.abs(y - b) - d; return Math.hypot(Math.max(p, 0), Math.max(q, 0)) + Math.min(Math.max(p, q), 0); };
    const d2 = (x, y) => { const X = y - cy, Y = x - cx; const an = Math.max(hex(X, Y, 3.55), -hex(X, Y, 2.12)); return Math.min(an, cu(x, y, 3.6, cy, 8.0, 0.74), cu(x, y, 10.75, cy - 1.75, 0.85, 1.75), cu(x, y, 8.35, cy - 1.45, 0.66, 1.35), cu(x, y, 6.25, cy - 1.55, 0.62, 1.55)); };
    const T = 0.72, sdf = (x, y, z) => { const d = d2(x, y), w = Math.abs(z) - T, r = 0.26; return extruir(d + r, w + r) - r; };
    return empacar({ sdf, lim3: [-12, 0, -T, 12, 8, T], n, sesgo: 1.5 }).map(([x, y, z, r]) => { const q = az(), t = (y - 0.2) / 7.4; return [x, y, z, r, q < 0.03 ? K.tinta : q < 0.05 ? K.blanco : az() < 0.62 - t * 0.5 ? K.ambar : K.amarillo]; });
  },
  async obra(n, movil) {
    const x0 = -12.6, b = 5.3, nb = 4, yb = 4.35, yp = 6.7, zz = 2.5, T = 0.34, listo = 2, ex = [], X = (i) => x0 + b * i;
    // las primeras naves (dientes) van terminadas; las demás apenas tienen su estructura
    const xl = X(listo), cuerpo = poligono([[x0, 0], [xl, 0], ...Array.from({ length: listo }, (_, i) => listo - 1 - i).flatMap((i) => [[X(i + 1), yb], [X(i), yp]])]);
    // relleno oscuro detrás de la fachada y del costado: por los huequitos entre esferas se ve azul, no el fondo blanco
    { const r = 0.38, p = 0.66, z = zz - T - r - 0.04, x1 = xl - T - r - 0.04; for (let y = 0.5, j = 0; y < yp; y += p * 0.866, j++) { for (let x = x0 + T + r + 0.04 + (j % 2) * p / 2; x < x1 + 0.1; x += p) if (cuerpo(x, y) < -r - 0.16) ex.push([x, y, z, r, K.tinta]); if (y < yb - r - 0.1) for (let w = z - p + (j % 2) * p / 2; w > -zz + r + 0.1; w -= p) ex.push([x1, y, w, r, K.tinta]); } }
    // cortinas y franja: hileras parejas en relieve, para que se distingan de lejos; la pared no se repite detrás de ellas
    const qp = movil ? 0.125 : 0.102, hueco = (x, y, z) => Math.max(Math.abs(x - x0 - 1.5 - 2.4 * lim(Math.round((x - x0 - 1.5) / 2.4), 0, 3)) - 0.80, y - 2.2, zz - T - 0.05 - z);
    { const q = qp, zq = zz + q * 0.9, an = 1.76, al = 2.3; hilera([x0 + 0.1, 3.02, zz + 0.12], [xl - 0.25, 3.02, zz + 0.12], movil ? 0.17 : 0.15, K.amarillo, ex);
      for (let k = 0; k < 4; k++) { const a = x0 + 0.62 + 2.4 * k; for (const x of [a, a + an]) hilera([x, 0.32, zq], [x, al, zq], q, K.amarillo, ex); hilera([a + q * 2, al, zq], [a + an - q * 2, al, zq], q, K.amarillo, ex); const m = Math.floor((an - q * 4) / (q * 1.93)), pq = (an - q * 4) / m; for (let j = 0, y = al - q * 1.9; y > 0.26; y -= q * 1.72, j++) for (let i = 0; i <= m - (j % 2); i++) ex.push([a + q * 2 + (i + (j % 2) / 2) * pq, y, zq - 0.03, q, K.blanco]); }
      for (const [y, d, r] of [[0.26, 0.30, 0.26], [0.66, 0.42, 0.28]]) for (let x = x0 + 0.5; x < xl - 0.3; x += r * 1.75) ex.push([x, y, zz - d, r, K.tinta]); }
    // en celular hay la mitad de esferas: solo van las caras que se ven
    const pared = (x, y, z) => { const e = cascara(extruir(cuerpo(x, y), Math.abs(z) - zz), T); return Math.max(movil ? Math.min(extruir(cuerpo(x, y), Math.abs(z - zz + T / 2) - T / 2), caja(x, y, z, xl - T / 2, yb / 2, 0, T / 2, yb / 2, zz), Math.max(e, yb - 0.15 - y)) : e, -hueco(x, y, z)); };
    // firme: esferas parejas, en tresbolillo y sin huecos; bajo la parte terminada solo se asoma la orilla
    const rf = movil ? 0.205 : 0.165, pf = rf * 1.93, nz = Math.round((zz * 2 + 0.6 - rf * 2) / (pf * 0.866)), zf = (k) => -zz - 0.3 + rf + k * (zz * 2 + 0.6 - rf * 2) / nz, gr = () => (az() < 0.82 ? K.gris : K.acero);
    for (let k = 0; k <= nz; k++) for (let x = xl + 0.1 + (k % 2) * pf / 2; x < x0 + b * nb + 0.3; x += pf) ex.push([x, 0.10 + az() * 0.03, zf(k), rf, gr()]); for (let x = x0 - 0.15; x < xl; x += pf) ex.push([x, 0.10, zz + 0.3 - rf, rf, gr()]); for (let z = zz - 0.2; z > -zz - 0.2; z -= pf) ex.push([x0 - 0.17, 0.10, z, rf, gr()]);
    const COL = K.blanco; for (let i = listo; i <= nb; i++) for (const z of [-zz, zz]) { hilera([X(i), 0.4, z], [X(i), i === listo ? yb : yb, z], 0.15, K.amarillo, ex); if (i < nb) { hilera([X(i), yb, z], [X(i + 1), yb, z], 0.12, COL, ex); hilera([X(i), yb, z], [X(i), yp, z], 0.12, COL, ex); hilera([X(i), yp, z], [X(i + 1), yb, z], 0.12, COL, ex); for (let k = 1; k < 4; k++) hilera([X(i) + b * k / 4, yb, z], [X(i) + b * k / 4, yp - (yp - yb) * k / 4, z], 0.08, K.gris, ex); } }
    for (let i = listo; i < nb; i++) for (let k = 0; k <= 3; k++) { const t = k / 4, x = X(i) + b * t, y = yp - (yp - yb) * t; hilera([x, y, -zz + 0.2], [x, y, zz - 0.2], 0.09, K.gris, ex); } hilera([X(nb), yb, -zz], [X(nb), yb, zz], 0.1, COL, ex);
    // grúa torre
    const gx = 10.6, H = 9.0, w = 0.42; for (const a of [-w, w]) for (const c of [-w, w]) hilera([gx + a, 0.1, c], [gx + a, H, c], 0.1, K.amarillo, ex); for (let y = 0.2; y < H - 0.5; y += 0.98) { hilera([gx - w, y, w], [gx + w, y + 0.9, w], 0.06, K.ambar, ex); hilera([gx - w, y + 0.9, -w], [gx + w, y, -w], 0.06, K.ambar, ex); }
    hilera([gx - 13.2, H + 0.1, -0.25], [gx + 3.2, H + 0.1, -0.25], 0.1, K.amarillo, ex); hilera([gx - 13.2, H + 0.1, 0.25], [gx + 3.2, H + 0.1, 0.25], 0.1, K.amarillo, ex); hilera([gx - 12.4, H + 0.7, 0], [gx, H + 0.7, 0], 0.09, K.amarillo, ex); for (let x = gx - 12.6; x < gx - 0.8; x += 0.8) { hilera([x, H + 0.1, 0.2], [x + 0.4, H + 0.7, 0], 0.055, K.ambar, ex); hilera([x + 0.4, H + 0.7, 0], [x + 0.8, H + 0.1, 0.2], 0.055, K.ambar, ex); }
    hilera([gx, H + 0.2, 0], [gx, H + 1.75, 0], 0.12, K.amarillo, ex); hilera([gx, H + 1.7, 0], [gx - 8.6, H + 0.75, 0], 0.05, K.tinta, ex); hilera([gx, H + 1.7, 0], [gx + 2.9, H + 0.2, 0], 0.05, K.tinta, ex); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) ex.push([gx + 2.1 + i * 0.3, H - 0.25 - j * 0.3, -0.3 + k * 0.3, 0.16, K.tinta]);
    // hoja de lámina colgada del gancho
    const hx = X(2) + 2.7, hy = yp + 0.72; hilera([hx, H + 0.05, 0], [hx, hy + 0.55, 0], 0.045, K.tinta, ex); for (const s of [-1, 1]) hilera([hx, hy + 0.6, 0], [hx + s * 1.6, hy + 0.12, 0], 0.045, K.tinta, ex); for (let i = -9; i <= 9; i++) for (let k = -5; k <= 5; k++) ex.push([hx + i * 0.2, hy - i * 0.055, k * 0.2, 0.112, (i + 9) % 4 === 3 ? K.logo : K.azul]);
    console.log("   hileras", ex.length); const q = empacar({ sdf: pared, lim3: [x0 - 0.4, 0, -zz - 0.4, xl + 0.4, yp + 0.1, zz + 0.5], n: n - ex.length, sesgo: 1.5, dens: 0.60 });
    return q.map(([x, y, z, r]) => [x, y, z, r, cuerpo(x, y) > -T - 0.02 && y > 4.2 && Math.abs(z) < zz - 0.25 ? (az() < 0.85 ? K.blanco : K.gris) : y > 4.35 ? (az() < 0.6 ? K.logo : K.azul) : az() < 0.55 ? K.tinta : K.azul]).concat(ex);
  },
};
// Sin figura, arma todas a la vez (una por proceso) y junta el archivo. El orden de izquierda a derecha hace que el cambio de figura corra como ola.
const parte = (v, t) => path.join(raiz, `historia/.esferas-${v}-${t}.tmp`), final = (v) => path.join(raiz, `historia/esferas-${v}.bin`), B = 12;
// Luz entre vecinas: desde cada esfera se lanzan rayos parejos en todas direcciones; los que salen libres dan la dirección abierta y la claridad promedio.
const RAYOS = Array.from({ length: 96 }, (_, i) => { const y = 1 - (i + 0.5) / 96 * 2, q = Math.sqrt(1 - y * y), f = i * 2.399963; return [Math.cos(f) * q, y, Math.sin(f) * q]; });
function luces(e8, n) {
  const P = [], c = 0.62, T = new Map(), L = 1.7; for (let i = 0; i < n; i++) { const o = i * 8, x = e8.readInt16LE(o) / 512, y = e8.readInt16LE(o + 2) / 512, z = e8.readInt16LE(o + 4) / 512; P.push([x, y, z, e8.readUInt8(o + 6) / 500]); const k = `${Math.floor(x / c)},${Math.floor(y / c)},${Math.floor(z / c)}`; (T.get(k) || T.set(k, []).get(k)).push(i); }
  const out = Buffer.alloc(n * B), m = Math.ceil(L / c);
  for (let i = 0; i < n; i++) {
    const [x, y, z, r] = P[i], cx = Math.floor(x / c), cy = Math.floor(y / c), cz = Math.floor(z / c), V = []; for (let a = -m; a <= m; a++) for (let b = -m; b <= m; b++) for (let d = -m; d <= m; d++) for (const j of T.get(`${cx + a},${cy + b},${cz + d}`) || []) if (j !== i) { const q = P[j], ux = q[0] - x, uy = q[1] - y, uz = q[2] - z, l2 = ux * ux + uy * uy + uz * uz; if (l2 < L * L) V.push([ux, uy, uz, l2, q[3] * q[3], l2]); }
    let s0 = 0, sx = 0, sy = 0, sz = 0; for (const [a, b, d] of RAYOS) { let libre = 1; for (const q of V) { const t = q[0] * a + q[1] * b + q[2] * d; if (t > 0 && q[3] - t * t < q[4]) { const l = Math.sqrt(q[5]); libre = Math.min(libre, Math.max(0, (l - L * 0.55) / (L * 0.45))); if (!libre) break; } } s0 += libre; sx += a * libre; sy += b * libre; sz += d * libre; }
    const o = i * B, w = 2 / RAYOS.length, by = (v) => Math.round(lim(v * 0.5 / 0.75 + 0.5) * 255); e8.copy(out, o, i * 8, i * 8 + 8); out.writeUInt8(by(sx * w), o + 8); out.writeUInt8(by(sy * w), o + 9); out.writeUInt8(by(sz * w), o + 10); out.writeUInt8(Math.round(s0 / RAYOS.length * 255), o + 11);
  }
  return out;
}
const corto = (b, n) => { const l = b.length / n, o = Buffer.alloc(n * 8); for (let i = 0; i < n; i++) b.copy(o, i * 8, i * l, i * l + 8); return o; };   // quita la luz para volver a calcularla
if (process.env.PARTE) {
  const v = cual, t = sola, n = N[v], k = ORDEN[v].indexOf(t), t0 = process.cpuUsage().user; let b8;
  if (process.env.PARTE === "luz") { const f = fs.readFileSync(final(v)), l = f.length / ORDEN[v].length; b8 = corto(f.subarray(k * l, k * l + l), n); }
  else {
    sem = 7 + k; let e = await FIG[t](n, v === "m"); if (e.length !== n) throw new Error(`${t}: ${e.length} esferas, se esperaban ${n}`);
    e = e.map((q) => [q, q[0] + (az() - 0.5) * 5]).sort((a, b) => a[1] - b[1]).map((q) => q[0]); b8 = Buffer.alloc(n * 8);
    e.forEach(([x, y, z, r, c], i) => { const o = i * 8; b8.writeInt16LE(Math.round(x * 512), o); b8.writeInt16LE(Math.round(y * 512), o + 2); b8.writeInt16LE(Math.round(z * 512), o + 4); b8.writeUInt8(Math.round(lim(r * 500, 1, 255)), o + 6); b8.writeUInt8(c, o + 7); });
  }
  fs.writeFileSync(parte(v, t), luces(b8, n)); console.log(v, t, `listo, ${((process.cpuUsage().user - t0) / 1e6).toFixed(1)} s de cálculo`);
} else {
  const luz = cual === "luz", pide = ["d", "m"].filter((v) => !cual || luz || cual === v).flatMap((v) => ORDEN[v].filter((t) => !sola || sola === t).map((t) => [v, t]));
  if (!luz) await dibujarLetras();
  await Promise.all(pide.map(([v, t]) => new Promise((ok, mal) => { let o = ""; const h = spawn(process.execPath, [fileURLToPath(import.meta.url), v, t], { env: { ...process.env, PARTE: luz ? "luz" : "1" } }); h.stdout.on("data", (d) => (o += d)); h.stderr.on("data", (d) => (o += d)); h.on("close", (c) => { console.log(o.trim()); c ? mal(new Error(`${v} ${t} falló`)) : ok(); }); })));
  if (!luz) fs.unlinkSync(moldes);
  for (const v of ["d", "m"]) {
    const l = N[v] * B, f = final(v), mias = pide.filter((q) => q[0] === v); if (!mias.length) continue; const buf = fs.existsSync(f) && fs.statSync(f).size === l * ORDEN[v].length ? fs.readFileSync(f) : Buffer.alloc(l * ORDEN[v].length);
    for (const [, t] of mias) { fs.readFileSync(parte(v, t)).copy(buf, ORDEN[v].indexOf(t) * l); fs.unlinkSync(parte(v, t)); } fs.writeFileSync(f, buf); console.log(f, Math.round(buf.length / 1024) + " KB");
  }
}
