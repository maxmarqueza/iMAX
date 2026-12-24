// La barra de arriba: se esconde al bajar, vuelve al subir, cambia de color según el piso, y abre los menús con su escena detrás.
import { $, $$, raiz, quieto, fino, carga, foco } from "./utiles.js";
const cuerpo = document.body;
export const barra = $("#barra");
export const barraLista = () => raiz.classList.remove("barra-espera");
let abierto = null, modo = null, escena, hayRaton = false, tAbre = 0, tCierra = 0, tEscena = 0, tPiso = 0, tAlto = 0, yAbrio = 0;

export function piso() {                                                   // de qué color va lo de arriba
  const h = $$(".hoja, [data-barra]"); let p = cuerpo.dataset.piso || "papel", ult = null;
  for (const e of h) { const r = e.getBoundingClientRect(); if (r.height && r.top < 68 && r.bottom > 34) p = e.dataset.barra || "papel"; if (e.classList.contains("hoja")) ult = r; }
  const pasada = !!ult && ult.bottom <= 34; if (pasada) p = "cielo";
  if (barra.dataset.piso !== p) barra.dataset.piso = p; barra.classList.toggle("pasada", pasada);
}
const grupos = Object.fromEntries($$(".panel-grupo").map(g => [g.dataset.grupo, g])), panel = $("#panel"), velo = $("#barra-velo"), boton = $("#barra-menu"), pestanas = $$(".pestana");

function acomoda(id) {                                                     // en computadora la lista baja justo debajo de su palabra
  const g = grupos[id], t = pestanas.find(x => x.dataset.abre === id); if (!g) return; if (!t || innerWidth < 1024) { g.style.marginLeft = g.style.width = ""; return; }
  const s = parseFloat(getComputedStyle(g).paddingLeft) || 0, x = Math.max(0, t.getBoundingClientRect().left - panel.getBoundingClientRect().left - s - 6); g.style.marginLeft = x + "px"; g.style.width = `min(600px, calc(100% - ${x}px))`;
}
function muestra(id) {
  const h0 = panel.classList.contains("abierto") ? panel.offsetHeight : 0; for (const g of Object.values(grupos)) g.classList.remove("entra", "activo"); const g = grupos[id]; g.classList.add("activo"); void g.offsetWidth; acomoda(id);
  if (h0) { panel.style.height = ""; const h1 = panel.offsetHeight; if (h1 !== h0) { clearTimeout(tAlto); panel.style.height = h0 + "px"; void panel.offsetHeight; panel.style.height = h1 + "px"; tAlto = setTimeout(() => { panel.style.height = ""; }, 620); } }
  panel.classList.add("abierto"); requestAnimationFrame(() => g.classList.add("entra"));
}
export function abre(id, m = "pasa") {
  clearTimeout(tCierra); if (abierto === id && modo === m) return; abierto = id; modo = m; yAbrio = scrollY; barra.dataset.abre = id; barra.dataset.modo = m; barra.classList.remove("recogida"); clearTimeout(tPiso); piso(); muestra(id); velo.classList.add("puesto");
  pestanas.forEach(t => t.setAttribute("aria-expanded", t.dataset.abre === id)); boton.setAttribute("aria-expanded", m === "clic"); boton.setAttribute("aria-label", m === "clic" ? "Cerrar menú" : "Abrir menú"); if (m === "pasa") $$("[data-escena]", grupos[id]).forEach(a => carga(a.dataset.escena).catch(() => {}));
}
export function cierra() {
  clearTimeout(tAbre); if (!abierto) return; abierto = modo = null; delete barra.dataset.abre; delete barra.dataset.modo; panel.classList.remove("abierto"); Object.values(grupos).forEach(g => g.classList.remove("entra")); velo.classList.remove("puesto");
  pestanas.forEach(t => t.setAttribute("aria-expanded", "false")); boton.setAttribute("aria-expanded", "false"); boton.setAttribute("aria-label", "Abrir menú"); if (!escena.classList.contains("se-va")) { escena.classList.remove("puesta"); barra.classList.remove("con-escena"); } tPiso = setTimeout(() => raiz.classList.contains("se-va") || piso(), 180);
}

