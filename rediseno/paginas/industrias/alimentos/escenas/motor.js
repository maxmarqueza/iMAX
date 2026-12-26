// Lo que hace correr las escenas de las cuatro páginas del agente 08.
//   escena(marco, (E, i, primera) => { … }, { arranca, avanza, repite, unaVuelta })     arranca: qué parte del marco tiene que verse (0 a 1)   avanza: pasa sola a la siguiente pestaña ([primera vuelta, las demás])   repite: vuelve a empezar
// La función cuenta la escena de la opción i con E.en(ms, …): los ms se cuentan desde que empieza. Si se toca otra pestaña, lo pendiente se cancela y empieza la nueva.
// La primera vez el reloj arranca justo cuando el marco cruza su punto, aunque la foto todavía se esté armando. Si la foto no ha llegado, la espera: los letreros señalan algo en ella.
// Con «reducir movimiento» todo corre en orden y de golpe: queda el estado final.
import { $, $$, alVer, cuadro, acota, quieto } from "../../../../comun/guion/utiles.js";
const APAGA = 165;                                                       // lo viejo se apaga, se cambia y aparece lo nuevo; nunca se enciman
const frena = t => 1 - (1 - t) ** 3;
const CELULAR = matchMedia("(max-width: 600px)");                         // el mismo corte que motor.css
const BANDERA = '<svg viewBox="-.8 -.9 13.6 13.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 11V1.5h7l-2 2.75 2 2.75h-7"/></svg>';

// una línea suave que pasa por todos los puntos (en fracción de la foto), para un SVG de 1600×900
export const curva = p => { const q = p.map(([x, y]) => [x * 1600, y * 900]), r = v => Math.round(v * 10) / 10; return q.map(([x, y], i) => { if (!i) return `M${r(x)} ${r(y)}`; const a = q[i - 2] ?? q[i - 1], b = q[i - 1], d = q[i + 1] ?? q[i]; return `C${r(b[0] + (x - a[0]) / 6)} ${r(b[1] + (y - a[1]) / 6)} ${r(x - (d[0] - b[0]) / 6)} ${r(y - (d[1] - b[1]) / 6)} ${r(x)} ${r(y)}`; }).join(""); };

