// Ventana de contacto de todo el sitio. Se abre con cualquier [data-contacto] (data-asunto="renta | venta | construccion | parque | terreno | otro" es opcional).
// Nace del botón que se tocó y regresa a él. Cómo se usa: LEEME.md
import { $, $$, raiz, quieto } from "../guion/utiles.js";
import { cierra as cierraMenu } from "../guion/barra.js";
import { detente } from "../guion/rueda.js";
import { ASUNTOS, asunto } from "./mensaje.js";
import { conecta } from "./forma.js";

// si la página ya habla de un servicio, la ventana llega con él elegido
const POR_RUTA = [["/naves/renta/", "renta"], ["/naves/venta/", "venta"], ["/construccion/", "construccion"], ["/parques/desarrollo/", "terreno"], ["/parques/", "parque"]];
const flecha = '<span class="boton-icono"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/></svg></span>';
const palomita = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 12 4 4 8-8"/></svg>';
const pide = '<i aria-hidden="true">*</i>', opcional = "<small>Opcional</small>";
const campo = (n, i, letrero, control, clase = "") => `<div class="contacto-campo${clase}" data-campo style="--i:${i}"><label for="ct-${n}">${letrero}</label>${control}<p class="contacto-error" id="ct-${n}-e" data-error aria-live="polite"></p></div>`;
const linea = (n, seña, mas = "") => `<input id="ct-${n}" name="${n}" type="text" placeholder="${seña}" aria-describedby="ct-${n}-e" enterkeyhint="next" ${mas}>`;
const HTML = `
<div class="contacto-velo"></div>
<section class="contacto-ventana" role="dialog" aria-modal="true" aria-labelledby="ct-titulo" data-piso="papel">
  <div class="contacto-barra">
    <span class="ventana-puntos"><button type="button" data-hace="cierra" aria-label="Cerrar"></button><button type="button" data-hace="cierra" aria-label="Minimizar"></button><button type="button" data-hace="amplia" aria-label="Ampliar" aria-pressed="false"></button></span>
    <span class="ventana-titulo" aria-hidden="true">IMAX: Nuevo mensaje</span>
    <button class="contacto-cerrar" type="button" data-hace="cierra">Cerrar</button>
  </div>
  <div class="contacto-cuerpo" data-rueda>
    <form class="contacto-forma" action="/contacto/">
      <h2 class="contacto-titulo" id="ct-titulo">Hablemos de tu nave.</h2>
      <div class="contacto-campos">
        ${campo("nombre", 0, `Nombre ${pide}`, linea("nombre", "Tu nombre", 'autocomplete="name" autocapitalize="words" required'))}
        ${campo("empresa", 1, `Empresa ${pide}`, linea("empresa", "Dónde trabajas", 'autocomplete="organization" required'))}
        <fieldset class="contacto-campo ancho" data-campo style="--i:2" aria-describedby="ct-asunto-e"><legend>¿Qué necesitas? ${pide}</legend><div class="contacto-opciones">${Object.entries(ASUNTOS).map(([k, a]) => `<label><input type="radio" name="asunto" value="${k}" required><span>${a.nombre}${a.resto && `<span class="contacto-resto"> ${a.resto}</span>`}</span></label>`).join("")}</div><p class="contacto-error" id="ct-asunto-e" data-error aria-live="polite"></p></fieldset>
        ${campo("zona", 4, `Zona ${pide}`, linea("zona", "Ciudad, parque o carretera", 'autocomplete="off" required'))}
        ${campo("superficie", 5, `Superficie aproximada ${opcional}`, linea("superficie", "5,000 m²", 'autocomplete="off" inputmode="numeric"'), " extra")}
        ${campo("mensaje", 7, `Mensaje ${pide}`, '<textarea id="ct-mensaje" name="mensaje" placeholder="Qué vas a guardar, producir o mover, y para cuándo." aria-describedby="ct-mensaje-e" required></textarea>', " ancho")}
      </div>
      <button class="contacto-mas" type="button" data-hace="mas">Agregar superficie aproximada</button>
      <div class="contacto-pie">
        <p class="contacto-nota">Se abre WhatsApp con tu mensaje listo. Este sitio no guarda ni envía tus datos.</p>
        <div class="contacto-envio"><button class="boton boton--tinta" type="submit"><span class="boton-texto">Enviar por WhatsApp</span>${flecha}</button></div>
      </div>
    </form>
    <div class="contacto-final" inert>
      <h2 class="contacto-titulo" id="ct-listo" tabindex="-1">Tu mensaje está listo.</h2>
      <ol>
        <li><i class="lista" aria-hidden="true">${palomita}</i><b>Se abrió WhatsApp</b><span>Con lo que escribiste, ya acomodado.</span></li>
        <li><i aria-hidden="true">2</i><b>Tú lo mandas</b><span>Revísalo y envíalo. Mientras no lo hagas, no nos llega nada.</span></li>
        <li><i aria-hidden="true">3</i><b>Te contestamos ahí mismo</b><span>En esa conversación, desde el 33 1467 1188.</span></li>
      </ol>
      <div class="contacto-pie"><p class="contacto-nota">¿No se abrió? <a class="liga" target="_blank" rel="noopener">Ábrelo otra vez</a></p><div class="contacto-envio"><button class="boton boton--linea sin-relleno" type="button" data-hace="cierra"><span class="boton-texto">Volver al sitio</span></button></div></div>
    </div>
  </div>
</section>`;

