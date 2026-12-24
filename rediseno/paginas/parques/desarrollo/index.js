import { escena } from "../../industrias/alimentos/escenas/motor.js";
import { trazos, D } from "../../industrias/alimentos/escenas/trazos.js";
const { L, P, R, C, B, H, parte, mueve, tramo, suave } = D;

/* ——— Las tres columnas ——— */
const curvaDeNivel = (r, g) => P(...Array.from({ length: 41 }, (_, i) => { const a = i / 40 * 2 * Math.PI, q = r * (1 + .15 * Math.sin(2 * a + g) + .09 * Math.sin(3 * a - g)); return [35 + Math.cos(a) * q * 1.18, 40 + Math.sin(a) * q * .84]; }));
const PUNTOS = [[15, 36], [40, 24], [56, 47], [30, 58]], bandera = (x, y) => [L(x, y - 15, x, y), P([x, y - 15], [x + 8, y - 12], [x, y - 9])];
const rebanada = (d, q) => [mueve(C(36, 38, 23, -90, 0), d, -d), mueve(L(36, 38, 36, 15), d, -d), mueve(L(36, 38, 59, 38), d, -d), q ? mueve(H(37, 22, 17, 15, 4).filter(([x, y]) => (x - 36) ** 2 + (y - 38) ** 2 < 400), d, -d) : []];
trazos({
  lectura: { ciclo: 6000, quieto: [curvaDeNivel(27, .4), curvaDeNivel(18, .7), curvaDeNivel(9, 1.1)], accion: t => { const k = Math.min(3, Math.floor(t * 4)), q = t * 4 - k, [x, y] = PUNTOS[k], cae = 9 * (1 - suave(tramo(q, 0, .22))) + (q > .82 ? 9 * suave(tramo(q, .82, 1)) : 0); return [...PUNTOS.slice(0, k + (q > .22 ? 1 : 0)).map(([a, b]) => B(a - 1, b - 1, 3)), ...bandera(x, y - cae)]; } },
  trazo: { ciclo: 6200, quieto: [R(7, 12, 58, 48)], accion: t => { if (t > .95) return []; const a = tramo(t, .03, .2), b = tramo(t, .22, .44), lotes = [[7, 12, 19, 20], [26, 12, 20, 20], [46, 12, 19, 20], [46, 40, 19, 20], [26, 40, 20, 20], [7, 40, 19, 20]], k = Math.floor((t - .48) / .075); return [parte(L(7, 32, 65, 32), a), parte(L(65, 40, 7, 40), a), ...[26, 46].flatMap(x => [parte(L(x, 32, x, 12), b), parte(L(x, 40, x, 60), b)]), k >= 0 && k < 6 ? H(...lotes[k], 3) : []]; } },
  acuerdo: { ciclo: 4800, quieto: [P([36, 15], [36, 38], [59, 38]), C(36, 38, 23, 0, 270)], accion: t => rebanada(8 * (suave(tramo(t, .1, .32)) - suave(tramo(t, .74, .96))), t > .3 && t < .76) }
});

/* ——— 1 · Las redes que llegan: el punto salta a la red elegida ——— */
const REDES = [
  { t: "Agua, de ejemplo", a: "600 m", b: "1.2 m", v: "Llega con presión", e: "bien", n: "Se pide antes de trazar", di: "Ejemplo de agua: la conexión está a seiscientos metros y va a un metro veinte de profundidad. La factibilidad se pide antes de trazar." },
  { t: "Drenaje, de ejemplo", a: "850 m", b: "2.4 m", v: "Manda la pendiente", e: "aviso", n: "Baja solo, por eso va más hondo", di: "Ejemplo de drenaje: la conexión está a ochocientos cincuenta metros y va a dos metros cuarenta, porque baja solo y manda la pendiente." },
  { t: "Energía, de ejemplo", a: "1.2 km", b: "0.9 m", v: "Es la que más tarda", e: "aviso", n: "Se solicita primero", di: "Ejemplo de energía: la conexión está a uno punto dos kilómetros. Suele ser la que más tarda, por eso se solicita primero." },
  { t: "Datos, de ejemplo", a: "300 m", b: "0.6 m", v: "Fibra por ductos", e: "bien", n: "Con ductos libres para después", di: "Ejemplo de datos: la conexión está a trescientos metros. La fibra va en ductos, con lugar libre para después." }
];
escena("#esc-redes", (E, i, primera) => {
  const d = REDES[i], pone = primera ? E.ya : E.pon; if (!primera) E.clase(".pt", "con", false);
  E.$$(".pt").forEach(p => { if (+p.dataset.r !== i) p.classList.remove("ve"); });
  pone("t", d.t); pone("a", d.a); pone("b", d.b); pone("v", d.v, d.e); pone("n", d.n);
  E.en(primera ? 300 : 225, () => { E.clase(`[data-r="${i}"]`, "ve"); E.letrero("r" + i); E.di(d.di); });
});

