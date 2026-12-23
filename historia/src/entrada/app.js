// La portada con su entrada: algo que ver desde el primer instante (data-entrada: azul, horizonte o plano) y que se vuelve la portada en cuanto está lista. Una sola portada en vivo aunque haya varias secciones: pasa a la que se está viendo
// En las vistas previas (data-repite="segundos") todo vuelve a empezar. Nada depende del scroll ni del cursor
import { hayGL } from "../toma/gl.js"; import { crearMotor, encuadre, TOMAS } from "./motor.js"; import { crearVida, ARMA, TOTAL } from "./vida.js"; import { crearPantalla, TIEMPO } from "./pantalla.js"; import { crearReloj, ahora } from "./reloj.js";
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && !q.has("video"), S = [], espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), M = {}; let activa = null, ant = 0;
const texto = (s) => s.raiz.querySelector(".pr__texto"), clase = (s, k, v) => s.raiz.classList.toggle(k, v), dir = (s, u) => new URL((s.raiz.dataset.base || "") + "historia/entrada/" + u, location.href).href;

// ---- la pantalla de entrada, en un hilo aparte si se puede
function cubierta(s) {
  const c = s.tapa = document.createElement("canvas"), dichos = []; c.className = "en__lienzo"; c.setAttribute("aria-hidden", "true"); s.texto.before(c);
  const avisa = (x) => { if (x.mal) aqui(true); if (x.pinto) clase(s, "en--viva", true); if (x.fin && x.fin === s.ini && s.estado === "abierta") termina(s); if (x.cuadros) s.cuadros = x.cuadros; }, aqui = (otro) => { if (otro) { const d = c.cloneNode(); s.tapa.replaceWith(d); s.tapa = d; } try { const R = crearReloj(crearPantalla(s.tapa, s.tipo), avisa); s.di = (m) => R.oye(m); dichos.forEach(s.di); } catch (e) { console.error(e); s.di = () => {}; s.tapa.style.display = "none"; s.sincubierta = true; } };
  if (window.Worker && c.transferControlToOffscreen && !q.has("sinhilo")) { const o = c.transferControlToOffscreen(), w = new Worker(URL.createObjectURL(new Blob([OBRERO], { type: "text/javascript" }))); w.onmessage = (e) => avisa(e.data); w.onerror = () => aqui(true); w.postMessage({ lienzo: o, tipo: s.tipo }, [o]); s.di = (m) => { if (m.av === undefined) dichos.push(m); w.postMessage(m); }; } else aqui();
}
function midePantalla(s) {
  const r = s.raiz.getBoundingClientRect(), W = s.raiz.clientWidth, H = s.raiz.clientHeight, cual = "c-" + (W / H < 1.02 ? "alta" : "ancha"), m = { mide: { W, H, d: Math.min(W < 700 ? 3 : 2, devicePixelRatio || 1), al: TOMAS[cual].al, lugar: encuadre(cual, W, H, s.texto.getBoundingClientRect().bottom - r.top) }, mini: dir(s, `${cual}-${s.tipo === "horizonte" ? "q" : "p"}.webp?v=1`) }, ya = window.__pide?.[m.mini]; s.W = W; s.H = H; if (ya) { ya.then((r) => r.blob()).then((b) => s.di({ mini: u, dato: b })).catch(() => s.di({ mini: u })); const u = m.mini; delete m.mini; delete window.__pide[u]; } if (s.tipo === "plano") m.plano = dir(s, `plano-${cual.slice(2)}.bin?v=1`); s.di(m);
}

