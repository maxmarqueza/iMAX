// La escena de venta: cinco piezas sueltas que se unen en una nave, sus dos lecturas, la lista de papeles y la conversación.
//   const e = escena(tablero);  e.paso("terreno")  e.lectura("in")  e.marca(3)  e.frase({ zona, superficie, uso })  e.vive(false)
import { $, $$, quieto } from "../../../comun/guion/utiles.js";
const M = 780, SVG = "http://www.w3.org/2000/svg";                          // lo que tarda una línea en volver cuando su ficha se movió
const PIEZAS = ["terreno", "accesos", "nave", "patio", "oficinas"], LADOS = ["terreno", "oficinas", "accesos", "patio"], NOMBRES = ["Escritura", "Libertad de gravamen", "Uso de suelo", "Predial y agua", "Licencia de obra", "Planos"];
// x, y, ancho, alto (en unidades del tablero, de 40 por lado) y esquina
const LOSETA = Object.fromEntries(PIEZAS.map((k, i) => [k, [5.8 + 5.9 * i, 21, 4.8, 5.2]])), CENTRO = [11.5, 10, 17, 3.6];
const MODELO = { nave: [10, 13.2, 20, 7.6], terreno: [2.5, 3, 12, 3.4], oficinas: [25.5, 3, 12, 3.4], accesos: [2.5, 25, 12, 3.4], patio: [25.5, 25, 12, 3.4] };
const ABIERTA = { terreno: [2.5, 1.2, 15, 9.6], oficinas: [22.5, 1.2, 15, 9.6], accesos: [2.5, 24, 15, 9.2], patio: [22.5, 24, 15, 9.2] };
const CORTE = { nave: [6, 7.3, 28, 17.8], terreno: [2.5, 1.3, 12, 3.4], oficinas: [25.5, 1.3, 12, 3.4], accesos: [2.5, 27.7, 12, 3.4], patio: [25.5, 27.7, 12, 3.4] };
const PAPELES = Object.fromEntries(NOMBRES.map((_, i) => ["c" + i, [8.2 + 4.2 * i, 34, 2.6, 2.6, 1.3]])), medio = (a, b) => (a + b) / 2, n = v => +v.toFixed(2);

