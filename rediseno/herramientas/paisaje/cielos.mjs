// Dónde empieza el cielo en las fotos de la portada: para la estela del cursor, las nubes vivas y el lugar de la frase. (Antes, cielos.py.)
// uso: node cielos.mjs <ancha> <ancha sin obra> <horizonte> <alta> <alta sin obra> <horizonte> <sale.json>
// horizonte: a qué altura quedan las lomas, de 0 a 1, cuando la frase está completa. «sin obra»: la misma toma con ARMADO=-1, para saber qué tapan la grúa y las piezas que están en el aire.
import fs from "node:fs";
import sharp from "sharp";
const N = 320, ALTO = 600, lee = async f => { let e = f; if (f.endsWith(".ppm")) { const b = fs.readFileSync(f), c = b.subarray(0, 40).toString("latin1").match(/^P6\s+(\d+)\s+(\d+)\s+255\s/); e = null; return { W: +c[1], H: +c[2], px: await sharp(b.subarray(c[0].length), { raw: { width: +c[1], height: +c[2], channels: 3 } }).resize(N * 3, ALTO, { fit: "fill", kernel: "lanczos3" }).raw().toBuffer() }; } const m = await sharp(e).metadata(); return { W: m.width, H: m.height, px: await sharp(e).removeAlpha().resize(N * 3, ALTO, { fit: "fill", kernel: "lanczos3" }).raw().toBuffer() }; };
async function mide(con, sin, horizonte) {
  const a = await lee(con), b = await lee(sin), W = N * 3, cielo = (p, i) => p[i + 2] > 100 && p[i + 2] > p[i] + 40 && p[i + 2] > p[i + 1] + 14, perfil = [], cosas = [];
  for (let k = 0; k < N; k++) { let m = 1, q = 1; for (let x = k * 3; x < k * 3 + 3; x++) {
    let y = ALTO - 1, s = 0; while (y > 0 && s < 5) { s = cielo(b.px, (y * W + x) * 3) ? s + 1 : 0; y--; } const h = (y + s + 1) / ALTO; m = Math.min(m, h);
    let c = 0; while (c < h * ALTO) { const i = (c * W + x) * 3; if (Math.abs(a.px[i] - b.px[i]) + Math.abs(a.px[i + 1] - b.px[i + 1]) + Math.abs(a.px[i + 2] - b.px[i + 2]) > 36) break; c++; } q = Math.min(q, h, c / ALTO); } perfil.push(+m.toFixed(4)); cosas.push(+q.toFixed(4)); }
  return { ancho: a.W, alto: a.H, horizonte: +horizonte, perfil, cosas }; }
const [, , a, b, c, d, e, f, sale] = process.argv; fs.writeFileSync(sale, JSON.stringify({ ancho: await mide(a, b, c), alto: await mide(d, e, f) }) + "\n");
