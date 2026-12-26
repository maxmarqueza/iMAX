// Lo que comparten la ventana y la página /contacto/: revisa los datos, señala lo que falta y abre WhatsApp con el mensaje escrito.
//   <form> con campos llamados nombre, empresa, asunto (opciones), zona, superficie y mensaje.
//   Cada campo va en un [data-campo] que lleva adentro su [data-error].  Lo obligatorio es lo que tenga «required».
import { $$, fino } from "../guion/utiles.js";
import { liga, industria } from "./mensaje.js";
const FALTA = { nombre: "Escribe tu nombre", empresa: "Escribe tu empresa", asunto: "Elige una opción", zona: "Escribe la ciudad o la zona", mensaje: "Cuéntanos qué necesitas" };
const REGLAS = { superficie: v => !v.trim() || /\d|\b(mil|media|hect)/i.test(v) ? "" : "Escribe un número o déjalo vacío" };
// Hay temas que preguntan otras cosas. De cada campo: su letrero y su ejemplo. «libres»: aquí son opcionales. «fuera»: aquí no se preguntan. «falta»: cómo se pide lo que quedó vacío
const TEMAS = {
  parque: { libres: [], fuera: [], falta: {} },      // pregunta lo mismo que una nave; en celular, el tamaño va a la vista (index.css), porque sus páginas piden «zona y tamaño»
  terreno: { zona: ["Dónde está", "Ciudad, municipio o carretera"], superficie: ["Cuánto mide", "10 hectáreas"], mensaje: ["Mensaje", "Qué hay hoy en el terreno y qué te gustaría hacer con él."], libres: ["empresa"], fuera: [], falta: { zona: "Escribe dónde está", mensaje: "Cuéntanos del terreno" } },
  otro: { mensaje: ["Mensaje", "Cuéntanos en qué te ayudamos."], libres: ["empresa"], fuera: ["zona", "superficie"], falta: { mensaje: "Escribe tu mensaje" } }
};
export const datos = forma => Object.fromEntries(new FormData(forma));

export function conecta(forma, { alFallar, alEnviar } = {}) {
  forma.noValidate = true; const cajas = $$("[data-campo]", forma), partes = c => $$("input, textarea, select", c);
  const vacio = c => { const p = partes(c); return p[0].required && !(p[0].type === "radio" ? p.some(r => r.checked) : p[0].value.trim()); }, malo = c => REGLAS[partes(c)[0].name]?.(partes(c)[0].value) ?? "";
  const senala = (c, m) => { const e = c.querySelector("[data-error]"); if (e.textContent !== m) e.textContent = m; c.classList.toggle("falla", !!m); for (const x of partes(c)) m ? x.setAttribute("aria-invalid", "true") : x.removeAttribute("aria-invalid"); };
  for (const c of cajas) {
    const quita = () => { if (c.classList.contains("falla") && !vacio(c) && !malo(c)) senala(c, ""); }; c.addEventListener("input", quita); c.addEventListener("change", quita);
    c.addEventListener("focusout", e => { if (!c.contains(e.relatedTarget) && malo(c)) senala(c, malo(c)); });      // lo mal escrito se avisa al salir del campo; lo vacío, hasta enviar
  }
  const campos = forma.elements, letrero = n => forma.querySelector(`label[for="${campos.namedItem(n).id}"]`), opcional = letrero("superficie").lastElementChild.cloneNode(true);      // así dice «opcional» este formulario
  const antes = Object.fromEntries(["empresa", "zona", "superficie", "mensaje"].map(n => { const c = campos.namedItem(n), l = letrero(n); return [n, { hijos: [...l.childNodes].map(h => h.cloneNode(true)), textos: [l.firstChild.data.trim(), c.placeholder], pide: c.required }]; }));
  function adapta() {
    const k = campos.asunto.value in TEMAS ? campos.asunto.value : ""; if (k === (forma.dataset.tema ?? "")) return; forma.dataset.tema = k; const t = TEMAS[k] ?? { libres: [], fuera: [] };
    for (const [n, a] of Object.entries(antes)) {
      const c = campos.namedItem(n), l = letrero(n), caja = c.closest("[data-campo]"), [nombre, ejemplo] = t[n] ?? a.textos, libre = t.libres.includes(n), fuera = t.fuera.includes(n);
      l.replaceChildren(...(libre ? [document.createTextNode(""), opcional.cloneNode(true)] : a.hijos.map(h => h.cloneNode(true)))); l.firstChild.data = nombre + " "; c.placeholder = ejemplo; c.required = a.pide && !libre; caja.hidden = c.disabled = fuera; if (libre || fuera) senala(caja, "");
    }
    campos.superficie.inputMode = k === "terreno" ? "text" : "numeric";
  }
  forma.addEventListener("change", adapta); adapta();
  // en el celular, la tecla «siguiente» pasa al campo que sigue
  forma.addEventListener("keydown", e => { if (e.key !== "Enter" || e.isComposing || fino() || !e.target.matches("input:not([type=radio])")) return; const l = $$("input:not([type=radio]), textarea", forma).filter(x => x.offsetParent), s = l[l.indexOf(e.target) + 1]; if (s) { e.preventDefault(); s.focus(); } });
  forma.addEventListener("submit", e => {
    e.preventDefault(); let primero = null; for (const c of cajas) { const m = !c.offsetParent ? "" : vacio(c) ? TEMAS[forma.dataset.tema]?.falta[partes(c)[0].name] ?? FALTA[partes(c)[0].name] ?? "Falta este dato" : malo(c); senala(c, m); if (m) primero ??= c; }
    if (primero) { partes(primero)[0].focus({ preventScroll: true }); return alFallar?.(primero); }
    // una liga de verdad, tocada en el mismo gesto: así ningún navegador la detiene y el celular abre directo la aplicación
    const a = Object.assign(document.createElement("a"), { href: liga({ ...datos(forma), industria: industria(location.pathname) }), target: "_blank", rel: "noopener" }); a.click(); alEnviar?.(a.href);
  });
  return adapta;      // para llamarla cuando el tema se elige desde código
}