// ---- la portada en vivo
const caja = (s) => { const r = s.raiz.getBoundingClientRect(), T = texto(s), t = T.getBoundingClientRect(); let a = t.right, b = t.left; const li = [], w = document.createTreeWalker(T, 4); while (w.nextNode()) { const g = document.createRange(); g.selectNodeContents(w.currentNode); for (const q of g.getClientRects()) if (q.width > 1) { a = Math.min(a, q.left); b = Math.max(b, q.right); const k = (q.bottom - q.top) * .16, y = new DOMMatrixReadOnly(getComputedStyle(w.currentNode.parentElement).transform).m42 + r.top, z = [q.left - r.left, q.top + k - y, q.right - r.left, q.bottom - k - y], u = li.at(-1); if (u && Math.abs(u[1] - z[1]) < 4) { u[0] = Math.min(u[0], z[0]); u[2] = Math.max(u[2], z[2]); } else li.push(z); } } if (b <= a) { a = t.left; b = t.right; } return Object.assign([a - r.left, t.top - r.top, b - r.left, t.bottom - r.top], { lineas: li }); };
async function prepara(s) {
  M.lienzo = s.raiz.querySelector(".pr__lienzo"); M.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); S.forEach(enVideo); }); const t0 = performance.now();
  const X = M.X = await crearMotor(M.lienzo, { ruta: s.raiz.dataset.base || "", op: s.raiz.dataset.op || "c" }); if (q.has("nivel")) X.E.nivel = +q.get("nivel"); M.V = crearVida(X); M.mide = async () => { const a = activa || s; M.W = M.lienzo.clientWidth; M.H = M.lienzo.clientHeight; await X.mide(caja(a)); }; await M.mide(); while (!X.listo()) await espera(8); M.V.pinta(); M.lista = true; M.armar = Math.round(performance.now() - t0); document.fonts?.ready.then(() => M.mide());
}
// sin aceleración gráfica: la misma portada en video, que sale del azul del cielo con estilos
function enVideo(s) {
  if (s.video) return; s.estado = "video"; clase(s, "pr--video", true); const { raiz } = s, b = (raiz.dataset.base || "") + "historia/natural/c" + (raiz.clientWidth / raiz.clientHeight < 1.02 ? "-alta" : "-ancha"), v = s.video = document.createElement("video"); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "auto", className: "pr__video" }); v.setAttribute("aria-hidden", "true"); if (poco) v.poster = b + ".webp?v=4"; else v.src = b + ".mp4?v=4"; texto(s).before(v); if (s.tapa) s.tapa.style.display = "none"; clase(s, "en--texto", true);
  const abre = () => clase(s, "en--fin", true); if (poco) abre(); else { v.addEventListener("canplay", () => setTimeout(abre, 300), { once: true }); setTimeout(abre, 4000); new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .15 }).observe(raiz); }
}

