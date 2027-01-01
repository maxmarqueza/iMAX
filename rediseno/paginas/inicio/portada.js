// La portada: puntitos que dibujan el paisaje, la obra que arranca sola, la nave que se arma con el scroll, las nubes vivas que mueve el cursor, la vista que sube al cielo, la frase palabra por palabra y la hoja que sube encima.
import { $, $$, raiz, quieto, fino, acota, suave, tramo, mezcla, cuadro, espera, copiable, foco } from "../../comun/guion/utiles.js";
import { irA, detente, alRodar } from "../../comun/guion/rueda.js";
import { trama } from "../../comun/guion/estela.js";
import { barraLista } from "../../comun/guion/barra.js";
import { pasoListo, llegada } from "../../comun/guion/paso.js";
import { cielo as abreCielo } from "./cielo.js";
import nubes from "./nubes.js";
import camara from "./camara.json";

const por = $("#portada"), escena = $(".portada-escena", por), medio = $(".portada-medio", por), foto = $("#portada-foto"), film = $("#vuelo"), obra = $("#arranque"), lienzo = $(".portada-nubes", por), fin = $("#portada-fin"), cielo = $("#portada-cielo"), suelo = $(".portada-suelo", por), grano = $(".portada-grano", por), texto = $(".portada-texto", por), baja = $(".portada-baja", por), caja = $(".portada-frase", por), frase = $("#frase"), hoja = $("#hoja"), clase = raiz.classList;
// El orden, en pantallas de scroll: se arma la nave (1), la vista sube (hasta ALZA) y, ya en el cielo, la frase (de DICE a DICHA); un descanso, y la hoja encima (el alto de .portada). FIN: hasta dónde llega el video. ARMA estira o acorta todo
const ARMA = 1, ALZA = 1.58, DICE = 1.44, DICHA = 1.68, FIN = 2.8;
const CPS = 48, CUADROS = 536, CARMA = 344.88, CALZA = 535;               // el video: a qué cuadro llega al terminar la nave y al terminar de subir, donde ya solo queda cielo. Son las mismas cuentas que en herramientas/dibujo/portada.h
const cinta = v => (v <= 1 ? v * CARMA : mezcla(CARMA, CALZA, tramo(v, 1, ALZA))) / CUADROS, deCinta = k => k <= CARMA ? k / CARMA : mezcla(1, ALZA, (k - CARMA) / (CALZA - CARMA));
const calma = quieto(), alto = matchMedia("(max-aspect-ratio: 4/5)"), chico = matchMedia("(max-width: 900px)");

/* ——— Medidas ——— */
let arriba = 0, pantalla = innerHeight; const regla = Object.assign(document.createElement("i"), { ariaHidden: "true" }); regla.style.cssText = "position:absolute;visibility:hidden;width:0;height:100svh"; por.append(regla);
let marco = [1, 1], puesto = [.5, .5];
function mide() { arriba = por.offsetTop; pantalla = regla.offsetHeight || innerHeight; const h = escena.clientHeight, H = escena.clientWidth * 1216 / 1920; marco = [medio.clientWidth, medio.clientHeight]; puesto = foco(getComputedStyle(foto).objectPosition); y0 = puesto[1]; y1 = alto.matches || H < h + 2 ? y0 : acota((.935 * H - h) / (H - h), Math.max(y0, .5), 1); }
/* en ventanas muy anchas o muy bajas el video se recorta de arriba y de abajo: la ventana va bajando para que la nave terminada se vea entera, y vuelve a subir con la vista */
let y0 = .5, y1 = .5; const ENTERA = 1.06, baja_ = v => mezcla(y0, y1, suave(tramo(v, .4, ENTERA)) * (1 - suave(tramo(v, ENTERA, ALZA)))), encuadre = v => y1 - y0 < .004 ? "" : `50% ${(baja_(v) * 100).toFixed(2)}%`;
export const parada = () => arriba + pantalla * ARMA * DICHA + 4;          // aquí la frase ya está completa

