// Escena 2 · Venta de naves: dos medidas cuentan y viajan a su lugar, se traza el predio, el cursor palomea las cinco cosas que se compran juntas y el lindero se cierra.
import { P, C, ver, pon, atr, dice, clase, nodo, barra, mezcla, acota, miles, PALOMITA, TRAILER } from "./motor.js";

// Predio de ejemplo en metros (u = unidades por metro). El de celular es menos alargado; los dos miden 7,200 m² y su nave 3,600
const PREDIOS = { ancha: { x: 52, y: 147, u: 4.573, w: 150, h: 48, nave: [14, 3, 100, 36], ofi: [14, 21, 10, 18], andenes: [8, 16.5, 25, 33.5], cajones: 6 }, alta: { x: 24, y: 134, u: 3.6, w: 120, h: 60, nave: [10, 3, 75, 48], ofi: [10, 31, 12, 20], andenes: [9, 19, 29, 39], cajones: 5, cordon: true } };
const COSAS = [["terreno", "Terreno", "7,200 m²"], ["accesos", "Accesos", "1 caseta"], ["patio", "Patio y andenes", "4 rampas"], ["nave", "Nave", "3,600 m²"], ["oficinas", "Oficinas", "2 niveles"]];
const TOCA = [5950, 6310, 6670, 7030, 7390], FIRMA = 7900, SUELTA = 8450, LLENA = [8980, 9360, 9740, 10120, 10500], FIN = 11000;
const cuenta = x => 1 - (1 - acota(x)) ** 2.8;

