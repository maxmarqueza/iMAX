#!/usr/bin/env node
// Mide la fluidez de la portada viva: cursor en movimiento, clics y los tres verbos, con la escena corriendo normal.
// Uso: node tools/viva-fluidez.mjs <a|b> <ancho> <alto> <dpr> [segundos] [celular]
import { chromium } from "playwright-core";
const [op = "a", w = "1440", h = "900", dpr = "2", seg = "16", cel = ""] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", ...(process.env.LIBRE ? ["--disable-gpu-vsync", "--disable-frame-rate-limit"] : [])] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr, ...(cel ? { isMobile: true, hasTouch: true } : {}) }), p = await c.newPage(), errs = new Set();
p.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.add(m.text().slice(0, 400)); }); p.on("pageerror", (e) => errs.add(String(e).slice(0, 400)));
const t0 = Date.now(); await p.goto((process.env.URL_VIVA || "http://localhost:4173/opciones/portada-viva/") + `?v=${op}${process.env.EXTRA || ""}`); await p.waitForFunction(() => window.__viva?.secciones.some((s) => s.estado === "lista") || window.__error, null, { timeout: 40000 }); const carga = Date.now() - t0;
await p.evaluate(() => { const d = (window.__d = []), T0 = performance.now(); let a = 0; const q = (t) => { if (a) d.push([t - a, (t - T0) / 1000]); a = t; requestAnimationFrame(q); }; requestAnimationFrame(q); });
const fin = Date.now() + seg * 1000, verbos = ["rentar", "comprar", "construir"]; let k = 0, prox = Date.now() + 3500;
while (Date.now() < fin) {
  const t = (seg * 1000 - (fin - Date.now())) / 1000, x = w * (0.5 + 0.36 * Math.sin(t * 0.9)), y = h * (0.72 + 0.17 * Math.sin(t * 1.7));
  if (Date.now() > prox) { prox += 4000; await p.evaluate((v) => (document.querySelector(`[data-opcion="${v[0]}"] [data-verbo="${v[1]}"]`) || document.querySelector(`[data-verbo="${v[1]}"]`)).click(), [op, verbos[k++ % 3]]); }
  if (cel) { if (Math.random() < 0.06) await p.touchscreen.tap(x, y); } else { await p.mouse.move(x, y); if (Math.random() < 0.02) { await p.mouse.down(); await p.waitForTimeout(60); await p.mouse.up(); } } await p.waitForTimeout(16);
}
const r = await p.evaluate((op) => { const d = window.__d.map((x) => x[0]), o = [...d].sort((a, b) => a - b), i = Math.max(0, window.__viva.secciones.findIndex((s) => s.raiz.dataset.opcion === op)); return { cuadros: d.length, media: +(d.reduce((a, b) => a + b, 0) / d.length).toFixed(2), p95: +o[Math.floor(o.length * 0.95)].toFixed(1), p99: +o[Math.floor(o.length * 0.99)].toFixed(1), mas25: d.filter((x) => x > 25).length, lentos: window.__d.filter((x) => x[0] > 25).sort((a, b) => b[0] - a[0]).slice(0, 10).map(([x, t]) => `${x.toFixed(0)}ms@${t.toFixed(1)}s`), bajas: window.__viva.secciones[i].bajas || 0, info: window.__viva.info(i) }; }, op);
console.log(JSON.stringify({ op, pantalla: `${w}x${h}@${dpr}`, carga, ...r })); [...errs].forEach((e) => console.log("!", e)); await b.close();