/* ——— El video del vuelo: se trae completo y el scroll lo recorre cuadro por cuadro ——— */
let lista = false, frenado = false, trayendo = false, dura = CUADROS / CPS, meta = 0, otra = false;
let hevc = false; const prueba = Promise.race([espera(400), (async () => { try { const q = await navigator.mediaCapabilities.decodingInfo({ type: "file", video: { contentType: 'video/mp4; codecs="hvc1.1.6.L150.B0"', width: 2400, height: 1520, bitrate: 15e6, framerate: 48 } }); hevc = q.supported && q.powerEfficient; } catch {} })()]);   // la película nítida solo donde el aparato la abre con su propio chip: así el scroll la recorre sin trabarse
const ruta = (de = film) => { const n = alto.matches ? "alto" : "ancho"; return (hevc && de.dataset[n + "Hevc"]) || de.dataset[n]; };   // con más nitidez donde el navegador la aguanta; en los demás, el video de siempre
const busca = t => { if (lista && !film.seeking && Math.abs(film.currentTime - t) > 1 / (CPS * 2)) film.currentTime = t; };
const GESTOS = ["touchend", "click", "keydown"];
function destraba() { film.play()?.then(() => { film.pause(); frenado = false; busca(meta); GESTOS.forEach(g => removeEventListener(g, destraba, true)); }, () => {}); }   // un teléfono en ahorro de batería pide un toque antes de mover un video
async function trae() {
  if (trayendo || calma) return; trayendo = true; await prueba; const r = ruta(), vieja = film.src;
  try {
    const f = await fetch(r, { priority: "low" }); if (!f.ok) throw new Error(f.status); const url = URL.createObjectURL(await f.blob()); film.preload = "auto"; film.src = url; if (vieja.startsWith("blob:")) URL.revokeObjectURL(vieja);
    if (film.readyState < 2) await new Promise((ok, mal) => { film.addEventListener("loadeddata", ok, { once: true }); film.addEventListener("error", mal, { once: true }); film.load(); });
    dura = film.duration || dura; film.play()?.then(() => { film.pause(); busca(meta); }, e => { if (e?.name === "NotAllowedError" && !frenado) { frenado = true; GESTOS.forEach(g => addEventListener(g, destraba, true)); } }); film.pause(); film.currentTime = .001; lista = true; film.classList.add("lista"); trayendo = false; if (r !== ruta()) trae();
  } catch { trayendo = false; if (hevc) { hevc = false; return trae(); } if (!otra) { otra = true; setTimeout(() => lista || trae(), 4000); } else if (!film.src) derecho(r); }
}
function derecho(r) { film.preload = "auto"; film.src = r; film.addEventListener("loadeddata", () => { dura = film.duration || dura; lista = true; film.classList.add("lista"); }, { once: true }); film.load(); }   // si no se deja traer completo, se pide como cualquier video
alto.addEventListener("change", () => { lista = false; film.classList.remove("lista"); mide(); if (film.src) trae(); });
const revisa = () => { if (lista && !trayendo && !document.hidden && (film.error || (film.readyState < 2 && !film.seeking))) { lista = false; if (film.error) hevc = false; trae(); } };   // al volver a la pestaña algunos teléfonos sueltan el video
document.addEventListener("visibilitychange", revisa); addEventListener("pageshow", e => e.persisted && revisa());

