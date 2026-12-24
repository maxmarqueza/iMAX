// La portada con la nave hecha de partículas finas azul marino; el cielo, las nubes y el jardín no cambian. Dos opciones (data-estilo): ver OPCION en motor.js
// Entra al cargar igual que la portada publicada, de un solo movimiento y sin pausas: el azul se llena de puntos blancos que la dibujan completa y luego sale el color; la nave sale ya hecha de sus partículas. Después no hay más flujo: se mueven el patio, el agua, las banderas y las nubes
// En la vista previa (data-repite="segundos") vuelve a empezar sola y solo corre la que más se ve. Nada depende del scroll ni del cursor
import { hayGL } from "../toma/gl.js"; import { crearMotor, archivos } from "./motor.js"; import { crearVida, ARMA } from "../natural/vida.js"; import { O } from "../natural/opciones.js"; import { crearPuntos } from "../carga/puntos.js";
// en ms, desde que empieza: [cuándo, cuánto tarda]. ABRE: cuándo empieza el color · CIERRA: lo que tarda en deshacerse en la vista previa · EN: en qué momento de la portada entra (el patio ya trabajando)
const AZUL = "#005fc6", ABRE = 620, CIERRA = 760, EN = 6.8, T = { blanco: [0, 840], color: [ABRE, 960], texto: ABRE + 600, fin: ABRE + 960 };
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && !q.has("foto"), espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), lim = (u) => Math.min(1, Math.max(0, u)), suave = (u) => u * u * (3 - 2 * u), raices = [...document.querySelectorAll(".marino[data-carga]")], varias = raices.length > 1, todas = [], manda = () => todas.reduce((a, b) => (b.s.ver > a.s.ver ? b : a));

