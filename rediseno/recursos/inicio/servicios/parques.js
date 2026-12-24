// Escena 4 · Parques industriales: un mosaico de planos se desliza, el cursor abre el trazo del parque y el modelo gira mientras se dibujan sus partes.
import { P, C, ver, pon, dice, clase, nodo, barra, mezcla, acota } from "./motor.js";
import { dibujaParque } from "./parque3d.js";

const T = { toca: 2417, abre: 2800, partes: [4150, 5250, 6350, 7450, 8450], datos: 9750, fin: 11070 }, PARTES = [["calle", "Calle"], ["lotes", "Lotes"], ["redes", "Redes"], ["caseta", "Caseta"], ["naves", "Naves"]];
const A = "#026dcc", B = "#cfe1f4", D = "#e6e8ec", TI = "#0b1220", ln = (d, c = A, w = 3, x = "") => `<path d="${d}" stroke="${c}" stroke-width="${w}" ${x}/>`, rc = (x, y, w, h, f = B, r = 5, x2 = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`, ci = (x, y, r, f = A) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const MINI = {
  "Topografía": R(6, i => ln(`M-10 ${40 + i * 27}C80 ${4 + i * 25} 150 ${78 + i * 20} 240 ${44 + i * 25}S360 ${20 + i * 30} 400 ${52 + i * 26}`, i === 2 ? A : B, i === 2 ? 4 : 3)) + ci(150, 96, 7) + ci(286, 88, 7, TI),
  "Lotes": R(8, i => rc(24 + (i % 4) * 85, 22 + (i > 3 ? 78 : 0), 74, 66, i === 1 || i === 6 ? A : i % 3 ? "#eaf2fb" : B, 7)) + rc(24, 91, 329, 6, D, 3),
  "Calle principal": ln("M20 142H360", TI, 4) + rc(108, 128, 164, 14, B, 2) + rc(20, 134, 74, 8, D, 2) + rc(286, 134, 74, 8, D, 2) + ln("M190 128v-8M150 135h18M212 135h18", A, 4) + R(2, i => ln(`M${64 + i * 252} 134V52h${i ? -26 : 26}`, A, 4) + ci(i ? 290 : 90, 54, 6)) + R(2, i => ci(34 + i * 312, 100, 21, "#c9e2d5") + ln(`M${34 + i * 312} 134v-26`, "#2a6253", 4)),
  "Redes": [["#026dcc", 34], ["#159687", 74], ["#7d5ef8", 114], ["#dc6803", 154]].map(([c, y], i) => ln(`M20 ${y}H${200 + i * 20}q18 0 18 -${14}V${y - 14 > 24 ? y - 14 : 26}H360`, c, 4) + ci(80 + i * 44, y, 8, c)).join(""),
  "Nave tipo": ln("M32 146V78l62-26v26l62-26v26l62-26v26l62-26v26l62-26v94z", TI, 3.5, 'fill="#fff"') + rc(32, 132, 310, 14, "#dcb79f", 0) + R(4, i => rc(62 + i * 70, 98, 36, 34, i === 2 ? A : B, 2)),
  "Caseta": ln("M20 146H360", TI, 4) + rc(60, 54, 262, 14, A, 4) + ln("M84 68v78M298 68v78", TI, 4) + rc(166, 88, 50, 58, B, 3) + ln("M226 118h66M156 118L96 92", "#b4232a", 5),
  "Energía": ln("M24 94H96M130 94h40M210 94h54M264 94V48h72M264 94v46h72", A, 4) + ci(106, 94, 17, "#fff") + ln("M106 77a17 17 0 1 0 .1 0M122 77a17 17 0 1 0 .1 0", A, 4) + rc(170, 76, 40, 36, B, 5) + rc(336, 36, 26, 24, A, 4) + rc(336, 128, 26, 24, B, 4),
  "Áreas verdes": R(11, i => ci(38 + (i * 79) % 322, 38 + (i * 53) % 118, 15 + (i * 7) % 13, i % 3 ? "#d3e8dc" : "#8fc1a4")) + ln("M-6 112C90 60 210 176 392 92", D, 14),
  "Programa de obra": R(6, i => rc(20, 24 + i * 25, 62, 9, D, 4) + rc(98 + i * 40, 22 + i * 25, 74 + (i * 31) % 46, 13, i === 3 ? A : B, 6)) + ln("M236 12v164", TI, 2, 'stroke-dasharray="5 6"'),
  "Drenaje": R(3, i => ln(`M24 ${46 + i * 46}H336l-12-9M336 ${46 + i * 46}l-12 9`, i === 1 ? A : B, 4)) + R(4, i => ci(72 + i * 74, 92, 9, "#fff") + ln(`M${72 + i * 74} 83a9 9 0 1 0 .1 0`, TI, 3)),
  "Alumbrado": R(4, i => ln(`M${56 + i * 90} 150V58`, TI, 4) + `<path d="M${56 + i * 90} 58l-32 92h64z" fill="${i === 2 ? "#f3e9cb" : "#eaf2fb"}"/>` + ci(56 + i * 90, 54, 8, i === 2 ? "#dc9a1a" : A)) + ln("M14 150H366", D, 4),
  "Barda": ln("M14 146H366", TI, 4) + R(7, i => rc(22 + i * 49, 74, 42, 72, i % 2 ? "#eaf2fb" : B, 2)) + ln("M22 66h336M22 58h336", A, 2.5),
};
const MUESTRA = { terreno: 1, calle: 1, lotes: 1, redes: 0, caseta: 1, naves: 1 };
const FILAS = [["Barda", "Calle principal", "Redes", "Nave tipo", "Energía", "Lotes"], ["Alumbrado", "Lotes", "", "Áreas verdes", "Caseta", "Topografía"], ["Drenaje", "Nave tipo", "Programa de obra", "Topografía", "Caseta", "Redes"]], ICONOS = ["M4 19V9.5l5-2.4v2.4l5-2.4v2.4l6-2.8V19z", "M12 20.5s6.5-6 6.5-10.6a6.5 6.5 0 0 0-13 0c0 4.6 6.5 10.6 6.5 10.6zM12 12a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z", "M8 20L10 4M16 20L14 4M12 6.5v2M12 11v2.5M12 16.5V19", "M6 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 20.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 7.2l4 9.4M17 7.2l-4 9.4M8 5.5h8", "M5 5h5.5v5.5H5zM13.5 5H19v5.5h-5.5zM5 13.5h5.5V19H5zM13.5 13.5H19V19h-5.5z", "M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zM12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18"];

