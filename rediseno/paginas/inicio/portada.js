// La portada: puntitos que dibujan el paisaje, la nave que se arma con el scroll, frase palabra por palabra, onda y estela sobre el cielo, y la hoja que sube encima.
import { $, $$, raiz, quieto, fino, acota, suave, tramo, mezcla, cuadro, espera, copiable, foco } from "../../comun/guion/utiles.js";
import { irA, detente, alRodar } from "../../comun/guion/rueda.js";
import { estela, trama } from "../../comun/guion/estela.js";
import { barraLista } from "../../comun/guion/barra.js";
import { pasoListo, llegada } from "../../comun/guion/paso.js";
import { viva } from "./viva.js";
import cielos from "./cielos.json";

const por = $("#portada"), escena = $(".portada-escena", por), medio = $(".portada-medio", por), foto = $("#portada-foto"), film = $("#vuelo"), fin = $("#portada-fin"), suelo = $(".portada-suelo", por), grano = $(".portada-grano", por), texto = $(".portada-texto", por), baja = $(".portada-baja", por), caja = $(".portada-frase", por), frase = $("#frase"), hoja = $("#hoja"), clase = raiz.classList;
const CPS = 48, CUADROS = 480;                                            // el video completo
const ARMA = 1, DICHA = 1.2, FIN = 1.9, CORTE = .72;                      // en cuántas pantallas de scroll se arma la nave; luego, en veces de eso: cuándo queda completa la frase y hasta dónde llega el video. CORTE: la parte del video que es el armado (la misma que en herramientas/dibujo/portada.h)
const cinta = v => v <= 1 ? v * CORTE : CORTE + (v - 1) / (FIN - 1) * (1 - CORTE);   // el video guarda más cuadros para el final, donde la cámara casi se detiene
const calma = quieto(), alto = matchMedia("(max-aspect-ratio: 4/5)"), chico = matchMedia("(max-width: 900px)");

/* ——— Medidas ——— */
let arriba = 0, pantalla = innerHeight; const regla = Object.assign(document.createElement("i"), { ariaHidden: "true" }); regla.style.cssText = "position:absolute;visibility:hidden;width:0;height:100svh"; por.append(regla);
function mide() { arriba = por.offsetTop; pantalla = regla.offsetHeight || innerHeight; const h = escena.clientHeight, H = escena.clientWidth * cielos.ancho.alto / cielos.ancho.ancho; y0 = foco(getComputedStyle(foto).objectPosition)[1]; y1 = alto.matches || H < h + 2 ? y0 : acota((.935 * H - h) / (H - h), Math.max(y0, .5), 1); acomoda(); }
/* en ventanas muy anchas o muy bajas el video se recorta de arriba y de abajo: la ventana va bajando para que la nave terminada se vea entera */
let y0 = .5, y1 = .5; const encuadre = v => y1 - y0 < .004 ? "" : `50% ${(mezcla(y0, y1, suave(tramo(v, .4, 1.1))) * 100).toFixed(2)}%`;
export const parada = () => arriba + pantalla * ARMA * DICHA + 4;          // aquí la frase ya está completa
/* la frase queda al centro del cielo que dejan libre la barra y las lomas */
function acomoda() {
  const h = escena.clientHeight, w = escena.clientWidth, t = cielos[alto.matches ? "alto" : "ancho"], v = film.videoWidth || t.ancho, a = film.videoHeight || t.alto, k = Math.max(w / v, h / a), y = (h - a * k) * y1 + t.horizonte * a * k, f = frase.offsetHeight, techo = 68, aire = acota(h * .04, 24, 32), min = techo + f / 2, max = y - aire - f / 2, c = min > max ? (techo + y - aire) / 2 : acota((techo + y) / 2, min, max);
  caja.style.setProperty("--frase-arriba", Math.max(0, Math.round(2 * c - h)) + "px"); caja.style.setProperty("--frase-abajo", Math.max(0, Math.round(h - 2 * c)) + "px");
}

