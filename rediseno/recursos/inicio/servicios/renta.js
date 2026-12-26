// Escena 1 · Renta de naves: el plano se dibuja, se encienden sus partes, un tráiler entra de reversa a su andén y la nave queda trabajando.
// Los tráileres entran y salen por el portón de la izquierda, cada uno por su carril derecho, y ninguno pisa muretes, vecinos ni lindero.
import { P, C, ver, pon, atr, clase, nodo, barra, mezcla, acota, pulso, alFrente, deReversa, une, enRuta, TRAILER, llevaTrailer } from "./motor.js";

// Plano en unidades de la ventana (7 = 1 m). La nave mira al patio, que está abajo. Los racks van espalda con espalda y la columna queda en medio
const N = { x: 96, y: 44, w: 456, h: 244 }, S = N.y + N.h, PUERTAS = [262, 318, 374, 430, 486], MIA = 374;
const EJES = [1, 2, 3, 4, 5].map(i => N.x + i * 76), COLS = EJES.flatMap(x => [1, 2].map(j => [x, N.y + j * 81.3]));
const RACKS = EJES.flatMap(x => [x - 26, x + 9]), PASILLOS = [286, 362, 438];
const PARTES = [["andenes", "Andenes"], ["patio", "Patio de maniobras"], ["piso", "Piso de concreto"], ["oficinas", "Oficinas"]], ENCIENDE = [450, 850, 1230, 1600];
const LETREROS = [["patio", "Patio", "Cabe la maniobra", [572, 484], [600, 438]], ["andenes", "Andén", "La rampa baja", [430, 344], [566, 330]], ["piso", "Piso", "La caja queda al ras", [374, 226], [548, 196]], ["oficinas", "Oficinas", "Listas para tu equipo", [141, 242], [150, 128]]], T_LET = [2150, 2850, 3560, 4230];
const NOMBRES = [["Piso", 330, 92], ["Oficinas", 141, 190], ["Andenes", 556, 330], ["Patio", 246, 511], ["Estacionamiento", 106, 384]];
const maneja = () => { const A = alFrente([[[-190, 464], [318, 464]], [[318, 464], [404, 463], [470, 466], [516, 500]]], 0), R = deReversa(A.at(-1), [MIA, S]); return une(A, R); };
// el relevo: el tráiler de esta puerta sale por el carril de arriba y al rato llega otro por el de abajo
const RELEVO = 430, sale = () => alFrente([[[RELEVO, S + 106], [RELEVO, 450]], [[RELEVO, 450], [RELEVO, 490], [380, 496], [340, 496]], [[340, 496], [300, 496], [276, 450], [236, 450]], [[236, 450], [206, 450], [186, 440], [156, 440]], [[156, 440], [-190, 440]]], Math.PI / 2), llega = () => { const A = alFrente([[[-190, 464], [380, 464]], [[380, 464], [462, 463], [522, 465], [562, 498]]], 0); return une(A, deReversa(A.at(-1), [RELEVO, S], 90, 74, 80)); };

