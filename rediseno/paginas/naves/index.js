import { escena } from "../industrias/alimentos/escenas/motor.js";
import { trazos, D } from "../industrias/alimentos/escenas/trazos.js";
import { $, $$, alVer, carga, espera, quieto } from "../../comun/guion/utiles.js";
import { arma } from "../../comun/guion/cuadros.js";
const { L, P, R, B, parte, tramo, suave } = D;

/* ——— Las tres columnas: rentar, comprar, construir ——— */
const sierra = x => P([x, 30], [x, 19], [x + 16, 30]);
trazos({
  rentar: { ciclo: 5000, quieto: [P([8, 60], [8, 13], [36, 24], [36, 13], [64, 24], [64, 60]), L(3, 60, 69, 60), P([22, 60], [22, 34], [50, 34], [50, 60])],
    accion: t => { const o = suave(tramo(t, .08, .38)) - suave(tramo(t, .72, .98)), y = 60 - 25 * o, r = []; for (let j = 37; j <= y; j += 3) r.push(...L(24, j, 48, j)); return [r, L(23, y, 49, y), o > .55 ? R(31, 49, 11, 11) : [], o > .55 ? L(36, 49, 36, 53) : []]; } },
  comprar: { ciclo: 5400, quieto: [R(24, 24, 24, 24), L(32, 24, 32, 48), L(40, 24, 40, 48), ...[[9, 9], [61, 9], [61, 61], [9, 61]].map(([x, y]) => B(x, y, 3))],
    accion: t => { const v = P([12, 10], [60, 10], [62, 12], [62, 60], [60, 62], [12, 62], [10, 60], [10, 12]), a = suave(tramo(t, .05, .5)), b = suave(tramo(t, .78, 1)); return [v.slice(Math.round(v.length * b), Math.round(v.length * a))]; } },
  construir: { ciclo: 5600, quieto: [L(3, 60, 69, 60), ...[11, 27, 43, 59].map(x => R(x - 3, 60, 6, 5))],
    accion: t => t > .95 ? [] : [...[11, 27, 43, 59].map((x, k) => parte(L(x, 59, x, 30), tramo(t, .03 + k * .06, .16 + k * .06))), ...[11, 27, 43].map((x, k) => parte(sierra(x), tramo(t, .4 + k * .11, .5 + k * .11)))] }
});

/* ——— Las tres escenas: se miden dos cosas y se dice qué pasa ——— */
const resultado = (E, d) => { const n = E.$("[data-g=r]"), i = document.createElement("i"); i.textContent = d.r[0]; if (d.mal) i.dataset.e = "mal"; n.replaceChildren(i, " " + d.r[1]); };
const DATOS = ["a", "b", "r", "n"];
function mide(E, d, primera, { pone, puntos, malo, tarde = 0 }) {
  const q = primera ? 0 : 209; for (const g of DATOS) E.$(`[data-g=${g}]`).classList.add("fuera"); E.$$(".pt").forEach(p => { E.letrero(p, false); p.classList.remove("ve", "mal", "bien"); });
  if (!primera) for (const g of ["h", "lb"]) E.$(`[data-g=${g}]`)?.classList.add("fuera");
  E.en(q, () => { pone(); for (const g of ["h", "lb"]) E.$(`[data-g=${g}]`)?.classList.remove("fuera"); for (const [g, v] of [["a", d.a], ["b", d.b]]) { const n = E.$(`[data-g=${g}]`); n.textContent = v; n.removeAttribute("data-e"); } resultado(E, d); const m = E.$("[data-g=n]"); m.textContent = d.n; if (d.mal) m.dataset.e = "mal"; else m.removeAttribute("data-e"); });
  E.en(q + 160, () => E.letrero(puntos[0]));
  E.en(q + 760, () => E.$("[data-g=a]").classList.remove("fuera")); E.en(q + 1060, () => E.$("[data-g=b]").classList.remove("fuera"));
  if (malo) E.en(q + 1660, () => { E.$(`[data-g=${malo}]`).dataset.e = "mal"; });
  if (puntos[1]) E.en(q + 1860, () => { E.letrero(puntos[1]); E.clase(".medida", "ve"); });
  E.en(q + 2010 + tarde, () => { E.$("[data-g=r]").classList.remove("fuera"); E.$("[data-g=n]").classList.remove("fuera"); const p = E.$(`[data-pt=${puntos.at(-1)}]`); p.classList.add(d.mal ? "mal" : "bien"); E.di(d.di); });
}