/* ——— El video del vuelo: se trae completo y el scroll lo recorre cuadro por cuadro ——— */
let lista = false, frenado = false, trayendo = false, dura = CUADROS / CPS, meta = 0, otra = false;
const hevc = !!film.canPlayType && film.canPlayType('video/mp4; codecs="hvc1.1.6.L150.B0"') !== "";
const ruta = () => { const n = alto.matches ? "alto" : "ancho"; return (hevc && film.dataset[n + "Hevc"]) || film.dataset[n]; };
const busca = t => { if (lista && !film.seeking && Math.abs(film.currentTime - t) > 1 / (CPS * 2)) film.currentTime = t; };
const GESTOS = ["touchend", "click", "keydown"];
function destraba() { film.play()?.then(() => { film.pause(); frenado = false; busca(meta); GESTOS.forEach(g => removeEventListener(g, destraba, true)); }, () => {}); }   // un teléfono en ahorro de batería pide un toque antes de mover un video
async function trae() {
  if (trayendo || calma) return; trayendo = true; const r = ruta(), vieja = film.src;
  try {
    const f = await fetch(r, { priority: "low" }); if (!f.ok) throw new Error(f.status); const url = URL.createObjectURL(await f.blob()); film.preload = "auto"; film.src = url; if (vieja.startsWith("blob:")) URL.revokeObjectURL(vieja);
    if (film.readyState < 2) await new Promise((ok, mal) => { film.addEventListener("loadeddata", ok, { once: true }); film.addEventListener("error", mal, { once: true }); film.load(); });
    dura = film.duration || dura; film.play()?.then(() => { film.pause(); busca(meta); }, e => { if (e?.name === "NotAllowedError" && !frenado) { frenado = true; GESTOS.forEach(g => addEventListener(g, destraba, true)); } }); film.pause(); film.currentTime = .001; lista = true; film.classList.add("lista"); trayendo = false; acomoda(); if (r !== ruta()) trae();
  } catch { trayendo = false; if (!otra) { otra = true; setTimeout(() => lista || trae(), 4000); } else if (!film.src) derecho(r); }
}
function derecho(r) { film.preload = "auto"; film.src = r; film.addEventListener("loadeddata", () => { dura = film.duration || dura; lista = true; film.classList.add("lista"); acomoda(); }, { once: true }); film.load(); }   // si no se deja traer completo, se pide como cualquier video
alto.addEventListener("change", () => { lista = false; film.classList.remove("lista"); mide(); if (film.src) trae(); });
const revisa = () => { if (lista && !trayendo && !document.hidden && (film.error || (film.readyState < 2 && !film.seeking))) { lista = false; trae(); } };   // al volver a la pestaña algunos teléfonos sueltan el video
document.addEventListener("visibilitychange", revisa); addEventListener("pageshow", e => e.persisted && revisa());

/* ——— La foto fija es el primer cuadro en grande: se cambia por el video apenas empieza el scroll, y regresa arriba ——— */
let ve = 1, modo = "foto", t0 = 0, tv = 0;
function cambia(t, p) {
  if (!lista || frenado) { ve = 1; modo = "foto"; return; } const arribita = p <= .001;
  if (!arribita && (modo === "foto" || modo === "vuelve")) { modo = "sale"; t0 = t - (1 - ve) * 140; }
  if (arribita && modo === "vuelo") { modo = "vuelve"; t0 = t; tv = 0; }
  if (modo === "sale") { ve = 1 - tramo(t, t0, t0 + 140); if (ve <= 0) modo = "vuelo"; }
  else if (modo === "vuelve") { if (!tv && ((!film.seeking && film.currentTime < .05) || t - t0 > 300)) tv = t; ve = tv ? tramo(t, tv, tv + 200) : 0; if (ve >= 1) modo = "foto"; }
}

/* ——— La frase ——— */
const palabras = [];
(function parte(n) { for (const h of [...n.childNodes]) if (h.nodeType === 3) { const f = document.createDocumentFragment(); for (const x of h.data.split(/(\s+)/)) { if (!x) continue; if (/^\s+$/.test(x)) { f.append(" "); continue; } const i = document.createElement("i"); i.textContent = x; palabras.push(i); f.append(i); } h.replaceWith(f); } else parte(h); })(frase);
$$("b", frase).forEach((b, k) => b.style.setProperty("--k", k)); frase.classList.add("partida");
let dicho = -1, completa = false;
function dice(w) {
  if (w === dicho) return; const n = palabras.length, V = 7;              // siete palabras a la vez, cada una de borrosa y chica a nítida
  for (let k = 0; k < n; k++) { const a = calma ? w : acota((w * (n + V) - k) / V), e = 1 - (1 - a) ** 3, s = palabras[k].style; s.opacity = e.toFixed(3); if (a <= 0 || a >= 1) s.transform = s.filter = s.textShadow = ""; else { s.transform = `translate3d(0,${((1 - e) * .6).toFixed(3)}em,0) scale(${(.94 + e * .06).toFixed(3)})`; s.filter = `blur(${((1 - e) * 24).toFixed(1)}px)`; s.textShadow = `0 0 .45em rgb(255 255 255 / ${(Math.sin(Math.PI * a) * .28).toFixed(3)})`; } }
  if (w >= 1 && !completa) { completa = true; rastro.ola(); } if (w < .4) completa = false; frase.classList.toggle("completa", w >= 1); dicho = w;
}

