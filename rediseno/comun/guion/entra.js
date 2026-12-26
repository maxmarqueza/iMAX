// Lo que aparece al bajar: bloques (data-entra), títulos palabra por palabra (data-palabras) y fotos que se arman de cuadros (data-cuadros).
import { $$, alVer, quieto, espera, raiz } from "./utiles.js";
import { arma } from "./cuadros.js"; import { pasoListo, llegada } from "./paso.js";
export function parte(el) {                                                // cada palabra queda dentro de su máscara; negritas y saltos se conservan
  if (el.classList.contains("partido")) return; let i = 0; const camina = n => { for (const h of [...n.childNodes]) { if (h.nodeType === 3) { const f = document.createDocumentFragment(); for (const t of h.data.split(/(\s+)/)) { if (!t) continue; if (/^\s+$/.test(t)) { f.append(" "); continue; } const a = document.createElement("span"), b = document.createElement("span"); a.className = "palabra"; b.style.setProperty("--i", i++); b.textContent = t; a.append(b); f.append(a); } h.replaceWith(f); } else if (h.nodeType === 1 && h.tagName !== "BR" && !h.classList.contains("palabra")) camina(h); } }; camina(el); el.classList.add("partido");
}
// Safari parte mal los renglones de un título con text-wrap: balance cuando cada palabra va en su máscara («Hablemos / de / tu nave.»): ahí se reparten a mano, con el ancho más angosto que no agrega renglones.
const safari = CSS.supports("font", "-apple-system-body");
function reparte(el) {
  for (const b of [el, ...el.children]) {
    b.style.textWrap = b.style.maxWidth = ""; const c = getComputedStyle(b); if (c.display === "inline" || !(c.textWrapStyle || c.textWrap || "").includes("balance") || !b.querySelector(":scope > .palabra")) continue;
    b.style.textWrap = "wrap"; const alto = b.offsetHeight; let z = b.offsetWidth, a = Math.max(...$$(".palabra", b).map(p => p.offsetWidth));
    while (z - a > 1) { const m = (a + z) / 2; b.style.maxWidth = m + "px"; if (b.offsetHeight > alto) a = m; else z = m; } b.style.maxWidth = Math.ceil(z) + "px";
  }
}
if (safari) { const todos = () => $$("[data-palabras].partido").forEach(reparte); let w = innerWidth; document.fonts?.ready.then(todos); addEventListener("resize", () => { if (w !== innerWidth) { w = innerWidth; todos(); } }); }
export function prepara(d = document) {
  $$("[data-palabras]", d).forEach(parte);
  if (safari) $$("[data-palabras]", d).forEach(reparte);
  const ya = e => e.classList.add("ya"); if (quieto()) { $$("[data-entra], [data-palabras], [data-cuadros]", d).forEach(ya); return; }
  $$("[data-turnos]", d).forEach(p => [...p.children].forEach((c, i) => { c.setAttribute("data-entra", ""); c.style.setProperty("--i", i); }));
  // lo que ya se ve al abrir espera a que la foto que venía de la otra página se acomode
  const pronto = e => pasoListo.then(() => espera(llegada?.imagen ? 480 : 0)).then(() => ya(e)); alVer($$("[data-palabras]", d), pronto, { umbral: .2 }); alVer($$("[data-entra]", d), pronto, { umbral: 0, margen: "0px 0px -20% 0px" }); alVer($$("[data-cuadros]:not([data-cuadros=mano])", d), e => arma(e).then(() => ya(e)), { umbral: .35 });
}
