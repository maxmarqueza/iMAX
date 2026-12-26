import { escena } from "../industrias/alimentos/escenas/motor.js";
import * as iconos from "./escenas/iconos.js";
import { industria } from "../../comun/industria/industria.js";
import { $, $$, alVer, carga, espera, quieto } from "../../comun/guion/utiles.js";
import { arma } from "../../comun/guion/cuadros.js";

industria({ iconos });

/* ——— Las tres escenas: se miden dos cosas y se dice qué pasa ——— */
const resultado = (E, d) => { const n = E.$("[data-g=r]"), i = document.createElement("i"); i.textContent = d.r[0]; if (d.mal) i.dataset.e = "mal"; n.replaceChildren(i, ": " + d.r[1]); };
const DATOS = ["a", "b", "r", "n"];
if (!quieto()) $$(":is(#esc-ras, #esc-altura, #esc-visita) :is([data-g=a], [data-g=b], [data-g=r], [data-g=n])").forEach(n => n.classList.add("fuera"));   // antes de arrancar solo se leen los rótulos
function mide(E, d, primera, { pone, puntos, malo, tarde = 0 }) {
  const q = primera ? 0 : 201; for (const g of DATOS) E.$(`[data-g=${g}]`).classList.add("fuera"); E.$$(".pt").forEach(p => { E.letrero(p, false); p.classList.remove("ve", "mal", "bien"); });
  if (!primera) for (const g of ["h", "lb"]) E.$(`[data-g=${g}]`)?.classList.add("fuera");
  E.en(q, () => { pone(); for (const g of ["h", "lb"]) E.$(`[data-g=${g}]`)?.classList.remove("fuera"); for (const [g, v] of [["a", d.a], ["b", d.b]]) { const n = E.$(`[data-g=${g}]`); n.textContent = v; n.removeAttribute("data-e"); } resultado(E, d); const m = E.$("[data-g=n]"); m.textContent = d.n; if (d.mal) m.dataset.e = "mal"; else m.removeAttribute("data-e"); });
  E.en(q + 150, () => E.letrero(puntos[0]));
  E.en(q + 750, () => E.$("[data-g=a]").classList.remove("fuera")); E.en(q + 1050, () => E.$("[data-g=b]").classList.remove("fuera"));
  if (malo) E.en(q + 1650, () => { E.$(`[data-g=${malo}]`).dataset.e = "mal"; });
  if (puntos[1]) E.en(q + 1850, () => { E.letrero(puntos[1]); E.clase(".medida", "ve"); });
  E.en(q + 2000 + tarde, () => { E.$("[data-g=r]").classList.remove("fuera"); E.$("[data-g=n]").classList.remove("fuera"); const p = E.$(`[data-pt=${puntos.at(-1)}]`); p.classList.add(d.mal ? "mal" : "bien"); E.di(d.di); });
}

const UNIDADES = [
  { h: "Tráiler", t: "Con tráiler", a: "1.20 m", b: "1.20 m", l: "sin escalón", r: ["Al ras", "pasa derecho"], n: "El montacargas ni lo siente", di: "Ejemplo: con un tráiler, el piso de la caja y el de la nave quedan a la misma altura y el montacargas pasa derecho." },
  { h: "Torton", t: "Con torton", a: "1.20 m", b: "1.05 m", l: "baja 15 cm", r: ["La niveladora alcanza", "15 cm"], n: "Cubre la diferencia en cada carga", di: "Ejemplo: la caja de un torton queda quince centímetros más abajo y la niveladora cubre la diferencia." },
  { h: "Camioneta", t: "Con camioneta", a: "1.20 m", b: "0.70 m", l: "no alcanza", r: ["Quedan muy lejos", "50 cm"], n: "Pide una puerta a nivel de piso", mal: true, di: "Ejemplo: la caja de una camioneta queda cincuenta centímetros más abajo. La niveladora no alcanza y conviene una puerta a nivel de piso." }
];
escena("#esc-ras", (E, i, primera) => { const d = UNIDADES[i]; mide(E, d, primera, { puntos: ["p"], malo: d.mal ? "b" : "", pone: () => { E.ya("h", d.h); E.ya("t", d.t); E.ya("l", d.l); } }); });

