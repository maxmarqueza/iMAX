// Portada: la nave en puntos reticulados azules sobre gris fino. Una toma fija por opción; el movimiento corre solo
import { hayGL } from "../toma/gl.js"; import { crearVista } from "./vista.js"; import { crearMotor } from "./motor.js"; import { escena } from "./nave.js"; import { piezas, crearVida } from "./vida.js"; import { TOMAS } from "./tomas.js";
const q = new URLSearchParams(location.search), poco = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), gl = hayGL(), S = [], espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
let gris = /^[0-9a-f]{6}$/i.test(q.get("gris") || "") ? "#" + q.get("gris") : null;
async function armar(s) {
  if (s.estado) return; s.estado = "armando"; const { raiz, lienzo } = s; if (gris) raiz.style.setProperty("--pag", gris); const t0 = performance.now(); try {
    const letra = raiz.dataset.toma || "a", T = TOMAS[letra], v = crearVista(T), X = s.X = await crearMotor(lienzo, { ruta: raiz.dataset.base || "", escena: escena(T.escena), piezas: piezas(), vista: v, letra, op: T.op || 0, tonos: { pag: gris, liso: raiz.classList.contains("reticula--lisa") } }); s.V = crearVida(X, letra); const caja = () => { const r = raiz.getBoundingClientRect(), t = raiz.querySelector(".pr__texto").getBoundingClientRect(); return [t.left - r.left, t.top - r.top, t.right - r.left, t.bottom - r.top]; };
    s.mide = () => { const W = lienzo.clientWidth; X.E.paso = T.paso?.(W, lienzo.clientHeight) ?? (W < 700 ? 2.1 : 2.6); X.E.grueso = W < 700 ? .85 : 1; X.mide(caja()); s.W = W; s.H = lienzo.clientHeight; }; if (q.has("nivel")) X.E.nivel = +q.get("nivel"); s.mide(); while (!X.listo()) await espera(16); await Promise.race([document.fonts?.ready, espera(1200)]); s.mide(); s.armar = Math.round(performance.now() - t0);
    new ResizeObserver(() => { if (lienzo.clientWidth === s.W && lienzo.clientHeight === s.H) return; s.mide(); s.V.pinta(); }).observe(lienzo); if (poco || q.has("fijo")) { s.fijo = true; } if (poco) { for (let i = 0; i < 220; i++) s.V.avanza(1 / 20); } s.V.pinta(); s.estado = "lista"; raiz.classList.add("pr--lista");
  } catch (e) { console.error(e); window.__error = String(e.stack || e); s.estado = "falla"; raiz.classList.add("pr--sin3d"); }
}
for (const raiz of document.querySelectorAll(".reticula")) { const s = { raiz, lienzo: raiz.querySelector("canvas"), visto: false, ant: 0, media: 14, cuenta: -60 }; S.push(s); if (!gl) { raiz.classList.add("pr--sin3d"); continue; } new IntersectionObserver((l) => { for (const e of l) s.visto = e.isIntersecting; if (s.visto) armar(s); }, { rootMargin: "80px" }).observe(raiz); s.lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); s.estado = "falla"; raiz.classList.add("pr--sin3d"); }); }
function cuadro(ms) {
  requestAnimationFrame(cuadro); for (const s of S) { if (s.estado !== "lista" || s.fijo || !s.visto) { s.ant = 0; continue; } const d = s.ant ? ms - s.ant : 16; s.ant = ms; s.V.avanza(Math.min(.05, d / 1000)); s.V.pinta();
    // si el equipo no alcanza la velocidad, dibuja a menos resolución
    if (d < 120 && ++s.cuenta > 0 && !q.has("nivel")) { s.media += (d - s.media) * .05; if (s.cuenta > 50 && s.media > 22 && s.X.E.nivel > .5) { s.cuenta = -40; s.media = 15; s.X.E.nivel *= .8; s.mide(); } } }
}
if (gl) requestAnimationFrame(cuadro);
window.__ret = { S, tono(h) { gris = h; for (const s of S) { s.raiz.style.setProperty("--pag", h); if (s.estado === "lista") { s.X.tono(h); s.V.pinta(); } } }, avanzar(i, seg, h = 1 / 30) { const s = S[i]; s.fijo = true; for (let k = 0; k < Math.round(seg / h); k++) s.V.avanza(h); s.V.pinta(); }, info: (i) => ({ estado: S[i].estado, armar: S[i].armar, nivel: S[i].X?.E.nivel, dpr: S[i].X?.E.dpr, ms: +S[i].media.toFixed(1) }) };
