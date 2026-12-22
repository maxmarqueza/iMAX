// La operación: tráileres que entran al patio y bajan de reversa por la rampa, montacargas, gente, robots, bandas y extractores
import { bezier, simular, PERNO, EJE } from "./ruta.js";
import { lim, mez, paso } from "../util.js";
const PI = Math.PI, SEP = PERNO - EJE;
export const rampa = (x, y) => { const q = x - Math.floor(x / 12) * 12; if (x < 12 || x > 72 || q < .1 || q > 6.2 || y < -3.2 || y > 13.9) return 0; const t = lim((y + 3.2) / 11.8); return -1.2 * t * t * (3 - 2 * t); };

// Recorridos. Rumbo h: 0 = hacia la calle, π = hacia la nave, π/2 = a la derecha
const RUTAS = {
  1: { entra: [[20.5, 46, PI], [22.5, 24.5, 2.55], [33.5, 21.5, 1.22]], k: [[8, 8], [6, 6]] },
  2: { entra: [[20.5, 46, PI], [28.0, 19.0, 1.95], [43.0, 22.0, 1.15]], k: [[12, 9], [8, 8]] },
  4: { entra: [[20.5, 46, PI], [34.0, 18.5, 1.62], [66.0, 24.0, 1.15]], k: [[14, 10], [14, 10]] },
};
function ruta(d) {
  const xd = 12 * d + 3.14, R = RUTAS[d], [a, b, c] = R.entra, muelle = [xd, PERNO - 13.42], sal = simular(bezier(muelle, 0, [c[0], c[1]], c[2], 11, 9), 0), fin = sal[sal.length - 1], rev = sal.slice().reverse();
  const ent = simular([...bezier([a[0], a[1]], a[2], [b[0], b[1]], b[2], ...R.k[0]), ...bezier([b[0], b[1]], b[2], [c[0], c[1]], c[2], ...R.k[1])], PI), dif = rev[0].c - ent[ent.length - 1].c; ent.forEach((q, i) => { const t = lim((i / ent.length - .5) / .5); q.c += dif * t * t * (3 - 2 * t); });
  const lejos = simular(bezier([fin.x, fin.z], fin.h, [fin.x + 20, fin.z + 24], .3, 9, 9), fin.c), va = [...sal, ...lejos];
  const en = (l, u) => { const k = lim(u) * (l.length - 1), i = Math.min(l.length - 2, Math.floor(k)), t = k - i, p = l[i], q = l[i + 1]; return { x: mez(p.x, q.x, t), z: mez(p.z, q.z, t), h: mez(p.h, q.h, t), c: mez(p.c, q.c, t) }; };
  return { entra: (u) => en(ent, u), reversa: (u) => en(rev, u), sale: (u) => en(va, u) };
}
const suave = (t) => { t = lim(t); return t * t * (3 - 2 * t); }, frena = (t) => { t = lim(t); return 1 - Math.pow(1 - t, 2.2); };

