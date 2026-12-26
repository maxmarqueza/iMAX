import { escena } from "../alimentos/escenas/motor.js";
import { quieto } from "../../../comun/guion/utiles.js";
import * as iconos from "./iconos.js";
import { industria } from "../../../comun/industria/industria.js";

industria({ iconos });

// En reposo la tarjeta se lee completa y los puntos no se ven. Al arrancar se vacía y salen los puntos; al tocar una pestaña se vacía de inmediato
const vacia = (E, primera, ms, puntos) => { const v = () => E.clase("[data-x]", "esperando"); if (primera) { E.en(ms, v); E.en(380, () => E.clase(puntos, "ve")); } else v(); };
if (!quieto()) document.querySelectorAll(":is(#esc-maquina, #esc-secuencia, #esc-crece) .pt").forEach(p => p.classList.remove("ve"));

/* ——— 3 · Lo que va debajo de cada proceso: se teclea el caso, se calcula y se contesta ——— */
const PISOS = [
  { q: "Ejemplo: piso de ensamble", la: "Pesa", a: 2, ua: " t", lb: "Firme", b: 15, ub: " cm", p: "Firme corrido", e: "", r: "La máquina se ancla directo", hi: "", di: "Ejemplo de ensamble: para una máquina de dos toneladas basta un firme corrido de quince centímetros." },
  { q: "Ejemplo: piso de una inyectora", la: "Pesa", a: 12, ua: " t", lb: "Firme", b: 20, ub: " cm", p: "Firme reforzado", e: "", r: "Más acero bajo cada apoyo", hi: "b", di: "Ejemplo de inyección: una inyectora de doce toneladas pide un firme reforzado de veinte centímetros." },
  { q: "Ejemplo: base de una prensa", la: "Pesa", a: 40, ua: " t", lb: "Cimentación", b: 1.5, ub: " m", p: "Cimentación propia", e: "aviso", r: "Separada del firme con una junta", hi: "b", di: "Ejemplo de estampado: una prensa que pesa cuarenta toneladas pide su propia cimentación, de metro y medio de fondo y separada del firme con una junta." }
];
escena("#esc-maquina", (E, i, primera) => {
  const d = PISOS[i], q = primera ? 480 : 180, T = q + d.q.length * 26 + 160, dec = d.b % 1 ? 1 : 0; vacia(E, primera, 300, ".pt"); E.$$(".pt").forEach(p => { E.letrero(p, false); p.classList.add("baja"); });
  E.en(primera ? 300 : 0, () => E.clase("[data-g=t]", "fuera"));       // la pregunta anterior se apaga antes de teclear la nueva
  E.en(q, () => { E.ya("la", d.la); E.ya("lb", d.lb); E.ya("a", "0" + d.ua); E.ya("b", "0" + d.ub); E.ya("p", d.p, d.e); E.ya("r", d.r); E.ya("t", ""); });
  E.en(q + 20, () => E.teclea("t", d.q));
  E.en(T, () => { const p = E.$(`[data-pt=p${i}]`); p.classList.remove("baja"); E.letrero(p); });
  E.en(T + 300, () => { E.$$(".tj-x").forEach(x => E.clase(x, "esperando", false)); E.cifra("a", 0, d.a, 700, v => Math.round(v) + d.ua); E.cifra("b", 0, d.b, 700, v => v.toFixed(dec) + d.ub); });
  E.en(T + 1000, () => { if (d.hi) E.$(`[data-g=${d.hi}]`).dataset.e = "aviso"; });
  E.en(T + 1150, () => { E.clase(".tj-r", "esperando", false); E.di(d.di); });
});

