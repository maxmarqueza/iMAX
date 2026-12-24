// El tránsito del parque: cada quien con su recorrido y su turno. Nadie se cruza con nadie: los turnos se buscaron con la misma cuenta y se revisaron segundo a segundo. Todo da la vuelta cada CICLO segundos sin que se note
import { camino, marcha, lugar, arco, PERNO, SEP, EJE, PI, rampaZ } from "./trazo.js";
export const CICLO = 168; const G1 = 180, G2 = 352, YB = 123, E1 = 115.1, E2 = 119, O1 = 130.9, O2 = 127;
// pedazos de camino. Tráiler por el carril derecho; auto por el izquierdo al entrar
const FIN = [-70, 330], entra = (y) => [[-38.5, FIN[0]], [-38.5, 0], [-35, 50], [-35, y, y === E1 ? 25 : 15], [0, y]], sale = [[8, O1], [-35, O1, 25], [-35, 196], [-38.5, 240], [-38.5, FIN[1]]];
const pasaE = (g, y = E1, r = 17) => [[g - 40, y], [g - 24, y], ...arco(g, YB, r, 232, 308, 8), [g + 24, y], [g + 40, y]], pasaO = (g, y = O1, r = 17) => [[g + 40, y], [g + 24, y], ...arco(g, YB, r, 52, 128, 8), [g - 24, y], [g - 40, y]];
const vuelta = (g, r = 17, y = E1, z = O1) => [[g - 40, y], [g - 24, y], ...arco(g, YB, r, 232, 488, 26), [g - 24, z], [g - 40, z]], alSur = (g, y = E1) => [[g - 40, y], [g - 24, y - .4], [g - 6.4, 106.5], [g - 1.5, 88], [g - 1.9, 60], [g - 1.9, 50]], delSur = (g, r = 17, z = O1) => [[g + 2.7, 50], [g + 2.7, 94], ...arco(g, YB, r, 312, 488, 20), [g - 24, z], [g - 40, z]];
// andén: del muelle hacia afuera. s = 1 sale con rumbo a -x, s = -1 a +x
const muelle = (x, yw, s, y) => [[x, yw - 13.9], [x, y, 12.8], [x - s * 48, y]];
const TR = { v: 10.5, ac: .9, fr: 1.2, lat: 1.6 }, AU = { v: 11, ac: 1.5, fr: 1.9, lat: 2.2 }, ALTO_E = 17.5, REV = { v: 3, ac: .55, fr: .55, lat: .7 };
// a cuántos metros del recorrido pasa por ese punto
const en = (R, x, y, desde = 0) => { let b = 1e9, k = 0; for (let i = 0; i < R.n; i++) if (R.S[i] >= desde) { const d = Math.hypot(R.X[i] - x, R.Y[i] - y); if (d < b) { b = d; k = i; } } return R.S[k]; };
const MUELLES = {
  n1: { x: 80, yw: 178, s: 1, y: 144, llega: [...entra(E1), ...vuelta(G1).slice(0, -1), [149, O1], [121, 144], [66, 144]], sale: [[62, 144], [30, O1], ...sale] },
  n3: { x: 261, yw: 178, s: 1, y: 144, llega: [...entra(E1), ...pasaE(G1), ...vuelta(G2), [301, O1], [274, 144], [240, 144]], sale: [[250, 144], [226, O1], ...pasaO(G1).slice(1), ...sale] },
  s1: { x: 70, yw: 54, s: 1, y: 20, llega: [...entra(E1), ...alSur(G1), [G1 - 1.7, 9.7, 19], [158, 10.7], [138, 20], [66, 20]], sale: null, regresa: [[104, 20], [130, 6.3], [G1 + 2.7, 6.3], ...delSur(G1), ...sale] },
  s4: { x: 262, yw: 54, s: -1, y: 20, llega: [...entra(E1), ...alSur(G1), [G1 - 1.9, 6.3, 18], [203, 6.3], [231, 20], [270, 20]], sale: [[294, 20], [322, 6.3], [G2 + 2.7, 6.3], ...delSur(G2), ...pasaO(G1), ...sale] },
};
function deMuelle(k) {
  const m = MUELLES[k], s2 = m.regresa ? -1 : m.s, B = camino(muelle(m.x, m.yw, m.s, m.y), { suave: 6, radio: 19, caja: true }), f = [B.X[B.n - 1], B.Y[B.n - 1], B.H[B.n - 1], B.C[B.n - 1]], A = camino([...m.llega, [f[0], f[1]]], { suave: 6, radio: 19, caja: true });
  // lo que falta para que la caja empate con la reversa se reparte en los últimos metros
  const v = 2 * PI, dc = f[3] - A.C[A.n - 1], d = dc - v * Math.round(dc / v), giro = v * Math.round((f[2] - A.H[A.n - 1]) / v); for (let i = 0; i < A.n; i++) { const u = Math.max(0, 1 - (A.L - A.S[i]) / 16); A.C[i] += d * u * u * (3 - 2 * u) + giro; A.H[i] += giro; }
  const C = camino([...muelle(m.x, m.yw, s2, m.y).slice(0, 2), ...(m.sale || m.regresa)], { suave: 6, radio: 19, caja: true }), caseta = (R, x, y) => en(R, x, y), mA = marcha(A, { ...TR, v0: 10.5, v1: 0, altos: [[en(A, 4.4, E1), 3.4]], lento: [[A.L - 50, A.L, 4.8]] }), mB = marcha(B, REV), mC = marcha(C, { ...TR, v0: 0, v1: 10.5, altos: [[en(C, 15.2, O1, 30), 2.6]], lento: [[0, 34, 3.2]] });
  return { k, m, A, B, C, mA, mB, mC, pausa: 1.6, durA: mA.dur + 1.6 + mB.dur, durC: mC.dur };
}
// dónde queda cada pieza de un tráiler: tractor en la quinta rueda, caja en su defensa trasera; en la rampa bajan
const pose = (p, yw) => { const o = { x: p.x, y: p.y, h: p.h, c: p.c }; const cx = p.x + Math.sin(p.c) * PERNO, cy = p.y - Math.cos(p.c) * PERNO; o.cx = cx; o.cy = cy; o.z = 0; o.cz = 0; o.m = 0; o.cm = 0; if (yw !== undefined && p.y > yw - 34) { const zk = rampaZ(p.y - yw), ex = p.y - Math.cos(p.c) * SEP, ze = rampaZ(ex - yw), zd = rampaZ(p.y + Math.cos(p.h) * 4.75 - yw); o.cm = (zk - ze) / SEP; o.cz = ze - o.cm * EJE; o.z = zk; o.m = (zd - zk) / 4.75; } return o; };
const mano = (M) => (tau) => {                                                                       // tau: segundos desde que sale; null = no está
  const L = []; if (tau < M.durC) L.push({ ...pose(lugar(M.C, M.mC.s(tau)), M.mC.s(tau) < 40 ? M.m.yw : undefined), quien: M.k + "s", s: M.mC.s(tau), L: M.C.L });
  const u = tau - M.entra; if (u >= 0) { const a = M.mA.dur; if (u < a + M.pausa * .5) { const s = M.mA.s(u); L.push({ ...pose(lugar(M.A, s)), quien: M.k + "a", s, L: 1e9 }); } else { const s = M.B.L - M.mB.s(u - a - M.pausa); L.push({ ...pose(lugar(M.B, s), M.m.yw), quien: M.k + "b", s: 1e3, L: 1e9 }); } } return L; };
