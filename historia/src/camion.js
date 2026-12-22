// Tractocamión y caja seca. El frente mira hacia +z. Origen de la caja: centro de las puertas traseras a nivel de piso (z = 0) y crece hacia +z.
import { Malla, P, C } from "./malla.js";
import { A } from "./nave.js";

export const CAJA = 14.2, PISO_CAJA = 1.22, PERNO = CAJA - 1.1;      // largo, alto del piso y punto de enganche

function llanta(m, x, y, z, r = 0.51, ancho = 0.56, lado = 1) {
  m.cil(x - ancho / 2, y, z, r, ancho, "x", 20, { c: C.goma, g: 0.06 });
  const f = lado > 0 ? x + ancho / 2 : x - ancho / 2;
  m.cil(lado > 0 ? f : f - 0.03, y, z, r * 0.58, 0.03, "x", 16, { c: C.aceroClaro, g: 0.6 });
  m.cil(lado > 0 ? f : f - 0.08, y, z, r * 0.24, 0.08, "x", 10, { c: C.acero, g: 0.6 });
}

export function caja(m, { puertas = true } = {}) {
  const L = CAJA, w = 1.3, y0 = 1.08, y1 = 4.12, o = { c: C.blanco, g: 0.45, seg: 2.2 };
  m.cuad([-w, y0, 0], [-w, y0, L], [-w, y1, L], [-w, y1, 0], { ...o, p: P.TRAILER }); m.cuad([w, y0, L], [w, y0, 0], [w, y1, 0], [w, y1, L], { ...o, p: P.TRAILER });
  m.cuad([-w, y1, 0], [-w, y1, L], [w, y1, L], [w, y1, 0], { ...o, p: P.TRAILER }); m.cuad([-w, y0, L], [w, y0, L], [w, y1, L], [-w, y1, L], o);
  // rieles, franja amarilla y esquineros
  for (const s of [-1, 1]) {
    m.caja(s * w, y0 - 0.1, 0, s * (w + 0.02), y0 + 0.16, L, { c: C.tinta }); m.caja(s * w, y1 - 0.12, 0, s * (w + 0.02), y1, L, { c: C.aceroClaro });
    m.caja(s * w, y0 + 0.16, 0, s * (w + 0.015), y0 + 0.27, L, { c: C.amarillo });
    m.caja(s * (w - 0.04), y0, -0.02, s * (w + 0.03), y1, 0.1, { c: C.aceroClaro }); m.caja(s * (w - 0.04), y0, L - 0.1, s * (w + 0.03), y1, L + 0.03, { c: C.aceroClaro });
    // faldón aerodinámico
    m.caja(s * (w - 0.05), 0.42, 4.4, s * w, y0 - 0.08, 10.6, { c: C.hueso, g: 0.4, seg: 0 });
  }
  if (A.logo) {
    m.calca([w + 0.022, 1.7, 9.6], [w + 0.022, 1.7, 4.6], [w + 0.022, 3.3, 4.6], [w + 0.022, 3.3, 9.6], A.logo, { c: C.blanco, g: 0.4 });
    m.calca([-w - 0.022, 1.7, 4.6], [-w - 0.022, 1.7, 9.6], [-w - 0.022, 3.3, 9.6], [-w - 0.022, 3.3, 4.6], A.logo, { c: C.blanco, g: 0.4 });
  }
  m.caja(-w, y0 - 0.12, 0, w, y0, L, { c: C.tinta, seg: 2.2 });
  // interior de la caja (se ve al abrir) y marco trasero
  m.cuad([-w + 0.05, PISO_CAJA, 0], [w - 0.05, PISO_CAJA, 0], [w - 0.05, PISO_CAJA, L - 0.1], [-w + 0.05, PISO_CAJA, L - 0.1], { c: C.madera, e: 0.1 });
  m.caja(-w, y0 - 0.1, -0.06, w, PISO_CAJA, 0.06, { c: C.aceroClaro }); m.caja(-w, y1 - 0.14, -0.05, w, y1, 0.06, { c: C.aceroClaro });
  if (puertas) {
    for (const s of [-1, 1]) { m.cuad([s > 0 ? w - 0.05 : -0.01, PISO_CAJA, -0.02], [s > 0 ? 0.01 : -w + 0.05, PISO_CAJA, -0.02], [s > 0 ? 0.01 : -w + 0.05, y1 - 0.14, -0.02], [s > 0 ? w - 0.05 : -0.01, y1 - 0.14, -0.02], { c: C.blanco, p: P.TRAILER, g: 0.4 });
      for (const x of [0.32, 0.88]) m.cil(s * x, PISO_CAJA, -0.07, 0.022, 2.7, "y", 6, { c: C.acero }); }
  }
  for (const s of [-1, 1]) { m.caja(s * 1.18, y0 - 0.34, -0.06, s * 0.92, y0 - 0.2, 0.0, { c: "#ff3b2e", e: 0.7 }); m.caja(s * 1.25, 0.45, 0.05, s * 1.12, y0 - 0.1, 0.18, { c: C.acero }); }
  m.caja(-1.2, 0.42, 0.0, 1.2, 0.56, 0.14, { c: C.amarillo, p: P.RIESGO, q: 6 });
  // ejes traseros y patines
  for (const z of [1.6, 2.95]) for (const s of [-1, 1]) llanta(m, s * 1.0, 0.51, z, 0.51, 0.58, s);
  m.caja(-0.5, 0.62, 1.0, 0.5, y0 - 0.1, 3.7, { c: C.goma });
  for (const s of [-1, 1]) { m.caja(s * 0.86, 0.12, L - 3.5, s * 0.72, y0 - 0.1, L - 3.34, { c: C.acero }); m.caja(s * 0.98, 0.03, L - 3.6, s * 0.6, 0.12, L - 3.24, { c: C.acero }); }
}

