import { escena } from "../alimentos/escenas/motor.js";
import * as iconos from "./iconos.js";
import { industria } from "../../../comun/industria/industria.js";

industria({ iconos });

const espera = (E, si = true) => E.clase("[data-x]", "esperando", si);

/* ——— 1 · Un piso para cada máquina: se pregunta, se calcula y se contesta ——— */
const PISOS = [
  { q: "¿Qué piso pide el ensamble?", la: "Máquina", a: 2, ua: " t", lb: "Firme", b: 15, ub: " cm", p: "Firme corrido", e: "", r: "La máquina se ancla directo", hi: "", di: "Ejemplo de ensamble: para una máquina de dos toneladas basta un firme corrido de quince centímetros." },
  { q: "¿Qué piso pide una inyectora?", la: "Máquina", a: 25, ua: " t", lb: "Firme", b: 25, ub: " cm", p: "Firme reforzado", e: "", r: "Más acero bajo cada apoyo", hi: "b", di: "Ejemplo de inyección: una inyectora de veinticinco toneladas pide un firme reforzado de veinticinco centímetros." },
  { q: "¿Qué piso pide una prensa?", la: "Máquina", a: 180, ua: " t", lb: "Cimentación", b: 2.5, ub: " m", p: "Cimentación propia", e: "aviso", r: "Separada del firme con una junta", hi: "b", di: "Ejemplo de estampado: una prensa de ciento ochenta toneladas pide su propia cimentación, separada del firme con una junta." }
];
escena("#esc-maquina", (E, i, primera) => {
  const d = PISOS[i], q = primera ? 550 : 186, T = d.q.length * 26, dec = d.b % 1 ? 1 : 0; espera(E); E.$$(".pt").forEach(p => { E.letrero(p, false); p.classList.add("baja"); });
  E.en(q, () => { E.ya("la", d.la); E.ya("lb", d.lb); E.ya("a", "0" + d.ua); E.ya("b", "0" + d.ub); E.ya("p", d.p, d.e); E.ya("r", d.r); E.teclea("t", d.q); });
  E.en(q + T, () => { const p = E.$(`[data-pt=p${i}]`); p.classList.remove("baja"); E.letrero(p); });
  E.en(q + T + 300, () => { E.$$(".tj-x").forEach(x => E.clase(x, "esperando", false)); E.cifra("a", 0, d.a, 700, v => Math.round(v) + d.ua); E.cifra("b", 0, d.b, 700, v => v.toFixed(dec) + d.ub); });
  E.en(q + T + 1000, () => { if (d.hi) E.$(`[data-g=${d.hi}]`).dataset.e = "aviso"; });
  E.en(q + T + 1150, () => { E.clase(".tj-r", "esperando", false); E.di(d.di); });
});

/* ——— 2 · Crece por módulos: lo que falta se marca uno por uno, y vuelve a empezar ——— */
const crece = escena("#esc-crece", (E, i, primera) => {
  const q = primera ? 430 : 0, caja = x => E.$(`[data-x=${x}]`); espera(E); E.clase(".modulo", "ve", false); E.clase("[data-hoy]", "baja", false); E.clase(".pt", "con", false); E.clase("[data-pt]", "ve", false);
  E.en(q + 500, () => { E.clase(caja("a"), "esperando", false); E.cifra("a", 0, 3, 600); });
  E.en(q + 1100, () => { E.clase(caja("b"), "esperando", false); E.cifra("b", 0, 6, 600); });
  E.en(q + 2000, () => E.clase("[data-hoy]", "baja"));
  [0, 1, 2].forEach(k => E.en(q + 2150 + k * 320, () => { E.clase(E.$$(".modulo")[k], "ve"); E.clase(`[data-pt=m${k}]`, "ve"); }));
  E.en(q + 3260, () => E.clase(caja("r"), "esperando", false));
  E.en(q + 3810, () => { if (!E.$(".pt.con")) E.letrero("m0"); });
}, { repite: 9930 });
// al señalar un módulo sale su letrero, y se queda hasta la siguiente vuelta
crece?.E.$$(".pt").forEach(p => ["pointerenter", "click"].forEach(x => p.addEventListener(x, () => { if (!p.classList.contains("ve") || p.classList.contains("con")) return; crece.E.clase(".pt", "con", false); crece.E.letrero(p); })));

/* ——— 3 · Entregas en secuencia: dos letreros, uno tras otro, y la cuenta ——— */
const PIEZAS = [
  { t: "Asientos, entrega de ejemplo", l1: "Andén 2", l2: "Estación 14", la: "Llegan cada", a: 40, ua: " min", lb: "Se guardan", b: 0, ub: " h", p: "En secuencia", e: "bien", r: "Del tráiler a la línea, sin almacén", hi: "", di: "Ejemplo de asientos: llegan cada cuarenta minutos en el orden en que la línea arma y van del tráiler a la línea, sin almacén." },
  { t: "Tableros, entrega de ejemplo", l1: "Andén 5", l2: "Estación 8", la: "Llegan cada", a: 2, ua: " h", lb: "Se guardan", b: 4, ub: " h", p: "Justo a tiempo", e: "", r: "Una fila corta junto a la línea", hi: "", di: "Ejemplo de tableros: llegan cada dos horas y esperan cuatro en una fila corta junto a la línea." },
  { t: "Tornillería, entrega de ejemplo", l1: "Andén 7", l2: "Racks de línea", la: "Llega cada", a: 7, ua: " días", lb: "Se guarda", b: 10, ub: " días", p: "Con almacén", e: "aviso", r: "Racks cerca, surtidos a mano", hi: "b", di: "Ejemplo de tornillería: llega cada siete días y se guarda diez en racks cercanos, para surtir a mano." }
];
escena("#esc-secuencia", (E, i, primera) => {
  const d = PIEZAS[i], q = primera ? 500 : 176; espera(E); E.letrero("anden", false); E.letrero("linea", false);
  E.en(q, () => { E.ya("t", d.t); E.ya("l1", d.l1); E.ya("l2", d.l2); E.ya("la", d.la); E.ya("lb", d.lb); E.ya("a", "0" + d.ua); E.ya("b", "0" + d.ub); E.ya("p", d.p, d.e); E.ya("r", d.r); });
  E.en(q + 250, () => E.letrero("anden")); E.en(q + 730, () => E.letrero("linea"));
  E.en(q + 980, () => { E.$$(".tj-x").forEach(x => E.clase(x, "esperando", false)); E.cifra("a", 0, d.a, 700, v => Math.round(v) + d.ua); E.cifra("b", 0, d.b, 700, v => Math.round(v) + d.ub); });
  E.en(q + 1680, () => { if (d.hi) E.$(`[data-g=${d.hi}]`).dataset.e = "aviso"; });
  E.en(q + 1830, () => { E.clase(".tj-r", "esperando", false); E.di(d.di); });
});
