// La escena de venta sobre la plantilla de servicio: cinco piezas sueltas que se unen en una nave, sus dos lecturas, los papeles y la conversación.
// Aquí se dibuja en unidades de 1/40 del tablero (1em de su letra); la plantilla las recibe en centésimas.
import { $, $$, quieto } from "../../../comun/guion/utiles.js";
const n = v => +(v * 2.5).toFixed(2), u = (...v) => v.map(n), PIEZAS = ["terreno", "accesos", "nave", "patio", "oficinas"], LADOS = ["terreno", "oficinas", "accesos", "patio"];
const LOSETA = Object.fromEntries(PIEZAS.map((k, i) => [k, [5.8 + 5.9 * i, 21, 4.8, 5.2]])), CENTRO = [11.5, 10, 17, 3.6];
const MODELO = { nave: [10, 13.2, 20, 7.6], terreno: [2.5, 3, 12, 3.4], oficinas: [25.5, 3, 12, 3.4], accesos: [2.5, 25, 12, 3.4], patio: [25.5, 25, 12, 3.4] };
const ABIERTA = { terreno: [2.5, 1.2, 15, 9.6], oficinas: [22.5, 1.2, 15, 9.6], accesos: [2.5, 24, 15, 9.2], patio: [22.5, 24, 15, 9.2] };
const CORTE = { nave: [6, 7.3, 28, 17.8], terreno: [2.5, 1.3, 12, 3.4], oficinas: [25.5, 1.3, 12, 3.4], accesos: [2.5, 27.7, 12, 3.4], patio: [25.5, 27.7, 12, 3.4] };
const PAPELES = Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => ["c" + i, u(8.2 + 4.2 * i, 34, 2.6, 2.6)]));

// de aquí a allá con una curva suave, como cuelga un cable
const curva = (a, b, c, d) => { const m = n((b + d) / 2); return `M${n(a)} ${n(b)}C${n(a)} ${m} ${n(c)} ${m} ${n(c)} ${n(d)}`; };
const puntas = (G, k) => { const N = G.nave, [x, y, w, h] = G[k], arriba = y < 14; return [x < 14 ? 11.4 : 28.6, arriba ? N[1] : N[1] + N[3], x + w / 2, arriba ? y + h : y]; };
const cuadro = G => ({ ...Object.fromEntries(Object.entries(G).map(([k, v]) => [k, u(...v)])), ...PAPELES, lineas: LADOS.map(k => curva(...puntas(G, k))) });
const abre = k => ({ ...MODELO, [k]: ABIERTA[k] });
const FORMAS = { modelo: MODELO, piso: MODELO, luz: MODELO, revisa: abre("terreno"), entra: abre("accesos"), tres: { ...MODELO, terreno: [2.5, 3, 13.5, 5.6], accesos: [2.5, 25, 13.5, 5.6], patio: [24, 25, 13.5, 5.6] }, altura: abre("patio"), lt: abre("terreno"), la: abre("accesos"), lp: abre("patio"), lo: abre("oficinas"), cAltura: CORTE, cPiso: CORTE, cLuz: CORTE, cTodo: CORTE };
for (const i of [0, 1, 2, 3, 4, 5]) FORMAS["p" + i] = FORMAS["q" + i] = MODELO;

const conecta = { centro: u(...CENTRO), ...Object.fromEntries(PIEZAS.map(k => [k, u(...LOSETA[k])])), lineas: PIEZAS.map(k => { const c = LOSETA[k][0] + 2.4; return curva(Math.min(27.1, Math.max(12.9, c)), 13.6, c, 21); }) };
export const cuadros = {
  conecta, piezas: { como: "conecta" },
  sueltos: { como: "conecta", r1: u(1.8, 15.5, 11.4, 4), r2: u(14.3, 15.5, 11.4, 4), r3: u(26.8, 15.5, 11.4, 4), lineas: [] },
  ...Object.fromEntries(Object.entries(FORMAS).map(([k, G]) => [k, cuadro(G)])),
  lista: { l1: u(4, 4.2, 32, 4.2), l2: u(4, 9.3, 32, 24.6), lineas: [] },
  mensaje: { m1: u(4, 7.4, 32, 7.6), m2: u(4, 16, 32, 8.9), lineas: [] }, contesta: { como: "mensaje" },
};
const seis = (l, ms) => [0, 1, 2, 3, 4, 5].flatMap(i => [l + i, ms]).slice(0, -1);
export const pasos = {
  inicio: ["conecta", 900, "piezas"],
  terreno: ["sueltos", 1300, "modelo", 1700, "revisa", 3400, "entra", 3400, "tres", { repite: 3400, desde: "modelo", quieto: "revisa" }],
  nave: ["modelo", 500, "altura", 3400, "piso", 1900, "luz", { repite: 2200, desde: "altura", quieto: "altura" }],
  papeles: [...seis("p", 420), 1300, ...seis("q", 1500), { repite: 1500, desde: "q0", quieto: "p5" }],
  lecturas: ["lt", 3000, "la", 3000, "lp", 3000, "lo", { repite: 3000, desde: "lt", quieto: "lt" }],
  corte: ["cAltura", 3000, "cPiso", 3000, "cLuz", { repite: 3000, desde: "cAltura", quieto: "cTodo" }],
  lista: { cuadros: ["lista"], entra: E => marca(E), avance: (p, E) => marca(E), sale: E => marca(E) },
  pregunta: ["mensaje", 1150, "contesta"],
};

// ——— lo que no es mover piezas ———
const relojes = {};
// las líneas y sus rótulos se apagan cuando su ficha se mueve y vuelven juntos, ya en su lugar, a los 780 ms
export function alPoner(nombre, E, antes) {
  const T = E.tablero, G = FORMAS[nombre], vuelve = (k, fn) => { clearTimeout(relojes[k]); if (fn) { if (quieto()) fn(); else relojes[k] = setTimeout(fn, 780); } }; T.dataset.cara = G === CORTE ? "corte" : G ? "ficha" : "loseta";
  const cuantas = G ? LADOS.length : nombre === "conecta" || nombre === "piezas" ? PIEZAS.length : 0; vuelve("lineas", cuantas && antes && (() => $$(".sv-lineas path", T).slice(0, cuantas).forEach(p => p.classList.add("va"))));
  for (const r of $$("[data-r]", T)) { const k = r.dataset.r, d = G && G !== CORTE ? puntas(G, k) : null, lugar = d ? `${n((d[0] + d[2]) / 2)} ${n((d[1] + d[3]) / 2)}` : ""; if (r.dataset.lugar === lugar) continue; r.dataset.lugar = lugar; r.classList.remove("va"); vuelve(k, lugar && (() => { const [x, y] = lugar.split(" "); r.style.setProperty("--x", x); r.style.setProperty("--y", y); r.classList.add("va"); })); }
}
// los papeles se marcan cuando su renglón pasa por la línea de lectura; al subir se desmarcan
let marcados = 0;
export function marca(E) {
  const L = innerHeight * (E.cel ? .832 : .6), cuantos = $$(".vt-papeles > li", E.texto).filter(e => e.getBoundingClientRect().top <= L).length; if (cuantos === marcados) return; const antes = marcados; marcados = cuantos;
  $$(".vt-lista li", E.tablero).forEach((e, i) => { e.style.setProperty("--dl", cuantos > antes && i >= antes ? (i - antes) * 70 + "ms" : "0ms"); e.classList.toggle("ok", i < cuantos); });
  $("[data-cuenta]", E.tablero).textContent = cuantos; E.tablero.classList.toggle("completa", cuantos === 8);
}
