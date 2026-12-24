// Plantilla de servicio: la hoja que entra de lado, la vista fija con sus escenas y el cierre de cuatro formas.
//   import { servicio } from "../../comun/servicio/servicio.js";
//   servicio({ cuadros, pasos, portada, linea })            cómo se escribe cada cosa: LEEME.md
import { $, $$, raiz, quieto, acota, anima, curva, espera } from "../guion/utiles.js";
import { irA } from "../guion/rueda.js"; import { pasoListo, llegada } from "../guion/paso.js"; import { barraLista } from "../guion/barra.js"; import { estela } from "../guion/estela.js";
const CEL = matchMedia("(max-width: 900px)"), lista = t => (t || "").trim().split(/\s+/);

// un número que cambia a la vista: cuenta(el, 150000, 132000)
export const cuenta = (el, de, a, { ms = 870, forma = n => Math.round(n).toLocaleString("es-MX") } = {}) => { if (quieto()) { el.textContent = forma(a); return Promise.resolve(); } const v = el._v = (el._v || 0) + 1; return anima(ms, p => { if (el._v === v) el.textContent = forma(de + (a - de) * p); }, curva.principal); };

// esperas que se cancelan juntas y que no avanzan mientras aquello no se ve
function reloj(seVe) { const T = new Set(); const luego = (ms, fn) => { const o = {}; T.add(o); const toca = () => { if (!T.has(o)) return; if (!seVe()) { o.t = setTimeout(toca, 240); return; } T.delete(o); fn(); }; o.t = setTimeout(toca, ms); return o; }; return { luego, limpia: () => { for (const o of T) clearTimeout(o.t); T.clear(); } }; }

