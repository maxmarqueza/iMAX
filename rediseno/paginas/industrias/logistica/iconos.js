// Los tres íconos de Logística: el tráiler que baja a su andén, la vuelta en el patio y la carga que cruza la nave.
import { va, recto, punta } from "../../../comun/industria/iconos.js";

// De lado: la rampa baja hacia la cortina y la caja queda al ras del piso de la nave
export const andenes = { dura: 8.4, dibuja(d, t) {
  const sale = va(t, 3, 1.5), entra = va(t, 5, 2.1), lejos = t < 4.9 ? sale : 1 - entra, x = -46 * lejos, sube = -6 * Math.min(1, 46 * lejos / 15);
  d.linea(3, 53, 29, 53).linea(29, 53, 45, 59).linea(45, 59, 45, 45).linea(45, 45, 68, 45);                          // patio, rampa y piso
  d.poli([[45, 26], [45, 15], [53, 9], [53, 15], [61, 9], [61, 15], [68, 10]]).lleno(39, 25, 7, 2);                  // techo de sierra y marquesina
  d.dentro(2, 0, 43, LADO, () => d.mueve(x, sube, () => { d.poli([[44, 28], [16, 28], [16, 45], [44, 45]]).circulo(37, 50, 3).circulo(29, 50, 3); d.poli([[14, 48], [4, 48], [4, 40], [8, 33], [14, 33], [14, 48]]).circulo(9, 50, 3).linea(15, 48, 25, 48); }));
  const a = va(t, .5, 1), b = va(t, 1.7, 1), dentro = t < 4.6;                                                       // dos tarimas pasan derecho a la caja
  d.dentro(17, 28, 51, 17, () => { if (dentro) d.mueve(x, sube, () => d.taza(48 - 28 * a + 1, 38, 7, 7)); if (dentro) d.mueve(b >= 1 ? x : 0, b >= 1 ? sube : 0, () => d.taza(59 - 29 * b, 38, 7, 7)); });
  if (t > 6.2) { const c = recto(t, 6.6, 1.2); d.taza(70 - 21 * c, 38, 7, 7); d.dentro(46, 30, 22, 15, () => d.taza(80 - 21 * c, 38, 7, 7)); }
} };
const LADO = 72;

// Desde arriba: pasa frente a los andenes, quiebra y regresa de reversa a su lugar
export const patio = { dura: 8, dibuja(d, t) {
  d.linea(6, 14, 66, 14); for (const x of [10, 21, 32, 43, 54, 65]) d.linea(x - 4, 15, x - 4, 21);
  const camion = (x, y, gx, gy) => { const n = Math.hypot(gx, gy) || 1, ux = gx / n, uy = gy / n, p = (a, b) => [x + ux * a - uy * b, y + uy * a + ux * b]; d.poli([p(-11, -4), p(6, -4), p(6, 4), p(-11, 4)], true).poli([p(8, -3), p(12, -3), p(12, 3), p(8, 3)], true).linea(...p(6, 0), ...p(8, 0)); };
  const A = [[-14, 34], [22, 34], [43, 32], [43, 54]], B = [[43, 54], [43, 46], [33, 44], [33, 29]], S = [[33, 29], [33, 52], [52, 58], [92, 58]];
  const tan = (C, s, k = 1) => { const a = punta(...C, Math.max(0, s - .03)), b = punta(...C, Math.min(1, s + .03)); return [(b[0] - a[0]) * k, (b[1] - a[1]) * k]; };
  if (t < 1.4) { const q = 1 - recto(t, .8, .6); if (q > 0) d.curva(...A, 2, q).curva(...B, 2, q); }
  if (t < 2.6) { const s = va(t, .9, 1.6) * .999; camion(...punta(...S, s), ...(s < .01 ? [0, 1] : tan(S, s))); }
  else { const s = va(t, 2.9, 1.7), r = va(t, 4.9, 1.6); d.curva(...A, 2, s); if (r > 0) d.curva(...B, 2, r); if (r === 0) camion(...punta(...A, s), ...tan(A, s)); else camion(...punta(...B, r), ...tan(B, Math.min(.98, r), -1)); }
} };

// La nave en planta: entra por un lado, sale por el otro y nadie se cruza
export const cruce = { dura: 6, dibuja(d, t) {
  const Y = [24, 36, 48]; d.linea(16, 14, 56, 14).linea(16, 58, 56, 58); for (const x of [16, 56]) { let a = 14; for (const y of Y) { d.linea(x, a, x, y - 5); a = y + 5; } d.linea(x, a, x, 58); }
  for (const y of Y) d.linea(6, y, 66, y, 1);
  Y.forEach((y, i) => { const p = (t / 6 + [.42, .08, .74][i]) % 1, x = -6 + 84 * p; d.dentro(3, 0, 66, LADO, () => { d.taza(Math.round(x) - 3, y - 3, 7, 7); d.punto(Math.round(x), y - 2); }); });
} };
