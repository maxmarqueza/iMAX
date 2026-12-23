// Medidas (las mismas de historia/blender/natural.py) y colores de la portada natural. Opciones: a (la nave en esquina) y b (de frente); de la a salen c (más cerca), d (a ras del pasto) y e (desde lo alto). Cada una con su toma ancha y su toma alta para celular
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), fila = (l) => new Float32Array(l.flatMap(hex));
export const O = {
  // horizonte: a qué altura de la pantalla · aire: lo menos que baja del texto · an: ancho de la imagen contra la pantalla · cen y eje: qué punto de la imagen queda en qué punto de la pantalla
  // pie: cuánto baja la plaza del horizonte · alto: cuánto sube el techo · pasto: lo menos que se ve de pasto enfrente (pie y alto, contra el ancho de la imagen)
  marco: { "a-ancha": { hor: .52, aire: .10, an: 1.03, cen: .5, eje: .5 }, "b-ancha": { hor: .52, aire: .10, an: 1.03, cen: .5, eje: .515 }, "a-alta": { hor: .475, aire: .075, an: 1.14, cen: .5, eje: .5 }, "b-alta": { hor: .475, aire: .075, an: 1.14, cen: .5, eje: .5 },
    "c-ancha": { hor: .535, aire: .13, an: 1.03, cen: .5, eje: .5, pie: .2178, alto: .0421, pasto: .135 }, "d-ancha": { hor: .59, aire: .20, an: 1.03, cen: .5, eje: .5, pie: .1752, alto: .0767, pasto: .14 }, "e-ancha": { hor: .485, aire: .10, an: 1.03, cen: .5, eje: .5, pie: .2554, alto: .003, pasto: .115 }, "c-alta": { hor: .475, aire: .075, an: 1.105, cen: .5, eje: .484 }, "d-alta": { hor: .505, aire: .11, an: 1.14, cen: .5, eje: .478 }, "e-alta": { hor: .465, aire: .07, an: 1.14, cen: .5, eje: .5 } },
  // acceso: la cubierta de la caseta, que da sombra a los tráileres que pasan debajo
  andenes: [0, 1, 2, 3, 4, 5, 6].map((i) => [15.14 + 12 * i - 2.89, 15.14 + 12 * i + 3.14]), alero: [8, 96], acceso: [121.3, 143, 14.6, 21.6], espejo: [-21, -17.6, 5.4, -9.4], astas: [[9.2, -22.4, 0], [9.2, -17.4, .7], [9.2, -12.4, 1.5]], viento: [.94, -.34],
  gente: [[[-20, -5.7], [7.6, -5.7], 1.2, 0, 0], [[7.4, -6.8], [-18, -6.8], 1.12, .55, 1], [[-22.6, -18.9], [7.4, -18.9], 1.16, .8, 0], [[7.6, -19.6], [7.6, -4.6], 1.05, .1, 1], [[-23.3, -5.2], [-23.3, -19.4], 1.18, .35, 0]],
};
// el horizonte va debajo del texto y, en ventanas bajitas, sube lo necesario para que siempre quede pasto a la vista enfrente sin que el techo toque las letras
export const horizonte = (M, W, H, texto) => { const s = W * M.an, alto = s * (M.alto || 0); if (H < 481) return Math.max(H * .47, M.pie ? texto + 10 + alto : 0); const y = Math.max(H * M.hor, texto + H * M.aire); return M.pie ? Math.min(y, Math.max(texto + H * .035 + alto, H * (1 - M.pasto) - s * M.pie)) : y; };
export const COLOR = { cieloF: fila(["#005fc6", "#0264cb", "#2678d4"]), nubeF: hex("#7fb4ef"), nubeT: hex("#a6cdf8"), grano: "#12326a" };
