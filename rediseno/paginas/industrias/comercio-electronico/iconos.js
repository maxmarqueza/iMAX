// Los tres íconos de Comercio electrónico: muchas puertas, la caja que se cierra y la ruta a la ciudad.
import { va, recto, punta } from "../../../comun/industria/iconos.js";

// Las puertas abren por turnos y de cada una sale una camioneta
export const puertas = { dura: 8, dibuja(d, t) {
  d.poli([[4, 46], [4, 20], [16, 13], [16, 20], [28, 13], [28, 20], [40, 13], [40, 20], [52, 13], [52, 20], [67, 12], [67, 46]]).linea(2, 46, 69, 46);
  [8, 23, 38, 53].forEach((x, i) => {
    const u = (t + 11.2 - i * 2) % 8, abre = va(u, .1, .5) * (1 - va(u, 2.1, .5)), y = 26, h = 19, tapa = Math.round(h * (1 - abre));
    d.caja(x, y, 11, h + 1); d.dentro(x, y, 11, h, () => { for (let k = 0; k < tapa; k += 3) d.linea(x, y + tapa - k, x + 10, y + tapa - k); });
    const s = recto(u, .6, 2); if (s > 0 && s < 1) { const yy = Math.round(33 + s * 34); d.dentro(0, 27, 72, 42, () => { d.taza(x + 1, yy, 9, 12); d.linea(x + 2, yy + 4, x + 8, yy + 4).punto(x + 2, yy + 9).punto(x + 8, yy + 9); }); }
  }); d.linea(2, 70, 69, 70, 3);
} };

// Se cierra la caja, se le pone cinta y etiqueta, y sigue la que viene
export const empaque = { dura: 6, dibuja(d, t0) {
  const t = (t0 + 2.9) % 6, cierra = va(t, .5, .8), cinta = recto(t, 1.5, .5), pega = va(t, 2.2, .5), sale = t < 3.6 ? 0 : va(t, 3.6, 1.4), viene = t < 4.2 ? 0 : va(t, 4.2, 1.4);
  const caja = (x, c, k, e) => { d.caja(x, 28, 30, 24); const a = (1 - c) * 100 * Math.PI / 180, L = 15; for (const [bx, s] of [[x, 1], [x + 29, -1]]) d.linea(bx, 28, bx + s * L * Math.cos(a), 28 - L * Math.sin(a)); if (k > 0) d.linea(x + 14, 28, x + 14, 28 + 9 * k).linea(x + 15, 28, x + 15, 28 + 9 * k); if (e > 0) { const y = Math.round(40 - (1 - e) * 26); d.taza(x + 18, y, 9, 8).linea(x + 20, y + 3, x + 24, y + 3).linea(x + 20, y + 5, x + 23, y + 5); } };
  d.dentro(3, 4, 66, 49, () => { caja(21 + Math.round(56 * sale), cierra, cinta, pega); if (viene > 0) caja(-35 + Math.round(56 * viene), 0, 0, 0); });
  d.linea(3, 53, 68, 53).linea(3, 58, 68, 58).arco(4, 55.5, 2.5, 90, 270).arco(67, 55.5, 2.5, -90, 90); const g = Math.round((sale || 0) * 24) % 8; for (let x = 9 + g; x < 66; x += 8) d.punto(x, 55).punto(x, 56);
} };

// De la nave a la puerta del cliente
export const ruta = { dura: 7.4, dibuja(d, t0) {
  const t = (t0 + 5.2) % 7.4, borra = recto(t, 6, 1.1);                                                              // empieza con la ruta hecha
  const A = [[14, 52], [30, 60], [24, 34], [40, 38]], B = [[40, 38], [52, 41], [46, 24], [55, 25]], f = va(t, .4, 2.8), a = Math.min(1, f * 1.7), b = Math.max(0, (f * 1.7 - 1) / .7);
  d.poli([[5, 52], [5, 42], [11, 37], [11, 42], [17, 37], [17, 52]], true); if (borra < 1) { d.curva(...A, 2, a); if (b > 0) d.curva(...B, 2, b); if (borra > 0) { const n = borra * 1.7; for (let i = 0; i <= 60 * Math.min(1, n); i++) d.borra(...punta(...A, i / 60).map(v => Math.round(v) - 1), 3, 3); for (let i = 0; i <= 40 * Math.max(0, n - 1) / .7; i++) d.borra(...punta(...B, i / 40).map(v => Math.round(v) - 1), 3, 3); d.poli([[5, 52], [5, 42], [11, 37], [11, 42], [17, 37], [17, 52]], true); } }
  const [px, py] = b > 0 ? punta(...B, b) : punta(...A, a); if (f > 0 && f < 1) d.bola(px, py, 3);
  const cae = va(t, 3.1, .5) * (1 - va(t, 6.6, .5)), y = Math.round(-16 * (1 - cae)); if (cae > 0) d.mueve(0, y, () => { d.arco(56, 15, 7, 150, 390).linea(50, 18, 56, 26).linea(62, 18, 56, 26).circulo(56, 15, 2.4); });
  if (t > 3.6 && t < 4.6) { const r = recto(t, 3.6, 1); d.arco(56, 27, 3 + 9 * r, 20, 160); }
  d.caja(34, 46, 5, 6).caja(41, 50, 6, 5).caja(60, 36, 5, 7).caja(49, 44, 6, 6).caja(26, 22, 5, 5).caja(34, 17, 6, 6);
} };
