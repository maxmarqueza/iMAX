// La portada al cargar, igual a la referencia de Max (su video y su captura): el azul parejo del cielo se llena de puntos blancos muy finos, en retícula, que dibujan la portada completa con la nave ya terminada; entre los puntos sale el color y los puntos se vuelven parte del dibujo. Al final entran el menú y el título, y sigue la portada de siempre. Solo pasa una vez, al cargar
// Es un solo movimiento, sin pausas: la retícula de la espera (historia/carga.css) se vuelve el dibujo, el color empieza antes de que terminen de salir los blancos y la escena arranca suave desde donde quedó. Si la computadora se atrasa, el movimiento se atrasa con ella pero nunca brinca
// En la vista previa (data-repite="segundos") vuelve a empezar solo; si la página trae varias (data-estilo), cada una se prepara al llegar a ella y solo corre la que más se ve. Nada depende del scroll ni del cursor
import { hayGL } from "../toma/gl.js"; import { crearMotor, archivos } from "./motor.js"; import { crearVida, ARMA, TOTAL, VUELTA } from "../natural/vida.js"; import { O, horizonte } from "../natural/opciones.js"; import { crearPuntos } from "./puntos.js"; import { crearTrama } from "./trama.js";
// AZUL: el mismo de historia/carga.css y de lo alto del cielo · PUNTOS: lo que tardan los puntos blancos en dibujarla · ABRE: cuándo empieza a salir el color · LLENA: lo que tarda en salir · CIERRA: lo que tarda en volver al azul en la vista previa · TOPE: lo más que se espera a la imagen buena · EN: en qué momento de la portada entra (la nave ya terminada y el patio trabajando)
const AZUL = "#005fc6", PUNTOS = 840, ABRE = 620, LLENA = 960, CIERRA = 700, TOPE = 2600, EN = 6.8;
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && !q.has("video"), espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), lim = (u) => Math.min(1, Math.max(0, u)), suave = (u) => u * u * (3 - 2 * u), raices = [...document.querySelectorAll(".natural[data-carga]")], varias = raices.length > 1, todas = [], manda = () => todas.reduce((a, b) => (b.s.ver > a.s.ver ? b : a));
// el dibujo en un instante: t desde que empezaron los puntos y, si ya empezó el color, desde cuándo
// los dos avances son parejos: lo suave lo pone cada punto, que aparece y cambia poco a poco en su turno. Así el azul nunca se queda quieto: cuando terminan de salir los blancos ya está entrando el color
const dibujo = (t, abre, mezcla = 1, r0 = 0) => ({ blanco: lim(t / PUNTOS), color: abre ? lim((t - abre) / LLENA) : 0, mezcla, reticula: Math.min(1, r0 + t / 300) });

