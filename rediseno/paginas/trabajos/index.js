// Trabajos: entradas, conteo y los tres selectores (la línea de la obra, el mismo lugar en dos momentos, y los momentos a lo ancho).
import { $, $$, alVer, anima, acota, espera, fino, quieto } from "../../comun/guion/utiles.js";
import { arma } from "../../comun/guion/cuadros.js";
import { pasoListo, llegada } from "../../comun/guion/paso.js";

/* ——— Pestañas: con clic, con el dedo y con las flechas del teclado ——— */
function pestanas(lista, alElegir) {
  const B = $$("[role=tab]", lista), parada = lista.getAttribute("aria-orientation") === "vertical"; let i = Math.max(0, B.findIndex(b => b.getAttribute("aria-selected") === "true"));
  const s = { B, get i() { return i; }, pon(n) { n = (n + B.length) % B.length; if (n === i) return; i = n; B.forEach((b, j) => { b.setAttribute("aria-selected", j === n); b.tabIndex = j === n ? 0 : -1; }); alElegir(n); }, elige: null };
  lista.addEventListener("click", e => { const b = e.target.closest("[role=tab]"); if (b) { s.elige?.(); s.pon(B.indexOf(b)); } });
  lista.addEventListener("keydown", e => { const n = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: B.length - 1, ...(parada && { ArrowUp: i - 1, ArrowDown: i + 1 }) }[e.key]; if (n === undefined) return; e.preventDefault(); s.elige?.(); s.pon(n); B[s.i].focus({ preventScroll: true }); });
  return s;
}
/* Pasa sola una vuelta, mientras se ve y nadie la señala, y se queda en la última. En cuanto alguien elige, se queda donde la dejó. */
function turnos(caja, sel, ms) {
  let t = 0, ve = false, tocan = false, fin = quieto(), lista = false; const sigue = () => { clearTimeout(t); if (lista && ve && !tocan && !fin) t = setTimeout(() => { if (!document.hidden) sel.pon(sel.i + 1); fin = sel.i === sel.B.length - 1; sigue(); }, ms); };
  alVer(caja, (_, s) => { ve = s; sigue(); }, { umbral: .5, una: false });
  for (const [a, v] of [["pointerenter", true], ["pointerleave", false], ["focusin", true], ["focusout", false]]) caja.addEventListener(a, e => { if (e.pointerType && e.pointerType !== "mouse") return; tocan = v; sigue(); });
  sel.elige = () => { fin = true; clearTimeout(t); }; return { empieza() { lista = true; sigue(); } };
}
/* La foto que sigue se arma de cuadros encima de la que estaba; la de abajo se quita cuando ya quedó tapada */
function relevo(todas) {
  let hoy = todas().find(m => m.classList.contains("aqui")), capa = 1;
  return m => { if (m === hoy) return; hoy = m; m.classList.remove("ya"); m.classList.add("aqui"); m.style.zIndex = ++capa; arma(m).then(() => { if (hoy === m) for (const x of todas()) if (x !== m) x.classList.remove("aqui"); }); };
}

/* ——— Portada ——— */
const portada = $(".tr-portada"), foto = $(".tr-foto");
pasoListo.then(() => { portada.classList.toggle("puesta", !!llegada?.imagen); portada.classList.add("ya"); });
Promise.all([pasoListo, Promise.race([$("img", foto).decode().catch(() => {}), espera(900)])]).then(() => foto.classList.add("ya"));   // la foto se abre ya pintada, no como un hueco vacío
if (fino() && !quieto()) { let pide = 0; const pon = () => { pide = 0; if (scrollY < innerHeight * 1.6) foto.style.translate = `0 ${(scrollY * .05).toFixed(1)}px`; }; addEventListener("scroll", () => { pide ||= requestAnimationFrame(pon); }, { passive: true }); pon(); }   // al bajar se retrasa 5 %

/* ——— Lo que entra al verse: una vez, con la quinta parte a la vista ——— */
const vistos = new Map(), alEntrar = (el, fn) => vistos.set(el, fn);
const cifras = $(".tr-cifras"); alEntrar(cifras, () => { if (!quieto()) for (const c of $$("[data-cuenta]", cifras)) { const n = +c.dataset.cuenta, i = $("i", c); i.textContent = 0; anima(1300, p => { i.textContent = Math.round(n * p); }, t => 1 - (1 - t) ** 3); } });

