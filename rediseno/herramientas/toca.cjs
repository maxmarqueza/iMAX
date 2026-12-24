// node toca.cjs <primero|nuestro> <ruta> <carpeta> <guion.js> [ancho] [alto] [cel]  → graba cuadro por cuadro mientras corre un guion de clics y cursor, y arma la hoja y un video
// El guion exporta  async ({ p, on, off, foto, esp, w, h }) => { on("abre"); await p.mouse.move(…); await esp(1200); off(); }
const { abre, hoja, dir, fs, path } = require("./nav.cjs"); const { execFileSync } = require("child_process"); const A = process.argv.slice(2), cel = A.includes("cel"), [sitio, ruta, carpeta, guion, w = 1440, h = 900] = A.filter(x => x !== "cel");
(async () => {
  const d = dir(carpeta), o = await abre(sitio, w, h, cel), cdp = await o.c.newCDPSession(o.p); let n = 0, t0 = 0, graba = false, m = "x"; const reg = [];
  cdp.on("Page.screencastFrame", f => { cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {}); if (!graba) return; const k = String(n++).padStart(4, "0"); fs.writeFileSync(`${d}/${m}-${k}.jpg`, Buffer.from(f.data, "base64")); reg.push([m, k, Date.now() - t0]); });
  const on = x => { m = x; n = 0; t0 = Date.now(); graba = true; }, off = () => { graba = false; };
  if (process.env.CARGA) on("carga"); await cdp.send("Page.startScreencast", { format: "jpeg", quality: 70, everyNthFrame: 1 }); await o.ir(ruta); if (process.env.CARGA) off();
  await require(path.resolve(guion))({ p: o.p, on, off, foto: x => o.p.screenshot({ path: `${d}/${x}.jpg`, type: "jpeg", quality: 84 }), esp: ms => o.p.waitForTimeout(ms), w: +w, h: +h, d });
  fs.writeFileSync(`${d}/tiempos.json`, JSON.stringify(reg)); for (const k of new Set(reg.map(r => r[0]))) { const R = reg.filter(r => r[0] === k); console.log(k, R.length, "cuadros en", R.at(-1)[2], "ms"); hoja(R.map(r => `${d}/${k}-${r[1]}.jpg`).filter((_, i) => i % Math.max(1, Math.ceil(R.length / 40)) === 0), `${d}-${k}.jpg`, cel ? 10 : 5, cel ? 220 : 480); }
  if (o.fallas.length) console.log([...new Set(o.fallas)].slice(0, 12).join("\n")); await o.b.close();
})().catch(e => { console.error(e); process.exit(1); });
