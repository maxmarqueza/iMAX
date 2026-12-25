import { escena, curva } from "./escenas/motor.js";
import * as iconos from "./iconos.js";
import { industria } from "../../../comun/industria/industria.js";

industria({ iconos });

/* ——— 1 · El piso: se revisa paso por paso ——— */
escena("#esc-piso", E => {
  E.en(1800, () => { E.clase(".rec", "ve"); E.pon("n", "Siguiendo el agua hasta el canal"); });
  E.en(3000, () => E.pon("b", "Nada", "bien"));
  E.en(4300, () => { E.pon("v", "Listo para lavarse a diario", "bien"); E.pon("n", "Zoclo curvo y sin juntas abiertas", "", true); });
}, { arranca: .4 });

/* ——— 2 · El andén: cada hueco que se cierra baja la temperatura ——— */
escena("#esc-anden", E => {
  const grados = v => `${Math.round(v)} °C`, cierra = (ms, punto, dato, texto, antes) => { E.en(ms, () => { E.ya(dato, texto); E.clase(E.$(`[data-g=${dato}]`), "baja-grados"); if (antes) E.letrero(antes, false); }); E.en(ms + 200, () => E.letrero(punto)); };
  E.en(1400, () => E.pon("n", "La caja queda al ras del piso"));
  E.en(1600, () => E.letrero("niveladora"));
  E.en(3400, () => { E.letrero("niveladora", false); E.pon("n", "Quedan huecos en las orillas"); });
  E.en(3600, () => { E.letrero("sello"); E.letrero("tiras"); });
  E.en(5810, () => { E.letrero("sello", false); E.letrero("tiras", false); E.pon("a", "32 °C"); E.pon("v", "Tres huecos abiertos"); E.pon("n", "Por ahí se escapa el frío"); });
  E.en(7600, () => { E.pon("v", "Cerrando"); E.pon("n", "Uno por uno"); });
  E.en(8000, () => E.pon("b", "32 °C")); E.en(8170, () => E.cifra("b", 32, 8, 2600, grados));
  cierra(8000, "niveladora", "c1", "−6 °C"); cierra(9000, "sello", "c2", "−11 °C", "niveladora"); cierra(10000, "tiras", "c3", "−7 °C", "sello");
  E.en(11000, () => { E.letrero("tiras", false); E.pon("v", "Listo para cargar", "bien"); E.pon("n", "El frío se queda adentro", "", true); });
}, { arranca: .4 });

/* ——— 3 · Tres caminos que nunca se cruzan ——— */
{
  const CAMINOS = [
    { r: [[.44, .955], [.49, .89], [.55, .843], [.62, .812], [.7, .795], [.78, .768], [.85, .73], [.893, .675], [.905, .625]], k: 3, t: "Camino del producto", a: "Recibo", lb: "Sale por", b: "Embarque", v: "Va en un solo sentido", n: "Nunca regresa por donde entró", let: "Producto", di: "El producto entra por recibo, sale por embarque y va en un solo sentido." },
    { r: [[.245, .508], [.268, .53], [.289, .562], [.302, .6], [.295, .64], [.268, .668]], k: 3, lado: "izq", t: "Camino del personal", a: "Vestidor", lb: "Llega a", b: "Proceso", v: "Pasa antes por el filtro", n: "Lavado de manos y de botas", let: "Personal", di: "El personal entra por el vestidor, pasa por el filtro y llega a proceso." },
    { r: [[.485, .672], [.462, .64], [.444, .605], [.437, .565], [.434, .525]], k: 2, lado: "izq", t: "Camino de los residuos", a: "Proceso", lb: "Salen a", b: "Patio", v: "No tocan lo terminado", n: "Salen por su propia puerta", let: "Residuos", di: "Los residuos salen de proceso al patio por su propia puerta, sin tocar lo terminado." }
  ];
  const caja = document.querySelector("#esc-caminos .esc-plano"), svg = caja?.querySelector("svg");
  if (caja) {
    svg.innerHTML = CAMINOS.map((c, i) => `<path class="camino" data-c="${i}" pathLength="1" d="${curva(c.r)}"/>`).join("");
    CAMINOS.forEach((c, i) => c.r.forEach(([x, y], j) => { const s = document.createElement(j === c.k ? "button" : "span"); s.className = j === c.k && c.lado ? `pt pt--${c.lado}` : "pt"; s.dataset.c = i; if (j === c.k) { s.type = "button"; s.tabIndex = -1; s.addEventListener("click", () => caja.parentElement.dispatchEvent(new CustomEvent("elige", { detail: i }))); } s.style.cssText = `--x:${x * 100}%;--y:${y * 100}%`; if (j === c.k) { s.dataset.pt = "c" + i; s.innerHTML = `<span class="let"><b>${c.let}</b></span>`; } caja.append(s); }));
  }
  escena("#esc-caminos", (E, i, primera) => {
    const c = CAMINOS[i], q = primera ? 900 : 0, elige = () => { E.$$(".pt").forEach(p => { p.classList.toggle("baja", +p.dataset.c !== i); p.classList.remove("con"); }); E.$$(".camino").forEach((p, j) => p.classList.toggle("ve", j === i)); E.letrero("c" + i); E.di(c.di); };
    if (primera) E.$$(".pt").forEach((p, j) => E.en(j * 35, () => p.classList.add("ve")));
    else { E.pon("t", c.t); E.pon("la", i === 2 ? "Salen de" : "Entra por"); E.pon("lb", c.lb); E.pon("a", "—", "falta"); E.pon("b", "—", "falta"); E.pon("v", "Revisando"); E.pon("n", "Contra los otros dos caminos"); }
    E.en(q, elige);
    E.en(q + 1200, () => { E.pon("a", c.a); E.pon("n", "De la entrada a la salida"); });
    E.en(q + 2100, () => E.pon("b", c.b));
    E.en(q + 3300, () => E.$(`[data-pt=c${i}]`).classList.add("listo"));
    E.en(q + 3300, () => { E.pon("v", c.v, "bien"); E.pon("n", c.n, "", true); });
  }, { arranca: .4, avanza: [9105, 7475] });
}
