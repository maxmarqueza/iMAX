// Acceso del parque: pórtico con el logo, caseta de vidrio y plumas. Centrado en x = 0; el frente mira a +z.
import { Malla, P, C } from "./malla.js";
import { A, persona } from "./nave.js";

export const PLUMAS = [[-1.75, 1.08, 0.9, -1], [1.75, 1.08, 0.9, 1]];     // eje x, y, z y hacia qué lado crece

export function portico(m, gm) {
  const W = 19.5, H = 8.2, o = { c: C.tinta2, g: 0.55, seg: 2.4 };
  // dos apoyos en L y una losa volada
  for (const s of [-1, 1]) {
    m.caja(s * W, 0, -1.7, s * (W - 1.5), H, 1.7, { ...o, p: P.PANEL, q: 60 });
    m.caja(s * (W + 0.05), 0, 1.7, s * (W - 1.55), H, 1.78, { c: C.amarillo });
  }
  m.caja(-W, H, -2.6, W, H + 1.9, 2.6, { c: C.blanco, g: 0.35, seg: 2.4 });
  m.caja(-W - 0.02, H + 0.18, -2.62, W + 0.02, H + 0.36, 2.64, { c: C.amarillo });
  m.caja(-W + 0.4, H - 0.08, -2.2, W - 0.4, H, 2.2, { c: C.tinta });
  for (let x = -16.5; x <= 16.6; x += 3) m.caja(x - 1.0, H - 0.12, -0.14, x + 1.0, H - 0.07, 0.14, { c: C.luz, e: 1 });
  // letrero
  if (A.logo) m.calca([-3.1, H + 0.42, 2.63], [3.1, H + 0.42, 2.63], [3.1, H + 1.88, 2.63], [-3.1, H + 1.88, 2.63], A.logo, { c: C.blanco });
  // tablero luminoso colgado del pórtico
  m.caja(-7.5, H - 2.25, 1.75, 7.5, H - 0.2, 2.15, { c: C.noche, g: 0.7 }); m.caja(-7.6, H - 2.35, 1.7, 7.6, H - 2.25, 2.22, { c: C.amarillo }); for (const x of [-5, 5]) m.caja(x - 0.1, H - 0.2, 1.85, x + 0.1, H, 2.05, { c: C.tinta });
  // isla central con caseta
  m.caja(-1.6, 0, -5.4, 1.6, 0.18, 4.2, { c: C.concreto, seg: 0 });
  m.caja(-1.62, 0, 4.2, 1.62, 0.7, 4.6, { c: C.amarillo, p: P.RIESGO, q: 7 });
  m.caja(-1.15, 0.18, -2.4, 1.15, 1.12, 1.0, { c: C.tinta2, g: 0.5 });
  m.caja(-1.45, 3.0, -2.8, 1.45, 3.24, 1.5, { c: C.blanco }); m.caja(-1.46, 2.94, -2.82, 1.46, 3.0, 1.52, { c: C.amarillo });
  for (const x of [-1.12, 1.12]) for (const z of [-2.36, -0.7, 0.96]) m.caja(x - 0.04, 1.12, z - 0.04, x + 0.04, 3.0, z + 0.04, { c: C.noche });
  m.caja(-0.9, 2.9, -2.0, 0.9, 2.94, 0.6, { c: C.luz, e: 1 });
  m.caja(-0.5, 1.12, 0.5, 0.5, 1.18, 0.9, { c: C.madera }); m.caja(-0.25, 1.2, 0.72, 0.25, 1.52, 0.76, { c: C.noche }); persona(m, 0.1, 0.35, -0.2, 0, { casco: false, sentada: false });
  if (gm) { gm.caja(-1.13, 1.12, -2.38, 1.13, 3.0, 0.98, { caras: "xXzZ" }); }
  // columnas de las plumas y semáforos
  for (const [x, , z] of PLUMAS) { m.caja(x - 0.24, 0, z - 0.24, x + 0.24, 1.2, z + 0.24, { c: C.amarillo, g: 0.4 }); m.caja(x - 0.26, 1.2, z - 0.26, x + 0.26, 1.28, z + 0.26, { c: C.tinta }); }
  for (const s of [-1, 1]) { m.caja(s * 9.1, 0, 0.75, s * 9.3, 1.0, 1.05, { c: C.tinta }); m.caja(s * 9.0, 1.0, 0.72, s * 9.4, 1.08, 1.08, { c: C.amarillo }); }
  // cámaras y macetas
  for (const s of [-1, 1]) { m.caja(s * 9.1, H - 0.5, 1.9, s * 9.4, H - 0.12, 2.0, { c: C.noche }); m.caja(s * 9.05, H - 0.62, 1.9, s * 9.45, H - 0.42, 2.7, { c: C.hueso }); }
}
export function pluma(m, s) {
  // brazo de 7.2 m con franjas, a partir del eje
  m.caja(0, -0.07, -0.05, s * 7.0, 0.07, 0.05, { c: C.amarillo, p: P.RIESGO, q: 14, g: 0.3 });
  m.caja(-s * 0.1, -0.13, -0.09, s * 0.55, 0.13, 0.09, { c: C.tinta }); m.caja(s * 3.55, -0.2, 0.05, s * 4.05, 0.2, 0.08, { c: "#ff3b2e", e: 0.25 });
}
