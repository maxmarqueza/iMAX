// Los tres íconos de Almacenamiento: el rack que se llena, el pasillo libre de columnas y el piso a nivel.
import { va, recto } from "../../../comun/industria/iconos.js";

// Nivel por nivel hasta la altura libre; a un lado, la regla que la mide
export const altura = { dura: 7.6, dibuja(d, t0) {
  const t = t0 === 0 ? 0 : (t0 + 5.6) % 7.6;                                                                       // empieza lleno, se vacía y se vuelve a llenar
  const N = [48, 37, 26, 15], quedan = t < 6.2 ? 1 : 1 - recto(t, 6.2, .9);
  d.linea(6, 10, 66, 10).linea(6, 58, 66, 58).linea(24, 13, 24, 58).linea(43, 13, 43, 58).linea(62, 13, 62, 58); for (const y of [47, 36, 25]) d.linea(24, y, 62, y);
  const h = t === 0 ? 1 : va(t, .3, 4.6), y1 = 57 - Math.round(44 * h); d.linea(12, 57, 12, y1).linea(9, y1, 15, y1).linea(9, 57, 15, 57); for (let y = 46; y > y1; y -= 11) d.linea(10, y, 14, y);
  N.forEach((y, i) => [26, 45].forEach((x, k) => { const n = i * 2 + k, s = t === 0 ? 1 : recto(t, .5 + n * .55, .35); if (s <= 0 || quedan <= n / 8 && t > 6.2) return; const dy = t === 0 ? 0 : -Math.round((1 - s) * 5); d.caja(x, y + 1 + dy, 15, 8).linea(x + 7, y + 1 + dy, x + 7, y + 3 + dy); }));
} };

// En planta: las columnas viven dentro del rack y el montacargas pasa derecho
export const pasillo = { dura: 6, dibuja(d, t) {
  for (const y of [10, 48]) { d.caja(6, y, 60, 14).linea(6, y + 7, 65, y + 7); for (const x of [16, 26, 46, 56]) d.linea(x, y, x, y + 13); for (const x of [11, 36, 61]) d.borra(x - 2, y + 4, 6, 6).lleno(x - 1, y + 5, 4, 4); }
  const p = (t / 6 + .3) % 1, x = Math.round(-14 + 100 * p); d.linea(4, 36, 68, 36, 2);
  d.dentro(3, 25, 66, 22, () => { d.borra(x - 9, 31, 25, 11).caja(x - 8, 32, 11, 9).caja(x - 5, 34, 5, 5).linea(x + 3, 34, x + 11, 34).linea(x + 3, 38, x + 11, 38).caja(x + 5, 32, 9, 9); });
} };

// El nivel se mece hasta que la burbuja queda al centro
export const nivel = { dura: 5.6, dibuja(d, t) {
  const amort = t === 0 ? 0 : Math.cos(t * 4.4) * Math.exp(-t * .95) * recto(t, 0, .4), g = amort * .2, cx = 35.5, cy = 38, p = (a, b) => [cx + a * Math.cos(g) - b * Math.sin(g), cy + a * Math.sin(g) + b * Math.cos(g)];
  d.poli([p(-27, -7), p(27, -7), p(27, 7), p(-27, 7)], true).poli([p(-10, -4), p(10, -4), p(10, 3), p(-10, 3)], true); const b = -amort * 6.5; d.poli([p(-3.5, -4), p(-3.5, 3)]).poli([p(3.5, -4), p(3.5, 3)]);
  const [bx, by] = p(b, -.5); d.lleno(Math.round(bx) - 1, Math.round(by) - 1, 4, 3); d.linea(4, 54, 68, 54).linea(4, 55, 68, 55); for (let x = 9; x < 68; x += 9) d.linea(x, 57, x, 60);
  const l = t < 3.2 ? 0 : va(t, 3.2, .9), yq = 22; if (l > 0) d.linea(35 - 31 * l, yq, 35 + 32 * l, yq, 2); if (l >= 1 || t === 0) d.poli([[30, 17], [34, 21], [42, 13]]);
} };