/* ——— Un cuadro ——— */
const pon = (el, k, v) => { const m = el.__p ||= {}; if (m[k] !== v) el.style[k] = m[k] = v; };
let ahora = 0, dormida = false, sinVideo = 0, anda = false, finListo = false;
const pideFin = () => { if (fin.hasAttribute("src")) return; const s = fin.previousElementSibling; s.srcset = s.dataset.srcset; fin.addEventListener("load", () => { finListo = true; }); fin.src = fin.dataset.src; };   // la nave terminada, en foto: solo si el video no llega o se pidió menos movimiento
const avanzado = () => acota((scrollY - arriba) / (pantalla * ARMA), 0, FIN);
function mueve(t, dt) {
  const v = avanzado(); ahora = v; if (anda !== v > .035) por.classList.toggle("anda", anda = !anda); cambia(t, acota((scrollY - arriba) / (por.offsetHeight - pantalla))); pon(film, "objectPosition", encuadre(v)); pon(fin, "objectPosition", encuadre(FIN)); meta = modo === "foto" || modo === "vuelve" ? 0 : Math.min(cinta(v) * dura, dura - .001); busca(meta);
  const s = suave(tramo(v, 0, .2)); pon(texto, "opacity", (1 - s).toFixed(3)); pon(texto, "translate", `0 ${(-s * 70).toFixed(1)}px`); pon(texto, "pointerEvents", s > .6 ? "none" : ""); pon(texto, "visibility", s >= 1 ? "hidden" : ""); pon(suelo, "opacity", (1 - s).toFixed(3));
  const video = lista && !frenado && !calma; if (!video && (calma || v > .02)) pideFin(); sinVideo = acota(sinVideo + (!video && finListo && v > .3 ? 1 : -1) * dt / 260); const f = sinVideo * suave(tramo(v, .38, .64));   // si el video todavía no llega, la foto de la nave terminada hace su lugar
  pon(foto, "opacity", (ve * (1 - f)).toFixed(3)); if (grano) pon(grano, "opacity", (.06 + (1 - ve) * .1).toFixed(3)); pon(fin, "opacity", (video ? f : +(f > 0)).toFixed(3));
  dice(calma ? +(v > .75) : tramo(v, .97, DICHA)); pon(baja, "opacity", (suave(tramo(v, 1.18, 1.24)) * (1 - suave(tramo(v, 1.27, 1.33))) * .85).toFixed(3));
  nubes?.(t, foto.style.opacity === "" ? 1 : +foto.style.opacity, v);
  if (scrollY > arriba + por.offsetHeight + pantalla * .3) { dormida = true; return false; }
}
const despierta = () => { if (dormida && scrollY < arriba + por.offsetHeight + pantalla * .3) { dormida = false; cuadro(mueve); } };
addEventListener("scroll", despierta, { passive: true }); addEventListener("resize", () => { mide(); despierta(); });

