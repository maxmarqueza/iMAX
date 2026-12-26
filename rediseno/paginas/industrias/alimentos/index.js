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

/* ——— 2 · El andén: antes de cargar se revisa hueco por hueco. Los huecos no enfrían: solo dejan escapar el frío que ya trae la caja ——— */
escena("#esc-anden", E => {
  const revisa = (ms, punto, dato, texto, quedan, antes) => { E.en(ms, () => { E.ya(dato, texto); E.clase(E.$(`[data-g=${dato}]`), "cerrado"); if (antes) E.letrero(antes, false); }); E.en(ms + 200, () => E.letrero(punto)); E.en(ms + 700, () => E.pon("b", String(quedan), quedan ? "" : "bien")); };
  E.en(1400, () => E.pon("n", "La caja queda al ras del piso"));
  E.en(1600, () => E.letrero("niveladora"));
  E.en(3400, () => { E.letrero("niveladora", false); E.pon("n", "Falta ver las orillas"); });
  E.en(3600, () => { E.letrero("sello"); E.letrero("tiras"); });
  E.en(5810, () => { E.letrero("sello", false); E.letrero("tiras", false); E.pon("a", "4 °C"); E.pon("b", "3"); E.pon("v", "Tres huecos por revisar"); E.pon("n", "Por ahí se escapa el frío"); });
  E.en(7600, () => { E.pon("v", "Revisando"); E.pon("n", "Uno por uno"); });
  revisa(8000, "niveladora", "c1", "al ras", 2); revisa(9000, "sello", "c2", "pegado a la caja", 1, "niveladora"); revisa(10000, "tiras", "c3", "en su lugar", 0, "sello");
  E.en(11200, () => { E.letrero("tiras", false); E.pon("v", "Listo para cargar", "bien"); E.pon("n", "El frío se queda adentro", "", true); });
}, { arranca: .4 });

/* ——— 3 · Tres caminos que nunca se cruzan ——— */
{
  const CAMINOS = [
    { r: [[.1605, .5028], [.2406, .4164], [.2556, .3502], [.3043, .3002], [.3704, .2665], [.4243, .2884], [.4718, .3125], [.5376, .3179], [.5898, .2921], [.6816, .3462], [.7603, .4253], [.8030, .4644], [.8147, .5362], [.7889, .5899], [.7305, .6843], [.6765, .7797], [.6063, .8122], [.5216, .9149]], k: 1, t: "Producto, recorrido de ejemplo", a: "Recibo", lb: "Sale por", b: "Embarque", v: "Va en un solo sentido", n: "Nunca regresa por donde entró", let: "Producto", di: "Ejemplo: el producto entra por recibo, sale por embarque y va en un solo sentido." },
    { r: [[.2740, .6933], [.3305, .6237], [.3547, .5589], [.3672, .5184], [.3978, .4953], [.4408, .4897], [.4723, .4842], [.5076, .4416]], k: 3, lado: "izq", t: "Personal, recorrido de ejemplo", a: "Vestidor", lb: "Llega a", b: "Proceso", v: "Pasa antes por el filtro", n: "Lavado de manos y de botas", let: "Personal", di: "Ejemplo: el personal entra por el vestidor, pasa por el filtro y llega a proceso." },
    { r: [[.5118, .2770], [.5317, .2427], [.5582, .2102], [.5804, .1772], [.6017, .1482]], k: 2, lado: "izq", t: "Residuos, recorrido de ejemplo", a: "Proceso", lb: "Salen a", b: "Patio", v: "No tocan lo terminado", n: "Salen por su propia puerta", let: "Residuos", di: "Ejemplo: los residuos salen de proceso al patio por su propia puerta, sin tocar lo terminado." }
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
