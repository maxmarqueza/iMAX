// Los cuatro servicios: qué opción tiene el turno, cómo se llega a ella al tocarla y cuándo corre cada escena.
import { $, $$, bezier, quieto } from "../../comun/guion/utiles.js";
import { irA } from "../../comun/guion/rueda.js";
import { arma } from "../../comun/guion/cuadros.js";

const LINEA = .55, CARGA = { renta: () => import("../../recursos/inicio/servicios/renta.js"), venta: () => import("../../recursos/inicio/servicios/venta.js"), construccion: () => import("../../recursos/inicio/servicios/construccion.js"), parques: () => import("../../recursos/inicio/servicios/parques.js") };
const desliza = bezier(.4, 0, 0, 1);

export function inicia() {
  const s = $("#que-hacemos"); if (!s || s.dataset.listo) return; s.dataset.listo = "";
  const opciones = $$(".sv-indice > li", s), escenario = $(".sv-escenario", s), tramos = $$(".sv-tramo", s), escenas = $$(".sv-escena", s), ancho = matchMedia("(min-width: 900px)");
  let actual = 0, guiado = false, fijo = null, tops = [], seVe = false, motor;
  const pelis = escenas.map(() => null), visibles = escenas.map(() => false), corriendo = new Set();

  // ——— medidas: la tarjeta queda a media pantalla y la columna se centra contra ella ———
  function mide() {
    if (ancho.matches) { const h = escenario.offsetHeight; s.style.setProperty("--sv-alto", h + "px"); s.style.setProperty("--sv-arriba", ((innerHeight - h) / 2).toFixed(1) + "px"); }
    tops = tramos.map(t => { let y = 0; for (let e = t; e; e = e.offsetParent) y += e.offsetTop; return y; }); pelis.forEach(p => p?.mide());
  }
  function acomoda() {
    const f = ancho.matches; if (fijo !== f) { fijo = f; escenas.forEach((e, i) => f ? escenario.append(e) : tramos[i].prepend(e)); pelis.forEach(p => p?.esconde()); corriendo.clear(); escenas.forEach((e, i) => { e.classList.toggle("va", f && i === actual); e.classList.remove("antes"); }); opciones.forEach((o, i) => { $(".sv-abre", o).inert = f && i !== actual; }); }
    mide(); turno(true);
  }

  // ——— escenas ———
  const lista = i => pelis[i] ? Promise.resolve(pelis[i]) : (lista["p" + i] ??= Promise.all([motor ??= import("../../recursos/inicio/servicios/motor.js"), CARGA[escenas[i].dataset.escena]()]).then(([m, g]) => { const p = pelis[i] = m.pelicula(escenas[i], Object.values(g)[0]); p.alRepetir(() => p.empieza()); s.pelis = pelis; return p; }));
  const corre = i => { if (corriendo.has(i)) return; corriendo.add(i); lista(i).then(p => { if (corriendo.has(i)) p.empieza(); }); }, calla = i => { if (corriendo.delete(i)) pelis[i]?.esconde(); };
  const reparte = () => { if (fijo) escenas.forEach((_, i) => i === actual && seVe ? corre(i) : calla(i)); else escenas.forEach((_, i) => visibles[i] ? corre(i) : calla(i)); };

  // ——— turnos ———
  let sale; function pone(i) {
    if (i === actual) return; const antes = actual; actual = i; opciones.forEach((o, k) => { const va = k === i; o.classList.toggle("va", va); $(".sv-opcion", o).setAttribute("aria-expanded", va); $(".sv-abre", o).inert = !va; });
    if (fijo) { clearTimeout(sale); escenas.forEach((e, k) => { e.classList.toggle("va", k === i); e.classList.toggle("antes", k === antes); }); sale = setTimeout(() => escenas.forEach(e => e.classList.remove("antes")), 200); }
    reparte();
  }
  function turno(ya) { if (!fijo || guiado) return; const y = scrollY + innerHeight * LINEA; let i = 0; for (let k = 1; k < tops.length; k++) if (tops[k] < y) i = k; if (ya || i !== actual) pone(i); }
  let pide = 0; addEventListener("scroll", () => { pide ||= requestAnimationFrame(() => { pide = 0; turno(); }); }, { passive: true });
  opciones.forEach((o, i) => $(".sv-opcion", o).addEventListener("click", async () => { pone(i); guiado = true; await irA(tops[i] + tramos[i].offsetHeight / 2 - innerHeight / 2, 900, desliza); guiado = false; turno(); }));

  // ——— cuándo se ve ———
  const paisajes = escenas.map(e => $(".sv-paisaje", e)), pinta = async i => { const p = paisajes[i]; if (!p || p.dataset.va) return; p.dataset.va = ""; if (quieto() || (fijo && i !== actual)) { p.classList.add("ya"); return; } await arma(p); p.classList.add("ya"); };
  const ojo = new IntersectionObserver(L => { for (const e of L) { const i = escenas.indexOf(e.target), r = e.intersectionRatio; if (e.target === escenario) { if (r >= .4) seVe = true; else if (!e.isIntersecting) seVe = false; if (r >= .15) escenas.forEach((_, k) => pinta(k)); } else if (i >= 0 && !fijo) { if (r >= .15) pinta(i); if (r >= .4) visibles[i] = true; else if (!e.isIntersecting) visibles[i] = false; } } reparte(); }, { threshold: [0, .15, .4] });
  [escenario, ...escenas].forEach(e => ojo.observe(e));
  // las escenas se bajan poco antes de llegar
  const cerca = new IntersectionObserver(L => { if (L.some(e => e.isIntersecting)) { cerca.disconnect(); escenas.forEach((_, i) => lista(i)); } }, { rootMargin: "120% 0px" }); cerca.observe(s);

  ancho.addEventListener("change", acomoda); addEventListener("resize", acomoda); document.fonts?.ready.then(acomoda); new ResizeObserver(mide).observe(s); acomoda();
}
inicia();
