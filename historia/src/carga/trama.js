// La trama con que sale la portada, igual a la de la captura de Max: el azul parejo se llena de puntos blancos muy finos, en retícula, y con ellos se dibuja la portada completa. Donde hay más luz hay más puntos (las nubes, la nave, el patio, las lomas); el cielo es una retícula pareja; lo oscuro se queda sin puntos. Después los mismos cuadritos se abren y sale la portada a color. Medida cuadro por cuadro en la referencia: cuadrito de 2 px, matriz de 8×8
// Va en un lienzo aparte, encima de la portada, con un punto por cuadrito: no le cuesta nada al equipo
// El tamaño del punto (--punto) y la retícula de la espera, la que se ve antes de que llegue nada, están en historia/carga.css
const FILO = 1, RADIO = 5, CALOR = .55;
// el orden de una matriz de 8×8: con cualquier cantidad de puntos queda una retícula pareja. El color sale en el mismo orden, corrido: primero en los huecos, entre los puntos blancos
const ORDEN = Array.from({ length: 64 }, (_, i) => { const y = i >> 3, x = (i & 7) ^ y; let r = 0; for (let b = 0; b < 3; b++) r = r << 2 | ((x >> b) & 1) << 1 | ((y >> b) & 1); return r; }), HUECO = ORDEN.map((_, i) => ORDEN[((i >> 3) - 5 & 7) << 3 | (i & 7) - 3 & 7]);
// luz de cada cuadrito → cuántos puntos blancos de cada 64. Los tramos planos son las retículas parejas: 4 el cielo, 16 el patio, 32 la fachada; de ahí para arriba, las orillas y las columnas, que quedan en línea blanca
const CURVA = [[.22, 0], [.285, 4.2], [.365, 4.4], [.44, 7.5], [.56, 12], [.62, 15.7], [.75, 16.4], [.86, 31.6], [1.05, 32.4], [1.15, 50], [1.25, 64]], ESC = 1023 / 1.25;
const TABLA = new Uint8Array(1024).map((_, i) => { const L = i / ESC; let k = 1; while (k < CURVA.length - 1 && CURVA[k][0] < L) k++; const [a, p] = CURVA[k - 1], [b, q] = CURVA[k]; return Math.max(0, Math.min(255, (p + (q - p) * Math.min(1, Math.max(0, (L - a) / (b - a)))) * 4)); });
export function crearTrama(raiz, azul) {
  const c = document.createElement("canvas"), x = c.getContext("2d"), lienzo = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h }); c.className = "cg__trama"; c.hidden = true; c.setAttribute("aria-hidden", "true"); raiz.querySelector(".pr__lienzo").after(c);
  const AZUL = (255 << 24 | parseInt(azul.slice(5, 7), 16) << 16 | parseInt(azul.slice(3, 5), 16) << 8 | parseInt(azul.slice(1, 3), 16)) >>> 0, BLANCO = 0xffffffff; let w = 0, h = 0, m = 0, luz, img, px, ya = "";
  const talla = () => {
    const d = devicePixelRatio || 1, A = raiz.clientWidth, n = Math.max(1, Math.round((parseFloat(getComputedStyle(c).getPropertyValue("--punto")) || 2) * d)) / d, W = Math.ceil(A / n), H = Math.ceil(raiz.clientHeight / n); if (W === w && H === h && n === m) return; w = W; h = H; m = n; c.width = w; c.height = h; c.style.width = w * m + "px"; c.style.height = h * m + "px"; img = x.createImageData(w, h); px = new Uint32Array(img.data.buffer); luz = new Uint8Array(w * h); ya = "";
  };
  return {
    // cuánta luz hay en cada cuadrito de lo que ya está pintado (f: lienzo, foto o video; r: el pedazo que se ve)
    mira(f, r = [0, 0, f.width, f.height]) {
      talla(); const W = raiz.clientWidth / m, H = raiz.clientHeight / m, a = lienzo(w * 2, h * 2), dibuja = (l, i, ...q) => { const t = l.getContext("2d"); t.imageSmoothingQuality = "high"; t.drawImage(i, ...q); return t; }; dibuja(a, f, ...r, 0, 0, W * 2, H * 2); const D = dibuja(lienzo(w, h), a, 0, 0, w, h).getImageData(0, 0, w, h).data, n = w * h, L = new Float32Array(n), S = new Float64Array((w + 1) * (h + 1)), e = w + 1;
      // lo dorado del campo cuenta un poco más, para que se vean las lomas; el azul cuenta menos
      for (let y = 0, i = 0, j = 0; y < h; y++) { let s = 0; for (let q = 0; q < w; q++, i++, j += 4) { s += L[i] = (D[j] * .45 + D[j + 1] * .5 + D[j + 2] * .15 + Math.max(0, D[j] - D[j + 2]) * CALOR) / 255; S[(y + 1) * e + q + 1] = S[y * e + q + 1] + s; } }
      // filo: lo claro junto a lo oscuro se marca más, y las orillas de la nave salen en línea
      for (let y = 0, i = 0; y < h; y++) { const y0 = Math.max(0, y - RADIO), y1 = Math.min(h, y + RADIO + 1); for (let q = 0; q < w; q++, i++) { const x0 = Math.max(0, q - RADIO), x1 = Math.min(w, q + RADIO + 1), v = (S[y1 * e + x1] - S[y0 * e + x1] - S[y1 * e + x0] + S[y0 * e + x0]) / ((y1 - y0) * (x1 - x0)); luz[i] = TABLA[Math.max(0, Math.min(1023, (L[i] + (L[i] - v) * FILO) * ESC | 0))]; } } ya = "";
    },
    // blanco: de 0 a 1, qué tanto han salido los puntos · color: cuántos de cada 64 cuadritos ya dejan ver la portada
    pon(blanco, color = 0) {
      talla(); c.hidden = false; const k = `${Math.round(blanco * 250)}/${color}`; if (k === ya) return; ya = k; const T = ORDEN.map((o) => blanco > 0 ? (o * 4 + 2) / blanco : 1e9);
      for (let y = 0, i = 0; y < h; y++) { const e = (y & 7) << 3; for (let q = 0; q < w; q++, i++) { const j = e | q & 7; px[i] = HUECO[j] < color ? 0 : luz[i] > T[j] ? BLANCO : AZUL; } } x.putImageData(img, 0, 0);
    },
    quita() { c.hidden = true; ya = ""; },
  };
}
