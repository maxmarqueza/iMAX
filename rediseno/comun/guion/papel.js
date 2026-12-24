// Sobre el papel, la retícula de puntos solo se ve cerca del cursor.
import { $$, raiz, quieto, fino } from "./utiles.js";
export function inicia() {
  if (quieto() || !fino()) return; const H = $$(".hoja"); if (!H.length) return; let x = 0, y = 0, pide = 0;
  const pon = () => { pide = 0; let dentro = false; for (const h of H) { const r = h.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; h.style.setProperty("--lx", x + "px"); h.style.setProperty("--ly", y + "px"); h.style.setProperty("--hx", r.left + "px"); h.style.setProperty("--hy", r.top + "px"); if (y > r.top && y < r.bottom) dentro = true; } raiz.classList.toggle("lente", dentro); };
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; x = e.clientX; y = e.clientY; pide ||= requestAnimationFrame(pon); }, { passive: true }); addEventListener("scroll", () => { if (raiz.classList.contains("lente")) pide ||= requestAnimationFrame(pon); }, { passive: true }); raiz.addEventListener("pointerleave", () => raiz.classList.remove("lente"));
}