/* ——— 2 · El terreno que se vuelve lotes ——— */
{
  const ESQUINAS = [[400, 424], [1180, 424], [1392, 770], [206, 770]];            // las cuatro esquinas del terreno en la foto (1600×900)
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = ESQUINAS, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, det = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / det, h = (dx1 * sy - sx * dy1) / det;
  const enFoto = (u, v) => { const w = g * u + h * v + 1; return `${(((x1 - x0 + g * x1) * u + (x3 - x0 + h * x3) * v + x0) / w).toFixed(1)} ${(((y1 - y0 + g * y1) * u + (y3 - y0 + h * y3) * v + y0) / w).toFixed(1)}`; };
  const cuadro = (a, b, c, d) => `M${enFoto(a, b)}L${enFoto(c, b)}L${enFoto(c, d)}L${enFoto(a, d)}Z`, n = (h, ...r) => ({ ...r[0], d: cuadro(...h) });
  const listo = (k, ha, m) => ({ t: `Lote ${k}, de ejemplo`, la: "Superficie", a: `${ha} ha`, lb: "Frente a la calle", b: `${m} m`, v: "Listo para una nave", e: "bien", n: "Calle y redes hasta su lindero" });
  const PIEZAS = [
    n([0, 0, 1, 1], { paso: 0, t: "Terreno de ejemplo", la: "Superficie", a: "12 ha", lb: "Frente a carretera", b: "400 m", v: "Una sola pieza", e: "aviso", n: "Todavía sin calles ni redes" }),
    n([0, .45, 1, .55], { paso: 1, t: "Calle principal, de ejemplo", la: "Ancho", a: "30 m", lb: "Da frente a", b: "6 lotes", v: "Entra y da vuelta un tráiler", e: "bien", n: "Con banquetas, redes y alumbrado" }),
    n([.01, .015, .355, .435], { paso: 2, ...listo(1, "1.9", 140) }), n([.37, .015, .68, .435], { paso: 2, ...listo(2, "1.6", 125) }), n([.695, .015, .99, .435], { paso: 2, ...listo(3, "1.5", 120) }),
    n([.01, .565, .355, .985], { paso: 2, ...listo(4, "1.9", 140) }), n([.37, .565, .68, .985], { paso: 2, ...listo(5, "1.6", 125) }),
    n([.695, .565, .99, .985], { paso: 2, otro: true, t: "Lote de servicios", la: "Superficie", a: "1.5 ha", lb: "Atiende a", b: "Todos", v: "No se vende", e: "aviso", n: "Subestación, cisterna y caseta" })
  ], ELIGE = [0, 1, 6], DICE = ["Ejemplo: un terreno de doce hectáreas en una sola pieza, sin calles ni redes.", "Ejemplo: una calle principal de treinta metros da frente a seis lotes.", "Ejemplo: cinco lotes para naves y uno de servicios, cada uno con calle y redes hasta su lindero."];
  const svg = document.querySelector("#esc-lotes svg"); if (svg) svg.innerHTML = PIEZAS.map((p, k) => `<g class="lote${p.otro || p.paso === 1 ? " lote--otro" : ""}" data-k="${k}"><path d="${p.d}"/></g>`).join("");
  const s = escena("#esc-lotes", (E, i, primera) => {
    const ficha = (k, pone) => { const p = PIEZAS[k]; E.$$(".lote").forEach((n, j) => n.classList.toggle("elegido", j === k)); for (const [g, v, e] of [["t", p.t], ["la", p.la], ["a", p.a], ["lb", p.lb], ["b", p.b], ["v", p.v, p.e], ["n", p.n]]) pone(g, v, e); };
    const cambia = () => { E.$$(".lote").forEach((n, j) => n.classList.toggle("ve", PIEZAS[j].paso === i || (i > 0 && PIEZAS[j].paso === i - 1))); ficha(ELIGE[i], primera ? E.ya : E.pon); E.di(DICE[i]); }; E.ficha = ficha;
    if (primera) E.en(600, cambia); else cambia();
  }, { avanza: 3400, unaVuelta: true });
  s && svg.querySelectorAll(".lote").forEach((n, k) => { const ve = () => { if (n.classList.contains("ve") && !n.classList.contains("elegido")) s.E.ficha(k, s.E.pon); }; n.addEventListener("pointerenter", ve); n.addEventListener("click", ve); });
}

/* ——— 3 · El parque por etapas: las cifras pasan de una etapa a otra ——— */
{
  const ETAPAS = [
    { t: "Parque de ejemplo, etapa 1", a: 6, b: 2, p: 33, e: "aviso", n: "Primero, acceso y calle principal", di: "Ejemplo, etapa 1: seis lotes con redes y dos naves en pie. Primero se abren el acceso y la calle principal." },
    { t: "Parque de ejemplo, etapa 2", a: 12, b: 7, p: 67, e: "aviso", n: "La obra sigue sin estorbar a nadie", di: "Ejemplo, etapa 2: doce lotes con redes y siete naves en pie. La obra sigue sin estorbar a quien ya trabaja." },
    { t: "Parque de ejemplo, etapa 3", a: 18, b: 16, p: 100, e: "bien", n: "Pasa a manos de su administración", di: "Ejemplo, etapa 3: dieciocho lotes con redes y dieciséis naves en pie. El parque pasa a manos de su administración." }
  ]; let antes = { a: 0, b: 0, p: 0 };
  escena("#esc-etapas", (E, i, primera) => {
    const d = ETAPAS[i], de = antes; antes = d; [0, 1, 2].forEach(k => { E.letrero("e" + k, false); E.clase(`[data-pt=e${k}]`, "ve", k <= i && !primera); });
    if (!primera) { E.pon("t", d.t); E.pon("n", d.n); } E.$("[data-g=v]").dataset.e = d.e; const q = primera ? 420 : 0;
    if (primera) { E.ya("a", "0"); E.ya("b", "0"); E.ya("v", "0 % del parque", d.e); }
    E.en(q, () => { E.cifra("a", de.a, d.a, 720); E.cifra("b", de.b, d.b, 720); E.cifra("v", de.p, d.p, 720, v => `${Math.round(v)} % del parque`); });
    E.en(q + 60, () => { E.clase(`[data-pt=e${i}]`, "ve"); E.letrero("e" + i); E.di(d.di); });
  });
}