/* ——— 1. La línea de la obra: una ventana corre sobre las barras y enseña el mismo terreno en cada etapa ——— */
{
  const linea = $(".tr-linea"), barras = $(".tr-barras", linea), ventana = $(".tr-ventana", linea), T = $$(".tr-toma", linea), D = $$(".tr-dice > p", linea), I = $$(".tr-dibujo i", linea), N = I.length, azules = I.flatMap((b, i) => b.classList.contains("a") ? i : []), pasa = relevo(() => T);
  const mide = () => { const n = acota(Math.round(barras.clientHeight * 16 / 9 / ((barras.clientWidth + 2) / N)), 12, 34); ventana.style.setProperty("--n", n); ventana.style.setProperty("--c", acota(Math.round(azules[sel.i] - n / 2), 0, N - n)); };
  const sel = pestanas($(".tr-leyenda", linea), n => { pasa(T[n]); D.forEach((t, i) => t.classList.toggle("aqui", i === n)); ventana.setAttribute("aria-labelledby", sel.B[n].id); mide(); }), vez = turnos(linea, sel, 5200);
  barras.addEventListener("click", e => { if (e.target.closest(".tr-ventana")) return; const r = barras.getBoundingClientRect(), k = (e.clientX - r.left) / r.width * N; sel.elige(); sel.pon(azules.reduce((m, a, i) => Math.abs(a - k) < Math.abs(azules[m] - k) ? i : m, 0)); });   // también se elige tocando las barras
  addEventListener("resize", mide); mide(); alEntrar(linea.closest(".tr-capitulo"), async () => { await espera(quieto() ? 0 : 1150); linea.classList.add("abierta"); arma(T[sel.i]); vez.empieza(); });
}

/* ——— 3. El mismo lugar en dos momentos: el bloque gris y el azul crecen como barras y se vuelven su foto ——— */
{
  const dos = $(".tr-dos"), P = $$(".tr-par", dos);
  const descubre = par => $$(".tr-marco", par).forEach((m, i) => { if (m.dataset.va) return; m.dataset.va = 1; espera(quieto() ? 0 : 620 + i * 250).then(() => arma(m)); });
  const sel = pestanas($(".tr-temas", dos), n => { P.forEach((p, i) => { p.classList.toggle("aqui", i === n); p.inert = i !== n; }); descubre(P[n]); }), vez = turnos(dos, sel, 6400);
  alEntrar(dos.closest(".tr-capitulo"), () => { descubre(P[sel.i]); vez.empieza(); });
}

/* ——— Los momentos a lo ancho ——— */
{
  const visor = $(".tr-visor"), escena = $(".tr-escena", visor), ficha = $(".tr-ficha", visor), cual = $("[data-cual]", ficha), titulo = $("b", ficha), dice = $("p", ficha), tira = $(".tr-pestanas", visor), uno = $(".tr-visor-toma", visor), pasa = relevo(() => $$(".tr-visor-toma", visor));
  const centra = (b, behavior) => tira.scrollTo({ left: b.offsetLeft - (tira.clientWidth - b.offsetWidth) / 2, behavior });
  const sel = pestanas(tira, n => {
    const b = sel.B[n], d = b.dataset; let m = $(`[data-toma="${d.toma}"]`, escena); centra(b, quieto() ? "auto" : "smooth"); escena.setAttribute("aria-labelledby", b.id); titulo.textContent = b.textContent; dice.textContent = d.dice; cual.textContent = n + 1;
    if (!m) { m = document.createElement("div"); m.className = "tr-visor-toma"; m.dataset.toma = d.toma; m.dataset.cuadros = "mano"; m.append(Object.assign(new Image(2400, 1350), { alt: d.alt, sizes: $("img", uno).sizes, srcset: `${d.fotoCh} 1200w, ${d.foto} 2400w`, src: d.foto })); ficha.before(m); }   // cada foto se baja hasta que alguien la pide
    pasa(m);
  });
  let armada = false; alVer(visor, (_, ve) => {                            // al bajar se arma con la tercera parte a la vista; si se llega desde abajo, en cuanto asoma
    const r = visor.getBoundingClientRect(); if (!ve || armada || (r.top > 0 && innerHeight - r.top < r.height * .34)) return; armada = true; arma(uno);
  }, { umbral: [0, .35], una: false });
}

alVer(vistos.keys(), e => { e.classList.add("ya"); vistos.get(e)(); }); alVer($$(".tr-capitulo").filter(c => !vistos.has(c)), e => e.classList.add("ya"));
