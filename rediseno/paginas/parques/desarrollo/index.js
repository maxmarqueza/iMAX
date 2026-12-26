import { escena } from "../../industrias/alimentos/escenas/motor.js";
import * as iconos from "./iconos.js";
import { industria } from "../../../comun/industria/industria.js";

industria({ iconos });

/* ——— 1 · Las redes que llegan: el punto salta a la red elegida ——— */
const REDES = [
  { t: "Agua, de ejemplo", a: "600 m", b: "1.2 m", v: "Llega con presión", e: "bien", n: "Se pide antes de trazar", di: "Ejemplo de agua: la conexión está a seiscientos metros y va a un metro veinte de profundidad. La factibilidad se pide antes de trazar." },
  { t: "Drenaje, de ejemplo", a: "850 m", b: "2.4 m", v: "Manda la pendiente", e: "aviso", n: "Baja solo, por eso va más hondo", di: "Ejemplo de drenaje: la conexión está a ochocientos cincuenta metros y va a dos metros cuarenta, porque baja solo y manda la pendiente." },
  { t: "Energía, de ejemplo", a: "1.2 km", lb: "Va por", b: "Postes", v: "Suele ser la que más tarda", e: "aviso", n: "Se solicita primero", di: "Ejemplo de energía: la conexión está a uno punto dos kilómetros y llega por postes. Suele ser la que más tarda, por eso se solicita primero." },
  { t: "Datos, de ejemplo", a: "300 m", b: "0.6 m", v: "Fibra por ductos", e: "bien", n: "Con ductos libres para después", di: "Ejemplo de datos: la conexión está a trescientos metros. La fibra va en ductos, con lugar libre para después." }
];
escena("#esc-redes", (E, i, primera) => {
  const d = REDES[i]; if (!primera) E.clase(".pt", "con", false);
  E.$$(".pt").forEach(p => { if (+p.dataset.r !== i) p.classList.remove("ve"); });
  E.pon("t", d.t); E.pon("a", d.a); E.pon("lb", d.lb ?? "Profundidad"); E.pon("b", d.b); E.pon("v", d.v, d.e); E.pon("n", d.n);
  E.en(222, () => { E.clase(`[data-r="${i}"]`, "ve"); E.letrero("r" + i); E.di(d.di); });
});

