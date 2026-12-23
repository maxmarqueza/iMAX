#!/usr/bin/env node
// Graba «De polvo a nave» con la escena y el motor de la portada. Uso (con el servidor local en 4173):
//   node tools/graba-lamina.mjs <carpeta del horneado> <toma> [crf]             el video, su foto final y su primer cuadro, en historia/etapas/
//   node tools/graba-lamina.mjs <carpeta del horneado> <toma> fotos 1,3.2,8 <salida> [gris|azul]    solo fotos de prueba
// El horneado sale de historia/blender/lamina.py (Blender -b --factory-startup -P historia/blender/lamina.py -- <toma> <carpeta> <ancho> <muestras>)
import { chromium } from "playwright-core"; import { spawn, execFileSync } from "node:child_process"; import { homedir } from "node:os"; import { once } from "node:events"; import fs from "node:fs"; import path from "node:path";
const [, , horno, toma, modo = "27", ts, sal, cielo = "gris"] = process.argv, FPS = 30, ffm = homedir() + "/.local/bin/ffmpeg", dir = "historia/etapas", n = toma === "tira" ? "alzado" : toma === "alto" ? "mayor-alto" : toma, base = `${dir}/${n}`;
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] }), p = await b.newPage({ viewport: { width: 1440, height: 900 } });
p.on("pageerror", (e) => console.log("ERROR", e.message)); p.on("console", (m) => m.type() === "error" && console.log("CONSOLA", m.text())); await p.route("**/horno/**", (r) => r.fulfill({ path: path.join(horno, path.basename(new URL(r.request().url()).pathname)) }));
await p.goto(`http://localhost:4173/historia/src/lamina/estudio.html?toma=${toma}&cielo=${modo === "fotos" ? cielo : process.env.CIELO || "gris"}`); await p.waitForFunction(() => window.__la, null, { timeout: 90000 }); const d = await p.evaluate(() => ({ L: __la.S.L, lista: __la.S.lista, marcas: __la.S.marcas, cambia: __la.X.cambia })); console.log(toma, JSON.stringify(d));
if (modo === "fotos") for (const t of ts.split(",")) fs.writeFileSync(`${sal}/${toma}-t${t}.jpg`, Buffer.from(await p.evaluate((t) => __la.saca(t), +t), "base64"));
else {
  fs.mkdirSync(dir, { recursive: true }); const jpg = async (t, f, q = "3") => execFileSync(ffm, ["-v", "error", "-y", "-i", "-", "-vf", q === "3" ? "null" : "scale='min(1440,iw)':-2", "-q:v", q, f], { input: Buffer.from(await p.evaluate((t) => __la.saca(t, 1), t), "base64") }); await jpg(d.lista + 3, base + ".jpg"); await jpg(0, base + "-0.jpg", "9");
  const f = spawn(ffm, ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-r", String(FPS), "-i", "-", "-vf", "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-aq-mode", "3", "-crf", modo, "-g", "150", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", base + ".mp4"], { stdio: ["pipe", "inherit", "inherit"] }), k1 = Math.round(d.L * FPS);
  for (let k = 0; k < k1; k++) { const q = await p.evaluate((t) => __la.saca(t, .95), k / k1 * d.L); if (!f.stdin.write(Buffer.from(q, "base64"))) await once(f.stdin, "drain"); } f.stdin.end(); await once(f, "close"); console.log(base, k1, "cuadros", d.L.toFixed(2), "s", (fs.statSync(base + ".mp4").size / 1e6).toFixed(1), "MB");
}
await b.close();
