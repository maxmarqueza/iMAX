// Una demostración: la foto, lo que se señala sobre ella, una tarjeta con dos datos y su resultado, y pestañas para ver otro caso.
//   demo("#patio", { estados: [ { pestana, titulo, dato, a: ["Rótulo", "Valor", "tono"], b: […], resultado: ["tono", "Texto", " sigue"], nota, marcas }, … ] })
// Lo que se escribe aquí es siempre un ejemplo. Todas las opciones están en LEEME.md.
import { $, $$, alVer, quieto } from "../guion/utiles.js";

const TIEMPOS = { marca: 150, entre: 300, a: 750, b: 1050, resultado: 2000 };          // desde que se ve la foto, en milésimas
const CAMBIO = 200, TONOS = ["bien", "mal", "aviso", "acento"];
export const tono = (e, t) => { for (const x of TONOS) e.classList.toggle("es-" + x, x === t); };
const crea = (tag, clase, html = "") => { const e = document.createElement(tag); e.className = clase; e.innerHTML = html; return e; };
const mas = (base, extra = "") => base + extra.split(" ").filter(Boolean).map(x => ` ${base}--${x}`).join("");
const CARTA = `<p class="ind-carta-t"><b data-d="titulo"></b><span data-d="dato"></span></p>
<div class="ind-carta-d"><p data-p="a"><span data-d="ak"></span><b data-d="a"></b></p><p data-p="b"><span data-d="bk"></span><b data-d="b"></b></p></div>
<p class="ind-carta-r"><b data-d="r"></b><span data-d="rs"></span></p><p class="ind-carta-n"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 21V4h12l-3 4.500 3 4.500H6"/></svg><span data-d="nota"></span></p>`;

const BANDERA = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 21V4h12l-3 4.500 3 4.500H6"/></svg>`;
/** Letrero con banderita y color:  texto: avisa("mal", "Se detiene") */
export const avisa = (t, dice) => `<b class="es-${t}">${BANDERA}${dice}</b>`;

