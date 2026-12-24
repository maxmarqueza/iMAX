// Lo que se ve bajo la línea de terreno que abre cada sección (data-corte="…"). Cada uno devuelve: y(x) = cuánto baja el suelo en x · libre(x,y) = dónde no hay tierra · raya = líneas finas [x0,y0,x1,y1] · todo en px, y=0 es la línea.
// arriba (opcional): px que necesita por encima de la línea para lo que se para en ella. Es del chat «Inicio y transiciones»; los demás solo eligen cuál usar
const caja = (a, b, c, d) => [[a, b, c, b], [c, b, c, d], [c, d, a, d], [a, d, a, b]];
export const CORTES = {
  liso: () => ({ y: () => 0, libre: () => false, raya: [] }),
  // la rampa que baja al andén, con su muro
  anden: (w, h) => { const a = w * (w < 700 ? .5 : .62), L = Math.min(230, w * .4), z = Math.min(26, h * .3), y = (x) => { const u = (x - a) / L; return u < 0 || u > 1 ? 0 : z * (u < .72 ? (u / .72) ** 2 * (3 - 2 * u / .72) : 1); }; return { y, libre: () => false, raya: [[a + L, z, a + L, 0]] }; },
  // zapatas con su dado, una por columna
  cimientos: (w, h) => { const p = w < 700 ? 128 : 192, n = Math.floor((w - 60) / p), x0 = (w - (n - 1) * p) / 2, c = Array.from({ length: n }, (_, i) => x0 + i * p), H = Math.min(34, h * .36); return { y: () => 0, libre: (x, y) => c.some((k) => (Math.abs(x - k) < 6 && y < H) || (Math.abs(x - k) < 24 && y >= H - 1 && y < H + 11)), raya: c.flatMap((k) => [[k - 6, 0, k - 6, H], [k + 6, 0, k + 6, H], [k - 6, H, k - 24, H], [k + 6, H, k + 24, H], [k - 24, H, k - 24, H + 11], [k + 24, H, k + 24, H + 11], [k - 24, H + 11, k + 24, H + 11]]) }; },
  // tubería con sus pozos de visita
  redes: (w, h) => { const H = Math.min(44, h * .44), p = w < 700 ? 190 : 330, c = Array.from({ length: Math.ceil(w / p) + 1 }, (_, i) => p * (i + .5)); return { y: () => 0, libre: (x, y) => (y > H - 6 && y < H + 6) || c.some((k) => Math.abs(x - k) < 11 && y < H + 13), raya: [[0, H - 6, w, H - 6], [0, H + 6, w, H + 6], ...c.flatMap((k) => [[k - 11, 0, k - 11, H + 13], [k + 11, 0, k + 11, H + 13], [k - 11, H + 13, k + 11, H + 13]])] }; },
};
export { caja };
