#!/usr/bin/env node
// Hoja de cuadros del recorrido: node tools/historia-hoja.mjs <salida.jpg> <ancho> <alto> <columnas> T1,T2,T3… [reloj ms] [dpr]
// También acepta JSON para probar cámaras: '[[95,{"px":0,"py":90}]]'. Con SOLO3D=1 quita los textos.
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const [sal, w, h, col, ts, reloj = "2000", dpr = "1"] = process.argv.slice(2), T = ts.trim().startsWith("[") ? JSON.parse(ts) : ts.split(",").map(Number), dir = fs.mkdtempSync(path.join(os.tmpdir(), "hoja-"));
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr }), errs = new Set();
p.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.add(m.text().slice(0, 1500)); }); p.on("pageerror", (e) => errs.add(String(e).slice(0, 900)));
await p.goto((process.env.URL_HIST || "http://localhost:4173/opciones/portada-historia/") + "?fijo=2000&" + (process.env.QS || "")); await p.waitForFunction(() => window.__hist?.listo || window.__error, null, { timeout: 40000 });
const err = await p.evaluate(() => window.__error); if (err) console.log("ERROR", err);
if (process.env.SOLO3D) await p.addStyleTag({ content: ".hist__escena > :not(canvas), .hist__escena::after { display: none !important; }" });
const cdp = await p.context().newCDPSession(p); let n = 0;
for (const t of T) { const tri = await p.evaluate(([t, r]) => Array.isArray(t) ? window.__hist.ir(t[0], r, t[1]) : window.__hist.ir(t, r), [t, +reloj]); const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 92 }); fs.writeFileSync(path.join(dir, String(n++).padStart(3, "0") + ".jpg"), Buffer.from(data, "base64")); if (process.env.VER) console.log(t, tri); }
await b.close(); [...errs].forEach((e) => console.log("!", e));
if (T.length === 1) fs.copyFileSync(path.join(dir, "000.jpg"), sal);
else execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(dir, "%03d.jpg"), "-vf", `tile=${col}x${Math.ceil(T.length / col)}:padding=6:color=0xff4400`, "-frames:v", "1", "-q:v", "3", sal]);
fs.rmSync(dir, { recursive: true });
