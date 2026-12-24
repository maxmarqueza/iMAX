// Nosotros: la entrada, el video que se abre, la foto que cambia con cada giro y la tira que avanza.
import { $, $$, alVer, cuadro, bezier, quieto, espera, raiz } from "../../comun/guion/utiles.js";
import { arma, cubre } from "../../comun/guion/cuadros.js";
import { irA } from "../../comun/guion/rueda.js";
import { pasoListo } from "../../comun/guion/paso.js";

const letraLista = Promise.race([document.fonts.load('400 1em "Rethink Sans"').catch(() => {}), espera(700)]);

/* ——— Entrada ——— título por renglones, luego el video y al final el texto (los tiempos van en el estilo) */
Promise.all([pasoListo, quieto() ? null : letraLista]).then(() => $(".nos-entrada").classList.add("ya"));

/* ——— Video ancho ——— resumen en ciclo; al tocarlo crece a 16:9 y corre la obra completa con subtítulos */
{
  const caja = $("#nos-video"), resumen = $(".nos-resumen", caja), obra = $(".nos-completo", caja), toca = $(".nos-toca", caja), rotulo = $("span", toca), sub = $(".nos-subtitulo", caja), sigue = $("#por-que");
  const PAREJA = bezier(.65, 0, .35, 1), SALE = bezier(.5, 0, .2, 1), VER = rotulo.textContent, CERRAR = "Cerrar el video", JUEGA = "M8 5.5v13l11-6.5z", TACHE = "M6.7 5.3 12 10.6l5.3-5.3 1.4 1.4-5.3 5.3 5.3 5.3-1.4 1.4-5.3-5.3-5.3 5.3-1.4-1.4 5.3-5.3-5.3-5.3z";
  const DICE = [[0, "Todo empieza en el terreno."], [1.8, "Llega el concreto y se cuela la base."], [5.8, "La estructura se levanta."], [7.63, "La bomba sube el concreto."], [11.69, "Adentro se cuela el entrepiso."], [13.79, "Una junto a otra, las naves toman forma."], [17.79, "La cubierta las cierra."], [22.89, "Escaleras y oficinas."], [24.39, "La nave queda lista."], [28.59, "La calle se llena de trabajo."], [33.09, "Y el parque, de industria."]];
  let abierto = false, seVe = false, turno = 0;
  const ahorra = () => quieto() || navigator.connection?.saveData, corre = v => v.play()?.catch(() => {});
  const columna = () => { const p = caja.parentElement, s = getComputedStyle(p); return p.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); };
  const medida = si => { const W = columna(), w = si ? Math.min(W, 2 * Math.round((innerHeight - 150) * 8 / 9)) : W; return { w, h: si ? Math.round(w * 9 / 16) : W / (parseFloat(getComputedStyle(caja).getPropertyValue("--proporcion")) || 2.625), x: (W - w) / 2 }; };
  const pon = m => { caja.style.width = m.w + "px"; caja.style.height = m.h + "px"; caja.style.marginLeft = m.x + "px"; };
  const suelta = () => { caja.style.width = caja.style.height = caja.style.marginLeft = ""; };
  const ancla = v => { raiz.style.overflowAnchor = v; };                    // mientras cambia de alto, el navegador no corrige el scroll por su cuenta
  const enCursor = () => $(".cursor-marco svg path")?.setAttribute("d", abierto ? TACHE : JUEGA);
  function mueve(si) {                                                      // de la medida que tiene ahora a la nueva, en 1 s
    const mio = ++turno, r = caja.getBoundingClientRect(), x = parseFloat(getComputedStyle(caja).marginLeft) || 0, m = medida(si), igual = Math.abs(r.height - m.h) < 2;
    if (igual && !si) { caja.classList.remove("se-mueve"); suelta(); ancla(""); return { m, r, igual }; } caja.classList.remove("se-mueve"); pon({ w: r.width, h: r.height, x }); void caja.offsetWidth; caja.classList.add("se-mueve"); ancla("none"); pon(m);
    espera(quieto() ? 0 : 1040).then(() => { if (mio !== turno) return; caja.classList.remove("se-mueve"); ancla(""); if (!si) suelta(); }); return { m, r, igual };
  }
  function abre() {
    if (abierto) return; abierto = true; rotulo.textContent = CERRAR; enCursor(); caja.classList.add("abierto"); if (obra.readyState) obra.currentTime = 0; corre(obra);
    const { m, r, igual } = mueve(true); if (!igual || r.top < 0 || r.bottom > innerHeight) irA(r.top + scrollY - (innerHeight - m.h) / 2 + 24, 1000, PAREJA); cuadro(lleva);
  }
  function cierra(motivo) {
    if (!abierto) return; abierto = false; rotulo.textContent = VER; enCursor(); caja.classList.remove("abierto", "corre"); obra.pause(); caja.style.setProperty("--p", 0); sub.textContent = ""; if (seVe && !ahorra()) corre(resumen);
    const { m, r } = mueve(false); if (motivo === "toca" || motivo === "fin") irA(sigue.getBoundingClientRect().top + scrollY - (r.height - m.h) - innerHeight * .55, 1000, SALE);
  }
  function lleva() {                                                        // línea de avance y subtítulo, por cuadro
    if (!abierto) return false; const t = obra.currentTime; caja.style.setProperty("--p", obra.duration ? (t / obra.duration).toFixed(4) : 0); let d = ""; for (const [a, s] of DICE) if (t >= a - .02) d = s; if (sub.textContent !== d) sub.textContent = d;
  }
  obra.addEventListener("playing", () => { if (!abierto) return obra.pause(); caja.classList.add("corre"); resumen.pause(); });
  obra.addEventListener("ended", () => cierra("fin")); $$("source", obra).at(-1).addEventListener("error", () => cierra("falla"));
  toca.addEventListener("click", () => abierto ? cierra("toca") : abre()); toca.addEventListener("pointerenter", enCursor);
  addEventListener("keydown", e => { if (e.key === "Escape") cierra("escape"); });
  addEventListener("resize", () => { if (abierto && !caja.classList.contains("se-mueve")) pon(medida(true)); });
  addEventListener("pageshow", e => { if (e.persisted && seVe && !abierto && !ahorra()) corre(resumen); });   // al regresar con «atrás»
  new IntersectionObserver(v => { const e = v.at(-1); seVe = e.isIntersecting; if (abierto) { if (e.intersectionRatio < .25) cierra("fuera"); } else if (seVe && !ahorra()) corre(resumen); else resumen.pause(); }, { threshold: [0, .24, .25, .26, .5] }).observe(caja);
}