// Tractor de cofre largo. Origen: quinta rueda a nivel de piso; el frente hacia +z
export function tractor(m, { color = C.tinta2 } = {}) {
  const o = { c: color, g: 0.75 }, b = 5.3;                          // b: punta del cofre
  // chasis
  m.caja(-0.45, 0.62, -1.35, 0.45, 0.95, 4.9, { c: C.goma });
  m.cil(0, 0.95, 0, 0.55, 0.12, "y", 16, { c: C.goma });
  // cabina: perfil lateral extruido
  const cab = [[1.25, 0.95], [1.25, 3.55], [1.55, 3.92], [2.3, 3.98], [2.95, 3.62], [3.42, 2.38], [3.5, 2.28], [3.5, 0.95]];
  m.perfil(cab, "zy", 0, 0, { ...o, cantos: { 4: { c: C.noche, g: 1 } } }, [1.22, 1.22, 1.02, 0.96, 1.02, 1.12, 1.16, 1.2]);
  // cofre
  const cof = [[3.45, 0.95], [3.45, 2.26], [4.3, 2.14], [4.98, 1.88], [5.2, 1.55], [5.24, 0.8], [3.6, 0.8]];
  m.perfil(cof, "zy", 0, 0, o, [1.0, 0.98, 0.9, 0.80, 0.78, 0.82, 1.0]);
  // deflector de techo
  m.perfil([[1.25, 3.5], [1.25, 4.06], [1.5, 4.06], [2.65, 3.86], [2.9, 3.6]], "zy", -0.98, 0.98, o);
  // extensiones laterales
  for (const s of [-1, 1]) {
    m.caja(s * 1.24, 1.0, 0.72, s * 1.20, 3.9, 1.3, o);
    // ventanas, puertas
    m.perfil([[2.28, 2.3], [2.28, 3.22], [2.86, 3.22], [3.2, 2.38], [3.2, 2.3]], "zy", s * 1.10, s * 1.215, { c: C.noche, g: 1, canto: false });
    m.caja(s * 1.215, 1.2, 2.2, s * 1.222, 3.4, 2.23, { c: C.noche }); m.caja(s * 1.215, 2.0, 2.4, s * 1.235, 2.05, 2.62, { c: C.aceroClaro });
    m.caja(s * 1.22, 1.02, 1.3, s * 1.235, 1.12, 3.4, { c: C.amarillo });
    // salpicadera, faldón y estribos
    m.perfil([[3.38, 0.82], [3.46, 1.2], [3.74, 1.5], [4.24, 1.55], [4.64, 1.36], [4.92, 0.82], [4.72, 0.82], [4.56, 1.12], [4.2, 1.28], [3.82, 1.24], [3.62, 0.82]], "zy", s * 0.74, s * 1.24, o);
    m.caja(s * 1.2, 0.36, 1.1, s * 1.12, 0.98, 3.4, o); m.cil(s * 0.86, 0.66, 1.15, 0.3, 1.5, "z", 14, { c: C.aceroClaro, g: 0.8 });
    // faros, espejos, escape
    m.caja(s * 0.86, 1.02, 4.98, s * 0.52, 1.24, 5.27, { c: "#fff7e2", e: 1 }); m.caja(s * 0.86, 0.94, 4.96, s * 0.5, 1.0, 5.26, { c: C.naranja, e: 0.8 });
    m.caja(s * 1.52, 2.35, 3.12, s * 1.34, 3.05, 3.24, { c: C.noche, g: 0.8 }); m.caja(s * 1.4, 2.95, 3.15, s * 1.12, 2.99, 3.2, { c: C.noche });
    m.cil(s * 1.08, 1.0, 0.98, 0.09, 3.2, "y", 10, { c: C.aceroClaro, g: 0.9 });
    // llantas
    llanta(m, s * 1.02, 0.51, 4.14, 0.51, 0.34, s); llanta(m, s * 0.98, 0.51, 0.62, 0.51, 0.58, s); llanta(m, s * 0.98, 0.51, -0.72, 0.51, 0.58, s);
    m.perfil([[-1.3, 0.62], [-1.22, 1.1], [0.62, 1.12], [1.18, 1.1], [1.24, 0.62], [1.16, 0.98], [-1.14, 0.98]], "zy", s * 0.7, s * 1.27, { c: C.goma });
  }
  // parrilla, defensa y luces
  m.caja(-0.5, 0.92, 5.2, 0.5, 1.72, 5.27, { c: C.noche }); for (let y = 1.0; y < 1.7; y += 0.13) m.caja(-0.47, y, 5.27, 0.47, y + 0.035, 5.29, { c: C.aceroClaro });
  m.perfil([[4.95, 0.36], [4.95, 0.86], [5.30, 0.86], [5.40, 0.62], [5.33, 0.36]], "zy", -1.18, 1.18, { c: C.aceroClaro, g: 0.8 }); m.caja(-1.14, 0.25, 4.95, 1.14, 0.36, 5.29, { c: C.noche });
  m.caja(-0.52, 0.45, 5.30, 0.52, 0.67, 5.408, { c: C.noche }); for (const s of [-1, 1]) m.caja(s * 1.02, 0.5, 5.30, s * 0.74, 0.64, 5.405, { c: "#fff7e2", e: 0.9 });
  // visera, poste del parabrisas y limpiadores
  m.caja(-1.0, 3.47, 2.98, 1.0, 3.6, 3.24, o); m.viga([0, 3.5, 3.0], [0, 2.4, 3.42], 0.05, 0.05, { c: C.tinta }); for (const s of [-1, 1]) m.viga([s * 0.12, 2.42, 3.44], [s * 0.66, 2.86, 3.27], 0.03, 0.03, { c: C.goma });
  for (const x of [-0.6, -0.3, 0, 0.3, 0.6]) m.caja(x - 0.05, 4.05, 1.52, x + 0.05, 4.11, 1.62, { c: C.naranja, e: 1 });
}

