// La maniobra de los tráileres, con la geometría real de un tractor con caja: el tractor sigue su volante y la caja lo sigue jalada desde la quinta rueda; de reversa es el mismo camino al revés.
// Medidas en metros; rumbo 0 = hacia el fondo (+y) y crece a la izquierda. Un recorrido es una lista [metros, curva al final de esos metros]; la curva cambia pareja, como al girar el volante
export const PERNO = 13.5, EJE = 2.3, SEP = PERNO - EJE, DS = .1, MUELLE = 13.42 - PERNO;
export function rueda([x, y, h, c], tramos, ds = DS) {
  const X = [x], Y = [y], H = [h], C = [c], K = [0]; let k = 0; for (const [l, k1] of tramos) { const n = Math.max(1, Math.round(Math.abs(l) / ds)), d = Math.abs(l) / n, k0 = k; for (let i = 0; i < n; i++) { const km = k0 + (k1 - k0) * (i + .5) / n, hm = h + km * d / 2; x -= Math.sin(hm) * d; y += Math.cos(hm) * d; const cm = c + Math.sin(hm - c) / SEP * d / 2; c += Math.sin(hm - cm) / SEP * d; h += km * d; X.push(x); Y.push(y); H.push(h); C.push(c); K.push(k0 + (k1 - k0) * (i + 1) / n); } k = k1; }
  return { X, Y, H, C, K, n: X.length, fin: [x, y, h, c] };
}

