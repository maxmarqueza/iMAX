// La portada al cargar, igual a la referencia de Max (su video y su captura): el azul parejo del cielo se llena de puntos blancos muy finos, en retícula, que dibujan la portada completa con la nave ya terminada; se queda así un instante y, entre los puntos, sale el color. Al final entran el menú y el título, y sigue la portada de siempre. Solo pasa una vez, al cargar
// Los puntos salen en cuanto hay una imagen mínima: son la espera. Si la conexión es lenta, primero sale la retícula del cielo y la portada se queda dibujada en puntos hasta que llega la buena
// En la vista previa (data-repite="segundos") vuelve a empezar solo. Nada depende del scroll ni del cursor
import { hayGL } from "../toma/gl.js"; import { crearMotor } from "../entrada/motor.js"; import { crearVida, ARMA, TOTAL, VUELTA } from "../natural/vida.js"; import { O, horizonte } from "../natural/opciones.js"; import { crearTrama } from "./trama.js";
// AZUL: el mismo de historia/carga.css y de lo alto del cielo · PUNTOS: lo que tardan los puntos blancos en dibujarla · QUIETA: lo que se queda dibujada · LLENA: lo que tarda en salir el color · TOPE: lo más que se espera a la imagen buena · EN: en qué momento de la portada entra (la nave ya terminada y el patio trabajando)
const AZUL = "#005fc6", PUNTOS = 900, QUIETA = 180, LLENA = 640, TOPE = 2600, EN = 6.8;
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && !q.has("video"), espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), raiz = document.querySelector(".natural[data-carga]"), lienzo = raiz.querySelector(".pr__lienzo"), texto = raiz.querySelector(".pr__texto"), base = raiz.dataset.base || "", op = raiz.dataset.op || "c", repite = q.has("una") || poco ? 0 : +raiz.dataset.repite * 1000 || 0;
const s = { estado: "azul", ini: 0, k: 0, media: 14, cuenta: -60, visto: true, hitos: {} }, trama = crearTrama(raiz, AZUL), pon = (k, v) => { raiz.classList.toggle(k, v); document.documentElement.classList.toggle(k, v); }, hito = (k) => { s.hitos[k] ??= Math.round(performance.now()); }; let X, V;

// los puntos se reparten según la luz de lo que ya está pintado: la toma en vivo o, sin aceleración gráfica, el video o su foto
const mira = () => { if (X) { V.pinta(); return trama.mira(lienzo); } const v = s.video, f = v?.readyState > 1 ? v : s.foto, w = f?.videoWidth || f?.naturalWidth, h = f?.videoHeight || f?.naturalHeight; if (!w) return; const W = raiz.clientWidth, H = raiz.clientHeight, r = Math.max(W / w, H / h), [a, b] = getComputedStyle(v).objectPosition.split(" ").map(parseFloat); trama.mira(f, [(w - W / r) * a / 100, (h - H / r) * b / 100, W / r, H / r]); };
// el ancho real de las letras y el lugar final de cada renglón, aunque todavía no se vean: las nubes no pasan por encima y el horizonte queda debajo
const caja = () => { const r = raiz.getBoundingClientRect(), t = texto.getBoundingClientRect(); let a = t.right, b = t.left; const li = [], w = document.createTreeWalker(texto, 4); while (w.nextNode()) { const g = document.createRange(); g.selectNodeContents(w.currentNode); const y = new DOMMatrixReadOnly(getComputedStyle(w.currentNode.parentElement).transform).m42 + r.top; for (const c of g.getClientRects()) if (c.width > 1) { a = Math.min(a, c.left); b = Math.max(b, c.right); const k = (c.bottom - c.top) * .16, z = [c.left - r.left, c.top + k - y, c.right - r.left, c.bottom - k - y], u = li.at(-1); if (u && Math.abs(u[1] - z[1]) < 4) { u[0] = Math.min(u[0], z[0]); u[2] = Math.max(u[2], z[2]); } else li.push(z); } } if (b <= a) { a = t.left; b = t.right; } return Object.assign([a - r.left, t.top - r.top, b - r.left, t.bottom - r.top], { lineas: li }); };
// la letra se espera poco: si tarda, la portada sale igual
const letra = () => Promise.race([(async () => { const l = document.querySelector("link[data-letra]"); if (l && !l.sheet) await new Promise((ok) => { l.addEventListener("load", ok, { once: true }); l.addEventListener("error", ok, { once: true }); }); await Promise.all([...texto.querySelectorAll("h1, h2, p")].map((e) => document.fonts.load(getComputedStyle(e).font))); })().catch(() => {}), espera(Math.max(0, 900 - performance.now()))]);
async function mide() { s.W = lienzo.clientWidth; s.H = lienzo.clientHeight; await X.mide(caja()); }