function crea(raiz, num) {
const lienzo = raiz.querySelector(".pr__lienzo"), texto = raiz.querySelector(".pr__texto"), base = raiz.dataset.base || "", op = raiz.dataset.op || "c", estilo = q.get("estilo") || raiz.dataset.estilo || "linea", repite = q.has("una") || poco ? 0 : +raiz.dataset.repite * 1000 || 0, cual = () => op + (raiz.clientWidth / raiz.clientHeight < 1.02 ? "-alta" : "-ancha"), pon = (k, v) => raiz.classList.toggle(k, v);
const s = { estado: "espera", t: 0, media: 14, cuenta: -200, ver: 0, visto: !varias, hitos: {} }, hito = (k) => { s.hitos[k] ??= Math.round(performance.now()); }; let X, Vi, puntos;
// el dibujo en un instante de la entrada
const va = (k, t) => lim((t - T[k][0]) / T[k][1]), pinta = (t, r0 = 0) => (t < T.fin ? puntos.pon({ blanco: va("blanco", t), color: va("color", t), mezcla: 1, reticula: Math.min(1, r0 + t / 300) }) : Vi.pinta());
// los puntos blancos se reparten según la luz de la portada a color; luego se copia con la nave en partículas, que es lo que va a salir
const mira = () => { const dib = X.dibuja; puntos.talla(s.punto, X.E.dpr); X.dibuja = (F) => { X.fondo(F, 1); puntos.copia(); puntos.mira(); dib(F); puntos.copia(); }; Vi.pinta(); X.dibuja = dib; };
// el ancho real de las letras y el lugar final de cada renglón, aunque todavía no se vean: las nubes no pasan por encima y el horizonte queda debajo
const caja = () => { const r = raiz.getBoundingClientRect(), t = texto.getBoundingClientRect(); let a = t.right, b = t.left; const li = [], w = document.createTreeWalker(texto, 4); while (w.nextNode()) { const g = document.createRange(); g.selectNodeContents(w.currentNode); const y = new DOMMatrixReadOnly(getComputedStyle(w.currentNode.parentElement).transform).m42 + r.top; for (const c of g.getClientRects()) if (c.width > 1) { a = Math.min(a, c.left); b = Math.max(b, c.right); const k = (c.bottom - c.top) * .16, z = [c.left - r.left, c.top + k - y, c.right - r.left, c.bottom - k - y], u = li.at(-1); if (u && Math.abs(u[1] - z[1]) < 4) { u[0] = Math.min(u[0], z[0]); u[2] = Math.max(u[2], z[2]); } else li.push(z); } } if (b <= a) { a = t.left; b = t.right; } return Object.assign([a - r.left, t.top - r.top, b - r.left, t.bottom - r.top], { lineas: li }); };
// la letra se espera poco: si tarda, la portada sale igual
const letra = () => Promise.race([(async () => { const l = document.querySelector("link[data-letra]"); if (l && !l.sheet) await new Promise((ok) => { l.addEventListener("load", ok, { once: true }); l.addEventListener("error", ok, { once: true }); }); await Promise.all([...texto.querySelectorAll("h1, h2, p")].map((e) => document.fonts.load(getComputedStyle(e).font))); })().catch(() => {}), espera(Math.max(0, 900 - performance.now() + s.ini))]);
async function mide() { s.W = lienzo.clientWidth; s.H = lienzo.clientHeight; await X.mide(caja()); }

async function arranca() {
  X = await crearMotor(lienzo, { ruta: base, op, estilo }); if (q.has("nivel")) X.E.nivel = +q.get("nivel"); Vi = Object.assign(crearVida(X), { fija: true }); s.punto = parseFloat(getComputedStyle(raiz).getPropertyValue("--punto")) || 1; puntos = crearPuntos(X.G, AZUL); hito("motor"); X.visto = poco;
  const lt = letra().then(async () => { if (X.vista) await mide(); hito("letra"); }), md = mide(), mv = X.traeMoviles().catch((e) => console.error(e)); while (!X.puede()) await espera(4); X.calienta(puntos.calienta); hito("programas"); await md; hito("imagen"); if (poco) await lt;
  // si lo que se mueve está por llegar vale la pena esperarlo un instante: así todo lo pesado queda hecho antes de que algo se mueva
  await Promise.race([Promise.all([mv, lt]), espera(Math.max(160, 1300 - performance.now() + s.ini))]); Vi.t = poco ? ARMA + 14 : EN; Vi.pinta(); await X.acaba(); hito("lista");
  new ResizeObserver(async () => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; await mide(); if (s.estado === "viva" || s.estado === "quieta") Vi.pinta(); else if (s.estado !== "lista") { mira(); pinta(s.t, s.r0); } }).observe(lienzo);
  if (poco) { pon("cg--viva", true); pon("cg--texto", true); s.estado = "quieta"; const o = setInterval(() => { Vi.pinta(); if (X.hayMoviles && performance.now() - X.llegan > 1700) clearInterval(o); }, 100); return; } s.estado = "lista"; revisa();
}
// empieza el dibujo. Si ya se veía la retícula de la espera, sigue desde ahí
function sale() { Object.assign(s, { t: 0, r0: raiz.classList.contains("cg--viva") ? 0 : lim(+getComputedStyle(raiz, "::before").opacity || 0), estado: "sale" }); mira(); X.visto = X.ocupado = true; pinta(0, s.r0); pon("cg--viva", true); hito("sale"); }
function cuadro(ms) { requestAnimationFrame(cuadro); const d = s.ant ? ms - s.ant : 16; s.ant = ms; if (!s.fijo && (s.visto || !varias)) avanza(d, Math.min(d, 34)); X?.trabaja(s.estado === "sale" || s.estado === "tapa" ? 2 : s.estado === "viva" ? 3 : varias && todas.some((o) => o !== yo && o.s.ver > 0) ? 6 : 10); }
function avanza(d, paso) {
  if (s.estado === "sale") { s.t += paso; if (s.t > T.texto) pon("cg--texto", true); if (s.t < T.fin) return pinta(s.t, s.r0); s.estado = "viva"; s.t = 0; X.ocupado = false; hito("viva"); if (varias) espera(1200).then(() => todas.forEach((o) => o.baja())); return Vi.pinta(); }
  // vista previa: se deshace igual de suave, se queda un instante como si cargara y vuelve a salir
  if (s.estado === "tapa") { s.t += paso; const u = suave(lim(s.t / CIERRA)); puntos.pon({ blanco: 0, color: 1 - u }); if (u === 1) { s.estado = "pausa"; s.t = 0; pon("cg--texto", false); pon("cg--sale", false); } return; }
  if (s.estado === "pausa") { s.t += paso; if (s.t < 300) return; Vi.t = EN; s.r0 = 1; Object.assign(s, { t: 0, estado: "sale" }); mira(); return pinta(0, 1); }
  if (s.estado !== "viva") return; s.t += paso; if (s.t > 2200) X.vista.grande?.().catch?.(() => {}); if (repite && s.t > repite) return tapa();
  Vi.avanza(Math.min(.05, d / 1000) * suave(lim(s.t / 900))); Vi.pinta(); if (d < 160 && !q.has("nivel") && ++s.cuenta > 0) ajusta(Math.min(d, 34));
}
function tapa() { s.estado = "tapa"; s.t = 0; pon("cg--sale", true); puntos.talla(s.punto, X.E.dpr); Vi.pinta(); puntos.copia(); avanza(0, 0); }
// si va lenta baja la nitidez; si bajarla no sirvió es que el navegador limita los cuadros y regresa a la nitidez completa; si solo estaba ocupada la computadora, la recupera después (dos intentos)
function ajusta(d) {
  const E = X.E, nivel = (n) => { E.nivel = n; X.escala(); s.cuenta = -30; s.media = 15; Vi.pinta(); }; s.media += (d - s.media) * .07; if (s.cuenta < 51) return;
  if (s.antes && s.media > s.antes[1] * .86) { s.tope = s.media * 1.3; const n = s.antes[0]; s.antes = null; nivel(n); }
  else if (s.media > (s.tope || 26) && E.nivel > .5) { s.antes = [E.nivel, s.media]; nivel(Math.max(.5, E.nivel * .75)); }
  else { s.antes = null; if (s.cuenta > 220 && s.media < 17.8 && E.nivel < 1 && (s.sube || 0) < 2) { s.sube = (s.sube || 0) + 1; nivel(Math.min(1, E.nivel / .75)); } }
}
// sin aceleración gráfica se queda en foto
function enFoto() { s.estado = "foto"; pon("pr--sin3d", true); pon("cg--texto", true); }
// empieza al llegar a ella; en la vista previa, al irse de la pantalla se guarda y al volver sale otra vez
function entra() { if (s.ini !== undefined) return; s.ini = num ? performance.now() : 0; if (!gl) return enFoto(); requestAnimationFrame(cuadro); setTimeout(() => { if (["espera", "sale"].includes(s.estado) && !s.hitos.viva) pon("cg--texto", true); }, 2900); arranca().catch((e) => { console.error(e); window.__error = String(e.stack || e); enFoto(); }); }
function guarda() { s.estado = "lista"; for (const k of ["cg--viva", "cg--texto", "cg--sale"]) pon(k, false); X.ocupado = false; Vi.t = EN; }
function revisa() { s.visto = s.ver > 0 && (!varias || manda() === yo); if (s.ver > 0) entra(); if (s.fijo) return; if (s.estado === "lista" && (!varias || (s.visto && s.ver > .45))) sale(); else if (varias && !s.ver && ["sale", "viva", "tapa", "pausa"].includes(s.estado)) guarda(); }
// lo suyo se pide antes de llegar a ella, ya que la primera está corriendo
function baja() { if (s.ini !== undefined || s.baja || !gl) return; s.baja = true; const p = (window.__pide ||= {}), c = cual(); for (const u of archivos(c, estilo, O.marco[c].an * raiz.clientWidth * Math.min(raiz.clientWidth < 700 ? 3 : 2, devicePixelRatio || 1))) { const k = new URL(base + "historia/" + u, location.href).href; p[k] ||= fetch(k, { priority: "low" }).then(async (r) => (r.ok ? new Response(await r.blob()) : r)); p[k].catch(() => {}); } }
new IntersectionObserver((l) => { for (const e of l) s.ver = e.isIntersecting ? Math.max(.001, e.intersectionRatio) : 0; todas.forEach((o) => o.revisa()); }, { threshold: varias ? [0, .02, .25, .46, .7, .9] : 0 }).observe(raiz); lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); enFoto(); });
document.querySelector(`[data-otra="${estilo}"]`)?.addEventListener("click", () => { if (s.estado === "viva" && s.visto) tapa(); else if (varias) raiz.scrollIntoView({ block: "end" }); });
const yo = { s, revisa, entra, baja, T, get X() { return X; }, get V() { return Vi; }, info: () => ({ estado: s.estado, hitos: s.hitos, nivel: X?.E.nivel, ms: +s.media.toFixed(1), t: Vi && +Vi.t.toFixed(2), completa: X?.completa(), error: window.__error }),
  // para revisar un instante: ms desde que empieza, si ya entró el texto y el momento de la portada
  fijo(ms, conTexto = false, t = EN) { s.fijo = true; s.estado = "fijo"; Vi.t = t; if (ms < T.fin) mira(); pinta(ms, 1); pon("cg--viva", true); pon("cg--texto", conTexto); } };
return yo;
}
for (const [i, r] of raices.entries()) todas.push(crea(r, i)); window.__cg = todas[0]; window.__cgs = todas;
// la que ya se ve al abrir la página empieza de inmediato; si se entra directo a otra sección, espera a que lleguen a ella
for (const [i, o] of todas.entries()) { const r = raices[i].getBoundingClientRect(); if (r.width && r.top < innerHeight && r.bottom > 0) { o.s.ver = Math.max(.001, (Math.min(innerHeight, r.bottom) - Math.max(0, r.top)) / r.height); o.entra(); } }
