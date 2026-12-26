// Los tres íconos de Logística: el tráiler que baja a su andén, la vuelta en el patio y la carga que cruza la nave.
import { va, recto, punta } from "../../../comun/industria/iconos.js";

// De lado: el patio y el piso de la nave están al mismo nivel; la rampa baja hacia la cortina y ahí la caja queda al ras
const PISO = 49, HONDO = 6, suelo = x => PISO + HONDO * recto(x, 10, 30);
export const andenes = { dura: 8.4, dibuja(d, t) {
  const s = 46 * (t < 4.9 ? va(t, 3, 1.5) : 1 - va(t, 5, 2.1)), y0 = suelo(20 - s), m = (suelo(34 - s) - y0) / 14, caja = x => y0 - HONDO + m * (x - 20 + s);   // s: cuánto se ha alejado; la caja se inclina con sus llantas
  d.poli([[45, 30], [45, 19], [53, 13], [53, 19], [61, 13], [61, 19], [68, 14]]).lleno(39, 29, 7, 2);                // techo de sierra y marquesina
  d.dentro(2, 0, 43, LADO, () => {
    const a = 16 - s, b = 44 - s; d.poli([[b, caja(b) - 15], [a, caja(a) - 15], [a, caja(a)], [b, caja(b)]], s > .5);   // atracada va abierta; al salir, cerrada
    d.mueve(-s, Math.round(suelo(9 - s)) - 53, () => d.poli([[14, 50], [4, 50], [4, 41], [8, 34], [14, 34], [14, 50]]));
    for (const l of [8, 20, 31, 37]) { const x = Math.round(l - s), y = Math.round(suelo(x)) - 3; d.borra(x - 2, y - 2, 5, 5).circulo(x, y, 2); }
  });
  for (const k of [0, 1]) d.poli([[3, PISO + k], [10, PISO + k], [40, PISO + HONDO + k], [45 + k, PISO + HONDO + k], [45 + k, PISO + k], [68, PISO + k]]);         // patio, rampa y piso
  const a = va(t, .5, 1), b = va(t, 1.7, 1), tarima = (x, llego) => { const z = llego ? x - s : x; d.taza(z, Math.round(z > 41 ? PISO : caja(z + 3)) - 7, 7, 7); };
  if (t < 4.6) d.dentro(2, 0, 67, PISO, () => { tarima(49 - 28 * a, a >= 1); tarima(59 - 29 * b, b >= 1); });         // dos tarimas pasan derecho a la caja y se van con ella
  if (t > 6.2) { const c = 21 * recto(t, 6.6, 1.2); d.dentro(46, 0, 23, PISO, () => d.taza(70 - c, PISO - 7, 7, 7).taza(80 - c, PISO - 7, 7, 7)); }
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
