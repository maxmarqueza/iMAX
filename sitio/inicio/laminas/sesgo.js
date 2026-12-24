// Medidas que comparten el dibujo (terreno.js) y lo que se mueve en la página: el sesgo de la perspectiva y el paso entre lotes
export const F = -48, KX = .24, PASO = 44, OBL = [1, KX, 0, -KX * F, 0, 1, 0, 0, 0, 0, 1, 0], GIRA = [1, KX, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
export const NAVE = { x0: 2, x1: 36, H: 9.6, sube: 2.9, ejes: [28, 22, 16, 10, 4, -2] }, GRUA = [38.4, -18];
// la armadura del techo, en líneas [x, z, x, z, grueso]
export const cercha = (N = NAVE) => { const { x0, x1, H, sube } = N, c = (x0 + x1) / 2, n = 12, w = (x1 - x0) / n, al = (x) => H + 1.5 + sube * (1 - Math.abs(x - c) / (c - x0)), L = []; for (let i = 0; i < n; i++) { const a = x0 + w * i, b = a + w, m = (a + b) / 2; L.push([a, H, b, H, 2], [a, al(a), b, al(b), 2], [a, H, m, al(m), 1], [m, al(m), b, H, 1]); } L.push([x0, H, x0, al(x0), 2], [x1, H, x1, al(x1), 2]); return { L, al, c }; };
