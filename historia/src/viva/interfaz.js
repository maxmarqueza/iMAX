// Textos y toques de la portada viva. Los verbos del título (rentar, comprar, construir) son los controles de la escena.
import gsap from "gsap";
import { hover, press, animate } from "motion";
import { lim } from "../util.js";

const VACIO = -0.08, LLENO = 1.5, ORDEN = ["rentar", "comprar", "construir", null], DURA = { rentar: 7.5, comprar: 6.5, construir: 9, null: 11 };

// Parte el título en palabras sin perder los botones que lleva adentro
function partir(h) {
  const t = h.textContent.trim().replace(/\s+/g, " "), out = []; h.setAttribute("aria-label", t);
  for (const n of [...h.childNodes]) {
    if (n.nodeType === 1) { n.classList.add("pal"); out.push(n); continue; }                     // verbo con su coma: van juntos
    const f = document.createDocumentFragment(); for (const p of n.textContent.split(/(\s+)/)) { if (!p) continue; if (/^\s+$/.test(p)) { f.append(" "); continue; } const s = document.createElement("span"); s.className = "pal"; s.setAttribute("aria-hidden", "true"); s.textContent = p; f.append(s); out.push(s); } n.replaceWith(f);
  }
  return out;
}

export function crearInterfaz(raiz, s, { poco = false, fijo = false } = {}) {
  const h1 = raiz.querySelector(".viva__texto h1, .viva__texto h2"), p = raiz.querySelector(".viva__texto p"), pal = partir(h1), verbos = [...raiz.querySelectorAll("[data-verbo]")];
  const est = { verbo: null, i: -1, resta: 5.5, manda: 0, listo: false, sobre: null };
  // --- entrada del título: cada palabra se arma con puntos
  const llenar = () => { for (const e of pal) e.classList.toggle("llena", +gsap.getProperty(e, "--r") > LLENO - 0.01); };
  // con internet lento el título ya se leyó mientras cargaba: no se vuelve a esconder
  if (poco || fijo || performance.now() > 2500) pal.forEach((e) => e.classList.add("llena")); else { gsap.fromTo(pal, { "--r": VACIO, y: 18 }, { "--r": LLENO, y: 0, duration: 0.95, ease: "power1.inOut", stagger: { amount: 0.55 }, delay: 0.1, onUpdate: llenar, onComplete: () => { llenar(); gsap.set(pal, { clearProps: "transform" }); } }); gsap.fromTo(p, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.75 }); }

  // --- verbo activo: marcador amarillo sobre la palabra y su acción en la escena
  function poner(v) { if (v === est.verbo) return; est.verbo = v; for (const b of verbos) { const a = b.dataset.verbo === v; b.classList.toggle("activo", a); b.setAttribute("aria-pressed", a); } s.con((e) => (poco ? e.quieta(v) : e.verbo(v))); }
  const mandar = (v, seg) => { est.manda = 1; est.i = ORDEN.indexOf(v); est.resta = seg; poner(v); };
  for (const b of verbos) {
    b.addEventListener("click", () => mandar(b.dataset.verbo, 11));
    b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { est.sobre = b; clearTimeout(b._t); b._t = setTimeout(() => est.sobre === b && mandar(b.dataset.verbo, 9), 90); } });
    b.addEventListener("pointerleave", () => { if (est.sobre === b) est.sobre = null; });
    if (!poco) press(b, () => { animate(b, { scale: 0.96 }, { type: "spring", stiffness: 700, damping: 30 }); return () => animate(b, { scale: 1 }, { type: "spring", stiffness: 420, damping: 18 }); });
  }
  raiz.querySelectorAll(".viva__btn").forEach((b) => { if (!poco) { hover(b, () => { animate(b, { scale: 1.045 }, { type: "spring", stiffness: 420, damping: 18 }); return () => animate(b, { scale: 1 }, { type: "spring", stiffness: 420, damping: 22 }); }); press(b, () => { animate(b, { scale: 0.96 }, { type: "spring", stiffness: 700, damping: 30 }); return () => animate(b, { scale: 1 }, { type: "spring", stiffness: 420, damping: 18 }); }); } });

  // --- toques sobre la escena: mover, clic, dejar presionado
  const enlace = (e) => e.target.closest?.("a, button"); let abajo = null;
  const lugar = (e) => { const r = raiz.getBoundingClientRect(); return [lim((e.clientX - r.left) / r.width) * 2 - 1, 1 - lim((e.clientY - r.top) / r.height) * 2]; };
  const mover = (e, dentro = 1) => { const [x, y] = lugar(e); if (s.esc) { const P = s.esc.P; if (!P.dentro) P.nuevo = true; P.x = x; P.y = y; P.dentro = dentro; } };
  if (!poco) {
    raiz.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || abajo) mover(e, enlace(e) ? 0 : 1); est.toco = performance.now(); }, { passive: true });
    raiz.addEventListener("pointerdown", (e) => { if (enlace(e) || (e.pointerType === "mouse" && e.button)) return; abajo = { t: performance.now(), x: e.clientX, y: e.clientY }; mover(e); s.con((q) => q.presiona(true)); });
    const soltar = (e, cancela) => { if (!abajo) return; const corto = performance.now() - abajo.t < 260 && Math.hypot(e.clientX - abajo.x, e.clientY - abajo.y) < 14; abajo = null; if (!cancela) mover(e); s.con((q) => { q.presiona(false, cancela); if (corto && !cancela) q.toque(); }); if (e.pointerType !== "mouse" && s.esc) setTimeout(() => { if (!abajo) s.esc.P.dentro = 0; }, 60); };
    addEventListener("pointerup", (e) => soltar(e, false)); addEventListener("pointercancel", (e) => soltar(e, true)); raiz.addEventListener("pointerleave", () => { if (s.esc && !abajo) s.esc.P.dentro = 0; });
    raiz.addEventListener("contextmenu", (e) => { if (abajo && !enlace(e)) e.preventDefault(); });
  }

  return {
    est, poner, mandar,
    // los textos quedan siempre legibles: la escena sabe hasta dónde puede subir
    limite() { const a = raiz.getBoundingClientRect(), b = p.getBoundingClientRect(); s.con((e) => e.limite?.(1 - 2 * (b.bottom - a.top + 10) / a.height)); },
    lista() { est.listo = true; est.resta = s.raiz.dataset.opcion === "b" ? 6.5 : 6; },
    // ciclo solo: va pasando por los verbos; si la persona elige uno, se queda un rato y después sigue
    reloj(t, dt) { if (!est.listo || fijo) return; if (est.sobre || abajo) return; est.resta -= dt; if (est.resta > 0) return; est.manda = 0; est.i = (est.i + 1) % ORDEN.length; const v = ORDEN[est.i]; est.resta = DURA[v]; poner(v); if (v === null) s.con((e) => e.descanso?.()); },
  };
}
