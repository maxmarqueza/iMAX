// Lo que aparece al bajar: bloques (data-entra), títulos palabra por palabra (data-palabras) y fotos que se arman de cuadros (data-cuadros).
import { $$, alVer, quieto, espera, raiz } from "./utiles.js";
import { arma } from "./cuadros.js"; import { pasoListo, llegada } from "./paso.js";
export function parte(el) {                                                // cada palabra queda dentro de su máscara; negritas y saltos se conservan
  if (el.classList.contains("partido")) return; let i = 0; const camina = n => { for (const h of [...n.childNodes]) { if (h.nodeType === 3) { const f = document.createDocumentFragment(); for (const t of h.data.split(/(\s+)/)) { if (!t) continue; if (/^\s+$/.test(t)) { f.append(" "); continue; } const a = document.createElement("span"), b = document.createElement("span"); a.className = "palabra"; b.style.setProperty("--i", i++); b.textContent = t; a.append(b); f.append(a); } h.replaceWith(f); } else if (h.nodeType === 1 && h.tagName !== "BR" && !h.classList.contains("palabra")) camina(h); } }; camina(el); el.classList.add("partido");
}
export function prepara(d = document) {
  $$("[data-palabras]", d).forEach(parte); const ya = e => e.classList.add("ya"); if (quieto()) { $$("[data-entra], [data-palabras], [data-cuadros]", d).forEach(ya); return; }
  $$("[data-turnos]", d).forEach(p => [...p.children].forEach((c, i) => { c.setAttribute("data-entra", ""); c.style.setProperty("--i", i); }));
  // lo que ya se ve al abrir espera a que la foto que venía de la otra página se acomode
  const pronto = e => pasoListo.then(() => espera(llegada?.imagen ? 230 : 0)).then(() => ya(e)); alVer($$("[data-palabras]", d), pronto, { umbral: .2 }); alVer($$("[data-entra]", d), pronto, { umbral: 0, margen: "0px 0px -12% 0px" }); alVer($$("[data-cuadros]:not([data-cuadros=mano])", d), e => arma(e).then(() => ya(e)), { umbral: .35 });
}
