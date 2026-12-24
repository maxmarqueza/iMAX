// El pie de todas las páginas: un parque industrial de frente, casi a ras de suelo, parado en su línea de terreno. Es del coordinador
import * as p from "../laminas/piezas.js";
const nave = (M, x0, y0, x1, y1, H, { techo = "sierra", dientes, andenes = [], ofi, logo } = {}) => {
  for (const x of andenes) p.anden(M, x, y0); p.muro(M, "x", y0, x0, x1, H, { cols: Math.round((x1 - x0) / 9) }); p.muro(M, "y", x0, y0, y1, H, { cols: Math.round((y1 - y0) / 9) }); p.muro(M, "y", x1, y0, y1, H, { v: -1 }); p.muro(M, "x", y1, x0, x1, H, { v: -1 });
  if (techo === "sierra") p.sierra(M, x0, y0, x1, y1, H, { dientes: dientes || Math.round((x1 - x0) / 9) }); else p.dosAguas(M, x0, y0, x1, y1, H);
  if (andenes.length) p.marquesina(M, andenes[0] - 4, andenes.at(-1) + 4, y0, { tirantes: andenes.length }); if (ofi) p.oficinas(M, ofi[0], y0 - 6, ofi[1], y0 + 2); if (logo) p.simbolo(M, "i", x0, (y0 + y1) / 2, H * .62, H * .42);
};
export default {
  tam: [1800, 128], camara: { giro: 0, alto: 1.6, metros: 356, mira: [148, 0, 11.4] }, celular: { tam: [430, 84], camara: { metros: 158, mira: [66, 0, 13.6] } }, ajustes: { suelo: false, sol: { giro: 218, alto: 38 } },
  dibuja(M) {
    nave(M, 0, 0, 72, 38, 9.5, { andenes: [24, 32, 40, 48], ofi: [-3, 12], logo: 1 }); nave(M, 92, 8, 146, 44, 8.6, { techo: "aguas", andenes: [112, 120, 128], ofi: [94, 106] }); nave(M, 168, 0, 258, 42, 10, { andenes: [192, 200, 208, 216, 224], ofi: [170, 186] }); nave(M, 280, 10, 330, 46, 8.6, { techo: "aguas", andenes: [300, 308] });
    p.atracado(M, 24, 0); p.atracado(M, 40, 0, { tinta: .1, logo: false }); p.atracado(M, 120, 8); p.atracado(M, 200, 0, { tinta: .1 }); p.atracado(M, 216, 0); p.atracado(M, 308, 10);
    for (let i = 0; i < 40; i++) p.arbol(M, -36 + i * 9.7 + (i % 3) * 1.6, 60 + (i % 4) * 5, { h: 9 + (i * 7 % 5) * 1.1, s: i + 1 }); for (const [x, y, h, k] of [[-27, 4, 8, 1], [-15, 10, 6.4, 2], [80, 4, 7.6, 3], [86, 12, 6, 4], [153, 6, 7, 5], [161, 10, 8.4, 6], [265, 5, 8, 7], [273, 12, 6.4, 8], [337, 6, 7.4, 9]]) p.arbol(M, x, y, { h, s: k + 60 });
    for (let i = 0; i < 9; i++) p.luminaria(M, 16 + 38 * i, -26, { giro: i % 2 ? 0 : 180, h: 9 }); for (let i = 0; i < 4; i++) p.auto(M, 60 + 3 * i, -8, 0, { tinta: [.05, .8, .3, .06][i] }); p.trailer(M, 142, -22, -90, { tinta: .82 }); p.persona(M, 17, -9, 40); p.persona(M, 18.4, -9.4, 220);
    M.hilo([-60, -28, -.1], [360, -28, -.1], { g: 1.2, t: 1 });
  },
};