const UNIDADES = [
  { h: "Tráiler", a: "1.40 m", b: "1.40 m", l: "sin escalón", r: ["Al ras:", "pasa derecho"], n: "El montacargas ni lo siente", di: "Ejemplo: con un tráiler, el piso de la caja y el de la nave quedan a la misma altura y el montacargas pasa derecho." },
  { h: "Torton", a: "1.40 m", b: "1.25 m", l: "baja 15 cm", r: ["La niveladora alcanza:", "15 cm"], n: "Cubre la diferencia en cada carga", di: "Ejemplo: la caja de un torton queda quince centímetros más abajo y la niveladora cubre la diferencia." },
  { h: "Camioneta", a: "1.40 m", b: "0.80 m", l: "no alcanza", r: ["Quedan muy lejos:", "60 cm"], n: "Pide una puerta a nivel de piso", mal: true, di: "Ejemplo: la caja de una camioneta queda sesenta centímetros más abajo. La niveladora no alcanza y conviene una puerta a nivel de piso." }
];
escena("#esc-ras", (E, i, primera) => { const d = UNIDADES[i]; mide(E, d, primera, { puntos: ["p"], malo: d.mal ? "b" : "", pone: () => { E.ya("h", d.h); E.ya("l", d.l); } }); });

const TOPES = [
  { h: "con lámparas", lb: "A la lámpara", a: "11.5 m", b: "9.0 m", l: "Lámpara", y: 30, r: ["Altura libre:", "9.0 m"], n: "Lo de arriba no se puede usar", di: "Ejemplo: la punta del techo está a once metros y medio, pero hay lámparas a nueve metros. La altura libre es de nueve metros." },
  { h: "sin nada colgado", lb: "A la trabe", a: "11.5 m", b: "10.2 m", l: "Trabe", y: 19, r: ["Altura libre:", "10.2 m"], n: "Manda la estructura más baja", di: "Ejemplo: sin nada colgado manda la trabe, a diez metros veinte. Esa es la altura libre." },
  { h: "con rociadores", lb: "Al rociador", a: "11.5 m", b: "9.6 m", l: "Rociador", y: 24, r: ["Altura libre:", "9.6 m"], n: "Y se deja aire debajo de cada uno", di: "Ejemplo: con rociadores a nueve metros sesenta, esa es la altura libre, y se deja aire debajo de cada uno." }
];
escena("#esc-altura", (E, i, primera) => {
  const d = TOPES[i]; E.clase(".medida", "ve", false);
  mide(E, d, primera, { puntos: ["punta", "tope"], malo: "a", tarde: 500, pone: () => { E.ya("h", d.h); E.ya("lb", d.lb); E.ya("l1", d.l); E.ya("l2", d.b); E.$("[data-pt=tope]").style.setProperty("--y", d.y + "%"); const y = d.y * 9; E.$$(".medida").forEach((m, k) => m.setAttribute("d", k ? `M1198 792H1234M1198 ${y}H1234` : `M1216 792V${y}`)); } });
});

const VISITA = [
  { h: "Piso", a: "6 t/m²", b: "4 t/m²", r: ["Faltan:", "2 t/m²"], n: "Se refuerza antes de entrar", mal: true, di: "Ejemplo de piso: necesitas seis toneladas por metro cuadrado y hoy aguanta cuatro. Se refuerza antes de entrar, no después." },
  { h: "Energía", a: "500 kVA", b: "150 kVA", r: ["Faltan:", "350 kVA"], n: "Pedirlos suele ser lo que más tarda", mal: true, di: "Ejemplo de energía: necesitas quinientos kVA y hoy hay ciento cincuenta contratados. Pedir el resto suele ser lo que más tarda." },
  { h: "Oficinas", a: "60 lugares", b: "25 lugares", r: ["Faltan:", "35 lugares"], n: "Cuenta también baños por turno", mal: true, di: "Ejemplo de oficinas: necesitas sesenta lugares y hay veinticinco. Cuenta también los baños de cada turno." }
];
escena("#esc-visita", (E, i, primera) => { const d = VISITA[i]; mide(E, d, primera, { puntos: ["v" + i], malo: "b", pone: () => E.ya("h", d.h) }); });

