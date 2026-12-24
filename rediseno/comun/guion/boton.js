// El relleno del botón crece en círculo desde donde entra el cursor (o el dedo) y se va por donde sale.
import { $$ } from "./utiles.js";
export function llena(b) {
  if (b.querySelector(":scope > .boton-relleno")) return; const c = document.createElement("span"); c.className = "boton-relleno"; c.setAttribute("aria-hidden", "true"); c.innerHTML = b.innerHTML; b.append(c);
  const pon = e => { const r = b.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; c.style.transition = "none"; b.style.setProperty("--x", x + "px"); b.style.setProperty("--y", y + "px"); b.style.setProperty("--rr", Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + "px"); void c.offsetWidth; c.style.transition = ""; };
  // con eventos de ratón también sirve al tocar: el navegador los manda después del toque, no al arrastrar, y el botón se queda entintado hasta que tocas otra cosa
  b.addEventListener("mouseenter", e => { pon(e); requestAnimationFrame(() => b.classList.add("lleno")); }); b.addEventListener("mouseleave", e => { pon(e); b.classList.remove("lleno"); }); b.addEventListener("focus", () => { if (!b.matches(":focus-visible")) return; b.style.removeProperty("--x"); b.style.removeProperty("--y"); b.classList.add("lleno"); }); b.addEventListener("blur", () => b.classList.remove("lleno"));
}
export const inicia = (d = document) => $$(".boton--claro, .boton--linea", d).forEach(llena);
addEventListener("pageshow", e => { if (e.persisted) $$(".boton.lleno").forEach(b => b.classList.remove("lleno")); });   // al volver con «atrás» ya no está señalado