export const venta = {
  fin: FIN + 1300, otra: FIN,
  camara: [[0, 1.481, 782, 460], [1500, 1.164, 800, 540], [3450, 2.3, 990, 627], [SUELTA, 1.306, 800, 540], [FIN, 1.164, 800, 540]],
  cursor: [[0, 1190, 800], [5350, 1032, 536, 600], [TOCA[1] - 300, 1032, 570, 260], [TOCA[2] - 300, 1032, 604, 260], [TOCA[3] - 300, 1032, 638, 260], [TOCA[4] - 300, 1032, 672, 260], [FIRMA - 420, 1082, 722, 380]], cursorVe: [[5350, SUELTA - 60]], cursorTam: 1.1, toques: [...TOCA, FIRMA],
  alta: { cursorTam: 1, camara: [[0, 1.053, 800, 452], [1500, 1.061, 800, 540], [3450, 1.111, 800, 540], [SUELTA, 1.094, 800, 540], [FIN, 1.061, 800, 540]], cursor: [[0, 1010, 860], [5350, 930, 531, 600], [TOCA[1] - 300, 930, 564, 260], [TOCA[2] - 300, 930, 597, 260], [TOCA[3] - 300, 930, 630, 260], [TOCA[4] - 300, 930, 663, 260], [FIRMA - 420, 948, 710, 380]] },
  arma(mundo, alta) {
    const D = alta ? PREDIOS.alta : PREDIOS.ancha, X = m => +(D.x + m * D.u).toFixed(1), Y = m => +(D.y + m * D.u).toFixed(1), U = m => +(m * D.u).toFixed(1), [nx, ny, nw, nh] = D.nave, [ox, oy, ow, oh] = D.ofi, nd = nx + nw, calle = ny + nh;
    const dientes = Math.round(nw / 10), paso = nw / dientes, rect = (x, y, w, h, c = "") => `<rect x="${X(x)}" y="${Y(y)}" width="${U(w)}" height="${U(h)}" class="${c}"/>`;
    const v = nodo(`<div class="sv-ventana sv-v ${alta ? "sv-alta" : ""}">${barra("IMAX: Venta de naves")}<div class="sv-cont" aria-hidden="true">
      <svg class="sv-predio" viewBox="0 0 800 384"><defs><linearGradient id="svFirme" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dc6803" stop-opacity=".34"/><stop offset="1" stop-color="#dc6803" stop-opacity="0"/></linearGradient></defs>
        <g class="sv-parte terreno">${rect(0, 0, D.w, D.h, "sv-f-pasto")}<path class="sv-surcos" d="${Array.from({ length: Math.floor(D.h / 4) }, (_, i) => `M${X(0)} ${Y(4 * i + 2)}H${X(D.w)}`).join("")}"/></g>
        <g class="sv-parte accesos">${rect(0, calle, nd, D.h - calle, "sv-f-ambar")}<path class="sv-eje a" d="M${X(alta ? 60 : 52)} ${Y((calle + D.h) / 2)}H${X(nd)}"/><rect class="sv-caseta" x="${X(1.6)}" y="${Y(calle - 4.6)}" width="${U(3.4)}" height="${U(4)}" rx="1.5"/><path class="sv-pluma" d="M${X(5)} ${Y(calle - 1)}V${Y(D.h - .8)}"/></g>
        <g class="sv-parte patio">${rect(nd, 0, D.w - nd, D.h, "sv-f-azul")}<path class="sv-junta" d="${Array.from({ length: Math.floor(D.h / 8) }, (_, i) => `M${X(nd)} ${Y(8 * i + 8)}H${X(D.w)}`).join("")}M${X(nd + 9)} ${Y(0)}V${Y(D.h)}M${X(nd + 18)} ${Y(0)}V${Y(D.h)}M${X(nd + 27)} ${Y(0)}V${Y(D.h)}"/>${D.andenes.map(a => `<rect x="${X(nd)}" y="${Y(ny + a - 2)}" width="${U(14)}" height="${U(4)}" fill="url(#svFirme)"/>`).join("")}${D.andenes.map((a, i) => i === 1 || i === 2 ? `<g transform="translate(${X(nd + 15.3)} ${Y(ny + a)}) scale(${(D.u / 7).toFixed(3)})">${TRAILER(i === 1 ? "tenue" : "")}</g>` : "").join("")}</g>
        <g class="sv-parte nave">${rect(nx, ny, nw, nh, "sv-f-lamina")}${Array.from({ length: dientes }, (_, i) => rect(nx + i * paso, ny, 2.6, nh, "sv-f-vidrio")).join("")}<path class="sv-cumbre" d="${Array.from({ length: dientes - 1 }, (_, i) => `M${X(nx + paso + i * paso)} ${Y(ny)}V${Y(calle)}`).join("")}"/></g>
        <g class="sv-parte oficinas">${rect(ox, oy, ow, oh, "sv-f-morado")}<path class="sv-muro2" d="M${X(ox)} ${Y(oy + oh / 2)}H${X(ox + ow)}M${X(ox + ow / 2)} ${Y(oy)}V${Y(oy + oh)}"/></g>
        <g class="sv-trazo"><path d="M${X(nx)} ${Y(ny)}H${X(nd)}V${Y(calle)}H${X(nx)}Z"/><path d="M${X(ox)} ${Y(oy)}H${X(ox + ow)}V${Y(oy + oh)}"/><path d="M${X(nd)} ${Y(calle)}H${X(0)}M${X(nd)} ${Y(0)}V${Y(ny)}M${X(nd)} ${Y(calle)}V${Y(D.h)}"/><path class="fino" d="${D.andenes.map(a => `M${X(nd)} ${Y(ny + a - 2)}h${U(14)}M${X(nd)} ${Y(ny + a + 2)}h${U(14)}`).join("")}"/><path class="fino" d="${Array.from({ length: D.cajones }, (_, i) => D.cordon ? `M${X(0)} ${Y(5 + i * 6.4)}h${U(2.6)}` : `M${X(0)} ${Y(4 + i * 3)}h${U(6)}`).join("")}"/></g>
        <path class="sv-linde" pathLength="1" d="M${X(0)} ${Y(calle + 1)}V${Y(0)}H${X(D.w)}V${Y(D.h)}H${X(0)}V${Y(D.h - 1)}"/>${[[0, 0], [D.w, 0], [D.w, D.h], [0, D.h]].map(([a, b]) => `<g class="sv-mojon" transform="translate(${X(a)} ${Y(b)})"><rect x="-4.5" y="-4.5" width="9" height="9" rx="1.5"/></g>`).join("")}
      </svg>
      <small class="sv-g1 sv-gr">Terreno</small><b class="sv-num n1"><i>0</i> <u>m²</u></b><i class="sv-pelo"></i><small class="sv-g2 sv-gr">Nave</small><b class="sv-num n2">3,600 <u>m²</u></b><small class="sv-pie"><b>50 %</b> construido, en un plano de ejemplo</small>
      <small class="sv-st sv-s1"><i class="r azul"></i>Terreno</small><small class="sv-st sv-s2"><i class="r tinta"></i>Nave</small><span class="sv-st sv-s3"><b>0 de 5</b><small>A tu nombre</small></span>
      <small class="sv-ejemplo">Plano de ejemplo</small>
      ${COSAS.map(([k, n], i) => `<span class="sv-et ${k}"><b>${n}</b><small>${[`${D.w} × ${D.h} m`, "Caseta y reja", "4 rampas", `${nw} × ${nh} m`, "2 niveles"][i]}</small></span>`).join("")}
      <div class="sv-ficha sv-lista"><ul>${COSAS.map(([k, n, m]) => `<li><i>${PALOMITA}</i><span>${n}</span><b>${m}</b></li>`).join("")}</ul><span class="sv-boton"><i class="a">Ponerla a mi nombre</i><i class="b">${PALOMITA}A tu nombre</i></span></div><b class="sv-juntas"><small>Ejemplo</small>Se compran juntas</b>
    </div></div>`, mundo);
    const q = s => v.querySelector(s), Q = s => [...v.querySelectorAll(s)], n1 = q(".n1"), cifra = q(".n1 i"), n2 = q(".n2"), g1 = q(".sv-g1"), g2 = q(".sv-g2"), pelo = q(".sv-pelo"), pie = q(".sv-pie"), s1 = q(".sv-s1"), s2 = q(".sv-s2"), s3 = q(".sv-s3"), van = q(".sv-s3 b"), linde = q(".sv-linde"), moj = Q(".sv-mojon"), trazo = Q(".sv-trazo path"), partes = COSAS.map(([k]) => q(".sv-parte." + k)), ets = Q(".sv-et"), lista = q(".sv-lista"), rens = Q(".sv-lista li"), boton = q(".sv-boton"), juntas = q(".sv-juntas"), ejemplo = q(".sv-ejemplo"), svg = q(".sv-predio"), pasto = q(".sv-surcos");
    if (alta) atr(svg, "viewBox", "0 0 480 384");
    const chico = alta ? 25 / 58 : 34 / 96, B = alta ? { a: [30, 78], b: [250, 78], a2: [26, 46], b2: [180, 46] } : { a: [48, 76], b: [454, 76], a2: [48, 46], b2: [293, 46] };
    const sitioEt = alta ? [[24, 108], [66, 324], [342, 300], [165, 205], [110, 270]] : [[52, 118], [92, 336.5], [600, 325], [318, 228], [170, 268]];
    ets.forEach((e, i) => { e.style.left = sitioEt[i][0] + "px"; e.style.top = sitioEt[i][1] + "px"; });
    return t => {
      // las dos medidas cuentan en grande y luego viajan a su columna
      const abierto = P(t, 4850, 400) * (1 - P(t, SUELTA, 300)), fondo = mezcla(1, .2, abierto), cifras = alta ? 1 : mezcla(1, 0, P(t, 4250, 400) * (1 - P(t, SUELTA, 300)));
      const va = P(t, 1500, 900, C.camara), k = mezcla(1, chico, va), gr = 1 - P(t, 1500, 220); dice(cifra, miles(7200 * cuenta(t / 1200)));
      pon(n1, "transform", `translate(${mezcla(B.a[0], B.a2[0], va).toFixed(2)}px,${mezcla(B.a[1], B.a2[1], va).toFixed(2)}px) scale(${k.toFixed(4)})`); pon(n2, "transform", `translate(${mezcla(B.b[0], B.b2[0], va).toFixed(2)}px,${mezcla(B.b[1], B.b2[1], va).toFixed(2)}px) scale(${k.toFixed(4)})`); pon(n1, "opacity", cifras.toFixed(3)); pon(n2, "opacity", (P(t, 430, 420) * cifras).toFixed(3)); pon(n2, "color", `rgb(11 18 32 / ${mezcla(.55, 1, P(t, 1500, 500)).toFixed(3)})`);
      ver(g1, P(t, 90, 300) * gr); ver(g2, P(t, 430, 300) * gr); ver(pie, P(t, 620, 300) * gr); pon(pelo, "scale", `1 ${P(t, 200, 700, C.sale).toFixed(3)}`); pon(pelo, "opacity", gr.toFixed(2)); ver(s1, P(t, 2280, 400) * cifras); ver(s2, P(t, 2340, 400) * cifras); ver(s3, P(t, 2420, 400) * cifras); ver(ejemplo, P(t, 2500, 400) * (1 - P(t, 3300, 300) + P(t, SUELTA + 500, 400)));
      // el predio se traza en línea
      const cerrado = P(t, FIN - 200, 500); pon(linde, "strokeDashoffset", (1 - P(t, 1950, 1100, C.camara)).toFixed(4)); pon(linde, "stroke", cerrado > 0 ? `color-mix(in srgb, var(--bien-tinta) ${(cerrado * 100).toFixed(0)}%, var(--tinta))` : "var(--tinta)"); moj.forEach((e, i) => { pon(e.firstChild, "scale", (P(t, 2050 + i * 260, 500, C.sale) * (1 + .5 * Math.sin(cerrado * Math.PI))).toFixed(3)); pon(e, "fill", cerrado > .5 ? "var(--bien-tinta)" : "var(--tinta)"); }); trazo.forEach((e, i) => pon(e, "opacity", P(t, 2300 + i * 130, 500).toFixed(2))); pon(svg, "opacity", fondo.toFixed(3));
      // se palomean las cinco
      ver(juntas, P(t, 4250, 400) * (1 - P(t, SUELTA, 250)), false); ver(lista, abierto, false); pon(lista, "scale", mezcla(.94, 1, P(t, 4850, 450, C.sale)).toFixed(4));
      rens.forEach((e, i) => { const p = P(t, 4980 + i * 90, 300); pon(e, "opacity", p.toFixed(3)); pon(e, "translate", `0 ${((1 - P(t, 4980 + i * 90, 500, C.sale)) * 12).toFixed(2)}px`); const s = t >= TOCA[i], ho = t > TOCA[i] - 180 && t < (TOCA[i + 1] ?? FIRMA) - 180; clase(e, "va", s); clase(e, "aqui", ho); }); pon(boton, "opacity", P(t, 5420, 300).toFixed(2)); clase(boton, "va", t >= FIRMA + 40); pon(boton, "scale", t > FIRMA - 60 && t < FIRMA + 110 ? .97 : 1);
      // en el plano se llenan una por una
      let n = 0; partes.forEach((e, i) => { const luz = P(t, TOCA[i], 300) * .55 * (1 - P(t, SUELTA, 300)), p = P(t, LLENA[i], 520); pon(e, "opacity", Math.max(luz, p).toFixed(3)); ver(ets[i], P(t, LLENA[i] + 60, 350), (1 - P(t, LLENA[i] + 60, 600, C.sale)) * 8); if (t >= LLENA[i]) n++; }); dice(van, n + " de 5"); clase(s3, "ya", n === 5);
    };
  },
};
