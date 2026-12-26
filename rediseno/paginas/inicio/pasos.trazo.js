// Íconos de línea dibujados en una retícula de 72 × 72 cuadritos, sin suavizado.
// Se forman por barrido (del centro hacia afuera, de abajo hacia arriba o de izquierda a derecha), hacen una pausa y luego no dejan de moverse mientras se ven.
//   <canvas data-trazo="terreno" aria-hidden="true"></canvas>   traza(lienzo, dibujo, { espera: 360 })
import { alVer, cuadro, quieto } from "../../comun/guion/utiles.js";

const N = 72, C = N / 2, TAU = Math.PI * 2, PAUSA = 2100, CADA = 1000 / 30;
const ruido = (i, j) => { const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return s - Math.floor(s); };      // qué puntos de la orilla prenden primero
const FRENTE = { centro: (i, j) => Math.hypot(i + .5 - C, j + .5 - C) / C, sube: (i, j) => 1 - j / N, avanza: (i, j) => i / N };

/* La pluma prende cuadritos. Coordenadas en cuadros: 0,0 arriba a la izquierda y 72,72 abajo a la derecha */
export class Pluma {
  c = new Uint8Array(N * N);
  limpia() { this.c.fill(0); }
  pon(i, j) { if (i >= 0 && j >= 0 && i < N && j < N) this.c[j * N + i] = 1; }
  punto(x, y, t = 3) { const a = Math.round(x - t / 2), b = Math.round(y - t / 2); for (let j = 0; j < t; j++) for (let i = 0; i < t; i++) this.pon(a + i, b + j); }
  // prende todos los cuadritos por los que pasa la raya, también en las diagonales
  linea([x0, y0], [x1, y1]) {
    let i = Math.floor(x0), j = Math.floor(y0); const dx = x1 - x0, dy = y1 - y0, sx = Math.sign(dx), sy = Math.sign(dy), px = Math.abs(1 / dx), py = Math.abs(1 / dy);
    let tx = dx ? (sx > 0 ? i + 1 - x0 : x0 - i) * px : Infinity, ty = dy ? (sy > 0 ? j + 1 - y0 : y0 - j) * py : Infinity;
    this.pon(i, j); for (let n = Math.abs(Math.floor(x1) - i) + Math.abs(Math.floor(y1) - j); n > 0; n--) { if (tx < ty) { tx += px; i += sx; } else { ty += py; j += sy; } this.pon(i, j); }
  }
  sigue(P, cierra) { for (let k = 1; k < P.length; k++) this.linea(P[k - 1], P[k]); if (cierra) this.linea(P[P.length - 1], P[0]); }
  puntea(a, b, cada = 4) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d <= l; d += cada) this.pon(Math.floor(a[0] + (b[0] - a[0]) * d / (l || 1)), Math.floor(a[1] + (b[1] - a[1]) * d / (l || 1))); }
}
// giro sobre el eje vertical visto un poco desde arriba: (x a la derecha, y hacia arriba, z hacia quien mira) → cuadros
const gira = (a, alza = .14, cy = C) => { const s = Math.sin(a), k = Math.cos(a), e = Math.sin(alza), f = Math.cos(alza); return (x, y, z = 0) => [C + x * k + z * s, cy - y * f + (z * k - x * s) * e]; };
const vaiven = (t, grados = 34, atras = 0) => grados * Math.PI / 180 * Math.sin(TAU * Math.max(0, t - atras) / 8);       // 8 s por vuelta
const arco = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));