/* ——— Al abrir, la obra arranca sola: del terreno limpio a las columnas y las armaduras, hasta quedar como la foto fija. Si no alcanza a llegar o el teléfono no deja, se queda la foto ——— */
let arranque = calma ? "no" : "pide", oa = 0; const comoEs = performance.getEntriesByType("navigation")[0]?.type, deCero = clase.contains("puntos") && !calma && !location.hash && !navigator.connection?.saveData && !/2g|3g/.test(navigator.connection?.effectiveType || "");
async function traeObra() {
  if (!deCero) { arranque = "no"; return; } await prueba; try { const f = await fetch(ruta(obra)); if (!f.ok) throw 0; const b = await f.blob(); if (arranque !== "pide") return; obra.preload = "auto"; obra.src = URL.createObjectURL(b); if (obra.readyState < 2) await new Promise((ok, mal) => { obra.addEventListener("loadeddata", ok, { once: true }); obra.addEventListener("error", mal, { once: true }); obra.load(); }); await obra.play(); obra.pause(); if (obra.currentTime) await new Promise(ok => { obra.addEventListener("seeked", ok, { once: true }); obra.currentTime = 0; setTimeout(ok, 400); }); if (arranque === "pide") arranque = "lista"; else sueltaObra(); } catch { arranque = "no"; }
}
function sueltaObra() { arranque = "no"; oa = 0; obra.style.opacity = ""; if (obra.src) { obra.pause(); URL.revokeObjectURL(obra.src); obra.removeAttribute("src"); obra.load(); } }
const hayObra = () => { if (arranque !== "lista" || scrollY > 8) { if (arranque !== "no") sueltaObra(); return false; } arranque = "quieta"; oa = 1; pon(obra, "opacity", "1"); return true; };   // se decide justo antes de quitar los puntitos
const empiezaObra = () => { if (arranque !== "quieta") return; arranque = "corre"; obra.play().catch(() => { arranque = "acaba"; }); obra.addEventListener("ended", () => { if (arranque === "corre") arranque = "acaba"; }, { once: true }); };
function avanzaObra(dt) { if (oa <= 0) return; if (arranque === "corre" && scrollY > 8) { arranque = "acaba"; obra.playbackRate = 4; } if (arranque !== "acaba") return; oa = Math.max(0, oa - dt / (scrollY > 8 ? 240 : 420)); pon(obra, "opacity", oa.toFixed(3)); if (!oa) sueltaObra(); }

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
let dicho = -1;
function dice(w) {
  if (w === dicho) return; const n = palabras.length, V = 7;              // siete palabras a la vez, cada una de borrosa y chica a nítida
  for (let k = 0; k < n; k++) { const a = calma ? w : acota((w * (n + V) - k) / V), e = 1 - (1 - a) ** 3, s = palabras[k].style; s.opacity = e.toFixed(3); if (a <= 0 || a >= 1) s.transform = s.filter = s.textShadow = ""; else { s.transform = `translate3d(0,${((1 - e) * .6).toFixed(3)}em,0) scale(${(.94 + e * .06).toFixed(3)})`; s.filter = `blur(${((1 - e) * 24).toFixed(1)}px)`; s.textShadow = `0 0 .45em rgb(255 255 255 / ${(Math.sin(Math.PI * a) * .28).toFixed(3)})`; } }
  frase.classList.toggle("completa", w >= 1); dicho = w;
}