export const parques = {
  fin: T.fin, otra: T.fin, vive: true,
  camara: [[0, .457, 729, 375], [1250, .621, 750, 415, 950]],
  cursorTam: 1.87, cursor: [[0, 1281, 738], [1300, 887, 518, 1000]], cursorVe: [[1220, T.abre + 40]], toques: [T.toca],
  alta: { camara: [[0, .547, 367, 467], [1250, .69, 380, 480, 950]], cursor: [[0, 690, 760], [1300, 470, 520, 1000]] },
  arma(mundo, alta) {
    const W = alta ? 760 : 1500, H = alta ? 850 : 830, LADO = alta ? 100 : 116, AW = W - LADO, AH = H - 223, MIA = alta ? [120, 165, 400, 244] : [497, 159, 400, 244], x0 = alta ? -300 : 77, F = Math.min(1.6, Math.max(1, (devicePixelRatio || 1) * .55));
    const v = nodo(`<div class="sv-ventana sv-q ${alta ? "sv-alta" : ""}" style="width:${W}px;height:${H}px">${barra("IMAX: Parques industriales")}
      <div class="sv-q-lado" aria-hidden="true">${ICONOS.map((d, i) => `<i class="${i === 4 ? "va" : ""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></i>`).join("")}</div>
      <div class="sv-q-tit" aria-hidden="true"><b class="a">Planos</b><b class="b">Trazo del parque</b></div>
      <div class="sv-q-area" aria-hidden="true">${FILAS.map((f, r) => `<div class="sv-fila" style="top:${-105 + r * 264 + (alta ? 6 : 0)}px">${f.map((n, i) => n ? `<div class="sv-mini" style="left:${(i - 1) * 420 + x0 + (r - 1) * -46}px"><svg viewBox="0 0 380 188" fill="none" stroke-linecap="round" stroke-linejoin="round">${MINI[n]}</svg><b>${n}</b></div>` : "").join("")}</div>`).join("")}
        <div class="sv-mini mia"><div class="sv-lona"><canvas></canvas></div><b>Trazo del parque</b>
          <div class="sv-ficha sv-capas"><ul>${PARTES.map(([k, n]) => `<li class="${k}"><i></i>${n}</li>`).join("")}</ul><div class="sv-datos"><p>Lotes con servicios<b>8</b></p><p>Acceso controlado<b>1</b></p></div></div>
          <svg class="sv-lleva"><path/></svg><span class="sv-aqui"></span><small class="sv-ej">Plano de ejemplo</small></div></div></div>`, mundo);
    const q = s => v.querySelector(s), Q = s => [...v.querySelectorAll(s)], filas = Q(".sv-fila"), mia = q(".mia"), lona = q(".sv-lona"), cv = q(".sv-lona canvas"), g = cv.getContext("2d"), nom = q(".mia > b"), ta = q(".sv-q-tit .a"), tb = q(".sv-q-tit .b"), capas = q(".sv-capas"), lis = Q(".sv-capas li"), datos = q(".sv-datos"), lleva = q(".sv-lleva path"), aqui = q(".sv-aqui"), ej = q(".mia .sv-ej"), area = q(".sv-q-area");
    cv.width = AW * F; cv.height = AH * F; cv.style.cssText = `width:${AW}px;height:${AH}px`; const cx = alta ? 326 : 932, cy = alta ? 206 : 298, S = alta ? 1.1 : 1.61, OFF = { calle: [-40, 150], lotes: [150, 120], redes: [-60, 190], caseta: [-70, 130], naves: [60, 210] }, OFA = { calle: [-40, 120], lotes: [60, 120], redes: [0, 130], caseta: [40, 120], naves: [20, 150] };
    return (t, vida) => {
      const llega = P(t, -260, 1750, C.sale); filas.forEach((f, i) => pon(f, "transform", `translateX(${((1 - llega) * (i === 1 ? -760 : 620)).toFixed(1)}px)`));
      const ab = P(t, T.abre, 850, C.abre), tit = P(t, T.abre + 60, 150); pon(ta, "opacity", (1 - tit).toFixed(2)); pon(tb, "opacity", tit.toFixed(2)); clase(mia, "toca", t >= T.toca); clase(area, "abierta", ab >= 1);
      const mx = MIA[0] + (1 - llega) * -760, c = [mezcla(mx, 0, ab), mezcla(MIA[1], 0, ab), mezcla(MIA[2], AW, ab), mezcla(MIA[3], AH, ab)]; ["left", "top", "width", "height"].forEach((k, i) => pon(mia, k, c[i].toFixed(1) + "px")); pon(mia, "borderRadius", mezcla(18, 0, ab).toFixed(1) + "px");
      const m = 10 * (1 - ab), lw = c[2] - 2 * m, lh = c[3] - 2 * m - 36 * (1 - ab); ["left", "top"].forEach(k => pon(lona, k, m.toFixed(1) + "px")); pon(lona, "width", lw.toFixed(1) + "px"); pon(lona, "height", lh.toFixed(1) + "px"); const k = mezcla(alta ? .52 : .44, 1, ab); pon(cv, "transform", `translate(${(lw / 2 - mezcla(cx, AW / 2, ab) * k).toFixed(1)}px,${(lh / 2 - mezcla(cy, AH / 2, ab) * k).toFixed(1)}px) scale(${k.toFixed(4)})`); pon(nom, "opacity", (1 - P(t, T.abre, 200)).toFixed(2));
      // el modelo
      const p = T.partes, e = { terreno: 1, calle: P(t, p[0] - 500, 1500, C.recta), lotes: P(t, p[1] - 150, 1200, C.recta), redes: P(t, p[2] - 150, 1500, C.recta), caseta: P(t, p[3] - 100, 900, C.recta), naves: P(t, p[4] - 100, 1700, C.recta) }, luz = Object.fromEntries(PARTES.map(([n], i) => [n, P(t, p[i], 260) * (1 - (p[i + 1] ? P(t, p[i + 1] - 60, 260) : P(t, T.datos + 500, 500)))])), cam = P(t, T.abre + 80, 380);
      const giro = mezcla(-1.02, -.4, P(t, T.abre, 8600, C.camara)) + .11 * Math.sin(vida * .00016), v3 = cam >= 1 ? e : Object.fromEntries(Object.keys(e).map(n => [n, mezcla(MUESTRA[n], e[n], cam)])); g.setTransform(F, 0, 0, F, 0, 0); const punto = dibujaParque(g, { w: AW, h: AH, cx, cy, S, giro, e: v3, luz, t: t + vida });
      // la lista y su letrero
      const act = t < p[0] ? -1 : p.filter(x => t >= x).length - 1; ver(capas, P(t, T.abre + 520, 400), (1 - P(t, T.abre + 520, 700, C.sale)) * 18); lis.forEach((li, i) => { clase(li, "va", i <= act); clase(li, "aqui", i === act); });
      const da = P(t, T.datos, 550, C.sale); pon(datos, "height", (da * (alta ? 104 : 132)).toFixed(1) + "px"); pon(datos, "marginTop", (da * (alta ? 10 : 14)).toFixed(1) + "px"); pon(datos, "opacity", P(t, T.datos + 80, 300).toFixed(2)); clase(datos, "ya", t >= T.fin - 60); ver(ej, P(t, T.abre + 700, 400), false);
      if (act < 0) { ver(aqui, 0, false); pon(lleva, "opacity", 0); return; } const kk = PARTES[act][0], [ax, ay] = punto(kk), [ox, oy] = (alta ? OFA : OFF)[kk], o = P(t, p[act] + 120, 300) * (act < 4 ? 1 - P(t, p[act + 1] - 160, 160) : 1); dice(aqui, PARTES[act][1]); const bx = acota(ax + ox, alta ? 80 : 590, AW - 90), by = Math.min(ay + oy, alta ? 372 - 62 * da : 556); ver(aqui, o, false); pon(aqui, "left", bx.toFixed(1) + "px"); pon(aqui, "top", by.toFixed(1) + "px"); pon(lleva, "opacity", o.toFixed(2)); const d = `M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${(by - 24).toFixed(1)}`; if (lleva._d !== d) { lleva._d = d; lleva.setAttribute("d", d); }
    };
  },
};
