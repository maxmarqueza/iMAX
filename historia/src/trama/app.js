// Portada en puntos de una sola tinta: un solo encuadre. Arma la opción A (nave) o la B (parque) en cada sección .trama de la página.
import { U, VIVA } from "../comun.js";
import { crearAtlas } from "../atlas.js";
import { estadoU, conU, hayGL } from "../viva/motor.js";
import { crearEscena } from "./escena.js";
import { crearInterfaz } from "./interfaz.js";

const q = new URLSearchParams(location.search), chico = matchMedia("(max-width: 860px), (pointer: coarse)").matches, poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo");
const respiro = () => new Promise((s) => (window.requestIdleCallback ? requestIdleCallback(() => s(), { timeout: 400 }) : setTimeout(s, 60)));
const raizFija = (s) => s.raiz.classList.add("trama--fija"), esAlto = (s) => (s.lienzo.clientWidth || innerWidth) < (s.lienzo.clientHeight || innerHeight) * 1.01;
let atlas = null; const secciones = [], gl = hayGL();

async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const lienzo = s.lienzo;
  try {
    const hoja = document.querySelector('link[rel="stylesheet"][href*="trama.css"]'); if (hoja && !hoja.sheet) await new Promise((ok) => { hoja.addEventListener("load", ok); hoja.addEventListener("error", ok); setTimeout(ok, 4000); });
    s.alto = esAlto(s);
    const base = s.raiz.dataset.base || "", op1 = s.raiz.dataset.opcion; atlas ||= crearAtlas(base); const a = await atlas; await respiro();
    s.U = estadoU(); s.U.uAtlas = a.atlas; s.U.uMascara = a.mascara;
    if (s.lienzo !== lienzo) return; const op = { lienzo, chico, alto: s.alto, sombraAMano: q.get("sombra") === "mano", nivel: +(q.get("nivel") || 0), op: op1 }, t0 = performance.now();
    s.esc = conU(s.U, () => { const e = crearEscena(op); e.textos = (l) => l.forEach((v, i) => { const d = e.M.dpr; U.uLr.value[i].set(v[0] * d, v[1] * d, v[2] * d, v[3] * d); }); return e; }); s.tArmar = Math.round(performance.now() - t0);
    s.ro = new ResizeObserver(() => { if (!s.esc || s.lienzo !== lienzo) return; if (esAlto(s) !== s.alto) { clearTimeout(s.gira); s.gira = setTimeout(() => s.esc && esAlto(s) !== s.alto && rearmar(s), 260); } const M = s.esc.M; if (s.lienzo.clientWidth !== M.W || s.lienzo.clientHeight !== M.H) { conU(s.U, () => M.medir()); s.ui?.limite(); if (s.fijo) conU(s.U, () => { s.esc.cuadro(0, s.t); s.ui.pinta(0); }); } }); s.ro.observe(lienzo);
    conU(s.U, () => { s.esc.cuadro(0.016, 0.5); s.esc.M.esperar(); });
    // prueba de velocidad al cargar: si un cuadro cuesta mucho, empieza en una calidad más ligera
    if (!q.has("nivel") && !q.has("fijo")) conU(s.U, () => { for (let i = 0; i < 5; i++) { const t = performance.now(); for (let k = 0; k < 2; k++) s.esc.cuadro(0.016, 0.52 + k * 0.016); s.esc.M.esperar(); const ms = (performance.now() - t) / 2; if (ms < 13 || !s.esc.M.bajar()) break; } });
    s.t = 0; s.estado = "lista"; s.ui?.lista(); s.ui?.limite(); document.fonts?.ready.then(() => s.ui?.limite()); s.raiz.classList.add("trama--lista");
    if (poco) { s.ui.limite(); conU(s.U, () => { s.esc.quieta(null); s.ui.pinta(0); }); s.fijo = true; return; }
    if (q.has("fijo")) { s.fijo = true; raizFija(s); } conU(s.U, () => s.esc.nacer());
  } catch (e) { console.error(e); window.__error = String(e.stack || e); s.estado = "falla"; s.raiz.classList.add("trama--sin3d"); }
}