// los tres recorridos, calculados una vez con esa misma geometría para que nada toque postes, rampas ni otros tráileres:
// llegada: de la avenida a la caseta y a su punto de arranque frente al andén; reversa: del punto de arranque al andén 3 (está escrita saliendo del andén y se toca al revés); salida: del andén 2 a la avenida
const PI = Math.PI, A3 = 39.14, A2 = 27.14;
const LLEGA = rueda([72, -44.75107, PI / 2, PI / 2], [[20.85881, 0], [5, .06476], [0, .06476], [5, 0], [5.64945, 0], [5, -.10809], [14.47575, -.10809], [5, 0], [17.95112, 0], [5, -.08223], [21.30273, -.08223], [7, .11085], [7.45041, .11085], [5, 0]]);
const MUEL = rueda([A3, MUELLE, PI, PI], [[7, 0], [5, .11724], [8.25518, .11724], [7, .08459], [0, .08459], [5, 0], [7.15105, 0]]);
const SALE = rueda([A2, MUELLE, PI, PI], [[6.44993, 0], [5, .01151], [.14562, .01151], [7, -.05996], [6.4486, -.05996], [5, 0], [.14668, 0], [5, .08353], [.33824, .08353], [5, 0], [0, 0], [5, -.11585], [7.13454, -.11585], [5, 0], [26, 0]]);
{ const v = 2 * PI, n = LLEGA.n, m = Math.round(12 / DS), d = [MUEL.fin[0] - LLEGA.fin[0], MUEL.fin[1] - LLEGA.fin[1], MUEL.fin[2] - v * Math.round((MUEL.fin[2] - LLEGA.fin[2]) / v) - LLEGA.fin[2], MUEL.fin[3] - v * Math.round((MUEL.fin[3] - LLEGA.fin[3]) / v) - LLEGA.fin[3]]; for (let i = n - m; i < n; i++) { const u = (i - n + m + 1) / m, e = u * u * (3 - 2 * u); LLEGA.X[i] += d[0] * e; LLEGA.Y[i] += d[1] * e; LLEGA.H[i] += d[2] * e; LLEGA.C[i] += d[3] * e; } }   // lo que falta para empatar (2 cm) se reparte en 12 m
// velocidad: tope en recta, más lento en curva, con arranque y frenado parejos; al final se suaviza para que no haya tirones
export function marcha(R, { v: vm, ac, fr, lat, v0 = 0, v1 = 0, desde = 0, tope }) {          // tope(i): velocidad máxima en cada punto, por ejemplo en la caseta
  const i0 = Math.round(desde / DS), n = R.n - i0, V = new Float32Array(n), h = 1 / 60; for (let i = 0; i < n; i++) { let k = 0; for (let j = -30; j <= 30; j += 5) k = Math.max(k, Math.abs(R.K[Math.min(R.n - 1, Math.max(0, i + i0 + j))])); V[i] = Math.min(vm, Math.sqrt(lat / Math.max(k, 1e-3)), tope ? tope(i + i0) : vm); }
  V[0] = Math.min(V[0], v0); V[n - 1] = Math.min(V[n - 1], v1); for (let i = 1; i < n; i++) V[i] = Math.min(V[i], Math.sqrt(V[i - 1] ** 2 + 2 * ac * DS)); for (let i = n - 2; i >= 0; i--) V[i] = Math.min(V[i], Math.sqrt(V[i + 1] ** 2 + 2 * fr * DS));
  const T = [0]; for (let i = 1; i < n; i++) T.push(T[i - 1] + DS / Math.max(.05, (V[i] + V[i - 1]) / 2)); const S = []; let k = 0; for (let t = 0; t < T[n - 1]; t += h) { while (k < n - 2 && T[k + 1] < t) k++; S.push((k + Math.min(1, (t - T[k]) / (T[k + 1] - T[k]))) * DS); } S.push((n - 1) * DS);
  let W = S.map((s, i) => (i ? (s - S[i - 1]) / h : v0)); const m = 21; W = [...Array(m).fill(v0), ...W, ...Array(m).fill(v1)]; for (let q = 0; q < 2; q++) { const O = W.slice(); let a = 0; for (let i = -m; i <= m; i++) a += W[Math.min(W.length - 1, Math.max(0, i))]; for (let i = 0; i < W.length; i++) { O[i] = a / (2 * m + 1); a += W[Math.min(W.length - 1, i + m + 1)] - W[Math.max(0, i - m)]; } W = O; }
  const P = [0]; for (const w of W) P.push(P[P.length - 1] + w * h); const e = (n - 1) * DS / P[P.length - 1]; const dur = (P.length - 1) * h;
  return { dur, L: (n - 1) * DS, s(t) { const q = Math.min(P.length - 1.001, Math.max(0, t / h)), i = Math.floor(q); return (P[i] + (P[i + 1] - P[i]) * (q - i)) * e + desde; }, v(t) { const q = t / h - .5; if (q < 0) return v0; if (q >= W.length - 1) return v1; const i = Math.floor(q); return (W[i] + (W[i + 1] - W[i]) * (q - i)) * e; } };
}
const lugar = (R, s) => { const q = Math.min(R.n - 1.001, Math.max(0, s / DS)), i = Math.floor(q), f = q - i, m = (A) => A[i] + (A[i + 1] - A[i]) * f; return { x: m(R.X), y: m(R.Y), g: m(R.H), c: m(R.C), k: m(R.K) }; };
// el reloj de la maniobra: 0 = la nave quedó armada. Antes de eso el tráiler ya viene entrando por la caseta
const ENTRA = LLEGA.Y.findIndex((y, i) => i > 200 && y > -38.5) * DS, ADEL = 1.1, PAUSA = .55, SUELTA = 5.6;
const mL = marcha(LLEGA, { v: 8.2, ac: 1.3, fr: 1.35, lat: 3.3, v0: 5.4, desde: ENTRA }), mR = marcha(MUEL, { v: 5, ac: 1.35, fr: 1.05, lat: 3.6 }), mS = marcha(SALE, { v: 7.4, ac: 1.05, fr: 1.3, lat: 2.8, v1: 6.5 });
export const TR = mL.dur - ADEL + PAUSA, ATRACA = TR + mR.dur, SALIDA = SUELTA;
export function llegada(t) {                                                    // t: segundos del reloj de la maniobra
  if (t < TR - PAUSA) { const u = t + ADEL, s = mL.s(u); return { ...lugar(LLEGA, s), v: mL.v(u), a: mL.v(u + .12) - mL.v(u - .12), s: s - ENTRA, tramo: 0 }; }
  const u = t - TR, r = MUEL, s = mR.L - (u > 0 ? mR.s(u) : 0), p = lugar(r, s), w = Math.min(1, Math.max(0, (t - TR + PAUSA) / PAUSA)), k = u < 0 ? lugar(LLEGA, 1e9).k * (1 - w) + p.k * w : p.k; return { ...p, k, v: u > 0 ? -mR.v(u) : 0, a: u > 0 ? mR.v(u - .12) - mR.v(u + .12) : 0, s: mR.L - s, tramo: u < 0 ? 0 : 1, listo: t > ATRACA - .3 };
}
export function salida(t) { const u = t - SALIDA, s = u > 0 ? mS.s(u) : 0; return { ...lugar(SALE, s), v: u > 0 ? mS.v(u) : 0, a: u > 0 ? mS.v(u + .12) - mS.v(u - .12) : 0, s, fin: u > mS.dur, tramo: 2 }; }
// las rutas en el piso: por dónde va a pasar cada uno (de reversa, por donde va a entrar la caja)
const raya = (R, i0, i1, eje) => { const l = []; for (let i = i0; i <= i1; i += 5) l.push(eje ? [R.X[i] + Math.sin(R.C[i]) * SEP, R.Y[i] - Math.cos(R.C[i]) * SEP] : [R.X[i], R.Y[i]]); return l; };
export const RUTAS = [raya(LLEGA, Math.round(ENTRA / DS), LLEGA.n - 1), raya(MUEL, 0, MUEL.n - 1, true).reverse(), raya(SALE, 0, SALE.n - 1 - 200)], DUR = { llega: mL.dur, reversa: mR.dur, sale: mS.dur };
