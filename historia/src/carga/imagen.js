// Lo pesado de la portada: abrir las imágenes y repartir las partículas que la deshacen y la vuelven a construir. Son funciones sueltas: corren en un hilo aparte (obrero.js) y, si el navegador no puede, en la página
const lienzo = (w, h) => (typeof OffscreenCanvas === "function" ? new OffscreenCanvas(w, h) : Object.assign(document.createElement("canvas"), { width: w, height: h }));
const mapa = (b) => createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" });
const puntos = (i, w = i.width, h = i.height) => { const c = lienzo(w, h), x = c.getContext("2d", { willReadFrequently: true }); if (!x) throw new Error("sin 2d"); x.imageSmoothingQuality = "medium"; x.drawImage(i, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data; c.width = c.height = 1; return d; };
// una imagen lista para subirla a la tarjeta de video. gris: solo el primer canal (las nubes son un mapa, no una foto)
const lista = (i, gris) => { const w = i.width, h = i.height, d = puntos(i); if (gris) { const g = new Uint8Array(w * h); for (let k = 0, j = 0; k < g.length; k++, j += 4) g[k] = d[j]; return { w, h, d: g }; } for (let j = 3; j < d.length; j += 4) { const a = d[j]; if (a < 255) { d[j - 3] = (d[j - 3] * a + 127) / 255; d[j - 2] = (d[j - 2] * a + 127) / 255; d[j - 1] = (d[j - 1] * a + 127) / 255; } } return { w, h, d: new Uint8Array(d.buffer) }; };
// las partículas salen de la imagen misma: más en las orillas y en lo claro, cada una con su lugar, su distancia y su turno; en desorden, para poder dibujar menos sin que falte un pedazo
function granos(I, M, w, h, canal, cuantas) {
  const ac = new Float32Array(w * h); let s = 0; for (let j = 0, i = 0; j < h; j++) for (let k = 0; k < w; k++, i++) { const q = i * 4, o = M[q + canal]; if (o > 2 && o < 253 && M[q + 2] > 0 && j && k) { const g = Math.abs(I[q + 1] - I[q - 3]) + Math.abs(I[q + 1] - I[q + 1 - w * 4]); s += .22 + Math.min(1, g / 60); } ac[i] = s; }
  const xy = new Uint16Array(cuantas * 2), d = new Uint16Array(cuantas), ot = new Uint8Array(cuantas * 2), az = (n) => { const v = Math.sin(n * 91.345 + 12.7) * 47453.5453; return v - Math.floor(v); }; let i = 0;
  for (let n = 0; n < cuantas; n++) { const t = (n + az(n)) / cuantas * s; while (i < ac.length - 1 && ac[i] < t) i++; const q = i * 4; xy[2 * n] = ((i % w) + az(n + .3)) / w * 65535; xy[2 * n + 1] = (Math.floor(i / w) + az(n + .7)) / h * 65535; d[n] = M[q + 2] * 257; ot[2 * n] = M[q + canal]; ot[2 * n + 1] = I[q + 1]; }
  for (let n = cuantas - 1; n > 0; n--) { const k = Math.floor(az(n * 1.7) * (n + 1)); for (const a of [xy, ot]) for (const e of [0, 1]) { const v = a[2 * n + e]; a[2 * n + e] = a[2 * k + e]; a[2 * k + e] = v; } const v = d[n]; d[n] = d[k]; d[k] = v; }
  return { n: cuantas, xy, d, ot };
}
// tarea: { abre: imagen, gris } o { obra: { e, v, m, f }, cuantas: [a, b] } — el terreno vacío, la estructura, los turnos y la nave terminada
export async function haz({ abre, gris, obra, cuantas }) {
  if (abre) return lista(await mapa(abre), gris);
  const [e, v, m, f] = await Promise.all([obra.e, obra.v, obra.m, obra.f].map(mapa)), w = m.width, h = m.height, M = puntos(m); return { e: lista(e), v: lista(v), m: { w, h, d: new Uint8Array(M.slice().buffer) }, c: [granos(puntos(e, w, h), M, w, h, 0, cuantas[0]), granos(puntos(f, w, h), M, w, h, 1, cuantas[1])] };
}
export const lleva = (r) => (r.d ? [r.d.buffer] : [r.e.d.buffer, r.v.d.buffer, r.m.d.buffer, ...r.c.flatMap((c) => [c.xy.buffer, c.d.buffer, c.ot.buffer])]);