/* ——— Un cuadro ——— */
const pon = (el, k, v) => { const m = el.__p ||= {}; if (m[k] !== v) el.style[k] = m[k] = v; };
let ahora = 0, dormida = false, sinVideo = 0, anda = false, finListo = false;
const pideFin = () => { if (fin.hasAttribute("src")) return; for (const i of [cielo, fin]) { const s = i.previousElementSibling; s.srcset = s.dataset.srcset; i.src = i.dataset.src; } fin.addEventListener("load", () => { finListo = true; }); };   // la nave terminada y el cielo, en foto: solo si el video no llega o se pidió menos movimiento
const avanzado = () => acota((scrollY - arriba) / (pantalla * ARMA), 0, FIN);
function mueve(t, dt) {
  const v = avanzado(); ahora = v; if (anda !== v > .035) por.classList.toggle("anda", anda = !anda); cambia(t, acota((scrollY - arriba) / (por.offsetHeight - pantalla))); pon(film, "objectPosition", encuadre(v)); pon(fin, "objectPosition", encuadre(ENTERA)); meta = modo === "foto" || modo === "vuelve" ? 0 : Math.min(cinta(v) * dura, dura - .001); busca(meta);
  const s = suave(tramo(v, 0, .2)); pon(texto, "opacity", (1 - s).toFixed(3)); pon(texto, "translate", `0 ${(-s * 70).toFixed(1)}px`); pon(texto, "pointerEvents", s > .6 ? "none" : ""); pon(texto, "visibility", s >= 1 ? "hidden" : ""); pon(suelo, "opacity", (1 - s).toFixed(3));
  const video = lista && !frenado && !calma; if (!video && (calma || v > .02)) pideFin(); sinVideo = acota(sinVideo + (!video && finListo && v > .3 ? 1 : -1) * dt / 260); const f = sinVideo * suave(tramo(v, .38, .64));   // si el video todavía no llega, hacen su lugar la foto de la nave terminada y luego la del cielo
  pon(foto, "opacity", (ve * (1 - f)).toFixed(3)); if (grano) pon(grano, "opacity", (.06 + (1 - ve) * .1).toFixed(3)); pon(fin, "opacity", (video ? f : +(f > 0)).toFixed(3)); pon(cielo, "opacity", (sinVideo * suave(tramo(v, 1, 1.3))).toFixed(3));
  dice(calma ? +(v > 1.25) : tramo(v, DICE, DICHA)); pon(baja, "opacity", (suave(tramo(v, DICHA - .02, DICHA + .04)) * (1 - suave(tramo(v, DICHA + .07, DICHA + .13))) * .85).toFixed(3));
  avanzaObra(dt); nublado(t, dt, v);
  if (scrollY > arriba + por.offsetHeight + pantalla * .3) { dormida = true; return false; }
}
const despierta = () => { if (dormida && scrollY < arriba + por.offsetHeight + pantalla * .3) { dormida = false; cuadro(mueve); } };
addEventListener("scroll", despierta, { passive: true }); addEventListener("resize", () => { mide(); despierta(); });

