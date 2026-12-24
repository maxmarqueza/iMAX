// Trabajos: entradas, conteo y los tres selectores (la línea de la obra, antes y después, y las tomas a lo ancho).
import { $, $$, alVer, anima, acota, carga, espera, fino, quieto } from "../../comun/guion/utiles.js";
import { arma } from "../../comun/guion/cuadros.js";
import { pasoListo, llegada } from "../../comun/guion/paso.js";
import { grupo, solos } from "./videos.js";

/* ——— Pestañas: con clic, con el dedo y con las flechas del teclado ——— */
function pestanas(lista, alElegir) {
  const B = $$("[role=tab]", lista), parada = lista.getAttribute("aria-orientation") === "vertical"; let i = Math.max(0, B.findIndex(b => b.getAttribute("aria-selected") === "true"));
  const s = { B, get i() { return i; }, pon(n) { n = (n + B.length) % B.length; if (n === i) return; const antes = i; i = n; B.forEach((b, j) => { b.setAttribute("aria-selected", j === n); b.tabIndex = j === n ? 0 : -1; }); alElegir(n, antes); }, elige: null };
  lista.addEventListener("click", e => { const b = e.target.closest("[role=tab]"); if (b) { s.elige?.(); s.pon(B.indexOf(b)); } });
  lista.addEventListener("keydown", e => { const n = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: B.length - 1, ...(parada && { ArrowUp: i - 1, ArrowDown: i + 1 }) }[e.key]; if (n === undefined) return; e.preventDefault(); s.elige?.(); s.pon(n); B[s.i].focus({ preventScroll: true }); });
  return s;
}
/* Pasa sola mientras se ve y nadie la toca. En cuanto alguien elige o la detiene, se queda donde la dejó. */
function turnos(caja, sel, ms) {
  let t = 0, ve = false, tocan = false, fin = !solos(), lista = false; const sigue = () => { clearTimeout(t); if (lista && ve && !tocan && !fin) t = setTimeout(() => { if (!document.hidden) sel.pon(sel.i + 1); sigue(); }, ms); };
  alVer(caja, (_, s) => { ve = s; sigue(); }, { umbral: .5, una: false });
  for (const [a, v] of [["pointerenter", true], ["pointerleave", false], ["focusin", true], ["focusout", false]]) caja.addEventListener(a, e => { if (e.pointerType && e.pointerType !== "mouse") return; tocan = v; sigue(); });
  sel.elige = () => { fin = true; clearTimeout(t); }; return { empieza() { lista = true; sigue(); }, termina: sel.elige };
}

/* ——— Portada ——— */
const portada = $(".tr-portada"), foto = $(".tr-foto");
pasoListo.then(() => { portada.classList.toggle("puesta", !!llegada?.imagen); portada.classList.add("ya"); });
const lista = Promise.all([pasoListo, Promise.race([$("img", foto).decode().catch(() => {}), espera(900)])]); lista.then(() => foto.classList.add("ya"));   // la foto se abre ya pintada, no como un hueco vacío
{ let puesta = false; const g = grupo(foto, () => puesta ? [foto] : []); lista.then(() => espera(quieto() ? 0 : 900)).then(() => { puesta = true; g.pon(); }); }
if (fino() && !quieto()) { let pide = 0; const pon = () => { pide = 0; if (scrollY < innerHeight * 1.6) foto.style.translate = `0 ${(scrollY * .05).toFixed(1)}px`; }; addEventListener("scroll", () => { pide ||= requestAnimationFrame(pon); }, { passive: true }); pon(); }   // al bajar se retrasa 5 %

/* ——— Lo que entra al verse: una vez, con la quinta parte a la vista ——— */
const vistos = new Map(), alEntrar = (el, fn) => vistos.set(el, fn);
const cifras = $(".tr-cifras"); alEntrar(cifras, () => { if (!quieto()) for (const c of $$("[data-cuenta]", cifras)) { const n = +c.dataset.cuenta, i = $("i", c); i.textContent = 0; anima(1300, p => { i.textContent = Math.round(n * p); }, t => 1 - (1 - t) ** 3); } });

