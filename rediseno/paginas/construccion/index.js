import { $, $$ } from "../../comun/guion/utiles.js";
import { servicio, cuenta } from "../../comun/servicio/servicio.js";
import { maqueta, BASE } from "./index.maqueta.js";

/* El plano vivo: el mismo modelo, visto como lo pide cada texto. Las medidas son de ejemplo. */
const obra = { az: 32, el: 31, planta: 0, cotas: 0, ejes: 0, dx: -.02, dy: .01, esc: .0108, estr: 1, techo: 1, muros: 1, color: 1, corte: 0, camiones: 4 };
const PLANTA = { ...BASE, traza: 1, esc: .0090, dx: -.02, dy: 0 }, grande = { largo: 72, andenes: 6 };
const VISTAS = {
  plano: PLANTA, medido: PLANTA,
  estructura: { ...BASE, ...obra, techo: 0, muros: 0, color: 0, niveles: 0, puertas: 0, camiones: 0 },
  nave: { ...BASE, ...obra, camiones: 0 }, real: { ...BASE, ...obra, camiones: 0 },      // los tráileres llegan cuando la nave ya trabaja, no durante la obra
  uso: { ...BASE, ...obra, muros: .5, corte: 1, techo: 0, racks: 1, taller: 1, camiones: 0 },
  medidas: { ...PLANTA, ...grande },
  altura: { ...BASE, ...obra, ...grande, az: 22, el: 12, dx: .035, dy: .12, esc: .0112, corte: 1, techo: 0, racks: 1, alto: 12, cota: 1, camiones: 0 },
  andenes: { ...BASE, ...obra, ...grande, az: 26, el: 27, esc: .0115, dx: -.12, dy: -.12, camiones: 6 },
  piso: { ...BASE, ...obra, ...grande, el: 36, esc: .0098, dx: -.03, dy: .03, estr: .62, techo: 0, muros: 0, niveles: 0, puertas: 0, camiones: 0, patio: 0, piso: 1, capas: 1 },      // las columnas ya están en pie cuando se cuela
  oficinas: { ...BASE, ...obra, ...grande, az: 38, el: 24, esc: .0155, dx: .27, dy: -.2, niveles: 2 },
  luz: { ...BASE, ...obra, ...grande, esc: .0096, dx: .01, luz: 1, camiones: 6 }
};
// qué se mueve primero: la cámara gira, luego crece o entra lo demás
const camara = { az: [0, .7], el: [0, .7], dx: [0, .75], dy: [0, .75], esc: [0, .75], cotas: [0, .3], ejes: [0, .3], planta: [.05, .5] };
const RITMO = {
  plano: [1500, { ...camara, camiones: [0, .25], techo: [0, .45], muros: [.1, .6], color: [.1, .7], niveles: [.3, .8], cotas: [.6, 1], ejes: [.5, 1], planta: [.4, .9] }],
  estructura: [1900, { ...camara, estr: [.25, 1], niveles: [0, .4], puertas: [0, .4], techo: [0, .4], muros: [0, .4], color: [0, .5], camiones: [0, .2] }],
  nave: [2100, { techo: [0, .6], muros: [.15, .65], color: [.1, .7], puertas: [.1, .4], niveles: [.4, .8] }],      // las cocheras quedan abiertas mientras suben los muros
  medidas: [1500, { ...camara, techo: [0, .3], racks: [0, .4], taller: [0, .3], cotas: [.6, 1], ejes: [.5, 1], largo: [.35, 1], andenes: [.55, 1], camiones: [0, .3] }],
  altura: [1700, { ...camara, techo: [0, .35], racks: [.3, 1], alto: [.35, 1], cota: [.45, .8], camiones: [0, .25] }],
  andenes: [1900, { ...camara, racks: [0, .4], corte: [.1, .5], cota: [0, .2], techo: [.25, .7], camiones: [.45, 1], andenes: [.3, .7] }],
  piso: [1700, { ...camara, camiones: [0, .25], techo: [0, .4], muros: [.1, .5], estr: [.15, .6], capas: [.4, .9], piso: [.45, 1] }],
  oficinas: [1700, { ...camara, capas: [0, .3], piso: [0, .3], estr: [0, .3], muros: [.1, .5], techo: [.25, .7], niveles: [.5, 1], camiones: [.5, 1] }],
  luz: [1700, { ...camara, estr: [0, .3], muros: [.1, .5], techo: [.2, .65], niveles: [0, .4], luz: [.45, 1], camiones: [.4, .9] }]
};
const lienzo = $(".cn-plano canvas"), m = lienzo && maqueta(lienzo, { ...PLANTA, traza: 0 }), etapas = $$(".cn-linea li");
let enPlano = false;