export const dibujos = {
  // el terreno: curvas de nivel alrededor de un punto y la visual del topógrafo que las recorre
  terreno: { frente: "centro", dura: 1360, pinta(p, t) {
    for (const [R, f, x, y] of [[8.6, 1.1, -1, .4], [15.6, .75, -.4, .6], [23, .35, .6, .2]]) p.sigue(arco(56, 0, TAU, a => { const r = R * (1 + .13 * Math.sin(2 * a + f) + .075 * Math.sin(3 * a - f)); return [C + x + r * Math.cos(a), C + y + r * Math.sin(a) * .97]; }));
    const a = t * TAU / 8, m = [C + Math.sin(a) * 28, C - Math.cos(a) * 28]; p.linea([C, C], m); p.punto(C + .5, C + .5); p.punto(m[0] + .5, m[1] + .5);
  } },
  // la nave en capas: terreno, piso, estructura y techo, separados sobre un mismo eje
  capas: { frente: "sube", dura: 1700, pinta(p, t) {
    const A = 21.4, E = .285, y0 = 65.5, y1 = 5.5;
    for (let k = 0; k < 4; k++) {
      const g = gira(vaiven(t, 32, k * .32) + Math.PI / 4, E, [57.5, 46, 32.5, 17.5][k]), s = A * Math.SQRT1_2, q = (u, v, h = 0) => g(u * s, h, v * s), marco = h => p.sigue([q(-1, -1, h), q(1, -1, h), q(1, 1, h), q(-1, 1, h)], true);
      if (k < 2) marco(0);
      if (k === 1) { p.linea(q(0, -1), q(0, 1)); p.linea(q(-1, 0), q(1, 0)); }
      if (k === 2) { marco(2.5); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.linea(q(u, v, 2.5), q(u, v, -5)); }
      if (k === 3) { const D = 3, z = v => { const P = []; for (let i = 0; i < D; i++) P.push(q(-1 + i * 2 / D, v), q(-1 + (i + 1) * 2 / D, v, 5.5)); P.push(q(1, v)); return P; }, a = z(1), b = z(-1); p.sigue(a); p.sigue(b); for (const i of [0, 1, 3, 5, 6]) p.linea(a[i], b[i]); }
    }
    p.linea([C, y0], [C, y1]); p.punto(C + .5, y0); p.punto(C + .5, y1);
  } },
  // la llave que da la vuelta en la cerradura
  llave: { frente: "avanza", dura: 1950, pinta(p, t) {
    const a = 1.32 * Math.sin(TAU * t / 4 + .0001), k = Math.cos(a), y = C;
    p.linea([8, y], [44, y]); p.punto(8.5, y + .5);
    for (const [x, w, h] of [[14, 4, 9], [21, 3, 6], [27, 5, 10]]) p.sigue([[x, y], [x, y + h * k], [x + w, y + h * k], [x + w, y]]);
    const r = Math.max(2, 5.5 * Math.abs(Math.cos(a * .82))); p.sigue([[38, y - r], [41, y - r], [41, y + r], [38, y + r]], true);
    for (const R of [12.2, 6.4]) { const q = Math.max(1.4, R * Math.abs(Math.cos(a * .9))); p.sigue(arco(40, 0, TAU, b => [53 + R * Math.cos(b), y + q * Math.sin(b)])); }
  } },
  // la obra completa: el casco
  casco: { frente: "sube", dura: 1640, pinta(p, t) {
    const g = gira(vaiven(t, 24) - 1.12, .27, 51), R = 21, H = 24, W = 16.5;
    p.sigue(arco(52, 0, TAU, a => { const z = Math.sin(a); return g(Math.cos(a) * W * 1.16, 0, z * R * (z > 0 ? 1.5 : 1.12)); }));
    p.sigue(arco(44, 0, TAU, a => g(Math.cos(a) * W, 3, Math.sin(a) * R)));
    for (const x of [-3.2, 3.2]) p.sigue(arco(30, 0, Math.PI, a => g(x, 3 + Math.sin(a) * H, Math.cos(a) * R)));
    for (const s of [-1, 1]) p.sigue(arco(26, 0, Math.PI, a => g(s * (3.2 + Math.sin(a) * W * .5), 3 + Math.sin(a) * (H - 6.5), Math.cos(a) * R * .9)));
  } },
  // a la medida: la nave con sus cotas
  medida: { frente: "centro", dura: 1150, pinta(p, t) {
    const g = gira(vaiven(t, 34) - .52, .3, 41), X = 20, Z = 11, B = -9, T = 7, D = 3, w = 2 * X / D, perfil = z => { const P = [g(-X, B, z)]; for (let i = 0; i < D; i++) P.push(g(-X + i * w, T + 8, z), g(-X + (i + 1) * w, T, z)); P.push(g(X, B, z)); return P; };
    const a = perfil(Z), b = perfil(-Z); p.sigue(a, true); p.sigue(b); for (const i of [0, 1, 3, 5, 6, 7]) p.linea(a[i], b[i]); p.linea(b[b.length - 1], b[0]);
    const y = B - 8.5, m = [[-X, Z], [X, Z], [X, -Z]]; p.sigue(m.map(([x, z]) => g(x, y, z))); for (const [x, z] of m) p.linea(g(x, y + 2.5, z), g(x, y - 2.5, z));
  } },
  // andén a ras de piso: la rampa baja desde el patio hacia la cortina; la caja se inclina igual que ella y su piso queda al nivel de la nave
  anden: { frente: "avanza", dura: 1540, pinta(p, t) {
    const g = gira(vaiven(t, 32), .035, C + 2), q = (x, y) => g(x, y, 0), suelo = x => x < 19 ? -11.4 + 6.4 * (x + 15) / 34 : -5, rueda = x => p.sigue(arco(16, 0, TAU, a => q(x + 3 * Math.cos(a), suelo(x) + 3.1 + 3 * Math.sin(a))));
    p.sigue([q(-31, -5), q(-15, -5), q(-15, -11.4), q(19, -5), q(31, -5)]); p.sigue([q(-15, 12), q(-15, 21), q(-1, 21)]); p.linea(q(-31, 21), q(-15, 21));
    p.sigue([[-13.4, 6.4], [12, 6.4], [12, 18.6], [-13.4, 18.6]].map(([x, h]) => q(x, suelo(x) + h)), true);
    p.sigue([q(15, -1.4), q(15, 11.5), q(21.5, 11.5), q(23, 5), q(29.8, 4), q(29.8, -1.4)], true); p.linea(q(18, 5), q(23, 5));
    for (const x of [-9, -2, 10, 25.6]) rueda(x);
  } },
  // luz natural: el techo en diente de sierra y los rayos que entran por sus vidrios
  sierra: { frente: "sube", dura: 1300, pinta(p, t) {
    const g = gira(vaiven(t, 28) - .24, .2, 46), X = 25, Z = 8, D = 3, w = 2 * X / D, perfil = z => { const P = []; for (let i = 0; i < D; i++) P.push(g(-X + i * w, 12, z), g(-X + i * w, 24, z)); P.push(g(X, 12, z)); return P; };
    const a = perfil(Z), b = perfil(-Z); p.sigue(a); p.sigue(b); for (let i = 0; i < a.length; i++) p.linea(a[i], b[i]);
    p.sigue([g(-X, 12, Z), g(-X, -13, Z), g(X, -13, Z), g(X, 12, Z)]);
    for (let i = 0; i < D; i++) { const x = -X + i * w; for (let d = (t * 9) % 7 - 7; d < 22; d += 7) { const u = Math.max(0, d), v = Math.min(22, d + 4); if (v > u) p.linea(g(x + 2 + u * .5, 17 - u * 1.3, 0), g(x + 2 + v * .5, 17 - v * 1.3, 0)); } }
  } },
};

