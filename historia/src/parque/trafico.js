// El movimiento del parque: tráileres, autos y gente que entran y salen por la caseta. Medidas en metros; rumbo 0 = hacia el fondo (+y)
import { lim, mez, paso } from "../util.js";
import { mat } from "./moviles.js";
const PI = Math.PI, PERNO = 13.5, EJE = 2.3, SEP = PERNO - EJE, D = .25;
export const rampa = (x, y) => { const q = x - Math.floor(x / 12) * 12; if (x < 12 || x > 72 || q < .1 || q > 6.2 || y < -3.2 || y > 13.9) return 0; const t = lim((y + 3.2) / 11.8); return -1.2 * t * t * (3 - 2 * t); };
const calle = (x, y) => (x < -36 || y < -39.5 || (y > 66 && y < 77) ? -.11 : x > -36 && y < -36 ? mez(-.11, .02, lim((y + 39.5) / 3)) : 0);
// recorrido por puntos con vueltas redondeadas: [x, y, radio]
function camino(p) {
  const q = [[p[0][0], p[0][1]]]; for (let i = 1; i < p.length - 1; i++) {
    const [x, y, r] = p[i], a = [p[i - 1][0] - x, p[i - 1][1] - y], b = [p[i + 1][0] - x, p[i + 1][1] - y], la = Math.hypot(...a), lb = Math.hypot(...b), t = Math.min(r, la * .98, lb * .98), A = [x + a[0] / la * t, y + a[1] / la * t], B = [x + b[0] / lb * t, y + b[1] / lb * t]; for (let k = 0; k <= 24; k++) { const u = k / 24, v = 1 - u, c = .44; const c1 = [mez(A[0], x, 1 - c), mez(A[1], y, 1 - c)], c2 = [mez(B[0], x, 1 - c), mez(B[1], y, 1 - c)]; q.push([0, 1].map((e) => v * v * v * A[e] + 3 * v * v * u * c1[e] + 3 * v * u * u * c2[e] + u * u * u * B[e])); }
  } q.push([p[p.length - 1][0], p[p.length - 1][1]]); return muestrea(q);
}
function muestrea(q, c0) {
  const X = [], Y = [], G = [], C = []; let falta = 0, g = null, c = null; for (let i = 1; i < q.length; i++) { const dx = q[i][0] - q[i - 1][0], dy = q[i][1] - q[i - 1][1], l = Math.hypot(dx, dy); if (l < 1e-6) continue; let n = Math.atan2(-dx, dy); if (g !== null) while (n - g > PI) n -= 2 * PI; if (g !== null) while (n - g < -PI) n += 2 * PI; const g0 = g ?? n; g = n; if (c === null) c = c0 ?? n; let s = falta; for (; s <= l; s += D) { X.push(q[i - 1][0] + dx * s / l); Y.push(q[i - 1][1] + dy * s / l); const h = mez(g0, n, .5); G.push(h); C.push(c); c += D * Math.sin(h - c) / SEP; } falta = s - l; }
  for (let v = 0; v < 2; v++) for (let i = 2; i < G.length - 2; i++) G[i] = (G[i - 2] + G[i - 1] + G[i] + G[i + 1] + G[i + 2]) / 5; const n = X.length, L = (n - 1) * D;
  return { L, X, Y, G, C, n, en(s, o = {}) { const k = lim(s / D, 0, n - 1.001), i = Math.floor(k), t = k - i; o.x = mez(X[i], X[i + 1], t); o.y = mez(Y[i], Y[i + 1], t); o.g = mez(G[i], G[i + 1], t); o.c = mez(C[i], C[i + 1], t); return o; } };
}
const bez = (p0, h0, p1, h1, k0, k1) => { const f = (h) => [-Math.sin(h), Math.cos(h)], a = f(h0), b = f(h1), A = [p0[0] + a[0] * k0, p0[1] + a[1] * k0], B = [p1[0] - b[0] * k1, p1[1] - b[1] * k1], o = []; for (let i = 0; i <= 120; i++) { const t = i / 120, u = 1 - t; o.push([0, 1].map((e) => u * u * u * p0[e] + 3 * u * u * t * A[e] + 3 * u * t * t * B[e] + t * t * t * p1[e])); } return o; };
const cerca = (R, x, y) => { let m = 1e9, k = 0; for (let i = 0; i < R.n; i++) { const d = (R.X[i] - x) ** 2 + (R.Y[i] - y) ** 2; if (d < m) { m = d; k = i; } } return k * D; };

