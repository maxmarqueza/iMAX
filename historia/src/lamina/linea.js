// El tiempo de cada dibujo. Las partículas solo construyen; al final todo se deshace y vuelve a empezar, sin corte
import { crearVida } from "../natural/vida.js"; import { lim, suave } from "../util.js";
const VUELO = 1.3, ESPERA = .16;
// a: tamaño en la página (px) · v: ancho del video · corre: cada cuánto entra una etapa y cuánto tarda · vive: segundos con la obra terminada antes de deshacerse · patio: en qué momento de las maniobras se entra (null, sin tráileres)
export const TOMAS = {
  mayor: { nubes: "larga", verde: .72, a: [1440, 750], v: 1920, corre: [3.6, 2.7], vive: 8, patio: 15.5, n: 120000, tam: 1.75 }, alto: { nubes: "alta", a: [390, 390], v: 1080, corre: [3.6, 2.7], vive: 9, patio: 15.5, n: 42000, tam: 1.5 },
  l1: { verde: 1.05, a: [400, 296], v: 1040, carta: 5.2, n: 46000, tam: 1.5, nube: [.0, .56] }, l2: { a: [400, 296], v: 1040, carta: 5.2, n: 46000, tam: 1.5, nube: [.99, -.52] }, l3: { a: [400, 296], v: 1040, carta: 5.2, n: 46000, tam: 1.5, nube: [.46, .54] }, l4: { a: [400, 296], v: 1040, carta: 5.2, n: 46000, tam: 1.5, nube: [.56, -.56] }, l5: { a: [400, 296], v: 1040, carta: 5.2, n: 46000, tam: 1.5, nube: [.38, .60] }, l6: { a: [400, 296], v: 1040, carta: 9.5, patio: 15.5, n: 46000, tam: 1.5, nube: [.44, .56] },
  tira: { nubes: "larga", a: [1440, 620], v: 2160, corre: [2.1, 2.5], vive: 9, corta: true, n: 120000, tam: 1.7 },
};
export function crearLinea(X, Q) {
  const n = X.etapas.length, SALE = 2.4, [cada, dura] = Q.corre || [0, 2.6], carta = !!Q.carta, ini = carta ? .3 : -1.0, E = [ini, dura, VUELO, ESPERA], lista = ini + (carta ? 0 : cada * (n - 1)) + dura * 1.12, L = lista + (carta ? Q.carta : Q.vive) + SALE;
  let guarda = null; const V = crearVida({ dibuja: (F) => { guarda = F; } });          // la vida del patio es la de la portada: se le pregunta cómo va y aquí se dibuja
  const S = { L, lista, marcas: carta ? null : [...Array(n).keys()].map((k) => Math.max(0, ini + cada * k)).concat(L - SALE), pinta(t) {
    t = ((t % L) + L) % L; const pasos = [], sale = t > L - SALE, u = sale ? (L - t) / SALE : 1;
    if (carta) { const a = ini + dura + .5, T = sale ? a * u : t; if (n === 1) pasos.push({ k: 0, desde: -1, T, e: E }); else pasos.push({ k: 1, desde: 0, T, e: E }); }
    else {
      const t0 = t > L + ini - .01 ? t - L : t;          // la primera etapa empieza mientras se deshace la última
      if (!sale || t0 < 0) { const k = sale ? 0 : Math.max(0, Math.min(n - 1, Math.floor((t - ini) / cada))); if (k && t - ini - cada * k < dura * 1.2) pasos.push({ k, desde: k - 1, T: t - cada * k, e: E }); else pasos.push(k ? { k, desde: k - 1, T: 99, e: E } : { k: 0, desde: -1, T: t0, e: E }); }
      if (sale || t < 0) pasos.push({ k: "todo", desde: -1, T: (dura + VUELO * .4) * u, e: [.0, dura, VUELO, ESPERA] });
    }
    const v = Q.patio != null && !(n === 1) ? suave(lim((t - lista + .2) / .9)) * (sale ? suave(lim(u * 3 - 2)) : 1) : 0; let F = { trailers: [], gente: [], banderas: 0, listo: 0 };
    if (v > 0) { V.t = 0; V.corta = false; V.t = Q.patio + t - lista; V.pinta(); F = guarda; F.trailers.forEach((q) => { q.ver = v; }); F.gente.forEach((q) => { q.ver = v; }); }
    X.dibuja({ pasos, vuelta: t / L, deriva: L / 92, buril: 1, listo: v, reloj: t, trailers: v ? F.trailers : [], gente: v ? F.gente : [], banderas: v });
  } };
  return S;
}
