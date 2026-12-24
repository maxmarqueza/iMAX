// Las tomas reales: corren solas y sin sonido mientras están a la vista, nunca más de tres a la vez (las más centradas), y cada una se puede pausar.
// Mientras el video baja se ve su cartel. Con «menos movimiento» o ahorro de datos se queda el cartel y solo corre si la persona lo pide
const D = document, poco = matchMedia("(prefers-reduced-motion: reduce)").matches, solas = !poco && !navigator.connection?.saveData, JUNTOS = 3, T = new Map(); let ojo, cita = 0;
const nombra = (t) => { const b = t.boton, corre = !t.v.paused || t.quiere; if (!b) return; b.setAttribute("aria-label", `${corre ? "Pausar" : "Reproducir"} video: ${t.nombre()}`); b.classList.toggle("en-pausa", !corre); };
function reparte() {
  cita = 0; const m = innerHeight / 2, L = [...T.values()].filter((t) => { t.quiere = false; return t.ve > .3 && !t.alto && (solas || t.pidio) && !D.hidden && t.lista(); }).map((t) => { const r = t.v.getBoundingClientRect(); return [t.pidio ? -1 : Math.abs((r.top + r.bottom) / 2 - m) + r.left * .001, t]; }).sort((a, b) => a[0] - b[0]).slice(0, JUNTOS);
  for (const [, t] of L) t.quiere = true; for (const t of T.values()) { if (t.quiere) { if (t.v.paused) t.v.play().catch(() => {}); } else if (!t.v.paused) t.v.pause(); nombra(t); }
}
export const pronto = () => { if (!cita) cita = setTimeout(reparte, 90); };
// vigila un video dentro de su marco (el elemento que lleva cartel, video y botón)
export function vigila(marco, { nombre = () => "", lista = () => true } = {}) {
  const v = marco.querySelector("video"), t = { v, marco, nombre, lista, boton: marco.querySelector(".tj-pausa"), ve: 0, alto: false, pidio: false, quiere: false }; T.set(v, t); v.muted = true;
  v.addEventListener("playing", () => { marco.classList.add("con-video"); nombra(t); }); v.addEventListener("pause", () => nombra(t)); t.boton?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (t.quiere || !v.paused) { t.alto = true; t.pidio = false; } else { t.alto = false; t.pidio = true; } marco.dispatchEvent(new CustomEvent("tj-pausa", { detail: t.alto })); reparte(); });
  if (!ojo) { ojo = new IntersectionObserver((l) => { for (const e of l) { const q = T.get(e.target); if (q) q.ve = e.intersectionRatio; } pronto(); }, { threshold: [0, .15, .31, .5, .7, .9] }); addEventListener("scroll", pronto, { passive: true }); addEventListener("resize", pronto); D.addEventListener("visibilitychange", pronto); }
  ojo.observe(v); nombra(t); return t;
}
// el archivo que este aparato va a usar de una toma: lo dice su tarjeta de la galería, así el video no se baja dos veces
export const fuente = (v) => [...v.querySelectorAll("source")].find((s) => (!s.media || matchMedia(s.media).matches) && v.canPlayType(s.type))?.src || "";
export { poco, solas };