// Cuánto velo necesita una foto para que se lea lo de arriba: se mira la parte clara de su esquina
const tintes = {}; function tinte(src, img, f) { if (src in tintes) return tintes[src]; try { const w = 32, h = Math.max(8, Math.round(w * innerHeight / innerWidth)), c = new OffscreenCanvas(w, h).getContext("2d", { willReadFrequently: true }), k = Math.max(w / img.naturalWidth, h / img.naturalHeight), a = img.naturalWidth * k, b = img.naturalHeight * k; c.drawImage(img, (w - a) * f[0], (h - b) * f[1], a, b); const x0 = Math.floor(w * .45), d = c.getImageData(x0, 0, w - x0, Math.ceil(h * .38)).data, L = []; for (let i = 0; i < d.length; i += 4) L.push(.2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]); L.sort((a, b) => a - b); const m = L[Math.floor(L.length * .9)] || 0; return tintes[src] = Math.max(.06, Math.min(.55, (m - 90) / Math.max(1, m - 18))); } catch { return .3; } }
export function ponEscena(src, f = "center 75%", ya = false) {
  const antes = escena.classList.contains("puesta"), ff = foco(f); if (escena.dataset.src === src && antes && !ya) return; escena.dataset.src = src;
  return carga(src).then(img => { if (escena.dataset.src !== src) return; escena.style.setProperty("--tinte", tinte(src, img, ff).toFixed(2)); const v = $$("i", escena), n = document.createElement("i"), seco = !antes || ya; n.style.backgroundImage = `url("${src}")`; n.style.backgroundPosition = `${ff[0] * 100}% ${ff[1] * 100}%`; if (seco) n.className = "entra ya"; escena.append(n); if (!seco) requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add("entra"))); setTimeout(() => v.forEach(x => x.remove()), seco ? 0 : 220); }).catch(() => {});
}
export const enciendeEscena = si => { escena.classList.toggle("puesta", si); barra.classList.toggle("con-escena", si); };
export const laEscena = () => escena;

export function inicia() {
  escena = document.createElement("div"); escena.className = "barra-escena"; escena.setAttribute("aria-hidden", "true"); document.body.append(escena);
  const pasa = fino(); addEventListener("pointermove", e => { if (e.movementX || e.movementY) hayRaton = true; }, { passive: true });
  for (const t of pestanas) {
    if (pasa) { const pide = () => { if (modo === "clic") return; t._p = true; clearTimeout(tCierra); clearTimeout(tAbre); tAbre = setTimeout(() => abre(t.dataset.abre), abierto ? 0 : 70); }; t.addEventListener("pointerenter", () => hayRaton && pide()); t.addEventListener("pointermove", () => hayRaton && !t._p && pide()); t.addEventListener("pointerleave", () => { t._p = false; }); t.addEventListener("mousedown", e => e.preventDefault()); }
    t.addEventListener("click", e => { if (pasa && e.detail) { if (abierto !== t.dataset.abre) abre(t.dataset.abre); } else if (abierto === t.dataset.abre) cierra(); else abre(t.dataset.abre, pasa ? "pasa" : "clic"); });
  }
  const caja = barra; $$(".marca, .barra-contacto, .barra-wa").forEach(a => a.addEventListener("pointerenter", () => { if (modo === "pasa") { clearTimeout(tAbre); tCierra = setTimeout(cierra, 120); } }));
  caja.addEventListener("pointerleave", () => { clearTimeout(tAbre); if (modo === "pasa") tCierra = setTimeout(cierra, 180); }); caja.addEventListener("pointerenter", () => modo === "pasa" && clearTimeout(tCierra));
  velo.addEventListener("click", cierra); velo.addEventListener("pointerenter", () => { if (modo === "pasa") { clearTimeout(tCierra); tCierra = setTimeout(cierra, 180); } });
  boton.addEventListener("click", () => modo === "clic" ? cierra() : abre("todos", "clic"));
  panel.addEventListener("click", e => { const s = e.target.closest("button[data-abre]"), a = e.target.closest(".panel-atras"); if (s) { e.preventDefault(); abre(s.dataset.abre, "clic"); } else if (a) { modo = null; abre("todos", "clic"); } });
  for (const a of $$(".panel-liga[data-escena]")) { a.addEventListener("pointerenter", e => { if (!hayRaton || e.pointerType !== "mouse") return; clearTimeout(tEscena); ponEscena(a.dataset.escena, a.dataset.foco)?.then(() => { if (a.matches(":hover")) enciendeEscena(true); }); }); a.addEventListener("pointerleave", () => { if (!escena.classList.contains("se-va")) tEscena = setTimeout(() => enciendeEscena(false), 120); }); }
  addEventListener("keydown", e => { if (e.key !== "Escape" || !abierto) return; const f = modo === "clic" ? boton : pestanas.find(t => t.dataset.abre === abierto); cierra(); f?.focus(); });
  barra.addEventListener("focusout", e => { if (abierto && modo === "pasa" && e.relatedTarget && !barra.contains(e.relatedTarget)) cierra(); });
  // esconder y volver
  const int = cuerpo.dataset.piso !== "cielo", desde = int ? 8 : 200, baja = int ? 2 : 24, sube = int ? -8 : -12; let y0 = scrollY, suma = 0;
  const alMover = () => { const y = scrollY, d = y - y0; y0 = y; piso(); barra.classList.toggle("suelta", y >= desde); if (modo === "pasa" && Math.abs(y - yAbrio) > 60) cierra(); if (abierto || raiz.classList.contains("fija") || raiz.classList.contains("se-va") || y < desde) { barra.classList.remove("recogida"); suma = 0; return; } suma = (d > 0) === (suma > 0) ? suma + d : d; if (suma > baja) barra.classList.add("recogida"); else if (suma < sube) barra.classList.remove("recogida"); };
  addEventListener("scroll", alMover, { passive: true }); addEventListener("resize", () => { piso(); if (abierto) acomoda(abierto); }); piso(); barra.classList.toggle("suelta", scrollY >= desde);
}