// ---- los momentos: empieza en el azul del cielo, brotan los puntos, se cierran cuando la portada está lista y al final la pantalla de entrada se quita
function inicia(s, otra) { s.ini = ahora(); s.abierto = 0; s.estado = "cerrada"; s.sigue = otra ? s.ini + 420 : 0; s.tapa.style.display = s.sincubierta ? "none" : ""; s.di({ inicia: s.ini, entra: otra }); clase(s, "en--otra", !!otra); if (!otra) limpia(s); }
function limpia(s) { s.sigue = 0; for (const k of ["en--otra", "en--texto", "en--fin"]) clase(s, k, false); if (M.V && activa === s) { M.V.empieza(TIEMPO[s.tipo].en); s.pintada = false; } }
function abre(s) { s.abierto = ahora(); s.estado = "abierta"; s.di({ abre: s.abierto }); M.V.empieza(poco ? ARMA + 14 : TIEMPO[s.tipo].en); s.cuenta = -60; M.V.pinta(); if (s.sincubierta || poco) termina(s); }
function termina(s) { s.di({ corre: false }); s.tapa.style.display = "none"; clase(s, "en--fin", true); }
function entra(s) { if (activa === s) return; if (activa) { activa.di({ corre: false }); activa.estado = "lejos"; } activa = s; if (!s.di) cubierta(s); midePantalla(s); if (M.lienzo && M.lienzo.parentNode !== s.raiz) { s.raiz.prepend(M.lienzo); if (M.X) M.mide(); } inicia(s); if (!M.pide) { M.pide = true; setTimeout(() => prepara(s).catch((e) => { console.error(e); window.__error = String(e.stack || e); S.forEach(enVideo); }), 0); } }
function cuadro(ms) {
  requestAnimationFrame(cuadro); const s = activa, d = ant ? ms - ant : 16; ant = ms; if (!s || s.estado === "video" || s.estado === "lejos" || s.fijo) return; const a = ahora(), T = TIEMPO[s.tipo];
  if (s.sigue) { if (a > s.sigue) limpia(s); return; } if (a - s.ini > (poco ? 0 : T.texto * 1e3)) clase(s, "en--texto", true);
  if (s.estado === "cerrada") { if (M.lista && (T.en === undefined || M.X.completa())) { if (!s.pintada) { M.V.empieza(T.en); M.V.pinta(); s.pintada = true; } else if (a - s.ini > (poco ? 200 : T.min * 1e3)) abre(s); } return; }
  const ab = (a - s.abierto) / 1000; if (!poco) { if (ab > T.obra) M.V.avanza(Math.min(.05, d / 1000)); M.V.pinta(); if (s.tipo === "plano" && !s.raiz.classList.contains("en--fin")) s.di({ av: Math.max(-1, M.V.av[1]) }); }
  if (s.repite && ab > s.repite && M.X.completa()) return inicia(s, true); if (d < 160 && !poco && !q.has("nivel") && ++s.cuenta > 0) ajusta(s, d);
}
// si va lenta baja la nitidez; si bajarla no sirvió, la regresa
function ajusta(s, d) {
  const E = M.X.E, pon = (n) => { E.nivel = n; M.X.escala(); s.cuenta = -30; s.media = 15; M.V.pinta(); }; s.media += (d - s.media) * .07; if (s.cuenta < 51) return;
  if (s.antes && s.media > s.antes[1] * .86) { s.tope = s.media * 1.3; const n = s.antes[0]; s.antes = null; pon(n); } else if (s.media > (s.tope || 22) && E.nivel > .5) { s.antes = [E.nivel, s.media]; pon(Math.max(.5, E.nivel * .75)); } else { s.antes = null; if (s.cuenta > 220 && s.media < 17.8 && E.nivel < 1 && (s.sube || 0) < 2) { s.sube = (s.sube || 0) + 1; pon(Math.min(1, E.nivel / .75)); } }
}
for (const raiz of document.querySelectorAll(".natural[data-entrada]")) {
  const s = { raiz, tipo: raiz.dataset.entrada, repite: q.has("una") || poco ? 0 : +raiz.dataset.repite || 0, media: 14, cuenta: -60, ver: 0 }; S.push(s); s.texto = texto(s); if (!gl) { const o = new IntersectionObserver((l) => { if (l.some((e) => e.isIntersecting)) { o.disconnect(); enVideo(s); } }, { rootMargin: "50% 0px" }); o.observe(raiz); continue; }
  new IntersectionObserver((l) => { for (const e of l) s.ver = e.intersectionRatio; const m = S.reduce((a, b) => (b.ver > a.ver ? b : a)); if (m.ver > .45 && !m.fijo) entra(m); else if (activa && activa.ver < .02) { activa.di({ corre: false }); activa.estado = "lejos"; activa = null; } }, { threshold: [0, .02, .25, .46, .6, .8, 1] }).observe(raiz);
  new ResizeObserver(() => { if (!s.di || (s.W === raiz.clientWidth && s.H === raiz.clientHeight)) return; midePantalla(s); if (activa === s && M.X) M.mide().then(() => { if (s.estado === "abierta") M.V.pinta(); }); }).observe(raiz); document.querySelector(`[data-otra="${s.tipo}"]`)?.addEventListener("click", () => { if (activa === s && M.lista) inicia(s, true); });
}
if (gl) { requestAnimationFrame(cuadro); document.fonts?.ready.then(() => S.forEach((s) => s.di && midePantalla(s))); }
window.__en = { S, M, ARMA, TOTAL, TIEMPO, inicia, info: () => ({ activa: activa && activa.tipo, estado: activa && activa.estado, lista: !!M.lista, armar: M.armar, t: M.V && +M.V.t.toFixed(2), nivel: M.X && M.X.E.nivel, ms: activa && +activa.media.toFixed(1), completa: M.X && M.X.completa(), error: window.__error }),
  // para revisar un instante: t y ab de la pantalla, tv de la obra
  fijo(i, t, ab, tv = 0) { const s = S[i]; s.fijo = true; M.V.t = tv; M.V.pinta(); s.tapa.style.display = ""; clase(s, "en--texto", t >= TIEMPO[s.tipo].texto); s.di({ corre: true, fijo: [t, ab, tv > ARMA ? 2 : (tv - 2.3) / 2.9 + .01] }); } };
