// «De polvo a nave» con fotos: entra sola al aparecer en pantalla. En la b, la foto grande pasa sola por las seis etapas; el tarjetón de cada una también la muestra. Nada depende del scroll.
const poco = matchMedia("(prefers-reduced-motion: reduce)").matches, lista = new Map(), DURA = 2600, FIN = 5200;
function gran(raiz) {
  const F = [...raiz.querySelectorAll(".et__foto")], C = [...raiz.querySelectorAll(".et__carta")]; let i = 0, t0 = 0, vivo = false, z = 1;
  const pon = (n, seco) => { i = n; t0 = performance.now(); F.forEach((f, k) => { if (k !== n) f.classList.remove("entra"); }); const f = F[n]; f.style.zIndex = ++z; if (seco) { f.classList.add("ya"); } else { f.classList.remove("ya", "entra"); void f.offsetWidth; f.classList.add("entra"); const zz = z; setTimeout(() => { if (z === zz) F.forEach((g) => { if (g !== f) g.classList.remove("ya", "entra"); }); f.classList.add("ya"); }, 1550); } marca(0); };
  const marca = (u) => C.forEach((c, k) => { c.style.setProperty("--v", k < i ? 1 : k === i ? u.toFixed(3) : 0); c.classList.toggle("va", k === i); c.setAttribute("aria-pressed", k === i); });
  C.forEach((c, k) => c.addEventListener("click", () => pon(k, poco))); pon(poco ? 5 : 0, true); if (poco) { marca(1); return { de: () => {} }; }
  new IntersectionObserver((l) => { for (const e of l) { if (e.isIntersecting && !vivo) t0 = performance.now(); vivo = e.isIntersecting; } }, { threshold: .25 }).observe(raiz.querySelector(".et__gran"));
  (function cuadro() { if (vivo && F.every((f) => f.querySelector("img").complete)) { const u = (performance.now() - t0) / (i === 5 ? FIN : DURA); if (u >= 1) pon((i + 1) % 6); else marca(u); } else if (vivo) t0 = performance.now(); requestAnimationFrame(cuadro); })();
  return { de: () => pon(0) };
}
for (const raiz of document.querySelectorAll(".et")) {
  const s = raiz.dataset.op === "b" ? gran(raiz) : { de: () => {} }; lista.set(raiz, s); if (raiz.dataset.op !== "b") for (const c of raiz.querySelectorAll(".et__carta")) c.style.setProperty("--v", 0);
  if (poco) { raiz.classList.add("et--ya"); continue; }
  const o = new IntersectionObserver((l) => { for (const e of l) if (e.isIntersecting && e.intersectionRect.height > Math.min(innerHeight * .2, 200)) { raiz.classList.add("et--ya"); o.disconnect(); } }, { threshold: [0, .05, .1, .2, .3] }); o.observe(raiz);
}
export const repetir = (raiz) => { raiz.classList.remove("et--ya"); void raiz.offsetWidth; lista.get(raiz)?.de(); setTimeout(() => raiz.classList.add("et--ya"), 60); };
