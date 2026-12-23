// Portada a color: una sola toma. Las partículas forman todo el dibujo, luego el patio trabaja solo, y a media vuelta el dibujo se deshace y se vuelve a formar. Nada depende del scroll ni del cursor
import { hayGL } from "../toma/gl.js"; import { crearVista } from "../reticula/vista.js"; import { crearMotor } from "./motor.js"; import { piezas } from "../sobria/piezas.js"; import { crearVida, ARMA as SA, CICLO } from "../sobria/vida.js"; import { OPS } from "./opciones.js";
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL() && !q.has("video"), S = [], espera = (ms) => new Promise((ok) => setTimeout(ok, ms)), VER = "2";
export const VUELTA = CICLO / 3, HECHO = 8, SE_VA = 2.2;
const reloj = (t) => { const f = ((t % VUELTA) + VUELTA) % VUELTA, u = (f - (VUELTA - SE_VA)) / SE_VA; return u > 0 ? HECHO * (1 - u) ** 1.25 : Math.min(f, HECHO) + (f > HECHO ? .1 : 0); };
// sin aceleración gráfica se ve la misma portada en video (tools/graba-dibujo.mjs)
function enVideo(s) {
  if (s.video) return; s.estado = "video"; const { raiz, op } = s, alto = raiz.clientWidth / raiz.clientHeight < 1.02, b = (raiz.dataset.base || "") + "historia/dibujo/" + op + (alto ? "-alto" : ""), v = s.video = document.createElement("video"); raiz.classList.add("pr--video"); Object.assign(v, { muted: true, playsInline: true, loop: true, preload: "auto" }); const foto = () => { v.poster = b + ".webp?v=" + VER; }; if (poco) foto(); v.addEventListener("error", foto); if (!poco) v.src = b + ".mp4?v=" + VER; v.className = "pr__video"; v.setAttribute("aria-hidden", "true"); s.lienzo.after(v);
  if (!poco) new IntersectionObserver((l) => { for (const e of l) e.isIntersecting ? v.play().catch(foto) : v.pause(); }, { threshold: .35 }).observe(raiz);
}
// grabado: ya formado, un brillo recorre la nave y las líneas adelgazan y engruesan a su paso
const brillo = (t) => { const f = ((t % VUELTA) + VUELTA) % VUELTA - HECHO + .6, u = (f % 6.6) / 4.8; return f > 0 && u < 1 && f < 13 ? 1.5 * u - .22 : undefined; };
const pinta = (s) => { s.X.arma = reloj(s.t); if (!s.prueba) s.X.brillo = brillo(s.t); s.V.r = s.V.t = SA + s.t; s.V.pinta(); };
async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const { raiz, lienzo, op } = s, t0 = performance.now(); try {
    const O = OPS[op], X = s.X = await crearMotor(lienzo, { ruta: raiz.dataset.base || "", op, O, escena: O.escena(), piezas: piezas(O), vista: crearVista(O.toma), tinta: getComputedStyle(raiz).getPropertyValue("--tin").trim() }); s.V = crearVida(X, O); const caja = () => { const r = raiz.getBoundingClientRect(), t = raiz.querySelector(".pr__texto").getBoundingClientRect(); return [t.left - r.left, t.top - r.top, t.right - r.left, t.bottom - r.top]; };
    s.mide = () => { X.mide(caja()); s.W = lienzo.clientWidth; s.H = lienzo.clientHeight; }; if (q.has("nivel")) X.E.nivel = +q.get("nivel"); await Promise.race([document.fonts?.ready, espera(1200)]); s.mide(); while (!X.listo()) await espera(16); await X.hayNave; X.alSembrar = () => { if (s.fijo && s.estado === "lista") pinta(s); }; s.armar = Math.round(performance.now() - t0);
    new ResizeObserver(() => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; s.mide(); pinta(s); }).observe(lienzo); if (poco || q.has("fijo")) s.fijo = true; if (poco) s.t = 12; pinta(s); s.estado = "lista"; raiz.classList.add("pr--lista");
  } catch (e) { console.error(e); window.__error = String(e.stack || e); enVideo(s); }
}
for (const raiz of document.querySelectorAll(".reticula[data-op]")) { const s = { raiz, op: raiz.dataset.op, lienzo: raiz.querySelector("canvas"), t: 0, visto: false, ant: 0, media: 14, cuenta: -40 }; S.push(s); if (!gl) { enVideo(s); continue; } new IntersectionObserver((l) => { for (const e of l) { if (e.isIntersecting) armar(s); if (e.intersectionRatio > .3) s.ya = true; s.visto = e.isIntersecting && s.ya; } }, { rootMargin: "80px", threshold: [0, .32] }).observe(raiz); s.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); enVideo(s); }); }
function cuadro(ms) {
  requestAnimationFrame(cuadro); for (const s of S) { if (s.estado !== "lista" || s.fijo || !s.visto) { s.ant = 0; continue; } const d = s.ant ? ms - s.ant : 16; s.ant = ms; s.t += Math.min(.05, d / 1000); pinta(s); if (d < 160 && !s.firme && !q.has("nivel") && ++s.cuenta > 0) { s.media += (d - s.media) * .07; if (s.cuenta >= 50) calidad(s, s.X.E); } }
}
// si el equipo no alcanza la velocidad, dibuja menos puntos, un poco más grandes: el tono se conserva
function calidad(s, E) { const piso = s.W < 700 ? .6 : .34, pon = (n) => { E.nivel = n; s.cuenta = -24; s.media = 15; }; if (s.media > 21) { if (s.subio) { pon(s.subio); s.firme = true; } else if (E.nivel > piso) { s.ini ??= s.media; pon(Math.max(piso, E.nivel * (s.media > 34 ? .6 : .72))); } else if (s.ini && s.media > s.ini * .86) { pon(1); s.firme = true; } } else if (E.nivel < 1 && s.cuenta > 400) { s.subio = E.nivel; pon(Math.min(1, E.nivel * 1.35)); } else if (s.cuenta > 200) s.subio = null; }
if (gl) requestAnimationFrame(cuadro);
window.__di = { S, VUELTA, a(i, t) { const s = S[i]; s.fijo = true; s.t = t; pinta(s); }, info: (i) => ({ estado: S[i].estado, armar: S[i].armar, nivel: S[i].X?.E.nivel, dpr: S[i].X?.E.dpr, n: S[i].X?.D.n, m: S[i].X?.D.m, donde: S[i].X?.D.donde, ms: +S[i].media.toFixed(1) }) };
