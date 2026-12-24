// PROVISIONAL: mueve la hoja con las medidas de la referencia mientras llega la plantilla de servicio (05)
import { $, $$, acota } from "../../../comun/guion/utiles.js";
import { irA } from "../../../comun/guion/rueda.js";
import { jornada } from "./jornada.js"; import { tablero } from "./escenas.js"; import { frase } from "./frase.js";

const vista = $(".pv-vista"), abre = $(".pv-abre"), tarjetas = $(".pv-jornada"), escena = $(".pv-escena"), pasos = $$(".pv-texto [data-paso]");
const j = jornada($(".rt-jornada")), t = tablero($(".rt-tablero")); window.__t = t; frase($(".rt-frase"), $(".rt-tablero"));

function mide() {
  const h = innerHeight, x = acota((scrollY - .2 * h) / (.75 * h)), p = (1 - Math.cos(Math.PI * x)) / 2;
  vista.style.width = `${100 - 50 * p}vw`; abre.style.opacity = acota(1 - 2.2 * p); tarjetas.style.opacity = acota(1 - (x - .05) / .14); escena.style.opacity = acota((x - .22) / .17);
  if (x < .19) j.entra(); else j.sale();
  let a = pasos[0]; for (const e of pasos) if (e.getBoundingClientRect().top <= h / 2) a = e;
  if (x > .2) t.ve(a.dataset.paso);
}
addEventListener("scroll", () => requestAnimationFrame(mide), { passive: true }); addEventListener("resize", mide); mide();
$(".pv-baja").addEventListener("click", () => irA(.95 * innerHeight, 960));
const pide = new URLSearchParams(location.search).get("p"); if (pide) t.ve(pide);
