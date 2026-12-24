// ANDAMIO provisional: ata la hoja al scroll y dice qué escena toca. Se borra cuando se use la plantilla de servicio.
import { $, $$, raiz, acota, tramo, espera } from "../../comun/guion/utiles.js"; import { irA } from "../../comun/guion/rueda.js"; import { pasoListo } from "../../comun/guion/paso.js";
export function andamio({ escena, abre }) {
  const sv = $(".sv"), P = $$("[data-paso]", sv), pel = $(".pq-pelicula"), chico = matchMedia("(max-width: 900px)"), sitio = () => (chico.matches ? $(".sv-c-hueco") : $(".sv-pelicula")).append(pel); sitio(); chico.addEventListener("change", sitio); let va = "", pide = 0;
  const mide = () => { pide = 0; const h = innerHeight, y = scrollY, t = acota((y - .2 * h) / (.75 * h)), o = (1 + Math.cos(Math.PI * t)) / 2; sv.style.setProperty("--o", o.toFixed(4)); sv.style.setProperty("--film", (1 - acota((t - .05) / .14)).toFixed(3)); sv.style.setProperty("--ui", acota((t - .22) / .17).toFixed(3)); raiz.classList.toggle("sv-abajo", y > h * .36);
    let q = P[0]; const linea = chico.matches ? .83 : .6; for (const p of P) if (p.getBoundingClientRect().top <= h * linea && p.offsetHeight) q = p; const v = chico.matches ? y > h * .36 : y > h * .3, n = v ? q.dataset.paso : ""; if (n !== va) { va = n; escena(n); } };
  addEventListener("scroll", () => { pide ||= requestAnimationFrame(mide); }, { passive: true }); addEventListener("resize", mide); mide(); $$(".sv-baja").forEach(b => b.addEventListener("click", () => irA(innerHeight * .95, 960))); pasoListo.then(() => espera(360)).then(abre);
}
