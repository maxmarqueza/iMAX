// Arranque de una página de industria. En el index.js de la página:
//   import { industria } from "../../../comun/industria/industria.js";
//   industria({ iconos: { andenes, patio, cruce }, demos: { "#patio": { estados: […] }, … } });
import { $, $$, raiz, alVer, avance, espera, quieto, fino } from "../guion/utiles.js";
import { arma } from "../guion/cuadros.js";
import { pasoListo, llegada } from "../guion/paso.js";
import { iconos } from "./iconos.js";
import { demo } from "./demo.js";
export { demo, tono, avisa } from "./demo.js"; export { plano, acuesta, trazo, recorrido, lugar } from "./perspectiva.js"; export { va, recto, punta } from "./iconos.js";

// Arriba: la foto llega (o se arma de cuadros), suben las palabras y al final aparecen el punto y su tarjeta
function arriba() {
  const a = $(".ind-arriba"); if (!a) return; const foto = $(".ind-foto", a), viene = !!llegada?.imagen && raiz.classList.contains("llega"); if (quieto()) { a.classList.add("ya"); return; }
  if (foto && viene) foto.classList.add("ya"); else if (foto) { armaFoto(foto); foto.classList.add("acerca"); }   // si viene del menú, la foto ya está puesta y solo aterriza
  pasoListo.then(() => espera(viene ? 480 : 0)).then(() => a.classList.add("ya"));
  // la foto baja un poquito menos de lo que baja la página
  if (foto) { let pide = 0; const mueve = () => { pide = 0; const y = scrollY; if (y < innerHeight * 2) foto.style.translate = `0 ${(y * .05).toFixed(1)}px`; }; addEventListener("scroll", () => { pide ||= requestAnimationFrame(mueve); }, { passive: true }); pasoListo.then(() => espera(viene ? 1000 : 0)).then(mueve); }
}

// Las fotos esperan en cuadros grandes y azules; cuando se ve una cuarta parte, se arman
const fotoDe = m => $(":scope > img, :scope > picture > img", m);   // la foto va sola, o en un <picture> con su versión ligera para el celular
function lienzoDe(m) { let c = $(":scope > canvas.cuadros", m); if (!c) { c = document.createElement("canvas"); c.className = "cuadros"; const i = fotoDe(m); (i.closest("picture") || i).after(c); } return c; }
async function armaFoto(m, desde = 0) { const c = lienzoDe(m); await arma(m, { lienzo: c, desde }); m.classList.add("ya"); c.remove(); }
function fotos() {
  const M = $$(".ind-marco"), mide = m => { const im = fotoDe(m), pon = () => im.naturalWidth && m.style.setProperty("--r", (im.naturalWidth / im.naturalHeight).toFixed(4)); if (im) { im.addEventListener("load", pon); pon(); } };   // el plano toma la proporción real de la foto
  for (const m of M) { m.setAttribute("data-cuadros", "mano"); mide(m); } $$(".ind-foto:has(> .ind-plano)").forEach(mide);
  if (quieto()) { M.forEach(m => m.classList.add("ya")); return; } const lista = new WeakMap();
  const previa = m => { if (!lista.has(m)) { fotoDe(m).loading = "eager"; lista.set(m, arma(m, { lienzo: lienzoDe(m), hasta: 0, quita: false })); } return lista.get(m); };
  alVer(M, previa, { umbral: 0, margen: "0px 0px 90% 0px" }); alVer(M, m => previa(m).then(() => armaFoto(m, 1)), { umbral: .25 });
}

// Las tres columnas entran una tras otra en cuanto se ve una quinta parte de su sección
function columnas() { const t = $(".ind-tres"); if (!t) return; if (quieto()) return t.classList.add("ya"); alVer(t.closest("section") || t, () => t.classList.add("ya"), { umbral: .2 }); }

// Preguntas: cada una abre y cierra por su cuenta
function dudas() {
  $$(".ind-preguntas").forEach((lista, n) => $$(":scope > li", lista).forEach((li, i) => {
    const b = $(".ind-pregunta", li), r = $(".ind-respuesta", li); r.id ||= `respuesta-${n + 1}-${i + 1}`; b.setAttribute("aria-controls", r.id); b.setAttribute("aria-expanded", "false"); b.dataset.cursor = "punto";
    b.addEventListener("click", () => { b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true"); });
  }));
}

// La tarjeta de obra entra completa cuando su orilla pasa el 80 % de la pantalla. Adentro: tres etapas, luego el resumen, y vuelve a empezar mientras se ve; al salir se vacía
function caso() {
  const v = $(".ind-caso-vista"), caja = v?.parentElement; if (!v) return; if (quieto()) { caja.classList.add("ya"); v.dataset.va = "plan"; return; } alVer(caja, () => caja.classList.add("ya"), { umbral: 0, margen: "0px 0px -20% 0px" }); let reloj = 0; const pon = (e, ms, sigue) => { v.dataset.va = e; reloj = setTimeout(sigue, ms); }, plan = () => pon("plan", 3000, fin), fin = () => pon("fin", 3700, () => pon("", 300, plan));
  alVer(v, (_, ve) => { clearTimeout(reloj); if (ve) plan(); else v.dataset.va = ""; }, { una: false, umbral: .08 });
}

export function industria({ iconos: mapa = {}, demos = {} } = {}) {
  arriba(); fotos(); columnas(); dudas(); caso(); iconos(mapa);
  $$(".ind-baja, .ind-salida").forEach(a => { a.dataset.cursor ||= "punto"; });
  const hechas = {}; for (const [donde, d] of Object.entries(demos)) hechas[donde] = demo(donde, d); return hechas;
}