async function arranca() {
  X = await crearMotor(lienzo, { ruta: base, op, terminada: true }); if (q.has("nivel")) X.E.nivel = +q.get("nivel"); V = crearVida(X); hito("motor"); const lt = letra().then(mide).then(() => { s.letra = 1; hito("letra"); }); if (poco) { X.visto = true; await lt; } await mide(); hito("imagen"); while (!X.puede()) await espera(8); hito("lista"); V.t = poco ? ARMA + 14 : EN; V.pinta(); await X.acaba();
  new ResizeObserver(async () => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; await mide(); if (s.estado === "sale" || s.estado === "tapa") mira(); else V.pinta(); }).observe(lienzo);
  if (poco) { trama.quita(); pon("cg--viva", true); pon("cg--texto", true); s.estado = "quieta"; const o = setInterval(() => { V.pinta(); if (X.vista.buena && X.hayMoviles && performance.now() - Math.max(X.llegan, X.vista.desde) > 900) clearInterval(o); }, 100); return; } sale();
}
// lo que ya llegó: si algo cambia mientras está en puntos, se vuelve a pintar
const firma = () => `${!!X.vista.buena}${!!(X.hayMoviles && X.listo())}${s.letra}`;
// salen los puntos. Si ya se veía la retícula de la espera (historia/carga.css), siguen desde ahí
function sale() { mira(); s.k0 = s.k = !s.hitos.sale && +getComputedStyle(raiz, "::before").opacity > .02 ? .16 : 0; trama.pon(s.k); pon("cg--viva", true); s.ini = s.llena = s.cambio = 0; if (X) s.firma = firma(); s.estado = "sale"; hito("sale"); }
const suave = (u) => u * u * (3 - 2 * u);
function cuadro(ms) {
  requestAnimationFrame(cuadro); const d = s.ant ? ms - s.ant : 16; s.ant = ms; if (s.fijo) return;
  if (s.estado === "sale") { if (!s.ini) { s.ini = ms; return; } const t = ms - s.ini;
    if (!s.llena) { if (X && firma() !== s.firma) { s.firma = firma(); mira(); s.cambio = ms; } s.k = s.k0 + (1 - s.k0) * suave(Math.min(1, t / PUNTOS)); trama.pon(s.k); if (t < PUNTOS + QUIETA || ms - s.cambio < QUIETA || (X && t < TOPE && !(X.vista.buena && s.letra))) return; s.llena = ms; hito("llena"); if (X) X.ocupado = X.visto = true; return; }
    const u = Math.min(1, (ms - s.llena) / LLENA), n = Math.round(64 * suave(u)); s.k = 1 + n / 64; trama.pon(1, n); if (u > .7) pon("cg--texto", true); if (u < 1) return; trama.quita(); s.ini = ms; s.estado = "viva"; s.cuenta = -60; hito("viva"); if (X) X.ocupado = false; return; }
  // vista previa: regresa al azul, se queda un instante como si cargara y vuelve a salir
  if (s.estado === "tapa") { const u = Math.min(1, (ms - s.ini) / 300); trama.pon(0, Math.round(64 * (1 - u))); if (u === 1) { s.estado = "pausa"; s.k = 0; pon("cg--texto", false); setTimeout(() => { if (X) V.t = EN; sale(); }, 380); } return; }
  if (s.estado !== "viva" || !X) return; const t = ms - s.ini; if (t > 1500) X.vista.sigue();
  if (repite && t > repite) { s.ini = ms; s.estado = "tapa"; pon("cg--sale", true); setTimeout(() => pon("cg--sale", false), 700); return; }
  if (!s.visto) return; const k = Math.min(1, t / 900); V.avanza(Math.min(.05, d / 1000) * k * k * (3 - 2 * k)); V.pinta(); if (d < 160 && !q.has("nivel") && ++s.cuenta > 0) ajusta(X.completa() ? d : Math.min(d, 34));
}
// si va lenta baja la nitidez (un tirón suelto mientras termina de cargar no cuenta); si bajarla no sirvió es que el navegador limita los cuadros y regresa a la nitidez completa; si solo estaba ocupada la computadora, la recupera después (dos intentos)
function ajusta(d) {
  const E = X.E, nivel = (n) => { E.nivel = n; X.escala(); s.cuenta = -30; s.media = 15; V.pinta(); }; s.media += (d - s.media) * .07; if (s.cuenta < 51) return;
  if (s.antes && s.media > s.antes[1] * .86) { s.tope = s.media * 1.3; const n = s.antes[0]; s.antes = null; nivel(n); }
  else if (s.media > (s.tope || 22) && E.nivel > .5) { s.antes = [E.nivel, s.media]; nivel(Math.max(.5, E.nivel * .75)); }
  else { s.antes = null; if (s.cuenta > 220 && s.media < 17.8 && E.nivel < 1 && (s.sube || 0) < 2) { s.sube = (s.sube || 0) + 1; nivel(Math.min(1, E.nivel / .75)); } }
}
// sin aceleración gráfica: sale igual, pero de la foto fija, y luego corre la misma portada en video (tools/graba-natural.mjs)
async function enVideo() {
  if (s.video) return; const ya = s.estado === "viva", alto = raiz.clientWidth / raiz.clientHeight < 1.02, b = `${base}historia/natural/${op}${alto ? "-alta" : "-ancha"}`, v = s.video = document.createElement("video"); X = null; s.estado = "video"; raiz.classList.add("pr--video"); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "auto", className: "pr__video", poster: b + ".webp?v=4" }); v.setAttribute("aria-hidden", "true"); lienzo.after(v);
  // en ventanas bajitas el video se recorta igual que la toma en vivo; en celular se ancla a la izquierda, para que el logo del muro salga completo
  const M = O.marco[op + "-ancha"], acomoda = () => { const W = raiz.clientWidth, H = raiz.clientHeight, sh = Math.max(W, H * 1.6) / 1.6, sobra = sh - H; if (alto || sobra < 2) { v.style.objectPosition = alto ? "0% 50%" : ""; return; } const t = texto.getBoundingClientRect().bottom - raiz.getBoundingClientRect().top; v.style.objectPosition = `50% ${(Math.min(1, Math.max(0, (horizonte(M, 1440, 900, 290) / 900 * sh - horizonte(M, W, H, t)) / sobra)) * 100).toFixed(2)}%`; }; acomoda(); document.fonts?.ready.then(acomoda); new ResizeObserver(acomoda).observe(raiz);
  const foto = s.foto = new Image(); foto.src = v.poster; await foto.decode().catch(() => {}); if (poco) { trama.quita(); pon("cg--viva", true); pon("cg--texto", true); return; }
  v.src = b + ".mp4?v=4"; v.addEventListener("loadedmetadata", () => { v.currentTime = EN; }, { once: true }); if (ya) { trama.quita(); pon("cg--texto", true); } else sale(); new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .15 }).observe(raiz);
}
if (!poco) requestAnimationFrame(cuadro); new IntersectionObserver((l) => { for (const e of l) s.visto = e.isIntersecting; }).observe(raiz); lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); enVideo(); });
// con una conexión muy lenta el título no espera al paisaje
setTimeout(() => { if (["azul", "sale"].includes(s.estado) && !s.hitos.viva) pon("cg--texto", true); }, 2600);
if (gl) arranca().catch((e) => { console.error(e); window.__error = String(e.stack || e); enVideo(); }); else enVideo();
document.querySelector("[data-otra]")?.addEventListener("click", () => { if (s.estado === "viva") { s.ini = performance.now(); s.estado = "tapa"; pon("cg--sale", true); setTimeout(() => pon("cg--sale", false), 700); } });
window.__cg = { s, PUNTOS, LLENA, ARMA, TOTAL, VUELTA, get X() { return X; }, get V() { return V; }, info: () => ({ estado: s.estado, hitos: s.hitos, nivel: X?.E.nivel, ms: +s.media.toFixed(1), t: V && +V.t.toFixed(2), completa: X?.completa(), error: window.__error }),
  // para revisar un instante: de 0 a 1, los puntos blancos; de 1 a 2, el color; si ya entró el texto y el momento de la portada
  fijo(k, conTexto = false, t = EN) { s.fijo = true; if (V) V.t = t; mira(); trama.pon(Math.min(1, k), Math.round(Math.max(0, k - 1) * 64)); if (k >= 2) trama.quita(); pon("cg--viva", true); pon("cg--texto", conTexto); } };