/* ——— 1. La línea de la obra: una ventana corre sobre las barras y enseña la toma de cada etapa ——— */
{
  const linea = $(".tr-linea"), barras = $(".tr-barras", linea), ventana = $(".tr-ventana", linea), T = $$(".tr-toma", linea), D = $$(".tr-dice > p", linea), N = $$(".tr-dibujo i", linea).length, azules = $$(".tr-dibujo i", linea).flatMap((b, i) => b.classList.contains("a") ? i : []);
  const mide = () => { const n = acota(Math.round(barras.clientHeight * 16 / 9 / ((barras.clientWidth + 2) / N)), 12, 34); ventana.style.setProperty("--n", n); ventana.style.setProperty("--c", acota(Math.round(azules[sel.i] - n / 2), 0, N - n)); };
  let abierta = false; const g = grupo(ventana, () => abierta ? [T[sel.i]] : [], { alPausar: p => p && vez.termina() });
  const sel = pestanas($(".tr-leyenda", linea), n => { T.forEach((t, i) => t.classList.toggle("aqui", i === n)); D.forEach((t, i) => t.classList.toggle("aqui", i === n)); ventana.setAttribute("aria-labelledby", sel.B[n].id); mide(); g.pon(); }), vez = turnos(linea, sel, 5200);
  barras.addEventListener("click", e => { if (e.target.closest(".tr-ventana")) return; const r = barras.getBoundingClientRect(), k = (e.clientX - r.left) / r.width * N; vez.termina(); sel.pon(azules.reduce((m, a, i) => Math.abs(a - k) < Math.abs(azules[m] - k) ? i : m, 0)); });   // también se elige tocando las barras
  addEventListener("resize", mide); mide(); alEntrar(linea.closest(".tr-capitulo"), async () => { await espera(quieto() ? 0 : 1150); abierta = true; linea.classList.add("abierta"); g.pon(); vez.empieza(); });
}

/* ——— 3. Antes y después: el bloque gris y el azul crecen como barras y se vuelven su toma ——— */
{
  const dos = $(".tr-dos"), P = $$(".tr-par", dos); let viva = false;
  const g = grupo($(".tr-pares", dos), () => viva ? $$(".tr-marco.ya", P[sel.i]) : [], { alPausar: p => p && vez.termina() });
  const descubre = par => $$(".tr-marco", par).forEach((m, i) => { if (m.dataset.va) return; m.dataset.va = 1; espera(quieto() ? 0 : 620 + i * 250).then(() => arma(m)).then(() => g.pon()); });
  const sel = pestanas($(".tr-temas", dos), n => { P.forEach((p, i) => { p.classList.toggle("aqui", i === n); p.inert = i !== n; }); descubre(P[n]); g.pon(); }), vez = turnos(dos, sel, 6400);
  alEntrar(dos.closest(".tr-capitulo"), () => { viva = true; descubre(P[sel.i]); vez.empieza(); });
}

/* ——— Las tomas a lo ancho ——— */
{
  const visor = $(".tr-visor"), escena = $(".tr-escena", visor), cuantas = $("[data-cual]", visor), titulo = $("b", visor), dice = $("p", visor); let viva = false, pedida = 0;
  const g = grupo(visor, () => viva ? $$(".tr-visor-toma.aqui", visor) : [], { fijo: true });
  const sel = pestanas($(".tr-pestanas", visor), async n => {
    const b = sel.B[n], d = b.dataset, mio = ++pedida; tira.scrollTo({ left: b.offsetLeft - (tira.clientWidth - b.offsetWidth) / 2, behavior: quieto() ? "auto" : "smooth" }); escena.setAttribute("aria-labelledby", b.id); titulo.textContent = b.textContent; dice.textContent = d.dice; cuantas.textContent = n + 1;
    let m = $(`[data-toma="${d.toma}"]`, escena); const src = d.foto; await carga(src).catch(() => {}); if (mio !== pedida) return;
    if (!m) { m = document.createElement("div"); m.className = "tr-visor-toma"; m.dataset.toma = d.toma; m.append(Object.assign(new Image(1600, 900), { src, alt: d.alt })); $(".tr-visor-toma", visor).after(m); void m.offsetWidth; }
    $$(".tr-visor-toma", visor).forEach(x => x.classList.toggle("aqui", x === m)); g.pon();
    await espera(700); if (mio === pedida) for (const v of $$(".tr-visor-toma:not(.aqui) > video", visor)) v.remove();   // la toma que ya no se ve suelta su video
  });
  const uno = $(".tr-visor-toma", visor), tira = $(".tr-pestanas", visor), b0 = sel.B[sel.i]; tira.scrollLeft = b0.offsetLeft - (tira.clientWidth - b0.offsetWidth) / 2;   // en celular la tira empieza donde está la elegida
  let armada = false; alVer(visor, (_, ve) => {                            // al bajar se arma con la tercera parte a la vista; si se llega desde abajo, en cuanto asoma
    const r = visor.getBoundingClientRect(); if (!ve || armada || (r.top > 0 && innerHeight - r.top < r.height * .34)) return; armada = true; arma(uno).then(() => { viva = true; g.pon(); });
  }, { umbral: [0, .35], una: false });
}

alVer(vistos.keys(), e => { e.classList.add("ya"); vistos.get(e)(); }); alVer($$(".tr-capitulo").filter(c => !vistos.has(c)), e => e.classList.add("ya"));
