// «De polvo a nave», estructura nueva: los dibujos cambian solos mientras la sección se ve; nada depende del scroll
const poco = matchMedia("(prefers-reduced-motion: reduce)").matches, chico = matchMedia("(max-width: 760px)"), lista = [], PASO = 3.4, FIN = 6.4;
const alVer = (e, f, r = .2) => new IntersectionObserver((l) => l.forEach((x) => f(x.isIntersecting)), { threshold: r }).observe(e);
const barre = (im) => { im.classList.remove("barre"); void im.offsetWidth; im.classList.add("barre"); };
function recorrido(raiz) { // a y c: un solo dibujo grande, el mismo punto en las seis etapas; en la última la nave ya opera (video corto)
  const vista = raiz.querySelector(".or__vista"), I = [...vista.querySelectorAll("img")], v = vista.querySelector("video"), L = [...raiz.querySelectorAll("[data-etapa]")]; let i = -1, t0 = 0, dentro = false, fin = 0;
  const base = v.dataset.base, fuente = () => { v.src = `${base}${chico.matches || raiz.dataset.op === "a" ? "-alto" : ""}-vida.mp4`; }; if (!poco) { fuente(); chico.addEventListener("change", fuente); } v.addEventListener("playing", () => v.classList.toggle("ya", i === 5));
  const vida = () => { clearTimeout(fin); if (poco) return; if (i === 5) fin = setTimeout(() => { v.currentTime = 0; v.play().catch(() => {}); }, 1350); else { v.pause(); v.classList.remove("ya"); } };
  const pon = (n) => { const a = i; t0 = performance.now(); if (n !== a) { i = n; I.forEach((im, k) => { im.classList.toggle("es", k === a); im.classList.toggle("va", k === n); if (k !== n) im.classList.remove("barre"); }); if (a >= 0 && !poco) barre(I[n]); L.forEach((l, k) => { l.classList.toggle("va", k === n); l.querySelector("button").setAttribute("aria-pressed", k === n); }); vida(); } };
  const pinta = (u) => L.forEach((l, k) => l.style.setProperty("--v", k < i ? (raiz.dataset.op === "c" ? 1 : 0) : k === i ? u.toFixed(3) : 0));
  L.forEach((l, k) => l.querySelector("button").addEventListener("click", () => { pon(k); pinta(poco ? 1 : 0); })); pon(poco ? 5 : 0); pinta(poco ? 1 : 0);
  if (!poco) { alVer(vista, (s) => { if (s && !dentro) { t0 = performance.now(); if (i === 5) vida(); } else if (!s) v.pause(); dentro = s; }); (function q() { if (dentro) { const sig = (i + 1) % 6; if (!I[sig].complete) t0 = Math.max(t0, performance.now() - PASO * 900); const u = (performance.now() - t0) / 1000 / (i === 5 ? FIN + 1.3 : PASO); u >= 1 ? pon(sig) : pinta(Math.max(0, u)); } requestAnimationFrame(q); })(); }
  return () => { i = -1; I.forEach((im) => im.classList.remove("es", "va")); pon(0); };
}
function fases(raiz) { // b: cada tarjetón muestra cómo estaba antes y la etapa lo cubre, una tras otra
  const V = [...raiz.querySelectorAll(".or__vista")]; let R = []; const corre = () => { R.forEach(clearTimeout); R = []; V.forEach((c, k) => { const [a, b] = c.querySelectorAll("img"); if (!b || poco) return; a.classList.add("es"); b.classList.remove("va", "barre"); R.push(setTimeout(() => { b.classList.add("va"); barre(b); }, 900 + k * 420)); }); };
  if (poco) return corre; corre(); let ciclo = 0; alVer(raiz.querySelector(".or__fases"), (s) => { clearInterval(ciclo); if (s) { corre(); ciclo = setInterval(corre, 11000); } }, .05); return corre;
}
for (const raiz of document.querySelectorAll(".or")) { const de = raiz.dataset.op === "b" ? fases(raiz) : recorrido(raiz); lista.push({ raiz, de }); if (poco) raiz.classList.add("et--ya"); else { const o = new IntersectionObserver((l) => { for (const e of l) if (e.isIntersecting && e.intersectionRect.height > Math.min(innerHeight * .2, 200)) { raiz.classList.add("et--ya"); o.disconnect(); } }, { threshold: [0, .05, .1, .2, .3] }); o.observe(raiz); } }
export const repetir = (raiz) => { const s = lista.find((x) => x.raiz === raiz); if (!s) return; raiz.classList.remove("et--ya"); void raiz.offsetWidth; s.de(); setTimeout(() => raiz.classList.add("et--ya"), 60); };