/* ——— Los tres giros ——— al señalar uno se abre lo que hace, los demás se apagan y la foto se arma de nuevo */
{
  const lista = $(".nos-lista"), filas = [...lista.children], marco = $(".nos-foto"), fotos = $$(":scope > img", marco), lienzo = Object.assign(document.createElement("canvas"), { className: "cuadros" });
  let activa = -1, turno = 0, vista = false, raton = false;
  const lista_ = im => im.complete && im.naturalWidth ? Promise.resolve() : new Promise(ok => { im.loading = "eager"; for (const t of ["load", "error"]) im.addEventListener(t, ok, { once: true }); });
  const pinta = im => (g, w, h) => { cubre(g, im, w * 1.15, h * 1.25); cubre(g, im, w, h); };   // la copia más grande de abajo tapa los cuadros incompletos de la orilla
  const paso = (im, n) => arma(marco, { imagen: im, lienzo, desde: n, hasta: n, quita: false, pinta: pinta(im) });
  const alFrente = n => fotos.forEach((f, i) => f.classList.toggle("va", i === n));
  async function cambia(n) {
    const mio = ++turno; if (quieto()) { alFrente(n); marco.classList.add("ya"); return; } await lista_(fotos[n]); if (mio !== turno) return; if (!fotos[n].naturalWidth) return;
    for (let p = 1; p <= 4; p++) { await paso(fotos[n], p); if (mio !== turno) return; if (p === 1) { alFrente(n); marco.append(lienzo); } await espera(85); if (mio !== turno) return; }
    marco.classList.add("ya"); marco.classList.remove("arma"); lienzo.remove();
  }
  function elige(i) {
    if (i === activa) return; activa = i; lista.classList.toggle("elige", i >= 0); filas.forEach((f, k) => { f.classList.toggle("va", k === i); $("button", f).setAttribute("aria-expanded", k === i); }); if (vista) cambia(i + 1);
  }
  const cual = e => filas.findIndex(f => f.contains(e.target));
  lista.addEventListener("pointerover", e => { raton = e.pointerType === "mouse"; const i = cual(e); if (raton && i >= 0) elige(i); });
  lista.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") elige(-1); });
  lista.addEventListener("pointerdown", e => { raton = e.pointerType === "mouse"; });
  lista.addEventListener("click", e => { const b = e.target.closest("button"), i = cual(e); if (!b) return; elige(raton && e.detail ? i : activa === i ? -1 : i); });
  lista.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) elige(cual(e)); });
  lista.addEventListener("focusout", e => { if (!lista.contains(e.relatedTarget) && !lista.matches(":hover")) elige(-1); });
  lista.addEventListener("keydown", e => { if (e.key === "Escape") elige(-1); });
  // la foto espera hecha cuadros azules y se arma cuando ya se ve
  alVer(marco, async () => { await lista_(fotos[0]); if (!vista && !quieto() && !turno) { await paso(fotos[0], 0); if (!turno) marco.append(lienzo); } }, { umbral: 0, margen: "60% 0px" });
  alVer(marco, () => { vista = true; cambia(activa + 1); fotos.forEach(lista_); }, { umbral: .35 });
  // centrada contra la foto, sin que un renglón abierto se salga por abajo; ese alto queda reservado para que nada brinque
  const acomoda = () => {
    if (innerWidth <= 900) { lista.style.removeProperty("--sube"); lista.style.removeProperty("--reserva"); return; }
    const foto = marco.offsetHeight, cerrada = 1 + filas.reduce((s, f) => s + $("h3", f).offsetHeight + 1, 0), historia = Math.max(...filas.map(f => [...$("ul", f).children].reduce((s, l) => s + l.offsetHeight, 0))) + 20;
    lista.style.setProperty("--sube", Math.max(0, Math.min((foto - cerrada) / 2, foto - cerrada - historia)).toFixed(1) + "px"); lista.style.setProperty("--reserva", cerrada + historia + "px");
  };
  new ResizeObserver(acomoda).observe(marco); letraLista.then(acomoda);
}

/* ——— La tira ——— siempre a la misma velocidad, sin importar cuánto mida */
{
  const tira = $(".nos-tira"), una = $("ul", tira), VEL = 33.4;
  if (!quieto()) {
    const arregla = () => { const w = una.getBoundingClientRect().width; if (!w) return; const faltan = Math.ceil(tira.clientWidth / w) + 1 - tira.children.length; for (let i = 0; i < faltan; i++) { const c = una.cloneNode(true); c.removeAttribute("aria-labelledby"); c.setAttribute("aria-hidden", "true"); tira.append(c); } tira.style.setProperty("--vuelta", (w / VEL).toFixed(2) + "s"); };
    arregla(); letraLista.then(arregla); addEventListener("resize", arregla);
  }
  alVer(tira, (e, si) => tira.classList.toggle("fuera", !si), { una: false, umbral: 0 });
}
