// El movimiento, todo con el mismo ciclo: la nave se levanta de su planta y después el patio trabaja sin parar. Todo se repite cada CICLO segundos, así también cierra parejo en video
import { mat } from "../reticula/modelo.js"; import { rampaZ } from "../reticula/nave.js"; import { SEP, EJE, MUELLE } from "../portada/maniobra.js"; import { patio, CICLO, DATOS } from "./maniobras.js"; import { lim, mez, suave } from "../util.js";
const PI = Math.PI, RUE = 4.75, justo = (s) => CICLO / Math.round(CICLO / s), VIAS = [["auto", 0, 1], ["camioneta", .36, 1], ["auto2", .70, 1], ["auto", .2, -1], ["auto2", .62, -1]]; export const ARMA = 3.3;
export function crearVida(X, O) {
  const V = O.vida, [mir, cor, fin] = O.rampas, slot = (x) => { const u = (mir ? Math.abs(x) : x) - cor, q = u - Math.floor(u / 12) * 12; return u > 12 && u < fin && q > .2 && q < 6.1; }, piso = (x, y) => (y > -3.2 && slot(x) ? rampaZ(y) : y < -39.5 ? -.12 : .02), S = { t: 0, r: 0, F: null };
  const ruedas = (x, y, z, g, cab, k, v) => { const d = Math.atan(RUE * k), c = Math.cos(cab); for (const s of [-1, 1]) { const u = s * 1.03, w = RUE * c; X.pon("llanta", mat(x + u * Math.cos(g) - w * Math.sin(g), y + u * Math.sin(g) + w * Math.cos(g), z + RUE * Math.sin(cab), g + d), v); } };
  const trailer = (q, caja, tractor, v, sueltas) => {
    const ex = q.x + Math.sin(q.c) * SEP, ey = q.y - Math.cos(q.c) * SEP, zk = piso(q.x, q.y), ze = piso(ex, ey), zd = piso(q.x - Math.sin(q.g) * RUE, q.y + Math.cos(q.g) * RUE), cab = Math.asin(lim((zd - zk) / RUE * .5 + .5) * 2 - 1) + (q.a || 0) * .012; X.pon(tractor, mat(q.x, q.y, zk, q.g, cab), v); if (sueltas) ruedas(q.x, q.y, zk, q.g, cab, q.k, v);
    const m = mat(ex, ey, ze, q.c, Math.asin((zk - ze) / SEP)); for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * EJE; X.pon(caja, m, v);
  };
  // el techo: una ventana que recorre la nave por módulos (a) o que se abre del eje hacia los lados (b)
  const techo = (m) => { if (V.techo === "ventana") { const D = CICLO / 8, u = Math.max(0, m - 1.2), k = Math.floor(u / D), f = u / D - k, N = 5, p = 8, l = (i) => { const j = ((i + 2) % p + p) % p; return j < N ? j : p - j; }, q = mez(l(k), l(k + 1), suave(lim((f - .62) / .38))), ab = suave(lim((m - .3) / 1.8)); return ab <= 0 ? [0, 0] : [Math.max(.45, 12 * q + 12 - 12 * ab), Math.min(71.55, 12 * q + 12 + 12 * ab)]; } if (V.techo === "eje") { const D = CICLO / 4, u = ((m - .8) % D + D) % D, a = m < .8 ? 0 : suave(lim(u / 2.8)) * (1 - suave(lim((u - 11) / 2.8))), w = 50.4 * a; return [-w, w]; } return [0, 0]; };
  return Object.assign(S, {
    avanza(dt) { S.t += dt; S.r = X.sembrada ? S.r + dt : 0; },
    pinta() {
      const { r } = S, m = r - ARMA, P = O.plano, t = m; X.empieza(); const F = S.F = { t: S.t, piso: r < .02 ? -20 : 150 * lim(r / 2) ** 1.3, plano: mez(P.de, P.a, suave(lim((r - .45) / 2.6))), movil: suave(lim((r - 2.7) / .8)), vent: techo(m), barrido: 999, fuerza: 0 }; if (r >= ARMA) F.plano = 1e4;
      const B = justo(8), u = ((m - 1.4) % B + B) % B; if (m > 1.4 && u < 4) { F.barrido = mez(O.barre.de, O.barre.a, u / 4); F.fuerza = Math.min(1, Math.sin(PI * u / 4) * 3); }
      if (F.movil > 0) {
        const c = m + DATOS.g3 - 1.6, L = patio(c); for (const [x, ca, tr] of V.fijos) trailer({ x, y: MUELLE, g: PI, c: PI, k: 0 }, ca, tr, 2); for (const q of L) trailer({ ...q, x: q.x + V.dx }, q.q ? "caja2" : "caja", q.q ? "tractor2" : "tractor", 1, true);
        // cada cortina abre cuando el tráiler ya está en su andén y baja antes de que salga
        V.cortinas.forEach((x, i) => { let a = 0; for (const q of L) if (q.quieto && Math.abs(q.x + V.dx - x) < .1) a = suave(lim((q.u - .2) / .9)) * suave(lim((q.falta - .2) / .9)); if (i === 2) { const D = CICLO / 4, w = ((m + 6) % D + D) % D; a = suave(lim(w / 1.4)) * (1 - suave(lim((w - 9) / 1.4))); } const e = 1 - .94 * a; X.pon("cortina", [1, 0, 0, x, 0, 1, 0, 13.44, 0, 0, e, 3.7 * (1 - e)]); });
        const LA = 230, T = CICLO / 3; for (const [n, f, s] of VIAS) { const p = (((t / T + f) % 1) + 1) % 1, x = s * (p - .5) * LA + 34 * (mir ? 0 : 1); if (s < 0 && L.some((q) => q.y < -30 && Math.abs(q.x + V.dx - x) < 40)) continue; X.pon(n, mat(x, s > 0 ? -53 : -45.3, -.1, -s * PI / 2), 1); }
        for (const [[x0, y0], [x1, y1], v, f] of V.pasea) { const l = Math.hypot(x1 - x0, y1 - y0), D = justo(2 * (l / v + 2.4)), T2 = D / 2, ve = l / (T2 - 2.4), p = ((t / T2 + f * 2) % 2 + 2) % 2, i = p < 1, s = (p % 1) * T2, w0 = lim(s * ve / l), quieto = s * ve > l, w = i ? w0 : 1 - w0, g0 = Math.atan2(-(x1 - x0), y1 - y0) + (i ? 0 : PI), g = quieto ? g0 + PI * suave(lim((s - l / ve - .9) / 1.2)) : g0, a = Math.floor(s * ve / .37) % 4; X.pon(quieto ? "pasoB" : a === 0 ? "pasoA" : a === 2 ? "pasoC" : "pasoB", mat(mez(x0, x1, w), mez(y0, y1, w), mir ? .1 : .04, g)); }
        for (const [x, a, b, v, o] of V.monta) { const l = Math.abs(b - a), D = justo(2 * l / v), p = ((t / D * 2 + o * 2) % 2 + 2) % 2, w = p < 1 ? suave(p) : 1 - suave(p - 1), g = (p < 1) === (b > a) ? 0 : PI; X.pon("montacargas", mat(x, mez(a, b, w), .04, g), x > F.vent[0] - 4 && x < F.vent[1] + 4 ? 1 : 0); }
        if (V.plumas) { const cerca = (f) => Math.max(0, ...L.filter(f).map((q) => suave(lim((14 - Math.abs(q.y + 37)) / 6)))); [[29, -1, (q) => q.v > 0 && Math.cos(q.g) > -.2 && q.y < -10], [12.8, 1, (q) => q.v > 0 && Math.cos(q.g) < -.2 && q.y < -10]].forEach(([x, d, f]) => { const a = 1.32 * cerca(f), co = Math.cos(a), si = Math.sin(a); X.pon("pluma", [d * co, 0, -d * si, x, 0, d, 0, -36.2, si, 0, co, 1]); }); }
      }
      X.dibuja(F);
    },
  });
}
export { CICLO };
