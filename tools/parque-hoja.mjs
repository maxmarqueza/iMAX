#!/usr/bin/env node
// Capturas de la portada en partículas, paso a paso y siempre en el mismo instante (no depende de la velocidad del equipo).
// Uso: node tools/parque-hoja.mjs <carpeta> <ancho> <alto> <dpr> '<pasos>' [celular]     OP=b para la opción B; NAV=webkit para probar como Safari
//   pasos: [{ "t": 3 }, { "v": "rentar", "t": 1.5 }, { "raton": [0.7, 0.4], "t": 0.6 }, { "clic": [0.7, 0.4], "t": 0.4 }, { "fuera": 1, "t": 1 }, { "js": "e.E.A = 1", "t": 0.1 }, { "zoom": [x, y, w, h] }]
//   ratón y clic en fracción de la pantalla (0 a 1); cada paso guarda una imagen
import { chromium, webkit } from "playwright-core";
const [dir, w = "1440", h = "900", dpr = "1", pasos = '[{"t":4}]', cel = ""] = process.argv.slice(2), wk = process.env.NAV === "webkit";
const b = await (wk ? webkit.launch() : chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] }));
const c = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr, ...(cel ? { isMobile: !wk, hasTouch: true } : {}) }), p = await c.newPage(), errs = new Set();
p.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.add(m.text().slice(0, 1500)); }); p.on("pageerror", (e) => errs.add(String(e.stack || e).slice(0, 900)));
await p.goto((process.env.URL_VIVA || "http://localhost:4173/opciones/portada-parque/") + `?v=${process.env.OP || "a"}&fijo${process.env.EXTRA || ""}`); await p.waitForFunction(() => ["lista", "falla"].includes(window.__parque?.secciones[0]?.estado), null, { timeout: 40000 }).catch(() => errs.add("no quedó lista"));
await p.evaluate(() => document.getAnimations().forEach((a) => { try { a.finish(); } catch {} })); let n = 0; const pre = `${dir}/${process.env.NOMBRE || "p"}`;
if (!(await p.evaluate(() => window.__error))) for (const q of JSON.parse(pasos)) {
  await p.evaluate((q) => { const s = window.__parque.secciones[0], m = s.esc.medir, px = (r) => [r[0] * m.W, r[1] * m.H]; if ("v" in q) s.ui.poner(q.v, 1e9); if (q.raton) s.esc.apunta(...px(q.raton)); if (q.clic) { s.esc.apunta(...px(q.clic)); s.esc.onda(...px(q.clic)); } if (q.fuera) s.esc.suelta(); if (q.js) new Function("s", "e", q.js)(s, s.esc); if (q.t) window.__parque.avanzar(0, q.t); }, q);
  await p.screenshot({ path: `${pre}-${String(++n).padStart(2, "0")}.${q.png ? "png" : "jpg"}`, ...(q.png ? {} : { type: "jpeg", quality: 92 }), ...(q.zoom ? { clip: { x: q.zoom[0], y: q.zoom[1], width: q.zoom[2], height: q.zoom[3] } } : {}) });
}
console.log(JSON.stringify(await p.evaluate(() => window.__parque.secciones[0]?.esc ? window.__parque.info(0) : window.__error))); [...errs].forEach((e) => console.log("!", e)); await b.close();