/* ——— ¿Cuál te conviene? Con cada respuesta se ajusta el camino ——— */
const guia = $("#guia"); if (guia) {
  const QUE = { renta: ["rentar", "Renta de naves", "/recursos/paisajes/renta.webp"], venta: ["comprar", "Venta de naves", "/recursos/paisajes/venta.webp"], obra: ["construir a la medida", "Construcción", "/recursos/paisajes/construccion.webp"] };
  const PORQUE = {
    "ya mio comun": ["venta", "Una nave terminada te deja operar sin esperar una obra, y se queda como patrimonio de tu empresa."],
    "ya mio especial": ["venta", "Empieza por una nave terminada que se pueda adecuar. Si ninguna aguanta lo que necesitas, el siguiente paso es construirla."],
    "ya igual comun": ["renta", "Es lo más directo: escoges una nave terminada, firmas y te instalas."],
    "ya igual especial": ["renta", "Primero busquemos una nave terminada que admita tus adecuaciones. Trae claro qué altura, peso y energía necesitas."],
    "puedo mio comun": ["venta", "Compara antes de construir: si ya hay una nave que te sirve, comprarla es más corto. Si no aparece, la hacemos en tu terreno o en uno de los nuestros."],
    "puedo mio especial": ["obra", "Tienes tiempo y una operación que no cabe en cualquier lado. Conviene proyectarla desde el piso, en tu terreno o en uno de los nuestros."],
    "puedo igual comun": ["renta", "Con tiempo a favor puedes escoger mejor la zona y negociar con calma. No necesitas construir para lo que haces."],
    "puedo igual especial": ["obra", "Se puede construir a tu medida y que la ocupes con un contrato de renta. A cambio suele firmarse por más tiempo."]
  };
  const n = g => $(`[data-g=${g}]`, guia), marco = $(".guia-marco", guia), foto = $("img", marco), va = $(".guia-va", guia), vale = k => guia.elements[k].value; let turno = 0, camino = "renta"; va.classList.add("fuera");
  if (!quieto()) alVer(marco, () => arma(marco), { umbral: .4 }); else marco.classList.add("ya");
  guia.addEventListener("submit", e => e.preventDefault());
  guia.addEventListener("change", async () => {
    const r = ["cuando", "dueno", "tipo"].map(vale), faltan = r.filter(v => !v).length, yo = ++turno; if (faltan === 3) return;
    const [c, d, t] = r, [k, porque] = faltan ? [t === "especial" && c !== "ya" ? "obra" : d === "mio" ? "venta" : c === "puedo" && t !== "comun" ? "obra" : "renta", ""] : PORQUE[r.join(" ")], [verbo, pie, src] = QUE[k], T = [n("que"), n("porque"), n("pie"), n("paso"), va];
    T.forEach(x => x.classList.add("fuera")); await espera(quieto() ? 0 : 165); if (yo !== turno) return;
    n("que").textContent = faltan ? `Por ahora apunta a ${verbo}.` : `Te conviene ${verbo}.`; n("porque").textContent = porque || (faltan === 1 ? "Falta una respuesta para afinarlo." : "Contesta las otras dos para afinarlo."); n("pie").textContent = pie; n("paso").textContent = faltan ? (faltan === 1 ? "Falta 1" : "Faltan 2") : "Listo"; $$("[data-va]", va).forEach(a => { a.hidden = a.dataset.va !== k; }); T.forEach(x => x.classList.remove("fuera"));
    if (k === camino) return; camino = k; const im = await carga(src).catch(() => null); if (yo !== turno && camino !== k) return; if (im) { foto.src = src; marco.classList.remove("ya"); $$("canvas", marco).forEach(x => x.remove()); arma(marco); }
  });
}
