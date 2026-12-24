import { escena, curva } from "./escenas/motor.js";
import { trazos, D } from "./escenas/trazos.js";
const { L, P, R, C, B, parte, mueve, tramo, suave } = D;

/* ——— Las tres columnas ——— */
const copo = giro => [0, 60, 120, 180, 240, 300].flatMap(a => { const t = (a + giro) * Math.PI / 180, x = Math.cos(t), y = Math.sin(t), q = (r, d) => [36 + x * r - y * d, 37 + y * r + x * d]; return [...L(36, 37, ...q(14, 0)), ...L(...q(9, 0), ...q(12, 3.4)), ...L(...q(9, 0), ...q(12, -3.4))]; });
const via = [P([13, 20], [24, 20], [34, 14], [59, 14]), P([13, 37], [59, 37]), P([13, 54], [30, 54], [40, 60], [59, 60])], nodos = [[10, 20], [62, 14], [10, 37], [62, 37], [10, 54], [62, 60]];
trazos({
  lavado: { ciclo: 3600, quieto: [P([10, 10], [10, 42], [11, 45], [13, 47], [16, 48], [36, 53]), P([62, 48], [46, 53]), P([36, 53], [36, 62], [46, 62], [46, 53]), P([44, 6], [44, 12]), P([37, 17], [40, 12], [48, 12], [51, 17], [37, 17])],
    accion: t => [0, .2, .4, .6, .8].map((d, i) => { const p = (t + d) % 1, x = [40, 47, 43, 49, 38][i], piso = x < 46 ? 53 - (36 - Math.min(36, x)) * .25 : 53 - (x - 46) * .31; if (p < .45) return B(x, 20 + (piso - 22) * (p / .45) ** 1.6, 2, 3); if (p < .72) { const q = (p - .45) / .27; return B(x + (41 - x) * q, piso - 2 + q * 2, 2, 1); } return p < .95 ? B(40, 55 + (p - .72) * 22, 2, 2) : []; }) },
  frio: { ciclo: 5200, quieto: [R(9, 13, 54, 48), P([9, 61], [9, 65], [14, 65], [14, 61]), P([58, 61], [58, 65], [63, 65], [63, 61]), B(57, 34, 2, 7)], accion: t => [copo(60 * suave(tramo(t, .1, .55)) + 60 * suave(tramo(t, .6, 1)) - 90)] },
  caminos: { ciclo: 4600, quieto: [...via, ...nodos.map(([x, y]) => C(x, y, 3))], accion: t => via.map((v, i) => { const p = suave(tramo((t + i * .13) % 1, .04, .84)), [x, y] = v[Math.round((v.length - 1) * (i === 2 ? 1 - p : p))]; return B(x - 1, y - 1, 4); }) }
});

/* ——— 1 · El piso: se revisa paso por paso ——— */
escena("#esc-piso", E => {
  E.en(1800, () => { E.clase(".rec", "ve"); E.pon("n", "Siguiendo el agua hasta el canal"); });
  E.en(3000, () => E.pon("b", "Nada", "bien"));
  E.en(4300, () => { E.pon("v", "Listo para lavarse a diario", "bien"); E.pon("n", "Zoclo curvo y sin juntas abiertas", "", true); });
});

/* ——— 2 · El andén: cada hueco que se cierra baja la temperatura ——— */
escena("#esc-anden", E => {
  const grados = v => `${Math.round(v)} °C`, cierra = (ms, punto, dato, texto, antes) => { E.en(ms, () => { E.ya(dato, texto); E.clase(E.$(`[data-g=${dato}]`), "baja-grados"); if (antes) E.letrero(antes, false); }); E.en(ms + 200, () => E.letrero(punto)); };
  E.en(1440, () => E.pon("n", "La caja queda al ras del piso"));
  E.en(1640, () => E.letrero("niveladora"));
  E.en(3440, () => { E.letrero("niveladora", false); E.pon("n", "Quedan huecos en las orillas"); });
  E.en(3640, () => { E.letrero("sello"); E.letrero("tiras"); });
  E.en(5850, () => { E.letrero("sello", false); E.letrero("tiras", false); E.pon("a", "32 °C"); E.pon("v", "Tres huecos abiertos"); E.pon("n", "Por ahí se escapa el frío"); });
  E.en(7640, () => { E.pon("v", "Cerrando"); E.pon("n", "Uno por uno"); });
  E.en(8040, () => E.pon("b", "32 °C")); E.en(8230, () => E.cifra("b", 32, 8, 2600, grados));
  cierra(8040, "niveladora", "c1", "−6 °C"); cierra(9040, "sello", "c2", "−11 °C", "niveladora"); cierra(10040, "tiras", "c3", "−7 °C", "sello");
  E.en(11040, () => E.letrero("tiras", false));
  E.en(11210, () => { E.pon("v", "Listo para cargar", "bien"); E.pon("n", "El frío se queda adentro", "", true); });
});

