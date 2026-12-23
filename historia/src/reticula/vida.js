// Lo que se mueve solo: tráileres y autos que pasan por la caseta, gente, montacargas, el techo que se abre por módulos y la luz de la fachada
import { crearTrafico } from "../parque/trafico.js"; import { modelo, mat } from "./modelo.js"; import * as pz from "./piezas.js"; import { PUERTAS, LIBRES, Y0 } from "./nave.js"; import { lim, mez, suave } from "../util.js";
const BUL = { caja: 1, tractor: 1, auto: 1, camioneta: 1 };
export function piezas() { const pl = modelo(); pl.caja(0, -.07, 0, 7.7, .07, .16, { t: .06, f: 15, g: .8, F: { d: [6, 1] } }); for (let i = 0; i < 4; i++) pl.caja(.9 + i * 1.8, -.09, -.01, 1.8 + i * 1.8, .09, .17, { t: .9 }); const co = modelo(); co.cara([-1.4, 0, 0], [2.8, 0, 0], [0, 0, 3.7], { t: .04, d: [1, 7], j: .7, jt: .5, f: 15 }); return [["cortina", co, 2], ["caja", pz.caja(true), 2], ["caja2", pz.caja(false), 2], ["tractor", pz.tractor(.82), 2], ["tractor2", pz.tractor(.06), 2], ["auto", pz.auto(.05), 2], ["auto2", pz.auto(.8), 2], ["camioneta", pz.auto(.06, true), 2], ["persona", pz.persona(.88), 7], ["persona2", pz.persona(.1), 5], ["montacargas", pz.montacargas(), 3], ["pluma", pl, 2]]; }
export function crearVida(X, letra = "") {
  const nueva = letra[0] === "m";                                                 // los acomodos: la nave se levanta al entrar, hay recorridos de carga y cortinas que suben
  const T = crearTrafico({ pon(n, m, tinte, v, b) { const k = n === "tractor" ? (tinte > .5 ? "tractor" : "tractor2") : n === "sedan" ? (tinte > .3 ? "auto2" : "auto") : n === "suv" || n === "pickup" ? "camioneta" : n === "guardia" ? "persona2" : n; X.pon(k, m, v, BUL[k] || n.startsWith("caja") ? b : null); } }), S = { t: 0, ent: 0, obra: nueva ? 0 : 1, vent: [0, 0], brillo: [-999, 1, 0, 0] }, sube = [0, 0];
  // solo un carril con pocos vehículos, y gente donde se ve
  const deja = T.autos.filter((a) => a.n === "oeste").slice(0, 3); deja[1].tipo = "suv"; T.autos.length = 0; T.autos.push(...deja, { ...deja[2], tipo: "sedan", tinte: .6, s: 180 }); for (let i = 0; i < 600; i++) T.avanza(1 / 30);                                // el primer tráiler sale pronto, no a los veinte segundos
  T.gente.splice(8, 1); T.gente.splice(0, 2);
  const orilla = (x, y) => lim((x + 14.5) / 5) * lim((91 - x) / 6), MC = [[10.3, 25, 55, 3.1, 0], [27.5, 56, 25, 3.7, .4], [44.7, 25, 55, 3.4, .7]], N = 5; let ciclo = 0;
  return Object.assign(S, { trafico: T,
    avanza(dt) {
      S.t += dt; S.ent = Math.min(1, S.ent + dt / 1.9); if (S.ent > .5) T.avanza(dt); const t = S.t;
      // el techo: dos módulos abiertos que recorren la nave de lado a lado, con pausa en cada marco
      const v = Math.max(0, t - (nueva ? 3.2 : 1.5)), D = 7.2, k = Math.floor(v / D), f = v / D - k, lugar = (i) => { const p = N * 2 - 2, j = ((i + 2) % p + p) % p; return j < N ? j : p - j; }, q = mez(lugar(k), lugar(k + 1), suave(lim((f - .62) / .38))), ab = suave(lim((t - 1.5) / 1.8)); S.vent = [12 * q + 12 - 12 * ab, 12 * q + 12 + 12 * ab]; if (S.vent[0] < .5) S.vent[0] = .45; if (S.vent[1] > 71.5) S.vent[1] = 71.55; if (ab <= 0) S.vent = [0, 0];
      // al entrar: suben los muros con el techo abierto y luego el techo se cierra hasta dejar su ventana de dos módulos
      if (nueva) { S.obra = lim((t - .3) / 1.9); const c = suave(lim((t - 1.5) / 1.8)); if (c < 1) S.vent = [mez(.45, 12 * q, c), mez(71.55, 12 * q + 24, c)]; const p = T.patio, ab2 = [p.f === 2 || (p.f === 1 && p.t > 3) || (p.f === 3 && p.s < 9), t % 16 > 4 && t % 16 < 11]; sube.forEach((u, i) => { sube[i] = lim(u + (ab2[i] ? dt : -dt) / 1.6); }); }
      const b = (t % 11) / 3.4; S.brillo = b < 1 ? [mez(-75, 65, b), 15, .30 * Math.sin(Math.PI * b), nueva ? .17 * Math.sin(Math.PI * b) : 0] : [-999, 1, 0, 0];
    },
    pinta() {
      X.empieza(); if (nueva && S.obra > .75) LIBRES.forEach((i, k) => { const e = 1 - .94 * suave(sube[k]); X.pon("cortina", [1, 0, 0, PUERTAS[i], 0, 1, 0, Y0 - .36, 0, 0, e, 3.7 * (1 - e)]); }); T.dibuja(S.t, orilla); for (const [x, a, b, v, o] of MC) { const l = Math.abs(b - a), p = ((S.t * v / l + o * 2) % 2 + 2) % 2, u = p < 1 ? suave(p) : 1 - suave(p - 1), g = (p < 1) === (b > a) ? 0 : Math.PI; X.pon("montacargas", mat(x, mez(a, b, u), .04, g), x > S.vent[0] - 6 && x < S.vent[1] + 6 ? 1 : 0); }
      const q = T.pluma * 1.32, c = Math.cos(q), s = Math.sin(q); X.pon("pluma", [c, 0, -s, 12.8, 0, 1, 0, -36.2, s, 0, c, 1.0]); X.pon("pluma", [-c, 0, s, 29, 0, -1, 0, -36.2, s, 0, c, 1.0]);
      X.dibuja(S);
    },
  });
}
