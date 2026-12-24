// De la respuesta a las medidas, en metros. Las usan el dibujo de /contacto/ y la planta del inicio, para que los dos digan lo mismo.
// Las proporciones son ilustrativas: salen de la superficie y de lo que ocupan los andenes, no de una nave en particular.
export const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), PASO = 5.2, FONDO = 36, SIERRA = 2.5, FRANJA = 176, CALLE = 16, LOTE = 58;
export function medidasNave({ m2, andenes, oficinas }) {
  const A = lim(m2, 200, 150000), n0 = Math.sqrt(A * 1.9), of = oficinas ? lim(n0 * .24, 8, 17) : 0, libre = 6 + (of ? of + 7 : 4), L0 = Math.max(n0, Math.min(andenes * PASO + libre, Math.sqrt(A * 3.6))), dientes = Math.max(2, Math.round(L0 / 9.5)), L = L0, caben = Math.max(0, Math.floor((L - libre) / PASO)), frente = Math.min(andenes, caben);
  return { L, W: A / L, dientes, of, frente, atras: andenes - frente };
}
export const medidasLote = ({ m2 }) => { const A = lim(m2, 500, 400000), L = Math.sqrt(A * 1.45); return { L, W: A / L }; };
export function medidasParque({ m2 }) { const A = lim(m2, 20000, 2000000), W0 = Math.sqrt(A / 1.55), n = Math.max(1, Math.round(W0 / FRANJA)), W = n === 1 ? lim(W0, 96, FRANJA * 1.2) : n * FRANJA; return { L: A / W, W, franjas: n }; }