/* ——— 3 · Tres caminos que nunca se cruzan ——— */
{
  const CAMINOS = [
    { r: [[.24, .82], [.34, .75], [.44, .69], [.53, .64], [.62, .6], [.71, .57], [.8, .545], [.89, .53]], k: 2, t: "Camino del producto", a: "Recibo", lb: "Sale por", b: "Embarque", v: "Va en un solo sentido", n: "Nunca regresa por donde entró", let: "Producto", di: "El producto entra por recibo, sale por embarque y va en un solo sentido." },
    { r: [[.42, .47], [.49, .475], [.56, .48], [.63, .478], [.7, .465], [.77, .445]], k: 1, t: "Camino del personal", a: "Vestidor", lb: "Llega a", b: "Proceso", v: "Pasa antes por el filtro", n: "Lavado de manos y de botas", let: "Personal", di: "El personal entra por el vestidor, pasa por el filtro y llega a proceso." },
    { r: [[.55, .72], [.61, .745], [.67, .765], [.72, .79], [.75, .83]], k: 1, t: "Camino de los residuos", a: "Proceso", lb: "Salen a", b: "Patio", v: "No tocan lo terminado", n: "Salen por su propia puerta", let: "Residuos", di: "Los residuos salen de proceso al patio por su propia puerta, sin tocar lo terminado." }
  ];
  const caja = document.querySelector("#esc-caminos .esc-plano"), svg = caja?.querySelector("svg");
  if (caja) {
    svg.innerHTML = CAMINOS.map((c, i) => `<path class="camino" data-c="${i}" pathLength="1" d="${curva(c.r)}"/>`).join("");
    CAMINOS.forEach((c, i) => c.r.forEach(([x, y], j) => { const s = document.createElement("span"); s.className = "pt"; s.dataset.c = i; s.style.cssText = `--x:${x * 100}%;--y:${y * 100}%`; if (j === c.k) { s.dataset.pt = "c" + i; s.innerHTML = `<span class="let"><b>${c.let}</b></span>`; } caja.append(s); }));
  }
  escena("#esc-caminos", (E, i, primera) => {
    const c = CAMINOS[i], q = primera ? 930 : 0, elige = () => { E.$$(".pt").forEach(p => { p.classList.toggle("baja", +p.dataset.c !== i); p.classList.remove("elegido", "listo", "con"); }); E.$$(".camino").forEach((p, j) => p.classList.toggle("ve", j === i)); E.$(`[data-pt=c${i}]`).classList.add("elegido"); E.letrero("c" + i); E.di(c.di); };
    if (primera) E.$$(".pt").forEach((p, j) => E.en(j * 35, () => p.classList.add("ve")));
    else { E.pon("t", c.t); E.pon("la", i === 2 ? "Salen de" : "Entra por"); E.pon("lb", c.lb); E.pon("a", "—", "falta"); E.pon("b", "—", "falta"); E.pon("v", "Revisando"); E.pon("n", "Contra los otros dos caminos"); }
    E.en(q, elige);
    E.en(q + 1370, () => { E.pon("a", c.a); E.pon("n", "De la entrada a la salida"); });
    E.en(q + 2270, () => E.pon("b", c.b));
    E.en(q + 3300, () => E.$(`[data-pt=c${i}]`).classList.add("listo"));
    E.en(q + 3470, () => { E.pon("v", c.v, "bien"); E.pon("n", c.n, "", true); });
  }, { avanza: 9100 });
}
