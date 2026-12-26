// Renglones que se abren. Cada pregunta tiene su liga: /preguntas/#tramites la abre y llega a ella.
import { $, $$ } from "../../comun/guion/utiles.js";
import { llegada } from "../../comun/guion/paso.js";
const pon = (d, si) => { d.classList.toggle("abierta", si); $(".duda-boton", d).setAttribute("aria-expanded", String(si)); };
document.addEventListener("click", e => { const b = e.target.closest(".duda-boton"); if (!b) return; const d = b.closest(".duda"); pon(d, !d.classList.contains("abierta")); });
function abre(id) {                                                        // sin animar, para que la página ya mida lo que debe al llegar
  const d = id && document.getElementById(id); if (!d?.classList.contains("duda")) return; const l = d.closest(".dudas"); l.classList.add("sin-animar"); pon(d, true); void l.offsetHeight; requestAnimationFrame(() => l.classList.remove("sin-animar")); return d;
}
$$(".duda-boton").forEach(b => b.setAttribute("aria-expanded", "false"));
const d = abre(decodeURIComponent(location.hash.slice(1)) || llegada?.seccion); if (d && !llegada?.seccion) document.fonts.ready.then(() => d.scrollIntoView({ behavior: "instant" }));
// una liga de esta misma página a otra pregunta: el scroll lo hace la base, aquí solo se abre
document.addEventListener("click", e => { const a = e.target.closest("a[href]"); if (a?.hash && a.pathname === location.pathname) abre(decodeURIComponent(a.hash.slice(1))); }, true);
addEventListener("hashchange", () => abre(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());
