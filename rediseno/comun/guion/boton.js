// El relleno del botón crece en círculo desde donde entra el cursor y se va por donde sale.
import { $$, fino } from "./utiles.js";
export function llena(b) {
  if (b.querySelector(":scope > .boton-relleno")) return; const c = document.createElement("span"); c.className = "boton-relleno"; c.setAttribute("aria-hidden", "true"); c.innerHTML = b.innerHTML; b.append(c);
  const pon = e => { const r = b.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; c.style.transition = "none"; b.style.setProperty("--x", x + "px"); b.style.setProperty("--y", y + "px"); b.style.setProperty("--rr", Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) + "px"); void c.offsetWidth; c.style.transition = ""; };
  b.addEventListener("pointerenter", e => { pon(e); requestAnimationFrame(() => b.classList.add("lleno")); }); b.addEventListener("pointerleave", e => { pon(e); b.classList.remove("lleno"); }); b.addEventListener("focus", () => { if (!b.matches(":focus-visible")) return; b.style.removeProperty("--x"); b.style.removeProperty("--y"); b.classList.add("lleno"); }); b.addEventListener("blur", () => b.classList.remove("lleno"));
}
export const inicia = (d = document) => { if (fino()) $$(".boton--claro, .boton--linea", d).forEach(llena); };