export const renta = {
  fin: 8300, otra: 6620, vive: true,
  camara: [[0, 1.084, 800, 510], [0, 1.331, 848, 538], [1760, 1.331, 731, 600], [5220, 1.001, 800, 510]],
  cubre: 1.075,
  alta: { camara: [[0, .722, 820, 530], [0, .794, 820, 530], [5220, .722, 820, 578.5]] },
  arma(mundo, alta) {
    const M = maneja(), IDA = sale(), VUELTA = llega();
    const v = nodo(`<div class="sv-ventana sv-r ${alta ? "sv-alta" : ""}">${barra("IMAX: Renta de naves")}
      <div class="sv-lienzo" aria-hidden="true">
        <svg class="sv-plano" viewBox="0 0 1000 564"><defs>
          <linearGradient id="svRampa" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#dc6803" stop-opacity="0"/><stop offset="1" stop-color="#dc6803" stop-opacity=".34"/></linearGradient>
          <clipPath id="svNave"><rect x="${N.x}" y="${N.y}" width="${N.w}" height="${N.h}"/></clipPath></defs>
          <g class="sv-todo">
            <g class="sv-area" data-a="patio"><path d="M206 ${S}h394v244H206z" class="sv-f-azul"/><path class="sv-junta" d="M206 337h394M206 386h394M206 435h394M206 484h394M255 ${S}v244M304 ${S}v244M353 ${S}v244M402 ${S}v244M451 ${S}v244M500 ${S}v244M549 ${S}v244"/></g>
            <path class="sv-camino" d="M-90 428H206M-90 476H206"/><path class="sv-eje" d="M-90 452H206"/>
            <g class="sv-cajones"><path d="M24 176h35M24 200h35M24 224h35M24 248h35M24 272h35M24 296h35M24 320h35"/></g>
            <g class="sv-coches">${[0, 1, 3, 4].map(i => `<rect x="27" y="${180 + i * 24}" width="30" height="16" rx="5"/>`).join("")}</g><g class="sv-area" data-a="piso"><rect x="${N.x}" y="${N.y}" width="${N.w}" height="${N.h}" class="sv-f-verde"/><path class="sv-junta v" d="${[1, 2, 3, 4, 5].map(i => `M${N.x + i * 76} ${N.y}v${N.h}`).join("")}M${N.x} 125.3h${N.w}M${N.x} 206.6h${N.w}"/></g>
            <g class="sv-racks" clip-path="url(#svNave)">${RACKS.map(x => `<g><rect x="${x}" y="62" width="17" height="112" rx="1.5"/><path d="M${x} 78h17M${x} 94h17M${x} 110h17M${x} 126h17M${x} 142h17M${x} 158h17"/></g>`).join("")}</g>
            <g class="sv-area" data-a="oficinas"><rect x="96" y="206.6" width="90" height="81.4" class="sv-f-morado"/><path class="sv-muro2" d="M96 206.6h90v81.4M126 206.6v36M156 206.6v36M96 242.6h90M141 242.6v14M141 274v14"/><path class="sv-muebles" d="M103 214h16v7h-16zM133 214h16v7h-16zM163 214h16v7h-16zM104 262h26v14h-26z"/></g>
            <g class="sv-area" data-a="andenes">${PUERTAS.map(x => `<path d="M${x - 14} ${S}h28v96h-28z" fill="url(#svRampa)"/><path class="sv-flecha" d="M${x - 6} 361l6-6 6 6M${x - 6} 347l6-6 6 6"/>`).join("")}</g>
            <path class="sv-rampa" d="${PUERTAS.map(x => `M${x - 14} ${S}v96M${x + 14} ${S}v96`).join("")}"/>
            <path class="sv-muro" pathLength="1" d="M${N.x} ${S}V${N.y}H${N.x + N.w}V${S}"/><path class="sv-muro" pathLength="1" d="M${N.x} ${S}${PUERTAS.map(x => `H${x - 14}M${x + 14} ${S}`).join("")}H${N.x + N.w}"/>
            <path class="sv-puertas" d="${PUERTAS.map(x => `M${x - 14} ${S}h28`).join("")}"/>
            <g class="sv-cols">${COLS.map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6"/>`).join("")}</g>
            <path class="sv-lindero" d="M24 428V20H612V544H24V476"/>
            <g class="sv-otros">${PUERTAS.filter(x => x !== MIA).map(() => TRAILER("tenue")).join("")}</g>${TRAILER("mio")}
            <g class="sv-montas">${[0, 1, 2].map(() => '<g class="sv-monta"><rect x="-6" y="-4.4" width="11" height="8.8" rx="2"/><path d="M5-2.6h8M5 2.6h8"/><rect class="sv-tarima" x="6" y="-4.6" width="9.2" height="9.2" rx="1"/></g>').join("")}</g>
            <path class="sv-union" d="${LETREROS.map(([, , , [x, y]], i) => (i ? "" : `M${x} ${y}`) + (i ? ` Q${(x + LETREROS[i - 1][3][0]) / 2 + (i % 2 ? 34 : -26)} ${(y + LETREROS[i - 1][3][1]) / 2} ${x} ${y}` : "")).join("")}" pathLength="3"/><circle class="sv-viaja" r="4.4"/>
            ${LETREROS.map(([a, , , [x, y]]) => `<g class="sv-nudo ${a}" transform="translate(${x} ${y})"><path class="sv-guia"/><circle r="${a === "patio" ? 13 : 9.5}"/></g>`).join("")}
          </g></svg>
        ${LETREROS.map(([a, k, n], i) => `<div class="sv-letrero ${a}" style="--n:${i}"><small>${k}</small><b>${n}</b></div>`).join("")}
        ${NOMBRES.map(([n]) => `<span class="sv-nombrecito">${n}</span>`).join("")}
        <div class="sv-ficha sv-recibes"><b>Lo que recibes</b><ul>${PARTES.map(([a, n]) => `<li class="${a}"><i></i>${n}</li>`).join("")}</ul></div>
        <div class="sv-ficha sv-panel"><b>Lista para operar</b><i class="sv-tache"></i><p>La nave ya está hecha. ${alta ? "Solo falta tu operación." : "Tú traes la operación y empiezas a trabajar."}</p><ul>${[alta ? "Andenes" : "Andenes en rampa", "Patio de maniobras", "Piso de concreto", "Oficinas", "Estacionamiento"].map(n => `<li>${n}<i></i></li>`).join("")}</ul></div>
      </div></div>`, mundo);
    const q = s => v.querySelector(s), Q = s => [...v.querySelectorAll(s)], todo = q(".sv-todo"), muro = Q(".sv-muro"), cols = Q(".sv-cols rect"), areas = Object.fromEntries(Q(".sv-area").map(g => [g.dataset.a, g])), racks = Q(".sv-racks > g"), mio = q(".sv-tr.mio"), otros = Q(".sv-otros > g"), montas = Q(".sv-monta"), let_ = Q(".sv-letrero"), nudos = Q(".sv-nudo"), guias = Q(".sv-guia"), union = q(".sv-union"), viaja = q(".sv-viaja"), nombres = Q(".sv-nombrecito"), rec = q(".sv-recibes"), rows = Q(".sv-recibes li"), panel = q(".sv-panel"), prow = Q(".sv-panel li"), finos = Q(".sv-camino, .sv-eje, .sv-cajones, .sv-lindero, .sv-rampa, .sv-puertas"), partida = q(".sv-muebles"), coches = Q(".sv-coches rect");
    const largo = union.getTotalLength(), sitios = alta ? [[398, 380], [447, 296], [366, 128], [40, 112]] : LETREROS.map(l => l[4]), CE = PUERTAS.filter(x => x !== MIA);
    const dy = t => alta ? mezcla(188, 4, P(t, 5220, 1300, C.camara)) : 0;                                       // en celular el plano baja para dar lugar a la ficha y al final sube
    const ruta = (g, t, i) => { const vuelta = 9000 + i * 1700, x = (t + i * 3100) % vuelta / vuelta, xr = PASILLOS[i], xp = PUERTAS[1 + i], pasos = [[xp, 272], [xp, 232 - i * 12], [xr, 232 - i * 12], [xr, 96 + i * 18]], tr = [.1, .32, .62, 1], ida = x < .5, u = ida ? x * 2 : 2 - x * 2; let k = 0; while (k < 2 && u > tr[k + 1]) k++; const de = k ? tr[k] : 0, a = acota((u - de) / (tr[k + 1] - de)), s = a * a * (3 - 2 * a), A = pasos[k], B = pasos[k + 1], ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI; atr(g, "transform", `translate(${mezcla(A[0], B[0], s).toFixed(1)} ${mezcla(A[1], B[1], s).toFixed(1)}) rotate(${ang.toFixed(1)})`); clase(g, "vacio", !ida); };
    return (t, vida) => {
      const y0 = dy(t); atr(todo, "transform", `translate(0 ${y0.toFixed(2)})`);
      const m = P(t, 60, 1000, C.camara); muro.forEach(e => pon(e, "strokeDashoffset", (1 - m).toFixed(4))); cols.forEach((e, i) => pon(e, "opacity", P(t, 420 + i * 34, 300).toFixed(2))); finos.forEach((e, i) => pon(e, "opacity", P(t, 260 + i * 70, 500).toFixed(2)));
      const saca = P(t, 5300, 900), baja = P(t, 1760, 500) * (1 - saca), luz = i => P(t, ENCIENDE[i], 420);
      PARTES.forEach(([a], i) => { pon(areas[a], "opacity", (luz(i) * mezcla(1, a === "piso" || a === "oficinas" ? .55 : .8, baja)).toFixed(3)); clase(rows[i], "va", t >= ENCIENDE[i]); }); pon(partida, "opacity", P(t, ENCIENDE[3] + 200, 400).toFixed(2));
      ver(rec, 1 - P(t, 1700, 380), 0);
      // el tráiler de esta historia: llega por la calle, se endereza y entra de reversa
      const av = t < 2800 ? M.corte * C.sale(acota((t - 1500) / 1300)) : M.corte + (M.total - M.corte) * C.camara(acota((t - 2800) / 1760)); llevaTrailer(mio, enRuta(M.P, av)); pon(mio, "opacity", P(t, 1500, 200).toFixed(2));
      // letreros unidos por una línea, uno tras otro
      const fuera = P(t, 5120, 320); LETREROS.forEach(([, , , [nx, ny]], i) => {
        const p = P(t, T_LET[i], 420) * (1 - fuera), e = let_[i], [x, y] = sitios[i], n = nudos[i]; ver(e, p, (1 - P(t, T_LET[i], 700, C.sale)) * 14); pon(e, "left", x + "px"); pon(e, "top", (y + y0).toFixed(1) + "px"); pon(n, "opacity", p.toFixed(3)); pon(n.lastElementChild, "scale", mezcla(.3, 1, P(t, T_LET[i], 600, C.sale)).toFixed(3));
        if (!e._w) { e._w = e.offsetWidth; atr(guias[i], "d", `M0 0L${acota(nx, x + 14, x + e._w - 14) - nx} ${acota(ny, y + 14, y + 54) - ny}`); }
      });
      const li = [0, 1, 2].reduce((s, i) => s + P(t, T_LET[i] + 260, T_LET[i + 1] - T_LET[i] - 120, C.camara), 0); pon(union, "strokeDashoffset", (3 - li).toFixed(3)); pon(union, "opacity", (P(t, T_LET[0] + 200, 200) * (1 - fuera)).toFixed(2)); const pv = union.getPointAtLength(largo * li / 3); atr(viaja, "transform", `translate(${pv.x.toFixed(1)} ${pv.y.toFixed(1)})`); pon(viaja, "opacity", li > .01 && li < 2.99 ? (1 - fuera).toFixed(2) : 0);
      // la nave trabajando
      coches.forEach((e, i) => { const p = P(t, 5700 + i * 110, 800, C.sale); pon(e, "opacity", p.toFixed(2)); pon(e, "translate", `${(26 * (1 - p)).toFixed(1)}px 0`); });
      racks.forEach((g, i) => { const p = P(t, 5360 + i * 60, 700, C.sale); pon(g, "opacity", p.toFixed(2)); pon(g, "transform", `scaleY(${p.toFixed(3)})`); });
      otros.forEach((g, i) => { const p = P(t, 5480 + i * 130, 1100, C.sale); let pose = [CE[i], S + 106 + mezcla(100, 0, p), Math.PI / 2, Math.PI / 2], o = P(t, 5480 + i * 130, 300);
        if (CE[i] === RELEVO && vida) { const c = vida % 15000; if (c < 7800) { pose = enRuta(IDA, (IDA.length - 1) * P(c, 1800, 4400, C.camara)); o = c < 6200 ? 1 : 0; } else pose = enRuta(VUELTA.P, c < 10600 ? VUELTA.corte * P(c, 8000, 2600, C.sale) : VUELTA.corte + (VUELTA.total - VUELTA.corte) * P(c, 10600, 2600, C.camara)); }
        llevaTrailer(g, pose); pon(g, "opacity", o.toFixed(2)); });
      montas.forEach((g, i) => { pon(g, "opacity", P(t, 6000 + i * 160, 400).toFixed(2)); if (t > 5900) ruta(g, t - 6000 + vida, i); });
      nombres.forEach((e, i) => { const [, x, y] = NOMBRES[i]; ver(e, P(t, 6060 + i * 90, 400), (1 - P(t, 6060 + i * 90, 700, C.sale)) * 10); pon(e, "left", x + "px"); pon(e, "top", (y + y0).toFixed(1) + "px"); });
      ver(panel, P(t, 6700, 500), (1 - P(t, 6700, 900, C.sale)) * 12); prow.forEach((e, i) => ver(e, P(t, 6950 + i * 110, 420), (1 - P(t, 6950 + i * 110, 700, C.sale)) * 8));
    };
  },
};