export function traza(lienzo, nombre, { espera = 0 } = {}) {
  const d = dibujos[nombre], p = new Pluma(), f = FRENTE[d.frente], g = lienzo.getContext("2d"), orden = new Float32Array(N * N); let reloj = -1, inicio = 0, pinto = -1e9, ultimo = "", S = 0;
  // cuándo prende cada cuadrito: su lugar en el barrido, de la primera a la última raya del dibujo, con una orilla despareja
  d.pinta(p, 0); let de = 9, a = -9; for (let k = 0; k < orden.length; k++) if (p.c[k]) { const v = f(k % N, k / N | 0); de = Math.min(de, v); a = Math.max(a, v); }
  for (let k = 0; k < orden.length; k++) { const i = k % N, j = k / N | 0; orden[k] = (f(i, j) - de) / (a - de) * .9 + ruido(i, j) * .1; }
  const mide = () => { const w = lienzo.clientWidth; if (!w) return false; const n = Math.max(N, Math.round(w * Math.min(3, devicePixelRatio || 1))); if (n !== S) { lienzo.width = lienzo.height = S = n; ultimo = ""; } return true; };
  function dibuja(t, hasta) {
    if (!S && !mide()) return; p.limpia(); d.pinta(p, t); if (hasta < 1) for (let k = 0; k < p.c.length; k++) if (p.c[k] && orden[k] > hasta) p.c[k] = 0;
    g.clearRect(0, 0, S, S); g.fillStyle = getComputedStyle(lienzo).color; const s = S / N;
    for (let j = 0; j < N; j++) { const y0 = Math.round(j * s), y1 = Math.round((j + 1) * s); for (let i = 0; i < N; i++) { if (!p.c[j * N + i]) continue; let k = i; while (k + 1 < N && p.c[j * N + k + 1]) k++; const x0 = Math.round(i * s); g.fillRect(x0, y0, Math.round((k + 1) * s) - x0, y1 - y0); i = k; } }
  }
  const completo = () => dibuja(0, 1); new ResizeObserver(() => { const antes = S; if (mide() && S !== antes && reloj > 0) dibuja(Math.max(0, reloj - PAUSA) / 1000, reloj / d.dura); else if (quieto()) completo(); }).observe(lienzo);
  if (quieto()) { mide(); completo(); return { listo: true }; }
  let para = null, visto = false, arrancado = false;
  // el tiempo corre desde que se activa, aunque no se vea: si aparece tarde, aparece avanzado
  const paso = ahora => { reloj = ahora - inicio; if (ahora - pinto < CADA - 4 || reloj < 0) return; pinto = ahora; const formado = Math.min(1, reloj / d.dura), t = Math.max(0, reloj - PAUSA) / 1000, clave = formado < 1 ? "f" + reloj : t > 0 ? "t" + t : "quieto"; if (clave === ultimo) return; ultimo = clave; dibuja(t, formado); };
  const revisa = () => { if (visto && arrancado && !para) { mide(); para = cuadro(paso); } else if (!visto && para) { para(); para = null; } };
  alVer(lienzo, (_, ve) => { visto = ve; revisa(); }, { una: false, umbral: 0 });
  return { arranca() { inicio = performance.now() + espera; arrancado = true; revisa(); } };
}
