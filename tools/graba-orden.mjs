#!/usr/bin/env node
// Dibujos de «De polvo a nave» en sus seis etapas, nítidos y sin partículas, para opciones/de-polvo-a-nave-7. Uso (con el servidor local en 4173):
//   node tools/graba-orden.mjs <carpeta del horneado> <toma> <azul|gris>      toma: mayor, alto (celular) o l1…l6. Salen a historia/orden/
// mayor y alto: una foto por etapa y un video corto de la nave ya operando. l1…l6: la etapa de cerca y, de l2 a l6, cómo estaba antes.
import { chromium } from "playwright-core"; import { spawn, execFileSync } from "node:child_process"; import { homedir } from "node:os"; import { once } from "node:events"; import fs from "node:fs"; import path from "node:path";
const [, , horno, toma, cielo = "azul"] = process.argv, ffm = homedir() + "/.local/bin/ffmpeg", dir = "historia/orden", carta = /^l/.test(toma), v = carta ? 1360 : toma === "alto" ? 1360 : 2880;
fs.mkdirSync(dir, { recursive: true }); const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] });
const abre = async (v) => { const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); p.on("pageerror", (e) => console.log("ERROR", e.message)); await p.route("**/horno/**", (r) => r.fulfill({ path: path.join(horno, path.basename(new URL(r.request().url()).pathname)) })); await p.goto(`http://localhost:4173/historia/src/lamina/estudio.html?toma=${toma}&cielo=${cielo}&v=${v}&sinpolvo`); await p.waitForFunction(() => window.__la, null, { timeout: 90000 }); return p; };
const p = await abre(v), foto = async (t, n, anchos) => { const im = Buffer.from(await p.evaluate((t) => __la.saca(t, 1), t), "base64"); for (const [w, s, q] of anchos) execFileSync(ffm, ["-v", "error", "-y", "-i", "-", "-vf", `scale=${w}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", String(q), `${dir}/${n}${s}.webp`], { input: im }); };
if (carta) { const n = toma[1]; await foto(6, `cerca-${n}`, [[1040, "", 80]]); if (n > 1) await foto(.05, `cerca-${n}-antes`, [[1040, "", 80]]); }
else {
  const m = toma === "alto" ? "-alto" : "", A = m ? [[1080, "", 78], [1360, "-g", 78]] : [[1600, "", 80], [2880, "-g", 74]], T = [2.4, 6, 9.6, 13.2, 16.8, 21.2]; for (let k = 0; k < 6; k++) await foto(T[k], `${cielo}${m}-${k + 1}`, A);
  const q = await abre(m ? 1360 : 1920), f = spawn(ffm, ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-r", "30", "-i", "-", "-vf", "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", `${dir}/${cielo}${m}-vida.mp4`], { stdio: ["pipe", "inherit", "inherit"] });
  for (let k = 0; k < 200; k++) { const x = await q.evaluate((t) => __la.saca(t, .95), 21.2 + k / 30); if (!f.stdin.write(Buffer.from(x, "base64"))) await once(f.stdin, "drain"); } f.stdin.end(); await once(f, "close");
}
await b.close(); console.log(toma, cielo, "listo");