/* ——— Dónde hay cielo: ahí deja su estela el cursor y por ahí corre la onda ——— */
const muestra = document.createElement("canvas"), lee = muestra.getContext("2d", { willReadFrequently: true }), vistos = new Map(); let celda = null, marco = null, cw = 128, ch = 80, cual = "";
function miraCielo() {
  const r = marco ||= medio.getBoundingClientRect(); if (!lista || !film.videoWidth || !r.width) return null; const n = Math.floor(film.currentTime * CPS + .001), id = `${n}:${Math.round(r.width)}x${Math.round(r.height)}`; if (id === cual) return celda; cual = id; cw = 128; ch = Math.max(1, Math.round(128 * r.height / r.width)); if (vistos.has(id)) return celda = vistos.get(id);
  try { const a = film.videoWidth, b = film.videoHeight, sw = Math.min(a, b * r.width / r.height), sh = Math.min(b, a * r.height / r.width); if (muestra.width !== cw || muestra.height !== ch) { muestra.width = cw; muestra.height = ch; } const [fx, fy] = foco(getComputedStyle(film).objectPosition); lee.drawImage(film, (a - sw) * fx, (b - sh) * fy, sw, sh, 0, 0, cw, ch); const d = lee.getImageData(0, 0, cw, ch).data; celda = new Uint8Array(cw * ch); for (let x = 0; x < cw; x++) for (let i = x, tierra = false; i < celda.length; i += cw) { const R = d[i * 4], G = d[i * 4 + 1], B = d[i * 4 + 2]; tierra ||= G >= B; celda[i] = +(!tierra && B > 100 && B > R + 45 && B > G + 15); } vistos.set(id, celda); } catch { celda = null; }
  return celda;
}
addEventListener("scroll", () => { marco = null; }, { passive: true }); addEventListener("resize", () => { marco = null; vistos.clear(); cual = ""; });
const cabeAbajo = (x, y) => { const c = calma ? null : miraCielo(); if (!c) return 0; const r = marco ||= medio.getBoundingClientRect(), i = acota(Math.round((x - r.left) / r.width * cw - .5), 0, cw - 1), j = acota(Math.round((y - r.top) / r.height * ch - .5), 0, ch - 1); return c[j * cw + i]; };
const perfil = { ancho: null, alto: null };                               // en cada columna de la foto fija, hasta dónde baja el cielo libre: las lomas o lo que está en obra
for (const k in perfil) perfil[k] = cielos[k].cosas || cielos[k].perfil;
const cabeArriba = (x, y) => { if (scrollY > 8 || !foto.naturalWidth) return 0; const r = foto.getBoundingClientRect(), k = Math.max(r.width / foto.naturalWidth, r.height / foto.naturalHeight), [fx, fy] = foco(getComputedStyle(foto).objectPosition), u = (x - r.left - (r.width - foto.naturalWidth * k) * fx) / (foto.naturalWidth * k), v = (y - r.top - (r.height - foto.naturalHeight * k) * fy) / (foto.naturalHeight * k), p = perfil[alto.matches ? "alto" : "ancho"]; return u < 0 || u > 1 ? 0 : +(v < p[Math.min(p.length - 1, Math.floor(u * p.length))]); };
const rastro = estela($("#portada-estela"), { activa: () => !clase.contains("puntos") && (ahora > .97 || ahora < .02), cabe: (x, y) => ahora > .97 ? cabeAbajo(x, y) : cabeArriba(x, y) });

/* ——— La foto fija se mueve apenas, en contra del cursor ——— */
if (fino() && !calma) {
  let mx = 0, my = 0, x = 0, y = 0, corre = false; const LX = 14, LY = 8, capas = [foto, $(".portada-viva", por)];
  const deriva = () => { const k = scrollY > 8 ? 0 : 1, a = mx * k, b = my * k; x += (a - x) * .06; y += (b - y) * .06; const fin = Math.abs(a - x) < .002 && Math.abs(b - y) < .002; if (fin) { x = a; y = b; } const tr = `${(-x * LX).toFixed(2)}px ${(-y * LY).toFixed(2)}px`, es = (1 + 2 * Math.abs(x) * LX / innerWidth + 2 * Math.abs(y) * LY / innerHeight).toFixed(5); for (const c of capas) { c.style.translate = tr; c.style.scale = es; } if (fin) { corre = false; return false; } }, va = () => { if (!corre) { corre = true; cuadro(deriva); } };
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; va(); }, { passive: true }); raiz.addEventListener("pointerleave", () => { mx = my = 0; va(); }); addEventListener("scroll", () => { if (x || y) va(); }, { passive: true });
}

