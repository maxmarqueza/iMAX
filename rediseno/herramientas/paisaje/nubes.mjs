// Las nubes de la portada se dibujan en vivo (paginas/inicio/cielo.js). De aquí salen las dos cosas que las llevan quietas:
//   recursos/paisajes/inicio-nubes(.alto).webp  solo las nubes, para cuando el navegador no puede dibujarlas
//   recursos/compartir/paisajes-inicio.jpg      la imagen que sale al compartir la página de inicio
// uso: node nubes.mjs   (después de cambiar la foto fija, nubes.js o cielo.js)
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import sharp from "sharp";
const R = path.resolve(import.meta.dirname, "../.."), { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || "playwright"), lee = f => fs.readFileSync(path.join(R, f));
const DE = { "/cielo.js": "paginas/inicio/cielo.js", "/nubes.js": "paginas/inicio/nubes.js", "/camara.json": "paginas/inicio/camara.json", "/ancho.webp": "recursos/paisajes/inicio.webp", "/alto.webp": "recursos/paisajes/inicio-alto.webp" }, TIPO = { js: "text/javascript", json: "application/json", webp: "image/webp" };
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal", "--enable-gpu"] });
async function saca(cual, w, h) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 }); p.on("pageerror", e => console.error(e.message)); await p.route("http://nubes.local/**", r => { const u = new URL(r.request().url()).pathname; return DE[u] ? r.fulfill({ contentType: TIPO[u.split(".").pop()], body: lee(DE[u]) }) : r.fulfill({ contentType: "text/html", body: "<!doctype html><style>*{margin:0}canvas{position:fixed;inset:0;width:100%;height:100%}</style><canvas></canvas>" }); });
  await p.goto("http://nubes.local/"); const r = await p.evaluate(async ([cual, prop]) => {
    const { cielo } = await import("/cielo.js"), nubes = (await import("/nubes.js")).default, T = (await (await fetch("/camara.json")).json())[cual], foto = new Image(); foto.src = `/${cual}.webp`; await foto.decode(); const l = document.querySelector("canvas"), c = cielo(l, { nubes: nubes[cual], quieta: true, fino: false }); while (!c.listo()) await new Promise(r => setTimeout(r, 20));
    c.pinta(0, 16, { abre: T[0] * Math.PI / 360, gira: T[1] / 1e4, sube: T[2] / 1e4 }, foto, null, 1, true, true); const o = document.createElement("canvas"); o.width = l.width; o.height = l.height; const g = o.getContext("2d"); g.drawImage(l, 0, 0); const solas = o.toDataURL("image/png"); g.globalCompositeOperation = "destination-over"; g.drawImage(foto, 0, 0, o.width, o.height); return [solas, o.toDataURL("image/png")]; }, [cual]); await p.close(); return r.map(x => Buffer.from(x.split(",")[1], "base64")); }
const pon = async (f, q) => { const d = path.join(R, f); await q.toFile(d); console.log(f, (fs.statSync(d).size / 1024).toFixed(0) + " KB"); };
const [[ancha, junta], [alta]] = await Promise.all([saca("ancho", 1440, 912), saca("alto", 390, 845)]); await b.close();
await pon("recursos/paisajes/inicio-nubes.webp", sharp(ancha).resize(1920).webp({ quality: 48, alphaQuality: 60, effort: 6 })); await pon("recursos/paisajes/inicio-nubes-alto.webp", sharp(alta).webp({ quality: 48, alphaQuality: 60, effort: 6 }));
await pon("recursos/compartir/paisajes-inicio.jpg", sharp(junta).resize(1200, 760).extract({ left: 0, top: 70, width: 1200, height: 630 }).jpeg({ quality: 84, mozjpeg: true }));
