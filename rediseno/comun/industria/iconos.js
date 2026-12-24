// Íconos de puntos de las columnas 01–03. Cada uno se dibuja en una retícula de 72 × 72 cuadritos: aparece del centro hacia afuera
// y luego repite su acción. Un ícono es una función  (d, t) => { … }  que dibuja con d (el Dibujo) lo que toca en el segundo t.
//   t = 0 es el ícono quieto: así se ve mientras aparece y cuando alguien pide menos movimiento.
import { $$, alVer, cuadro, quieto, acota, espera } from "../guion/utiles.js";
export const LADO = 72;
const APARECE = 1450, PAUSA = 550;

export class Dibujo {
  constructor() { this.m = new Uint8Array(LADO * LADO); this.dx = 0; this.dy = 0; this.v = 1; this.corta = null; }
  limpia() { this.m.fill(0); this.dx = this.dy = 0; this.v = 1; this.corta = null; return this; }
  punto(x, y) { x = Math.round(x + this.dx); y = Math.round(y + this.dy); if (x < 0 || y < 0 || x >= LADO || y >= LADO) return this; const c = this.corta; if (c && (x < c[0] || y < c[1] || x >= c[0] + c[2] || y >= c[1] + c[3])) return this; this.m[y * LADO + x] = this.v; return this; }
  linea(x0, y0, x1, y1, salta = 0) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); const ax = Math.abs(x1 - x0), ay = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = ax + ay, n = 0; for (;;) { if (!salta || n % (2 * salta) < salta) this.punto(x0, y0); n++; if (x0 === x1 && y0 === y1) return this; const f = 2 * e; if (f >= ay) { e += ay; x0 += sx; } if (f <= ax) { e += ax; y0 += sy; } } }
  poli(p, cierra = false, salta = 0) { for (let i = 1; i < p.length; i++) this.linea(...p[i - 1], ...p[i], salta); if (cierra) this.linea(...p.at(-1), ...p[0], salta); return this; }
  caja(x, y, w, h) { return this.poli([[x, y], [x + w - 1, y], [x + w - 1, y + h - 1], [x, y + h - 1]], true); }
  lleno(x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.punto(x + i, y + j); return this; }
  borra(x, y, w, h) { const v = this.v; this.v = 0; this.lleno(x, y, w, h); this.v = v; return this; }              // tapa lo que quedó atrás
  taza(x, y, w, h) { return this.borra(x, y, w, h).caja(x, y, w, h); }                                               // caja que tapa lo de atrás
  circulo(cx, cy, r) { return this.arco(cx, cy, r, 0, 360); }
  arco(cx, cy, r, a, b) { const n = Math.max(8, Math.ceil(r * Math.abs(b - a) / 40)); let p = null; for (let i = 0; i <= n; i++) { const g = (a + (b - a) * i / n) * Math.PI / 180, q = [cx + r * Math.cos(g), cy + r * Math.sin(g)]; if (p) this.linea(...p, ...q); p = q; } return this; }
  curva(p0, p1, p2, p3, salta = 0, hasta = 1) { let a = p0, n = 28; for (let i = 1; i <= n * hasta; i++) { const t = i / n, u = 1 - t, q = [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); if (!salta || i % (2 * salta) < salta) this.linea(...a, ...q); a = q; } return this; }
  bola(x, y, r = 2) { return this.lleno(Math.round(x) - r + 1, Math.round(y) - r + 1, r * 2 - 1, r * 2 - 1); }
  mueve(dx, dy, fn) { const a = this.dx, b = this.dy; this.dx += dx; this.dy += dy; fn(this); this.dx = a; this.dy = b; return this; }
  dentro(x, y, w, h, fn) { const c = this.corta; this.corta = [x, y, w, h]; fn(this); this.corta = c; return this; }  // recorta lo que se sale
}

// Ayudas para mover:  va(t, inicio, dura) da de 0 a 1 con frenado suave
export const va = (t, a, d) => { const p = acota((t - a) / d); return p < .5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2; };
export const recto = (t, a, d) => acota((t - a) / d);
export const punta = (p0, p1, p2, p3, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); };

// ruido fijo para que la orilla se vea deshecha al aparecer
const RUIDO = new Float32Array(LADO * LADO); { let s = 7; for (let i = 0; i < RUIDO.length; i++) { s = (s * 16807) % 2147483647; RUIDO[i] = (s / 2147483647 - .5) * 5; } }
function pinta(g, foto, m, r2, desde) {
  const a = foto.data; for (let y = 0, i = 0; y < LADO; y++) for (let x = 0; x < LADO; x++, i++) { let v = m[i]; if (v && r2 !== null) { const d = desde === "abajo" ? (LADO - 8 - y) * .62 : Math.hypot(x - 35.5, y - 35.5); if (d + RUIDO[i] > r2) v = 0; } a[i * 4 + 3] = v ? 255 : 0; } g.putImageData(foto, 0, 0);
}

export function icono(lienzo, dibuja, { dura = 7, desde = "centro", color = [11, 18, 32] } = {}) {
  lienzo.width = lienzo.height = LADO; lienzo.setAttribute("aria-hidden", "true"); const g = lienzo.getContext("2d"), foto = g.createImageData(LADO, LADO), d = new Dibujo();
  for (let i = 0; i < foto.data.length; i += 4) { foto.data[i] = color[0]; foto.data[i + 1] = color[1]; foto.data[i + 2] = color[2]; }
  if (quieto()) { dibuja(d.limpia(), 0); pinta(g, foto, d.m, null); return; }
  let t0 = 0, corre = false, listo = false, lleva = 0, ult = -1; const RMAX = 40;
  const paso = (ahora, dt) => { if (!corre) return false; lleva += dt; if (!listo) { const p = acota(lleva / APARECE); if (ult !== -2) { dibuja(d.limpia(), 0); ult = -2; } pinta(g, foto, d.m, RMAX * p ** .8, desde); if (p >= 1) { listo = true; lleva = -PAUSA; pinta(g, foto, d.m, null); } return; } const n = Math.floor(lleva / 50); if (lleva < 0 || n === ult) return; ult = n; dibuja(d.limpia(), (lleva / 1000) % dura); pinta(g, foto, d.m, null); };
  alVer(lienzo, (e, ve) => { if (ve && !corre) { corre = true; cuadro(paso); } else if (!ve) corre = false; }, { una: false, umbral: .4 });
}
export const iconos = (mapa, raiz = document) => $$("canvas[data-icono]", raiz).forEach(c => { const f = mapa[c.dataset.icono]; if (!f) return console.warn("falta el ícono", c.dataset.icono); typeof f === "function" ? icono(c, f) : icono(c, f.dibuja, f); });