// medidas: largo hacia delante y hacia atrás de su punto de apoyo
const TIPO = { trailer: { f: 5.4, a: SEP + EJE, v: 9.5, ac: .9, fr: 1.7 }, furgon: { f: 7.9, a: 0, v: 10.5, ac: 1.2, fr: 2.1 }, sedan: { f: 2.3, a: 2.3, v: 12, ac: 1.9, fr: 2.8 }, suv: { f: 2.3, a: 2.3, v: 12, ac: 1.9, fr: 2.8 }, pickup: { f: 2.7, a: 2.7, v: 11.5, ac: 1.7, fr: 2.6 } };
const CAJA = { caja: [-1.3, 0, 1.0, 1.3, 14.6, 4.1, -1.2, .4, .05, 1.2, 4.2, 1.0], tractor: [-1.22, 1.2, .6, 1.22, 3.4, 4.0, -1.1, -1.3, .1, 1.1, 5.3, 1.5], furgon: [-1.2, 0, .9, 1.2, 5.6, 3.5, -1.1, 5.6, .3, 1.1, 7.8, 2.6], sedan: [-.9, -2.2, .25, .9, 2.2, .95, -.8, -1.6, .9, .8, .7, 1.42], suv: [-.94, -2.2, .3, .94, 2.2, 1.1, -.86, -2.0, 1.0, .86, .8, 1.7], pickup: [-.95, -2.6, .35, .95, 2.6, 1.1, -.86, -.7, 1.0, .86, 1.1, 1.8], persona: [-.22, -.18, 0, .22, .18, 1.7], montacargas: [-.6, -1.2, .1, .6, 1.2, 2.1] };
const RUTA = {
  entraT: camino([[-86.9, -205], [-86.9, -58.5, 17], [330, -58.5]]), entraA: camino([[-86.9, -205], [-86.9, -54.5, 20], [-38.9, -54.5, 13], [-38.9, 68.9, 11], [330, 68.9]]),
  saleT: camino([[330, -45.5], [-91.0, -45.5, 20], [-91.0, 330]]), saleA: camino([[330, 74.2], [-44.1, 74.2, 11], [-44.1, -41.5, 10], [-86.9, -41.5, 13], [-86.9, 330]]), via1: camino([[-96.9, 330], [-96.9, -235]]), via2: camino([[-101.3, 330], [-101.3, -235]]),
};
// un tráiler trabaja en el patio: entra por el portón, se acomoda de reversa en el andén 2, descarga y se va por la caseta
const M2 = 27.14, YD = 13.42 - PERNO, SALE = muestrea(bez([M2, YD], PI, [43, -22], PI + 1.15, 11, 9), PI), FIN = SALE.en(SALE.L);
const LLEGA = muestrea([[172, -45.5], ...bez([50, -45.5], PI / 2, [20.5, -31], 0, 22, 10), ...bez([20.5, -31], 0, [28, -19], -1.19, 6, 6), ...bez([28, -19], -1.19, [FIN.x, FIN.y], FIN.g - 2 * PI, 8, 8)]);
{ const n = LLEGA.n, k = Math.round(26 / D), dif = FIN.c - 2 * PI - LLEGA.C[n - 1]; for (let i = n - k; i < n; i++) LLEGA.C[i] += dif * paso(0, 1, (i - n + k) / k); }
const VASE = muestrea([...bez([M2, YD], PI, [20.8, -30], PI, 14, 12), ...bez([20.8, -30], PI, [2, -45.5], PI / 2, 9, 13), [-20, -45.5]], PI), VASE2 = camino([[2, -45.5], [-91.0, -45.5, 20], [-91.0, 330]]);

