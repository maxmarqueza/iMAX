#!/usr/bin/env node
// Mide la fluidez del recorrido: baja y sube con scroll real y cuenta los cuadros lentos.
// Uso: node tools/historia-fluidez.mjs <ancho> <alto> <dpr> [segundos] [celular]
import { chromium } from "playwright-core";
const [w = "1512", h = "982", dpr = "2", seg = "18", cel = ""] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist", ...(process.env.LIBRE ? ["--disable-gpu-vsync", "--disable-frame-rate-limit"] : [])] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr, ...(cel ? { isMobile: true, hasTouch: true } : {}) }), p = await c.newPage(), errs = new Set();
p.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.add(m.text().slice(0, 400)); }); p.on("pageerror", (e) => errs.add(String(e).slice(0, 400)));
const t0 = Date.now(); await p.goto(process.env.URL_HIST || "http://localhost:4173/opciones/portada-historia/"); await p.waitForFunction(() => window.__hist?.listo || window.__error, null, { timeout: 40000 }); const carga = Date.now() - t0; await p.waitForTimeout(1500);
const r = await p.evaluate(async (seg) => {
  const alto = document.documentElement.scrollHeight - innerHeight, d = [], T = []; let ant = 0; const n = seg * 1000;
  await new Promise((fin) => { const t0 = performance.now(); const paso = (t) => { const q = Math.min(1, (t - t0) / n), y = q < 0.72 ? q / 0.72 : 1 - (q - 0.72) / 0.28; scrollTo(0, y * alto); if (ant) { d.push(t - ant); T.push(+window.__hist.ui.est.T.toFixed(1)); } ant = t; q < 1 ? requestAnimationFrame(paso) : fin(); }; requestAnimationFrame(paso); });
  const o = [...d].sort((a, b) => a - b), lentos = d.map((x, i) => [x, T[i]]).filter(([x]) => x > 25).sort((a, b) => b[0] - a[0]).slice(0, 12).map(([x, t]) => `${x.toFixed(0)}ms@T${t}`);
  return { cuadros: d.length, media: +(d.reduce((a, b) => a + b, 0) / d.length).toFixed(2), p95: +o[Math.floor(o.length * 0.95)].toFixed(1), p99: +o[Math.floor(o.length * 0.99)].toFixed(1), peor: +o.at(-1).toFixed(1), mas25: d.filter((x) => x > 25).length, lentos, info: window.__hist.info() };
}, +seg);
console.log(JSON.stringify({ pantalla: `${w}x${h}@${dpr}`, carga, ...r }, null, 1)); [...errs].forEach((e) => console.log("!", e)); await b.close();
