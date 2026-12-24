// El plano del parque: calles, patios, naves y andenes. De aquí salen el dibujo, los recorridos y la revisión de que ninguna llanta se suba a la banqueta. Metros; x a lo largo, y a lo hondo (el frente es -y)
export const YB = 123, G1 = [180, 123], G2 = [352, 123], RG = 21, RI = 10, XC = -46;            // bulevar, glorietas y eje de la carretera
export const rect = (x0, y0, x1, y1, r = 0) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2 - r, hy = (y1 - y0) / 2 - r; return (x, y) => { const a = Math.abs(x - cx) - hx, b = Math.abs(y - cy) - hy; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - r; }; };
export const disco = (cx, cy, r) => (x, y) => Math.hypot(x - cx, y - cy) - r;
export const une = (r, a, b) => (x, y) => { const p = a(x, y), q = b(x, y); return Math.max(r, Math.min(p, q)) - Math.hypot(Math.max(r - p, 0), Math.max(r - q, 0)); }, menor = (...f) => (x, y) => { let m = 1e9; for (const g of f) m = Math.min(m, g(x, y)); return m; }, mayor = (...f) => (x, y) => { let m = -1e9; for (const g of f) m = Math.max(m, g(x, y)); return m; }, menos = (a, b) => (x, y) => Math.max(a(x, y), -b(x, y));
// naves: x0, x1 · fila «s»: al sur del bulevar, andenes al patio de atrás (y = 54); fila «n»: andenes al frente (y = 178)
export const NAVES = {
  s1: { x0: 18, x1: 84, y0: 54, y1: 98, H: 9.6, techo: "sierra", dientes: 7, andenes: [28, 34, 40, 46, 52, 58, 64, 70], ofi: [68, 82] },
  s2: { x0: 98, x1: 162, y0: 54, y1: 98, H: 9, techo: "aguas", andenes: [108, 114, 120, 126, 132, 138, 144], ofi: [100, 114] },
  s3: { x0: 202, x1: 240, y0: 54, y1: 96, H: 8.4, techo: "sierra", dientes: 4, andenes: [212, 218, 224], ofi: [204, 216] },
  s4: { x0: 249, x1: 287, y0: 54, y1: 96, H: 8.4, techo: "sierra", dientes: 4, andenes: [256, 262, 268], ofi: [251, 263] },
  s5: { x0: 296, x1: 334, y0: 54, y1: 96, H: 8.4, techo: "sierra", dientes: 4, andenes: [306, 312, 318], ofi: [298, 310] },
  n1: { x0: 16, x1: 106, y0: 178, y1: 226, H: 10.4, techo: "sierra", dientes: 9, andenes: [44, 50, 56, 62, 68, 74, 80, 86, 92], ofi: [17, 33], logo: true },
  n2: { x0: 118, x1: 164, y0: 178, y1: 224, H: 9, techo: "aguas", andenes: [140, 146, 152, 158], ofi: [119, 132] },
  n3: { x0: 200, x1: 268, y0: 178, y1: 226, H: 10, techo: "aguas", andenes: [225, 231, 237, 243, 249, 255, 261], ofi: [201, 216] },
  n4: { x0: 280, x1: 330, y0: 178, y1: 222, H: 9.4, techo: "obra", andenes: [] },
};
const R = rect;
export const PATIOS = { so: [16, 16, 164, 54], se: [200, 16, 334, 54], no: [16, 139.5, 164, 178], ne: [200, 139.5, 332, 178] }, BOCAS = { so: [[102, 128], [138, 166]], se: [[204, 230], [298, 324]], no: [[25, 56], [122, 152]], ne: [[215, 253], [272, 304]] };
export const COCHES = [[42, 99.4, 84, 110], [116, 99.4, 160, 110], [218, 97.4, 240, 110], [265, 97.4, 287, 110], [312, 97.4, 334, 110]], ENTRADAS = [[60, 72], [120, 132], [222, 232], [269, 279], [316, 326]];
const carretera = R(-56, -900, -32.6, 1200), ida = R(-36, 113, G2[0], 121), vuelta = R(-36, 125, G2[0], 133), disc = menor(disco(...G1, RG), disco(...G2, RG)), gl = (f, r) => une(r, f, disc);
const sur = mayor(menor(R(14, 4, 357.2, 13), R(174.8, 6, 185.2, 123), R(346.8, 6, 357.2, 123)), R(-400, 4, 357.2, 600, 11));
const servicio = une(19, menor(R(14, 4, 350, 13)), menor(R(174.8, 6, 185.2, 112), R(346.8, 6, 357.2, 112))), piernas = gl(menor(R(174.8, 8, 185.2, 123), R(346.8, 8, 357.2, 123), R(347.4, 123, 356.6, 186)), 17);
const bulevar = menor(mayor(menor(une(30, carretera, ida), une(30, carretera, vuelta)), (x) => -56 - x), gl(ida, 20), gl(vuelta, 14));
const abre = (p, b, r, contra) => { let f = R(...p); return f; };
// patios con sus bocas a la calle
const norte = (k) => { const [x0, y0, x1, y1] = PATIOS[k], B = BOCAS[k].map(([a, b]) => R(a, 128, b, y0 + 5)), ab = menor(...B); return menor(une(4, R(x0, y0, x1, y1), ab), une(4, R(x0 - 40, 125, x1 + 40, 133), ab)); };
const surP = (k) => { const [x0, y0, x1, y1] = PATIOS[k], ab = menor(...BOCAS[k].map(([a, b]) => R(a, 9, b, y0 + 5))); return menor(une(3, R(x0, y0, x1, y1), ab), une(3, R(x0 - 2, 4, x1 + 2, 13), ab)); };
const lotes = COCHES.map((c, i) => { const ab = R(ENTRADAS[i][0], c[3] - 4, ENTRADAS[i][1], 118); return menor(une(3, R(...c), ab), une(3, R(c[0] - 40, 113, c[2] + 40, 121), ab)); });
const rec = (f, x0, x1) => mayor(f, (x) => Math.max(x0 - x, x - x1));                               // que las calles de apoyo no se salgan de su tramo
export const isla1 = disco(...G1, RI), isla2 = disco(...G2, RI);
export const pisoSin = menor(bulevar, mayor(servicio, R(-400, 4, 357.2, 600, 11)), piernas, rec(norte("no"), 16, 166), rec(norte("ne"), 200, 332), rec(surP("so"), 16, 164), rec(surP("se"), 200, 334), rec(lotes[0], 40, 90), rec(lotes[1], 108, 164), rec(lotes[2], 214, 244), rec(lotes[3], 262, 290), rec(lotes[4], 308, 336));
export const piso = menos(pisoSin, menor(isla1, isla2));
export const DENTRO = [0, 0, 378, 236];                                                              // la barda
// tráileres que se quedan en su andén (no se mueven): [x, muro, tinta del tractor, símbolo en la caja]
export const QUIETOS = [[34, 54, .82, 1], [46, 54, .06, 0], [114, 54, .82, 1], [120, 54, .06, 0], [138, 54, .82, 0], [212, 54, .82, 1], [306, 54, .82, 0], [318, 54, .82, 1], [50, 178, .06, 1], [56, 178, .82, 0], [92, 178, .82, 1], [140, 178, .82, 0], [152, 178, .06, 1], [225, 178, .82, 0], [237, 178, .82, 1]];
// cajas solas que esperan en el patio, junto a la barda verde: [x, y, rumbo en grados]
export const CAJAS = [[151, 52.4, 180], [154.6, 52.4, 180], [158.2, 52.4, 180], [322, 163.5, 90], [322, 167.5, 90]];
