// Tres acomodos de «De polvo a nave». Entran solos al aparecer; nada depende del scroll. Tocar una etapa la muestra.
const poco = matchMedia("(prefers-reduced-motion: reduce)").matches, cel = matchMedia("(max-width: 760px)"), lista = new Map(), cl = (x) => Math.min(1, Math.max(0, x));
const E = [["Terreno", "Se mide y se traza el predio."], ["Terracerías", "Despalme, cortes y rellenos compactados por capas."], ["Cimentación", "Zapatas, trabes, rampas de andén y piso de concreto."], ["Estructura", "Columnas, marcos y armaduras de acero, montados con grúa."], ["Techo y muros", "Se cierra la nave: cubierta, fachadas y andenes."], ["Entrega", "Oficinas, patio y áreas verdes: lista para operar."]];
const ficha = (c, i) => { c.querySelector("b").textContent = i + 1; c.querySelector("h3").textContent = E[i][0]; c.querySelector("p").textContent = E[i][1]; for (const e of c.querySelectorAll("b, h3, p")) { e.classList.remove("re__sale"); void e.offsetWidth; e.classList.add("re__sale"); } };
const vista = (el, f, u = .2) => new IntersectionObserver((l) => f(l[l.length - 1].isIntersecting), { threshold: u }).observe(el);
function fundido(raiz) { // las seis fotos son del mismo punto: una se funde en la otra y la nave avanza en su lugar
  const campo = raiz.querySelector(".re__campo"), F = [...campo.querySelectorAll("img")], B = [...raiz.querySelectorAll(".re__linea button")], G = raiz.querySelector(".re__grande"); let i = -1, t1 = 0, dentro = false;
  const barra = (u) => B.forEach((b, k) => b.style.setProperty("--v", k < i ? 1 : k === i ? u.toFixed(3) : 0));
  const pon = (n) => { if (n !== i) { i = n; ficha(G, n); F.forEach((f, k) => f.classList.toggle("va", k === n)); B.forEach((b, k) => { b.classList.toggle("va", k === n); b.setAttribute("aria-pressed", k === n); }); } t1 = performance.now(); barra(poco ? 1 : 0); };
  B.forEach((b, k) => b.addEventListener("click", () => pon(k))); pon(poco ? 5 : 0); if (poco) return { de() {} };
  vista(campo, (s) => { if (s && !dentro) t1 = performance.now(); dentro = s; });
  (function q() { if (dentro) { if (!F[(i + 1) % 6].complete) t1 = Math.max(t1, performance.now() - 2000); const u = (performance.now() - t1) / (i === 5 ? 5200 : 2900); if (u >= 1) pon((i + 1) % 6); else barra(cl(u)); } requestAnimationFrame(q); })();
  return { de: () => pon(0) };
}
function franjas(raiz) { // un solo paisaje: la franja abierta enseña su etapa y las demás se recogen, siempre alineadas
  const C = raiz.querySelector(".re__franjas"), F = [...C.querySelectorAll(".re__franja")], K = [...C.querySelectorAll(".re__toca")], H = C.querySelector(".re__ficha"), W = 7.6, IN = 1.7; let i = -1, x = Array.from({ length: 7 }, (_, k) => k * 100 / 6), de = x.slice(), a = x.slice(), t0 = 0, t1 = 0, dentro = false, ya = false;
  const metas = (n) => Array.from({ length: 7 }, (_, k) => k <= n ? k * W : 100 - (6 - k) * W);
  const pinta = () => { if (cel.matches) { F.forEach((f) => { f.style.clipPath = ""; }); return; } const w = C.clientWidth; F.forEach((f, k) => { const l = x[k], r = x[k + 1], g = k ? .14 : 0, h = k < 5 ? .14 : 0, s = k ? IN : 0, d = k < 5 ? IN : 0; f.style.clipPath = `polygon(${l + s + g}% 0, ${r + d - h}% 0, ${r - d - h}% 100%, ${l - s + g}% 100%)`; K[k].style.transform = `translateX(${(l - s) * w / 100}px)`; K[k].style.width = (r - l + s + d) * w / 100 + "px"; K[k].style.setProperty("--c", -(s + d) * .43 * w / 100 + "px"); }); const l = x[i] ?? 0, an = H.offsetWidth; H.style.transform = `translateX(${Math.min(w - an - 18, Math.max(18, l * w / 100 + 18))}px)`; };
  const abre = (n) => { i = n; t1 = performance.now(); if (H.dataset.i !== String(n)) { H.dataset.i = n; ficha(H, n); } F.forEach((f, k) => f.classList.toggle("va", k === n)); K.forEach((b, k) => { b.classList.toggle("va", k === n); b.setAttribute("aria-pressed", k === n); }); de = x.slice(); a = metas(n); t0 = performance.now(); if (poco) { x = a.slice(); pinta(); } };
  K.forEach((b, n) => { b.addEventListener("click", () => abre(n)); if (matchMedia("(hover: hover)").matches) b.addEventListener("pointerenter", () => { if (ya && n !== i) abre(n); }); }); new ResizeObserver(pinta).observe(C); pinta();
  if (poco) { C.classList.add("lista"); abre(5); return { de() {} }; } vista(C, (s) => { if (s && !dentro) t1 = performance.now(); dentro = s; });
  const arranca = () => { ya = false; i = -1; x = Array.from({ length: 7 }, (_, k) => k * 100 / 6); de = x.slice(); a = x.slice(); C.classList.remove("lista"); H.style.opacity = 0; pinta(); setTimeout(() => { ya = true; C.classList.add("lista"); H.style.opacity = 1; abre(0); }, 1750); };
  (function q(t) { if (dentro && ya) { const u = cl((t - t0) / 1050), e = u < .5 ? 8 * u ** 4 : 1 - (2 - 2 * u) ** 4 / 2; if (u < 1 || x[1] !== a[1]) { x = x.map((_, k) => de[k] + (a[k] - de[k]) * e); pinta(); } const D = i === 5 ? 5200 : 3000, v = (t - t1) / D; H.style.setProperty("--v", cl(v).toFixed(3)); if (v >= 1) abre((i + 1) % 6); } requestAnimationFrame(q); })(performance.now());
  H.style.opacity = 0; return { de: arranca, entra: arranca };
}
for (const raiz of document.querySelectorAll(".re")) {
  const s = raiz.dataset.op === "a" ? fundido(raiz) : raiz.dataset.op === "b" ? franjas(raiz) : { de() {} }; lista.set(raiz, s); if (poco) { raiz.classList.add("et--ya"); continue; }
  const o = new IntersectionObserver((l) => { for (const e of l) if (e.isIntersecting && e.intersectionRect.height > Math.min(innerHeight * .3, 300)) { raiz.classList.add("et--ya"); s.entra?.(); o.disconnect(); } }, { threshold: [0, .1, .2, .3, .4] }); o.observe(raiz);
}
export const repetir = (raiz) => { raiz.classList.remove("et--ya"); void raiz.offsetWidth; lista.get(raiz)?.de(); setTimeout(() => raiz.classList.add("et--ya"), 80); };
