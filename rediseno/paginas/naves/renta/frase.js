// La frase arma el mensaje de WhatsApp y lo enseña en la escena mientras se escribe.
import { $, $$ } from "../../../comun/guion/utiles.js";
const WA = "https://wa.me/523314671188?text=";
export function frase(form, escena) {
  const C = Object.fromEntries($$("input, select", form).map(e => [e.name, e])), boton = $(".boton", form), globo = $("[data-mensaje]", escena), filas = Object.fromEntries($$("[data-dato]", escena).map(e => [e.dataset.dato, e])), falta = $("[data-faltan]", escena);
  // cada campo mide lo que lleva escrito
  const regla = document.createElement("span"); regla.className = "rt-frase-regla"; regla.setAttribute("aria-hidden", "true"); form.append(regla);
  const mide = c => { const e = getComputedStyle(c); regla.style.font = e.font; regla.style.letterSpacing = e.letterSpacing; regla.textContent = c.tagName === "SELECT" ? c.options[c.selectedIndex].text : c.value || c.placeholder; c.style.width = Math.ceil(regla.getBoundingClientRect().width + parseFloat(e.paddingLeft) + parseFloat(e.paddingRight) + 2) + "px"; };
  const v = n => C[n].value.trim().replace(/\s+/g, " "), metros = () => { const n = v("superficie").replace(/[^\d.]/g, ""); return n && !isNaN(n) ? Number(n).toLocaleString("es-MX") : v("superficie"); };
  const texto = () => `Hola, busco una nave en renta${v("zona") ? ` en ${v("zona")}` : ""}${v("superficie") ? ` de unos ${metros()} m²` : ""}. La quiero para ${v("uso")} y la necesito ${v("fecha")}.`;
  const marca = t => { const m = document.createElement("mark"); m.textContent = t; return m; }, fila = (n, t) => { const e = filas[n]; e.classList.toggle("ya", !!t); $("strong", e).textContent = t || "Por definir"; };
  function pon() {
    boton.href = WA + encodeURIComponent(texto()); const z = v("zona"), s = v("superficie") && metros();
    globo.replaceChildren("Hola, busco una nave en renta en ", marca(z), " de unos ", marca(s), " m². La quiero para ", marca(v("uso")), " y la necesito ", marca(v("fecha")), "."); fila("zona", z); fila("superficie", s && s + " m²"); fila("uso", v("uso")[0].toUpperCase() + v("uso").slice(1) + ", " + v("fecha")); falta.textContent = !z ? "Falta la zona" : !s ? "Falta la superficie" : "Listo para enviar";
  }
  for (const c of Object.values(C)) for (const e of ["input", "change"]) c.addEventListener(e, () => { mide(c); pon(); });
  // Enter pasa al otro campo si falta; con los dos llenos, abre WhatsApp
  for (const n of ["zona", "superficie"]) C[n].addEventListener("keydown", e => { if (e.key !== "Enter" || e.isComposing) return; e.preventDefault(); const otro = C[n === "zona" ? "superficie" : "zona"]; if (v(n) && !otro.value.trim()) otro.focus(); else if (v(n)) boton.click(); });
  form.addEventListener("submit", e => { e.preventDefault(); boton.click(); }); const todos = () => Object.values(C).forEach(mide); todos(); pon(); document.fonts?.ready.then(todos); addEventListener("resize", todos); return { texto };
}