export function crearActores(T, H) {
  const { lote, manchas, mats: { mat } } = T, L = H.lugares, rutas = { 1: ruta(1), 2: ruta(2), 4: ruta(4) }, base = [1, 1, 1, 1];
  // ---- tráileres: cada uno con su andén; nunca se mueven dos a la vez
  const tr = lote("tractor", 3), ca = lote("caja", 3), cb = lote("caja2", 3), CAM = [{ d: 2, s: 30, tinte: [.018, .062, .235], caja: ca }, { d: 1, s: 0, tinte: [.70, .71, .71], caja: cb }, { d: 4, s: 46, tinte: [.27, .012, .010], caja: ca }], P = 78, anda = (c) => (c.s > 0 && c.s < 18) || (c.s > 69 && c.s < P);
  const lej = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -80]; for (let i = 0; i < 3; i++) { ca.pon(i, lej); cb.pon(i, lej); }
  const punto = (m, x, y, z) => [m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]];
  // ---- montacargas: van y vienen por su pasillo
  const MC = [{ m: "mc1", p: [28.75, 19.5], q: [28.75, 34], g: 0, v: 2.1, f: 0 }, { m: "mc2", p: [34.15, 36], q: [34.15, 19.8], g: PI, v: 1.9, f: 9, alza: 1.75 }, { m: "mc1", p: [20, 16.2], q: [58, 16.2], g: -PI / 2, v: 3.0, f: 4 }, { m: "mc0", p: [45.0, 19.4], q: [45.0, 37], g: 0, v: 2.3, f: 14 }, { m: "mc2", p: [49.6, 30.2], q: [70.4, 30.2], g: -PI / 2, v: 2.2, f: 2 }];
  const lm = { mc0: lote("mc0", 3, 3), mc1: lote("mc1", 3, 3), mc2: lote("mc2", 3, 3) }; MC.forEach((q) => { q.i = lm[q.m].n; lm[q.m].pon(q.i, lej); q.l = Math.hypot(q.q[0] - q.p[0], q.q[1] - q.p[1]); });
  // ---- gente que camina: ida y vuelta por tramos cortos
  const LARGO = { "23.6,22": 15, "23.7,30.5": 11, "34.4,20.4": 12, "44.9,21": 12, "-8.4,6": 17, "-8.6,17": 20, "5.2,-6.4": 8, "4.3,-6": 8, "-3.4,-7": 3.4, "3.6,-11": 6, "20.4,-1.6": 3 };
  const lp = [0, 1, 2, 3, 4].map((i) => lote("persona" + i, 8, 1)), GE = L.caminan.map(([x, y, z, g], i) => { const m = Math.abs(z - .1) < .01 && y < 18 ? [2, 3, 4][i % 3] : [0, 1][i % 2], q = { x, y, z, g, m, i: lp[m].n, l: LARGO[`${x},${y}`] ?? 2.2, v: 1.15 + (i * .37 % .35), f: i * 3.7 }; lp[m].pon(q.i, lej); return q; });
  // ---- robots: cinco eslabones por brazo
  const lr = [0, 1, 2, 3, 4].map((i) => lote("robot" + i, 6)); L.robots.forEach(([x, y], i) => lr[0].pon(i, mat(x, y, 0)));
  const POSES = [[.50, -.55, 0], [.25, -.78, .1], [.62, -.42, 1.9], [.78, -.66, 2.1], [.40, -.35, 1.2]], GIRO = [PI, PI + .2, PI - .2, 0, .2, -.2];
  // ---- mercancía en las bandas
  const COL = [[.45, .30, .17], [.45, .30, .17], [.03, .13, .42], [.62, .62, .60], [.72, .24, .03]], cu = lote("cubo", 60), CA = []; for (const [y, x0, x1, n, v] of [[28.6, 2.4, 21.4, 9, .75], [20.6, 2.4, 21.4, 8, -.62], [36.6, 50.4, 70.4, 11, .9], [32, 50.4, 70.4, 10, -.8]]) for (let i = 0; i < n; i++) { const a = (i * 7 + n) % 5, w = .40 + (i * .173 % .22); CA.push({ y, x0, l: x1 - x0, v, f: i / n + (i * .313 % .05), w, h: .24 + (i * .29 % .2), i: cu.n }); cu.pon(cu.n, lej, [...COL[a], 1]); }
  const tu = lote("turbina", 15, 2); L.turbinas.forEach(([x, y, z], i) => tu.pon(i, mat(x, y, z), base, [i, .34, 0, 0])); const ve = lote("ventilador", 4, 2); [[12, 21], [12, 34.8], [60, 21], [60, 34.8]].forEach(([x, y], i) => ve.pon(i, mat(x, y, 7.2), base, [i, -1, 0, 0]));
  const adentro = [...Object.values(lm), ...lr, cu, ve], todos = [tr, ca, cb, ...adentro, ...lp, tu], mch = manchas(40), A = {
    faros: [], camiones: CAM, rutas, viento: 1,
    // clic en el patio: el tráiler del andén más cercano entra o sale en cuanto el patio esté libre
    llama(x) { const c = CAM.reduce((a, b) => (Math.abs(12 * b.d + 3 - x) < Math.abs(12 * a.d + 3 - x) ? b : a)); if (!anda(c)) c.pide = 1; return c; },
    // t: reloj de la operación · k: qué tanto ha aparecido (0 a 1) · noche
    mueve(t, dt, k, noche) {
      mch.n = 0; const v1 = (l, i, a) => { l.d[i * 20 + 15] = a; l.sucio = true; };
      CAM.forEach((c, i) => {
        const ocupado = CAM.some((o) => o !== c && anda(o)), n = c.s + dt; if (c.s <= 0) { c.pausa = (c.pausa || 0) - dt; if (!ocupado && (c.pausa <= 0 || c.pide)) { c.s = dt; c.pide = 0; } } else if (c.s < 69) c.s = c.pide && c.s >= 18 ? 69 : Math.min(69, n); else if (c.s > 69 || !ocupado) { c.pide = 0; c.s = n; if (n >= P) { c.s = 0; c.pausa = 5; c.cic = (c.cic || 0) + 1; } }
        const s = c.s, r = rutas[c.d], cic = c.cic || 0; let q, freno = 0, luz = 1, ver = 1;
        if (s < 9.5) q = r.entra(mez(0, 1, frena(s / 9.5) * .35 + suave(s / 9.5) * .65)); else if (s < 18) { q = r.reversa(suave((s - 9.5) / 8.5)); freno = 1; } else if (s < 69) { q = r.reversa(1); luz = s < 20 || s > 67 ? 1 : 0; freno = luz; } else { q = r.sale(Math.pow((s - 69) / 9, 1.75)); ver = 1 - lim((s - 77.5) / .5); }
        if (s < .6) ver = Math.max(0, s / .6); const caja = cic % 2 ? (c.caja === ca ? cb : ca) : c.caja, otra = caja === ca ? cb : ca;
        const x = q.x, y = -q.z, rh = PI + q.h, rc = PI + q.c, sx = Math.sin(q.c), sy = -Math.cos(q.c), ex = x - sx * SEP, ey = y - sy * SEP, zk = rampa(x, y), ze = rampa(ex, ey), hx = Math.sin(q.h), hy = -Math.cos(q.h), zd = rampa(x + hx * 4.14, y + hy * 4.14);
        const mt = mat(x, y, zk, rh, Math.asin(lim((zd - zk) / 4.14, -.5, .5))), m = mat(ex, ey, ze, rc, Math.asin(lim((zk - ze) / SEP, -.5, .5))); for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * EJE;
        tr.pon(i, mt, [...c.tinte, k * ver], [0, 0, 0, luz]); caja.pon(i, m, [1, 1, 1, k * ver], [0, 0, 0, freno ? 1 : luz * .5]); v1(otra, i, 0); otra.d.set(lej, i * 20);
        if (k * ver > .4) { mch.pon(mt, [1.22, 3.2, 1.8, .80 * k]); mch.pon(m, [1.25, 7.2, 7.3, .86 * k]); } const f = punto(mt, 0, 5.3, 1.1); A.faros[i] = { p: f, d: [hx, hy, 0], f: luz * k * ver * noche }; c.pos = [x, y, 2.6]; c.s = s; c.q = q;
      });
      for (const q of MC) { const T_ = q.l / q.v, e = 2.6, c = 2 * (T_ + e), s = (((t + q.f) % c) + c) % c; let u, al = 0; if (s < T_) u = suave(s / T_); else if (s < T_ + e) { u = 1; al = Math.sin((s - T_) / e * PI); } else if (s < 2 * T_ + e) u = 1 - suave((s - T_ - e) / T_); else { u = 0; al = Math.sin((s - 2 * T_ - e) / e * PI); } const x = mez(q.p[0], q.q[0], u), y = mez(q.p[1], q.q[1], u), m = mat(x, y, 0, q.g); lm[q.m].pon(q.i, m, base, [al * (q.alza || .5), 0, 0, .6]); mch.pon(m, [.55, 1.3, .1, .8]); }
      for (const q of GE) { const T_ = q.l / q.v, g = .8, c = 2 * (T_ + g), s = (((t + q.f) % c) + c) % c, ida = s < T_ + g, r = ida ? s : s - T_ - g, u = lim(r / T_), an = q.g + (ida ? 0 : PI) + (r > T_ ? suave((r - T_) / g) * PI : 0), w = (ida ? u : 1 - u) * q.l, x = q.x - Math.sin(q.g) * w, y = q.y + Math.cos(q.g) * w, m = mat(x, y, q.z, an), fuera = y < 0 || x < 0; lp[q.m].pon(q.i, m, [1, 1, 1, fuera ? k : 1], [(ida ? w : 2 * q.l - w) * 4.3, r > T_ ? .25 : 1, 0, 0]); if (!fuera || k > .5) mch.pon(m, [.16, .16, 0, .62]); }
      L.robots.forEach(([x, y], i) => {                                      // cada brazo recorre sus posiciones, con pausa al tomar y al soltar
        const n = POSES.length, w = t * .55 + i * 1.7, a = Math.floor(w), f = suave((w - a) * 1.5), p = POSES[((a + i * 2) % n + n) % n], q = POSES[((a + 1 + i * 2) % n + n) % n], g1 = mez(p[0], q[0], f), g2 = mez(p[1], q[1], f), gi = GIRO[i] + mez(p[2], q[2], f) * (i % 2 ? -1 : 1), s = Math.sin(gi), c = Math.cos(gi), en = (v, z) => [x - s * v, y + c * v, .75 + z], A1 = en(.05, .28), v2 = .05 + 1.15 * Math.sin(g1), z2 = .28 + 1.15 * Math.cos(g1), v3 = v2 + 1.15 * Math.cos(g2), z3 = z2 + 1.15 * Math.sin(g2);
        lr[1].pon(i, mat(x, y, .75, gi)); lr[2].pon(i, mat(...A1, gi, -g1)); lr[3].pon(i, mat(...en(v2, z2), gi, g2)); lr[4].pon(i, mat(...en(v3, z3), gi));
      });
      for (const q of CA) { let u = (q.f + t * q.v / q.l) % 1; if (u < 0) u += 1; const z = lim(Math.min(u, 1 - u) * 30), s = z; cu.d.set([q.w * s, 0, 0, q.x0 + u * q.l, 0, .42 * s, 0, q.y, 0, 0, q.h * s, .825 + q.h * s / 2], q.i * 20); } cu.sucio = true;
      for (let i = 0; i < 15; i++) tu.anim(i, 0, -t * (2.6 + (i * .7 % 1.3)) * A.viento); for (let i = 0; i < 4; i++) ve.anim(i, 0, t * 1.5 + i);
    },
    // qué se dibuja: dentro (solo si hay techo abierto o interior a la vista), extractores y lo de afuera
    pinta(p, { dentro = true, techo = true, manchas: con = true } = {}) { for (const l of [tr, ca, cb, ...lp]) l.dibuja(p); if (dentro) for (const l of adentro) l.dibuja(p); if (techo) tu.dibuja(p); }, manchas() { mch.dibuja(); },
  }; return A;
}
