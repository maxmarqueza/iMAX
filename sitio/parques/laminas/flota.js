// Los dibujos de lo que se mueve en el parque, cada uno en 36 rumbos
import * as p from "../../comun/laminas/piezas.js"; import { RUMBOS } from "./vehiculos.js"; import * as pz from "../../../historia/src/reticula/piezas.js"; const { FILO } = p;
const gira = (f) => ({ cuadros: RUMBOS, cierra: true, dibuja: (M, u) => M.dentro(p.mat(0, 0, 0, u * 2 * Math.PI), () => f(M)) });
export const flota = { caja: gira((M) => p.soloCaja(M, true)), cajaL: gira((M) => p.soloCaja(M, false)), tractorO: gira((M) => p.soloTractor(M, .84)), tractorC: gira((M) => p.soloTractor(M, .06)), autoA: gira((M) => M.mete(pz.auto(.05), p.mat(0, 1.35, .03))), autoB: gira((M) => M.mete(pz.auto(.84), p.mat(0, 1.35, .03))), autoC: gira((M) => M.mete(pz.auto(.34, true), p.mat(0, 1.35, .03))) };
const brazo = (s) => ({ cuadros: 8, dibuja(M, u) { const a = u * 1.4, l = 3.7; M.caja(-.25, -.25, 0, .25, .25, 1.1, { t: .5, f: FILO.todo, g: .6 }); M.hilo([0, 0, 1], [0, s * l * Math.cos(a), 1 + l * Math.sin(a)], { g: 1.8, t: 1 }); } }); export const plumas = { plumaA: brazo(1), plumaB: brazo(-1) };
// solo ciertos rumbos de ciertas piezas, para los acercamientos
export const flotaDe = (rumbos) => Object.fromEntries(Object.entries(rumbos).map(([n, l]) => [n, { cuadros: l.length, dibuja: (M, u, i) => flota[n].dibuja(M, l[i] / RUMBOS) }]));
