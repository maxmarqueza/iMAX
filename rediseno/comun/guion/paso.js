// De una página a otra, sin corte: la imagen de la página a la que vas cubre la pantalla y la siguiente abre ya con ella puesta.
import { $, $$, raiz, quieto, espera, siguiente, carga, foco } from "./utiles.js";
import { barra, barraLista, cierra, ponEscena, enciendeEscena, laEscena } from "./barra.js";
import { irA } from "./rueda.js";
const LLAVE = "imax-paso", igual = (a, b) => a.replace(/index\.html$/, "") === b.replace(/index\.html$/, "");
const baja = s => { const y = s.getBoundingClientRect().top + scrollY - Math.max(96, parseFloat(getComputedStyle(s).scrollMarginTop) || 0); return irA(y, Math.min(1500, Math.max(600, 450 + Math.abs(y - scrollY) * .375))); };   // más lejos, más despacio
let yendo = false; const traidas = new Map();
const trae = ruta => { if (!traidas.has(ruta)) traidas.set(ruta, fetch(ruta, { credentials: "same-origin" }).then(r => r.ok ? r.text() : "").catch(() => "")); return traidas.get(ruta); };  // la siguiente página ya viene en camino
// y desde el clic, también su foto principal (la que lleva fetchpriority="high"), en la medida que le toca a esta pantalla
const adelanta = ruta => trae(ruta).then(t => { const i = t && new DOMParser().parseFromString(t, "text/html").querySelector('main img[fetchpriority="high"]'); if (!i) return; const s = [...(i.closest("picture")?.querySelectorAll("source") || [])].find(x => !x.media || matchMedia(x.media).matches), src = (s?.getAttribute("srcset") || i.getAttribute("src") || "").trim().split(/[\s,]/)[0]; if (src) { const n = new Image(); n.fetchPriority = "high"; n.src = new URL(src, new URL(ruta, location.href)).href; } }).catch(() => {});
// en el celular y la tableta de pie, cada paisaje tiene su propia toma: es la que trae puesta la página a la que vas (las mismas medidas que comun/servicio/fondo.html)
// las fotos grandes de industrias tienen una versión ligera para el celular: la página la pide con <source media="(max-width: 640px) and (orientation: portrait)" srcset="…/heroe-ch.webp">
const deLado = /\/paisajes\/(renta|venta|construccion|parques)\.webp$/, deIndustria = /\/industrias\/[\w-]+\/heroe\.webp$/, enCel = () => matchMedia("(max-width: 640px) and (orientation: portrait)").matches, ligera = src => deIndustria.test(src || "") && enCel() ? src.replace(".webp", "-ch.webp") : src;
const vertical = d => { if (deIndustria.test(d?.imagen || "")) return { ...d, imagen: ligera(d.imagen) }; const toma = !deLado.test(d?.imagen || "") ? "" : enCel() ? "-alto" : matchMedia("(max-width: 900px) and (orientation: portrait)").matches ? "-tab" : ""; return toma ? { ...d, imagen: d.imagen.replace(".webp", toma + ".webp"), foco: "50% 0%", alto: "100lvh" } : d; };
const grande = () => { const d = document.createElement("div"); d.style.cssText = "position:fixed;top:0;height:100lvh;visibility:hidden"; document.body.append(d); const h = d.offsetHeight; d.remove(); return h || innerHeight; };   // el alto de la pantalla sin la barra del navegador: así de grande va el paisaje en la página, y así lo trae la cortina
const inicio = () => { const r = innerWidth / innerHeight, m = $("meta[name=imax-inicio]")?.content || "/recursos/paisajes/inicio.webp", d = r <= .8 ? { imagen: m.replace(".webp", "-alto.webp"), foco: innerWidth <= 640 ? "50% 25%" : "50% 50%" } : { imagen: m, foco: r <= 1.1 ? "72% 50%" : innerHeight <= 430 && r > 1 ? "50% 75%" : innerHeight <= 500 ? "50% 10%" : "50% 50%" }; return innerWidth <= 900 ? { ...d, alto: "100lvh" } : d; };   // los mismos encuadres que paginas/inicio/portada.css
const escenaDe = ruta => { const a = $$(".panel-liga[data-escena]").find(x => igual(new URL(x.href).pathname, ruta)); return a ? { imagen: a.dataset.escena, foco: a.dataset.foco || "center 75%" } : null; };
const conQue = (a, url) => vertical(a.dataset.escena ? { imagen: a.dataset.escena, foco: a.dataset.foco } : igual(url.pathname, "/") ? inicio() : escenaDe(url.pathname));   // la foto con la que sube la cortina de cada liga

