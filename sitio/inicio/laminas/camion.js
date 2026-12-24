// El tráiler que atraca: sus piezas (para el horno) y su maniobra (para la página). Sale de la geometría real de un tractor con caja: de reversa es el mismo camino al revés
import { rueda, marcha, PERNO, EJE, SEP, DS } from "../../../historia/src/portada/maniobra.js"; import { F, KX, GIRA } from "./sesgo.js";
const PI = Math.PI, G = PI / 180, PASOS = 45, CABEO = 6, INC = 5.2 * G, CAB_T = 4, INC_T = 2.6 * G; export const X0 = 8, KY = -.38 - PERNO;       // andén y lugar de la quinta rueda ya atracado
const rz = (y) => { const t = Math.min(1, Math.max(0, (y + 17) / 11.8)); return -1.2 * t * t * (3 - 2 * t); }, recta = (l) => [l, 0];

// ———— para el horno: la caja y el tractor vistos en cada rumbo (de ver a la calle a ver a la derecha) y con su inclinación en la rampa ————
export const camion = (p, { pasos = PASOS } = {}) => { if (!p) return {}; const { mat } = p, hace = (cab, inc, dib) => ({ cuadros: pasos + 1 + cab, ajustes: { suelo: 0 }, dibuja: (M, u, i) => M.dentro(GIRA, () => M.dentro(i <= pasos ? mat(0, 0, 0, PI + i / pasos * PI / 2) : mat(0, 0, 0, PI, (i - pasos) / cab * inc), () => dib(M))) }); return { caja: hace(CABEO, INC, (M) => p.soloCaja(M)), tractor: hace(CAB_T, INC_T, (M) => p.soloTractor(M, .82)) }; };
const s = (x, y, z) => [x + KX * (y - F), y, z]; export const rutas = (dx = 0) => ({ patio: [s(dx - 60, -27.5, 0), s(dx + 44, -27.5, 0)], anden: [s(dx + X0, 0, -1.2), s(dx + X0, -30, 0)], calle: [s(dx - 60, -45.6, 0), s(dx + 220, -45.6, 0)], contra: { puntos: [s(dx - 60, -40.4, 0), s(dx + 220, -40.4, 0)], ancho: 2, alto: 1.8 } });

