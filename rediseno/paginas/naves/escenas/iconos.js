// Los tres íconos de La nave por dentro: rentar (la cortina se abre), comprar (el lote se cierra) y construir (se levanta).
import { trazo, L, P, R, B, parte, tramo, suave } from "../../industrias/alimentos/escenas/trazos.js";

const sierra = x => P([x, 30], [x, 19], [x + 16, 30]);
export const rentar = trazo({ pose: 0.5, ciclo: 5000, quieto: [P([8, 60], [8, 13], [36, 24], [36, 13], [64, 24], [64, 60]), L(3, 60, 69, 60), P([22, 60], [22, 34], [50, 34], [50, 60])],
    accion: t => { const o = suave(tramo(t, .08, .38)) - suave(tramo(t, .72, .98)), y = 60 - 25 * o, r = []; for (let j = 37; j <= y; j += 3) r.push(...L(24, j, 48, j)); return [r, L(23, y, 49, y), o > .55 ? R(31, 49, 11, 11) : [], o > .55 ? L(36, 49, 36, 53) : []]; } });
export const comprar = trazo({ pose: 0.6, ciclo: 5400, quieto: [R(24, 24, 24, 24), L(32, 24, 32, 48), L(40, 24, 40, 48), ...[[9, 9], [61, 9], [61, 61], [9, 61]].map(([x, y]) => B(x, y, 3))],
    accion: t => { const v = P([12, 10], [60, 10], [62, 12], [62, 60], [60, 62], [12, 62], [10, 60], [10, 12]), a = suave(tramo(t, .05, .5)), b = suave(tramo(t, .78, 1)); return [v.slice(Math.round(v.length * b), Math.round(v.length * a))]; } });
export const construir = trazo({ pose: 0.8, ciclo: 5600, quieto: [L(3, 60, 69, 60), ...[11, 27, 43, 59].map(x => R(x - 3, 60, 6, 5))],
    accion: t => t > .95 ? [] : [...[11, 27, 43, 59].map((x, k) => parte(L(x, 59, x, 30), tramo(t, .03 + k * .06, .16 + k * .06))), ...[11, 27, 43].map((x, k) => parte(sierra(x), tramo(t, .4 + k * .11, .5 + k * .11)))] });
