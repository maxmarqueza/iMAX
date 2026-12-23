// Portada: un parque industrial hecho de partículas azules, en una sola toma fija e interactiva
import { hayGL } from "../toma/gl.js";
import { crearEscena as completa } from "./escena.js";
import { crearEscena as porCapas } from "../capas/escena.js";
import { crearInterfaz } from "./interfaz.js";
const crearEscena = __CAPAS__ ? porCapas : completa, CARPETA = __CAPAS__ ? "historia/capas/" : "historia/parque/";
const q = new URLSearchParams(location.search), chico = matchMedia("(max-width: 860px), (pointer: coarse) and (max-height: 860px)").matches, poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && "DecompressionStream" in window, secciones = [], espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const { lienzo, raiz } = s, t0 = performance.now(), lista = () => { s.estado = "lista"; raiz.classList.add("parque--lista"); };
  try {
    const hoja = document.querySelector('link[rel="stylesheet"][href*="parque.css"]'); if (hoja && !hoja.sheet) await new Promise((ok) => { hoja.addEventListener("load", ok); hoja.addEventListener("error", ok); setTimeout(ok, 4000); }); await Promise.race([document.fonts?.ready, espera(1200)]);
    const e = s.esc = await crearEscena(lienzo, { ruta: (raiz.dataset.base || "") + CARPETA, dprMax: chico ? 3 : 2, quieta: poco, textos: () => s.ui.textos(), fuerza: q.get("juego") }); while (!e.listo()) await espera(20); s.tArmar = Math.round(performance.now() - t0); if (q.has("nivel")) { e.medir.nivel = +q.get("nivel"); e.mide(); }
    s.ro = new ResizeObserver(() => { const m = e.medir; if (lienzo.clientWidth === m.W && lienzo.clientHeight === m.H) return; e.mide(); s.ui.mide(); if (s.fijo) { e.cuadro(0); s.ui.pinta(0); } }); s.ro.observe(lienzo); document.fonts?.ready.then(() => { e.mide(); s.ui.mide(); });
    if (poco) { for (let i = 0; i < 240; i++) e.cuadro(1 / 20, false); e.cuadro(1 / 60); s.fijo = true; lista(); s.ui.lista(); s.ui.pinta(0); return; }
    e.cuadro(.001); e.espera(); const tarda = () => { const t = performance.now(); e.cuadro(.0005); e.cuadro(.0005); e.espera(); return (performance.now() - t) / 2 > 24; }; if (!q.has("nivel") && !q.has("fijo")) for (let i = 0; i < 2 && tarda() && tarda() && e.baja(); i++) s.bajas = i + 1;
    e.E.intro = 0; lista(); if (q.has("fijo")) { s.fijo = true; raiz.classList.add("parque--fija"); } s.ui.lista();
  } catch (e) { console.error(e); window.__error = String(e.stack || e); s.estado = "falla"; raiz.classList.add("parque--sin3d"); }
}
for (const raiz of document.querySelectorAll(__CAPAS__ ? ".parque3d.capas3d" : ".parque3d:not(.capas3d)")) {
  const s = { raiz, lienzo: raiz.querySelector(".pq__lienzo"), visto: 0, estado: null, ant: 0, media: 14, cuenta: -90 }; secciones.push(s); s.con = (fn) => (s.esc && s.estado === "lista" ? fn(s.esc) : null); s.ui = crearInterfaz(raiz, s, { poco, chico, fijo: q.has("fijo") }); if (!gl) { raiz.classList.add("parque--sin3d"); continue; }
  new IntersectionObserver((l) => { for (const e of l) s.visto = e.isIntersecting; if (s.visto) armar(s); }, { rootMargin: "60px" }).observe(raiz); s.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); s.estado = "falla"; raiz.classList.add("parque--sin3d"); });
}
function cuadro(ms) {
  requestAnimationFrame(cuadro); for (const s of secciones) {
    if (s.estado !== "lista" || s.fijo || !s.visto) { s.ant = 0; continue; } const d = s.ant ? ms - s.ant : 16; s.ant = ms; const dt = Math.min(.05, d / 1000); s.ui.reloj(dt); s.esc.cuadro(dt); s.ui.pinta(dt);
    // si el equipo no alcanza la velocidad, dibuja a menos resolución
    if (d < 120 && ++s.cuenta > 0 && !q.has("nivel")) { s.media += (d - s.media) * .05; if (s.cuenta > 50 && s.media > 22) { s.cuenta = -40; s.media = 15; s.esc.baja(); s.bajas = (s.bajas || 0) + 1; } }
  }
}
if (gl) requestAnimationFrame(cuadro);
const yo = { secciones, fijar(i, t = 0) { const s = secciones[i]; s.fijo = true; s.raiz.classList.add("parque--fija"); if (t) yo.avanzar(i, t); }, avanzar(i, seg, h = 1 / 60) { const s = secciones[i], n = Math.max(1, Math.round(seg / h)); for (let k = 0; k < n; k++) { s.ui.reloj(h); s.esc.cuadro(h, k === n - 1); s.ui.pinta(h); } }, info: (i) => { const s = secciones[i], e = s.esc; return { estado: s.estado, armar: s.tArmar, juego: e.nombre, n: e.n, nivel: e.medir.nivel, dpr: e.medir.dpr, W: e.medir.W, H: e.medir.H, s: +e.V.s.toFixed(3), ms: +s.media.toFixed(1), autos: e.trafico.autos.length }; } };
// herramientas de prueba: con las dos opciones en la página, manda la A (?v=b deja sola la B)
if (__CAPAS__) window.__capas = yo; if (secciones.length && (!__CAPAS__ || !window.__parque)) window.__viva = window.__parque = yo;
