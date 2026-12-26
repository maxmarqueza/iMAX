import { $, $$ } from "../../../comun/guion/utiles.js";
import { servicio } from "../../../comun/servicio/servicio.js";
import { NUMERO, metros as cifra } from "../../../comun/contacto/mensaje.js";
import { cuadros, pasos, alPoner, reacomoda, CHICO } from "./escena.js";

const E = servicio({ cuadros, pasos, cuadro: alPoner });
CHICO.addEventListener("change", () => { reacomoda(); crece(); const n = E.cuadro; if (n) { E.cuadro = null; E.pon(n); } });

// Para operarla o para invertir: cambian las tarjetitas y la escena
$$(".vt-modo input").forEach(i => i.addEventListener("change", () => { if (!i.checked) return; $(".vt-cuatro").dataset.lectura = E.tablero.dataset.lectura = i.value; }));

// La frase: se escribe a la vez en la conversación de la escena y en el mensaje de WhatsApp
const f = $(".vt-pide"), liga = $(".boton", f), campo = n => f.elements[n], dato = n => campo(n).value.trim().replace(/\s+/g, " ");
function escribe() {
  const zona = dato("zona"), m2 = cifra(dato("superficie")), uso = dato("uso"), pon = (n, t) => { const m = $(`[data-frase="${n}"]`, E.tablero); if (m.textContent !== t) m.textContent = t; };
  pon("zona", zona || "una zona por definir"); pon("superficie", m2 ? `${m2} m²` : "m² por definir"); pon("uso", uso);
  $('[data-dato="zona"]', E.tablero).classList.toggle("ya", !!zona); $('[data-dato="superficie"]', E.tablero).classList.toggle("ya", !!m2); $('[data-dato="uso"]', E.tablero).classList.add("ya");
  liga.href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(`Hola, quiero comprar una nave en ${zona || "una zona por definir"}${m2 ? ` de unos ${m2} m²` : ""}. Es para ${uso}.`)}`; crece();
}
// si la frase ocupa otro renglón, la burbuja crece y la respuesta baja lo mismo
const { m1, m2 } = cuadros.mensaje, alto0 = m1[3], y0 = m2[1];
function crece() {
  const u = E.tablero.clientWidth / 100, de = Math.max(0, +(E.pieza("m1").firstElementChild.offsetHeight / u + 2 - alto0).toFixed(2)); if (m1[3] === alto0 + de) return;
  m1[3] = alto0 + de; m2[1] = y0 + de; E.pieza("m1").style.setProperty("--h", m1[3]); E.pieza("m2").style.setProperty("--y", m2[1]);
}
f.addEventListener("input", escribe); addEventListener("resize", crece); document.fonts?.ready.then(crece); f.addEventListener("submit", e => { e.preventDefault(); liga.click(); });
// Enter pasa de la zona a la superficie y de ahí abre WhatsApp
f.addEventListener("keydown", e => { if (e.key !== "Enter" || e.target.tagName !== "INPUT") return; e.preventDefault(); if (e.target.name === "zona") campo("superficie").focus(); else liga.click(); });
campo("superficie").addEventListener("blur", e => { e.target.value = cifra(e.target.value); escribe(); }); escribe();
