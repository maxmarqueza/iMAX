#!/usr/bin/env node
// Imágenes fijas de la portada viva para equipos sin 3D (historia/fija/{a,b}-{d,m}.webp), sacadas de la propia página y sin textos.
// Uso, con el servidor local encendido: node tools/viva-fija.mjs
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), base = process.env.URL_VIVA || "http://localhost:4173/opciones/portada-viva/";
const ff = [process.env.FFMPEG, path.join(os.homedir(), ".local/bin/ffmpeg"), "ffmpeg"].find((f) => f && (f === "ffmpeg" || fs.existsSync(f)));
// opción, tamaño, ancho, alto, nitidez y segundo de la escena en el que se ve mejor
const trama = process.argv.includes("puntos"), pre = trama ? "puntos-" : "";   // «puntos»: la portada en puntos (con URL_VIVA)
const FOTOS = trama ? [["a", "d", 1920, 1080, 1, 4.5], ["a", "m", 430, 860, 2, 4.5], ["b", "d", 1920, 1080, 1, 4.5], ["b", "m", 430, 860, 2, 4.5]] : [["a", "d", 1920, 1080, 1, 2.75], ["a", "m", 430, 860, 2, 2.9], ["b", "d", 1920, 1080, 1, 5], ["b", "m", 430, 860, 2, 5]];
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
for (const [op, tam, width, height, deviceScaleFactor, t] of FOTOS) {
  const c = await b.newContext({ viewport: { width, height }, deviceScaleFactor, ...(tam === "m" ? { isMobile: true, hasTouch: true } : {}) }), p = await c.newPage();
  await p.goto(`${base}?fijo&v=${op}`); await p.waitForFunction(() => window.__viva?.secciones.some((s) => s.estado === "lista"), null, { timeout: 40000 });
  await p.evaluate(([o, s]) => window.__viva.avanzar(window.__viva.secciones.findIndex((x) => x.raiz.dataset.opcion === o), s), [op, t]);
  await p.addStyleTag({ content: ".trama__top,.trama__texto,.trama__obra,.trama__aviso,.trama__lineas,.viva__top,.viva__texto{display:none!important}" });
  const png = path.join(os.tmpdir(), `viva-${op}-${tam}.png`), sal = path.join(raiz, `historia/fija/${pre}${op}-${tam}.webp`); await p.screenshot({ path: png }); await c.close();
  // bgra: así el blanco queda blanco puro y no se nota la orilla de la imagen
  execFileSync(ff, ["-y", "-loglevel", "error", "-i", png, "-pix_fmt", "bgra", "-c:v", "libwebp", "-quality", "84", "-compression_level", "6", "-preset", "picture", sal]); fs.unlinkSync(png);
  console.log(path.relative(raiz, sal), Math.round(fs.statSync(sal).size / 1024) + " KB");
}
await b.close();
