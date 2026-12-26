// Los tres íconos de Manufactura: la prensa sobre su piso, la energía que llega y la luz del diente de sierra.
import { va, recto } from "../../../comun/industria/iconos.js";

// La prensa baja y el piso reparte el golpe hacia abajo
export const piso = { dura: 4.8, dibuja(d, t) {
  const c = t % 2.4, baja = c < .9 ? va(c, .45, .42) : 1 - va(c, 1.25, .7), y = Math.round(baja * 9), golpe = recto(c, .84, .75);
  d.caja(16, 10, 40, 8).linea(18, 18, 18, 46).linea(22, 18, 22, 46).linea(49, 18, 49, 46).linea(53, 18, 53, 46);   // corona y columnas
  d.linea(35, 18, 35, 22 + y).linea(36, 18, 36, 22 + y).caja(25, 22 + y, 22, 7).caja(26, 40, 20, 6);                // carro y mesa
  d.linea(4, 46, 68, 46).linea(4, 47, 68, 47).linea(4, 54, 68, 54);                                                // firme
  for (const x of [20, 51]) d.linea(x, 47, x, 51).linea(x - 1, 51, x + 1, 51);                                      // anclas
  if (golpe > 0 && golpe < 1) for (const [i, r] of [[0, 4], [1, 9], [2, 14]]) if (golpe * 3 > i && golpe * 3 < i + 1.9) d.arco(35.5, 54, r + 2, 25, 155);
  for (let x = 8; x < 66; x += 7) d.punto(x, 58 + (x % 2) * 3);
} };

// Del poste al transformador y del transformador a la nave
export const energia = { dura: 5, dibuja(d, t) {
  d.linea(12, 12, 12, 58).linea(13, 12, 13, 58).linea(5, 16, 20, 16).linea(7, 21, 18, 21).lleno(5, 13, 2, 3).lleno(18, 13, 2, 3);
  d.caja(26, 40, 14, 18).linea(29, 44, 29, 54).linea(33, 44, 33, 54).linea(37, 44, 37, 54).linea(30, 36, 30, 40).linea(36, 36, 36, 40);
  d.poli([[48, 58], [48, 36], [55, 30], [55, 36], [62, 30], [62, 36], [68, 31]]).linea(68, 31, 68, 58).caja(55, 46, 7, 12);
  d.linea(3, 58, 69, 58); d.curva([19, 16], [22, 30], [26, 34], [30, 36]); d.linea(40, 49, 48, 49);
  const pulso = (p, f) => { if (p >= 0 && p <= 1) d.bola(...f(p), 2); };
  for (const k of [0, 1.25, 2.5, 3.75]) { const u = ((t + 5 - k) % 5) / 1.25; if (t === 0 && k) continue; pulso(u, p => { const q = 1 - p; return [q ** 3 * 19 + 3 * q * q * p * 22 + 3 * q * p * p * 26 + p ** 3 * 30, q ** 3 * 16 + 3 * q * q * p * 30 + 3 * q * p * p * 34 + p ** 3 * 36]; }); pulso(u - 1, p => [40 + 8 * p, 49]); }
  if (Math.floor(t * 2.5) % 2 || t === 0) d.lleno(57, 49, 3, 3);
} };

// El vidrio mira al norte y el sol sube y baja del otro lado, sobre la lámina: adentro la luz llega pareja
export const luz = { dura: 7, dibuja(d, t) {
  const k = .5 - .5 * Math.cos(2 * Math.PI * (t / 7 + .36)), a = Math.PI * (1.17 + .25 * k), sx = 36 + 29 * Math.cos(a), sy = 32 + 25 * Math.sin(a); d.dentro(0, 0, 72, 24, () => { d.circulo(sx, sy, 3); for (let i = 0; i < 8; i++) { const g = i * Math.PI / 4; d.linea(sx + 5 * Math.cos(g), sy + 5 * Math.sin(g), sx + 6.4 * Math.cos(g), sy + 6.4 * Math.sin(g)); } });
  d.poli([[8, 58], [8, 34], [22, 24], [22, 34], [36, 24], [36, 34], [50, 24], [50, 34], [64, 24], [64, 58]]).linea(4, 58, 68, 58);
  for (const x of [22, 36, 50, 64]) { d.linea(x - 1, 26, x - 1, 33); for (let i = 0; i < 3; i++) { const f = (t * .55 + i * .34) % 1, y0 = 36 + f * 18; if (x < 64 || i < 9) d.linea(x - 4 - f * 5 - i, y0, x - 5 - f * 5 - i, y0 + 2); } }
  d.caja(18, 50, 12, 8).caja(40, 48, 14, 10).linea(44, 52, 50, 52);
} };
