// Trabajos: el dibujo es el índice. Cada número enciende su toma en la hoja y su tarjeta en la galería, y al revés
import { vigila, pronto, fuente, poco, solas } from "./videos.js";
const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)], plano = $(".tj-plano"), hoja = $(".tj-hoja"), puntos = $$(".tj-punto"), tarjetas = Object.fromEntries($$(".tj-toma").map((t) => [t.dataset.toma, t])), orden = puntos.map((p) => p.dataset.toma), chico = matchMedia("(max-width: 860px)"), titulo = (t) => $("h3", tarjetas[t]).textContent;
for (const [t, c] of Object.entries(tarjetas)) vigila($(".tj-video", c), { nombre: () => titulo(t) });

// ———— la hoja: enseña la toma del punto encendido, unida a él con una línea ————
const marco = $(".tj-video", hoja), cartel = $("img", marco), video = $("video", marco), hilo = $(".tj-hilo"), raya = $("path", hilo), [num, nom, linea] = [".tj-num", ".t4", ".tj-hoja__linea"].map((s) => $(s, hoja)), liga = $(".ir", hoja); let esta = "", conVideo = false; const guardia = vigila(marco, { nombre: () => (esta ? titulo(esta) : ""), lista: () => conVideo });
const une = (nueva) => { const p = puntos.find((q) => q.dataset.toma === esta); if (!p) return; const a = plano.getBoundingClientRect(), b = p.getBoundingClientRect(), h = hoja.getBoundingClientRect(), x = b.left + b.width / 2 - a.left, y = b.bottom - a.top, u = Math.min(h.right - a.left - 1, Math.max(h.left - a.left + 1, x)), v = h.top - a.top; raya.setAttribute("d", `M${x.toFixed(1)} ${y.toFixed(1)}L${u.toFixed(1)} ${(x < h.left - a.left && y > v ? y : v).toFixed(1)}`); if (nueva) { hilo.classList.remove("traza"); void hilo.getBoundingClientRect(); hilo.classList.add("traza"); } };
function enciende(t, corre) {
  const c = tarjetas[t]; if (!c) return; if (t !== esta) { esta = t; puntos.forEach((p) => p.classList.toggle("es-esta", p.dataset.toma === t)); num.textContent = orden.indexOf(t) + 1; nom.textContent = titulo(t); linea.textContent = $(".tj-pie p", c).textContent; liga.href = "#t-" + t; cartel.src = $("img", c).currentSrc || $("img", c).src; marco.classList.remove("con-video"); conVideo = false; video.pause(); hoja.classList.remove("cambia"); void hoja.offsetWidth; hoja.classList.add("cambia"); une(true); }
  if (corre && !conVideo && solas) { const u = fuente($("video", c)); if (u) { conVideo = true; if (video.src !== u) video.src = u; pronto(); } }
}
// recorre las once una vez, en orden, y se queda en la última; en cuanto la persona toca un punto, manda ella
let paseo = 0, libre = true; const PASO = 2600, para = () => { libre = false; clearTimeout(paseo); };
async function pasea(i = 0) { if (!libre) return; if (!visible || D.hidden || guardia.alto) { paseo = setTimeout(pasea, 500, i); return; } enciende(orden[i], !chico.matches); if (i + 1 < orden.length) { new Image().src = $("img", tarjetas[orden[i + 1]]).src; paseo = setTimeout(pasea, PASO, i + 1); } }
let visible = false; new IntersectionObserver((l) => { for (const e of l) visible = e.isIntersecting; }, { threshold: .3 }).observe(plano);
window.IMAX.lamina(plano).queda.then(() => { new ResizeObserver(() => une()).observe(plano); if (poco) return enciende("obra-frente"); setTimeout(pasea, 700); });
for (const p of puntos) { const t = p.dataset.toma; p.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { para(); enciende(t, true); } }); p.addEventListener("focus", () => { if (p.matches(":focus-visible")) { para(); enciende(t, true); } }); let dedo = false; p.addEventListener("pointerdown", (e) => (dedo = e.pointerType !== "mouse")); p.addEventListener("click", (e) => { if (dedo) { e.preventDefault(); para(); enciende(t, true); } else llega(t); }); }
hoja.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { para(); enciende(esta, true); } }); liga.addEventListener("click", () => llega(esta));
// de la tarjeta al dibujo y del dibujo a la tarjeta
const llega = (t) => { const c = tarjetas[t]; c.classList.remove("llega"); void c.offsetWidth; c.classList.add("llega"); clearTimeout(c.__llega); c.__llega = setTimeout(() => c.classList.remove("llega"), 2300); };
for (const [t, c] of Object.entries(tarjetas)) { c.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { para(); enciende(t); } }); $(".tj-mini", c).addEventListener("click", () => { para(); enciende(t, true); }); }

