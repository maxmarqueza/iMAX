// Confianza: el número gira como contador, los íconos se dibujan al aparecer, los puntitos se apagan junto al cursor y la ventanita se abre sobre su botón.
import { $, $$, alVer, quieto, fino } from "../../comun/guion/utiles.js";
import { traza } from "./pasos.trazo.js";
const panel = $(".conf-panel");
if (panel) {
  const titulo = $(".conf-titulo", panel), cifra = $(".conf-cifra", panel), n = 10 + Number(cifra.textContent);
  cifra.style.setProperty("--n", n); cifra.innerHTML = `<span>${Array.from({ length: n + 1 }, (_, i) => `<i>${i % 10}</i>`).join("")}</span>`; cifra.classList.add("gira");
  quieto() ? titulo.classList.add("ya") : alVer(titulo, () => titulo.classList.add("ya"), { umbral: .6 });
  // cada ícono arranca cuando su bloque ya entró
  for (const c of $$("[data-trazo]", panel)) { const i = traza(c, c.dataset.trazo, { espera: 20 }), caja = c.closest("[data-entra]"); if (!i.arranca) continue; const ve = () => caja.classList.contains("ya") && (i.arranca(), true); if (!ve()) { const o = new MutationObserver(() => ve() && o.disconnect()); o.observe(caja, { attributes: true, attributeFilter: ["class"] }); } }
  if (fino() && !quieto()) { panel.addEventListener("pointermove", e => { const r = panel.getBoundingClientRect(); panel.style.setProperty("--mx", e.clientX - r.left + "px"); panel.style.setProperty("--my", e.clientY - r.top + "px"); panel.classList.add("luz"); }, { passive: true }); panel.addEventListener("pointerleave", () => panel.classList.remove("luz")); }
  const boton = $(".conf-boton", panel), detalles = $(".conf-detalles", panel), pon = si => { boton.setAttribute("aria-expanded", si); detalles.classList.toggle("abierta", si); };
  boton.addEventListener("click", () => pon(boton.getAttribute("aria-expanded") !== "true"));
  addEventListener("pointerdown", e => { if (!e.target.closest?.(".conf-abre")) pon(false); }); addEventListener("keydown", e => { if (e.key === "Escape" && boton.getAttribute("aria-expanded") === "true") { pon(false); boton.focus(); } }); $(".conf-abre", panel).addEventListener("focusout", e => { if (e.relatedTarget && !e.relatedTarget.closest?.(".conf-abre")) pon(false); });
}
