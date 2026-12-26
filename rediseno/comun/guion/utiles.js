// Piezas chicas que usa todo el sitio. Se importan así:  import { avance, alVer } from "../../comun/guion/utiles.js"
export const raiz = document.documentElement;
export const $ = (s, d = document) => d.querySelector(s);
export const $$ = (s, d = document) => [...d.querySelectorAll(s)];
const mq = q => matchMedia(q);
export const quieto = () => mq("(prefers-reduced-motion: reduce)").matches;                  // quien pide menos movimiento
export const fino = () => mq("(hover: hover) and (pointer: fine)").matches;                  // ratón o trackpad
export const acota = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mezcla = (a, b, t) => a + (b - a) * t;
export const tramo = (x, a, b) => acota((x - a) / (b - a));                                  // qué tanto va x entre a y b, de 0 a 1
export const suave = t => t * t * (3 - 2 * t);
export const espera = ms => new Promise(r => setTimeout(r, ms));
// Safari recién abierto dice que la foto ya está, pero al copiarla a un lienzo sale vacía: espera a que de verdad se pueda copiar (o al tope)
export async function copiable(img, tope = 1500) { const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true }), t = performance.now(); c.width = c.height = 1; for (;;) { g.drawImage(img, 0, 0, 1, 1); if (g.getImageData(0, 0, 1, 1).data[3]) return true; if (performance.now() - t > tope) return false; await espera(40); } }
export const siguiente = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

// curvas de CSS, para usarlas dentro de un cuadro
export function bezier(x1, y1, x2, y2) {
  const c = (a, b, t) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  return x => { if (x <= 0) return 0; if (x >= 1) return 1; let a = 0, b = 1, t = x; for (let i = 0; i < 18; i++) { const e = c(x1, x2, t) - x; if (Math.abs(e) < 1e-4) break; if (e > 0) b = t; else a = t; t = (a + b) / 2; } return c(y1, y2, t); };
}
export const curva = { principal: bezier(.16, 1, .3, 1), ui: bezier(.2, 0, 0, 1), paso: bezier(.7, 0, .2, 1), sube: bezier(.2, .8, .2, 1) };

// Un solo reloj para todo lo que corre por cuadro. fn(ahora, dt): si regresa false, se detiene. Regresa cómo pararlo.
const tareas = new Set(); let corre = 0, antes = 0;
function pulso(t) { const dt = Math.min(64, t - antes || 16); antes = t; for (const f of tareas) if (f(t, dt) === false) tareas.delete(f); corre = tareas.size ? requestAnimationFrame(pulso) : 0; }
export function cuadro(fn) { tareas.add(fn); if (!corre) { antes = performance.now(); corre = requestAnimationFrame(pulso); } return () => tareas.delete(fn); }
export const anima = (ms, fn, c = curva.principal) => new Promise(ok => { const t0 = performance.now(); cuadro(t => { const p = acota((t - t0) / ms); fn(c(p), p); if (p >= 1) { ok(); return false; } }); });

// Una vez que se ve (20 % por omisión)
export function alVer(els, fn, { umbral = .2, margen = "0px", una = true } = {}) {
  const lista = els instanceof Element ? [els] : [...els], ojo = new IntersectionObserver(v => { for (const e of v) { if (una) { if (e.isIntersecting) { ojo.unobserve(e.target); fn(e.target); } } else fn(e.target, e.isIntersecting); } }, { threshold: umbral, rootMargin: margen });
  lista.forEach(e => ojo.observe(e)); return () => ojo.disconnect();
}

/* Movimiento atado al scroll.  avance(el, p => …, { modo })   p va de 0 a 1 y regresa igual al subir.
   modo "fija":  el elemento es más alto que la pantalla y adentro lleva algo pegado (sticky): 0 cuando toca arriba, 1 cuando se suelta
   modo "pasa":  0 cuando asoma por abajo, 1 cuando sale por arriba
   modo "entra": 0 cuando asoma por abajo, 1 cuando su orilla de arriba llega arriba de la pantalla */
const atados = new Set(); let pide = 0;
function mide() { pide = 0; const h = innerHeight; for (const a of atados) { const r = a.el.getBoundingClientRect(); let p; if (a.modo === "pasa") p = (h - r.top) / (h + r.height); else if (a.modo === "entra") p = (h - r.top) / h; else p = r.height > h ? -r.top / (r.height - h) : (r.top <= 0 ? 1 : 0); p = acota(p); if (p !== a.p) { a.p = p; a.fn(p, r); } } }
const pideMedir = () => { pide ||= requestAnimationFrame(mide); };
export function avance(el, fn, { modo = "fija" } = {}) { if (!atados.size) { addEventListener("scroll", pideMedir, { passive: true }); addEventListener("resize", pideMedir); } const a = { el, fn, modo, p: -1 }; atados.add(a); pideMedir(); return () => atados.delete(a); }

const fotos = new Map();
export const carga = src => { if (!fotos.has(src)) fotos.set(src, new Promise((ok, mal) => { const i = new Image(); i.decoding = "async"; i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = () => { fotos.delete(src); mal(new Error("no cargó " + src)); }; i.src = src; })); return fotos.get(src); };
export const foco = t => { const v = { left: 0, top: 0, center: .5, right: 1, bottom: 1 }, p = String(t || "50% 50%").trim().split(/\s+/).map(x => x in v ? v[x] : /%$/.test(x) ? parseFloat(x) / 100 : .5); return [p[0] ?? .5, p[1] ?? .5]; };
