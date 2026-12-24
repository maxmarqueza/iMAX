// Proceso de obra: la foto ancha, las dos listas con su miniatura, los renglones que se abren, «Mostrar más» y la ventana de fotos y video.
import { $, $$, quieto, fino, cuadro, alVer, carga, espera, raiz, siguiente } from "../../../comun/guion/utiles.js";
import { arma } from "../../../comun/guion/cuadros.js";
import { pasoListo, llegada } from "../../../comun/guion/paso.js";

// ——— Foto ancha: llega en cuadros y baja un poco menos que la página (5 % de lo recorrido)
const ancha = $(".proceso-ancha");
if (ancha && !quieto()) {
  pasoListo.then(() => espera(520)).then(() => arma(ancha, { paso: 123 }));
  let pide = 0; const mueve = () => { pide = 0; if (scrollY < innerHeight + ancha.offsetHeight + 400) ancha.style.translate = `0 ${(scrollY * .05).toFixed(1)}px`; };
  addEventListener("scroll", () => { pide ||= requestAnimationFrame(mueve); }, { passive: true }); mueve();
}

// ——— Miniatura: en su columna, centrada en el renglón señalado. De lado no se mueve.
const TAU = 85;
function asoma(lista) {
  const filas = $$(".renglon", lista), col = $(".renglon-foto", lista), caja = document.createElement("span"); let marcos = [], cual = -1, y = 0, z = 1, corre = false;
  caja.className = "asoma"; caja.setAttribute("aria-hidden", "true"); lista.append(caja);
  const prepara = () => { if (marcos.length) return; marcos = filas.map(f => { const m = document.createElement("span"), i = new Image(), de = $(".renglon-foto img", f); m.className = "asoma-foto"; m.dataset.cuadros = "mano"; i.alt = ""; i.decoding = "async"; i.src = de.getAttribute("src"); m.append(i); if ("ilustrativa" in lista.dataset) { const t = document.createElement("span"); t.className = "ilustrativa ilustrativa--foto"; t.textContent = "Imagen ilustrativa"; m.append(t); } caja.append(m); return m; }); };
  alVer(lista, prepara, { umbral: 0, margen: "500px 0px" });
  const centro = f => f.offsetTop + f.offsetHeight / 2, coloca = () => { caja.style.translate = `${col.offsetLeft + col.offsetWidth / 2}px ${y.toFixed(2)}px`; };
  const anda = (t, dt) => { if (cual < 0) { corre = false; return false; } y += (centro(filas[cual]) - y) * (1 - Math.exp(-dt / TAU)); coloca(); };
  const pon = f => {
    const i = filas.indexOf(f); if (i === cual || i < 0) return; prepara(); const nueva = cual < 0; cual = i; if (nueva) { y = centro(f); coloca(); }
    const m = marcos[i]; m.style.zIndex = ++z; if (quieto()) m.classList.add("ya"); else { m.classList.remove("ya"); arma(m, { paso: 86, desde: nueva ? 0 : 1 }); }
    caja.classList.add("ve"); if (!corre) { corre = true; cuadro(anda); }
  };
  const quita = () => { cual = -1; caja.classList.remove("ve"); };
  lista.addEventListener("pointerover", e => { if (e.pointerType === "mouse" && innerWidth > 900) pon(e.target.closest(".renglon")); }); lista.addEventListener("pointerleave", quita);
  lista.addEventListener("focusin", e => { if (innerWidth > 900 && e.target.matches(":focus-visible")) pon(e.target.closest(".renglon")); }); lista.addEventListener("focusout", e => { if (!lista.contains(e.relatedTarget)) quita(); });
}
if (fino()) $$("[data-lista]").forEach(asoma);

