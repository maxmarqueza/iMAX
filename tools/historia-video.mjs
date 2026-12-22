#!/usr/bin/env node
// Graba el recorrido de la portada 3D en video, cuadro por cuadro (sale parejo aunque la compu esté ocupada).
// Uso: node tools/historia-video.mjs <salida.mp4> [ancho] [alto] [dpr] [crf]. Con SOLO3D=1 quita los textos; TRAMO=0,4 graba solo esos segundos.
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const [sal, w = "1920", h = "1080", dpr = "1.5", crf = "20"] = process.argv.slice(2), FPS = 30, PARTES = +(process.env.PARTES || 3), solo = !!process.env.SOLO3D;
// segundo del video → momento del recorrido: más lento donde hay texto que leer
const K = [[0, 0], [1.6, 0.6], [4.4, 9.5], [7.8, 17], [11, 25], [13.8, 28.6], [16, 33.5], [19, 40], [21, 44.5], [23, 50], [27.4, 62.5], [29.2, 65.5], [31.8, 73.5], [34, 77.5], [36.6, 85], [38.6, 93], [41, 98.5], [42, 98.9]];
const n = K.length, m = K.map((_, i) => { if (!i || i === n - 1) return 0; const a = (K[i][1] - K[i - 1][1]) / (K[i][0] - K[i - 1][0]), b = (K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); });
const momento = (s) => { let i = 0; while (i < n - 2 && s > K[i + 1][0]) i++; const [x0, y0] = K[i], [x1, y1] = K[i + 1], d = x1 - x0, u = Math.min(1, Math.max(0, (s - x0) / d)), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * y0 + (u3 - 2 * u2 + u) * d * m[i] + (3 * u2 - 2 * u3) * y1 + (u3 - u2) * d * m[i + 1]; };
const [ini, fin] = (process.env.TRAMO || `0,${K[n - 1][0]}`).split(",").map(Number), a0 = Math.round(ini * FPS), total = Math.round(fin * FPS) - a0, dir = fs.mkdtempSync(path.join(os.tmpdir(), "recorrido-")), errs = new Set();
await Promise.all(Array.from({ length: PARTES }, async (_, k) => {
  const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr }); p.on("pageerror", (e) => errs.add(String(e).slice(0, 400)));
  await p.goto((process.env.URL_HIST || "http://localhost:4173/opciones/portada-historia/") + "?fijo=2000"); await p.waitForFunction(() => window.__hist?.listo, null, { timeout: 40000 });
  if (solo) await p.addStyleTag({ content: ".hist__escena > :not(canvas), .hist__escena::after { display: none !important; }" });
  const cdp = await p.context().newCDPSession(p);
  for (let i = Math.round(total * k / PARTES); i < Math.round(total * (k + 1) / PARTES); i++) {
    const s = (a0 + i) / FPS; await p.evaluate(([T, ms]) => window.__hist.ir(T, ms), [momento(s), 9000 + s * 1000]);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 95 }); fs.writeFileSync(path.join(dir, String(i).padStart(5, "0") + ".jpg"), Buffer.from(data, "base64"));
  }
  await b.close();
}));
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(dir, "%05d.jpg"), "-vf", `scale=${w}:${h}:flags=lanczos`, "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-pix_fmt", "yuv420p", "-movflags", "+faststart", sal]);
fs.rmSync(dir, { recursive: true }); errs.forEach((e) => console.log("!", e)); console.log(total, "cuadros", (fs.statSync(sal).size / 1e6).toFixed(1), "MB");
