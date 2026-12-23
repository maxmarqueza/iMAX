// Prepara los tres lotes de partículas (nave, lo que se mueve y corrientes) para un tamaño de pantalla. Corre en un proceso aparte y, si no se puede, en la página
import { acomoda } from "../reticula/atlas.js"; import { siembra, copas, siembraPieza } from "./siembra.js"; import { rutas, corriente } from "./corriente.js"; import { Q } from "./ajustes.js";
export const caminos = () => [...rutas(), ...corriente(Q.hojas)];
// las corrientes salen al instante: la página arranca con ellas mientras se reparte la nave
export function reparteNave({ M, gotas, mv, luz }, { W, H, VP, ojo, ppm, ra }) {
  const t0 = performance.now(), area = Math.PI * ra * ra * 1.04, { r: rect } = acomoda([M.c[0], M.c[2]]), S = siembra({ caras: [M.c[0], M.c[2]], rect, hilos: [M.h[0], M.h[2]], luz, VP, ojo, W, H, area, fuerza: Q.fuerza, aire: Q.aire, radio: ra }); copas(S, gotas, VP, ojo, W, H, ra); const { f } = S.revuelve();
  const l = mv.map(([c, i, v]) => siembraPieza(c, i, v, ppm * 1.05, area, ra)), d = new Float32Array(l.reduce((a, q) => a + q.length, 0)); let o = 0; for (const q of l) { d.set(q, o); o += q.length; } return { f, d, ms: Math.round(performance.now() - t0), donde: "página" };
}
export function reparteCorriente({ vias }, { W, H, ppm }) {
  const chica = W < 700, lista = [], esc = Math.min(1, W * H / 1.1e6) * .85 + .15; let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), gs = () => (r() + r() + r() - 1.5) * 1.1;
  vias.forEach((v, i) => {
    if (!v.clase) { const n = Math.round(v.L * ppm * (chica ? 1.2 : .62)); for (let k = 0; k < n; k++) lista.push([i, (k + .5) / n, v.L, 0, 0, 0, .95, 1.08]); return; }   // ruta en el piso
    const h = Q.hojas[v.clase - 1], n = Math.round(h.por * (chica ? .62 : esc * .5 + .5)), ve = h.vel / v.L; for (let k = 0; k < n; k++) { const pul = r() < h.pulso, fa = pul ? (Math.floor(r() * h.trenes) + .37 * i - Math.pow(r(), 1.45) * h.cola) / h.trenes : r(), hebra = (Math.floor(r() * h.hebras) - (h.hebras - 1) / 2) * h.lado0; lista.push([i, ((fa % 1) + 1) % 1, ve, 0, hebra + gs() * h.fino, gs() * h.fino + Math.sin(hebra * 3) * h.alto0, h.tinta * (v.env ?? 1) * (pul ? 1 : h.fondo ?? 1), h.tam * (.7 + .3 * (v.env ?? 1))]); }
  });
  for (let i = lista.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), q = lista[i]; lista[i] = lista[j]; lista[j] = q; } const c = new Float32Array(lista.length * 8); lista.forEach((q, i) => c.set(q, i * 8)); return { c };
}