// la muestra chiquita con la que abre la página siguiente se prepara antes del clic; si no dio tiempo, cuando la cortina ya llenó la pantalla, para no trabar su arranque
const hechas = new Map(), cual = d => [d.imagen, d.foco, d.alto, innerWidth, innerHeight].join();
function chica(img, d) { const k = cual(d); if (!hechas.has(k)) hechas.set(k, (() => { try { const w = 192, h = Math.max(1, Math.round(w * (d.alto ? grande() : innerHeight) / innerWidth)), c = document.createElement("canvas"); c.width = w; c.height = h; const k = Math.max(w / img.naturalWidth, h / img.naturalHeight), a = img.naturalWidth * k, b = img.naturalHeight * k, p = foco(d.foco); c.getContext("2d").drawImage(img, (w - a) * p[0], (h - b) * p[1], a, b); return c.toDataURL("image/jpeg", .72); } catch { return ""; } })()); return hechas.get(k); }
async function guarda(url, d = {}, libre = 610) { const g = { ...d, a: url.pathname, t: Date.now(), seccion: url.hash.slice(1) || undefined }, t0 = performance.now(); try { sessionStorage.setItem(LLAVE, JSON.stringify(g)); if (d.imagen) { const img = await carga(d.imagen); if (!hechas.has(cual(d))) await espera(Math.max(0, libre - (performance.now() - t0))); g.chica = chica(img, d); sessionStorage.setItem(LLAVE, JSON.stringify(g)); } } catch { /* sigue igual, sin imagen */ } }
function ve(url, ms, listo) { const ruta = url.pathname + url.search; adelanta(ruta); const fin = Promise.all([trae(ruta), listo?.catch(() => {})]); let ya = false; const sal = () => { if (!ya) { ya = true; location.href = ruta; } }; /* la sección viaja aparte y se llega a ella bajando */ setTimeout(() => { fin.then(sal); setTimeout(sal, 1500); }, ms); }

