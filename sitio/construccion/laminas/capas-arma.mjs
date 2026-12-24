// Escribe sitio/construccion/capas.html con el lugar exacto de cada capa, a partir de lo horneado: node sitio/construccion/laminas/capas-arma.mjs   (correr después de hornear «capas»)
import { readFileSync, writeFileSync } from "node:fs"; import path from "node:path"; import { ORDEN, JUNTA, LEJOS, X, D, H, S } from "./capas-modelo.js"; const aqui = path.dirname(new URL(import.meta.url).pathname), lee = (n) => JSON.parse(readFileSync(path.join(aqui, n + ".json"), "utf8")), C = lee("capas"), M = lee("capas-m");
const pos = (J, [x, y, z]) => [J.A[0] * x + J.A[1] * y + J.A[2] * z + J.A[3], J.A[4] * x + J.A[5] * y + J.A[6] * z + J.A[7]], n2 = (v) => +v.toFixed(2), mas = (a, b) => a.map((v, i) => v + b[i]), viaje = (J, k) => { const a = pos(J, JUNTA[k]), b = pos(J, LEJOS[k]); return [n2((b[0] - a[0]) / J.w * 100), n2((b[1] - a[1]) / J.w * 100)]; };
const lugar = (J, k) => { const m = J.moviles[k], [a, b] = pos(J, JUNTA[k]); return [n2((a - m.ax) / J.w * 100), n2((b - m.ay) / J.h * 100), n2(m.w / J.w * 100)]; }, mm = (l) => [Math.min(...l), Math.max(...l)];
const capa = (k, i) => { const [l, t, w] = lugar(C, k), [lm, tm, wm] = lugar(M, k), [dx, dy] = viaje(C, k), [dxm, dym] = viaje(M, k), m = C.moviles[k], q = M.moviles[k]; return `    <picture class="cn-capa" style="--i:${i};--l:${l}%;--t:${t}%;--w:${w}%;--dx:${dx}cqw;--dy:${dy}cqw;--lm:${lm}%;--tm:${tm}%;--wm:${wm}%;--dxm:${dxm}cqw;--dym:${dym}cqw"><source media="(max-width: 860px)" srcset="/sitio/construccion/laminas/capas-m-${k}.webp" width="${Math.round(q.w)}" height="${Math.round(q.h)}"><img src="/sitio/construccion/laminas/capas-${k}.webp" width="${Math.round(m.w)}" height="${Math.round(m.h)}" alt="" decoding="async"></picture>`; };
const pts = (J, l) => l.map((p) => pos(J, p).map(n2).join(",")).join(" "), svg = (J, c, dentro, extra = "") => `<svg class="${c}" viewBox="0 0 ${J.w} ${J.h}"${extra}>${dentro}</svg>`, dos = (f) => f(C, "cn-c") + f(M, "cn-m");
// la hoja translúcida que carga las instalaciones, para que no se confundan con la estructura
const velo = dos((J, q) => { const [dx, dy] = viaje(J, "red"), z = JUNTA.red[2] + H - .9; return svg(J, `cn-capa cn-velo ${q}`, `<polygon points="${pts(J, [[0, 0, z], [X, 0, z], [X, D, z], [0, D, z]])}"/>`, ` style="--l:0%;--t:0%;--w:100%;--lm:0%;--tm:0%;--wm:100%;--dx:${dx}cqw;--dy:${dy}cqw;--dxm:${dx}cqw;--dym:${dy}cqw"`); });
// guías a plomo entre las esquinas, y rótulos en columna a la derecha
const guias = dos((J, q) => svg(J, `cn-guias ${q}`, [[0, 0], [X, 0], [X, D], [0, D]].map(([x, y]) => { const a = pos(J, [x, y, -.4]), b = pos(J, [x, y, LEJOS.cubierta[2] + H]); return `<line x1="${n2(a[0])}" y1="${n2(a[1])}" x2="${n2(b[0])}" y2="${n2(b[1])}"/>`; }).join("")));
const R = [["Cubierta", [X, 0, LEJOS.cubierta[2] + H]], ["Instalaciones", [X - .6, .6, LEJOS.red[2] + H - .5]], ["Estructura", [X, 0, LEJOS.estructura[2] + H]], ["Muros", [X, LEJOS.frente[1], LEJOS.frente[2] + 6.4]], ["Firme", [X - 1, 5, LEJOS.firme[2] + .1]], ["Cimentación", [X, 0, -2]], ["Oficinas", mas([9.4, -6, 3.4], LEJOS.oficinas)]];
const col = (J, aire, min) => { const p = R.map(([n, q]) => [n, ...pos(J, q)]), cx = mm(p.map((q) => q[1]))[1] + aire; let y0 = -1e9; return { cx, l: p.map(([n, x, y]) => { const v = Math.max(y, y0 + min); y0 = v; return { n, x, y, v }; }) }; }, KC = col(C, 8, 30), KM = col(M, 10, 21);
const rayas = dos((J, q) => { const K = q === "cn-c" ? KC : KM; return svg(J, `cn-rayas ${q}`, K.l.map((r, i) => `<g style="--i:${i}"><circle cx="${n2(r.x)}" cy="${n2(r.y)}" r="${q === "cn-c" ? 3.2 : 2.2}"/><polyline points="${n2(r.x)},${n2(r.y)} ${n2(K.cx - (Math.abs(r.v - r.y) > 1 ? 8 : 0))},${n2(r.v)} ${n2(K.cx)},${n2(r.v)}"/></g>`).join("")); });
const rot = R.map(([n], i) => `<span class="cn-rotulo" style="--i:${i};--x:${n2((KC.cx + 8) / C.w * 100)}%;--y:${n2(KC.l[i].v / C.h * 100)}%;--xm:${n2((KM.cx + 4) / M.w * 100)}%;--ym:${n2(KM.l[i].v / M.h * 100)}%">${n}</span>`).join("");
const pone = (k, i) => (k === "red" ? "    " + velo + "\n" : "") + capa(k, i);
writeFileSync(path.join(aqui, "../capas.html"), `<!-- Lo escribe laminas/capas-arma.mjs: no editar a mano -->
{{lamina construccion/laminas/capas alt="Una nave industrial separada en sus capas, de abajo hacia arriba: cimentación, firme, estructura con columnas y armaduras, muros con andenes, oficinas, instalaciones y cubierta de diente de sierra" etiqueta clase="cn-nave" dura="1050"}}
  <div class="cn-capas" aria-hidden="true">
    ${guias}
${ORDEN.map(pone).join("\n")}
    ${rayas}
    ${rot}
  </div>
  <button class="cn-mueve" type="button">Juntar la nave</button>
{{/lamina}}
`); console.log("capas.html listo ·", KC.l.map((r) => `${r.n} ${r.v.toFixed(0)}`).join(" · "));