export function escena(raiz) {
  const vt = raiz.matches("[data-vt]") ? raiz : $("[data-vt]", raiz), P = Object.fromEntries($$(".pz", vt).map(e => [e.dataset.p, e])), R = Object.fromEntries($$(".vt-rotulo", vt).map(e => [e.dataset.r, e])), dibujo = $(".vt-lineas", vt), L = {}, relojes = new Set(), li = $$(".vt-lista li", vt), cuenta = $("[data-cuenta]", vt);
  let turno = 0, vivo = true, despierta = null, actual = "", marcados = 0; for (const k of [...PIEZAS.map(k => "h-" + k), ...LADOS]) { const p = document.createElementNS(SVG, "path"); dibujo.append(p); L[k] = { p, d: "" }; }
  const luego = (ms, fn) => { if (quieto()) return fn(); const t = setTimeout(() => { relojes.delete(t); fn(); }, ms); relojes.add(t); };

  // ——— acomodar ———
  function pon(G, { cara = "ficha", abre = {}, orden = [] } = {}) {
    for (const [k, e] of Object.entries(P)) {
      const g = G[k]; if (!g) { e.classList.remove("on", "luce"); delete e.dataset.abre; continue; }
      const [x, y, w, h, r = 1] = abre[k] && ABIERTA[k] || g, nuevo = !e.classList.contains("on"); if (nuevo) { const a = x + w / 2 - 20, b = y + h / 2 - 17, l = Math.hypot(a, b) || 1; e.classList.add("antes"); e.style.setProperty("--ox", (k[0] === "r" ? 0 : -a / l * .6).toFixed(2) + "em"); e.style.setProperty("--oy", (k[0] === "r" || l < 2 ? .6 : -b / l * .6).toFixed(2) + "em"); }
      e.style.left = n(x) + "em"; e.style.top = n(y) + "em"; e.style.width = n(w) + "em"; e.style.height = n(h) + "em"; e.style.borderRadius = r + "em"; const i = orden.indexOf(k); e.style.setProperty("--dl", (i > 0 ? i * 60 : 0) + "ms");
      e.dataset.cara = cara; if (abre[k]) e.dataset.abre = abre[k]; else delete e.dataset.abre; if (nuevo) { void e.offsetWidth; e.classList.add("on"); e.classList.remove("antes"); }
    }
  }
  function raya(k, d, x, y) { const l = L[k], r = R[k]; if (l.d === d && l.p.classList.contains("on")) return; l.d = d; l.p.classList.remove("on"); r?.classList.remove("on"); if (!d) return; luego(M, () => { if (l.d !== d) return; l.p.setAttribute("d", d); l.p.classList.add("on"); if (r && x !== undefined) { r.style.left = n(x) + "em"; r.style.top = n(y) + "em"; r.classList.add("on"); } }); }
  const curva = (x0, y0, x1, y1) => { const m = n(medio(y0, y1) * 10); return `M${n(x0 * 10)} ${n(y0 * 10)}C${n(x0 * 10)} ${m} ${n(x1 * 10)} ${m} ${n(x1 * 10)} ${n(y1 * 10)}`; };
  function une(como, abre = {}) {
    for (const k of PIEZAS) { const [x, y, w] = LOSETA[k], c = x + w / 2; raya("h-" + k, como === "centro" ? curva(Math.min(27.1, Math.max(12.9, c)), 13.6, c, y) : ""); }
    for (const k of LADOS) { if (como !== "modelo" && como !== "corte") { raya(k, ""); continue; } const base = como === "corte" ? CORTE : MODELO, N = base.nave, [x, y, w, h] = abre[k] && ABIERTA[k] || base[k], arriba = y < 14, x0 = x < 14 ? 11.4 : 28.6, y0 = arriba ? N[1] : N[1] + N[3], x1 = x + w / 2, y1 = arriba ? y + h : y; raya(k, curva(x0, y0, x1, y1), ...(como === "corte" ? [] : [medio(x0, x1), medio(y0, y1)])); }
  }
  const estado = v => { vt.dataset.estado = v; }, tira = v => { vt.dataset.tira = v; }, clase = (c, si) => vt.classList.toggle(c, si);
  const papel = (hasta, letrero = -1) => { for (let i = 0; i < 6; i++) P["c" + i].classList.toggle("luce", i < hasta); const r = R.papel; if (letrero < 0) return r.classList.remove("on"); r.firstElementChild.textContent = NOMBRES[letrero]; r.style.left = n(Math.min(33, Math.max(7, 9.5 + 4.2 * letrero))) + "em"; r.style.top = "32.3em"; r.classList.add("on"); };

  // ——— cuadros ———
  const piezas = () => { clase("con-anillos", false); clase("tonos", false); papel(0); pon({ centro: CENTRO, ...LOSETA }, { cara: "loseta", orden: PIEZAS }); une("centro"); };
  const sueltos = () => { clase("con-anillos", false); clase("tonos", false); papel(0); pon({ centro: CENTRO, ...LOSETA, r1: [1.8, 15.5, 11.4, 4], r2: [14.3, 15.5, 11.4, 4], r3: [26.8, 15.5, 11.4, 4] }, { cara: "loseta", orden: ["r1", "r2", "r3"] }); une(""); };
  const modelo = (abre = {}, orden = []) => { clase("con-anillos", true); pon({ ...MODELO, ...PAPELES }, { abre, orden }); une("modelo", abre); };
  const corte = () => { clase("con-anillos", true); clase("tonos", false); papel(0); pon({ ...CORTE, ...PAPELES }); P.nave.dataset.abre = "corte"; une("corte"); };
  const lista = () => { clase("con-anillos", false); papel(0); pon({ l1: [4, 4.2, 32, 4.2], l2: [4, 9.3, 32, 24.6] }, { orden: ["l1", "l2"] }); une(""); };
  const mensajes = () => { clase("con-anillos", false); papel(0); pon({ m1: [4, 7.4, 32, 7.5], m2: [4, 15.9, 32, 8.9] }, { orden: ["m1", "m2"] }); une(""); };
  const primero = ["terreno", "accesos", "nave", "patio", "oficinas", "c0", "c1", "c2", "c3", "c4", "c5"];

  // cada paso: lo que pasa una vez y lo que se queda dando vueltas  [milisegundos, qué]
  const PASOS = {
    piezas: { una: [[900, () => { piezas(); estado(1); }], [0, () => estado(2)]] },
    terreno: { una: [[100], [1260, () => { sueltos(); estado(3); }], [1500, () => { tira(0); modelo({}, primero); }]], ciclo: [[3400, () => modelo({ terreno: "revisa" })], [1700, () => modelo()]] },
    nave: { una: [[100], [900, () => { clase("tonos", false); papel(0); tira(1); modelo(); }]], ciclo: [[3400, () => { tira(1); modelo({ patio: "plano" }); }], [1700, () => { tira(2); modelo(); }], [2200, () => tira(3)]] },
    papeles: { una: [[100], [600, () => { clase("tonos", false); tira(4); modelo(); }], ...NOMBRES.map((_, i) => [190, () => papel(i + 1)])], ciclo: NOMBRES.map((_, i) => [1500, () => papel(6, i)]) },
    lecturas: { una: [[100], [500, () => { papel(0); tira(0); clase("tonos", true); modelo(); }]], ciclo: ["terreno", "accesos", "patio", "oficinas"].map(k => [3000, () => modelo({ [k]: "lectura" })]) },
    corte: { una: [[100], [900, () => { vt.dataset.corte = ""; corte(); }]], ciclo: ["altura", "piso", "luz"].map(c => [3000, () => { vt.dataset.corte = c; }]), quieto: () => { vt.dataset.corte = "todo"; } },
    lista: { una: [[100], [0, lista]] },
    pregunta: { una: [[100, () => clase("contesta", false)], [900, mensajes], [0, () => clase("contesta", true)]] },
  };
  const pausa = async ms => { while (ms > 0) { if (!vivo) await new Promise(r => { despierta = r; }); const t = performance.now(); await new Promise(r => setTimeout(r, Math.min(ms, 200))); ms -= performance.now() - t; } };
  const corre = async (yo, lista) => { for (const [ms, fn] of lista) { if (yo !== turno) return false; fn?.(); if (ms) await pausa(ms); } return yo === turno; };

  vt.dataset.lectura = "op";
  return {
    get paso_() { return actual; },
    paso(nombre) { if (nombre === actual || !PASOS[nombre]) return; actual = nombre; const yo = ++turno, q = PASOS[nombre]; relojes.forEach(clearTimeout); relojes.clear(); for (const l of Object.values(L)) if (!l.p.classList.contains("on")) l.d = ""; if (quieto()) { q.una.forEach(([, fn]) => fn?.()); (q.quieto || q.ciclo?.[nombre === "papeles" ? 5 : 0]?.[1])?.(); return; } corre(yo, q.una).then(async ok => { while (ok && q.ciclo) ok = await corre(yo, q.ciclo); }); },
    lectura(m) { vt.dataset.lectura = m; },
    marca(cuantos) { if (cuantos === marcados) return; const baja = cuantos > marcados; li.forEach((e, i) => { e.style.setProperty("transition-delay", ""); e.classList.toggle("ok", i < cuantos); $$("i, svg, b, em", e).forEach(x => { x.style.transitionDelay = baja && i >= marcados && i < cuantos ? (i - marcados) * 70 + "ms" : ""; }); }); marcados = cuantos; cuenta.textContent = cuantos; clase("completa", cuantos === li.length); },
    frase(d) { for (const m of $$("[data-frase]", vt)) if (d[m.dataset.frase]) m.textContent = d[m.dataset.frase]; for (const e of $$("[data-dato]", vt)) e.classList.toggle("ya", !!d.lleno?.[e.dataset.dato]); },
    vive(si) { vivo = si; if (si && despierta) { despierta(); despierta = null; } },
  };
}
