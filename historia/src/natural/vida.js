// El tiempo de la portada natural: las partículas construyen la nave, el patio trabaja y, al final de cada vuelta, todo se deshace en partículas y se vuelve a construir. Cada vuelta enseña otra parte de las maniobras. Con S.fija la nave no se deshace y el patio trabaja sin cortes (la portada en partículas azul marino)
import { mat } from "../reticula/modelo.js"; import { rampaZ } from "../reticula/nave.js"; import { SEP, EJE } from "../portada/maniobra.js"; import { patio, CICLO } from "./rutas.js"; import { lim, suave, mez } from "../util.js"; import { mat4, H0 } from "../insti/motor.js"; import { O } from "./opciones.js";
const PI = Math.PI, RUE = 4.14; export const VUELTA = CICLO / 3, TOTAL = CICLO, ARMA = 6.2, SALE = 2.4, ETAPAS = [[.35, 2.2, 1.3, .16], [2.3, 2.9, 1.3, .16]];          // [empieza, dura, vuelo, cuánto espera la partícula a que se vea la pieza]
export function crearVida(X) {
  const S = { t: 0 }, ranura = (x) => O.andenes.some(([a, b]) => x > a && x < b), piso = (x, y) => (y > -3.2 && ranura(x) ? rampaZ(y) : 0);
  const trailer = (q, ver) => {
    const ex = q.x + Math.sin(q.c) * SEP, ey = q.y - Math.cos(q.c) * SEP, zk = piso(q.x, q.y), ze = piso(ex, ey), zd = piso(q.x - Math.sin(q.g) * RUE, q.y + Math.cos(q.g) * RUE), cab = Math.asin(lim((zd - zk) / RUE, -.5, .5)) + (q.a || 0) * .012, m = mat(ex, ey, ze, q.c, Math.asin((zk - ze) / SEP)); for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * EJE;
    const d = Math.atan(RUE * q.k), H = new Float32Array(H0), c = Math.cos(d), s = Math.sin(d), j = (x, y, a, l, w) => [x, y, Math.cos(a), Math.sin(a), l, w, 0, 0], md = 1.95, ct = 6.1; H.set([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, RUE * s, RUE - RUE * c, 0, 1], 16);
    return { tractor: mat4(mat(q.x, q.y, zk, q.g, cab)), caja: mat4(m), H, ver, tono: q.q ? .05 : .92, gira: [(q.s || 0) / .51, suave(lim((Math.abs(q.v || 0) - 1.2) / 3.3))], centro: [q.x + Math.sin(q.c) * 4.4, q.y - Math.cos(q.c) * 4.4, 1.6], cajas: [...j(q.x - Math.sin(q.g) * md, q.y + Math.cos(q.g) * md, q.g, 1.2, 3.35), ...j(q.x + Math.sin(q.c) * ct, q.y - Math.cos(q.c) * ct, q.c, 1.28, 7.2)] };
  };
  // gente: camina de un punto a otro, da la vuelta y regresa
  const gira = (y, z, a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, y - (y * c - z * s), z - (y * s + z * c), 1]; }, une = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let v = 0; for (let k = 0; k < 4; k++) v += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = v; } return o; };
  const gente = ([[x0, y0], [x1, y1], v, f, m], t, ver) => {
    const l = Math.hypot(x1 - x0, y1 - y0), T = TOTAL / Math.max(1, Math.round(TOTAL / (l / v + 1.6))), ve = l / (T - 1.6), k = t / T + f * 7.3, i = Math.floor(k), s = (k - i) * T, ida = ((i % 2) + 2) % 2 === 0, w = lim(s * ve / l), u = ida ? w : 1 - w, g = Math.atan2(-(x1 - x0), y1 - y0) + (ida ? 0 : PI) + PI * suave(lim((s - l / ve) / 1.6)), an = s * ve < l, p = s * ve / .74 * PI, A = an ? .42 * lim(Math.min(s, l / ve - s) * 3) : 0, H = new Float32Array(H0);
    for (const [b, q] of [[1, 0], [3, PI]]) { const a = A * Math.sin(p + q), h = gira(0, .88, a); H.set(h, b * 16); H.set(une(h, gira(.02, .46, -A * 1.5 * Math.max(0, Math.sin(p + q + 1.9)))), (b + 1) * 16); } H.set(gira(0, 1.38, -A * .85 * Math.sin(p)), 80); H.set(gira(0, 1.38, A * .85 * Math.sin(p)), 96);
    return { m: m ? "persona2" : "persona", H, ver, M: mat4(mat(mez(x0, x1, u), mez(y0, y1, u), .012 * Math.abs(Math.sin(p)) * (an ? 1 : 0), g)) };
  };
  return Object.assign(S, { avanza(dt) { S.t += dt; }, pinta() {
    const R = ((S.t % TOTAL) + TOTAL) % TOTAL, L = R % VUELTA, fin = VUELTA - L, T = S.fija ? 1e3 : fin < SALE ? ARMA * fin / SALE : L, [E, F] = ETAPAS, ver = suave(lim((T - 4.9) / .8)), tr = ver > 0 ? patio(R).map((q) => trailer(q, ver)) : [];
    X.dibuja({ T, av: T > ARMA ? [2, 2] : [(T - E[0]) / E[1] + .01, (T - F[0]) / F[1] + .01], etapas: ETAPAS, polvo: T < ARMA + .3, reloj: S.fija ? S.t : R, vuelta: S.corta ? L / VUELTA : S.t / TOTAL, deriva: S.corta ? 1 / 3 : 1, buril: S.corta ? 1 : lim(S.t / 1.8),          // corta: una sola vuelta que empata con su principio, para grabarla en video
      listo: suave(lim((T - 5.4) / .8)), trailers: tr, gente: T > 5.2 ? O.gente.map((g) => gente(g, R, lim((T - 5.2) / .7))) : [], banderas: suave(lim((T - 4.9) / 1.2)) });
  } });
}