/* ——— 2 · Crece por módulos: lo que falta se marca uno por uno, y vuelve a empezar ——— */
const crece = escena("#esc-crece", (E, i, primera) => {
  const q = primera ? 392 : 0, caja = x => E.$(`[data-x=${x}]`); vacia(E, primera, 390, "[data-hoy]"); E.clase(".modulo", "ve", false); E.clase("[data-hoy]", "baja", false); E.clase(".pt", "con", false); E.clase("[data-pt]", "ve", false);
  E.en(q + 500, () => { E.clase(caja("a"), "esperando", false); E.cifra("a", 0, 3, 600); });
  E.en(q + 1100, () => { E.clase(caja("b"), "esperando", false); E.cifra("b", 0, 6, 600); });
  E.en(q + 2000, () => E.clase("[data-hoy]", "baja"));
  [0, 1, 2].forEach(k => E.en(q + 2150 + k * 320, () => { E.clase(E.$$(".modulo")[k], "ve"); E.clase(`[data-pt=m${k}]`, "ve"); }));
  E.en(q + 3260, () => E.clase(caja("r"), "esperando", false));
  E.en(q + 3810, () => { if (!E.$(".pt.con")) E.letrero("m0"); });
}, { repite: 9890 });
// al señalar un módulo sale su letrero, y se queda hasta la siguiente vuelta
crece?.E.$$(".pt").forEach(p => ["pointerenter", "click"].forEach(x => p.addEventListener(x, () => { if (!p.classList.contains("ve") || p.classList.contains("con")) return; crece.E.clase(".pt", "con", false); crece.E.letrero(p); })));

/* ——— 1 · Entregas en secuencia: qué trae el tráiler, a dónde va, y la cuenta ——— */
const PIEZAS = [
  { t: "Asientos, entrega de ejemplo", l1: "Trae asientos", l2: "Directo a la línea", la: "Llegan cada", a: 40, ua: " min", lb: "Se guardan", b: 0, ub: " h", p: "En secuencia", e: "bien", r: "Sin pasar por almacén", hi: "", di: "Ejemplo de asientos: llegan cada cuarenta minutos en el orden en que la línea arma y van del tráiler a la línea, sin almacén." },
  { t: "Tableros, entrega de ejemplo", l1: "Trae tableros", l2: "A la línea en 4 h", la: "Llegan cada", a: 2, ua: " h", lb: "Se guardan", b: 4, ub: " h", p: "Justo a tiempo", e: "", r: "Esperan en una fila corta", hi: "", di: "Ejemplo de tableros: llegan cada dos horas y esperan cuatro en una fila corta junto a la línea." },
  { t: "Tornillería, entrega de ejemplo", l1: "Trae tornillería", l2: "A la línea, a mano", la: "Llega cada", a: 7, ua: " días", lb: "Se guarda", b: 10, ub: " días", p: "Con almacén", e: "aviso", r: "En racks, cerca de la línea", hi: "b", di: "Ejemplo de tornillería: llega cada siete días y se guarda diez en racks cercanos, para surtir a mano." }
];
escena("#esc-secuencia", (E, i, primera) => {
  const d = PIEZAS[i], q = primera ? 480 : 180; vacia(E, primera, 300, ".pt"); E.letrero("anden", false); E.letrero("linea", false); if (!primera) E.pon("t", d.t);
  E.en(q, () => { E.ya("l1", d.l1); E.ya("l2", d.l2); E.ya("la", d.la); E.ya("lb", d.lb); E.ya("a", "0" + d.ua); E.ya("b", "0" + d.ub); E.ya("p", d.p, d.e); E.ya("r", d.r); });
  E.en(q + 240, () => E.letrero("anden")); E.en(q + 720, () => E.letrero("linea"));
  E.en(q + 970, () => { E.$$(".tj-x").forEach(x => E.clase(x, "esperando", false)); E.cifra("a", 0, d.a, 700, v => Math.round(v) + d.ua); E.cifra("b", 0, d.b, 700, v => Math.round(v) + d.ub); });
  E.en(q + 1670, () => { if (d.hi) E.$(`[data-g=${d.hi}]`).dataset.e = "aviso"; });
  E.en(q + 1820, () => { E.clase(".tj-r", "esperando", false); E.di(d.di); });
});