// ——— Etapas que se abren. Cada una tiene su liga: /construccion/proceso/#estructura
const pon = (r, si) => { if (si) r.classList.add("vista"); r.classList.toggle("abierto", si); $(".renglon-caja", r).setAttribute("aria-expanded", String(si)); };
$$("button.renglon-caja").forEach(b => { b.setAttribute("aria-expanded", "false"); b.addEventListener("click", () => { const r = b.closest(".renglon"); pon(r, !r.classList.contains("abierto")); }); });
function abre(id) { const r = id && document.getElementById(id); if (!r?.matches("li.renglon")) return; const l = r.parentElement; l.classList.add("sin-animar"); pon(r, true); void l.offsetHeight; requestAnimationFrame(() => l.classList.remove("sin-animar")); return r; }
const pedida = abre(decodeURIComponent(location.hash.slice(1)) || llegada?.seccion); if (pedida && !llegada?.seccion) document.fonts.ready.then(() => pedida.scrollIntoView({ behavior: "instant" }));
addEventListener("hashchange", () => abre(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());

// ——— «Mostrar más»: cinco renglones cada vez; la lista crece y ellos entran uno por uno
for (const b of $$("[data-mas]")) {
  const l = $(".renglones", b.closest("section")), F = [...l.children], DE = 5; F.forEach((f, i) => { f.hidden = i >= DE; }); b.hidden = F.length <= DE;
  b.addEventListener("click", () => {
    const antes = l.offsetHeight, N = F.filter(f => f.hidden).slice(0, DE), tecla = document.activeElement === b && b.matches(":focus-visible"); N.forEach(f => { f.hidden = false; }); if (tecla) $(".renglon-caja", N[0]).focus({ preventScroll: true }); if (!F.some(f => f.hidden)) b.hidden = true; if (quieto()) return;
    l.style.overflow = "clip"; l.animate([{ height: antes + "px" }, { height: l.offsetHeight + "px" }], { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = () => { l.style.overflow = ""; };
    N.forEach((f, i) => f.animate([{ opacity: 0, translate: "0 5.6px" }, { opacity: 1, translate: "0 0" }], { duration: 450, delay: i * 50, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
  });
}

// ——— Ventana: enseña la foto de cada escena, o el recorrido en video. Crece desde donde se tocó, se cierra con Escape y regresa el foco
// El recorrido: [grande AV1, grande H.264, chica AV1, chica H.264]. Van escritos completos para que arma.mjs los copie.
const RECORRIDO = ["/recursos/nosotros/obra-av1.mp4", "/recursos/nosotros/obra.mp4", "/recursos/nosotros/obra-m-av1.mp4", "/recursos/nosotros/obra-m.mp4"];
const fuente = (src, codec) => Object.assign(document.createElement("source"), { src, type: `video/mp4; codecs="${codec}"` });
let visor, de, video, avanza = false;
function haz() {
  visor = document.createElement("div"); visor.className = "visor"; visor.innerHTML = `<div class="visor-velo"></div><section class="ventana" role="dialog" aria-modal="true"><div class="ventana-barra"><span class="ventana-puntos"><button type="button" aria-label="Cerrar"></button><i></i><i></i></span><span class="ventana-titulo"></span></div><div class="ventana-vista"><div class="visor-foto"></div><video playsinline muted loop preload="none"></video><button class="visor-pausa" type="button" aria-label="Pausar"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></button><i class="visor-avance"></i><span class="ilustrativa ilustrativa--foto">Imagen ilustrativa</span></div></section>`;
  document.body.append(visor); video = $("video", visor); video.muted = true; const pausa = $(".visor-pausa", visor), marca = () => { visor.classList.toggle("en-pausa", video.paused); pausa.setAttribute("aria-label", video.paused ? "Reproducir" : "Pausar"); }, cambia = () => video.paused ? video.play().catch(() => {}) : video.pause();
  video.addEventListener("play", marca); video.addEventListener("pause", marca); video.addEventListener("click", cambia); pausa.addEventListener("click", cambia); $(".ventana-puntos button", visor).addEventListener("click", cierra); $(".visor-velo", visor).addEventListener("click", cierra);
  visor.addEventListener("keydown", e => { if (e.key === "Escape") { e.stopPropagation(); cierra(); } else if (e.key === "Tab") { const B = $$("button", visor).filter(b => b.offsetParent), i = B.indexOf(document.activeElement); e.preventDefault(); B[(i + (e.shiftKey ? -1 : 1) + B.length) % B.length].focus(); } });
}
const otros = () => [...document.body.children].filter(e => e !== visor && !/^(SCRIPT|STYLE)$/.test(e.tagName));
function foto(liga) {   // cada foto trae su propio marco, para que nunca se asome la anterior
  const m = document.createElement("div"), i = new Image(); m.className = "visor-foto"; m.dataset.cuadros = "mano"; i.alt = liga.dataset.alt; i.sizes = "(min-width: 1112px) 1080px, calc(100vw - 32px)"; i.srcset = liga.dataset.fotos; i.src = liga.getAttribute("href"); m.append(i); $(".visor-foto", visor).replaceWith(m); return m;
}
function pelicula(liga, ancho) {
  const chica = ancho * Math.min(2, devicePixelRatio || 1) <= 1000, lote = chica ? "chica" : "grande"; if (video.dataset.lote === lote) { video.currentTime = 0; return; }
  const [av1, h264] = RECORRIDO.slice(chica ? 2 : 0); video.dataset.lote = lote; video.poster = liga.dataset.espera; video.replaceChildren(fuente(av1, chica ? "av01.0.04M.10" : "av01.0.08M.10"), fuente(h264, "avc1.640028")); video.load();
}
async function muestra(liga, e) {
  if (!visor) haz(); de = liga; const v = $(".ventana", visor), t = liga.dataset.visor, peli = "video" in liga.dataset; visor.classList.toggle("con-video", peli); v.setAttribute("aria-label", t); $(".ventana-titulo", visor).textContent = t;
  const r = liga.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2, W = v.offsetWidth, H = v.offsetHeight; visor.style.setProperty("--vx", `${x - (innerWidth - W) / 2}px`); visor.style.setProperty("--vy", `${y - (innerHeight - H) / 2}px`);
  const marco = peli ? pelicula(liga, W) : foto(liga);
  await siguiente(); visor.classList.add("abierto"); raiz.classList.add("fija"); otros().forEach(o => { o.inert = true; }); $(".ventana-puntos button", visor).focus({ preventScroll: true }); if (marco) { arma(marco, { paso: 86 }); return; } video.play().catch(() => {});
  if (!avanza) { avanza = true; const linea = $(".visor-avance", visor); cuadro(() => { if (!visor.classList.contains("abierto")) { avanza = false; return false; } linea.style.transform = `scaleX(${video.duration ? video.currentTime / video.duration : 0})`; }); }
}
function cierra() { visor.classList.remove("abierto"); raiz.classList.remove("fija"); otros().forEach(o => { o.inert = false; }); video.pause(); de?.focus({ preventScroll: true }); }
for (const a of $$("[data-visor]")) a.addEventListener("click", e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); muestra(a, e); });
