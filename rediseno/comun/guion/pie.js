// El pie: el cielo se arma de cuadros, avanza más lento que la hoja que lo destapa y responde al cursor.
import { $, quieto, carga } from "./utiles.js";
import { arma } from "./cuadros.js"; import { estela } from "./estela.js";
export function inicia() {
  const pie = $("#pie"); if (!pie) return; const cel = matchMedia("(max-width: 900px)").matches, lienzo = $(".pie-cuadros", pie), src = (getComputedStyle(pie).getPropertyValue("--pie-imagen").match(/url\(["']?([^"')]+)/) || [])[1] || "/recursos/paisajes/pie.webp";
  const cerca = new IntersectionObserver(v => { if (v[0].isIntersecting) { pie.classList.add("cerca"); cerca.disconnect(); } }, { rootMargin: "150% 0px" }); cerca.observe(pie);
  const es = document.createElement("canvas"); es.className = "estela"; es.setAttribute("aria-hidden", "true"); lienzo.after(es); estela(es);
  if (quieto()) return lienzo.remove();
  if (!matchMedia("(pointer: coarse)").matches) { let pide = 0; const pon = () => { pide = 0; const r = pie.getBoundingClientRect(), t = innerHeight - pie.offsetHeight, y = r.top > innerHeight ? -.2 * (innerHeight - t) : -.2 * Math.max(0, r.top - t); pie.style.setProperty("--pie-y", y.toFixed(1) + "px"); }; const p = () => { pide ||= requestAnimationFrame(pon); }; addEventListener("scroll", p, { passive: true }); addEventListener("resize", p); pon(); }
  const A = "rgb(0 101 204)", vw = innerWidth / 100, alza = cel ? 0 : Math.max(0, 27 * vw - 420); const listo = new IntersectionObserver(async v => {
    if (!v[0].isIntersecting) return; listo.disconnect(); let img; try { img = await carga(src); } catch { return lienzo.remove(); }
    const pinta = (g, w, h) => { const a = w * img.naturalHeight / img.naturalWidth; g.fillStyle = A; g.fillRect(0, 0, w, h); g.drawImage(img, 0, cel ? 0 : -6 * vw - alza, w, a); const d = g.createLinearGradient(0, 0, 0, (cel ? 40 : 31) * vw - alza); d.addColorStop(0, "rgba(0,101,204,0)"); d.addColorStop(cel ? .8 : (24 * vw - alza) / (31 * vw - alza), "rgba(0,101,204,0)"); d.addColorStop(1, "rgba(0,101,204,1)"); g.fillStyle = d; g.fillRect(0, 0, w, h); };
    pie.dataset.tono = "no"; await arma(pie, { imagen: img, lienzo, pinta, dpr: 1, desde: 2, hasta: 2, quita: false }); const main = $("main"), fin = () => { const r = pie.getBoundingClientRect(); if (innerHeight - Math.max(r.top, main ? main.getBoundingClientRect().bottom : -1e9) < innerHeight * .3 && r.bottom > innerHeight + 2) return; removeEventListener("scroll", fin); arma(pie, { imagen: img, lienzo, pinta, dpr: 1, desde: 3, paso: 75 }); }; addEventListener("scroll", fin, { passive: true }); fin();
  }, { rootMargin: "0px 0px 30% 0px" }); listo.observe(pie);
}
