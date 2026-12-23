// Estudio: dibuja cada escena de los tarjetones cuadro por cuadro para grabarla en video (tools/graba-tarjetas.mjs). El sitio solo muestra los videos
import { crearMotor } from "./motor.js"; import { ESCENAS, LETREROS } from "./linea.js";
crearMotor("../../../").then((M) => { const vis = {};
window.__tar = { M, ESCENAS, async abre(n, W, H, dpr = 1, orilla = null) {
  const o = orilla || [.05, .1, .05, .06], caja = { x: W * o[3], y: H * o[0], w: W * (1 - o[1] - o[3]), h: H * (1 - o[0] - o[2]) }; caja.w = W * (1 - o[1] - o[3]); const C = M.camara(n); if (o[4]) { const q = { ...caja }; C.fija(W, H, q); const P = [[-20, -40, -5.5], [116, -40, -5.5], [116, 47, 0], [-20, 47, 0], [84, 36, o[4]], [0, 36, o[4]]].map((p) => C.ver(p)[1]), d = (Math.min(...P) + Math.max(...P)) / 2 - (caja.y + caja.h / 2); caja.y -= d; } C.fija(W, H, caja); vis[n] = { C, W, H, dpr }; M.lleno = false; const p = M.hay; M.siembra(n, W, H, caja, .5); await p; while (!M.listo()) await new Promise((k) => setTimeout(k, 30)); return M.n; },
  cuadro(n, t, o = {}) { const { C, W, H, dpr } = vis[n], [w, h, E] = M.dibuja(C, ESCENAS[n].estado, t, W, H, dpr, { dur: ESCENAS[n].dur, ...o }); return [M.lienzo, w, h, E, C]; },
  letras(n, t) { const { C, W, H } = vis[n], E = ESCENAS[n].estado(t); C.gira(E.giro, E.alto, E.zoom); return LETREROS.map(([x, k, p, l]) => { const o = E.lej[k] || [0, 0, 0], q = C.ver(p.map((v, i) => v + o[i])); return [q[0] / W, q[1] / H, l, x]; }); } };
window.__listo = true; });
