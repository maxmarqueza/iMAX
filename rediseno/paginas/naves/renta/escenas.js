// Los pasos del tablero. Cada paso prende sus tarjetas y corre sus cuadros; el acomodo y los tiempos viven en escenas.css.
import { $, $$, quieto, anima, cuadro, curva, acota } from "../../../comun/guion/utiles.js";
// tarjetas que se ven en cada cuadro (f) de cada paso, y cuánto dura el cuadro antes de pasar al siguiente
const PASOS = {
  mueves:   { f: [["mensaje", "ficha"], ["mensaje", "ficha"], ["mensaje", "ficha"]], ms: [1300, 1300] },
  sirve:    { f: [["mensaje", "ficha", "medidas"]], ms: [] },
  recorre:  { f: [["mensaje", "medidas", "anden"]], ms: [] },
  visita:   { f: [["mensaje", "zona-1", "zona-2", "zona-3"], ["mensaje", "zona-1", "zona-2", "zona-3"], ["mensaje", "zona-1", "zona-2", "zona-3", "camion"]], ms: [3000, 3000, 3600], vuelve: true },
  acuerdo:  { f: [["mitad-1", "mitad-2"], ["contrato"], ["contrato", "entrega", "renglones"]], ms: [1400, 1300] },
  pregunta: { f: [["mensaje", "chat", "datos"]], ms: [] }
};
export const ORDEN = Object.keys(PASOS);
// el recorrido sobre la planta, en metros: entra por oficinas, va al tablero, cruza la nave y sale por los andenes al patio
const CAMINO = "M5.4 62V47.9A1 1 0 0 1 6.4 46.9H13.2A1 1 0 0 0 14.2 45.9V44.4A1 1 0 0 1 15.2 43.4H29A1 1 0 0 1 30 44.4V46A1 1 0 0 0 31 47H55A1 1 0 0 1 56 48V55.4", PARADAS = [[5.4, 47.9], [14.2, 44.6], [27.4, 43.4], [36, 47], [48.6, 47], [56, 55.4]];
export function tablero(caja) {
  const T = Object.fromEntries($$(".rt-t", caja).map(e => [[...e.classList].find(c => c !== "rt-t" && /^rt-/.test(c) && !["rt-zona", "rt-mitad", "rt-medidas"].includes(c))?.slice(3) || "medidas", e])), dice = $$(".rt-dice > span", caja);
  let paso = null, f = 0, reloj = 0, activo = false, va = 0, para = null; const caminos = $$(".rt-camino", caja), puntos = $$(".rt-anda", caja); caminos.forEach(c => c.setAttribute("d", CAMINO)); const largo = caminos[0].getTotalLength(), donde = PARADAS.map(([x, y]) => { let m = 0, d = 1e9; for (let i = 0; i <= 400; i++) { const q = caminos[0].getPointAtLength(largo * i / 400), e = Math.hypot(q.x - x, q.y - y); if (e < d) { d = e; m = i / 400; } } return m; });
  const pinta = p => { va = p; const q = caminos[0].getPointAtLength(p * largo); caminos.forEach(c => { c.style.strokeDashoffset = 1 - p; }); puntos.forEach(c => { c.setAttribute("cx", q.x); c.setAttribute("cy", q.y); }); }; pinta(0);
  const camina = (hasta, ms) => { para?.(); const de = va, t0 = performance.now(); if (quieto() || !ms) return pinta(hasta); para = cuadro(t => { const p = acota((t - t0) / ms); pinta(de + (hasta - de) * (p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2)); return p < 1; }); };
  const pie = $$("[data-p]", caja), marca = i => pie.forEach(e => e.classList.toggle("on", +e.dataset.p === i));
  let relojes = []; const luego = (ms, fn) => relojes.push(setTimeout(fn, ms)), limpia = () => { relojes.forEach(clearTimeout); relojes = []; clearTimeout(reloj); };
  function pon(p, n) {
    const def = PASOS[p]; paso = p; f = n; caja.dataset.paso = p; caja.dataset.f = n; const ve = def.f[n]; for (const [k, e] of Object.entries(T)) e.classList.toggle("on", ve.includes(k));
    dice.forEach(e => e.classList.toggle("on", p === "visita" ? e.dataset.f === String(n) : p === "pregunta" ? e.classList.contains("rt-dice-para") : e.classList.contains("rt-dice-pide")));
    if (p === "visita") { $$(".rt-zona", caja).forEach((z, i) => $$("[data-e]", z).forEach(c => c.classList.toggle("on", c.dataset.e === (i < n ? "ya" : i === n ? "ve" : "no")))); if (n === 0) { para?.(); pinta(0); } const q = !quieto(); luego(q ? (n === 0 ? 900 : 100) : 0, () => { marca(n * 2); camina(donde[n * 2], 950); }); luego(q ? (n === 0 ? 2050 : 1600) : 0, () => { marca(n * 2 + 1); camina(donde[n * 2 + 1], 950); }); }
  }
  function corre() { const def = PASOS[paso]; if (quieto() || def.ms[f] === undefined) return; reloj = setTimeout(() => { const n = f + 1; if (n >= def.f.length) { if (!def.vuelve) return; pon(paso, 0); } else pon(paso, n); corre(); }, def.ms[f]); }
  return {
    ve(p) { if (p === paso && activo) return; limpia(); activo = true; pon(p, quieto() ? PASOS[p].f.length - 1 : 0); corre(); },
    detiene() { limpia(); para?.(); activo = false; },
    get paso() { return paso; }
  };
}