let caja, ventana, forma, final, adapta, origen = null, tFin = 0, tFuera = 0, enviado = false;
const abierta = () => !!caja?.classList.contains("abierta");
const resto = () => [...document.body.children].filter(e => e !== caja && !/^(SCRIPT|STYLE)$/.test(e.tagName) && !e.matches(".cursor-punto, .cursor-marco"));

function arma() {
  caja = document.createElement("div"); caja.className = "contacto"; caja.hidden = true; caja.innerHTML = HTML; document.body.append(caja);
  ventana = $(".contacto-ventana", caja); forma = $(".contacto-forma", caja); final = $(".contacto-final", caja);
  const aviso = $("#aviso-corto"); if (aviso) forma.append(aviso.content.cloneNode(true));      // el aviso corto de privacidad, igual que en /contacto/ (componentes/aviso-corto.html)
  $(".contacto-velo", caja).addEventListener("click", cierra);
  caja.addEventListener("click", e => { const b = e.target.closest("[data-hace]"); if (!b) return; if (b.dataset.hace === "cierra") cierra(); else if (b.dataset.hace === "amplia") b.setAttribute("aria-pressed", caja.classList.toggle("ancha")); else { caja.classList.add("completa"); $("#ct-superficie", caja).focus(); } });
  caja.addEventListener("keydown", e => {                                  // el teclado no se sale de la ventana
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); return cierra(); } if (e.key !== "Tab") return;
    const l = $$("button, input, textarea, a[href]", ventana).filter(x => x.offsetParent && !x.closest("[inert]") && (x.type !== "radio" || x.checked || (!forma.elements.asunto.value && x === forma.elements.asunto[0]))), a = l[0], z = l.at(-1), d = document.activeElement;
    if (e.shiftKey ? d === a || !l.includes(d) : d === z) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
  });
  const titulo = $("#ct-titulo", caja), pon = conecta(forma, {
    alFallar: c => { if (!quieto()) { ventana.classList.remove("sacude"); void ventana.offsetWidth; ventana.classList.add("sacude"); } c.scrollIntoView({ block: "nearest", behavior: quieto() ? "auto" : "smooth" }); },
    alEnviar: url => { $("a.liga", final).href = url; caja.classList.add("envia"); clearTimeout(tFin); tFin = setTimeout(termina, quieto() ? 0 : 900); }
  });
  adapta = () => { pon(); titulo.textContent = { terreno: "Hablemos de tu terreno.", otro: "¿En qué te ayudamos?" }[forma.dataset.tema] ?? "Hablemos de tu nave."; }; forma.addEventListener("change", adapta);
  ventana.addEventListener("animationend", e => { if (e.target === ventana) ventana.classList.remove("sacude"); });
  // en el celular la hoja se acorta para que el teclado no tape el botón
  if (window.visualViewport) { const pon = () => abierta() && caja.style.setProperty("--teclado", Math.max(0, Math.round(innerHeight - visualViewport.height - visualViewport.offsetTop)) + "px"); visualViewport.addEventListener("resize", pon); visualViewport.addEventListener("scroll", pon); }
}
function termina() { enviado = true; caja.classList.remove("envia"); caja.classList.add("enviada"); forma.inert = true; final.inert = false; ventana.setAttribute("aria-labelledby", "ct-listo"); $(".contacto-cuerpo", caja).scrollTop = 0; $(".contacto-titulo", final).focus({ preventScroll: true }); }
function empieza() { enviado = false; clearTimeout(tFin); caja.classList.remove("envia", "enviada"); forma.reset(); forma.inert = false; final.inert = true; ventana.setAttribute("aria-labelledby", "ct-titulo"); }

