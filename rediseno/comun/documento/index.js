// Documento con índice fijo, buscador (con o sin acentos) y pestañas por tema. Cómo se usa: LEEME.md, en esta carpeta.
import { $, $$, quieto, acota } from "../guion/utiles.js";
import { llegada } from "../guion/paso.js";

// Cada letra sin acento y en minúscula, y de qué letra del texto original salió
function llano(t) { let s = "", de = []; for (let i = 0; i < t.length; i++) { const c = t[i].normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(); for (const x of c) { s += x; de.push(i); } } return { s, de }; }
export const sinAcentos = t => llano(t).s.replace(/\s+/g, " ").trim();
const BLOQUE = "h1, h2, h3, h4, p, li, td, th, dt, dd, figcaption, caption";

export function documento(caja = $("[data-documento]")) {
  if (!caja) return; const lado = $(".documento-lado", caja), texto = $(".documento-texto", caja), indice = $(".documento-indice", caja), pastilla = $(".documento-temas", caja), campo = $(".documento-busca input", caja), cuenta = $(".documento-cuenta", caja);
  const temas = $$(".documento-tema", texto), secciones = $$("section[id]", texto), pestanas = pastilla ? $$("a", pastilla) : [], dentro = pestanas.length > 0 && pestanas.every(a => a.hash && a.pathname === location.pathname);
  const temaDe = el => el?.closest(".documento-tema") || null; let tema = temas[0] || null, activa = null, fijada = null;

  // ——— Índice: si viene vacío se arma con los títulos de cada sección (data-indice="…" para un nombre más corto)
  if (!indice.children.length) for (const s of secciones) { const a = document.createElement("a"), t = document.createElement("span"); a.href = "#" + s.id; t.textContent = s.dataset.indice || $("h2", s).textContent.trim(); a.append(t); indice.append(a); }
  const ligas = new Map($$("a", indice).map(a => [a.hash.slice(1), a])), numeros = new Map([...ligas, ...(dentro ? pestanas.map(a => [a.hash.slice(1), a]) : [])].map(([k, a]) => { const n = document.createElement("b"); n.className = "documento-n"; n.hidden = true; a.append(n); return [k, n]; }));
  const alaVista = () => tema ? secciones.filter(s => temaDe(s) === tema) : secciones;
  const marca = s => { if (s === activa) return; activa = s; for (const [id, a] of ligas) { const si = id === s?.id; a.classList.toggle("aqui", si); if (si) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); } const a = s && ligas.get(s.id); if (a && lado.scrollHeight > lado.clientHeight + 2) { const r = a.getBoundingClientRect(), l = lado.getBoundingClientRect(); if (r.bottom > l.bottom || r.top < l.top) lado.scrollTop += r.bottom > l.bottom ? r.bottom - l.bottom + 8 : r.top - l.top - 8; } };
  // la activa es la última cuya orilla de arriba ya pasó el 28 % de la pantalla
  function lee() { pide = 0; if (fijada) { if (Math.abs(scrollY - fijada.y) < 3) return; fijada = null; } const L = alaVista(), y = innerHeight * .28; let s = L[0]; for (const x of L) if (x.getBoundingClientRect().top <= y) s = x; else break; marca(s); }
  let pide = 0; const pideLeer = () => { pide ||= requestAnimationFrame(lee); }; addEventListener("scroll", pideLeer, { passive: true }); addEventListener("resize", pideLeer);

  // ——— Pestañas
  const pinta = i => { pastilla?.style.setProperty("--tema", i); };
  function pon(t) { if (!t) return; tema = t; for (const x of temas) x.hidden = x !== t; const i = temas.indexOf(t); pestanas.forEach((a, j) => { a.setAttribute("aria-selected", String(i === j)); a.tabIndex = i === j ? 0 : -1; }); for (const [id, a] of ligas) a.hidden = temaDe(document.getElementById(id)) !== t; pinta(i); activa = null; }
  const cambio = async (t, luego) => { if (!t || t === tema) return luego?.(); if (quieto()) { pon(t); luego?.(); lee(); return; } pinta(temas.indexOf(t)); caja.classList.add("cambia"); await new Promise(r => setTimeout(r, 160)); pon(t); luego?.(); lee(); requestAnimationFrame(() => requestAnimationFrame(() => caja.classList.remove("cambia"))); };
  if (pestanas.length) {
    pastilla.style.setProperty("--temas", pestanas.length);
    if (dentro) { pastilla.setAttribute("role", "tablist"); pestanas.forEach(a => { const t = document.getElementById(a.hash.slice(1)); a.id ||= "ver-" + t.id; a.setAttribute("role", "tab"); a.setAttribute("aria-controls", t.id); t.setAttribute("role", "tabpanel"); t.setAttribute("aria-labelledby", a.id); });
      pastilla.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const a = pestanas[(temas.indexOf(tema) + d + pestanas.length) % pestanas.length]; a.focus(); a.click(); });
    } else {                                                               // pestañas que son otra página: la pastilla se desliza, el texto se va y se abre la otra
      const va = Math.max(0, pestanas.findIndex(a => a.getAttribute("aria-current") === "page")); pinta(va);
      pastilla.addEventListener("click", e => { const a = e.target.closest("a"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button || quieto()) return; e.preventDefault(); if (a.getAttribute("aria-current") === "page") return; pestanas.forEach(x => x.removeAttribute("aria-current")); a.setAttribute("aria-current", "page"); pinta(pestanas.indexOf(a)); caja.classList.add("se-va"); try { sessionStorage.setItem("imax-documento", "1"); } catch { /* sin memoria no pasa nada */ } setTimeout(() => { location.href = a.href; }, 260); });
      addEventListener("pageshow", e => { if (e.persisted) { caja.classList.remove("se-va"); pestanas.forEach((x, i) => { x[i === va ? "setAttribute" : "removeAttribute"]("aria-current", "page"); }); pinta(va); } });
      try { if (sessionStorage.getItem("imax-documento")) { sessionStorage.removeItem("imax-documento"); caja.classList.add("se-va"); requestAnimationFrame(() => requestAnimationFrame(() => caja.classList.remove("se-va"))); } } catch { /* igual */ }
    }
  }

  // ——— Llegar a una sección: el índice salta; una liga dentro del texto se desliza
  const alto = () => parseFloat(getComputedStyle(secciones[0]).scrollMarginTop) || 0;
  const llega = (s, { suave = false, anota = true } = {}) => cambio(temaDe(s), () => { const y = acota(s.getBoundingClientRect().top + scrollY - alto(), 0, document.documentElement.scrollHeight - innerHeight); marca(s); fijada = suave ? null : { y }; scrollTo({ top: y, behavior: suave && !quieto() ? "smooth" : "instant" }); if (anota) history.pushState(history.state, "", "#" + s.id); });
  caja.addEventListener("click", e => {
    const a = e.target.closest("a[href]"); if (!a || !a.hash || a.pathname !== location.pathname || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; const d = document.getElementById(decodeURIComponent(a.hash.slice(1))); if (!d) return; e.preventDefault();
    if (temas.includes(d)) return cambio(d, () => { history.pushState(history.state, "", a.hash); if (scrollY > 0) scrollTo({ top: 0, behavior: "instant" }); }); const s = d.closest("section[id]"); if (s) llega(s, { suave: !indice.contains(a) });
  });
  const deLaDireccion = () => { const id = decodeURIComponent(location.hash.slice(1) || llegada?.seccion || ""), d = id && document.getElementById(id); return d && texto.contains(d) ? d : null; };
  // al regresar a una sección de la otra pestaña, el navegador no la alcanza (seguía escondida): se llega desde aquí
  addEventListener("popstate", () => { const d = deLaDireccion(); if (!d) { if (temas.length) cambio(temas[0]); return; } if (temas.includes(d)) return cambio(d); const s = d.closest("section[id]"); if (s && temaDe(d) !== tema) llega(s, { anota: false }); });

  // ——— Buscador: desde dos letras, sin importar acentos ni mayúsculas, en todos los temas
  let hallados = [], voy = -1, pausa = 0;
  function limpia() { for (const m of $$("mark", texto)) { const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); } hallados = []; voy = -1; }
  function busca() {
    const q = sinAcentos(campo.value); limpia(); const activo = q.length > 1; caja.classList.toggle("buscando", activo); for (const n of numeros.values()) n.hidden = true; for (const a of ligas.values()) a.classList.remove("con"); if (!activo) { cuenta.textContent = ""; return; }
    for (const b of $$(BLOQUE, texto)) { if ($(BLOQUE, b)) continue; revisa(b, q); } for (const b of $$("li, td", texto)) if ($(BLOQUE, b)) revisa(b, q, true);
    hallados.sort((a, b) => a[0].compareDocumentPosition(b[0]) & 4 ? -1 : 1);
    const por = new Map(); for (const h of hallados) for (const id of [h[0].closest("section[id]")?.id, temaDe(h[0])?.id]) if (id) por.set(id, (por.get(id) || 0) + 1);
    for (const [id, n] of por) { ligas.get(id)?.classList.add("con"); const x = numeros.get(id); if (x) { x.hidden = false; x.textContent = n; } }
    const n = hallados.length; cuenta.textContent = !n ? "No aparece. Prueba otra palabra" : `Aparece ${n === 1 ? "1 vez" : n + " veces"}. ${matchMedia("(hover: none)").matches ? "Toca buscar en tu teclado" : "Enter"} ${n === 1 ? "y te lleva" : "y avanzas"}`;
  }
  // busca dentro de un bloque aunque la frase cruce negritas o ligas, y envuelve cada pedazo
  function revisa(b, q, sueltos) {
    const nodos = [], w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest("svg, script, style, mark") || (sueltos && n.parentElement.closest(BLOQUE) !== b) ? 2 : 1 }); let s = "", de = [], n; while ((n = w.nextNode())) { const l = llano(n.data.replace(/\s/g, " ")), k = nodos.push(n) - 1; s += l.s; for (const i of l.de) de.push([k, i]); }
    const cortes = []; for (let i = s.indexOf(q); i >= 0; i = s.indexOf(q, i + q.length)) cortes.push([i, i + q.length]);
    for (const [a, z] of cortes.reverse()) { const pedazos = []; for (let i = z - 1; i >= a;) { const [k, fin] = de[i]; let ini = fin, j = i; while (j >= a && de[j][0] === k) ini = de[j--][1]; const nodo = nodos[k], r = document.createRange(); let f = fin + 1; while (/\p{M}/u.test(nodo.data[f] || "")) f++; r.setStart(nodo, ini); r.setEnd(nodo, f); const m = document.createElement("mark"); r.surroundContents(m); pedazos.unshift(m); i = j; } hallados.push(pedazos); }
  }
  function sigue(d) {
    if (!hallados.length) return; hallados[voy]?.forEach(m => m.classList.remove("este")); voy = (voy < 0 && d < 0 ? hallados.length - 1 : voy + d + hallados.length) % hallados.length; const h = hallados[voy]; h.forEach(m => m.classList.add("este")); cuenta.textContent = `${voy + 1} de ${hallados.length}`;
    const t = temaDe(h[0]), ir = () => scrollTo({ top: Math.max(0, h[0].getBoundingClientRect().top + scrollY - innerHeight * .35), behavior: quieto() ? "instant" : "smooth" }); fijada = null; cambio(t && t !== tema ? t : tema, ir);
  }
  campo.addEventListener("input", () => { clearTimeout(pausa); pausa = setTimeout(busca, 90); });
  campo.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); clearTimeout(pausa); if (!hallados.length && campo.value) busca(); sigue(e.shiftKey ? -1 : 1); } else if (e.key === "Escape" && campo.value) { e.preventDefault(); campo.value = ""; busca(); } });

  // ——— Al abrir: el tema de la dirección (…/glosario/#anden abre su pestaña y llega al término)
  const d = deLaDireccion(); if (temas.length) pon(temas.includes(d) ? d : temaDe(d) || temas[0]); else marca(null);
  if (d && !temas.includes(d) && !llegada?.seccion) { const s = d.closest("section[id]") || d, ir = () => llega(s, { anota: false }); ir(); document.fonts?.ready.then(() => { if (fijada) ir(); }); } else lee();
  requestAnimationFrame(() => requestAnimationFrame(() => pastilla?.classList.add("listo")));
  return { llega, busca: t => { campo.value = t; busca(); } };
}
