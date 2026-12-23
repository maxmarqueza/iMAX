// Las dos portadas institucionales: a, la sede en perspectiva · b, la fachada de frente. Medidas en metros, las mismas de historia/blender/insti.py
const andenes = (l) => l.map((x) => [x - 2.89, x + 3.14]);
// encuadre: [ancho de la imagen contra la pantalla, dónde queda el centro, arriba y abajo de lo que importa (en anchos de imagen)]
export const OPS = {
  a: { dx: 0, marco: { ancha: [1.03, .5, .148, .492], alta: [1.24, .5, .335, .90] }, andenes: andenes([0, 1, 2, 3, 4, 5, 6].map((i) => 15.14 + 12 * i)), alero: [8, 96], espejo: [-21, -17, 6, -8.4],
    astas: [[9.2, -17.2, 0], [9.2, -13.6, .7], [9.2, -10, 1.5]], viento: [.94, -.34], lado: (h) => (h < .64 ? 1 : -1),
    gente: [[[-20, -5.7], [7.6, -5.7], 1.2, 0, 0], [[7.4, -6.6], [-18, -6.6], 1.12, .55, 1], [[12.6, -34], [12.6, -4.2], 1.25, .3, 0], [[-22.6, -18.6], [7.4, -18.6], 1.16, .8, 0], [[13.4, -5], [13.4, -30], 1.05, .1, 1]] },
  b: { dx: 3, marco: { ancha: [1.10, .5, .226, .452], alta: [1.16, .5, .30, .98] }, andenes: andenes([18.14, 30.14, 42.14, -18.14, -30.14, -42.14]), alero: [-52, 52], hueco: 14, espejo: [-5.2, -34, 5.2, -8],
    astas: [[-15.2, -9, 0], [15.2, -9, .9]], viento: [1, 0], lado: null,
    gente: [[[-6.45, -36], [-6.45, -5.4], 1.2, 0, 0], [[6.45, -5.6], [6.45, -36], 1.12, .4, 1], [[6.2, -36], [6.6, -5.4], 1.25, .85, 0], [[-46, -36.3], [11, -36.3], 1.2, .2, 1], [[9, -36.9], [-50, -36.9], 1.28, .62, 0]] },
};