export function servicio({ cuadros = {}, pasos = {}, portada: alCuadro, cuadro: alPoner, linea = .6 } = {}) {
  const S = $(".sv"); if (!S) return; const vista = $(".sv-vista", S), frente = $(".sv-portada", S), texto = $(".sv-texto", S), tablero = $(".sv-tablero", S), muestra = $(".sv-muestra", S), B = $$("[data-paso]", texto);
  let ve = true, T = -1, frenteVe = true, pide = 0, fijo = null, relleno = [];

  /* ——— Escenas: piezas con su lugar en cada cuadro ——— */
  const piezas = tablero ? $$("[data-pieza]", tablero) : [], porCuadro = tablero ? $$("[data-en]", tablero) : [], marcas = $$("[data-marca], [data-ve]", S), inter = tablero ? $$("[data-va]", tablero) : [], R = reloj(() => ve && !document.hidden), hechos = {}, trazos = []; let lineas;
  // un cuadro puede partir de otro:  { como: "idea", plano: [10, 30, 80, 40], nota: null }
  const resuelve = n => hechos[n] ??= (() => { const { como, ...mio } = cuadros[n] || {}; return { ...(como ? resuelve(como) : {}), ...mio }; })();
  const E = { S, vista, tablero, texto, paso: null, cuadro: null, avance: 0, luego: R.luego, cuenta, get cel() { return CEL.matches; }, get quieto() { return quieto(); }, pieza: n => $(`[data-pieza="${n}"]`, tablero), pon, ve: elige };

  function traza(L = [], primero) {
    if (!L.length && !trazos.length) return; if (!lineas) { lineas = document.createElementNS("http://www.w3.org/2000/svg", "svg"); lineas.setAttribute("class", "sv-lineas"); lineas.setAttribute("viewBox", "0 0 100 100"); lineas.setAttribute("aria-hidden", "true"); if (tablero.dataset.lineas) lineas.classList.add("sv-lineas--" + tablero.dataset.lineas); tablero.prepend(lineas); }
    for (let i = 0; i < Math.max(L.length, trazos.length); i++) { const o = trazos[i] ??= { p: lineas.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "path")), d: "" }, d = L[i] || ""; if (o.d === d) continue; const habia = !!o.d; o.d = d; clearTimeout(o.a); clearTimeout(o.b); o.p.classList.remove("va"); if (!d) continue; const q = quieto(); o.a = setTimeout(() => o.p.setAttribute("d", d), habia && !q ? 160 : 0); o.b = setTimeout(() => o.p.classList.add("va"), q ? 0 : primero ? 300 : 1000); }
  }
  function pon(n) {
    if (E.cuadro === n || !tablero) return; const antes = E.cuadro, G = resuelve(n), entran = []; let salen = 0; E.cuadro = n; tablero.dataset.cuadro = n;
    for (const el of piezas) { const g = G[el.dataset.pieza], esta = el.classList.contains("va"); if (!g) { if (esta) { salen++; el.classList.remove("va", "releva"); } continue; } if (!esta) { entran.push(el); el.classList.add("seca"); } ["x", "y", "w", "h"].forEach((k, i) => el.style.setProperty("--" + k, g[i])); }
    if (entran.length) { void tablero.offsetWidth; for (const el of entran) { el.classList.toggle("releva", salen > 0 || !antes); el.classList.remove("seca"); } void tablero.offsetWidth; for (const el of entran) el.classList.add("va"); }
    for (const el of porCuadro) el.classList.toggle("va", lista(el.dataset.en).includes(n));
    for (const el of inter) { const k = lista(el.dataset.va).indexOf(n); if (k < 0) continue; el.style.setProperty("--va", k); $$(":scope > span", el).forEach((s, i) => s.classList.toggle("va", i === k)); }
    for (const el of marcas) { const si = lista(el.dataset.marca || el.dataset.ve).includes(n); el.classList.toggle("va", si); if (el.dataset.ve) el.setAttribute("aria-pressed", si); }
    traza(G.lineas, !antes); alPoner?.(n, E, antes);
  }
  // un paso: ["cuadro", ms, "otro", { repite: 3500, desde: "otro" }]  o  { cuadros: […], entra(E), avance(p, E), sale(E) }
  const orden = P => { const v = pasos[P] ?? (cuadros[P] ? [P] : []), a = Array.isArray(v) ? v : v.cuadros || []; return Object.assign({ cuadros: a.filter(x => typeof x !== "object") }, ...a.filter(x => typeof x === "object"), Array.isArray(v) ? {} : { ...v, cuadros: a.filter(x => typeof x !== "object") }); };
  function corre(q, i = 0) { const c = q.cuadros; if (i >= c.length) { if (q.repite) R.luego(q.repite, () => corre(q, Math.max(0, c.indexOf(q.desde ?? c[0])))); return; } if (typeof c[i] === "number") R.luego(c[i], () => corre(q, i + 1)); else { pon(c[i]); corre(q, i + 1); } }
  function cambia(P) {
    const antes = E.paso, era = antes && orden(antes); R.limpia(); era?.sale?.(E, P); E.paso = P; if (tablero) tablero.dataset.paso = P; const q = orden(P);
    if (quieto()) { const c = q.cuadros.filter(x => typeof x === "string"); q.entra?.(E, antes); if (c.length) pon(q.quieto || c.at(-1)); return; }
    R.luego(antes ? 100 : 0, () => { q.entra?.(E, antes); corre(q); });
  }
  // la persona elige: se queda ahí hasta que baje o suba 120 px; si ese paso se repite solo, vuelve a andar a los 9 segundos
  function elige(n) { fijo = scrollY; const q = orden(E.paso), c = q.cuadros, i = c.indexOf(n); R.limpia(); pon(n); if (q.repite && i >= 0 && !quieto()) R.luego(9000, () => corre(q, i + 1)); }
  texto.addEventListener("click", e => { const b = e.target.closest("[data-ve]"); if (b) { const P = b.closest("[data-paso]")?.dataset.paso; if (P && P !== E.paso) { R.limpia(); E.paso = P; tablero.dataset.paso = P; } elige(lista(b.dataset.ve)[0]); } });

  /* ——— Medir el scroll: la hoja, el paso y su avance ——— */
  const ligas = $$(".barra .pestana, .barra .barra-contacto, .barra .barra-wa");
  function mide() {
    pide = 0; const h = innerHeight, r = S.getBoundingClientRect(), y = -r.top, cel = CEL.matches; ve = r.bottom > 0 && r.top < h;
    if (cel) { const si = frente.offsetHeight - y <= h / 2; S.classList.toggle("enciende", si); if (si) S.classList.add("ya"); frenteVe = !si; }
    else {
      const t = acota((y / h - .2) / .75); frenteVe = t < .19;
      if (t !== T) { T = t; const p = (1 - Math.cos(Math.PI * t)) / 2; S.style.setProperty("--t", t.toFixed(4)); S.style.setProperty("--abre", p.toFixed(5)); S.classList.toggle("media", p > .4545); const orilla = r.width * (1 - p / 2); for (const a of ligas) { const q = t > 0 && t < .6 ? a.getBoundingClientRect() : null; a.classList.toggle("sobre-papel", !!q && q.left + q.width / 2 > orilla); } }
    }
    if (!B.length) return; const L = h * (cel ? .832 : linea), A = B.map((b, i) => b.getBoundingClientRect().top + (relleno[i] || 0)); let i = 0; for (let k = 1; k < B.length; k++) if (A[k] <= L) i = k;
    const P = B[i].dataset.paso; let a = i, z = i + 1; while (a > 0 && B[a - 1].dataset.paso === P) a--; while (z < B.length && B[z].dataset.paso === P) z++;
    if (fijo !== null && Math.abs(scrollY - fijo) > 120) fijo = null; if (fijo !== null) return; if (P !== E.paso) cambia(P);
    const s0 = a ? y + A[a] - L : 0, s1 = z < B.length ? y + A[z] - L : y + r.bottom - h, p = acota((y - s0) / Math.max(1, s1 - s0)); if (p !== E.avance) { E.avance = p; tablero?.style.setProperty("--avance", p.toFixed(4)); orden(P).avance?.(p, E); }
  }
  const rellena = () => { relleno = B.map(b => b.matches(".sv-bloque") ? parseFloat(getComputedStyle(b).paddingTop) || 0 : 0); };   // en un bloque cuenta el título, no la raya de arriba
  const pideMedir = () => { pide ||= requestAnimationFrame(mide); };
  addEventListener("scroll", pideMedir, { passive: true }); const otra = () => { T = -1; rellena(); pideMedir(); }; addEventListener("resize", otra); CEL.addEventListener("change", otra); rellena(); mide();

  /* ——— Portada: las tarjetas corren solas ——— */
  const M = reloj(() => frenteVe && !document.hidden), tiempos = lista(muestra?.dataset.tiempos || "2600 1700 1600 3900").map(Number);
  // en celular, si una tarjeta toma el lugar de otra, la columna no brinca: se acomoda en .8 s
  const primera = muestra?.firstElementChild, acomoda = y0 => { const d = y0 - primera.offsetTop; if (d && y0 && primera.offsetParent && CEL.matches && !quieto()) muestra.animate({ translate: [`0 ${d}px`, "0 0"] }, { duration: 800, easing: "cubic-bezier(.16, 1, .3, 1)" }); };
  function cara(k) { const y0 = primera.offsetTop; muestra.dataset.cuadro = k; $$("[data-desde]", muestra).forEach(e => e.classList.toggle("va", k > 0 && k >= +e.dataset.desde)); $$("[data-en]", muestra).forEach(e => e.classList.toggle("va", k > 0 && lista(e.dataset.en).includes(String(k)))); $$("[data-resalta]", muestra).forEach(e => e.classList.toggle("va", lista(e.dataset.resalta).includes(String(k)))); acomoda(y0); alCuadro?.(k, muestra, E); }
  function rueda(k) { cara(k); M.luego(k ? tiempos[k - 1] : 700, () => rueda(k < tiempos.length && k ? k + 1 : k ? 0 : 1)); }
  $(".sv-baja", S)?.addEventListener("click", () => irA(CEL.matches ? frente.offsetHeight + S.getBoundingClientRect().top + scrollY : .95 * innerHeight, 960));

  /* ——— Estela del cursor: solo sobre lo azul del paisaje y mientras se ve el título ——— */
  const foto = $(".sv-fondo img", vista);
  if (foto && !quieto() && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const L = document.createElement("canvas"); L.className = "estela sv-estela"; L.setAttribute("aria-hidden", "true"); foto.closest(".sv-fondo").after(L);
    let azul, an = 0, al = 0, q = {}, tq = -99;      // copia chica de la foto: 1 donde es cielo o agua
    const lee = () => { an = 192; al = Math.round(an * foto.naturalHeight / foto.naturalWidth); const c = document.createElement("canvas"); c.width = an; c.height = al; const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(foto, 0, 0, an, al); const D = g.getImageData(0, 0, an, al).data; azul = new Uint8Array(an * al); for (let i = 0; i < azul.length; i++) { const r = D[4 * i], v = D[4 * i + 1], b = D[4 * i + 2]; azul[i] = b > 90 && b - r > 60 && b - v > 22 ? 1 : 0; } };
    const caja = () => { const t = performance.now(); if (t - tq > 14) { tq = t; const r = foto.getBoundingClientRect(), k = Math.max(r.width / foto.naturalWidth, r.height / foto.naturalHeight), [a, b] = getComputedStyle(foto).objectPosition.split(" ").map(v => parseFloat(v) / 100), w = foto.naturalWidth * k, h = foto.naturalHeight * k; q = { x: r.left + (r.width - w) * a, y: r.top + (r.height - h) * b, w, h }; } return q; };
    (foto.complete && foto.naturalWidth ? Promise.resolve() : new Promise(f => foto.addEventListener("load", f, { once: true }))).then(() => { lee(); estela(L, { activa: () => !CEL.matches && !S.classList.contains("media"), cabe: (x, y) => { const c = caja(), i = Math.floor((x - c.x) / c.w * an), j = Math.floor((y - c.y) / c.h * al); return i >= 0 && j >= 0 && i < an && j < al ? azul[j * an + i] : 0; } }); }).catch(() => {});
  }

  /* ——— Entrada.  Si se llega de otra página, el paisaje ya viene puesto: título, tarjetas y al final la barra ——— */
  const viene = raiz.classList.contains("llega") && !!llegada?.imagen; if (viene) document.body.setAttribute("data-barra-espera", "");
  pasoListo.then(async () => { if (viene) { S.classList.add("luz"); await espera(170); } S.classList.add("entra"); if (muestra) { if (quieto()) cara(tiempos.length); else setTimeout(() => rueda(1), viene ? 450 : 280); } if (viene) { await espera(850); barraLista(); } });

  /* ——— Cierre: la frase se llena palabra por palabra ——— */
  $$(".sv-cierre-frase").forEach(f => { const t = f.textContent.trim().split(/[ \n\t]+/); f.replaceChildren(...t.flatMap((w, i) => { const s = document.createElement("span"); s.textContent = w; s.style.setProperty("--w", i); return i ? [" ", s] : [s]; })); });
  S.servicio = E; return E;
}
