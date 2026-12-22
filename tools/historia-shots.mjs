#!/usr/bin/env node
// Capturas de la portada 3D con Chrome sin ventana (con GPU).
// Uso: node tools/historia-shots.mjs <carpeta> <ancho> <alto> [dpr] -- "nombre?param=1&..." ...
import { chromium } from "playwright-core";
import fs from "node:fs";
const i = process.argv.indexOf("--"), [dir, w = "1440", h = "900", dpr = "1"] = process.argv.slice(2, i), tomas = process.argv.slice(i + 1);
fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-gpu-rasterization"] });
const url = process.env.URL_HIST || "http://localhost:4173/opciones/portada-historia/";
const c = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr });
for (const t of tomas) {
  const [n, qs = ""] = t.split("?"), p = await c.newPage(), errs = [];
  p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errs.push(m.text().slice(0, 1800)); }); p.on("pageerror", (e) => errs.push(String(e).slice(0, 900)));
  await p.goto(url + "?" + qs); await p.waitForFunction(() => window.__hist?.listo || window.__error, null, { timeout: 30000 }).catch(() => errs.push("sin respuesta"));
  await p.waitForTimeout(500); await p.screenshot({ path: `${dir}/${n}.jpg`, type: "jpeg", quality: 90 });
  console.log(n, JSON.stringify(await p.evaluate(() => window.__hist?.info?.() || window.__error))); [...new Set(errs)].slice(0, 6).forEach((e) => console.log("  !", e)); await p.close();
}
await b.close();