// Montacargas (frente hacia +z). La horquilla va aparte para poder subirla.
export function montacargas(m) {
  m.perfil([[-1.15, 0.35], [-1.2, 1.05], [-0.7, 1.12], [-0.3, 0.72], [0.3, 0.72], [0.55, 1.15], [0.75, 1.15], [0.8, 0.3]], "zy", -0.55, 0.55, { c: C.amarillo, g: 0.5 });
  m.caja(-0.5, 0.2, -1.05, 0.5, 0.45, 0.85, { c: C.tinta });
  for (const s of [-1, 1]) { m.viga([s * 0.5, 1.1, -0.72], [s * 0.46, 2.1, -0.5], 0.07, 0.07, { c: C.tinta }); m.viga([s * 0.5, 1.1, 0.68], [s * 0.46, 2.1, 0.32], 0.07, 0.07, { c: C.tinta }); llanta(m, s * 0.52, 0.28, 0.55, 0.28, 0.2, s); llanta(m, s * 0.5, 0.23, -0.72, 0.23, 0.18, s); m.caja(s * 0.36, 0.1, 0.84, s * 0.26, 2.5, 0.98, { c: C.tinta }); }
  m.caja(-0.5, 2.08, -0.55, 0.5, 2.14, 0.4, { c: C.tinta });
  m.caja(-0.22, 0.72, -0.3, 0.22, 0.82, 0.12, { c: C.tinta }); m.caja(-0.22, 0.82, -0.36, 0.22, 1.35, -0.26, { c: C.tinta });
}
export function horquilla(m, carga = true) {
  m.caja(-0.45, 0.1, 0.98, 0.45, 0.6, 1.04, { c: C.acero }); for (const s of [-1, 1]) m.caja(s * 0.3, 0.06, 1.0, s * 0.18, 0.11, 2.1, { c: C.acero });
  if (carga) { tarima(m, 0, 0.11, 1.62); }
}
export function tarima(m, x, y, z, { alto = 1.15, c = C.madera } = {}) {
  for (const s of [-0.5, 0, 0.5]) m.caja(x + s - 0.05, y, z - 0.5, x + s + 0.05, y + 0.1, z + 0.5, { c: "#b98f5b" });
  m.caja(x - 0.6, y + 0.1, z - 0.5, x + 0.6, y + 0.15, z + 0.5, { c: "#b98f5b" });
  m.caja(x - 0.55, y + 0.15, z - 0.46, x + 0.55, y + 0.15 + alto, z + 0.46, { c, p: P.CARTON, q: 11, g: 0.1 });
}