export function escena(donde, cuenta, { arranca = .45, avanza = 0, repite = 0, unaVuelta = false } = {}) {
  const raiz = typeof donde === "string" ? $(donde) : donde; if (!raiz) return;
  const botones = $$(".pes button", raiz), voz = $("[aria-live]", raiz), relojes = new Set(), cambios = new Map(), conteos = new Map();
  const sello = $(":scope > .ilustrativa", raiz.closest(".marco-escena") || raiz);
  let elegida = 0, tocada = false, visible = false, empezo = false, cola = null;
  const nodo = g => typeof g === "string" ? $(`[data-g="${g}"]`, raiz) : g;
  const luego = (ms, fn) => { const id = setTimeout(() => { relojes.delete(id); fn(); }, ms); relojes.add(id); return id; };
  const detiene = () => { relojes.forEach(clearTimeout); relojes.clear(); cambios.clear(); [...conteos.values()].forEach(para => para()); conteos.clear(); };
  const escribe = (n, texto, estado, bandera) => { if (bandera) { n.innerHTML = BANDERA; n.append(texto); } else n.textContent = texto; if (estado) n.dataset.e = estado; else n.removeAttribute("data-e"); };

  const E = {
    raiz, $: s => $(s, raiz), $$: s => $$(s, raiz),
    en: (ms, fn) => cola ? cola.push([ms, cola.length, fn]) : luego(ms, fn),
    // pone el dato de una vez (al arrancar, o cuando la tarjeta entera ya está apagada)
    ya(g, texto, estado = "", bandera = false) { const n = nodo(g); conteos.get(n)?.(); clearTimeout(cambios.get(n)); n.classList.remove("fuera"); escribe(n, texto, estado, bandera); },
    // apaga lo viejo, cambia y prende lo nuevo
    pon(g, texto, estado = "", bandera = false) { const n = nodo(g); conteos.get(n)?.(); if (cola) return escribe(n, texto, estado, bandera); clearTimeout(cambios.get(n)); n.classList.add("fuera"); cambios.set(n, luego(APAGA, () => { escribe(n, texto, estado, bandera); n.classList.remove("fuera"); })); },
    // una cifra que corre de un valor a otro y frena
    cifra(g, de, a, ms, forma = v => String(Math.round(v))) {
      const n = nodo(g); conteos.get(n)?.(); if (cola) { n.textContent = forma(a); return; }
      const t0 = performance.now(); let u = "";
      const para = cuadro(t => { const p = acota((t - t0) / ms), s = forma(de + (a - de) * frena(p)); if (s !== u) n.textContent = u = s; if (p >= 1) { conteos.delete(n); return false; } });
      conteos.set(n, () => { para(); conteos.delete(n); });
    },
    // un texto que se teclea; regresa cuánto tarda
    teclea(g, texto, letra = 26) {
      const n = nodo(g); if (cola) { n.textContent = texto; return 0; }
      n.textContent = ""; n.classList.add("teclea"); const t0 = performance.now(); let u = -1;
      const para = cuadro(t => { const k = Math.min(texto.length, Math.floor((t - t0) / letra)); if (k !== u) n.textContent = texto.slice(0, u = k); if (k >= texto.length) { n.classList.remove("teclea"); conteos.delete(n); return false; } });
      conteos.set(n, () => { para(); n.classList.remove("teclea"); conteos.delete(n); }); return texto.length * letra;
    },
    clase(s, c, si = true) { (typeof s === "string" ? $$(s, raiz) : [s]).forEach(n => n.classList.toggle(c, si)); },
    // prende o apaga el letrero de un punto y lo recorre si se saldría del marco
    letrero(p, si = true) { const n = typeof p === "string" ? $(`[data-pt="${p}"]`, raiz) : p, l = $(".let", n); if (si) { n.classList.add("ve"); acomoda(n, l); } n.classList.toggle("con", si); },
    di: texto => { if (voz && tocada) voz.textContent = texto; }
  };
  // El letrero no se sale del marco ni se encima en la tarjeta, las pestañas o el sello: primero se recorre; si no cabe se voltea; y si tampoco, se aleja hacia abajo.
  // El que va de lado prueba su lado, luego el otro, y si ninguno le sirve se pone arriba o abajo como los demás
  function acomoda(n, l, otros = $$(".pt.con .let", raiz).filter(x => x !== l)) {
    if (!l) return; const m = raiz.getBoundingClientRect(), cel = CELULAR.matches && n.matches(".pt--m-abajo"), q = n.getBoundingClientRect(), c = q.left + q.width / 2, w = l.offsetWidth / 2, alto = l.offsetHeight, topes = [...$$(".tj, .pes", raiz), sello, ...otros].filter(Boolean).map(x => x.getBoundingClientRect());
    n.dataset.abajo ??= n.matches(".pt--abajo") ? "si" : ""; n.dataset.lado ??= n.matches(".pt--der") ? "der" : n.matches(".pt--izq") ? "izq" : ""; const natural = cel || !!n.dataset.abajo, lado = n.dataset.lado;
    if (lado && !cel) {
      const cabe = s => { const x = s === "der" ? c + 15 : c - 15 - 2 * w, y = (q.top + q.bottom - alto) / 2; return x >= m.left + 4 && x + 2 * w <= m.right - 4 && topes.every(t => x > t.right + 3 || x + 2 * w < t.left - 3 || y > t.bottom + 3 || y + alto < t.top - 3); };
      const s = [lado, lado === "der" ? "izq" : "der"].find(cabe) || ""; n.classList.toggle("pt--der", s === "der"); n.classList.toggle("pt--izq", s === "izq"); n.classList.toggle("pt--abajo", !!n.dataset.abajo); if (s) return;
    }
    const prueba = (abajo, lejos = 18) => {
      const y1 = abajo ? q.bottom + lejos : q.top - lejos - alto, y2 = y1 + alto; let dx = Math.max(m.left + 10 - (c - w), 0) - Math.max(c + w - (m.right - 10), 0), choca = null; const cabe = d => Math.abs(d) <= w - 10 && c + d - w >= m.left + 4 && c + d + w <= m.right - 4;
      for (const t of topes) { if (y2 < t.top - 4 || y1 > t.bottom + 4 || c + dx - w > t.right + 3 || c + dx + w < t.left - 3) continue; const der = t.right + 4 - (c - w), izq = t.left - 4 - (c + w); if (cabe(der)) dx = der; else if (cabe(izq)) dx = izq; else choca = t; }
      return { dx, abajo, lejos, choca, bien: !choca && y1 >= m.top + 4 && y2 <= m.bottom - 4 };
    };
    const plano = $(".esc-plano", raiz)?.getBoundingClientRect(), hasta = +n.dataset.hasta ? Math.max(18, plano.top + plano.height * n.dataset.hasta - q.bottom) : 18;   // data-hasta: a qué altura de la foto empieza el letrero
    let r = prueba(natural, hasta); if (!r.bien && !cel) { const s = prueba(!natural); if (s.bien) r = s; }
    for (let k = 0, lejos = hasta; k < 4 && !r.bien; k++) { const s = prueba(true, lejos); if (s.bien) r = s; else if (s.choca) lejos = s.choca.bottom + 8 - q.bottom; else break; }
    if (!cel) n.classList.toggle("pt--abajo", r.abajo); l.style.setProperty("--dx", `${Math.round(r.dx)}px`); n.style.setProperty("--baja", `${Math.round(r.lejos)}px`);
  }
  function esquina() {                                       // «Imagen ilustrativa» toma la primera esquina libre: abajo a la derecha, abajo a la izquierda, encima de las pestañas, y hasta el final las de arriba. Si puede, tampoco pisa un punto ni un recorrido
    if (!sello) return; const m = raiz.getBoundingClientRect(), a = sello.offsetWidth, h = sello.offsetHeight, o = 10, cajas = s => $$(s, raiz).map(n => n.getBoundingClientRect()), T = cajas(".tj, .pes"), der = m.right - o - a, izq = m.left + o, arr = m.top + o, aba = m.bottom - o - h;
    const libre = ([x, y], C) => C.every(t => x > t.right + 8 || x + a < t.left - 8 || y > t.bottom + 8 || y + h < t.top - 8), lugares = [[der, aba], [izq, aba], ...cajas(".pes").flatMap(t => [[der, t.top - 9 - h], [izq, t.top - 9 - h]]), [der, arr], [izq, arr], ...T.map(t => [der, t.bottom + 9])].filter(p => p[1] >= arr && p[1] <= aba && libre(p, T)), P = cajas(".pt");
    const [x, y] = lugares.find(p => libre(p, P)) || lugares[0] || [der, aba]; Object.assign(sello.style, { left: `${x - m.left}px`, top: `${y - m.top}px`, right: "auto", bottom: "auto" });
  }
  function corre(i) {
    const primera = !empezo; detiene(); empezo = true; elegida = i; botones.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    if (quieto()) { cola = []; cuenta(E, i, primera); cola.sort((a, b) => a[0] - b[0] || a[1] - b[1]); for (const [, , fn] of cola) fn(); cola = null; return; }
    cuenta(E, i, primera); const espera = [avanza].flat(); if (repite) luego(repite, () => { if (visible) corre(i); else empezo = false; });
    if (avanza && !tocada && !(unaVuelta && i === botones.length - 1)) luego(primera ? espera[0] : espera.at(-1), () => { if (visible && !tocada) corre((i + 1) % botones.length); });
  }
  botones.forEach((b, i) => b.addEventListener("click", () => { tocada = true; if (i !== elegida || !empezo) corre(i); }));
  raiz.addEventListener("elige", e => { tocada = true; corre(e.detail); });
  const marco = raiz.closest(".ind-marco"), foto = marco && $(":scope > img, :scope > picture > img", marco), llego = () => !foto || foto.naturalWidth > 0 || marco.classList.contains("ya");
  const empieza = () => { if (empezo || !visible) return; if (llego()) corre(elegida); else ["load", "error"].forEach(q => foto.addEventListener(q, empieza, { once: true })); };
  alVer(raiz, (_, si) => { visible = si; if (!si) return; if (!empezo) empieza(); else if (avanza && !unaVuelta && !tocada && !relojes.size) corre((elegida + 1) % botones.length); }, { umbral: arranca, una: false });
  new ResizeObserver(() => { esquina(); $$(".pt.con", raiz).map(n => [n, $(".let", n)]).forEach(([n, l], i, A) => acomoda(n, l, A.slice(0, i).map(x => x[1]))); }).observe(raiz); document.fonts?.ready.then(esquina);
  return { corre, E };
}
