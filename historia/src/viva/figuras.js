// Figuras hechas de esferas: la palabra IMAX, un tráiler, una llave y una nave en obra.
// Vienen ya acomodadas como canicas en un molde (tools/viva-figuras.mjs → historia/esferas-d.bin y esferas-m.bin); aquí se vuelven texturas.
import { DataTexture, RGBAFormat, FloatType, UnsignedByteType, NearestFilter } from "three";

const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
// mismo orden que K en tools/viva-figuras.mjs: tinta, azul, azul del logo, amarillo, ámbar, blanco, gris, goma, rojo, acero
const PALETA = ["#12305f", "#15408f", "#1f66cf", "#ffb700", "#f39a00", "#f6f8fb", "#aebccb", "#171c24", "#e5322d", "#cbd5e0"].map(rgb), ORDEN = ["palabra", "trailer", "llave", "obra"], B = 12;
export const TAM = { d: [128, 64], m: [64, 64] };

export async function bajarEsferas(base, alto) {
  const r = await fetch(`${base}historia/esferas-${alto ? "m" : "d"}.bin?v=4`); if (!r.ok) throw new Error("esferas " + r.status);
  return new DataView(await r.arrayBuffer());
}
const textura = (d, TX, TY, t) => { const e = new DataTexture(d, TX, TY, RGBAFormat, t); e.minFilter = e.magFilter = NearestFilter; e.needsUpdate = true; return e; };
const azar = (q) => () => (q = (q * 16807) % 2147483647) / 2147483647;

// Texturas de una figura: lugar y radio · color · luz que le dejan pasar sus vecinas (dirección libre y promedio)
export function figura(datos, tipo, TX, TY, { z = 48 } = {}) {
  const N = TX * TY, o0 = ORDEN.indexOf(tipo) * N * B, P = new Float32Array(N * 4), K = new Uint8Array(N * 4), D = new Uint8Array(N * 4), az = azar(5);
  for (let i = 0; i < N; i++) {
    const o = o0 + i * B, a = i * 4; P[a] = datos.getInt16(o, true) / 512; P[a + 1] = datos.getInt16(o + 2, true) / 512; P[a + 2] = z + datos.getInt16(o + 4, true) / 512; P[a + 3] = datos.getUint8(o + 6) / 500;
    const c = PALETA[datos.getUint8(o + 7)], v = 0.9 + az() * 0.2; for (let k = 0; k < 3; k++) { K[a + k] = Math.min(255, c[k] * v); } for (let k = 0; k < 4; k++) D[a + k] = datos.getUint8(o + 8 + k);
  }
  return { tipo, P, pos: textura(P, TX, TY, FloatType), col: textura(K, TX, TY, UnsignedByteType), nor: textura(D, TX, TY, UnsignedByteType) };
}
// Figura cero: las mismas esferas de la palabra, regadas en el piso
export function enElPiso(base, TX, TY, { z = 48, ancho = 21, cerca = 24, lejos = 26 } = {}) {
  const N = TX * TY, P = new Float32Array(N * 4), D = new Uint8Array(N * 4), az = azar(11), xs = Array.from({ length: N }, () => { const u = az() * 2 - 1; return u * (0.55 + 0.45 * Math.abs(u)); }).sort((a, b) => a - b);
  for (let i = 0; i < N; i++) { const r = base.P[i * 4 + 3]; P.set([xs[i] * ancho, r + 0.01, z - lejos + az() * (lejos + cerca), -r], i * 4); D.set([128, 170, 128, 190], i * 4); }
  return { tipo: "piso", P, pos: textura(P, TX, TY, FloatType), col: base.col, nor: textura(D, TX, TY, UnsignedByteType) };
}
