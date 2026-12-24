// Punto que sigue al cursor y marco que abraza lo que se puede tocar.
//   data-cursor="abraza"   marco redondeado alrededor        data-cursor="contorno"  sigue la forma exacta del elemento
//   data-cursor="juega"    círculo con ▶ y un letrero (data-cursor-texto)            data-cursor="punto"  solo el punto
import { $, raiz, quieto, fino, cuadro } from "./utiles.js";
const ABRAZA = "[data-cursor], .barra a, .barra button, .liga, .subraya, .sigue";
export function inicia() {
  if (quieto() || !fino()) return; const punto = document.createElement("div"), marco = document.createElement("div"); punto.className = "cursor-punto"; marco.className = "cursor-marco"; punto.setAttribute("aria-hidden", "true"); marco.setAttribute("aria-hidden", "true"); marco.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg><span></span>'; document.body.append(marco, punto);
  let x = -99, y = -99, px = x, py = y, mx = x, my = y, el = null, modo = "", dentro = false, piso = "papel", quietos = 0, corre = false;
  const lee = t => { el = t?.closest?.(ABRAZA) || null; modo = el ? el.dataset.cursor || "abraza" : ""; if (el && (el.closest(".boton") || el.closest(".panel")) && !el.dataset.cursor) { el = null; modo = "punto"; } if (t?.closest?.(".marca")) { el = null; modo = "nada"; } if (t?.closest?.(".boton")) modo = "punto"; piso = t?.closest?.(".barra.con-escena") ? "cielo" : t?.closest?.("[data-piso], .hoja")?.dataset.piso || (t?.closest?.(".hoja") ? "papel" : document.body.dataset.piso); };
  const anda = () => { quietos = 0; if (!corre) { corre = true; cuadro(sigue); } };
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; if (!dentro) { px = mx = e.clientX; py = my = e.clientY; } x = e.clientX; y = e.clientY; dentro = true; lee(e.target); anda(); }, { passive: true }); raiz.addEventListener("pointerleave", () => { dentro = false; anda(); }); addEventListener("scroll", () => { if (dentro) lee(document.elementFromPoint(x, y)); anda(); }, { passive: true }); for (const t of ["pointerdown", "pointerup"]) addEventListener(t, () => { marco.classList.toggle("aprieta", t === "pointerdown"); anda(); }, { passive: true });
  function sigue() {
    let tx = x, ty = y; const abr = el && (modo === "abraza" || modo === "contorno"), jue = el && modo === "juega", rem = parseFloat(getComputedStyle(raiz).fontSize) || 16;
    if (abr) { const r = (el.querySelector("[data-cursor-caja]") || el).getBoundingClientRect(), nav = !!el.closest(".barra"); let w, h; if (modo === "contorno") { w = r.width; h = r.height; marco.style.setProperty("--marco-r", getComputedStyle(el).borderTopLeftRadius); } else { w = r.width + (nav ? 2 : 2.5) * rem; h = nav ? Math.max(2.5 * rem, r.height + .25 * rem) : Math.max(3 * rem, r.height + .75 * rem); } tx = r.left + r.width / 2; ty = r.top + r.height / 2; marco.style.width = w + "px"; marco.style.height = h + "px"; marco.style.margin = `${-h / 2}px 0 0 ${-w / 2}px`; } else if (marco.style.width) marco.style.width = marco.style.height = marco.style.margin = "";
    if (jue) { marco.lastElementChild.textContent = el.dataset.cursorTexto || "Ver video"; marco.classList.toggle("voltea", x > innerWidth - 220); }
    marco.dataset.piso = jue ? "cielo" : piso || "papel"; marco.classList.toggle("abraza", !!abr); marco.classList.toggle("contorno", abr && modo === "contorno"); marco.classList.toggle("juega", !!jue); marco.classList.toggle("ve", dentro && !!(abr || jue)); punto.classList.toggle("ve", dentro && modo !== "nada"); punto.classList.toggle("cielo", piso === "cielo");
    px += (x - px) * .2; py += (y - py) * .2; mx += (tx - mx) * .16; my += (ty - my) * .16; punto.style.translate = `${px.toFixed(1)}px ${py.toFixed(1)}px`; marco.style.translate = `${mx.toFixed(1)}px ${my.toFixed(1)}px`;
    if (Math.abs(tx - mx) + Math.abs(ty - my) + Math.abs(x - px) + Math.abs(y - py) < .4 && ++quietos > 30) { corre = false; return false; }
  }
}
