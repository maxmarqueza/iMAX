// Rueda del ratón suave: cada paso se alcanza con una curva exponencial de 130 ms. En pantallas táctiles manda el dedo, sin tocar nada.
import { raiz, quieto, fino, acota } from "./utiles.js";
const TAU = 130; let meta = scrollY, va = scrollY, puesto = -1, corre = false, antes = 0, guiado = false, turno = 0;
const tope = () => raiz.scrollHeight - innerHeight, pon = y => { puesto = Math.round(y); scrollTo({ top: y, behavior: "instant" }); };
const conScroll = e => { for (; e && e !== document.body && e !== raiz; e = e.parentElement) if (e.scrollHeight > e.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(e).overflowY)) return true; return false; };
function sigue(t) { if (!corre) return; const dt = Math.min(64, t - (antes || t)); antes = t; va += (meta - va) * (1 - Math.exp(-dt / TAU)); if (Math.abs(meta - va) < .35) { va = meta; corre = false; } pon(va); if (corre) requestAnimationFrame(sigue); }
const reglas = []; export const alRodar = fn => reglas.push(fn);          // una página puede frenar o cambiar el paso: fn(delta, meta, evento) → delta
export function detente() { turno++; guiado = corre = false; meta = va = scrollY; }
export function irA(y, ms = 900, curva) {                                  // recorrido guiado, por ejemplo hasta una sección
  y = acota(y, 0, tope()); if (quieto()) { scrollTo({ top: y, behavior: "instant" }); return Promise.resolve(); }
  const y0 = scrollY, t0 = performance.now(), mio = ++turno, c = curva || (t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2); corre = false; guiado = true;
  return new Promise(ok => { const f = t => { if (mio !== turno) return ok(false); const p = acota((t - t0) / ms); pon(y0 + (y - y0) * c(p)); if (p < 1) return requestAnimationFrame(f); guiado = false; meta = va = scrollY; ok(true); }; requestAnimationFrame(f); });
}
export function inicia() {
  addEventListener("touchstart", () => guiado && detente(), { passive: true });
  if (quieto() || !fino()) return;
  addEventListener("wheel", e => {
    if (e.ctrlKey || e.defaultPrevented) return;
    if (raiz.classList.contains("se-va")) return e.preventDefault();
    if (raiz.classList.contains("fija")) { if (!e.target.closest?.("[data-rueda]")) e.preventDefault(); return; }  // ventana de contacto abierta
    if (guiado) return e.preventDefault();
    if (e.target.closest?.("[data-rueda]") || conScroll(e.target) || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault(); let d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1); if (!corre) meta = va = scrollY;
    for (const f of reglas) d = f(d, meta, e) ?? d; if (!d && !corre) return;
    meta = acota(meta + d, 0, tope()); if (!corre) { corre = true; antes = 0; requestAnimationFrame(sigue); }
  }, { passive: false });
  addEventListener("scroll", () => { if (corre && !guiado && Math.abs(scrollY - puesto) > 1) { corre = false; meta = va = scrollY; } }, { passive: true });
  addEventListener("resize", () => { if (!guiado) meta = va = scrollY; });
}
