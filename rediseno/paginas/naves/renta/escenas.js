// Las escenas de renta. Lugares en centésimas del tablero: [izquierda, arriba, ancho, alto].
import { $$, quieto, cuadro, acota } from "../../../comun/guion/utiles.js";

const arriba = [6.25, 9, 87.5, 8.5], abajo = [6.25, 76.75, 87.5, 8.5], grande = [6.25, 21.5, 87.5, 70], media = [6.25, 21.5, 87.5, 41.5], tercia = [6.25, 66.5, 87.5, 25];
const cuadros = {
  // el mensaje se completa y la planta se llena con él
  m0: { mensaje: arriba, ficha: grande }, m1: { como: "m0" }, m2: { como: "m0" },
  // tres medidas comparadas, y luego el andén
  s0: { mensaje: arriba, ficha: media }, s1: { como: "s0", medidas: tercia },
  r0: { mensaje: arriba, medidas: [6.25, 21.5, 87.5, 25] }, r1: { como: "r0", anden: [6.25, 50.5, 87.5, 41] }, rb: { mensaje: arriba, medidas: tercia },
  // la visita, en tres tarjetas
  v0: { mensaje: abajo, z1: [6.25, 14.5, 27.82, 58.5], z2: [36.07, 14.5, 27.82, 58.5], z3: [65.9, 14.5, 27.82, 58.5] }, v1: { como: "v0" },
  v2: { mensaje: abajo, z1: [6.25, 14.5, 27.82, 43.25], z2: [36.07, 14.5, 27.82, 43.25], z3: [65.9, 14.5, 27.82, 43.25], camion: [6.25, 61.5, 87.5, 11.5] },
  // renta y aparte se juntan en un contrato
  a0: { renta: [6.25, 31.5, 43, 37], aparte: [50.75, 31.5, 43, 37] }, a1: { contrato: [6.25, 36, 87.5, 28] },
  a2: { contrato: [6.25, 10, 87.5, 24], entrega: [6.25, 37.5, 87.5, 21.5], renglones: [6.25, 62.5, 87.5, 29.5] },
  // tu mensaje
  p: { mensaje: arriba, chat: media, datos: tercia }
};

// El recorrido, en metros sobre la planta: entra por oficinas, pasa al tablero, cruza la nave, se asoma al andén 5 y sale al patio por la puerta de personal
const CAMINO = "M5.4 62V47.9A1 1 0 0 1 6.4 46.9H13.2A1 1 0 0 0 14.2 45.9V44.4A1 1 0 0 1 15.2 43.4H29A1 1 0 0 1 30 44.4V46A1 1 0 0 0 31 47H51.5A1 1 0 0 1 52.5 48V55.4", PARADAS = [[5.4, 47.9], [14.2, 44.6], [27.4, 43.4], [36, 47], [48.75, 47], [52.5, 55.4]];

export function escenas(tablero) {
  const caminos = $$(".rt-camino", tablero), puntos = $$(".rt-anda", tablero), rotulos = $$("[data-p]", tablero); caminos.forEach(c => c.setAttribute("d", CAMINO));
  const linea = caminos[0], largo = linea.getTotalLength(), en = PARADAS.map(([x, y]) => { let m = 0, d = 1e9; for (let i = 0; i <= 400; i++) { const q = linea.getPointAtLength(largo * i / 400), e = Math.hypot(q.x - x, q.y - y); if (e < d) { d = e; m = i / 400; } } return m; });
  let va = 0, para = null; const pinta = p => { va = p; const q = linea.getPointAtLength(p * largo); caminos.forEach(c => { c.style.strokeDashoffset = 1 - p; }); puntos.forEach(c => { c.setAttribute("cx", q.x); c.setAttribute("cy", q.y); }); }; pinta(0);
  const camina = (i, ms = 950) => { rotulos.forEach(r => r.classList.toggle("va", +r.dataset.p === i)); para?.(); const de = va, a = en[i], t0 = performance.now(); if (quieto()) return pinta(a); para = cuadro(t => { const p = acota((t - t0) / ms); pinta(de + (a - de) * (p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2)); return p < 1; }); };
  let empezo = false;
  return {
    cuadros, linea: .5,
    pasos: {
      // empieza cuando la escena ya se ve; al volver desde abajo aparece completa
      mueves: { entra(E, antes) { empezo = !!antes || E.quieto; E.pon(empezo ? "m2" : "m0"); }, avance(p, E) { if (empezo || !(E.cel ? E.S.classList.contains("enciende") : scrollY > .34 * innerHeight)) return; empezo = true; E.luego(700, () => E.pon("m1")); E.luego(1800, () => E.pon("m2")); } },
      sirve: { entra(E, antes) { if (E.quieto) return E.pon("s1"); const t = antes === "recorre" ? (E.pon("m2"), 100) : 0; E.luego(t, () => E.pon("s0")); E.luego(t + 950, () => E.pon("s1")); } },
      recorre: { entra(E, antes) { if (E.quieto) return E.pon("r1"); const t = antes === "sirve" ? 0 : (E.pon("rb"), 100); E.luego(t, () => E.pon("r0")); E.luego(t + 1150, () => E.pon("r1")); } },
      visita: ["v0", 3000, "v1", 3000, "v2", { repite: 3600 }],
      acuerdo: ["a0", 1300, "a1", 1400, "a2"],
      pregunta: ["p"]
    },
    cuadro(n, E) {
      const i = ["v0", "v1", "v2"].indexOf(n); if (i < 0) return; if (E.quieto) return camina(5); if (!i) { para?.(); pinta(0); rotulos.forEach(r => r.classList.remove("va")); }
      E.luego(i ? 100 : 900, () => camina(i * 2)); E.luego(i ? 1600 : 2050, () => camina(i * 2 + 1));
    }
  };
}
