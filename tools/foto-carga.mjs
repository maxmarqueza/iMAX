// Las fotos fijas de la nave en puntos y en grabado (opciones/portada-nave/), para navegadores sin aceleración gráfica o sin JavaScript. Uso: node tools/foto-carga.mjs (con el servidor local en 4173)
// Salen a historia/natural/c-<ancha|alta>-<puntos|grabado>.webp, sin texto, en su tamaño real para que los puntos queden limpios
import { chromium } from "playwright-core"; import { execFileSync } from "node:child_process"; import { homedir } from "node:os";
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
await Promise.all([["ancha", 1440, 900, 1.5], ["alta", 390, 780, 2]].flatMap(([v, W, H, d]) => ["puntos", "grabado"].map(async (e, i) => {
  const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: d }); await p.goto(`http://localhost:4173/opciones/portada-nave/?una&solo=${i + 1}`); await p.waitForFunction(() => window.__cg?.X?.completa() && __cg.X.vista.grande, null, { timeout: 40000 });
  const u = await p.evaluate(() => { const o = __cg, X = o.X, c = document.createElement("canvas"); if (X.W > X.H) X.tx[3] = Math.max(X.tx[3], X.hor * .96); o.fijo(9999, false, o.ARMA + 14); o.V.pinta(); c.width = X.G.gl.canvas.width; c.height = X.G.gl.canvas.height; c.getContext("2d", { alpha: false }).drawImage(X.G.gl.canvas, 0, 0); return c.toDataURL("image/png").slice(22); }), f = `historia/natural/c-${v}-${e}.webp`;
  execFileSync(homedir() + "/.local/bin/ffmpeg", ["-nostdin", "-v", "error", "-y", "-f", "png_pipe", "-i", "-", "-c:v", "libwebp", "-quality", "80", f].filter((x) => x !== "-nostdin"), { input: Buffer.from(u, "base64") }); console.log(f); await p.close();
}))); await b.close();