function crea(raiz, num) {
// el menú del sitio va fuera de la portada (index.html): por eso, si solo hay una, sus clases se ponen también en <html>. Mientras <html> traiga «cg», el menú espera al título (fx/barra.css)
const lienzo = raiz.querySelector(".pr__lienzo"), texto = raiz.querySelector(".pr__texto"), base = raiz.dataset.base || "", op = raiz.dataset.op || "c", estilo = q.get("estilo") || raiz.dataset.estilo || "", repite = q.has("una") || poco ? 0 : +raiz.dataset.repite * 1000 || 0, cual = () => op + (raiz.clientWidth / raiz.clientHeight < 1.02 ? "-alta" : "-ancha");
const s = { estado: "azul", t: 0, k: 0, media: 14, cuenta: -200, ver: 0, visto: !varias, hitos: {} }, pon = (k, v) => { if (raiz.classList.contains(k) === v) return; raiz.classList.toggle(k, v); if (varias) return; const c = document.documentElement.classList; c.toggle(k, v); if (k === "cg--texto" && v && c.contains("cg")) setTimeout(() => c.remove("cg"), scrollY > 40 ? 0 : 1700); }, hito = (k) => { s.hitos[k] ??= Math.round(performance.now()); }; let X, V, puntos, trama;

// los puntos se reparten según la luz de lo que ya está pintado: la toma en vivo o, sin aceleración gráfica, el video o su foto
const mira = () => { if (X) { puntos.talla(s.punto, X.E.dpr); if (X.redondos) { X.liso = true; V.pinta(); puntos.copia(); puntos.mira(); X.liso = false; V.pinta(); return puntos.copia(); } V.pinta(); puntos.copia(); return puntos.mira(); } const v = s.video, f = v?.readyState > 1 ? v : s.foto, w = f?.videoWidth || f?.naturalWidth, h = f?.videoHeight || f?.naturalHeight; if (!w) return; const W = raiz.clientWidth, H = raiz.clientHeight, r = Math.max(W / w, H / h), [a, b] = getComputedStyle(v).objectPosition.split(" ").map(parseFloat); trama.mira(f, [(w - W / r) * a / 100, (h - H / r) * b / 100, W / r, H / r]); };
const pinta = (o) => { s.k = o.blanco + (o.color || 0); (X ? puntos : trama).pon(o); };
// el ancho real de las letras y el lugar final de cada renglón, aunque todavía no se vean: las nubes no pasan por encima y el horizonte queda debajo
const caja = () => { const r = raiz.getBoundingClientRect(), t = texto.getBoundingClientRect(); let a = t.right, b = t.left; const li = [], w = document.createTreeWalker(texto, 4); while (w.nextNode()) { const g = document.createRange(); g.selectNodeContents(w.currentNode); const y = new DOMMatrixReadOnly(getComputedStyle(w.currentNode.parentElement).transform).m42 + r.top; for (const c of g.getClientRects()) if (c.width > 1) { a = Math.min(a, c.left); b = Math.max(b, c.right); const k = (c.bottom - c.top) * .16, z = [c.left - r.left, c.top + k - y, c.right - r.left, c.bottom - k - y], u = li.at(-1); if (u && Math.abs(u[1] - z[1]) < 4) { u[0] = Math.min(u[0], z[0]); u[2] = Math.max(u[2], z[2]); } else li.push(z); } } if (b <= a) { a = t.left; b = t.right; } return Object.assign([a - r.left, t.top - r.top, b - r.left, t.bottom - r.top], { lineas: li }); };
// la letra se espera poco: si tarda, la portada sale igual
const letra = () => Promise.race([(async () => { const l = document.querySelector("link[data-letra]"); if (l && !l.sheet) await new Promise((ok) => { l.addEventListener("load", ok, { once: true }); l.addEventListener("error", ok, { once: true }); }); await Promise.all([...texto.querySelectorAll("h1, h2, p")].map((e) => document.fonts.load(getComputedStyle(e).font))); })().catch(() => {}), espera(Math.max(0, 900 - performance.now() + s.ini))]);
async function mide() { s.W = lienzo.clientWidth; s.H = lienzo.clientHeight; await X.mide(caja()); s.medida = (s.medida || 0) + 1; }
// lo que ya llegó: si algo cambia mientras está en puntos, el dibujo pasa de uno al otro sin que se note
const firma = () => `${X.vista.cambia}/${!!X.hayMoviles}/${s.medida}`, lista = () => !X || (X.vista.buena && s.letra);

async function arranca() {
  X = await crearMotor(lienzo, { ruta: base, op, estilo }); if (q.has("nivel")) X.E.nivel = +q.get("nivel"); V = crearVida(X); puntos = crearPuntos(X.G, AZUL, X.redondos); s.punto = parseFloat(getComputedStyle(raiz).getPropertyValue("--punto")) || 1; hito("motor"); X.visto = poco;
  const lt = letra().then(async () => { if (X.vista) await mide(); s.letra = 1; hito("letra"); }), md = mide(); while (!X.puede()) await espera(4); hito("programas"); X.calienta(puntos.calienta); await md; hito("imagen"); if (poco) await lt;
  // si la imagen buena está por llegar vale la pena esperarla un instante: así todo lo pesado queda hecho antes de que algo se mueva
  await Promise.race([Promise.all([X.vista.lista, lt]), espera(Math.max(160, 460 - performance.now() + s.ini))]); V.t = poco ? ARMA + 14 : EN; V.pinta(); await X.acaba(); hito("lista");
  new ResizeObserver(async () => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; await mide(); if (s.estado === "viva" || s.estado === "quieta") V.pinta(); else if (s.estado !== "lista") { mira(); if (s.dibujo) pinta(s.dibujo); } }).observe(lienzo);
  if (poco) { pon("cg--viva", true); pon("cg--texto", true); s.estado = "quieta"; const o = setInterval(() => { V.pinta(); if (X.vista.grande && X.hayMoviles && performance.now() - Math.max(X.llegan, X.vista.desde) > 1700) clearInterval(o); }, 100); return; } s.estado = "lista"; revisa();
}
// empiezan los puntos. Si ya se veía la retícula de la espera (historia/carga.css), siguen desde ahí
function sale() { mira(); if (X) s.firma = firma(); Object.assign(s, { t: 0, abre: 0, mezcla: 1, r0: raiz.classList.contains("cg--viva") ? 0 : lim(+getComputedStyle(raiz, "::before").opacity || 0) }); s.estado = "sale"; pinta(s.dibujo = { blanco: 0, reticula: s.r0 }); pon("cg--viva", true); hito("sale"); }
function cuadro(ms) {
  requestAnimationFrame(cuadro); const d = s.ant ? ms - s.ant : 16; s.ant = ms; if (!s.fijo && (s.visto || !varias)) avanza(ms, d, Math.min(d, 34)); X?.trabaja(s.estado === "sale" || s.estado === "tapa" ? 2 : s.estado === "viva" ? 3 : varias && todas.some((o) => o !== yo && o.s.ver > 0) ? 6 : 10);
}
function avanza(ms, d, paso) {
  if (s.estado === "sale") { s.t += paso; if (X && !s.abre && firma() !== s.firma && s.mezcla === 1) { s.firma = firma(); mira(); s.mezcla = 0; } s.mezcla = Math.min(1, s.mezcla + paso / 280);
    if (!s.abre && s.t >= ABRE && s.mezcla === 1 && (lista() || s.t > TOPE)) { s.abre = s.t; hito("abre"); if (X) X.ocupado = X.visto = true; }
    s.dibujo = dibujo(s.t, s.abre, suave(s.mezcla), s.r0); const u = s.abre ? (s.t - s.abre) / LLENA : 0; if (u > .6) pon("cg--texto", true);
    if (u < 1) return pinta(s.dibujo); if (!X) trama.quita(); s.estado = "viva"; s.t = 0; s.k = 2; s.dibujo = null; hito("viva"); if (varias) espera(1200).then(() => todas.forEach((o) => o.baja())); if (X) { V.pinta(); X.ocupado = false; } return; }
  // vista previa: regresa al azul igual de suave, se queda un instante como si cargara y vuelve a salir
  if (s.estado === "tapa") { s.t += paso; const u = lim(s.t / CIERRA); pinta(s.dibujo = { blanco: 0, color: 1 - suave(u) }); if (u === 1) { s.estado = "pausa"; s.t = 0; pon("cg--texto", false); pon("cg--sale", false); } return; }
  if (s.estado === "pausa") { s.t += paso; if (s.t < 260) return; if (X) V.t = EN; else if (s.video) s.video.currentTime = EN; return sale(); }
  if (s.estado !== "viva" || !X) { if (s.estado === "viva" && repite && (s.t += paso) > repite) tapa(); return; } s.t += paso; if (s.t > 2200) X.vista.sigue(); if (repite && s.t > repite) return tapa();
  if (!s.visto) return; V.avanza(Math.min(.05, d / 1000) * suave(lim(s.t / 1100))); V.pinta(); if (d < 160 && !q.has("nivel") && ++s.cuenta > 0) ajusta(X.completa() ? d : Math.min(d, 34));
}
function tapa() { s.estado = "tapa"; s.t = 0; pon("cg--sale", true); if (X) { puntos.talla(s.punto, X.E.dpr); V.pinta(); puntos.copia(); } pinta(s.dibujo = { blanco: 0, color: 1 }); }
// si va lenta baja la nitidez (un tirón suelto mientras termina de cargar no cuenta); si bajarla no sirvió es que el navegador limita los cuadros y regresa a la nitidez completa; si solo estaba ocupada la computadora, la recupera después (dos intentos)
function ajusta(d) {
  const E = X.E, nivel = (n) => { E.nivel = n; X.escala(); s.cuenta = -30; s.media = 15; V.pinta(); }; s.media += (d - s.media) * .07; if (s.cuenta < 51) return;
  if (s.antes && s.media > s.antes[1] * .86) { s.tope = s.media * 1.3; const n = s.antes[0]; s.antes = null; nivel(n); }
  else if (s.media > (s.tope || 26) && E.nivel > .5) { s.antes = [E.nivel, s.media]; nivel(Math.max(.5, E.nivel * .75)); }
  else { s.antes = null; if (s.cuenta > 220 && s.media < 17.8 && E.nivel < 1 && (s.sube || 0) < 2) { s.sube = (s.sube || 0) + 1; nivel(Math.min(1, E.nivel / .75)); } }
}
// sin aceleración gráfica: sale igual, pero de la foto fija, y luego corre la misma portada en video (tools/graba-natural.mjs)
async function enVideo() {
  if (s.video) return; const ya = s.estado === "viva", alto = raiz.clientWidth / raiz.clientHeight < 1.02, b = `${base}historia/natural/${cual()}${estilo && "-" + estilo}`, v = s.video = document.createElement(estilo ? "img" : "video"); X = null; s.estado = "video"; raiz.classList.add("pr--video"); trama = crearTrama(raiz, AZUL); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "auto", className: "pr__video", poster: b + (estilo ? ".webp?v=1" : ".webp?v=4") }); v.setAttribute("aria-hidden", "true"); if (estilo) { v.alt = ""; v.src = v.poster; } lienzo.after(v);
  // en ventanas bajitas el video se recorta igual que la toma en vivo; en celular se ancla a la izquierda, para que el logo del muro salga completo
  const M = O.marco[op + "-ancha"], acomoda = () => { const W = raiz.clientWidth, H = raiz.clientHeight, sh = Math.max(W, H * 1.6) / 1.6, sobra = sh - H; if (alto || sobra < 2) { v.style.objectPosition = alto ? "0% 50%" : ""; return; } const t = texto.getBoundingClientRect().bottom - raiz.getBoundingClientRect().top; v.style.objectPosition = `50% ${(Math.min(1, Math.max(0, (horizonte(M, 1440, 900, 290) / 900 * sh - horizonte(M, W, H, t)) / sobra)) * 100).toFixed(2)}%`; }; acomoda(); document.fonts?.ready.then(acomoda); new ResizeObserver(acomoda).observe(raiz);
  const foto = s.foto = new Image(); foto.src = v.poster; await foto.decode().catch(() => {}); if (poco) { pon("cg--viva", true); pon("cg--texto", true); return; } if (estilo) { s.estado = "lista"; return ya ? (pon("cg--texto", true), (s.estado = "viva")) : revisa(); }          // las opciones por elegir, por ahora, se quedan en foto
  v.src = b + ".mp4?v=4"; v.addEventListener("loadedmetadata", () => { v.currentTime = EN; }, { once: true }); if (ya) pon("cg--texto", true); else sale(); new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .15 }).observe(raiz);
}
// empieza al llegar a ella; en la vista previa, al irse de la pantalla regresa al azul y al volver sale otra vez
function entra() { if (s.ini !== undefined) return; s.ini = num ? performance.now() : 0; if (gl || !poco) requestAnimationFrame(cuadro); setTimeout(() => { if (["azul", "sale"].includes(s.estado) && !s.hitos.viva) pon("cg--texto", true); }, 2900); if (gl) arranca().catch((e) => { console.error(e); window.__error = String(e.stack || e); enVideo(); }); else enVideo(); }          // con una conexión muy lenta el título no espera al paisaje
function guarda() { s.estado = "lista"; s.dibujo = null; for (const k of ["cg--viva", "cg--texto", "cg--sale"]) pon(k, false); if (X) { X.ocupado = false; V.t = EN; } else trama?.quita(); }
function revisa() { s.visto = s.ver > 0 && (!varias || manda() === yo); if (s.ver > 0) entra(); if (s.fijo) return; if (s.estado === "lista" && (!varias || (s.visto && s.ver > .45))) sale(); else if (varias && !s.ver && ["sale", "viva", "tapa", "pausa"].includes(s.estado)) guarda(); }
// lo suyo se pide antes de llegar a ella, ya que la primera está corriendo
function baja() { if (s.ini !== undefined || s.baja || !gl) return; s.baja = true; const p = (window.__pide ||= {}); for (const u of archivos(cual(), estilo)) { const k = new URL(base + "historia/" + u, location.href).href; p[k] ||= fetch(k, { priority: "low" }).then(async (r) => (r.ok ? new Response(await r.blob()) : r)); p[k].catch(() => {}); } }
new IntersectionObserver((l) => { for (const e of l) s.ver = e.isIntersecting ? Math.max(.001, e.intersectionRatio) : 0; todas.forEach((o) => o.revisa()); }, { threshold: varias ? [0, .02, .25, .46, .7, .9] : 0 }).observe(raiz); lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); enVideo(); });
document.querySelector(`[data-otra="${raiz.dataset.estilo || ""}"]`)?.addEventListener("click", () => { if (s.estado === "viva" && s.visto) tapa(); else if (varias) raiz.scrollIntoView({ block: "end" }); });
const yo = { s, revisa, entra, baja, PUNTOS, ABRE, LLENA, ARMA, TOTAL, VUELTA, get X() { return X; }, get V() { return V; }, get puntos() { return puntos; }, info: () => ({ estado: s.estado, hitos: s.hitos, nivel: X?.E.nivel, ms: +s.media.toFixed(1), t: V && +V.t.toFixed(2), completa: X?.completa(), error: window.__error }),
  // para revisar un instante: ms desde que empiezan los puntos (el color, a su hora normal), si ya entró el texto y el momento de la portada
  fijo(ms, conTexto = false, t = EN) { if (!s.fijo || t !== s.en) { s.fijo = true; s.en = t; if (V) V.t = t; mira(); } s.estado = "fijo"; if (ms >= ABRE + LLENA && X) V.pinta(); else pinta(dibujo(ms, ms > ABRE ? ABRE : 0)); pon("cg--viva", true); pon("cg--texto", conTexto); } };
return yo;
}
for (const [i, r] of raices.entries()) todas.push(crea(r, i)); window.__cg = todas[0]; window.__cgs = todas;
// la que ya se ve al abrir la página empieza de inmediato; si se entra directo a otra sección, espera a que lleguen a ella
for (const [i, o] of todas.entries()) { const r = raices[i].getBoundingClientRect(); if (r.width && r.top < innerHeight && r.bottom > 0) { o.s.ver = Math.max(.001, (Math.min(innerHeight, r.bottom) - Math.max(0, r.top)) / r.height); o.entra(); } }