export function demo(donde, { estados, carta = "", pestanas = {}, tiempos = {}, sola = 0, inicia = 0, puestas = false, alPoner } = {}) {
  const pieza = typeof donde === "string" ? $(donde) : donde; if (!pieza) return; const marco = $(".ind-marco", pieza), T = { ...TIEMPOS, ...tiempos };
  const c = crea("div", mas("ind-carta", carta), CARTA); marco.append(c);
  const de = (raiz, k) => Object.fromEntries($$(`[data-${k}]`, raiz).map(e => [e.dataset[k], e])), D = de(c, "d"), P = de(c, "p"), marcas = de(marco, "marca"), voz = D.r.parentElement;
  let puesto = -1, relojes = [], limpia = null, tocada = false, vista = false, empezo = false, grupo, botones = [];
  const luego = (ms, fn) => { const r = setTimeout(() => { relojes = relojes.filter(x => x !== r); fn(); }, ms); relojes.push(r); }, para = () => { relojes.forEach(clearTimeout); relojes = []; };

  if (estados.length > 1) {
    grupo = crea("div", mas("ind-pestanas", pestanas.lado)); grupo.setAttribute("role", "group"); grupo.setAttribute("aria-label", pestanas.nombre || "Elige un ejemplo");
    botones = estados.map((e, i) => { const b = crea("button", ""); b.type = "button"; b.textContent = e.pestana; b.dataset.cursor = "punto"; b.addEventListener("click", () => { tocada = true; voz.setAttribute("aria-live", "polite"); elige(i); }); grupo.append(b); return b; }); marco.append(grupo);
  }

  // ——— Textos ———
  const pon = { a: v => { D.ak.textContent = v[0] ?? ""; D.a.textContent = v[1] ?? ""; D.a.dataset.tono = v[2] ?? ""; D.a.classList.toggle("vacio", v[1] === "—"); tono(D.a, ""); }, b: v => { D.bk.textContent = v[0] ?? ""; D.b.textContent = v[1] ?? ""; D.b.dataset.tono = v[2] ?? ""; D.b.classList.toggle("vacio", v[1] === "—"); tono(D.b, ""); },
    resultado: v => { D.r.textContent = v[1] ?? ""; D.rs.textContent = v[2] ?? ""; tono(D.r, v[0]); }, nota: v => { const [t, x] = Array.isArray(v) ? v : ["", v ?? ""]; D.nota.textContent = x; tono(D.nota.parentElement, t); }, titulo: v => { D.titulo.textContent = v ?? ""; }, dato: v => { D.dato.textContent = v ?? ""; } };
  const piezas = { a: [D.a], b: [D.b], resultado: [voz], nota: [D.nota.parentElement], titulo: [D.titulo], dato: [D.dato] };
  /** Cambia textos de la tarjeta con un desvanecido:  di({ nota: "Sumando…", b: ["Mesas", "12"] }) */
  function di(que) { const E = Object.keys(que).flatMap(k => piezas[k]); E.forEach(e => e.classList.add("sale")); luego(160, () => { for (const [k, v] of Object.entries(que)) { pon[k](v); if (k === "a" || k === "b") tono(D[k], D[k].dataset.tono); } E.forEach(e => e.classList.remove("sale")); }); }
  /** Cambia el texto de un letrero:  letrero("puerta", "<b>Sale en 5 min</b>") */
  function letrero(k, html) { const l = marcas[k] && $(".ind-letrero", marcas[k]); if (!l) return; l.classList.add("sale"); luego(160, () => { l.innerHTML = html; acomoda(); l.classList.remove("sale"); }); }
  function escribe(e) {
    const x = { ...e, ...(e.antes || {}) }; pon.titulo(x.titulo); pon.dato(x.dato); pon.a(x.a || []); pon.b(x.b || []); pon.resultado(x.resultado || []); pon.nota(x.nota); c.classList.toggle("espera", !!e.antes);
    for (const [k, m] of Object.entries(marcas)) {
      const v = e.marcas?.[k]; m.classList.toggle("no-va", !v && !m.hasAttribute("data-siempre")); if (!v) continue; const l = $(".ind-letrero", m), dice = e.antes?.letreros?.[k] ?? v.texto; if (dice !== undefined && l) l.innerHTML = dice; m.classList.toggle("muda", dice === "");
      for (const [p, q] of [["x", "--x"], ["y", "--y"], ["an", "--an"], ["al", "--al"]]) if (v[p] !== undefined) m.style.setProperty(q, v[p] + "%"); if (v.lado !== undefined) m.dataset.lado = v.lado; if (v.numero !== undefined) m.dataset.numero = v.numero;
    }
    ponTrazos(e); acomoda();
  }

  // una demostración puede cambiar de foto con cada pestaña:  foto: "/recursos/….webp", fotoCel: "/recursos/…-ch.webp", foco: [.5, .5]
  const img = $(":scope > img, :scope > picture > img", marco), chica = $(":scope > picture > source", marco), base = img?.getAttribute("src"), baseCel = chica?.getAttribute("srcset"); let ahora = base;
  function ponFoto(e) { const src = e.foto || base, cel = e.foto ? e.fotoCel || src : baseCel; if (!img || src === ahora) return; ahora = src; const n = new Image(); n.src = chica && matchMedia(chica.media).matches ? cel : src; n.decode().catch(() => {}).then(() => { if (ahora !== src) return; if (chica) chica.srcset = cel; img.src = src; ponFoco(e); img.style.opacity = ""; }); }
  // y puede correr la foto para que se vea lo que señala:  foco: [.5, .5] en pantalla ancha, focoCel: [.2, .5] en celular; sin eso, vuelve a la parte de siempre
  const FOCOS = ["--fx", "--fy", "--fx-m", "--fy-m"], deSiempre = FOCOS.map(k => marco.style.getPropertyValue(k));
  function ponFoco(e, suave) { const v = [...(e.foco || [, ,]), ...(e.focoCel || [, ,])], nuevos = FOCOS.map((k, i) => String(v[i] ?? deSiempre[i])); if (FOCOS.every((k, i) => marco.style.getPropertyValue(k) === nuevos[i]) && !marco.classList.contains("corre")) return; if (suave) { marco.classList.add("corre"); luego(520, () => { marco.classList.remove("corre"); acomoda(); }); } FOCOS.forEach((k, i) => marco.style.setProperty(k, nuevos[i])); }

  // «Imagen ilustrativa» toma la primera esquina que dejan libre la tarjeta y las pestañas; si no hay, va pegada a una de ellas. Como es blanca, donde la foto es clara se cambia a otra orilla libre, y si todas son claras lleva más sombra
  const sello = $(":scope > .ilustrativa", marco), CLARO = .36; let tonos = null;
  function mideLuz() { if (!sello || !img?.naturalWidth) return; try { const g = Object.assign(document.createElement("canvas"), { width: 64, height: 36 }).getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, 64, 36); const d = g.getImageData(0, 0, 64, 36).data; tonos = Array.from({ length: 64 * 36 }, (_, i) => (.2126 * d[i * 4] + .7152 * d[i * 4 + 1] + .0722 * d[i * 4 + 2]) / 255); } catch { tonos = null; } }
  function luz([x, y], a, h, R) { if (!tonos || !hoja) return 0; const P = hoja.getBoundingClientRect(), c = (v, n) => Math.min(n - 1, Math.max(0, Math.floor(v * n))), x0 = c((R.left + x - P.left) / P.width, 64), x1 = c((R.left + x + a - P.left) / P.width, 64), y0 = c((R.top + y - P.top) / P.height, 36), y1 = c((R.top + y + h - P.top) / P.height, 36), C = []; for (let i = x0; i <= x1; i++) { let s = 0; for (let j = y0; j <= y1; j++) s += tonos[j * 64 + i]; C.push(s / (y1 - y0 + 1)); } return (C.reduce((s, v) => s + v) / C.length + 2 * Math.max(...C)) / 3; }   // pesa más su parte más clara
  function esquina(R, topes) {
    if (!sello) return; const a = sello.offsetWidth, h = sello.offsetHeight, m = 10, der = R.right - m - a, izq = R.left + m, arr = R.top + m, aba = R.bottom - m - h, choca = ([x, y]) => topes.some(t => x < t.right + 8 && x + a > t.left - 8 && y < t.bottom + 8 && y + h > t.top - 8);
    const cabe = L => L.filter(p => p[0] >= izq && p[0] <= der && p[1] >= arr && p[1] <= aba && !choca(p)), junto = [c, grupo].filter(Boolean).map(e => e.getBoundingClientRect()).flatMap(t => [[t.right + 12, arr], [t.right + 12, aba], [t.left - 12 - a, arr], [t.left - 12 - a, aba]]);
    let L = cabe([[der, aba], [der, arr], [izq, aba], [izq, arr], ...junto]); if (!L.length) L = cabe(topes.flatMap(t => [[der, t.bottom + 10], [der, t.top - 10 - h]]));
    const T = L.map(p => luz([p[0] - R.left, p[1] - R.top], a, h, R)), bien = T.findIndex(v => v <= CLARO), k = bien < 0 ? T.indexOf(Math.min(...T)) : bien, [x, y] = L[k] || [der, aba]; sello.classList.toggle("sobre-claro", T[k] > CLARO); Object.assign(sello.style, { left: x - R.left + "px", top: y - R.top + "px", right: "auto", bottom: "auto" });
  }

  // ——— El letrero nunca se sale de la foto ni tapa la tarjeta, las pestañas u otro letrero: se recorre, y si no cabe de un lado prueba los demás ———
  const OTRO = { derecha: "izquierda", izquierda: "derecha", abajo: "", "": "abajo" }, topa = (r, q, m) => r.l < q.right + m && r.l + r.an > q.left - m && r.t < q.bottom + 6 && r.t + r.alto > q.top - 6;
  function acomoda() {
    const R = marco.getBoundingClientRect(), aire = 12; if (!R.width) return; const topes = [c, grupo].filter(Boolean).map(e => e.getBoundingClientRect()), puestos = []; mideTrazos();
    for (const [k, m] of Object.entries(marcas)) {
      const l = $(".ind-letrero", m); if (!l || !estados[puesto]?.marcas?.[k]) continue; const cuadro = m.classList.contains("ind-cuadro"), p = m.getBoundingClientRect(), cx = p.left + p.width / 2, cy = p.top + p.height / 2, an = l.offsetWidth, alto = l.offsetHeight, pide = m.dataset.lado || "";
      m.classList.toggle("fuera", cuadro ? Math.min(p.right, R.right) - Math.max(p.left, R.left) < p.width * .3 : cx < R.left + 6 || cx > R.right - 6 || cy < R.top + 6 || cy > R.bottom - 6);
      const libre = r => r.l >= R.left + aire - 1 && r.l + an <= R.right - aire + 1 && r.t > R.top + 6 && r.t + alto < R.bottom - 6 && ![...topes, ...puestos].some(q => topa(r, q, 6));
      const prueba = lado => {
        if (lado === "derecha" || lado === "izquierda") { const r = { l: lado === "derecha" ? cx + 19 : cx - 19 - an, t: cy - alto / 2, an, alto, dx: 0, lado }; r.cabe = libre(r); return r; }
        const izq = cuadro ? p.left : cx - an / 2, r = { t: lado === "abajo" ? cy + 21 : cuadro ? p.top - 5 - alto : cy - 21 - alto, an, alto, lado, dx: Math.max(R.left + aire - izq, Math.min(0, R.right - aire - izq - an)) }; r.l = izq + r.dx;
        for (const q of [...topes, ...puestos]) if (topa(r, q, 8)) for (const dx of [q.right + 8 - izq, q.left - 8 - an - izq]) if (Math.abs(dx) <= an / 2 - 8 && izq + dx >= R.left + aire && izq + dx + an <= R.right - aire) { r.dx = dx; r.l = izq + dx; break; }
        r.cabe = libre(r); return r;
      };
      const orden = cuadro ? [""] : pide === "derecha" || pide === "izquierda" ? [pide, OTRO[pide], "", "abajo"] : [pide, OTRO[pide]], hechas = orden.map(prueba), r = hechas.find(x => x.cabe) || hechas.find(x => x.lado === "") || hechas[0];
      for (const x of ["derecha", "izquierda", "abajo"]) m.classList.toggle("ind-marca--" + x, !cuadro && r.lado === x);
      if (cuadro) { m.classList.toggle("dentro", !r.cabe); if (!r.cabe) { r.dx = Math.max(R.left + aire - p.left - 6, Math.min(0, R.right - aire - p.left - 6 - an)); r.l = p.left + 5 + r.dx; r.t = p.top + 5; } }   // la etiqueta de un recuadro que no cabe arriba se mete en él
      l.style.setProperty("--dx", r.dx.toFixed(1) + "px"); if (!m.matches(".fuera, .muda") && getComputedStyle(m).display !== "none") puestos.push({ left: r.l, right: r.l + an, top: r.t, bottom: r.t + alto });
    }
    esquina(R, [...topes, ...puestos]);
  }

  // ——— Trazos: líneas delgadas que se dibujan solas sobre la foto (el camino de un camión, el recorrido de un proceso) ———
  const SVG = "http://www.w3.org/2000/svg", hoja = $(".ind-plano", marco); let lienzo = null, trazos = [];
  const nodo = clase => { const e = document.createElementNS(SVG, "path"); e.setAttribute("class", clase); lienzo.append(e); return e; };
  function ponTrazos(e) {
    trazos = []; lienzo?.replaceChildren(); if (!e.trazos) return; if (!lienzo) { lienzo = document.createElementNS(SVG, "svg"); lienzo.setAttribute("class", "ind-trazos"); hoja.prepend(lienzo); }
    trazos = e.trazos.map(t => { const l = nodo("ind-trazo"); l.setAttribute("pathLength", 1); l.style.setProperty("--dura", (t.dura ?? 1100) + "ms"); return { t, l, p: t.punta ? nodo("ind-punta") : null }; }); mideTrazos();
  }
  function mideTrazos() {
    if (!trazos.length) return; const W = hoja.offsetWidth, H = hoja.offsetHeight; lienzo.setAttribute("viewBox", `0 0 ${W} ${H}`);
    for (const { t, l, p } of trazos) { const q = t.puntos.map(([x, y]) => [x * W, y * H]); l.setAttribute("d", "M" + q.map(v => v[0].toFixed(1) + " " + v[1].toFixed(1)).join("L")); if (!p) continue; const b = q.at(-1), a = q.at(-2), g = Math.atan2(b[1] - a[1], b[0] - a[0]), u = s => [b[0] - 9 * Math.cos(g + s), b[1] - 9 * Math.sin(g + s)].map(v => v.toFixed(1)).join(" "); p.setAttribute("d", `M${u(.5)}L${b.map(v => v.toFixed(1)).join(" ")}L${u(-.5)}`); }
  }

  // ——— Secuencia ———
  const enciende = (m, v = {}) => { m.classList.add("ve"); tono(m, v.tono); m.classList.toggle("elegida", !!v.elegida); const l = $(".ind-letrero", m); if (l && m.classList.contains("ind-cuadro")) tono(l, v.tono); };
  const ctx = { pieza, marco, plano: $(".ind-plano", marco), carta: c, marcas, luego, di, letrero, enciende, $: s => $(s, marco), $$: s => $$(s, marco), acomoda, quieto: quieto() };
  const dato = k => { P[k].classList.add("ve"); tono(D[k], D[k].dataset.tono); };
  function apaga() { limpia?.(); limpia = null; P.a.classList.remove("ve"); P.b.classList.remove("ve"); c.classList.remove("resuelta"); for (const m of Object.values(marcas)) { m.classList.remove("ve", "elegida"); tono(m, ""); } }
  const trazosDe = e => (e.trazos || []).map((t, i) => ({ t, l: () => trazos[i]?.l.classList.add("ve"), p: t.punta && (() => trazos[i]?.p.classList.add("ve")) }));   // el trazo se busca al momento: al cambiar de caso se vuelven a crear
  function corre(e, d0) {
    let i = 0; for (const [k, m] of Object.entries(marcas)) { const v = e.marcas?.[k]; if (v) { luego(d0 + (v.a ?? T.marca + T.entre * i), () => enciende(m, { ...v, elegida: false })); if (v.elegida) luego(d0 + (v.elegida === true ? T.resultado : v.elegida), () => m.classList.add("elegida")); i++; } }
    if (e.antes) { P.a.classList.add("ve"); P.b.classList.add("ve"); for (const k of ["a", "b"]) if (e.antes[k] && e[k] && String(e.antes[k]) !== String(e[k])) luego(d0 + T[k], () => di({ [k]: e[k] })); luego(d0 + T.resultado, () => { di({ resultado: e.resultado, nota: e.nota, ...(e.antes.titulo ? { titulo: e.titulo } : {}) }); for (const k of Object.keys(e.antes.letreros || {})) letrero(k, e.marcas[k].texto); luego(160, () => c.classList.add("resuelta")); }); }
    else { luego(d0 + T.a, () => dato("a")); luego(d0 + T.b, () => dato("b")); luego(d0 + T.resultado, () => c.classList.add("resuelta")); }
    for (const { t, l, p } of trazosDe(e)) { luego(d0 + (t.a ?? 400), () => l()); if (p) luego(d0 + (t.a ?? 400) + (t.dura ?? 1100) * .82, p); }
    for (const [ms, fn] of e.pasos || []) luego(d0 + ms, () => fn(ctx)); luego(d0, () => { limpia = alPoner?.(e, ctx, estados.indexOf(e)) || null; });
    if (sola && !tocada && estados.length > 1) luego(d0 + sola, () => { if (vista && !tocada) elige((puesto + 1) % estados.length); });
  }
  function deUna(e) { ponFoto(e); ponFoco(e); escribe({ ...e, antes: null }); for (const [k, m] of Object.entries(marcas)) if (e.marcas?.[k]) enciende(m, e.marcas[k]); for (const { l, p } of trazosDe(e)) { l(); p && p(); } dato("a"); dato("b"); c.classList.add("resuelta"); limpia = alPoner?.(e, ctx, estados.indexOf(e)) || null; }   // sin movimiento
  function elige(i) {
    if (i === puesto && empezo) return; para(); puesto = i; const e = estados[i]; botones.forEach((b, j) => b.setAttribute("aria-pressed", j === i)); apaga();
    if (quieto()) { empezo = true; return deUna(e); }
    if (!empezo && !tocada) { ponFoco(e); escribe(e); if (puestas) for (const [k, m] of Object.entries(marcas)) if (e.marcas?.[k]) enciende(m, { ...e.marcas[k], elegida: false }); return; }   // antes de verse solo se escribe el primer caso; con «puestas», sus puntos y letreros ya están
    empezo = true; pieza.classList.add("cambia"); if ((e.foto || base) !== ahora) { img.style.opacity = 0; luego(160, () => ponFoto(e)); } else ponFoco(e, true); luego(CAMBIO, () => { escribe(e); pieza.classList.remove("cambia"); }); corre(e, CAMBIO);
  }
  elige(inicia); const mira = new ResizeObserver(acomoda); [marco, hoja, c, grupo, ...$$(".ind-letrero", marco)].forEach(e => e && mira.observe(e));   // también cuando terminan de cargar la letra o la foto
  if (sello && img) { const ve = () => { mideLuz(); acomoda(); }; img.addEventListener("load", ve); if (img.complete) ve(); }
  if (!quieto()) alVer(marco, (_, ve) => { vista = ve; if (!ve) return; if (!empezo) { empezo = true; corre(estados[puesto], 0); } else if (sola && !tocada && !relojes.length) luego(sola / 3, () => vista && !tocada && elige((puesto + 1) % estados.length)); }, { una: false, umbral: .45 });
  return { elige, ctx };
}