// autos: entran, dan la vuelta y salen; o cruzan por la carretera
const AUTOS = {
  largo: { p: [...entra(E2), ...pasaE(G1, E2, 13.5), ...vuelta(G2, 13.5, E2, O2), ...pasaO(G1, O2, 13.5), [60, O2], [8, O2], [-35, O2, 15], [-35, 186], [-38.5, 230], [-38.5, FIN[1]]], alto: [[4.4, E2, 2.2], [15.2, O2, 1.8]] },
  corto: { p: [...entra(E2), ...vuelta(G1, 13.5, E2, O2), [60, O2], [8, O2], [-35, O2, 15], [-35, 186], [-38.5, 230], [-38.5, FIN[1]]], alto: [[4.4, E2, 2.2], [15.2, O2, 1.8]] },
};
const VIA = { n1: [[-42.4, FIN[0]], [-42.4, FIN[1]]], s1: [[-49.6, FIN[1]], [-49.6, FIN[0]]], s2: [[-53.5, FIN[1]], [-53.5, FIN[0]]] };
let hecho; export function prepara(T = TURNOS) {
  if (hecho && hecho.T === T) return hecho; const M = Object.fromEntries(Object.keys(MUELLES).map((k) => [k, hecho?.M[k] || deMuelle(k)])), A = hecho?.A || {}; if (!hecho) { for (const [k, a] of Object.entries(AUTOS)) { const R = camino(a.p, { suave: 5, radio: 13 }); A[k] = { R, m: marcha(R, { ...AU, v0: 11, v1: 11, altos: a.alto.map(([x, y, e], i) => [en(R, x, y, i ? R.L * .4 : 0), e]) }) }; } for (const [k, p] of Object.entries(VIA)) { const R = camino(p, { suave: 4 }); A[k] = { R, m: marcha(R, { ...AU, v: k === "s2" ? 15 : 17, v0: k === "s2" ? 15 : 17, v1: k === "s2" ? 15 : 17 }) }; const C = camino(p, { suave: 4, caja: true }); A[k + "t"] = { R: C, m: marcha(C, { ...TR, v: 14, v0: 14, v1: 14 }), t: true }; } }
  for (const k in M) M[k].entra = CICLO - M[k].durA - (T.queda?.[k] ?? 14); return (hecho = { T, M, A });
}
export const TURNOS = { muelle: { n1: 0, n3: 109, s1: 151.75, s4: 17.25 }, queda: {}, autos: [["largo", 55, 0], ["corto", 134.75, 1], ["largo", 43, 2], ["corto", 19.75, 0], ["corto", 6.5, 1], ["n1", 53, 2], ["n1", 74, 0], ["n1t", 90.75, 1], ["n1t", 99.75, 0], ["s1", 109.75, 0], ["s1", 123.25, 1], ["s1", 62.25, 2], ["s2t", 140.5, 0], ["s2t", 6.25, 1], ["s2", 68.25, 2], ["s2", 14, 0], ["n1", 131, 1], ["s2", 107, 2]] };
// todos los que se ven en el segundo t: [{ tipo: "trailer" | "auto", … }]
export function escena(t, T = TURNOS) { const H = prepara(T), L = []; for (const k in H.M) { const tau = (((t - T.muelle[k]) % CICLO) + CICLO) % CICLO; for (const p of mano(H.M[k])(tau)) L.push({ tipo: "trailer", tinta: k === "n1" || k === "s4" ? 0 : 1, logo: k !== "n3", via: p.quien[2] === "s" ? k + "s" : p.quien[2] === "a" ? k + "a" : k + "b", ...p }); }
  for (const [k, t0, c] of T.autos) { const a = H.A[k], tau = (((t - t0) % CICLO) + CICLO) % CICLO; if (tau > a.m.dur) continue; const s = a.m.s(tau), p = lugar(a.R, s); L.push(a.t ? { tipo: "trailer", tinta: c, logo: false, via: k, quien: k + t0, ...pose(p), s, L: a.R.L } : { tipo: "auto", tinta: c, via: k, quien: k + t0, x: p.x, y: p.y, h: p.h, z: 0, m: 0, s, L: a.R.L }); } return L; }