function dibuja(n, E) {
  const v = VISTAS[n]; if (!v || !m) { enPlano = false; m?.corre(false); return; }
  if (!enPlano) m.pon(n === "plano" ? { ...PLANTA, traza: 0 } : n === "estructura" || n === "nave" ? PLANTA : { ...v, camiones: 0 });      // el plano entra en blanco y se traza
  enPlano = true; m.corre(n === "uso"); if (n === "plano" && m.estado.traza < 1) m.va(v, 2000); else m.va(v, ...(RITMO[n] || [1200, camara]));
}

servicio({
  cuadros: {
    idea: { pedido: [10, 7.5, 80, 24.5], r1: [10, 34.5, 80, 10], r2: [10, 47, 80, 10], r3: [10, 59.5, 80, 10], r4: [10, 72, 80, 10], lineas: ["M15.25 32V34.5", "M15.25 44.5V47", "M15.25 57V59.5", "M15.25 69.5V72"] },
    lista: { pedido: [10, 7.5, 80, 11.25], r1: [10, 21.25, 80, 10], r2: [10, 33.75, 80, 10], r3: [10, 46.25, 80, 10], r4: [10, 58.75, 80, 10], lineas: ["M15.25 18.75V21.25", "M15.25 31.25V33.75", "M15.25 43.75V46.25", "M15.25 56.25V58.75"] }, resuelta: { como: "lista" },
    plano: { pedido: [10, 7.5, 80, 11.25], plano: [10, 21.25, 80, 50] },
    medido: { como: "plano", nota: [21, 74, 58, 6.75] },
    estructura: { como: "plano" }, nave: { como: "plano" },
    real: { pedido: [10, 7.5, 80, 11.25], foto: [10, 21.25, 80, 50] },
    et1: { pedido: [10, 7.5, 80, 11.25], linea: [10, 21.25, 80, 13.5], foto: [10, 37.25, 80, 33.5], aviso: [10, 73.25, 80, 10] },
    et2: { como: "et1" }, et3: { como: "et1" }, et4: { como: "et1" }, et5: { como: "et1" }, et6: { como: "et1" },
    uso: { como: "plano", dato: [10, 73.75, 80, 10] }, medidas: { como: "uso" }, altura: { como: "uso" }, andenes: { como: "uso" }, piso: { como: "uso" }, oficinas: { como: "uso" }, luz: { como: "uso" },
    tuyo: { pedido: [10, 7.5, 80, 11.25], donde: [10, 21.25, 80, 62] }, nuestro: { como: "tuyo" }
  },
  pasos: {
    inicio: ["idea"], describe: ["lista", 1200, "resuelta"], proyecta: ["plano", 2100, "medido"],
    // la nave se levanta sola; si la persona baja rápido, el scroll la apura, y si viene de regreso ya está terminada
    levanta: {
      entra(E, antes) { if (E.quieto || !["inicio", "describe", "proyecta"].includes(antes)) return E.pon("real"); E.pon("estructura"); E.luego(2300, () => E.cuadro === "estructura" && E.pon("nave")); E.luego(5100, () => E.pon("real")); },
      avance(p, E) { if (p > .86 && E.cuadro === "nave") E.pon("real"); else if (p > .42 && E.cuadro === "estructura") E.pon("nave"); }
    },
    avisa: ["et1", 1900, "et2", 1900, "et3", 1900, "et4", 1900, "et5", 1900, "et6", { repite: 3200 }],
    uso: ["uso"], medidas: ["medidas"], altura: ["altura"], andenes: ["andenes"], piso: ["piso"], oficinas: ["oficinas"], luz: ["luz"],
    terreno: ["tuyo", 3500, "nuestro", { repite: 3500, quieto: "tuyo" }]
  },
  cuadro(n, E) { dibuja(n, E); const k = /^et(\d)/.exec(n)?.[1]; if (k) etapas.forEach((e, i) => { e.classList.toggle("hecha", i < k - 1 || +k === 6); e.classList.toggle("aqui", i === k - 1 && +k < 6); }); },
  portada(k, c) { const a = $(".cn-andenes", c), s = $(".cn-superficie", c); if (k === 1) { a.textContent = "4"; s.textContent = "2,400"; } if (k === 4) { a.textContent = "6"; cuenta(s, 2400, 2880); } }
});

// las fotos de las etapas se piden cuando la persona empieza a bajar
const trae = () => $$(".cn-foto img[data-src]").forEach(i => { i.src = i.dataset.src; i.removeAttribute("data-src"); });
if (scrollY > 40) trae(); else addEventListener("scroll", trae, { once: true, passive: true });