/* ——— La tira: corre sola, se apura con el scroll y cambia de lado con él ——— */
const tira = $(".tira", por), via = $(".tira-via", por), juego = $(".tira-juego", via);
{ const mas = () => { while (via.children.length < 2 || via.scrollWidth - juego.offsetWidth < innerWidth) { const c = juego.cloneNode(true); c.setAttribute("aria-hidden", "true"); via.append(c); if (via.children.length > 8) break; } }; mas(); addEventListener("resize", mas); }
if (!calma) {
  tira.classList.add("espera"); const PASO = 22; let x = 0, v = -PASO, lado = -1, y0 = scrollY, extra = 0, encima = false, corre = false, visible = false; via.addEventListener("pointerover", e => { if (e.target.closest("li")) encima = true; }); via.addEventListener("pointerout", e => { if (!e.relatedTarget?.closest?.(".tira-via li")) encima = false; });
  const anda = (t, dt) => { if (!visible) { corre = false; return false; } const s = Math.min(.05, dt / 1000), d = scrollY - y0, w = juego.offsetWidth; y0 = scrollY; if (d > .5) lado = -1; else if (d < -.5) lado = 1; extra += (Math.min(Math.abs(d) / Math.max(s, .001) * .05, 120) - extra) * .06; v += ((encima ? 0 : lado * (PASO + extra)) - v) * (encima ? .12 : .04); x += v * s; if (x <= -w) x += w; else if (x > 0) x -= w; via.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`; };
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible && !corre) { corre = true; y0 = scrollY; cuadro(anda); } }).observe(tira);
}
async function entraTira() {
  await espera(700); $(".portada-tira", por).classList.add("ya"); if (calma) return; const v = $$("li", tira).map(l => [l.getBoundingClientRect(), l]).filter(([r]) => r.right > 0 && r.left < innerWidth).sort((a, b) => a[0].left - b[0].left); v.forEach(([, l], i) => { l.style.transitionDelay = `${.15 + i * .1}s`; });
  tira.classList.add("entra"); void tira.offsetWidth; tira.classList.remove("espera"); await espera(2600); tira.classList.remove("entra"); $$("li", tira).forEach(l => { l.style.transitionDelay = ""; });
}

/* ——— «Cómo trabajamos»: baja solo, la nave se arma a paso parejo y se detiene con la frase completa; cualquier gesto lo suelta ——— */
$(".portada-flecha", por).append($(".portada-flecha svg", por).cloneNode(true));
$(".portada-mas", por).addEventListener("click", async e => {
  e.preventDefault(); e.stopPropagation(); if (calma) return scrollTo(0, parada()); const suelta = () => detente(), G = ["wheel", "touchstart", "keydown"]; G.forEach(g => addEventListener(g, suelta, { capture: true, passive: true, once: true }));
  if (scrollY < 2) scrollTo(0, 2); const t = performance.now(); while (lista && !frenado && modo !== "vuelo" && performance.now() - t < 400) await espera(16);
  await irA(parada(), chico.matches ? 3200 : 4200, n => n < .12 ? 5.274 * n * n : n < .7 ? 1.2658 * (n - .06) : 1 - 2.1097 * (1 - n) ** 2); G.forEach(g => removeEventListener(g, suelta, { capture: true }));
});

/* ——— Un empujón fuerte de la rueda no se salta la frase: se detiene cuando está completa y sigue con el siguiente empujón ——— */
{ let ultimo = -1e9, inicio = 0, G = [], para = false, cuando = 0, desde = 0;
  const ritmo = (a, b, t) => { let s = 0, i = 0, f = 0; for (let k = G.length - 1; k >= 0; k--) { const d = t - G[k][0]; if (d >= b) break; if (d >= a) { s += G[k][1]; i ||= G[k][0]; f = G[k][0] - G[k][2]; } } return i > f ? s / (i - f) * 1000 : 0; };
  alRodar((d, y, e) => {
    const t = e.timeStamp; let h = t - ultimo; if (h > (para ? 300 : 180)) { h = 16; inicio = y; para = false; G = []; } ultimo = t; G.push([t, Math.abs(d), acota(h, 4, 100)]); while (t - G[0][0] > 600) G.shift(); const p = parada();
    if (para) { const otro = t - cuando > 450 && ritmo(0, 200, t) > 270 && ritmo(0, 200, t) > .9 * ritmo(300, 500, t); desde = otro ? desde || t : 0; if (d < 0 || (otro && t - desde >= 60)) { para = false; inicio = y; return d; } return 0; }
    if (d > 0 && inicio < p - pantalla * .05 && y < p && y + d > p && ritmo(0, 150, t) > 1.3 * pantalla) { para = true; cuando = t; desde = 0; return p - y; } return d;
  });
}

/* ——— La hoja: apenas más angosta mientras asoma ——— */
if (fino() && !calma && hoja) { let pide = 0, ult = ""; const f = () => { pide = 0; const t = hoja.offsetTop - scrollY, o = (1 - acota((innerHeight - t) / (innerHeight * .7))) ** 3, s = o > 5e-4 ? (1 - o * 2 * Math.min(40, innerWidth * .04) / innerWidth).toFixed(4) : ""; if (s !== ult) hoja.style.scale = ult = s; }, p = () => { pide ||= requestAnimationFrame(f); }; addEventListener("scroll", p, { passive: true }); addEventListener("resize", p); f(); }

/* ——— Granito sobre el cielo ——— */
if (!chico.matches) { const l = 256, c = document.createElement("canvas"); c.width = c.height = l; const g = c.getContext("2d"), d = g.createImageData(l, l); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 128 + ((Math.random() + Math.random() + Math.random()) / 3 - .5) * 150; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); grano.style.setProperty("--grano-cielo", `url(${c.toDataURL()})`); grano.style.setProperty("--grano-t", Math.round(l * 1.5 / Math.min(2, devicePixelRatio || 1)) + "px"); }

/* ——— La entrada ——— */
const boton = $(".portada-acciones > .boton", por), ancho = () => boton.style.setProperty("--ancho", boton.offsetWidth + "px");
function entra() { ancho(); clase.remove("previa"); barraLista(); entraTira(); }
function puntos() {                                                       // el azul se llena de puntos blancos donde el paisaje tiene luz; luego cada punto se vuelve color
  const w = escena.clientWidth, h = escena.clientHeight, L = 2, a = Math.ceil(w / L), b = Math.ceil(h / L), c = $(".portada-puntos", por); if (!w || !h) { clase.remove("puntos"); return entra(); } c.width = a; c.height = b;
  const g = c.getContext("2d"), o = document.createElement("canvas"); o.width = a; o.height = b; const q = o.getContext("2d", { willReadFrequently: true }), k = Math.max(w / foto.naturalWidth, h / foto.naturalHeight) / L, [fx, fy] = foco(getComputedStyle(foto).objectPosition), iw = foto.naturalWidth * k, ih = foto.naturalHeight * k; q.imageSmoothingQuality = "high"; q.drawImage(foto, (a - iw) * fx, (b - ih) * fy, iw, ih);
  const s = q.getImageData(0, 0, a, b).data, n = a * b, luz = new Float32Array(n), uno = new Float32Array(n), dos = new Float32Array(n); for (let y = 0, i = 0; y < b; y++) for (let x = 0; x < a; x++, i++) { const l = (.2126 * s[i * 4] + .7152 * s[i * 4 + 1] + .0722 * s[i * 4 + 2]) / 255; luz[i] = acota((l - .3) / .55) ** 1.15; uno[i] = trama(x, y); dos[i] = trama(x + 5, y + 3); }
  const img = g.createImageData(a, b), P = new Uint32Array(img.data.buffer), AZUL = 0xffca6400, BLANCO = 0xffffffff, va = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, t0 = performance.now(); let listo = false;
  cuadro(t => { const i = t - t0, sale = va(tramo(i, 250, 1550)) * 1.1, quita = va(tramo(i, 1550, 2400)); for (let j = 0; j < n; j++) P[j] = dos[j] < quita ? 0 : luz[j] * sale > uno[j] ? BLANCO : AZUL; g.putImageData(img, 0, 0); c.style.background = "transparent"; if (quita >= 1) clase.remove("puntos"); if (i > 2550 && !listo) { listo = true; entra(); } return !listo; });
}
let nubes = null;
async function abre() {
  const como = performance.getEntriesByType("navigation")[0]?.type; if (como !== "back_forward" && !location.hash && !llegada) { history.scrollRestoration = "manual"; if (scrollY < innerHeight) scrollTo(0, 0); }
  if (!foto.complete || !foto.naturalWidth) await new Promise(r => { foto.addEventListener("load", r, { once: true }); foto.addEventListener("error", r, { once: true }); }); await foto.decode?.().catch(() => {}); if (clase.contains("puntos") && foto.naturalWidth) await copiable(foto); mide(); cuadro(mueve);
  if (calma || !foto.naturalWidth || scrollY > pantalla * .3 || location.hash) { clase.remove("puntos"); entra(); } else if (clase.contains("puntos")) puntos(); else { await Promise.race([pasoListo, espera(2500)]); entra(); }
  const sigue = () => { trae(); if (!calma) nubes = viva($(".portada-viva", por), foto, () => cielos[alto.matches ? "alto" : "ancho"], () => clase.contains("puntos")); };
  if (chico.matches && document.readyState !== "complete") addEventListener("load", sigue, { once: true }); else sigue();
}
document.fonts?.ready.then(mide); addEventListener("load", mide); mide(); abre();