// las líneas por donde pasan, para que el horno sepa qué los tapa
export const vias = () => { const H = prepara(), o = {}, r = (R, y) => Array.from({ length: Math.ceil(R.L / 4) + 1 }, (_, i) => { const p = lugar(R, i * 4); return [p.x, p.y, y ? rampaZ(p.y - y) : 0]; }); for (const k in H.M) { o[k + "a"] = r(H.M[k].A); o[k + "s"] = r(H.M[k].C); o[k + "b"] = [...r(H.M[k].B).map(([x, y]) => [x, y, y > H.M[k].m.yw - 20 ? -1 : 0])]; } for (const k in H.A) if (!k.endsWith("t")) o[k] = r(H.A[k].R); return o; };
// las cuatro plumas de la caseta: qué tan abierta va cada una (0 a 1). Se levanta cuando el que espera ya fue revisado y baja cuando terminó de pasar
let abren; export function plumas(t, T = TURNOS) { const H = prepara(T); if (!abren || abren.T !== T) { const l = [[], [], [], []], mete = (q, m, s, c, t0) => { let a = 0, b = m.dur; const cu = (x) => { a = 0; b = m.dur; while (b - a > .05) { const k = (a + b) / 2; m.s(k) < x ? (a = k) : (b = k); } return a; }; l[q].push([(t0 + cu(s + .3) - 1.5 + 9 * CICLO) % CICLO, (cu(s + c) - cu(s + .3)) + 1.5]); };
    for (const k in H.M) { const M = H.M[k]; mete(0, M.mA, en(M.A, 4.4, E1), 23, T.muelle[k] + M.entra); mete(2, M.mC, en(M.C, 15.2, O1, 30), 23, T.muelle[k]); } for (const [k, t0] of T.autos) if (AUTOS[k]) { const a = H.A[k]; mete(1, a.m, en(a.R, 4.4, E2), 8, t0); mete(3, a.m, en(a.R, 15.2, O2, a.R.L * .4), 10, t0); } abren = { T, l }; }
  const e = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); }; return abren.l.map((l) => { let m = 0; for (const [a, d] of l) { const u = (((t - a) % CICLO) + CICLO) % CICLO; if (u < d + 1.4) m = Math.max(m, Math.min(e(u / 1.3), e((d + 1.4 - u) / 1.3))); } return m; }); }
export const PLUMAS = [[11.2, 113.2], [11.2, 120.8], [8.3, 132.8], [8.3, 125.2]];