// de dónde nace: el centro y el ancho del botón, contados desde el centro de la ventana
function desde(el) {
  const r = el?.isConnected && el.getBoundingClientRect(), v = ventana, k = ["--dx", "--dy", "--de"];
  if (!r || !r.width || r.bottom < 0 || r.top > innerHeight) { if (!v.style.length) return; for (const x of k) v.style.removeProperty(x); return; }
  const x = r.left + r.width / 2 - v.offsetLeft - v.offsetWidth / 2, y = r.top + r.height / 2 - v.offsetTop - v.offsetHeight / 2; [`${x.toFixed(1)}px`, `${y.toFixed(1)}px`, (r.width / v.offsetWidth).toFixed(3)].forEach((t, i) => v.style.setProperty(k[i], t));
}
export function abre(el = null, tema = "") {
  if (!caja) arma(); if (abierta()) return; clearTimeout(tFuera); if (enviado) empieza();
  origen = el; caja.hidden = false; const a = asunto(tema) || (!forma.elements.asunto.value && POR_RUTA.find(([r]) => location.pathname.startsWith(r))?.[1]); if (a) forma.elements.asunto.value = a; adapta();
  caja.classList.add("mide"); desde(el); void ventana.offsetWidth; caja.classList.remove("mide"); void ventana.offsetWidth;                                   // primero queda puesta en el botón, sin moverse; luego crece
  detente(); raiz.classList.add("fija"); caja.classList.add("abierta"); $("#ct-nombre", caja).focus({ preventScroll: true }); cierraMenu();
  tFuera = setTimeout(() => resto().forEach(e => { if (!e.inert) { e.inert = true; e.dataset.fuera = ""; } }), 650);
}
export function cierra() {
  if (!abierta()) return; clearTimeout(tFuera); $$("[data-fuera]").forEach(e => { e.inert = false; delete e.dataset.fuera; }); if (caja.classList.contains("envia")) { clearTimeout(tFin); termina(); }
  desde(origen); caja.classList.remove("abierta"); raiz.classList.remove("fija"); caja.style.removeProperty("--teclado");
  origen?.focus?.({ preventScroll: true }); if (document.activeElement !== origen) $("#barra-menu")?.focus({ preventScroll: true });   // si el botón vivía en el menú que ya se cerró
  tFuera = setTimeout(() => { caja.hidden = true; }, quieto() ? 0 : 620);
}
export function inicia() {                                                 // en captura: el clic en un [data-contacto] es solo de la ventana, esté en el menú, en el pie o en una tarjeta
  addEventListener("click", e => { const el = e.target.closest?.("[data-contacto]"); if (!el || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); e.stopPropagation(); abre(el, el.dataset.asunto); }, true);
}
