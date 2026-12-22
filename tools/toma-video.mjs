#!/usr/bin/env node
// Graba la portada real en video, cuadro por cuadro y con un cursor que la va usando (sale pareja aunque la compu esté ocupada).
// Uso: node tools/toma-video.mjs <salida.mp4> [ancho] [alto] [dpr] [crf]
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
const [sal, w = "1920", h = "1080", dpr = "1", crf = "20"] = process.argv.slice(2), FPS = 30, W = +w, H = +h, dir = fs.mkdtempSync(path.join(os.tmpdir(), "toma-")), errs = new Set();
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: +dpr }); p.on("pageerror", (e) => errs.add(String(e).slice(0, 400)));
await p.goto((process.env.URL_VIVA || "http://localhost:4173/opciones/portada-real/") + "?fijo&nivel=0"); await p.waitForFunction(() => window.__toma?.secciones[0].estado === "lista", null, { timeout: 60000 });
// el cursor solo existe en el video
await p.evaluate(() => { const c = document.createElement("div"); c.id = "cur"; c.innerHTML = '<svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z" fill="#10233f" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>'; c.style.cssText = "position:fixed;left:0;top:0;z-index:99;pointer-events:none;opacity:0"; document.body.append(c); });
const suave = (x) => x * x * (3 - 2 * x), centro = async (s) => { const r = await p.locator(s).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
// guion: segundo, a dónde va el cursor y si hace clic
const rentar = await centro('.toma__texto button[data-verbo="rentar"]'), comprar = await centro('.toma__texto button[data-verbo="comprar"]'), luz = await centro(".toma__luz i"), en = (x, y) => [W * x, H * y];
const G = [[8.6, en(.30, .80)], [9.8, en(.40, .52)], [11.0, en(.55, .50)], [12.4, en(.72, .40)], [13.4, en(.60, .46)], [13.7, en(.60, .46), 1], [16.4, en(.60, .46)], [17.4, comprar], [17.6, comprar, 1], [20.8, comprar], [21.9, luz], [22.1, luz, 1], [24.6, luz], [25.7, rentar], [25.9, rentar, 1], [27.0, en(.47, .30)], [31, en(.52, .33)]];
const total = Math.round(G.at(-1)[0] * FPS), dado = new Set();
for (let i = 0; i < total; i++) {
  const s = i / FPS; let k = 0; while (k < G.length - 1 && s >= G[k + 1][0]) k++; const [t0, a] = G[k], [t1, c] = G[Math.min(k + 1, G.length - 1)], u = suave(Math.min(1, Math.max(0, (s - t0) / Math.max(t1 - t0, .01)))), x = a[0] + (c[0] - a[0]) * u, y = a[1] + (c[1] - a[1]) * u;
  if (s >= G[0][0]) { await p.mouse.move(x, y); await p.evaluate(([x, y, o]) => { const c = document.getElementById("cur"); c.style.transform = `translate(${x - 6}px, ${y - 3}px)`; c.style.opacity = o; }, [x, y, Math.min(1, (s - G[0][0]) * 4)]); }
  if (G[k][2] && !dado.has(k)) { dado.add(k); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(260); }
  // las transiciones de la página van al mismo reloj que la escena
  await p.evaluate((ms) => { window.__toma.avanzar(0, ms / 1000, 1 / 60); const m = (window.__an ||= new Map()); for (const a of document.getAnimations()) { if (!m.has(a)) { a.pause(); m.set(a, 0); } const t = m.get(a) + ms, fin = a.effect.getComputedTiming().endTime; m.set(a, t); if (t >= fin && fin < Infinity) a.finish(); else a.currentTime = t; } }, 1000 / FPS);
  await p.screenshot({ path: path.join(dir, String(i).padStart(5, "0") + ".jpg"), type: "jpeg", quality: 94 });
}
await b.close();
const ff = fs.existsSync(os.homedir() + "/.local/bin/ffmpeg") ? os.homedir() + "/.local/bin/ffmpeg" : "ffmpeg";
execFileSync(ff, ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(dir, "%05d.jpg"), "-vf", `scale=${w}:${h}:flags=lanczos`, "-c:v", "libx264", "-preset", "slow", "-crf", crf, "-pix_fmt", "yuv420p", "-movflags", "+faststart", sal]);
fs.rmSync(dir, { recursive: true }); errs.forEach((e) => console.log("!", e)); console.log(total, "cuadros", (fs.statSync(sal).size / 1e6).toFixed(1), "MB");