// cortina que sube desde abajo, con la foto de la página que sigue o con el papel
export async function cortina(url, d) {
  if (yendo) return; yendo = true; const p = document.createElement("div"), i = document.createElement("i"), g = guarda(url, d || {}); p.className = "paso"; p.append(i);
  raiz.classList.add("se-va");   // desde el clic se desvanece la barra, y en el celular el menú abierto con ella: la cortina sube sobre la página en la que estabas
  if (d?.imagen) { i.style.backgroundColor = "var(--cielo)"; i.style.backgroundPosition = d.foco || "center 75%"; if (d.alto) i.style.height = d.alto; await Promise.race([carga(d.imagen).then(() => { i.style.backgroundImage = `url("${d.imagen}")`; }).catch(() => {}), espera(40)]); /* arranca con el clic: si la foto todavía no llega, entra sobre el azul mientras la orilla apenas asoma */ }
  document.body.append(p); void p.offsetWidth; p.classList.add("sube"); setTimeout(() => raiz.classList.add(d?.imagen ? "va-escena" : "va-papel"), 420); setTimeout(cierra, 560); ve(url, 770, g);
}
// copia de un texto con su letra ya resuelta, para que no cambie al salir de su tarjeta
const LETRA = ["display", "font", "letterSpacing", "lineHeight", "color", "textAlign", "textTransform", "textShadow", "gap", "padding", "flexDirection", "alignItems", "justifyContent"];
function copia(el) { const c = el.cloneNode(true), a = [el, ...el.querySelectorAll("*")], b = [c, ...c.querySelectorAll("*")]; a.forEach((x, i) => { const e = getComputedStyle(x); for (const k of LETRA) b[i].style[k] = e[k]; }); return c; }
const laFoto = a => a.hasAttribute("data-crece") && ($("[data-crece-foto].ve", a) || $("[data-crece-foto]", a) || $("img", a)), deTarjeta = img => ({ imagen: new URL(ligera(img.dataset.grande) || img.currentSrc || img.src, location.href).pathname, foco: getComputedStyle(img).objectPosition });
// la foto de una tarjeta crece hasta llenar la pantalla
export function crece(url, tarjeta, img, encima) {
  if (yendo) return; yendo = true; const caja = img.closest("[data-marco]") || img.parentElement, r = caja.getBoundingClientRect(), e = getComputedStyle(img), n = document.createElement("div"), f = new Image(); n.className = "paso-foto"; n.setAttribute("aria-hidden", "true");
  n.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(caja).borderRadius}`; f.alt = ""; f.decoding = "sync"; f.src = img.currentSrc || img.src; f.style.objectPosition = e.objectPosition; f.style.scale = e.scale; n.append(f); if (encima) { const c = copia(encima), q = encima.getBoundingClientRect(), w = document.createElement("div"); w.className = "paso-encima"; c.style.cssText += `;position:absolute;inset:auto;left:${q.left - r.left}px;top:${q.top - r.top}px;width:${q.width}px;margin:0`; w.append(c); n.append(w); }
  const g = guarda(url, deTarjeta(img), 700); raiz.classList.add("se-va"); document.body.append(n); void n.offsetWidth; n.classList.add("crece"); n.style.cssText = "left:0;top:0;width:100vw;height:100dvh;border-radius:0"; setTimeout(() => raiz.classList.add("va-escena"), 300); ve(url, 700, g);
}

/* Al llegar: la foto que venía a pantalla completa se encoge hasta su lugar en la página.
   La página lo pide poniendo data-recibe en el marco de su foto principal (o llamando recibe(marco)). */
export const llegada = window.__llega || null;
let avisa; export const pasoListo = new Promise(r => { avisa = r; });     // cuando ya se puede empezar a mover lo de la página
export async function recibe(marco, { pausa = 220, dura = 950 } = {}) {
  if (!raiz.classList.contains("llega") || !marco) return fin(); const d = llegada; await Promise.all([espera(pausa), Promise.race([carga(d.imagen).catch(() => {}), espera(1200)]), siguiente()]); avisa();
  const r = marco.getBoundingClientRect(), n = document.createElement("div"), rad = getComputedStyle(marco).borderRadius; n.className = "paso-llega"; n.style.cssText = `left:0;top:0;width:100vw;height:100dvh;background-image:url("${d.imagen}");background-position:${d.foco || "center"};transition-duration:${dura}ms`; document.body.append(n); void n.offsetWidth; raiz.classList.add("llega-lista");
  n.style.left = r.left + "px"; n.style.top = r.top + "px"; n.style.width = r.width + "px"; n.style.height = r.height + "px"; n.style.borderRadius = rad; const f = getComputedStyle(marco.querySelector("img") || marco).objectPosition; if (f) n.style.backgroundPosition = f;
  await espera(dura + 20); raiz.classList.remove("llega", "llega-lista"); await siguiente(); n.remove(); fin();
}
function fin() { avisa(); raiz.classList.remove("llega", "llega-lista"); if (!document.body.hasAttribute("data-barra-espera")) siguiente().then(barraLista); if (llegada?.seccion) setTimeout(() => { const s = document.getElementById(llegada.seccion); if (s && scrollY < 5) baja(s).then(() => history.replaceState(history.state, "", "#" + llegada.seccion)); }, 450); }

export function inicia() {
  history.scrollRestoration = "auto";
  // desde que el cursor o el dedo tocan una liga ya vienen en camino la página y la foto con la que sube la cortina
  const pronto = e => { const a = e.target.closest?.("a[href]"); if (!a || a.origin !== location.origin || igual(a.pathname, location.pathname) || /\.\w+$/.test(a.pathname)) return; if (!a.hash) trae(a.pathname); if (navigator.connection?.saveData || quieto() || a.hasAttribute("data-directo")) return; const f = laFoto(a), d = f ? f.naturalWidth && deTarjeta(f) : conQue(a, new URL(a.href)); if (d?.imagen && !hechas.has(cual(d))) carga(d.imagen).then(i => (window.requestIdleCallback || setTimeout)(() => chica(i, d))).catch(() => {}); };
  addEventListener("pointerover", pronto, { passive: true }); addEventListener("pointerdown", pronto, { passive: true });
  if (!navigator.connection?.saveData) for (const b of $$("#panel button[data-abre]")) b.addEventListener("click", () => $$(".panel-liga[data-escena]:not([aria-current])", document.getElementById("grupo-" + b.dataset.abre)).forEach(a => fetch(vertical({ imagen: a.dataset.escena }).imagen, { priority: "low" }).catch(() => {})), { once: true });   // en el celular, al abrir un grupo del menú ya vienen en camino las imágenes de sus páginas (solo las de ese grupo)
  document.addEventListener("click", e => {
    const a = e.target.closest?.("a[href]"); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button || a.target === "_blank" || a.hasAttribute("download") || a.hasAttribute("data-contacto") || a.hasAttribute("data-directo") || a.origin !== location.origin || /^(mailto|tel|javascript):/i.test(a.getAttribute("href"))) return;
    const url = new URL(a.href); if (igual(url.pathname, location.pathname)) { if (url.hash) { const s = document.getElementById(url.hash.slice(1)); if (!s) return; e.preventDefault(); baja(s); history.pushState(null, "", url.hash); } else { e.preventDefault(); irA(0, 700); } cierra(); return; }
    if (raiz.classList.contains("se-va")) return e.preventDefault(); if (quieto()) return; e.preventDefault();
    if (a.matches(".panel-liga[data-escena]") && matchMedia("(min-width: 1024px)").matches) { yendo = true; const d = { imagen: a.dataset.escena, foco: a.dataset.foco || "center 75%" }, g = guarda(url, d, 500); ponEscena(d.imagen, d.foco, !laEscena().classList.contains("puesta")); enciendeEscena(true); laEscena().classList.add("se-va"); barra.classList.add("se-va"); raiz.classList.add("va-escena", "se-va"); cierra(); return ve(url, 520, g); }
    const foto = laFoto(a); if (foto?.naturalWidth) return crece(url, a, foto, $("[data-crece-texto]", a));
    cortina(url, conQue(a, url));
  });
  addEventListener("pageshow", e => { if (!e.persisted) return; yendo = false; $$(".paso, .paso-foto, .paso-llega").forEach(n => n.remove()); laEscena()?.classList.remove("puesta", "se-va"); barra.classList.remove("se-va", "con-escena"); raiz.classList.remove("se-va", "va-escena", "va-papel", "llega", "barra-espera"); });
  const m = $("[data-recibe]"); if (raiz.classList.contains("llega")) { if (m) recibe(m); else if (!document.body.hasAttribute("data-llega-propio")) Promise.race([carga(llegada.imagen).catch(() => {}), espera(1200)]).then(() => espera(120)).then(async () => { avisa(); raiz.classList.add("suelta"); await espera(360); raiz.classList.remove("suelta"); fin(); }); } else fin();
}
