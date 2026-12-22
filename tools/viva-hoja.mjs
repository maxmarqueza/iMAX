#!/usr/bin/env node
// Capturas de la portada viva, cuadro por cuadro y siempre iguales (no depende de la velocidad del equipo).
// Uso: node tools/viva-hoja.mjs <carpeta> <a|b> <ancho> <alto> <dpr> '<pasos>' [celular]
//   pasos: [{ "t": 2 }, { "v": "rentar", "t": 1.2 }, { "raton": [0.1, -0.2], "t": 0.4 }, { "clic": [0, 0], "t": 0.3 }, { "iman": [0, 0], "t": 1.5 }, { "suelta": 1, "t": 0.3 }, { "pasar": 1, "t": 2 }, { "js": "s.esc...", "t": 1 }]
//   cada paso guarda una imagen; las coordenadas van de -1 a 1
import { chromium } from "playwright-core";
const [dir, op = "b", w = "1440", h = "900", dpr = "1", pasos = '[{"t":3}]', cel = ""] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const c = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: +dpr, ...(cel ? { isMobile: true, hasTouch: true } : {}) }), p = await c.newPage(), errs = new Set();
p.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.add(m.text().slice(0, 1500)); }); p.on("pageerror", (e) => errs.add(String(e.stack || e).slice(0, 900)));
await p.goto((process.env.URL_VIVA || "http://localhost:4173/opciones/portada-viva/") + `?fijo&v=${op}${process.env.EXTRA || ""}`);
await p.waitForFunction((op) => { const s = window.__viva?.secciones.find((x) => (x.raiz.dataset.opcion || "") === op); return s && ["lista", "falla"].includes(s.estado); }, op, { timeout: 40000 }).catch(() => errs.add("no quedó lista"));
const i = await p.evaluate((op) => window.__viva.secciones.findIndex((x) => x.raiz.dataset.opcion === op), op); let n = 0; const fotos = [];
if (!(await p.evaluate(() => window.__error))) for (const q of JSON.parse(pasos)) {
  await p.evaluate(([i, q]) => { const s = window.__viva.secciones[i], P = s.esc?.P; if (!P) return; const en = (r) => { P.nuevo = !P.dentro; [P.x, P.y] = r; P.dentro = 1; };
    if ("v" in q) s.ui.poner(q.v); if (q.raton) en(q.raton); if (q.fuera) P.dentro = 0; if (q.clic) { en(q.clic); s.con((e) => (e.toque ? e.toque() : s.ui.clic())); } if (q.iman) { en(q.iman); s.con((e) => e.presiona(true)); } if (q.suelta) s.con((e) => e.presiona(false)); if (q.pasar) s.con((e) => e.pasar(q.pasar)); if (q.js) s.con((e) => new Function("s", "e", q.js)(s, e)); window.__viva.avanzar(i, q.t); }, [i, q]);
  fotos.push(await p.screenshot({ path: `${dir}/${op}-${String(++n).padStart(2, "0")}.jpg`, type: "jpeg", quality: 90 }));
}
if (fotos.length > 1) {                                               // hoja con todos los cuadros
  const col = +w > +h ? 3 : 5, an = +w > +h ? 660 : 390, q = await (await b.newContext({ viewport: { width: col * (an + 8), height: 600 } })).newPage();
  await q.setContent(`<style>body{margin:0;background:#888;display:grid;grid-template-columns:repeat(${col},${an}px);gap:8px}img{width:100%;display:block}</style>` + fotos.map((f) => `<img src="data:image/jpeg;base64,${f.toString("base64")}">`).join("")); await q.screenshot({ path: `${dir}/${op}-hoja.jpg`, type: "jpeg", quality: 86, fullPage: true });
}
console.log(JSON.stringify(await p.evaluate((i) => window.__viva.secciones[i]?.esc ? window.__viva.info(i) : window.__error, i))); [...errs].forEach((e) => console.log("!", e)); await b.close();
