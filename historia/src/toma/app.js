// Portada de una sola toma: la nave renderizada con luz real, que se construye, se abre y opera frente al visitante
import { hayGL } from "./gl.js";
import { crearEscena } from "./escena.js";
import { crearInterfaz } from "./interfaz.js";

const q = new URLSearchParams(location.search), chico = matchMedia("(max-width: 860px), (pointer: coarse) and (max-height: 860px)").matches, poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && "DecompressionStream" in window, secciones = [];
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const lienzo = s.lienzo, t0 = performance.now(), tarde = setTimeout(() => s.raiz.classList.add("toma--espera"), 7000), lista = () => { clearTimeout(tarde); s.estado = "lista"; s.raiz.classList.add("toma--lista"); setTimeout(() => s.raiz.classList.remove("toma--espera"), 900); };          // conexión muy lenta: mientras tanto se ve la nave terminada
  try {
    const hoja = document.querySelector('link[rel="stylesheet"][href*="toma.css"]'); if (hoja && !hoja.sheet) await new Promise((ok) => { hoja.addEventListener("load", ok); hoja.addEventListener("error", ok); setTimeout(ok, 4000); });
    const e = await crearEscena(lienzo, { ruta: (s.raiz.dataset.base || "") + "historia/toma/", chico, sombraAMano: q.get("sombra") === "mano", quieta: poco, dprMax: chico ? 2.5 : 2 }); if (s.lienzo !== lienzo) return e.fuera(); s.esc = e;
    while (!e.listo()) await espera(30);                                      // los programas se preparan sin trabar la página
    if (q.has("fijo") || poco) while (e.falta.size) { e.surte(20); await espera(30); }
    s.tArmar = Math.round(performance.now() - t0); s.ui.limite(true); if (q.has("nivel")) { e.medir.nivel = +q.get("nivel"); e.mide(); }
    s.ro = new ResizeObserver(() => { const m = e.medir; if (s.lienzo !== lienzo || (lienzo.clientWidth === m.W && lienzo.clientHeight === m.H)) return; e.mide(); s.ui.limite(true); if (s.fijo) { e.cuadro(0); s.ui.pinta(0); } }); s.ro.observe(lienzo); document.fonts?.ready.then(() => s.ui.limite(true));
    if (poco) { e.pon(1); e.cuadro(.016); e.E.rel = 30; e.cuadro(.016); s.ui.lista(); s.ui.pinta(0); s.fijo = true; lista(); return; }
    e.cuadro(.001); e.espera();
    const tarda = () => { const t = performance.now(); e.cuadro(.001); e.cuadro(.001); e.espera(); return (performance.now() - t) / 2 > 26; };
    if (!q.has("nivel") && !q.has("fijo")) for (let i = 0; i < 3 && tarda() && tarda() && tarda() && e.baja(); i++) s.bajas = 1;      // equipo lento: empieza más ligero
    s.t = 0; lista(); if (q.has("fijo")) { s.fijo = true; s.raiz.classList.add("toma--fija"); } s.ui.lista();
  } catch (e) { clearTimeout(tarde); console.error(e); window.__error = String(e.stack || e); s.estado = "falla"; s.raiz.classList.add("toma--sin3d"); }
}

for (const raiz of document.querySelectorAll(".toma")) {
  const s = { raiz, lienzo: raiz.querySelector(".toma__lienzo"), visto: 0, estado: null, t: 0, ant: 0, media: 14, cuenta: -60 }; secciones.push(s);
  s.con = (fn) => (s.esc ? fn(s.esc) : null); s.ui = crearInterfaz(raiz, s, { poco, fijo: q.has("fijo"), chico }); if (!gl) { raiz.classList.add("toma--sin3d"); continue; }
  new IntersectionObserver((l) => { for (const e of l) s.visto = e.isIntersecting; if (s.visto) armar(s); }, { rootMargin: "60px" }).observe(raiz);
  s.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); s.estado = "falla"; raiz.classList.add("toma--sin3d"); });
}

function paso(ms) {
  requestAnimationFrame(paso);
  for (const s of secciones) {
    if (s.estado !== "lista" || s.fijo || !s.visto) { s.ant = 0; continue; } const d = s.ant ? ms - s.ant : 16; s.ant = ms; const dt = Math.min(.05, d / 1000); s.t += dt; s.ui.reloj(dt); s.esc.cuadro(dt); s.ui.pinta(dt);
    // se adapta: si no alcanza la velocidad dibuja con menos puntos; si sobra, vuelve a subir poco a poco hasta que ya no convenga
    if (d < 120 && ++s.cuenta > 0 && !q.has("nivel")) { s.media += (d - s.media) * .05; if (s.cuenta > 50 && s.media > 21.5) { s.cuenta = -40; s.media = 15; s.esc.baja(); s.bajas = (s.bajas || 0) + 1; s.quieta = s.subidas; } else if (s.esc.medir.nivel && !s.quieta && s.cuenta > 360 && s.media < 17.2) { s.subidas = (s.subidas || 0) + 1; s.cuenta = -40; s.esc.sube(); } }
  }
}
if (gl) requestAnimationFrame(paso);

window.__viva = window.__toma = { secciones,
  fijar(i, t = 0) { const s = secciones[i]; s.fijo = true; s.raiz.classList.add("toma--fija"); if (t) window.__toma.avanzar(i, t); },
  avanzar(i, seg, h = 1 / 60) { const s = secciones[i], n = Math.max(1, Math.round(seg / h)); for (let k = 0; k < n; k++) { s.t += h; s.ui.reloj(h); s.esc.cuadro(h, k === n - 1); s.ui.pinta(h); } },
  info: (i) => { const s = secciones[i], e = s.esc; return { estado: s.estado, armar: s.tArmar, nivel: e.medir.nivel, dpr: e.medir.dpr, W: e.medir.W, H: e.medir.H, ms: +s.media.toFixed(1), sombra: e.compara ? "equipo" : "mano", abiertas: e.Q.abiertas, u: +e.E.u.toFixed(3) }; } };
