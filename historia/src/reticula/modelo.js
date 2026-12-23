// Arma la escena con dos cosas nada más: caras (paralelogramos o triángulos) e hilos (líneas finas). Medidas en metros; x = largo de la nave, y = fondo, z = altura.
// Cada cara lleva su tinta (0 blanco, 1 marino), sus paneles y sus filos; los puntos los pone después el dibujo, pegados a la cara.
export const CL = { punto: 0, solido: 1, blanco: 2, vidrio: 3, libre: 4, logo: 5, mesa: 6, malla: 7, luz: 8 };
export const GR = { nave: 1, techo: 2, piso: 3, sitio: 4, calle: 5, oficina: 6, dentro: 7, movil: 8, mesa: 9, muro: 10 };
export const NC = 24, NH = 10;                                                // números por cara y por hilo
const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
export const mat = (x = 0, y = 0, z = 0, g = 0, cab = 0, s = 1) => { const c = Math.cos(g), n = Math.sin(g), a = Math.cos(cab), b = Math.sin(cab); return [c * s, -n * a * s, n * b * s, x, n * s, c * a * s, -c * b * s, y, 0, b * s, a * s, z]; };          // g: giro en planta; cab: cabeceo (sube la punta que ve hacia +y)
export const por = (A, B) => { const o = new Array(12); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) o[i * 4 + j] = A[i * 4] * B[j] + A[i * 4 + 1] * B[4 + j] + A[i * 4 + 2] * B[8 + j] + (j === 3 ? A[i * 4 + 3] : 0); return o; };
const pt = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3], m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7], m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]];
const vc = (m, p) => [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[4] * p[0] + m[5] * p[1] + m[6] * p[2], m[8] * p[0] + m[9] * p[1] + m[10] * p[2]];
export const res = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], uni = (v) => { const l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
export const FILO = { ab: 1, der: 2, ar: 4, izq: 8, todo: 15 };

// estado: 0 siempre, 1 solo con la nave cerrada, 2 solo con la nave abierta, 3 solo da sombra
export function modelo() {
  const M = { c: [[], [], [], []], h: [[], [], [], []], hojas: [], e: 0, gr: GR.nave, t: I, pila: [] };
  M.dentro = (m, fn) => { M.pila.push(M.t); M.t = por(M.t, m); fn(); M.t = M.pila.pop(); return M; };
  M.con = (o, fn) => { const a = { e: M.e, gr: M.gr }; Object.assign(M, o); fn(); Object.assign(M, a); return M; };
  // o: t tinta · cl clase · f filos (suma de FILO) · g grueso del filo (px) · lt tinta del filo · d [paneles a lo largo, a lo alto] · j junta (px) · jt tinta de la junta · p paso de los puntos
  M.cara = (O, U, V, o = {}) => { const d = o.d || [1, 1]; M.c[o.e ?? M.e].push(...pt(M.t, O), ...vc(M.t, U), ...vc(M.t, V), 0, 0, 0, o.t ?? 0, o.cl ?? 0, o.f ?? 0, o.g ?? .7, d[0], d[1], o.gr ?? M.gr, o.lt ?? .85, o.j ?? 0, o.jt ?? 0, o.p ?? 1, o.x ?? 0); return M; };
  M.hilo = (a, b, o = {}) => { M.h[o.e ?? M.e].push(...pt(M.t, a), ...pt(M.t, b), o.g ?? .7, o.t ?? .85, o.gr ?? M.gr, o.b ?? 0); return M; };
  M.cadena = (p, o = {}, cierra = false) => { for (let i = 0; i < p.length - (cierra ? 0 : 1); i++) M.hilo(p[i], p[(i + 1) % p.length], o); return M; };
  // caja: caras t arriba, b abajo, f frente (-y), a atrás (+y), i izquierda (-x), d derecha (+x). o.t, o.f… sirven para todas; o.T, o.F, o.A, o.I, o.D, o.B cambian solo esa cara
  M.caja = (x0, y0, z0, x1, y1, z1, o = {}, solo = "tfaid") => {
    if (x1 < x0) [x0, x1] = [x1, x0]; if (y1 < y0) [y0, y1] = [y1, y0]; if (z1 < z0) [z0, z1] = [z1, z0]; const X = x1 - x0, Y = y1 - y0, Z = z1 - z0, k = (c) => ({ ...o, ...(o[c] || {}) });
    for (const c of solo) {
      if (c === "t") M.cara([x0, y0, z1], [X, 0, 0], [0, Y, 0], k("T")); else if (c === "b") M.cara([x0, y1, z0], [X, 0, 0], [0, -Y, 0], k("B")); else if (c === "f") M.cara([x0, y0, z0], [X, 0, 0], [0, 0, Z], k("F"));
      else if (c === "a") M.cara([x1, y1, z0], [-X, 0, 0], [0, 0, Z], k("A")); else if (c === "i") M.cara([x0, y1, z0], [0, -Y, 0], [0, 0, Z], k("I")); else if (c === "d") M.cara([x1, y0, z0], [0, Y, 0], [0, 0, Z], k("D"));
    } return M;
  };
  M.piso = (x0, y0, x1, y1, z, o) => M.cara([x0, y0, z], [x1 - x0, 0, 0], [0, y1 - y0, 0], o);
  // triángulo suelto: a, b, c vistos en contra del reloj desde fuera
  M.tri = (a, b, c, o = {}) => M.cara(a, res(b, a), res(c, a), { ...o, cl: CL.libre, x: o.cl === CL.blanco ? 1 : 0, d: [1, 1], j: 0, f: 0 });
  M.abanico = (p, o, eje) => { for (let i = 1; i < p.length - 1; i++) M.tri(p[0], p[i], p[i + 1], o, eje); return M; };
  M.cuatro = (a, b, c, d, o, eje) => { M.tri(a, b, c, o, eje); return M.tri(a, c, d, o, eje); };
  M.cil = (a, b, r, o = {}, n = 10, r2 = r, tapas = true) => {
    const w = uni(res(b, a)), u = uni(cruz(Math.abs(w[2]) < .9 ? [0, 0, 1] : [1, 0, 0], w)), v = cruz(w, u), q = (c, k, i) => { const g = 2 * Math.PI * i / n, x = Math.cos(g) * k, y = Math.sin(g) * k; return [c[0] + u[0] * x + v[0] * y, c[1] + u[1] * x + v[1] * y, c[2] + u[2] * x + v[2] * y]; };
    for (let i = 0; i < n; i++) M.cuatro(q(a, r, i), q(a, r, i + 1), q(b, r2, i + 1), q(b, r2, i), o); if (tapas) { const A = [], B = []; for (let i = 0; i < n; i++) { A.push(q(a, r, -i)); B.push(q(b, r2, i)); } M.abanico(B, { ...o, ...(o.tapa || {}) }); if (tapas !== 1) M.abanico(A, { ...o, ...(o.tapa || {}) }); } return M;
  };
  // perfil visto de lado [[y, z]…] con medio ancho propio en cada punto
  M.perfil = (p, an, o = {}, cantos = {}) => { const a = p.map(([y, z], i) => [-an[i], y, z]), b = p.map(([y, z], i) => [an[i], y, z]), n = p.length; M.abanico([...a], o, [0, 1, 0]); M.abanico([...b].reverse(), o, [0, 1, 0]); for (let i = 0; i < n; i++) { const j = (i + 1) % n; M.cuatro(a[j], a[i], b[i], b[j], { ...o, ...(cantos[i] || {}) }, [1, 0, 0]); } return M; };
  M.mete = (P, m) => { const T = por(M.t, m), n = P.c[0].length / NC; for (let i = 0; i < n; i++) { const q = P.c[0].slice(i * NC, i * NC + NC), w = [...pt(T, q), ...vc(T, q.slice(3, 6)), ...vc(T, q.slice(6, 9)), ...vc(T, q.slice(9, 12))]; for (let k = 0; k < 12; k++) q[k] = w[k]; M.c[M.e].push(...q); } for (let i = 0; i < P.h[0].length; i += NH) { const q = P.h[0].slice(i, i + NH); M.h[M.e].push(...pt(T, q), ...pt(T, q.slice(3, 6)), ...q.slice(6)); } return M; };
  M.cuenta = () => ({ caras: M.c.map((a) => a.length / NC), hilos: M.h.map((a) => a.length / NH), hojas: M.hojas.length / 8 });
  return M;
}
