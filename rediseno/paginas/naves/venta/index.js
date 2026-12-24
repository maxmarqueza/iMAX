import { $, $$ } from "../../../comun/guion/utiles.js";
import { servicio } from "../../../comun/servicio/servicio.js";
import { cuadros, pasos, alPoner } from "./escena.js";

const E = servicio({ cuadros, pasos, cuadro: alPoner });

// Para operarla o para invertir: cambian las tarjetitas y la escena
$$(".vt-modo input").forEach(i => i.addEventListener("change", () => { if (!i.checked) return; $(".vt-cuatro").dataset.lectura = E.tablero.dataset.lectura = i.value; }));

// La frase: se escribe a la vez en la conversación de la escena y en el mensaje de WhatsApp
const f = $(".vt-pide"), liga = $(".boton", f), campo = n => f.elements[n], dato = n => campo(n).value.trim().replace(/\s+/g, " ");
const cifra = t => { const n = t.replace(/[^\d]/g, ""); return n ? (+n).toLocaleString("es-MX") : ""; };
function escribe() {
  const zona = dato("zona"), m2 = cifra(dato("superficie")), uso = dato("uso"), pon = (n, t) => { const m = $(`[data-frase="${n}"]`, E.tablero); if (m.textContent !== t) m.textContent = t; };
  pon("zona", zona || "una zona por definir"); pon("superficie", m2 ? `${m2} m²` : "m² por definir"); pon("uso", uso);
  $('[data-dato="zona"]', E.tablero).classList.toggle("ya", !!zona); $('[data-dato="superficie"]', E.tablero).classList.toggle("ya", !!m2); $('[data-dato="uso"]', E.tablero).classList.add("ya");
  liga.href = `${f.getAttribute("action")}?text=${encodeURIComponent(`Hola, quiero comprar una nave en ${zona || "una zona por definir"}${m2 ? ` de unos ${m2} m²` : ""}. Es para ${uso}.`)}`;
}
f.addEventListener("input", escribe); f.addEventListener("submit", e => { e.preventDefault(); liga.click(); });
// Enter pasa de la zona a la superficie y de ahí abre WhatsApp
f.addEventListener("keydown", e => { if (e.key !== "Enter" || e.target.tagName !== "INPUT") return; e.preventDefault(); if (e.target.name === "zona") campo("superficie").focus(); else liga.click(); });
campo("superficie").addEventListener("blur", e => { e.target.value = cifra(e.target.value); escribe(); }); escribe();
