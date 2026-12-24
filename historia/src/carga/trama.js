// Los mismos puntos (puntos.js) para cuando no hay aceleración gráfica: van en un lienzo aparte, encima del video, con un punto por cuadrito, y también aparecen poco a poco
const FILO = 1, RADIO = 5, CALOR = .55, V = [.24, .16, .34, .14];
const bayer = (x, y) => { let r = 0; x ^= y; for (let b = 0; b < 4; b++) r = r << 2 | ((x >> b) & 1) << 1 | ((y >> b) & 1); return r; }, ORDEN = Uint8Array.from({ length: 256 }, (_, i) => bayer(i & 15, i >> 4)), suave = (a) => { a = Math.min(1, Math.max(0, a)); return a * a * (3 - 2 * a); };
// luz → qué parte de los cuadritos lleva punto (la misma de puntos.js)
const CURVA = [[.20, 0], [.285, .0645], [.365, .0665], [.44, .115], [.56, .19], [.62, .252], [.75, .262], [.86, .496], [1.05, .51], [1.15, .78], [1.25, 1]], reparte = (L) => { let k = 1; while (k < CURVA.length - 1 && CURVA[k][0] < L) k++; const [a, p] = CURVA[k - 1], [b, q] = CURVA[k]; return p + (q - p) * Math.min(1, Math.max(0, (L - a) / (b - a))); };
export function crearTrama(raiz, azul) {
  const c = document.createElement("canvas"), x = c.getContext("2d"), lienzo = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h }), az = [1, 3, 5].map((i) => parseInt(azul.slice(i, i + 2), 16)), BASE = Uint32Array.from({ length: 256 }, (_, i) => az.reduce((s, v, k) => s | Math.round(v + (255 - v) * i / 255) << 8 * k, 0)), TW = new Uint8Array(65536), TC = [new Uint8Array(1024), new Uint8Array(1024)]; let w = 0, h = 0, m = 0, turno, hueco, img, px; c.className = "cg__trama"; c.hidden = true; c.setAttribute("aria-hidden", "true"); raiz.querySelector(".pr__lienzo").after(c);
  const talla = () => { const d = devicePixelRatio || 1, n = Math.max(1, Math.round((parseFloat(getComputedStyle(raiz).getPropertyValue("--punto")) || 1) * d)) / d, W = Math.ceil(raiz.clientWidth / n), H = Math.ceil(raiz.clientHeight / n); if (W === w && H === h && n === m) return; w = W; h = H; m = n; c.width = w; c.height = h; c.style.width = w * m + "px"; c.style.height = h * m + "px"; img = x.createImageData(w, h); px = new Uint32Array(img.data.buffer); turno = new Uint16Array(w * h); hueco = Uint16Array.from({ length: w * h }, (_, i) => ORDEN[((i / w | 0) + 11 & 15) << 4 | (i % w) + 13 & 15] << 2 | Math.random() * 4); };
  return {
    // cuánta luz hay en cada cuadrito de lo que se ve (f: foto o video; r: el pedazo a la vista) y, con eso, si lleva punto y cuándo le toca
    mira(f, r = [0, 0, f.width, f.height]) {
      talla(); const t = lienzo(w, h).getContext("2d"); t.imageSmoothingQuality = "high"; t.drawImage(f, ...r, 0, 0, w, h); const D = t.getImageData(0, 0, w, h).data, L = new Float32Array(w * h), e = w + 1, S = new Float64Array(e * (h + 1)), R = Math.max(3, Math.round(RADIO * 2 / m));
      for (let y = 0, i = 0, j = 0; y < h; y++) { let s = 0; for (let q = 0; q < w; q++, i++, j += 4) { s += L[i] = (D[j] * .45 + D[j + 1] * .5 + D[j + 2] * .15 + Math.max(0, D[j] - D[j + 2]) * CALOR) / 255; S[(y + 1) * e + q + 1] = S[y * e + q + 1] + s; } }
      for (let y = 0, i = 0; y < h; y++) { const y0 = Math.max(0, y - R), y1 = Math.min(h, y + R + 1); for (let q = 0; q < w; q++, i++) { const x0 = Math.max(0, q - R), x1 = Math.min(w, q + R + 1), v = (S[y1 * e + x1] - S[y0 * e + x1] - S[y1 * e + x0] + S[y0 * e + x0]) / ((y1 - y0) * (x1 - x0)), d = reparte(L[i] + (L[i] - v) * FILO), k = (ORDEN[(y & 15) << 4 | q & 15] + .5) / 256; turno[i] = d > k ? 1 + Math.min(16382, Math.round(k / d * 16000)) << 2 | Math.random() * 4 : 0; } }
    },
    // blanco y color: de 0 a 1 · reticula: qué tanto se ve la de la espera
    pon({ blanco, color = 0, reticula = 0 }) {
      if (!turno) return; c.hidden = false; const a = blanco * (1 + V[0] + V[1]), k = color * (1 + V[2] + V[3]); for (let i = 4; i < 65536; i++) TW[i] = 255 * suave((a - ((i >> 2) - 1) / 16000 - V[1] * (i & 3) / 3) / V[0]); for (let i = 0; i < 1024; i++) { const e = ((i >> 2) + .5) / 256, z = V[3] * (i & 3) / 3; TC[0][i] = 255 * suave((k - e - z) / V[2]); TC[1][i] = 255 * suave((k - .3 - .7 * e - z) / V[2]); }
      const l = 255 * reticula, l0 = l * (1 - suave((blanco - .15) / .45)); for (let y = 0, i = 0; y < h; y++) for (let q = 0; q < w; q++, i++) { const t = turno[i]; let v = TW[t]; if (!(y & 15 | q & 15)) v = Math.max(v, t ? l : l0) | 0; px[i] = BASE[v] | 255 - TC[v > 127 ? 1 : 0][hueco[i]] << 24; } x.putImageData(img, 0, 0);
    },
    quita() { c.hidden = true; },
  };
}