/* ——— 2 · El terreno que se vuelve lotes ———  400 × 300 m = 12 ha: la carretera pasa por el lado de 400; de ahí entra una calle de 30 m (0.9 ha) con tres lotes de cada lado, de 100 m de frente por 185 de fondo (1.85 ha cada uno) */
{
  const ESQUINAS = [[-85, 527], [1399, 741], [1477, 444], [505, 368]];   // las esquinas del predio en el dibujo (1600×900): las dos de la carretera, de izquierda a derecha, y las dos del fondo
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = ESQUINAS, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, det = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / det, h = (dx1 * sy - sx * dy1) / det;
  const enFoto = (u, v) => { const w = g * u + h * v + 1; return `${(((x1 - x0 + g * x1) * u + (x3 - x0 + h * x3) * v + x0) / w).toFixed(1)} ${(((y1 - y0 + g * y1) * u + (y3 - y0 + h * y3) * v + y0) / w).toFixed(1)}`; };
  // un rectángulo del predio visto en el dibujo
  const cuadro = (a, b, c, d) => "M" + [[a, b], [c, b], [c, d], [a, d]].map(([u, v]) => enFoto(u, v)).join("L") + "Z", n = (h, ...r) => ({ ...r[0], d: cuadro(...h) });
  const listo = (k, ha, m) => ({ t: `Lote ${k}, de ejemplo`, la: "Superficie", a: `${ha} ha`, lb: "Frente a la calle", b: `${m} m`, v: "Listo para una nave", e: "bien", n: "Calle y redes hasta su lindero" });
  const PIEZAS = [
    n([0, 0, 1, 1], { paso: 0, t: "Terreno, de ejemplo", la: "Superficie", a: "12 ha", lb: "Frente a carretera", b: "400 m", v: "Una sola pieza", e: "aviso", n: "Falta dividirla en lotes" }),
    n([.4625, 0, .5375, 1], { paso: 1, t: "Calle principal, de ejemplo", la: "Ancho", a: "30 m", lb: "Da frente a", b: "6 lotes", v: "Entra y da vuelta un tráiler", e: "bien", n: "Con banqueta, redes y luz" }),
    n([.01, .012, .452, .325], { paso: 2, ...listo(1, "1.85", 100) }), n([.01, .342, .452, .658], { paso: 2, ...listo(2, "1.85", 100) }), n([.01, .675, .452, .988], { paso: 2, ...listo(3, "1.85", 100) }),
    n([.548, .012, .99, .325], { paso: 2, ...listo(4, "1.85", 100) }), n([.548, .342, .99, .658], { paso: 2, ...listo(5, "1.85", 100) }),
    n([.548, .675, .99, .988], { paso: 2, otro: true, t: "Lote 6, de ejemplo", la: "Superficie", a: "1.85 ha", lb: "Atiende a", b: "Todos", v: "De servicios, no se vende", e: "aviso", n: "Subestación y cisterna" })
  ], PASO = [2, 1, 0], ELIGE = [5, 1, 0], DICE = ["Ejemplo: cinco lotes para naves y uno de servicios, cada uno con calle y redes hasta su lindero.", "Ejemplo: una calle principal de treinta metros da frente a seis lotes.", "Ejemplo: un terreno de doce hectáreas en una sola pieza, todavía sin dividir."];   // pestañas: lotes, calles, terreno
  const svg = document.querySelector("#esc-lotes svg"); if (svg) svg.innerHTML = PIEZAS.map((p, k) => `<g class="lote${p.otro || p.paso === 1 ? " lote--otro" : ""}${p.paso ? " ve" : ""}" data-k="${k}"><path d="${p.d}"/></g>`).join("");
  const s = escena("#esc-lotes", (E, i, primera) => {
    const ficha = (k, pone) => { const p = PIEZAS[k]; E.$$(".lote").forEach((n, j) => n.classList.toggle("elegido", j === k)); for (const [g, v, e] of [["t", p.t], ["la", p.la], ["a", p.a], ["lb", p.lb], ["b", p.b], ["v", p.v, p.e], ["n", p.n]]) pone(g, v, e); };
    const p = PASO[i], cambia = () => { E.$$(".lote").forEach((n, j) => n.classList.toggle("ve", PIEZAS[j].paso === p || (p > 0 && PIEZAS[j].paso === p - 1))); ficha(ELIGE[i], E.pon); E.di(DICE[i]); }; E.ficha = ficha;
    if (primera) E.en(500, cambia); else cambia();
  }, { arranca: .4 });
  s && svg.querySelectorAll(".lote").forEach((n, k) => { const ve = () => { if (n.classList.contains("ve") && !n.classList.contains("elegido")) s.E.ficha(k, s.E.pon); }; n.addEventListener("pointerenter", ve); n.addEventListener("click", ve); });
}

/* ——— 3 · El parque por etapas: el mismo de seis lotes; las cifras pasan de una etapa a otra ——— */
{
  const ETAPAS = [
    { t: "Parque de ejemplo, etapa 1", a: 2, b: 1, p: 33, e: "aviso", n: "Primero, acceso y calle principal", di: "Parque de ejemplo, etapa 1: dos de seis lotes con redes y una nave en pie. Primero se abren el acceso y la calle principal." },
    { t: "Parque de ejemplo, etapa 2", a: 4, b: 2, p: 67, e: "aviso", n: "La obra sigue sin estorbar a nadie", di: "Parque de ejemplo, etapa 2: cuatro lotes con redes, dos naves en pie y otra en estructura. La obra sigue sin estorbar a quien ya trabaja." },
    { t: "Parque de ejemplo, etapa 3", a: 6, b: 3, p: 100, e: "bien", n: "Lo toma su administración", di: "Parque de ejemplo, etapa 3: los seis lotes ya tienen redes. Hay tres naves en pie, una en estructura, un lote de servicios y uno libre. El parque pasa a manos de su administración." }
  ]; let antes = { a: 0, b: 0, p: 0 };
  escena("#esc-etapas", (E, i, primera) => {
    const d = ETAPAS[i], de = antes; antes = d; [0, 1, 2].forEach(k => { E.letrero("e" + k, false); E.clase(`[data-pt=e${k}]`, "ve", k <= i && !primera); });
    if (!primera) { E.pon("t", d.t); E.pon("n", d.n); } E.$("[data-g=v]").dataset.e = d.e; const q = primera ? 400 : 0;
    E.en(q, () => { E.cifra("a", de.a, d.a, 720); E.cifra("b", de.b, d.b, 720); E.cifra("v", de.p, d.p, 720, v => `${Math.round(v)} % urbanizado`); });
    E.en(primera ? 500 : 170, () => { E.clase(`[data-pt=e${i}]`, "ve"); E.letrero("e" + i); E.di(d.di); });
  }, { arranca: .4 });
}
