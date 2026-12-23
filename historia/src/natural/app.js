// Portada con colores reales: una sola toma por opción (data-op: a o b). Las partículas la construyen y el patio trabaja; al final de cada vuelta se deshace y se vuelve a armar. Nada depende del scroll ni del cursor
import { hayGL } from "../toma/gl.js"; import { crearMotor } from "./motor.js"; import { crearVida, ARMA, TOTAL, VUELTA } from "./vida.js";
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && !q.has("video"), S = [], espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
// sin aceleración gráfica se ve la misma portada en video (tools/graba-natural.mjs)
function enVideo(s) {
  if (s.video) return; s.estado = "video"; const { raiz } = s, alto = raiz.clientWidth / raiz.clientHeight < 1.02, b = (raiz.dataset.base || "") + "historia/natural/" + (raiz.dataset.op || "a") + (alto ? "-alta" : "-ancha"), v = s.video = document.createElement("video"); raiz.classList.add("pr--video"); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: "auto" }); if (poco) v.poster = b + ".webp?v=2"; else v.src = b + ".mp4?v=2"; v.className = "pr__video"; v.setAttribute("aria-hidden", "true"); s.lienzo.after(v);
  if (!poco) new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }, { threshold: .15 }).observe(raiz);
}
async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const { raiz, lienzo } = s, t0 = performance.now(); try {
    const X = s.X = await crearMotor(lienzo, { ruta: raiz.dataset.base || "", op: raiz.dataset.op || "a" }); s.V = crearVida(X); const caja = () => { const r = raiz.getBoundingClientRect(), t = raiz.querySelector(".pr__texto").getBoundingClientRect(); let a = t.right, b = t.left; const w = document.createTreeWalker(raiz.querySelector(".pr__texto"), 4); while (w.nextNode()) { const g = document.createRange(); g.selectNodeContents(w.currentNode); for (const q of g.getClientRects()) if (q.width > 1) { a = Math.min(a, q.left); b = Math.max(b, q.right); } } if (b <= a) { a = t.left; b = t.right; } return [a - r.left, t.top - r.top, b - r.left, t.bottom - r.top]; };          // ancho real de las letras, no el de la caja
    s.mide = async () => { s.W = lienzo.clientWidth; s.H = lienzo.clientHeight; await X.mide(caja()); }; if (q.has("nivel")) X.E.nivel = +q.get("nivel"); await Promise.race([document.fonts?.ready, espera(1200)]); await s.mide(); while (!X.listo()) await espera(16); s.armar = Math.round(performance.now() - t0);
    new ResizeObserver(async () => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; await s.mide(); s.V.pinta(); }).observe(lienzo); if (poco || q.has("fijo")) s.fijo = true; if (poco) s.V.t = ARMA + 14; s.V.pinta(); s.estado = "lista"; raiz.classList.add("pr--lista");
  } catch (e) { console.error(e); window.__error = String(e.stack || e); enVideo(s); }
}
for (const raiz of document.querySelectorAll(".natural")) { const s = { raiz, lienzo: raiz.querySelector("canvas"), visto: false, ant: 0, media: 14, cuenta: -40 }; S.push(s); if (!gl) { enVideo(s); continue; } new IntersectionObserver((l) => { for (const e of l) { if (e.isIntersecting) armar(s); if (e.intersectionRatio > .3) s.ya = true; s.visto = e.isIntersecting && s.ya; } }, { rootMargin: "80px", threshold: [0, .32] }).observe(raiz); s.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); enVideo(s); }); }
// si va lenta baja la nitidez; si bajarla no sirvió es que el navegador limita los cuadros (ahorro de batería) y regresa a la nitidez completa; si solo estaba ocupada la computadora, la recupera después (dos intentos)
function ajusta(s, d) {
  const E = s.X.E, pon = (n) => { E.nivel = n; s.X.escala(); s.cuenta = -30; s.media = 15; s.V.pinta(); }; s.media += (d - s.media) * .07; if (s.cuenta < 51) return;
  if (s.antes && s.media > s.antes[1] * .86) { s.tope = s.media * 1.3; const n = s.antes[0]; s.antes = null; pon(n); }
  else if (s.media > (s.tope || 22) && E.nivel > .5) { s.antes = [E.nivel, s.media]; pon(Math.max(.5, E.nivel * .75)); }
  else { s.antes = null; if (s.cuenta > 220 && s.media < 17.8 && E.nivel < 1 && (s.sube || 0) < 2) { s.sube = (s.sube || 0) + 1; pon(Math.min(1, E.nivel / .75)); } }
}
function cuadro(ms) {
  requestAnimationFrame(cuadro); for (const s of S) { if (s.estado !== "lista" || s.fijo || !s.visto) { s.ant = 0; continue; } const d = s.ant ? ms - s.ant : 16; s.ant = ms; s.V.avanza(Math.min(.05, d / 1000)); s.V.pinta(); if (d < 160 && !q.has("nivel") && ++s.cuenta > 0) ajusta(s, d); }
}
if (gl) requestAnimationFrame(cuadro);
window.__na = { S, ARMA, TOTAL, VUELTA, a(i, t) { const s = S[i]; s.fijo = true; s.V.t = t; s.V.pinta(); }, info: (i) => ({ estado: S[i].estado, armar: S[i].armar, nivel: S[i].X?.E.nivel, dpr: S[i].X?.E.dpr, ms: +S[i].media.toFixed(1), error: window.__error }) };
