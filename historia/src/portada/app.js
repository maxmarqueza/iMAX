// La portada: la nave en más de un millón de partículas azules sobre gris fino. Una sola toma; el movimiento corre solo
import { hayGL } from "../toma/gl.js"; import { crearVista } from "../reticula/vista.js"; import { escena } from "../reticula/nave.js"; import { crearMotor } from "./motor.js"; import { piezas } from "./piezas.js"; import { crearVida } from "./vida.js"; import { TOMA, ESCENA, crearFase } from "./ajustes.js";
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL(), S = [], espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const { raiz, lienzo } = s, t0 = performance.now(); try {
    const v = crearVista(TOMA), X = s.X = await crearMotor(lienzo, { ruta: raiz.dataset.base || "", escena: escena(ESCENA), piezas: piezas(), vista: v, tonos: { tinta: getComputedStyle(raiz).getPropertyValue("--tin").trim() || null } }); if (poco) X.fase = crearFase(true); s.V = crearVida(X); const caja = () => { const r = raiz.getBoundingClientRect(), t = raiz.querySelector(".pr__texto").getBoundingClientRect(); return [t.left - r.left, t.top - r.top, t.right - r.left, t.bottom - r.top]; };
    s.mide = () => { const W = lienzo.clientWidth; X.mide(caja()); s.W = W; s.H = lienzo.clientHeight; }; if (q.has("nivel")) X.E.nivel = +q.get("nivel"); s.mide(); while (!X.listo()) await espera(16); await Promise.race([document.fonts?.ready, espera(1200)]); s.mide(); await X.hayCorriente; if (poco || q.has("fijo")) await X.hayNave; X.alSembrar = () => { if (s.fijo && s.estado === "lista") s.V.pinta(); }; s.armar = Math.round(performance.now() - t0);
    new ResizeObserver(() => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; s.mide(); s.V.pinta(); }).observe(lienzo); if (poco || q.has("fijo")) s.fijo = true; if (poco) for (let i = 0; i < 60; i++) s.V.avanza(1 / 20); s.V.pinta(); s.estado = "lista"; raiz.classList.add("pr--lista");
  } catch (e) { console.error(e); window.__error = String(e.stack || e); s.estado = "falla"; raiz.classList.add("pr--sin3d"); }
}
for (const raiz of document.querySelectorAll(".reticula")) { const s = { raiz, lienzo: raiz.querySelector("canvas"), visto: false, ant: 0, media: 14, cuenta: -40 }; S.push(s); if (!gl) { raiz.classList.add("pr--sin3d"); continue; } new IntersectionObserver((l) => { for (const e of l) { if (e.isIntersecting) armar(s); if (e.intersectionRatio > .3) s.ya = true; s.visto = e.isIntersecting && s.ya; } }, { rootMargin: "80px", threshold: [0, .32] }).observe(raiz); s.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); s.estado = "falla"; raiz.classList.add("pr--sin3d"); }); }
function cuadro(ms) {
  requestAnimationFrame(cuadro); for (const s of S) { if (s.estado !== "lista" || s.fijo || !s.visto) { s.ant = 0; continue; } const d = s.ant ? ms - s.ant : 16; s.ant = ms; s.V.avanza(Math.min(.05, d / 1000)); s.V.pinta();
    if (d < 160 && !s.firme && !q.has("nivel") && ++s.cuenta > 0) { s.media += (d - s.media) * .07; if (s.cuenta >= 50) calidad(s, s.X.E); } }
}
// si el equipo no alcanza la velocidad, dibuja menos partículas (un poco más grandes): el tono se conserva. Si bajar no sirve de nada, lo lento es otra cosa y regresa a toda la calidad; si solo fue un momento, la recupera poco a poco
function calidad(s, E) {
  const piso = s.W < 700 ? .6 : .34, pon = (n) => { E.nivel = n; s.cuenta = -24; s.media = 15; };
  if (s.media > 21) { if (s.subio) { pon(s.subio); s.firme = true; } else if (E.nivel > piso) { s.ini ??= s.media; pon(Math.max(piso, E.nivel * (s.media > 34 ? .6 : .72))); } else if (s.ini && s.media > s.ini * .86) { pon(1); s.firme = true; } }
  else if (E.nivel < 1 && s.cuenta > 400) { s.subio = E.nivel; pon(Math.min(1, E.nivel * 1.35)); } else if (s.cuenta > 200) s.subio = null;
}
if (gl) requestAnimationFrame(cuadro);
window.__ret = { S, avanzar(i, seg, h = 1 / 30) { const s = S[i]; s.fijo = true; for (let k = 0; k < Math.round(seg / h); k++) s.V.avanza(h); s.V.pinta(); }, info: (i) => ({ estado: S[i].estado, armar: S[i].armar, nivel: S[i].X?.E.nivel, dpr: S[i].X?.E.dpr, ms: +S[i].media.toFixed(1) }) };