/* ——— Las nubes: se dibujan en vivo encima de lo que se esté viendo (la foto, la obra que arranca o la película) y solo donde ahí hay cielo ——— */
const forma = () => alto.matches ? "alto" : "ancho", cuales = () => forma() === "ancho" && innerHeight < 500 ? nubes.ancho.map((n, i) => i === 0 ? { ...n, x: n.x + .09 } : i === 1 ? { ...n, x: n.x - .06 } : n) : nubes[forma()];   // con el teléfono acostado o muy de cerca, las nubes grandes se hacen a un lado del texto
let aire = abreCielo(lienzo, { nubes: cuales(), quieta: calma, fino: fino() }), fijas = null; alto.addEventListener("change", () => { aire?.nubes(cuales()); if (fijas) fijas.src = lienzo.dataset[forma()]; });
function sinAire() { aire = null; fijas = new Image(); fijas.className = "portada-nubes"; fijas.alt = ""; fijas.src = lienzo.dataset[forma()]; lienzo.replaceWith(fijas); }   // si el navegador no puede dibujarlas, quedan en foto y se van al empezar a bajar
if (!aire) sinAire();
let seVe = 0, cambio = true, px = 0, py = 0, mueveRaton = false;           // seVe: el cuadro de la película que de verdad está en pantalla; las nubes van con él, no con el scroll, para no despegarse del paisaje
{ const ve = (_, m) => { seVe = m.mediaTime * CPS; cambio = true; film.requestVideoFrameCallback(ve); }; film.requestVideoFrameCallback?.(ve); film.addEventListener("seeked", () => { seVe = film.currentTime * CPS; cambio = true; }); }
const sube2 = v => { const w = Math.max(0, v - 1.25); return 1.6 * w * w / (w + .4) * Math.PI / 180; };   // después de la película la vista sigue subiendo apenas, al mismo paso con el que venía
const corteDe = (w, h, fx, fy) => { const k = Math.max(marco[0] / w, marco[1] / h), a = marco[0] / (w * k), b = marco[1] / (h * k); return [(1 - a) * fx, (1 - b) * (1 - fy), a, b]; };
const REMATE = { ancho: 5.7, alto: 0 };                                    // en la película ya solo queda cielo desde antes del final: de ahí en adelante la vista sube un poco más, para que la frase quede entre las nubes y no encima
function mira(v, [x, y, a, b], z = v) {                                   // hacia dónde mira la cámara en ese punto del recorrido, ya con el recorte de esta pantalla
  const T = camara[alto.matches ? "alto" : "ancho"], n = (T.length - 1) / 2 - 1, q = acota(v / ALZA) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, m = Math.tan(T[0] * Math.PI / 360), r = alto.matches ? 1950 / 900 : 1216 / 1920;
  return { v, abre: Math.atan(m * a), gira: mezcla(T[1 + i * 2], T[3 + i * 2], f) / 1e4 + Math.atan(m * (2 * x + a - 1)), sube: mezcla(T[2 + i * 2], T[4 + i * 2], f) / 1e4 + Math.max(0, sube2(v) - sube2(ALZA)) + REMATE[alto.matches ? "alto" : "ancho"] * Math.PI / 180 * suave(tramo(z, 1.4, 1.7)) + Math.atan(m * r * (2 * y + b - 1)) };
}
let legible = false, fuente = null, hora = 0, tarde = 0, trabada = 0, cada = 31, pinto = 0, va = 0, sello = "";
function cualSeVe(v) {                                                    // (legible: hay teléfonos que tardan en dejar copiar una foto ya cargada) de lo que hay apilado, lo que está encima: [de dónde se lee el cielo, su avance, qué tanto se ven las nubes, dónde está recortado]
  if (oa > .5) return [obra, 0, 1, puesto[1]]; const F = +(foto.style.opacity || 1), C = +cielo.style.opacity || 0, Z = +fin.style.opacity || 0, cruce = x => calma || sinVideo > 0 ? Math.abs(2 * x - 1) : 1;
  if (F > .5) return [foto, 0, cruce(F), puesto[1]]; if (C > .5 && cielo.naturalWidth) return [cielo, Math.max(v, ALZA), cruce(C), puesto[1]]; if (Z > .5 && fin.naturalWidth) return [fin, 1, cruce(C > 0 ? C : Z), y1 - y0 < .004 ? y0 : baja_(ENTERA)];
  const k = deCinta(seVe); return lista ? [film, k >= ALZA - .004 ? Math.max(k, v) : k, 1, y1 - y0 < .004 ? y0 : baja_(v)] : null;
}
function nublado(t, dt, v, junto = false) {
  if (aire?.roto) sinAire(); if (fijas) pon(fijas, "opacity", (1 - suave(tramo(v, 0, .1))).toFixed(3));
  if (!aire?.listo() || (!junto && clase.contains("puntos"))) return false; const q = cualSeVe(v); if (!q) return false; const [de, a, ve, fy] = q; if (de === foto && !legible) return false; const corre = aire.vivo || mueveRaton || Math.abs(v - va) > 1e-5 || oa > 0 || t - aire.nacio < 2800; va = v;
  if (calma) { if (a > ALZA) q[1] = ALZA; const n = [de.id, q[1], ve, ...marco, aire.nacio < 1e9].join(); if (n === sello) return false; sello = n; }   // sin movimiento, solo se vuelve a dibujar cuando algo cambió
  if (!junto && !calma && t - hora < (corre ? 12 : cada)) return false; const dh = Math.min(64, t - hora); hora = t; if (de !== fuente) { fuente = de; cambio = true; } const w = de.videoWidth || de.naturalWidth, h = de.videoHeight || de.naturalHeight; if (!w) return false;
  const c = corteDe(w, h, de === film && y1 - y0 >= .004 ? .5 : puesto[0], fy), vi = mira(a, c, calma ? (a >= ALZA ? 2 : 0) : v), rad = 2 * vi.abre / marco[0]; vi.gira -= px * 9 * rad; vi.sube += py * 5 * rad;
  if (aire.pinta(t, dh, vi, de, c, ve, cambio || de === obra, junto || calma)) cambio = false;
  if (corre && !junto) { tarde += ((dt > 25) - tarde) * .03; trabada += ((dt > 70) - trabada) * .03; if (++pinto > 60 && tarde > .6) { const mal = trabada > .6; pinto = tarde = trabada = 0; const q = aire.baja(); if (q <= 1) cada = 48; if (!q && mal) sinAire(); } } return true;   // si la computadora no alcanza, se dibujan con menos puntos; si ni así, quedan en foto
}
if (aire && fino() && !calma) {                                           // el cursor mueve el aire
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || dormida || clase.contains("puntos")) return; const r = lienzo.getBoundingClientRect(); if (r.width) aire.cursor((e.clientX - r.left) / r.width * marco[0], (e.clientY - r.top) / r.height * marco[1], performance.now()); }, { passive: true }); raiz.addEventListener("pointerleave", () => aire.sale());
}