const TOPES = [
  { h: "con lámparas", lb: "A la lámpara", a: "10.2 m", b: "6.0 m", l: "Lámpara", y: 18.7, piso: 72, r: ["Altura libre", "6.0 m"], n: "Lo de arriba no se puede usar", di: "Ejemplo: la punta del techo está a diez metros veinte, pero hay lámparas a seis metros. La altura libre es de seis metros." },
  { h: "despejada", lb: "A la trabe", a: "10.2 m", b: "6.6 m", l: "Trabe", y: 25.4, piso: 67.6, r: ["Altura libre", "6.6 m"], n: "Manda la estructura más baja", di: "Ejemplo: sin nada colgado manda la trabe, a seis metros sesenta. Esa es la altura libre." },
  { h: "con estiba", lb: "A la última tarima", a: "10.2 m", b: "5.0 m", l: "Última tarima", y: 28, piso: 72, r: ["Estiba hasta", "5.0 m"], n: "Queda un metro bajo la lámpara", di: "Ejemplo: con la lámpara a seis metros, se estiba hasta cinco. Queda un metro libre debajo de la lámpara." }
];
escena("#esc-altura", (E, i, primera) => {
  const d = TOPES[i]; E.clase(".medida", "ve", false);
  mide(E, d, primera, { puntos: ["punta", "tope"], malo: "a", tarde: 450, pone: () => { E.ya("h", d.h); E.ya("lb", d.lb); E.ya("l1", d.l); E.ya("l2", d.b); E.$("[data-pt=tope]").style.setProperty("--y", d.y + "%"); const y = d.y * 9, p = d.piso * 9; E.$$(".medida").forEach((m, k) => m.setAttribute("d", k ? `M798 ${p}H834M798 ${y}H834` : `M816 ${p}V${y}`)); } });
});

const VISITA = [
  { h: "Piso", a: "6 t/m²", b: "4 t/m²", r: ["Faltan", "2 t/m²"], n: "Se refuerza antes de entrar", mal: true, di: "Ejemplo de piso: necesitas seis toneladas por metro cuadrado y hoy aguanta cuatro. Se refuerza antes de entrar, no después." },
  { h: "Energía", a: "500 kVA", b: "150 kVA", r: ["Faltan", "350 kVA"], n: "Pedirlos suele ser lo que más tarda", mal: true, di: "Ejemplo de energía: necesitas quinientos kVA y hoy hay ciento cincuenta contratados. Pedir el resto suele ser lo que más tarda." },
  { h: "Oficinas", a: "60 lugares", b: "25 lugares", r: ["Faltan", "35 lugares"], n: "Cuenta también baños por turno", mal: true, di: "Ejemplo de oficinas: necesitas sesenta lugares y hay veinticinco. Cuenta también los baños de cada turno." }
];
escena("#esc-visita", (E, i, primera) => { const d = VISITA[i]; mide(E, d, primera, { puntos: ["v" + i], malo: "b", pone: () => E.ya("h", d.h) }); });

