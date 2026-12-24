// Lo que comparten recorre, toca, compara y mide: abre la referencia («primero») o la nuestra («nuestro») con el mismo tamaño de pantalla
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const CAP = path.resolve(__dirname, "../capturas"), BASE = { primero: "https://primero.com", nuestro: process.env.NUESTRO || "http://localhost:4180" };
const dir = n => { const d = path.join(CAP, n); fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); return d; };
async function abre(sitio, w, h, cel, dpr = 1) {
  const px = process.env.HTTPS_PROXY || process.env.https_proxy;
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"], ...(sitio === "primero" && px ? { proxy: { server: px } } : {}) });
  const c = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: dpr, isMobile: !!cel, hasTouch: !!cel, locale: "es-MX" }), p = await c.newPage(); p.setDefaultTimeout(20000);
  const fallas = []; p.on("pageerror", e => fallas.push("error: " + e.message.slice(0, 200))); p.on("console", m => m.type() === "error" && fallas.push("consola: " + m.text().slice(0, 200))); p.on("requestfailed", r => !/ERR_ABORTED/.test(r.failure()?.errorText) && fallas.push("no cargó: " + r.url().slice(0, 140)));
  return { b, c, p, fallas, cel: !!cel, ir: async (ruta, espera = 4500) => { await p.goto(BASE[sitio] + ruta + (sitio === "primero" ? (ruta.includes("?") ? "&" : "?") + "lang=es" : ""), { waitUntil: "load" }).catch(e => console.log("aviso:", e.message.split("\n")[0])); await p.waitForTimeout(espera); } };
}
const baja = async (o, d, espera = 330) => { if (o.cel) await o.p.evaluate(d => scrollBy(0, d), d); else await o.p.mouse.wheel(0, d); await o.p.waitForTimeout(espera); return o.p.evaluate(() => Math.round(scrollY)); };
const hoja = (fotos, sale, cols, ancho) => { execFileSync("montage", [...fotos, "-resize", `${ancho}x`, "-tile", `${cols}x`, "-geometry", "+4+4", "-background", "#888", sale]); console.log("hoja:", path.relative(process.cwd(), sale)); };
module.exports = { abre, baja, hoja, dir, CAP, fs, path };
