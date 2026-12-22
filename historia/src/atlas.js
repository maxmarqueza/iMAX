// Letreros del parque: los recortes son fijos y aquí se dibujan en un lienzo.
import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace, NoColorSpace } from "three";
import { A } from "./nave.js";
import { VIVA } from "./comun.js";

const L = 2048;
// recorte en pixeles (y hacia abajo) → uv
const r = (x, y, w, h) => [x / L, 1 - (y + h) / L, (x + w) / L, 1 - y / L];
const CAJAS = { logo: [0, 0, 1000, 320], logoB: [1024, 0, 1000, 320], acceso: [720, 1850, 600, 100], andenes: [0, 1850, 700, 100], bienvenido: [1330, 1850, 700, 100] };
for (const k in CAJAS) A[k] = r(...CAJAS[k]);
A.num = [null]; A.nave = [null]; A.naveT = [null]; A.techo = [];
for (let i = 1; i <= 7; i++) A.num[i] = r((i - 1) * 200, 340, 190, 190);
const cajaNave = (i) => [((i - 1) % 4) * 512, 560 + Math.floor((i - 1) / 4) * 180, 500, 174];
for (let i = 1; i <= 8; i++) { const [x, y, w, h] = cajaNave(i); A.nave[i] = r(x, y, w, h); A.naveT[i] = r(x, y + 380, w, h); }
for (let i = 0; i < 4; i++) A.techo[i] = r(i * 512, 1320, 500, 500);

const fuente = (peso, px) => `${peso} ${px}px Archivo, system-ui, sans-serif`;
const imagen = (src) => new Promise((ok) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

export async function crearAtlas(base) {
  const letras = document.fonts ? Promise.race([Promise.all([document.fonts.load("900 100px Archivo", "IMAX0123"), document.fonts.load("700 40px Archivo", "Nave")]), new Promise((ok) => setTimeout(ok, 1800))]) : null;
  const [logo, blanco] = await Promise.all([imagen(base + "img/logo.webp"), imagen(base + "img/logo-blanco.webp"), letras]);
  const c = document.createElement("canvas"); c.width = c.height = L;
  const g = c.getContext("2d"); g.clearRect(0, 0, L, L);
  if ("fontStretch" in g) g.fontStretch = "expanded";
  g.imageSmoothingQuality = "high";
  const texto = (t, x, y, w, h, peso, px, color) => { g.fillStyle = color; g.font = fuente(peso, px); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, x + w / 2, y + h / 2 + px * 0.04, w * 0.96); };
  const pinta = (im, [x, y, w, h], alterno) => { if (im) { const k = Math.min(w / im.width, h / im.height) * 0.94, a = im.width * k, b = im.height * k; g.drawImage(im, x + (w - a) / 2, y + (h - b) / 2, a, b); } else texto("i-MAX", x, y, w, h, 900, h * 0.6, alterno); };
  pinta(logo, CAJAS.logo, "#1457b8"); pinta(blanco, CAJAS.logoB, "#ffffff");
  for (let i = 1; i <= 7; i++) texto(String(i), (i - 1) * 200, 340, 190, 190, 900, 150, "#0b1726");
  for (let i = 1; i <= 8; i++) { const [x, y, w, h] = cajaNave(i), t = "N" + String(i).padStart(2, "0"); texto(t, x, y, w, h, 900, 170, "#ffffff"); texto(t, x, y + 380, w, h, 900, 170, "#12243b"); }
  "IMAX".split("").forEach((l, i) => texto(l, i * 512, 1320, 500, 500, 900, 600, "#12243b"));
  texto("ANDENES", ...CAJAS.andenes, 800, 84, "#12243b"); texto("ACCESO", ...CAJAS.acceso, 800, 84, "#12243b"); texto("BIENVENIDO", ...CAJAS.bienvenido, 800, 84, "#ffffff");
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true;
  // máscara del muro de puntos: 42 × 9 m con el nombre
  const m = document.createElement("canvas"); m.width = 1050; m.height = 225; const q = m.getContext("2d");
  if ("fontStretch" in q) q.fontStretch = "ultra-expanded";
  q.fillStyle = "#000"; q.fillRect(0, 0, 1050, 225); q.fillStyle = "#fff"; q.textAlign = "center"; q.textBaseline = "alphabetic"; q.font = fuente(900, 236);
  q.fillText("IMAX", 525, 196, 900);
  const k = new CanvasTexture(m); k.colorSpace = NoColorSpace; k.minFilter = LinearFilter; k.generateMipmaps = false; if (VIVA) { k.minFilter = LinearMipmapLinearFilter; k.generateMipmaps = true; k.anisotropy = 8; }
  return { atlas: t, mascara: k };
}

// Puntos de una palabra: se dibuja en un lienzo y se muestrea en retícula. Devuelve [x, y, cobertura] en unidades de alto = 1
export function puntosDePalabra(palabra, filas, { ancho = 1, espacio = 0.04, peso = 900, umbral = 0.35, corrido = true } = {}) {
  const px = 12, H = filas * px, c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
  const f = () => { if ("fontStretch" in g) g.fontStretch = "ultra-expanded"; g.font = fuente(peso, H * 1.43); if ("letterSpacing" in g) g.letterSpacing = `${H * espacio}px`; g.textBaseline = "alphabetic"; };
  f(); const W = Math.ceil(g.measureText(palabra).width * ancho); c.width = W + px * 2; c.height = H; f();
  g.fillStyle = "#000"; g.fillRect(0, 0, c.width, H); g.fillStyle = "#fff"; g.save(); g.translate(px, 0); g.scale(ancho, 1); g.fillText(palabra, 0, H * 0.985); g.restore();
  const d = g.getImageData(0, 0, c.width, H).data, out = [], cols = Math.floor(c.width / px);
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
    let s = 0; for (let b = 0; b < px; b += 2) for (let a = 0; a < px; a += 2) s += d[((j * px + b) * c.width + i * px + a) * 4];
    s /= 255 * (px / 2) * (px / 2);
    if (s > umbral) out.push([(i + 0.5 - cols / 2) / filas, 1 - (j + 0.5) / filas, s]);
  }
  return out;
}