// al girar el celular (o cambiar mucho la ventana) el acomodo es otro: se arma de nuevo en un lienzo limpio
function rearmar(s) {
  const viejo = s.esc.M.r, n = s.lienzo.cloneNode(false); s.ui?.poner(null); s.ro.disconnect(); s.raiz.classList.remove("trama--lista"); s.esc = null; s.estado = null; s.fijo = false; s.ant = 0; s.media = 14; s.cuenta = -40;
  s.lienzo.replaceWith(n); s.lienzo = n; oir(s); viejo.dispose(); viejo.forceContextLoss(); if (s.visto) armar(s);
}
function oir(s) { const l = s.lienzo; l.addEventListener("webglcontextlost", (e) => { if (l !== s.lienzo) return; e.preventDefault(); s.raiz.classList.remove("trama--lista"); }); l.addEventListener("webglcontextrestored", () => l === s.lienzo && s.raiz.classList.add("trama--lista")); }

for (const raiz of document.querySelectorAll(".trama")) {
  const s = { raiz, lienzo: raiz.querySelector(".trama__lienzo"), visto: 0, estado: null, t: 0, ant: 0, media: 14, cuenta: -40 }; secciones.push(s);
  s.con = (fn) => (s.esc ? conU(s.U, () => fn(s.esc)) : null); s.ui = crearInterfaz(raiz, s, { poco, fijo: q.has("fijo") });
  if (!gl) { raiz.classList.add("trama--sin3d"); continue; }
  new IntersectionObserver((l) => { for (const e of l) s.visto = e.isIntersecting ? e.intersectionRatio * e.boundingClientRect.height + 0.01 : 0; if (s.visto) armar(s); }, { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1], rootMargin: "60px" }).observe(raiz);
  oir(s);
}

// Un solo reloj: dibuja nada más la sección que más se ve
function paso(ms) {
  requestAnimationFrame(paso); let s = null; for (const x of secciones) if (x.estado === "lista" && !x.fijo && x.visto && (!s || x.visto > s.visto)) s = x;
  for (const x of secciones) if (x !== s) x.ant = 0; if (!s) return;
  const d = s.ant ? ms - s.ant : 16; s.ant = ms; const dt = Math.min(0.05, d / 1000); s.t += dt; s.ui.reloj(dt); conU(s.U, () => { s.esc.cuadro(dt, s.t); s.ui.pinta(dt); });
  // se adapta: si no alcanza la velocidad baja un nivel; si sobra y la lentitud fue pasajera, vuelve a subir (dos veces como mucho)
  if (d < 120 && ++s.cuenta > 0 && !q.has("nivel")) { s.media += (d - s.media) * 0.05; if (s.cuenta > 50 && s.media > 21.5) { s.cuenta = -30; s.media = 15; conU(s.U, () => { s.esc.M.bajar(); s.ui.limite(); }); s.bajas = (s.bajas || 0) + 1; } else if (s.bajas && s.cuenta > 420 && s.media < 17.4 && (s.subidas || 0) < 2) { s.subidas = (s.subidas || 0) + 1; s.bajas--; s.cuenta = -30; conU(s.U, () => { s.esc.M.subir(); s.ui.limite(); }); } }
}
if (gl) requestAnimationFrame(paso);

window.__viva = window.__trama = { secciones, U, VIVA,
  // para pruebas: congela y avanza a mano
  fijar(i, t = 0) { const s = secciones[i]; s.fijo = true; s.raiz.classList.add("trama--fija"); if (t) window.__trama.avanzar(i, t); },
  avanzar(i, seg, h = 1 / 60) { const s = secciones[i]; conU(s.U, () => { const n = Math.round(seg / h), M = s.esc.M, p = M.pintar; for (let k = 0; k < n; k++) { M.pintar = k === n - 1 ? p : () => {}; s.t += h; s.esc.cuadro(h, s.t); s.ui.pinta(h); } M.pintar = p; }); },
  info: (i) => { const s = secciones[i], M = s.esc.M; return { estado: s.estado, armar: s.tArmar, nivel: M.nivel, dpr: M.dpr, W: M.W, H: M.H, tri: M.r.info.render.triangles, llamadas: M.r.info.render.calls, ms: +s.media.toFixed(1), sombra: M.porEquipo ? "equipo" : "mano" }; } };
