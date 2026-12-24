import { escena } from "../alimentos/escenas/motor.js";
import { trazos, D } from "../alimentos/escenas/trazos.js";
const { L, P, R, C, B, H, parte, mueve, tramo, suave } = D;

/* ——— Las tres columnas ——— */
const modulo = x => [P([x, 56], [x, 26], [x + 13, 37], [x + 13, 56]), P([x + 4, 56], [x + 4, 46], [x + 9, 46], [x + 9, 56])];
trazos({
  prensa: { ciclo: 3800, quieto: [R(10, 7, 52, 9), L(14, 16, 14, 46), L(58, 16, 58, 46), R(10, 46, 52, 6), P([3, 52], [18, 52]), P([54, 52], [69, 52]), P([18, 52], [18, 65], [54, 65], [54, 52])],
    accion: t => { const y = t < .28 ? 20 * suave(tramo(t, 0, .28)) ** 2 : t < .42 ? 20 : 20 * (1 - suave(tramo(t, .42, .9))), golpe = t > .27 && t < .62; return [L(30, 16, 30, 17 + y), L(42, 16, 42, 17 + y), R(22, 17 + y, 28, 7), t > .3 ? P([27, 45], [30, 42], [42, 42], [45, 45]) : L(27, 45, 45, 45), golpe ? H(18, 52, 36, 12, 3) : []]; } },
  grua: { ciclo: 5200, quieto: [R(5, 11, 62, 5), P([9, 16], [9, 62]), P([63, 16], [63, 62]), P([9, 24], [15, 16]), P([63, 24], [57, 16]), L(3, 62, 69, 62)],
    accion: t => { const va = suave(tramo(t, .22, .5)) - suave(tramo(t, .74, 1)), x = 20 + 32 * va, y = 26 + 18 * (1 - suave(tramo(t, .06, .2)) + suave(tramo(t, .52, .66)) - (t > .74 ? suave(tramo(t, .74, .86)) : 0) + (t > .9 ? suave(tramo(t, .9, 1)) : 0)), carga = t < .7; return [R(x - 5, 16, 10, 4), L(x, 20, x, y), P([x - 4, y + 3], [x, y], [x + 4, y + 3]), carga ? R(x - 6, y + 3, 12, 8) : [], carga ? L(x - 6, y + 7, x + 6, y + 7) : []]; } },
  modulos: { ciclo: 5000, quieto: [L(3, 56, 69, 56), ...modulo(5), ...modulo(18)], accion: t => { const s = t > .93 ? 0 : 1; return s ? [parte(modulo(31).flat(), tramo(t, .05, .32)), parte(modulo(44).flat(), tramo(t, .36, .63)), t > .3 && t < .36 ? B(43, 55, 2) : []] : []; } }
});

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
escena("#esc-crece", (E, i, primera) => {
  const q = primera ? 430 : 0, caja = x => E.$(`[data-x=${x}]`); espera(E); E.clase(".modulo", "ve", false); E.clase("[data-hoy]", "baja", false); E.letrero("m0", false); E.clase("[data-pt]", "ve", false);
  E.en(q + 500, () => { E.clase(caja("a"), "esperando", false); E.cifra("a", 0, 3, 600); });
  E.en(q + 1100, () => { E.clase(caja("b"), "esperando", false); E.cifra("b", 0, 6, 600); });
  E.en(q + 2000, () => E.clase("[data-hoy]", "baja"));
  [0, 1, 2].forEach(k => E.en(q + 2150 + k * 320, () => { E.clase(E.$$(".modulo")[k], "ve"); E.clase(`[data-pt=m${k}]`, "ve"); }));
  E.en(q + 3260, () => E.clase(caja("r"), "esperando", false));
  E.en(q + 3810, () => E.letrero("m0"));
}, { repite: 9930 });

/* ——— 3 · Entregas en secuencia: dos letreros, uno tras otro, y la cuenta ——— */
const PIEZAS = [
  { t: "Asientos, entrega de ejemplo", l1: "Andén 2", l2: "Estación 14", la: "Llegan cada", a: 40, ua: " min", lb: "Se guardan", b: 0, ub: " h", p: "En secuencia", e: "bien", r: "Del tráiler a la línea, sin almacén", hi: "", di: "Ejemplo de asientos: llegan cada cuarenta minutos en el orden en que la línea arma y van del tráiler a la línea, sin almacén." },
  { t: "Tableros, entrega de ejemplo", l1: "Andén 5", l2: "Estación 8", la: "Llegan cada", a: 2, ua: " h", lb: "Se guardan", b: 4, ub: " h", p: "Justo a tiempo", e: "", r: "Una fila corta junto a la línea", hi: "", di: "Ejemplo de tableros: llegan cada dos horas y esperan cuatro en una fila corta junto a la línea." },
  { t: "Tornillería, entrega de ejemplo", l1: "Andén 7", l2: "Racks de línea", la: "Llega cada", a: 7, ua: " días", lb: "Se guarda", b: 10, ub: " días", p: "Con almacén", e: "aviso", r: "Cerca de la línea, para surtir a mano", hi: "b", di: "Ejemplo de tornillería: llega cada siete días y se guarda diez en racks cercanos, para surtir a mano." }
];
escena("#esc-secuencia", (E, i, primera) => {
  const d = PIEZAS[i], q = primera ? 500 : 176; espera(E); E.letrero("anden", false); E.letrero("linea", false);
  E.en(q, () => { E.ya("t", d.t); E.ya("l1", d.l1); E.ya("l2", d.l2); E.ya("la", d.la); E.ya("lb", d.lb); E.ya("a", "0" + d.ua); E.ya("b", "0" + d.ub); E.ya("p", d.p, d.e); E.ya("r", d.r); });
  E.en(q + 250, () => E.letrero("anden")); E.en(q + 730, () => E.letrero("linea"));
  E.en(q + 980, () => { E.$$(".tj-x").forEach(x => E.clase(x, "esperando", false)); E.cifra("a", 0, d.a, 700, v => Math.round(v) + d.ua); E.cifra("b", 0, d.b, 700, v => Math.round(v) + d.ub); });
  E.en(q + 1680, () => { if (d.hi) E.$(`[data-g=${d.hi}]`).dataset.e = "aviso"; });
  E.en(q + 1830, () => { E.clase(".tj-r", "esperando", false); E.di(d.di); });
});
