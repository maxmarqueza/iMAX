// Contacto en página: copiar el número, el mismo formulario de la ventana y su estado final.
import { $, $$, quieto, fino, espera } from "../../comun/guion/utiles.js";
import { irA } from "../../comun/guion/rueda.js";
import { asunto } from "../../comun/contacto/mensaje.js";
import { conecta } from "../../comun/contacto/forma.js";

const copia = $(".escribenos-copia"), letrero = $("span", copia), decia = letrero.textContent; let t = 0; copia.hidden = false;
copia.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(copia.dataset.copia); } catch { const a = Object.assign(document.createElement("textarea"), { value: copia.dataset.copia }); a.style.cssText = "position:fixed;opacity:0"; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); copia.focus({ preventScroll: true }); }
  letrero.textContent = "Número copiado"; clearTimeout(t); t = setTimeout(() => { letrero.textContent = decia; }, 2000);
});

// «Escribir» baja despacio hasta el formulario y deja el cursor en el primer campo (en el teléfono no, para que no salte el teclado)
$(".escribenos-baja").addEventListener("click", async e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); history.pushState(null, "", "#escribe");
  const llego = await irA($("#escribe").getBoundingClientRect().top + scrollY - 96, 1350); if (llego !== false && fino()) forma.elements.nombre.focus({ preventScroll: true });
});

const pide = $(".escribenos-pide"), forma = $("form", pide), final = $(".escribenos-final", pide); forma.elements.text.name = "mensaje";   // sin JavaScript viaja como «text», que es lo que lee WhatsApp
const tema = asunto(new URLSearchParams(location.search).get("asunto")); if (tema) forma.elements.asunto.value = tema;   // conecta() acomoda los campos al tema
// a quien ofrece un terreno se le habla de su terreno: arriba, si ya viene con ese tema en la dirección, y junto al formulario, al elegirlo
if (tema === "terreno") for (const x of [$(".escribenos-titulo"), ...$$(".escribenos-titulo *")]) if (!x.children.length) x.textContent = x.textContent.replace("nave.", "terreno.");
const lado = $(".escribenos-lado h2"), pregunta = lado.textContent, ponLado = () => { lado.textContent = forma.elements.asunto.value === "terreno" ? "Cuéntanos de tu terreno." : pregunta; }; forma.addEventListener("change", ponLado); ponLado();
const aLaVista = (el, bloque = "center") => { const r = el.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 20) el.scrollIntoView({ block: bloque, behavior: quieto() ? "auto" : "smooth" }); };
conecta(forma, {
  alFallar: c => aLaVista(c),
  alEnviar: async url => { $(".liga", final).href = url; pide.classList.add("envia"); await espera(quieto() ? 0 : 900); const alto = pide.offsetHeight; pide.classList.remove("envia"); pide.classList.add("enviada"); forma.hidden = true; final.hidden = false; pide.style.minHeight = alto + "px"; $("h3", final).focus({ preventScroll: true }); aLaVista($("h3", final), "center"); }   // conserva su alto: la página no brinca
});
$(".escribenos-otro", final).addEventListener("click", () => { pide.classList.remove("enviada"); pide.style.minHeight = ""; final.hidden = true; forma.hidden = false; forma.elements.mensaje.value = ""; forma.elements.mensaje.focus(); });