export function crearTrafico(M) {
  const plumas = [0, 0, 0, 0], aviso = [], autos = [], P = (r, tipo, s, o = {}) => autos.push({ r: RUTA[r], n: r, tipo, s, v: TIPO[tipo].v * .8, tinte: 0, espera: 0, ...o });
  // alto en la caseta: dónde se detiene y qué pluma le toca
  const ALTO = { entraT: [cerca(RUTA.entraT, -64.2, -58.5), 0], entraA: [cerca(RUTA.entraA, -64.2, -54.5), 1], saleT: [cerca(RUTA.saleT, -56.8, -45.5), 2], saleA: [cerca(RUTA.saleA, -56.8, -41.5), 3], sale2: [cerca(VASE2, -56.8, -45.5), 2] }; VASE2.alto = ALTO.sale2;
  P("entraT", "trailer", 84, { marca: 1, cab: .82 }); P("entraT", "furgon", 28, { tinte: 0 }); P("entraT", "trailer", 250, { marca: 0, cab: 0 }); P("entraT", "trailer", -60, { marca: 1, cab: 0 });
  P("entraA", "suv", 118, { tinte: 0 }); P("entraA", "sedan", 60, { tinte: .5 }); P("entraA", "pickup", 212, { tinte: 0 }); P("entraA", "sedan", -30, { tinte: 0 });
  P("saleT", "trailer", 236, { marca: 1, cab: 0 }); P("saleT", "furgon", 330, { tinte: 0 }); P("saleT", "trailer", 30, { marca: 0, cab: .82 });
  P("saleA", "sedan", 400, { tinte: 0 }); P("saleA", "suv", 460, { tinte: .62 }); P("saleA", "pickup", 250, { tinte: .3 });
  P("via1", "sedan", 60, { tinte: .4 }); P("via1", "trailer", 250, { marca: 1, cab: .82 }); P("via1", "suv", 420, { tinte: 0 }); P("via2", "sedan", 180, { tinte: 0 }); P("via2", "furgon", 390, { tinte: 0 });
  const patio = { f: 2, t: 0, s: 0, v: 0, q: { x: M2, y: YD, g: PI, c: PI } }, o = {}, cuerpo = (a, l) => { if (a.s < 0) return l; const t = TIPO[a.tipo], q = a.r.en(a.s, o), h = [-Math.sin(q.g), Math.cos(q.g)], c = a.tipo === "trailer" ? [-Math.sin(q.c), Math.cos(q.c)] : h; for (let k = t.f; k > 0; k -= 2.6) l.push(q.x + h[0] * k, q.y + h[1] * k); for (let k = 0; k <= t.a; k += 2.6) l.push(q.x - c[0] * k, q.y - c[1] * k); return l; };
  // gente: ida y vuelta por banquetas y cruces
  const gente = [[-66.8, -52.9, -66.8, -51.6, 1], [-57.2, -36.6, -34.6, -36.7, 0], [-35.2, -20, -35.2, 30, 0], [-3.6, -7, -30, -7.4, 0], [-9.4, 6, -9.4, 32, 0], [8, -7.5, 17, -8.5, 1], [60, -9, 47, -10.5, 1], [66, 93, 78, 91, 1], [94, 96, 80, 93, 1], [-49.6, -20, -49.6, 26, 0], [30, -37.1, 52, -37.2, 0]].map((q, i) => ({ q, l: Math.hypot(q[2] - q[0], q[3] - q[1]), v: 1.2 + (i * .37 % .4), w: i * .37 % 1, ida: i % 3 !== 1, para: 0 }));
  // el cruce peatonal frente a la caseta: quien camina espera su turno y los autos le ceden el paso
  const CRUCE = { entraA: cerca(RUTA.entraA, -38.9, -36.7), saleA: cerca(RUTA.saleA, -44.1, -36.7) }, cruza = gente[1], xDe = (p) => mez(p.q[0], p.q[2], p.w), enCalle = () => { const x = xDe(cruza); return x > -47.2 && x < -35.8; };
  const pasoLibre = () => !autos.some((a) => { const c = CRUCE[a.n]; if (c === undefined || a.s < 0) return false; const t = TIPO[a.tipo], d = c - a.s - t.f; return d > -(t.f + t.a + 2.5) && d < Math.max(5, a.v * 2.6 + 3); });
  function camina(dt) {
    for (const p of gente) {
      if (p.para > 0) { p.para -= dt; if (p.para <= 0) p.ida = !p.ida; continue; } const w = p.w + (p.ida ? dt : -dt) * p.v / p.l;
      if (p === cruza) { const a = xDe(p), b = mez(p.q[0], p.q[2], w); if (((a <= -47.6 && b > -47.6) || (a >= -35.4 && b < -35.4)) && !pasoLibre()) continue; }
      p.w = lim(w); if (w >= 1 || w <= 0) p.para = 2.2;
    }
  }
  const dibuja = (a, q, ve) => {
    const zp = (x, y) => (a.patio ? rampa(x, y) : 0) + calle(x, y), hx = -Math.sin(q.g), hy = Math.cos(q.g);
    if (a.tipo === "trailer") {
      const ex = q.x + Math.sin(q.c) * SEP, ey = q.y - Math.cos(q.c) * SEP, zk = zp(q.x, q.y), ze = zp(ex, ey), zd = zp(q.x + hx * 4.14, q.y + hy * 4.14); M.pon("tractor", mat(q.x, q.y, zk, q.g, Math.asin(lim((zd - zk) / 4.14, -.5, .5))), a.cab || 0, ve, CAJA.tractor);
      const m = mat(ex, ey, ze, q.c, Math.asin(lim((zk - ze) / SEP, -.5, .5))); for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * EJE; M.pon(a.marca ? "caja" : "caja2", m, 0, ve, CAJA.caja);
    } else M.pon(a.tipo, mat(q.x, q.y, zp(q.x, q.y), q.g), a.tinte, ve, CAJA[a.tipo]);
  };
  // reglas de paso. Cruce: los autos que entran cruzan el carril de salida de tráileres solo si alcanzan a librarlo. Salida: tráileres y autos no toman la curva al mismo tiempo
  const hasta = (r, f) => { for (let i = 0; i < r.n; i++) if (f(r.X[i], r.Y[i])) return i * D; return r.L; }, ALTO_CRUCE = hasta(RUTA.entraA, (x, y) => x > -60 && y > -49.8), fuera = (x, y) => x < -80 && y > -12, SALIDA = { saleT: hasta(RUTA.saleT, fuera), sale2: hasta(VASE2, fuera), saleA: hasta(RUTA.saleA, fuera) };
  const LIBRA = hasta(RUTA.entraA, (x, y) => x > -60 && y > -41.5), ALTO_T = { saleT: cerca(RUTA.saleT, -34.6, -45.5), sale2: cerca(VASE2, -34.6, -45.5) };
  const cruceLibre = () => !autos.some((a) => { const l = ALTO_T[a.n]; if (l === undefined || a.s < 0) return false; const t = TIPO[a.tipo], d = l - a.s - t.f; return d < -.6 ? a.s - t.a < l + 11.5 : a.v > .3 && d < a.v * a.v / 4 + 1.5; });
  const lleno = (a) => autos.some((b) => { const l = ALTO_T[b.n], t = TIPO[b.tipo]; return b !== a && l !== undefined && b.s + t.f > l + 1 && b.s - t.a < l + 22; });          // un tráiler a la vez en la caseta, para no tapar el cruce
  const salidaLibre = (a) => a.n[0] !== "s" || !autos.some((b) => b !== a && b.paso && b.n[0] === "s" && (b.n === "saleA") !== (a.n === "saleA") && b.s - TIPO[b.tipo].a < SALIDA[b.n]);
  // distancia libre hacia delante sobre el propio camino
  const frente = (r, s0, yo, cu) => { for (let k = 1; k < 34; k += 1.5) { const q = r.en(s0 + k, o), x = q.x, y = q.y; for (let j = 0; j < cu.length; j++) { if (j === yo) continue; const c = cu[j]; for (let e = 0; e < c.length; e += 2) if ((c[e] - x) ** 2 + (c[e + 1] - y) ** 2 < 6) return k; } } return 60; };
  const ocupa = (cu, x0, x1, y0, y1) => cu.some((c) => { for (let e = 0; e < c.length; e += 2) if (c[e] > x0 && c[e] < x1 && c[e + 1] > y0 && c[e + 1] < y1) return true; return false; }), curva = (r, s) => { const g1 = r.en(s + 12, o).g, g0 = r.en(s, o).g; return Math.abs(g1 - g0); };
  const avenidaLibre = (seg) => !autos.some((a) => { if (a.n !== "saleT" || a.s < 0) return false; const t = TIPO[a.tipo], x = 330 - a.s; return x - t.f < 22 + a.v * seg && x + t.a > -22; });
  function avanza(dt) {
    camina(dt); const ceden = enCalle(), ocupado = autos.some((a) => a.cruza), cu = autos.map((a) => cuerpo(a, [])), abre = [0, 0, 0, 0]; cu.push(patio.q && patio.f !== 9 ? cuerpo({ tipo: "trailer", s: 0, r: { en: () => patio.q } }, []) : []);
    autos.forEach((a, i) => {
      const t = TIPO[a.tipo], al = a.alto || ALTO[a.n];
      if (a.s < 0) { const x = a.r.X[0], y = a.r.Y[0], m = t.f + 8; if (a.s + a.v * dt < 0 || !ocupa(cu, x - m, x + m, y - m, y + m)) a.s += a.v * dt; if (a.s >= 0) cu[i] = cuerpo(a, []); return; }          // espera su turno para entrar a la escena
      const s0 = a.s + t.f; let libre = frente(a.r, s0, i, cu), meta = t.v; for (const b of autos) if (b !== a && b.r === a.r && b.s > a.s) libre = Math.min(libre, b.s - TIPO[b.tipo].a - s0); if (ceden && CRUCE[a.n] !== undefined) { const d = CRUCE[a.n] - s0 - 2.2; if (d > -1 && d < 40) libre = Math.min(libre, d + 2.4); }
      if (a.n === "entraA") { const d = ALTO_CRUCE - s0; if (a.cruza) { if (a.s - t.a > LIBRA) a.cruza = 0; } else if (d > -4 && d < 30) { if (d < 7 && cruceLibre()) a.cruza = 1; else libre = Math.min(libre, d + 2.4); } }
      if (ALTO_T[a.n] !== undefined) { const d = ALTO_T[a.n] - s0; if (d > -1 && d < 40 && (ocupado || lleno(a))) libre = Math.min(libre, d + 2.4); }
      if (al) { const f = al[0] - s0; if (f > -.4 && !a.paso) { libre = Math.min(libre, f + 2.6); if (f < 1.6 && a.v < .5) { a.espera += dt; if (a.espera > (t.a > 5 ? 1.5 : .8) && salidaLibre(a)) { a.paso = 1; aviso.push([al[1]]); } } } if (a.paso && a.s - t.a - 1.5 < al[0]) { abre[al[1]] = 1; meta = 4.6; if (plumas[al[1]] < .75) libre = Math.min(libre, f + 2.6); } else if (f > 0 && f < 40) meta = Math.min(meta, 3.2 + f * .22); }
      const gi = curva(a.r, a.s); if (gi > .15) meta = Math.min(meta, mez(t.v, t.a > 5 ? 4.6 : 5.6, lim(gi / .8))); const fr = libre < 60 ? Math.sqrt(Math.max(0, 2 * t.fr * .8 * (libre - 2.4))) : 99, ob = Math.min(meta, fr); a.v += lim(ob - a.v, -t.fr * 1.6 * dt, t.ac * dt); if (a.v < .02) a.v = 0; a.s += a.v * dt;
      if (a.s - t.a > a.r.L) { if (a.vez) { a.fuera = 1; } else { a.s = -t.f - Math.random() * 60; a.v = t.v * .7; a.paso = 0; a.espera = 0; } }
    });
    for (let i = autos.length - 1; i >= 0; i--) if (autos[i].fuera) autos.splice(i, 1); for (let i = 0; i < 4; i++) plumas[i] += lim(abre[i] - plumas[i], -dt / 1.1, dt / .9);
    // camión del patio: llega, se acomoda de reversa, descarga y se va
    const p = patio, yo = cu.length - 1, sv = (t) => { t = lim(t); return t * t * (3 - 2 * t); }, rueda = (r, meta, vista) => { const libre = frente(r, p.s + 5.4, yo, vista), gi = curva(r, p.s), fr = libre < 60 ? Math.sqrt(Math.max(0, 2.7 * (libre - 2.4))) : 99, ob = Math.min(meta, mez(8.5, 4.4, lim(gi / .8)), fr); p.v += lim(ob - p.v, -2.7 * dt, .95 * dt); if (p.v < .02) p.v = 0; p.s += p.v * dt; p.q = r.en(p.s, {}); }; p.t += dt;
    if (p.f === 0) { rueda(LLEGA, Math.sqrt(1.5 * Math.max(0, LLEGA.L - p.s)) + .12, cu); if (p.s >= LLEGA.L - .1) { p.f = 1; p.t = 0; } }
    else if (p.f === 1) { const u = sv((p.t - .6) / 11); p.q = SALE.en(SALE.L * (1 - u), {}); if (p.t > 11.8) { p.f = 2; p.t = 0; aviso.push(["anden", M2, 8]); } }
    else if (p.f === 2) { p.q = { x: M2, y: YD, g: PI, c: PI }; if ((p.t > 16 || p.pide) && avenidaLibre(4)) { p.f = 3; p.t = 0; p.pide = 0; p.s = 0; p.v = 0; } }
    else if (p.f === 3) { const alto = p.q.y > -26 && p.q.y < -19 && !avenidaLibre(7.5), x = p.q.x; rueda(VASE, alto ? 0 : 6, cu.map((c, i) => (i === yo || !c.length || c[0] > x - 4 ? [] : c))); if (p.q.x < 4) { autos.push({ r: VASE2, n: "sale2", tipo: "trailer", s: Math.max(0, 2 - p.q.x), v: p.v, marca: 1, cab: .82, espera: 0, vez: 1, alto: ALTO.sale2, c: p.q.c }); p.f = 9; p.t = 0; p.q = null; } }
    else if (p.f === 9 && p.t > 7 && !ocupa(cu, 128, 205, -49, -42)) { p.f = 0; p.t = 0; p.s = 0; p.v = 7; p.q = LLEGA.en(0, {}); }
  }
  return { plumas, aviso, autos, patio, gente, RUTA, avanza,
    llama() { if (patio.f === 2) patio.pide = 1; },
    dibuja(t, ve) {
      const a0 = (x, y) => ve(x, y); for (const a of autos) { const q = a.r.en(a.s, {}); let v = a0(q.x, q.y); v *= lim(a.s / 8) * lim((a.r.L - a.s) / 12); if (v > .02) dibuja(a, q, v); } if (patio.q) { const v = a0(patio.q.x, patio.q.y) * (patio.f === 0 ? lim(patio.t / 1.5) : 1); dibuja({ tipo: "trailer", marca: 1, cab: .82, patio: 1 }, patio.q, v); }
      gente.forEach((p) => { const [x0, y0, x1, y1, k] = p.q, x = mez(x0, x1, p.w), y = mez(y0, y1, p.w), g = Math.atan2(-(x1 - x0), y1 - y0) + (p.ida ? 0 : PI) + (p.para > 0 ? PI * paso(.8, 2.1, 2.2 - p.para) : 0), v = a0(x, y); if (v > .02) M.pon(k ? "guardia" : "persona", mat(x, y, (y < -36 && y > -39.6) || x < -47 || (x < -33 && x > -36) ? .15 : 0, g), 0, v, CAJA.persona); });
    },
  };
}
