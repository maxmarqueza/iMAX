// Portada institucional: una sola toma con luz real. Las partículas solo construyen la nave; después queda limpia y el patio trabaja. Nada depende del scroll ni del cursor
import { hayGL } from "../toma/gl.js"; import { crearMotor } from "./motor.js"; import { crearVida, ARMA, TOTAL } from "./vida.js"; import { OPS } from "./opciones.js";
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && !q.has("video"), S = [], espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
// sin aceleración gráfica se ve la misma portada en video (tools/graba-insti.mjs)
function enVideo(s) {
  if (s.video) return; s.estado = "video"; const { raiz, op } = s, alto = raiz.clientWidth / raiz.clientHeight < 1.02, b = (raiz.dataset.base || "") + "historia/insti/" + op + (alto ? "-alto" : ""), v = s.video = document.createElement("video"); raiz.classList.add("pr--video"); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "auto" }); if (poco) v.poster = b + ".webp?v=1"; else v.src = b + ".mp4?v=1"; v.className = "pr__video"; v.setAttribute("aria-hidden", "true"); s.lienzo.after(v);
  if (!poco) new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .15 }).observe(raiz);
}
async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const { raiz, lienzo, op } = s, t0 = performance.now(); try {
    const O = OPS[op], X = s.X = await crearMotor(lienzo, { ruta: raiz.dataset.base || "", op, O, tinta: getComputedStyle(raiz).getPropertyValue("--tin").trim() }); s.V = crearVida(X, O); const caja = () => { const r = raiz.getBoundingClientRect(), t = raiz.querySelector(".pr__texto").getBoundingClientRect(); return [t.left - r.left, t.top - r.top, t.right - r.left, t.bottom - r.top]; };
    s.mide = async () => { s.W = lienzo.clientWidth; s.H = lienzo.clientHeight; await X.mide(caja()); }; if (q.has("nivel")) X.E.nivel = +q.get("nivel"); await Promise.race([document.fonts?.ready, espera(1200)]); await s.mide(); while (!X.listo()) await espera(16); s.armar = Math.round(performance.now() - t0);
    new ResizeObserver(async () => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; await s.mide(); s.V.pinta(); }).observe(lienzo); if (poco || q.has("fijo")) s.fijo = true; if (poco) s.V.t = ARMA + 14; s.V.pinta(); s.estado = "lista"; raiz.classList.add("pr--lista");
  } catch (e) { console.error(e); window.__error = String(e.stack || e); enVideo(s); }
}
for (const raiz of document.querySelectorAll(".insti[data-op]")) { const s = { raiz, op: raiz.dataset.op, lienzo: raiz.querySelector("canvas"), visto: false, ant: 0, media: 14, cuenta: -40 }; S.push(s); if (!gl) { enVideo(s); continue; } new IntersectionObserver((l) => { for (const e of l) { if (e.isIntersecting) armar(s); if (e.intersectionRatio > .3) s.ya = true; s.visto = e.isIntersecting && s.ya; } }, { rootMargin: "80px", threshold: [0, .32] }).observe(raiz); s.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); enVideo(s); }); }
function cuadro(ms) {
  requestAnimationFrame(cuadro); for (const s of S) { if (s.estado !== "lista" || s.fijo || !s.visto) { s.ant = 0; continue; } const d = s.ant ? ms - s.ant : 16; s.ant = ms; s.V.avanza(Math.min(.05, d / 1000)); s.V.pinta(); if (d < 160 && !q.has("nivel") && ++s.cuenta > 0) { s.media += (d - s.media) * .07; if (s.cuenta > 50 && s.media > 22 && s.X.E.nivel > .5) { s.X.E.nivel = Math.max(.5, s.X.E.nivel * .75); s.X.escala(); s.cuenta = -30; s.media = 15; s.V.pinta(); } } }
}
if (gl) requestAnimationFrame(cuadro);
window.__in = { S, ARMA, TOTAL, a(i, t) { const s = S[i]; s.fijo = true; s.V.t = t; s.V.pinta(); }, info: (i) => ({ estado: S[i].estado, armar: S[i].armar, nivel: S[i].X?.E.nivel, dpr: S[i].X?.E.dpr, ms: +S[i].media.toFixed(1), error: window.__error }) };