/* ——— En reposo todo se mueve apenas, en contra del cursor; las nubes, que están más lejos, menos ——— */
if (fino() && !calma) {
  let mx = 0, my = 0; const LX = 14, LY = 8;
  const deriva = () => { const k = scrollY > 8 ? 0 : 1, a = mx * k, b = my * k; px += (a - px) * .06; py += (b - py) * .06; const fin = Math.abs(a - px) < .002 && Math.abs(b - py) < .002; if (fin) { px = a; py = b; } medio.style.translate = `${(-px * LX).toFixed(2)}px ${(-py * LY).toFixed(2)}px`; medio.style.scale = (1 + 2 * Math.abs(px) * LX / innerWidth + 2 * Math.abs(py) * LY / innerHeight).toFixed(5); if (fin) { mueveRaton = false; return false; } }, va = () => { if (!mueveRaton) { mueveRaton = true; cuadro(deriva); } };
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; va(); }, { passive: true }); raiz.addEventListener("pointerleave", () => { mx = my = 0; va(); }); addEventListener("scroll", () => { if (px || py) va(); }, { passive: true });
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

/* ——— «Cómo trabajamos»: baja solo, la nave se arma a paso parejo, la vista sube y se detiene con la frase completa; cualquier gesto lo suelta ——— */
$(".portada-flecha", por).append($(".portada-flecha svg", por).cloneNode(true));
$(".portada-mas", por).addEventListener("click", async e => {
  e.preventDefault(); e.stopPropagation(); if (calma) return scrollTo(0, parada()); const suelta = () => detente(), G = ["wheel", "touchstart", "keydown"]; G.forEach(g => addEventListener(g, suelta, { capture: true, passive: true, once: true }));
  if (scrollY < 2) scrollTo(0, 2); const t = performance.now(); while (lista && !frenado && modo !== "vuelo" && performance.now() - t < 400) await espera(16);
  await irA(parada(), chico.matches ? 4200 : 5200, n => n < .12 ? 5.274 * n * n : n < .7 ? 1.2658 * (n - .06) : 1 - 2.1097 * (1 - n) ** 2); G.forEach(g => removeEventListener(g, suelta, { capture: true }));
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
const lamina = deCero ? new Image() : null, aTiempo = (q, ms) => Promise.race([q, espera(ms)]); if (lamina) lamina.src = obra.dataset[alto.matches ? "puntosAlto" : "puntosAncho"];   // el terreno antes de la obra, en chico: con él se dibujan los puntitos
function puntos() {                                                       // el azul se llena de puntos blancos donde el paisaje y las nubes tienen luz; luego cada punto se vuelve color
  const w = escena.clientWidth, h = escena.clientHeight, L = 2, a = Math.ceil(w / L), b = Math.ceil(h / L), c = $(".portada-puntos", por); if (!w || !h) { clase.remove("puntos"); return entra(); } c.width = a; c.height = b;
  const g = c.getContext("2d"), o = document.createElement("canvas"); o.width = a; o.height = b; const q = o.getContext("2d", { willReadFrequently: true }), de = lamina?.naturalWidth ? lamina : foto, k = Math.max(w / de.naturalWidth, h / de.naturalHeight) / L, [fx, fy] = puesto, iw = de.naturalWidth * k, ih = de.naturalHeight * k; q.imageSmoothingQuality = "high"; q.drawImage(de, (a - iw) * fx, (b - ih) * fy, iw, ih); if (nublado(performance.now(), 16, 0, true)) q.drawImage(lienzo, 0, 0, a, b);
  const s = q.getImageData(0, 0, a, b).data, n = a * b, luz = new Float32Array(n), uno = new Float32Array(n), dos = new Float32Array(n); for (let y = 0, i = 0; y < b; y++) for (let x = 0; x < a; x++, i++) { const l = (.2126 * s[i * 4] + .7152 * s[i * 4 + 1] + .0722 * s[i * 4 + 2]) / 255; luz[i] = acota((l - .3) / .55) ** 1.15; uno[i] = trama(x, y); dos[i] = trama(x + 5, y + 3); }
  const img = g.createImageData(a, b), P = new Uint32Array(img.data.buffer), AZUL = 0xffca6400, BLANCO = 0xffffffff, va = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, t0 = performance.now(); let listo = false, visto = false;
  cuadro(t => { const i = t - t0, sale = va(tramo(i, 250, 1550)) * 1.1, quita = va(tramo(i, 1550, 2400)); if (i > 1520 && !visto) visto = hayObra() || true; if (i > 2100) empiezaObra(); for (let j = 0; j < n; j++) P[j] = dos[j] < quita ? 0 : luz[j] * sale > uno[j] ? BLANCO : AZUL; g.putImageData(img, 0, 0); c.style.background = "transparent"; if (quita >= 1) clase.remove("puntos"); if (i > 2250 && !listo) { listo = true; entra(); } return !listo || quita < 1; });
}
async function abre() {
  if (comoEs !== "back_forward" && !location.hash && !llegada) { history.scrollRestoration = "manual"; if (scrollY < innerHeight) scrollTo(0, 0); }
  if (!foto.complete || !foto.naturalWidth) await new Promise(r => { foto.addEventListener("load", r, { once: true }); foto.addEventListener("error", r, { once: true }); }); await foto.decode?.().catch(() => {}); const lee = foto.naturalWidth && copiable(foto).catch(() => {}).then(() => { legible = true; }); if (clase.contains("puntos")) await lee; const primera = traeObra(); mide(); cuadro(mueve);
  if (calma || !foto.naturalWidth || scrollY > pantalla * .3 || location.hash) { clase.remove("puntos"); entra(); } else if (clase.contains("puntos")) { await aTiempo(Promise.all([lamina?.decode().catch(() => {}), (async () => { while (aire && !aire.listo() && !aire.roto) await espera(30); })()]), 700); try { puntos(); } catch { clase.remove("puntos"); entra(); } } else { await Promise.race([pasoListo, espera(2500)]); entra(); }
  await aTiempo(primera, 6000); if (chico.matches && document.readyState !== "complete") addEventListener("load", trae, { once: true }); else trae();   // primero llega la obra que arranca y luego la película completa
}
document.fonts?.ready.then(mide); addEventListener("load", mide); mide(); abre();