// ———— del dibujo a la obra: el dibujo va sobre la toma y la sigue cuadro por cuadro ————
{
  const caja = $("#t-obra-frente .tj-video"), v = $("video", caja), sigue = $(".tj-dibujo__sigue"), fig = $(".tj-dibujo .lamina"), r = $(".tj-linea"), pone = (c) => { caja.style.setProperty("--c", c + "%"); const w = caja.clientWidth * c / 100; caja.dataset.solo = caja.clientWidth - w < 112 ? "dibujo" : w < 92 ? "obra" : ""; }; let mano = false;
  // las cuatro esquinas del cuadro al avanzar la toma (u de 0 a 1), medidas sobre el paño del frente: por cada esquina, x e y en partes del ancho y del alto
  const E = [[.11846, .00313, -.00895], [.00646, .01093, -.0088], [.09214, -.00063, -.0046], [.00359, .00131, -.00451], [.08184, .00559, -.01063], [-.01776, -.01333, .00708], [.10207, .00882, -.00801], [-.01826, .00014, -.00372]], B = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const acomoda = (t) => { const T = v.duration || 7.6, u = (1 - Math.cos((2 * Math.PI * t) / T)) / 2, w = caja.clientWidth, h = caja.clientHeight, q = B.map(([a, b], i) => [0, 1].map((e) => (e ? b : a) + E[i * 2 + e].reduce((s, k, j) => s + k * u ** (j + 1), 0))).map(([a, b]) => [a * w, b * h]);
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, k = (dx1 * sy - sx * dy1) / d; // del cuadro a esas cuatro esquinas
    sigue.style.transform = `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + k * x3) / h, (y3 - y0 + k * y3) / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1].map((n) => +n.toFixed(9)).join(",")})`; };
  if (v.requestVideoFrameCallback) { const f = (_, m) => { acomoda(m.mediaTime); v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); } else { const f = () => { if (!v.paused) { acomoda(v.currentTime); requestAnimationFrame(f); } }; v.addEventListener("playing", f); } new ResizeObserver(() => acomoda(v.currentTime)).observe(caja);
  r.addEventListener("input", () => { mano = true; pone(+r.value); }); pone(100);
  // al terminar de dibujarse, la línea la recorre una vez y se queda a la mitad
  const S = (u) => (u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2), va = (de, a, ms) => new Promise((si) => { const t0 = performance.now(), f = (t) => { if (mano) return si(); const u = Math.min(1, (t - t0) / ms); pone(de + (a - de) * S(u)); u < 1 ? requestAnimationFrame(f) : si(); }; requestAnimationFrame(f); }), espera = (ms) => new Promise((s) => setTimeout(s, ms));
  window.IMAX.lamina(fig).queda.then(async () => { if (poco) return pone(50); await espera(350); await va(100, 0, 1500); await espera(500); await va(0, 50, 900); r.value = 50; });
}

// ———— obra por obra: solo si obras.json ya trae obras ————
{
  const s = $("#obras"), seguro = (t) => { const e = D.createElement("i"); e.textContent = t || ""; return e.innerHTML.replace(/"/g, "&quot;"); };
  fetch(s.dataset.obras, { cache: "no-cache" }).then((r) => r.json()).then(({ obras = [] }) => { const L = obras.filter((o) => o.nombre && o.fotos?.length); if (!L.length) return; $(".tj-obras__lista", s).innerHTML = L.map((o) => `<article class="tj-obra" data-entra><div class="tj-obra__fotos">${o.fotos.slice(0, 3).map((f) => `<img src="${seguro(f.archivo)}" alt="${seguro(f.que)}" loading="lazy" decoding="async">`).join("")}</div><div><h3 class="t3">${seguro(o.nombre)}</h3>${o.ciudad ? `<p class="tj-obra__dato">${seguro(o.ciudad)}</p>` : ""}${o.texto ? `<p>${seguro(o.texto)}</p>` : ""}</div></article>`).join(""); s.hidden = false; }).catch(() => {});
}
