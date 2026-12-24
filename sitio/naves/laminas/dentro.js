// «La nave, por dentro»: corte a lo largo. Se quitó el frente y se ve todo: energía, oficinas, racks, luz del diente de sierra, piso con sus zapatas y el tráiler en su rampa
import * as p from "./piezas.js";
const T = p.FILO.todo, PI = Math.PI, { CL, mat } = p, L = 50, D = 24, H = 9, SUBE = 2.6, DI = 7, W = L / DI, AND = [4.2, 12, 19.8], OFI = 9.4;
const nivel = (x) => (x > L && x < L + 17 ? p.rampaZ(-(x - L)) : 0);
export default {
  tam: [1600, 640], camara: { giro: 13, alto: 23, metros: 80, mira: [30.5, 8, 4.6] }, ajustes: { suelo: false, luz: [.6, .58, .36], calidad: .56 },
  celular: { tam: [390, 400], camara: { giro: 42, alto: 30, metros: 64, mira: [31, 8, 3.2] } },
  // por dónde pasa lo que se mueve, para que se esconda detrás de columnas, racks y del tráiler
  rutas: { pasillo: { puntos: [[26, 21], [26, 5]], ancho: 2, alto: 2.6 }, frente: { puntos: [[24.6, 3.4], [L - .4, 3.8]], ancho: 2.2, alto: 2.4 }, caja: { puntos: [[L + .3, 4.2, -.2], [L + 13, 4.2, .8]], ancho: 2, alto: 2.4 }, orilla: { puntos: [[OFI + 2, 1.1], [L - 2, 1.1]], ancho: .7, alto: 1.8 } },
  moviles: {
    cargado: { cuadros: 36, cierra: true, dibuja: (M, u) => M.dentro(mat(0, 0, 0, u * 2 * PI), () => p.carretilla(M, true)) }, vacio: { cuadros: 36, cierra: true, dibuja: (M, u) => M.dentro(mat(0, 0, 0, u * 2 * PI), () => p.carretilla(M, false)) }, tarima: { dibuja: (M) => p.tarima(M, 0, 0, 0, { a: 1, b: .95, h: 1.1, r: 0 }) },
    va: { cuadros: 10, cierra: true, dibuja: (M, u) => p.camina(M, u, -90) }, viene: { cuadros: 10, cierra: true, dibuja: (M, u) => p.camina(M, u, 90) },
  },
  dibuja(M) {
    // suelo de afuera, en corte
    p.tierra(M, -17, 82, nivel, { y: 0, hondo: 3.6, cambia: [0, L, L + 5.2, L + 17] });
    M.piso(-17, 0, 0, D + 6, 0, { t: 0, cl: CL.tinta }); M.hilo([-17, 0, 0], [0, 0, 0], { g: 1 });
    // el patio y las rampas
    M.caja(L + 17, 0, -.22, 82, D + 8, 0, { t: 0, T: { t: .02, d: [2, 4], j: .6, jt: .25 }, F: { t: .9 } }, "tf");
    for (const y of AND) { const a = 2.9; for (let k = 0; k < 14; k++) { const q = 17 * k / 14, r = 17 * (k + 1) / 14, z0 = nivel(L + q + .001), z1 = nivel(L + r - .001); M.cara([L + q, y - a, z0], [r - q, 0, z1 - z0], [0, 2 * a, 0], { t: .07 }); if (y === AND[0]) M.cara([L + q, 0, z0 - .22], [r - q, 0, z1 - z0], [0, 0, .22], { t: .9 }); } if (y !== AND[0]) M.caja(L, y - a - .15, -1.3, L + 15, y - a + .15, .45, { t: .02, f: T, g: .7 }, "tfid"); }
    for (const y of [AND[0] + 2.9 + .5, AND[1] + 2.9 + .5]) M.piso(L, y - .5, L + 17, y + 1.5, 0, { t: .02 }); M.piso(L, AND[2] + 2.9, L + 17, D + 8, 0, { t: .02 });
    M.cara([L, AND[0] - 2.9, nivel(L + .01)], [17, 0, 0], [0, .01, 0], { t: 0 });
    // firme y zapatas
    M.caja(0, 0, -.24, L, D, 0, { t: .96, T: { t: .01, d: [DI * 2, 6], j: .6, jt: .22 } }, "tf"); M.caja(L - .3, 0, -1.9, L, D, 0, { t: .96 }, "fd");
    for (let i = 0; i <= DI; i++) { const x = Math.min(L - .35, Math.max(.35, i * W)); M.caja(x - .3, -.02, -1.55, x + .3, 0, -.24, { t: 0, f: 10, g: .9 }, "f"); M.caja(x - 1, -.02, -2, x + 1, 0, -1.55, { t: 0, f: T, g: .9 }, "f"); for (const q of [-.7, -.35, 0, .35, .7]) M.hilo([x + q, -.05, -1.9], [x + q, -.05, -1.82], { g: 1.6 }); }
    // energía: del transformador al tablero, por abajo
    p.transformador(M, -7.4, 4, 90); M.cadena([[-7.4, -.05, 0], [-7.4, -.05, -1.05], [OFI + 1.2, -.05, -1.05], [OFI + 1.2, -.05, 0]], { g: 1.6 }); M.cadena([[-7.1, -.05, 0], [-7.1, -.05, -.8], [OFI + .9, -.05, -.8], [OFI + .9, -.05, 0]], { g: 1 });
    M.caja(OFI + .5, .5, 0, OFI + 1.6, 1.1, 2.2, { t: .1, f: T, g: .8, F: { d: [2, 1], j: .8, jt: .8 } }, "tfid"); for (const x of [.8, 1.25]) M.caja(OFI + x - .07, .44, 1.3, OFI + x + .07, .5, 1.5, { t: .9 }, "f");
    // muro del fondo, izquierdo (corte) y derecho con sus cortinas
    p.muro(M, "x", D, 0, L, H, { v: 1, rodapie: 2.7 }); M.caja(-.3, 0, 0, 0, D, H, { t: .96, I: { t: .02, d: [1, 1] } }, "fi"); p.muro(M, "y", -.3, 0, D, H, { cols: 4 });
    const der = (a, b, z0, z1, o) => M.cara([L - .02, b, z0], [0, a - b, 0], [0, 0, z1 - z0], o); { let y0 = 0; for (const y of [...AND, 99]) { const a = Math.min(D, y - 1.4); der(y0, a, 0, 2.7, { t: .16, d: [1, 9], j: .5, jt: .34 }); der(y0, a, 2.7, H, { t: .015, d: [Math.max(1, Math.round((a - y0) / .9)), 1], j: .5, jt: .22 }); if (y < 90) { der(y - 1.4, y + 1.4, 3.4, H, { t: .015, d: [3, 1], j: .5, jt: .22 }); } y0 = y + 1.4; } M.cara([L, 0, 0], [0, D, 0], [0, 0, H], { t: .02 }); M.caja(L - .3, 0, 0, L, .02, H, { t: .96 }, "f"); }
    for (const y of AND) { for (const s of [-1, 1]) M.caja(L - .12, y + s * 1.5 - .1, 0, L - .02, y + s * 1.5 + .1, 3.6, { t: 0, f: T, g: .7 }, "tfid"); M.caja(L - .55, y - 1.6, 3.4, L - .02, y + 1.6, 3.95, { t: 0, f: T, g: .8 }, "tfid"); if (y !== AND[0]) M.cara([L - .06, y + 1.4, .02], [0, -2.8, 0], [0, 0, 3.4], { t: .06, d: [1, 8], j: .6, jt: .5, f: T, g: .7 }); }
    // columnas al fondo y a media nave
    for (let i = 0; i <= DI; i++) for (const y of [8, 16, D - .4]) if (i > 1 || y > 13) p.columna(M, Math.min(L - .4, Math.max(.4, i * W)), y, H);
    for (let i = 1; i < DI; i++) M.caja(i * W - .2, .02, 0, i * W + .2, .42, H, { t: 0, f: 10, g: .9 }, "fid");
    // techo en diente de sierra. De la mitad para allá está puesto; de este lado se quitó la lámina y queda la armadura, para que se vea adentro
    for (let i = 0; i < DI; i++) { const a = i * W, b = a + W, desde = [0, 0, 0, 19.5, 14.5, 9.5, 4.5][i], puesto = desde > 0, prof = (y, g, t) => { M.hilo([a, y, H], [b, y, H], { g: g * 1.2, t }); M.hilo([a, y, H + SUBE], [b, y, H], { g: g * 1.2, t }); M.hilo([a, y, H], [a, y, H + SUBE], { g: g * 1.2, t }); for (const u of [.25, .5, .75]) { M.hilo([a + W * u, y, H], [a + W * u, y, H + SUBE * (1 - u)], { g: g * .7, t }); M.hilo([a + W * u, y, H], [a + W * (u - .25), y, H + SUBE * (1.25 - u)], { g: g * .7, t }); } };
      M.cara([a, -.02, H + SUBE - .3], [W, 0, -SUBE], [0, 0, .3], { t: 0, f: T, g: 1 }); M.caja(a - .16, -.03, H - .12, a + .16, .3, H + SUBE, { t: 0, f: T, g: .9 }, "tfi"); M.caja(a, -.03, H - .14, b, .2, H + .14, { t: 0, f: T, g: .9 }, "tf"); for (const u of [.25, .5, .75]) { M.hilo([a + W * u, -.04, H + .14], [a + W * u, -.04, H + SUBE * (1 - u) - .3], { g: 1.3 }); M.hilo([a + W * u, -.04, H + .14], [a + W * (u - .25), -.04, H + SUBE * (1.25 - u) - .3], { g: 1.3 }); }
      if (puesto) { const q = D - desde, n = Math.round(q / 1.1); M.cara([a, desde, H + SUBE], [W, 0, -SUBE], [0, q + .4, 0], { t: .01, d: [1, n], j: .42, jt: .2, f: T, g: .8, lt: .75 }); M.cara([a, D, H], [0, -q, 0], [0, 0, SUBE], { cl: CL.vidrio, t: .42, d: [n, 2], j: .55, jt: .75, f: T, g: .8 }); M.caja(a - .22, desde, H + SUBE - .26, a + .06, D + .4, H + SUBE + .08, { t: 0, f: T, g: .7 }, "tfi"); }
      if (puesto) { const q = D - desde; M.hilo([a, desde, H], [b, desde, H], { g: 1.2 }); M.tri([a, desde, H], [b, desde, H], [a, desde, H + SUBE], { t: .03 }); } for (const y of [12, D]) if (y < desde || !puesto) prof(y, .9, .8); const h = puesto ? desde : D; for (const u of [.02, .5, .98]) M.hilo([a + W * u, 0, H + SUBE * (1 - u)], [a + W * u, h, H + SUBE * (1 - u)], { g: .7, t: .5 }); M.hilo([a, 0, H], [a, h, H], { g: 1 }); }
    // oficinas en dos niveles
    const h2 = 3.5, FO = 7.6; M.caja(0, 0, h2 - .3, OFI, FO, h2, { t: .96, T: { t: .04, d: [8, 8], j: .4, jt: .18 } }, "tf"); M.caja(OFI, 0, 0, OFI + .16, FO, 2 * h2 - .3, { t: .9 }, "f"); M.cara([OFI, 0, .1], [0, FO, 0], [0, 0, 2 * h2 - .5], { cl: CL.vidrio, t: .3, d: [6, 2], j: .7, jt: .8 });
    for (const z of [0, h2]) { M.cara([0, FO, z], [OFI, 0, 0], [0, 0, h2 - .3], { t: .03, d: [6, 1], j: .5, jt: .2 }); for (const [x, y] of z ? [[1.7, 3], [4.4, 3], [7.1, 3], [1.7, 5.9], [4.4, 5.9], [7.1, 5.9]] : []) p.escritorio(M, x, y, z); }
    M.caja(1, 2.2, 0, 3.8, 3, 1.05, { t: .06, f: T, g: .7, F: { d: [5, 1], j: .5, jt: .4 } }, "tfid"); p.persona(M, 2.4, 3.7, 180); p.persona(M, 5, 1.6, 90); p.persona(M, 5.8, 2.6, 160, { z: h2 }); for (let i = 0; i < 9; i++) M.caja(5 + i * .36, 6.2, 0, 5.36 + i * .36, 7.4, (i + 1) * .36, { t: .06, f: T, g: .5 }, "tfi");
    // racks, tarimas en piso y el tráiler abierto
    [14, 21.2, 28.4].forEach((x, i) => p.rack(M, x, 5.4, { n: 6, s: i + 1, niveles: 4 })); const r = p.azar(9); for (const [x, y] of [[36.8, 6.4], [36.8, 8.4], [36.8, 10.4], [39.4, 6.4], [39.4, 8.4], [36.8, 15], [36.8, 17], [39.4, 15], [39.4, 17], [39.4, 19], [42, 17], [42, 19]]) { p.tarima(M, x, y, 0, { r: r(), h: 1.25 }); if (r() > .45) p.tarima(M, x, y, 1.25, { r: r(), h: 1.2 }); }
    p.persona(M, 43.4, 9, 80); p.persona(M, 34.4, 7.4, 200); M.caja(L - 1.4, AND[0] - 1, .0, L + .1, AND[0] + 1, .05, { t: .3, f: T, g: .7 }, "tf");
    for (const [k, y] of [[1, AND[1]], [2, AND[2]]]) M.dentro(mat(L, y, 0, PI / 2), () => p.atracado(M, 0, 0, { tinta: k === 1 ? .06 : .82, logo: false }));
    // el de adelante, con el costado abierto: el piso de la caja queda al ras del de adentro
    M.dentro(mat(L, AND[0], 0, PI / 2), () => p.enRampa(M, 0, 0, () => p.cajaAbierta(M, { lado: 1, carga: 6 })));
    // afuera
    p.persona(M, -4.2, 3.4, 60); p.arbol(M, -12.6, 6, { h: 6.4, s: 3 }); p.arbol(M, -14.6, 14, { h: 7, s: 5 }); p.pasto(M, -17, .1, -10, 20, { por: 3 });
  },
};