/* ——— ¿Cuál te conviene? Con cada respuesta se ajusta el camino ——— */
const guia = $("#guia"); if (guia) {
  const QUE = { renta: ["rentar", "Renta de naves", "/recursos/paisajes/renta.webp"], venta: ["comprar", "Venta de naves", "/recursos/paisajes/venta.webp"], obra: ["construir a la medida", "Construcción", "/recursos/paisajes/construccion.webp"] };
  const GRANDE = { renta: ["Rentar", "Con contrato", "en vez de compra", "Sin obra", "la nave ya existe"], venta: ["Comprar", "Tuya", "la nave y su terreno", "Sin obra", "la nave ya existe"], obra: ["Construir", "A tu medida", "desde el piso", "Con tiempo", "primero se proyecta"] };
  const PORQUE = {
    "ya mio comun": ["venta", "Una nave terminada te deja operar sin esperar una obra, y se queda como patrimonio de tu empresa."],
    "ya mio especial": ["venta", "Empieza por una nave terminada que se pueda adecuar. Si ninguna aguanta lo que necesitas, el siguiente paso es construirla."],
    "ya igual comun": ["renta", "Es lo más directo: la nave ya está terminada, firmas y te instalas."],
    "ya igual especial": ["renta", "Lo primero es ver si una nave terminada admite tus adecuaciones. Ten claro qué altura, qué peso y cuánta energía necesitas."],
    "puedo mio comun": ["venta", "Compara antes de construir: si ya hay una nave que te sirve, comprarla es más corto. Si no aparece, la hacemos en tu terreno o en uno de los nuestros."],
    "puedo mio especial": ["obra", "Tienes tiempo y una operación que no cabe en cualquier lado. Conviene proyectarla desde el piso, en tu terreno o en uno de los nuestros."],
    "puedo igual comun": ["renta", "Con tiempo a favor puedes escoger mejor la zona y negociar con calma. No necesitas construir para lo que haces."],
    "puedo igual especial": ["obra", "Se puede construir a tu medida y que la ocupes con un contrato de renta. A cambio suele firmarse por más tiempo."]
  };
  const n = g => $(`[data-g=${g}]`, guia), marco = $(".guia-marco", guia), foto = $("img", marco), va = $(".guia-va", guia), vale = k => guia.elements[k].value; let turno = 0, camino = "renta";
  // al contestar la tercera, las preguntas dejan su lugar al resultado; con teclado se quedan, para no quitarle el foco a nadie
  const filas = $(".guia-filas", guia), otra = $(".guia-otra", guia), muestra = e => { guia.dataset.va = e; filas.inert = e === "fin"; };
  marco.classList.add("ya"); if (quieto()) guia.classList.add("entra"); else { muestra(""); alVer($(".guia-panel", guia), () => muestra("plan"), { umbral: .08 }); alVer(guia, () => guia.classList.add("entra"), { umbral: 0, margen: "0px 0px -20% 0px" }); }
  otra.addEventListener("click", () => { muestra("plan"); $("input:checked", guia)?.focus({ preventScroll: true }); });
  guia.addEventListener("submit", e => e.preventDefault());
  guia.addEventListener("change", async () => {
    const r = ["cuando", "dueno", "tipo"].map(vale), faltan = r.filter(v => !v).length, yo = ++turno; if (faltan === 3) return;
    const [c, d, t] = r, [k, porque] = faltan ? [t === "especial" && c !== "ya" ? "obra" : d === "mio" ? "venta" : c === "puedo" && t !== "comun" ? "obra" : "renta", ""] : PORQUE[r.join(" ")], [verbo, pie, src] = QUE[k], T = [n("que"), n("porque"), n("pie"), n("paso"), va];
    T.forEach(x => x.classList.add("fuera")); await espera(quieto() ? 0 : 165); if (yo !== turno) return;
    n("que").textContent = faltan ? `Por ahora apunta a ${verbo}.` : `Te conviene ${verbo}.`; n("porque").textContent = porque || (faltan === 1 ? "Falta una respuesta para afinarlo." : "Contesta las otras dos para afinarlo."); n("pie").textContent = pie; n("paso").textContent = faltan ? (faltan === 1 ? "Falta 1" : "Faltan 2") : "Listo"; $$("[data-va]", va).forEach(a => { a.hidden = a.dataset.va !== k; }); T.forEach(x => x.classList.remove("fuera"));
    const cierre = $(".ind-salida[data-contacto]"); if (cierre) cierre.dataset.asunto = { renta: "renta", venta: "venta", obra: "construccion" }[k];   // la ventana de contacto ya abre con ese tema
    if (faltan) muestra("plan"); else { ["gran", "p1", "s1", "p2", "s2"].forEach((g, i) => { n(g).textContent = GRANDE[k][i]; }); if (!document.activeElement?.matches(":focus-visible")) espera(quieto() ? 0 : 500).then(() => { if (yo === turno) muestra("fin"); }); }
    if (k === camino) return; camino = k; const im = await carga(src).catch(() => null); if (yo !== turno && camino !== k) return; if (im) { foto.src = src; marco.classList.remove("ya"); $$("canvas", marco).forEach(x => x.remove()); arma(marco); }
  });
}
