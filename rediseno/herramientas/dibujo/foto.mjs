// node foto.mjs <dibujo.ppm> <sale.webp|jpg> <calidad> [ancho] [alto y recorte de arriba, de 0 a 1]   del dibujo en crudo a la imagen del sitio
import fs from "node:fs";
import sharp from "sharp";
const [, , de, a, q = 78, w, h, y = .5] = process.argv, b = fs.readFileSync(de), c = b.subarray(0, 40).toString("latin1").match(/^P6\s+(\d+)\s+(\d+)\s+255\s/), W = +c[1], H = +c[2];
let i = sharp(b.subarray(c[0].length), { raw: { width: W, height: H, channels: 3 } });
if (h) { const alto = Math.round(W * h / w); i = i.extract({ left: 0, top: Math.round((H - alto) * y), width: W, height: alto }); }
if (w) i = i.resize(+w, h ? +h : null, { kernel: "lanczos3" });
const o = await (a.endsWith(".jpg") ? i.jpeg({ quality: +q, mozjpeg: true }) : i.webp({ quality: +q, effort: 6, smartSubsample: true })).toFile(a);
console.log(a.split("/").pop(), o.width, o.height, Math.round(o.size / 1024) + " KB");
