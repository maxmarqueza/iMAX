// Textos, capítulos y scroll. Un solo avance (T) mueve la cámara y los textos, así nunca se desfasan.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hover, press, animate, motionValue, springValue } from "motion";
import { FIN } from "./guion.js";
gsap.registerPlugin(ScrollTrigger);

// de dónde a dónde va cada capítulo y a qué momento lleva su botón
export const CAP = { renta: [20, 42.5, 27.6], medida: [42.5, 65.5, 57], venta: [65.5, 79.5, 75.2], parques: [79.5, 99, 97] };
const VACIO = -0.08, LLENO = 1.5;                                               // con 1.5 los puntos ya cubren toda la celda

function partir(h) {
  const t = h.textContent.trim(); h.setAttribute("aria-label", t); h.textContent = "";
  return t.split(/\s+/).map((p, i, a) => { const s = document.createElement("span"); s.className = "pal"; s.setAttribute("aria-hidden", "true"); s.textContent = p; h.append(s); if (i < a.length - 1) h.append(" "); return s; });
}
const llenar = (l) => { for (const s of l) s.classList.toggle("llena", +gsap.getProperty(s, "--r") > LLENO - 0.01); };

export function crearInterfaz(raiz, { alCambiar } = {}) {
  const $ = (s) => raiz.querySelector(s), $$ = (s) => [...raiz.querySelectorAll(s)], est = { T: 0 }, h1 = $(".hist__inicio h1"), p1 = $(".hist__inicio p"), pil = $(".hist__pildora"), escena = $(".hist__escena");
  const pal = new Map($$("[data-palabras]").map((h) => [h, partir(h)])), todas = [...pal.values()].flat();
  const tl = gsap.timeline({ defaults: { ease: "none" }, onUpdate() { llenar(todas); alCambiar?.(est.T); },
    scrollTrigger: { trigger: raiz, start: "top top", end: () => "+=" + (raiz.offsetHeight - escena.offsetHeight), scrub: 0.55 } });
  ScrollTrigger.config({ ignoreMobileResize: true });
  tl.to(est, { T: FIN, duration: FIN }, 0);

  const entra = (h, t, d = 1.5) => tl.fromTo(pal.get(h), { "--r": VACIO, y: 16 }, { "--r": LLENO, y: 0, duration: d, stagger: { amount: 0.9 }, immediateRender: true }, t);
  const sale = (h, t, d = 1.2) => tl.to(pal.get(h), { "--r": VACIO, y: -14, duration: d, stagger: { amount: 0.6 } }, t);
  const ver = (e, t, y = 18) => e && tl.fromTo(e, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration: 1.2, ease: "power2.out", immediateRender: true }, t);
  const ocultar = (e, t, y = -14) => e && tl.to(e, { autoAlpha: 0, y, duration: 0.9, ease: "power1.in" }, t);
  const velo = (n, a, b, o = 1) => { const v = $(`[data-velo=${n}]`); tl.to(v, { opacity: o, duration: 1.6 }, a); tl.to(v, { opacity: 0, duration: 1.4 }, b); };

  // --- portada
  tl.fromTo(pal.get(h1), { "--r": LLENO, y: 0 }, { "--r": VACIO, y: -14, duration: 1.6, stagger: { amount: 0.6 }, immediateRender: true }, 3.0); tl.set(h1, { visibility: "hidden" }, 5.3); tl.fromTo(p1, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -14, duration: 1.1, immediateRender: true }, 2.6);

  // --- capítulos
  const bloque = (c, a, b, lado) => {
    const e = $(`[data-cap=${c}]`), h = e.querySelector("h2"), resto = [e.querySelector(".hist__placa"), e.querySelector("p"), e.querySelector(".hist__etapas"), e.querySelector(".hist__botones")].filter(Boolean);
    gsap.set(e, { autoAlpha: 0 }); tl.set(e, { autoAlpha: 1 }, a - 0.05); entra(h, a); resto.forEach((r, i) => ver(r, a + 0.2 + i * 0.35));
    if (b) { sale(h, b); resto.forEach((r) => ocultar(r, b)); tl.set(e, { autoAlpha: 0 }, b + 2.2); }
    if (lado) velo(lado, a - 0.8, b + 0.2);
  };
  bloque("renta", 23.6, 30.0, "izq"); bloque("medida", 46.6, 63.6, "izq"); bloque("venta", 69.0, 76.8, "der"); bloque("parques", 87.0, 0, null);
  tl.to($("[data-velo=arriba]"), { opacity: 1, duration: 3 }, 85);
  const nota = $("[data-nota]"); tl.fromTo(nota, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 33.6); tl.to(nota, { autoAlpha: 0, y: -16, duration: 0.9 }, 38.4);

  // --- avance de los capítulos en el encabezado
  const enl = $$(".hist__nav a"); enl.forEach((a) => { const [x, y] = CAP[a.dataset.ir]; tl.fromTo(a.querySelector("i"), { "--p": 0 }, { "--p": 1, duration: y - x }, x); });
  // --- etapas de la obra: van con la nave que se arma
  const et = $$(".hist__etapas li"), CORTE = [44, 47.2, 48.8, 54.4, 57.6, 60.2, 63.4];
  let vista = null; const invitar = (v) => { if (v === vista) return; vista = v; gsap.to(pil, { autoAlpha: v ? 1 : 0, y: v ? 0 : 24, duration: v ? 0.7 : 0.35, ease: "power2.out", overwrite: "auto" }); };
  const alAvanzar = (T) => { if (vista !== null) invitar(T < 1.4); enl.forEach((a) => { const [x, y] = CAP[a.dataset.ir], v = T >= x && T < y; if (a._v !== v) { a._v = v; a.classList.toggle("activo", v); v ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); } }); et.forEach((l, i) => { const c = T >= CORTE[i + 1] ? 2 : T >= CORTE[i] ? 1 : 0; if (l._c !== c) { l._c = c; l.className = c === 2 ? "hecha" : c ? "ahora" : ""; } }); };
  tl.eventCallback("onUpdate", () => { llenar(todas); alAvanzar(est.T); alCambiar?.(est.T); }); alAvanzar(0);

  // --- ir a un capítulo: recorre la historia, no brinca
  const lugar = (T) => { const s = tl.scrollTrigger; return s.start + (s.end - s.start) * T / FIN; };
  let viaje = null; const soltar = () => { viaje?.kill(); viaje = null; };          // si la persona toca o gira la rueda, manda ella
  const ir = (T) => { const o = { y: scrollY }, y = lugar(T), d = Math.abs(y - o.y) / innerHeight; soltar(); viaje = gsap.to(o, { y, duration: Math.min(9, Math.max(1.2, d * 1.15)), ease: "power1.inOut", onUpdate: () => scrollTo({ top: o.y, behavior: "instant" }) }); };
  ["wheel", "touchstart", "keydown"].forEach((e) => addEventListener(e, soltar, { passive: true }));
  $$("[data-ir]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); ir(CAP[b.dataset.ir][2]); }));

  // --- botones con resorte (Motion)
  $$(".hist__btn, .hist__pildora").forEach((b) => {
    hover(b, () => { animate(b, { scale: 1.045 }, { type: "spring", stiffness: 420, damping: 18 }); return () => animate(b, { scale: 1 }, { type: "spring", stiffness: 420, damping: 22 }); });
    press(b, () => { animate(b, { scale: 0.96 }, { type: "spring", stiffness: 700, damping: 30 }); return () => animate(b, { scale: 1 }, { type: "spring", stiffness: 420, damping: 18 }); });
  });

  // --- entrada al cargar: el título ya se ve (lo anima la hoja de estilos); cuando la escena está lista aparecen el parque y la invitación
  const presentar = () => { raiz.classList.add("lista"); gsap.set(pil, { y: 24 }); gsap.delayedCall(1.5, () => invitar(est.T < 1.4)); };
  // puntero suavizado con resorte: mueve la cámara y los puntos
  const px = motionValue(0), py = motionValue(0), sx = springValue(px, { stiffness: 60, damping: 18 }), sy = springValue(py, { stiffness: 60, damping: 18 }), punto = { x: 0, y: 0, px: 0, py: 0, dentro: 0, boton: false };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) { raiz.addEventListener("pointermove", (e) => { punto.x = e.clientX / innerWidth * 2 - 1; punto.y = 1 - e.clientY / innerHeight * 2; punto.dentro = 1; punto.px = e.clientX; punto.py = e.clientY; punto.boton = !!e.target.closest?.("a, button"); px.set(punto.x); py.set(punto.y); }, { passive: true }); document.documentElement.addEventListener("pointerleave", () => { punto.dentro = 0; px.set(0); py.set(0); }); }
  return { est, tl, ir, presentar, quitar() { tl.scrollTrigger?.kill(); tl.kill(); raiz.querySelectorAll("[style]").forEach((e) => e.removeAttribute("style")); }, punto, suave: () => [sx.get(), sy.get()], fijar(T) { tl.scrollTrigger.disable(false); tl.progress(T / FIN); llenar(todas); alAvanzar(T); gsap.set(pil, { autoAlpha: T < 1.4 ? 1 : 0, y: 0 }); } };
}