// ———— para la página: dónde va a cada instante ————
export function maniobra({ hasta = 200, desde = -26, pasos = PASOS } = {}) {
  const k = .115, l = 5, vuelta = (k, l) => [[l, k], [(PI / 2 - k * l) / k, k], [l, 0]], REV = rueda([X0, KY, PI, PI], [recta(5), ...vuelta(k, l), recta(6)]), SAL = rueda([X0, KY, PI, PI], [recta(17), ...vuelta(.085, 6), recta(hasta - 24)]), fin = REV.fin;
  // llega derecho por el patio y se abre un poco antes de meter reversa
  const q = .062, ABRE = [[4, -q], [4.4, 0], [4, q], [2.2, q], [4, 0]], d = rueda([0, 0, 1.5 * PI, 1.5 * PI], ABRE).fin, LL = rueda([desde, fin[1] - d[1], 1.5 * PI, 1.5 * PI], [recta(fin[0] - d[0] - desde), ...ABRE]); { const n = LL.n, m = Math.round(15 / DS), e = [fin[0] - LL.fin[0], fin[1] - LL.fin[1], fin[2] - LL.fin[2], fin[3] - LL.fin[3]]; for (let i = n - m; i < n; i++) { const u = (i - n + m + 1) / m, w = u * u * (3 - 2 * u); LL.X[i] += e[0] * w; LL.Y[i] += e[1] * w; LL.H[i] += e[2] * w; LL.C[i] += e[3] * w; } }
  const mL = marcha(LL, { v: 7.5, ac: 1.2, fr: 1.1, lat: 2.4, v0: 6.5 }), mR = marcha(REV, { v: 3.6, ac: .7, fr: .55, lat: 2.6 }), mS = marcha(SAL, { v: 11, ac: .9, fr: 1.2, lat: 2.2, v1: 11 });
  const PAUSA = .9, DOCK = 6.5, TR = mL.dur + PAUSA, TA = TR + mR.dur, TS = TA + DOCK, DUR = TS + mS.dur, lugar = (R, s) => { const a = Math.min(R.n - 1.001, Math.max(0, s / DS)), i = Math.floor(a), f = a - i, m = (A) => A[i] + (A[i + 1] - A[i]) * f; return [m(R.X), m(R.Y), m(R.H), m(R.C)]; };
  const cuadro = (h, cab, n, inc) => { const g = Math.min(PI / 2, Math.max(0, h - PI)), T = pasos + n; return cab > .004 && g < .03 ? [Math.min(n, cab / inc * n), pasos, T] : [g / (PI / 2) * pasos, 0, T]; };
  return { DUR, TA, en(t) {
    const [R, s, donde] = t < TR ? [LL, mL.s(t), "patio"] : t < TS ? [REV, mR.L - mR.s(t - TR), "rev"] : [SAL, mS.s(t - TS), "sal"], [x, y, h, c] = lugar(R, s), ex = x + Math.sin(c) * SEP, ey = y - Math.cos(c) * SEP, en = (a) => Math.abs(a - X0) < 2.2, zk = en(x) ? rz(y) : 0, ze = en(ex) ? rz(ey) : 0, cab = Math.asin((zk - ze) / SEP), cc = Math.cos(cab), nz = en(x) ? rz(y - 4.75) : 0, ct = Math.max(0, Math.asin((nz - zk) / 4.75));
    return { caja: { x: ex + Math.sin(c) * EJE * cc, y: ey - Math.cos(c) * EJE * cc, z: ze - Math.sin(cab) * EJE, q: cuadro(c, cab, CABEO, INC) }, tractor: { x, y, z: zk, q: cuadro(h, ct, CAB_T, INC_T) }, ruta: y < -36 || (donde === "sal" && x > X0 + 6) ? "calle" : Math.abs(ex - X0) < 1.4 && donde !== "patio" ? "anden" : "patio", t }; } };
}
// pinta el tráiler: entre un rumbo y el siguiente se funden, para que gire parejo
export function pinta(pon, dx, L, alfa = 1) { for (const n of ["caja", "tractor"]) { const o = L[n], [a, b, T] = o.q, i = Math.floor(a), f = a - i, p = { x: dx + o.x + KX * (o.y - F), y: o.y, z: o.z, ruta: L.ruta }; const c0 = b && !i ? 0 : b + i, c1 = b + i + 1; pon(n, { ...p, cuadro: c0 / T, alfa }); if (f > .04 && c1 <= T) pon(n, { ...p, cuadro: c1 / T, alfa: alfa * f }); } }

// ———— un auto que llega por la calle, da vuelta a la derecha, se anuncia en la caseta y entra al parque ————
const GIROS = 12, VX = 14.8, VY = -40.4, RV = 5.4, ALTO = -35.4; export const auto = (p) => ({ auto: { cuadros: GIROS + 1, ajustes: { suelo: 0 }, dibuja: (M, u, i) => M.dentro(GIRA, () => p.auto(M, 0, 0, 90 - 90 * i / GIROS, { tinta: .06 })) } }), rutaAuto = (dx) => ({ sube: { puntos: [s(dx + VX, -39, 0), s(dx + VX, 72, 0)], ancho: 2, alto: 1.8 } });
export function entra(pon, t, { dx = 0, desde = 60, hasta = 66 } = {}) {
  const recto = desde - VX - RV, arco = RV * PI / 2, L1 = recto + arco + (ALTO - VY - RV), v = 9, ac = 1.7, fr = v * v / 2 / ac, t1 = (L1 - fr) / v, t2 = t1 + v / ac, t3 = t2 + 2.2, w = 7, a2 = 1.3, t4 = t3 + w / a2, d = t < t1 ? v * t : t < t2 ? L1 - ac * (t2 - t) ** 2 / 2 : t < t3 ? L1 : t < t4 ? L1 + a2 * (t - t3) ** 2 / 2 : L1 + w * w / 2 / a2 + w * (t - t4);
  const [x, y, g] = d < recto ? [desde - d, VY, 0] : d < recto + arco ? ((a) => [VX + RV - Math.sin(a) * RV, VY + RV - Math.cos(a) * RV, a / (PI / 2)])((d - recto) / RV) : [VX, VY + RV + d - recto - arco, 1]; if (y > hasta || t < 0) return false;
  pon("auto", { x: dx + x + KX * (y - F), y, ruta: y > -38.5 ? "sube" : "contra", cuadro: g, alfa: Math.min(1, (hasta - y) / 7) }); return true;
}
