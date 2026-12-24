// node recorre.cjs <primero|nuestro> <ruta> <carpeta> [ancho] [alto] [cel] [paso=180]  → baja con la rueda, sube, y arma hojas de cuadros
const { abre, baja, hoja, dir, path } = require("./nav.cjs"); const A = process.argv.slice(2), cel = A.includes("cel"), N = A.filter(x => x !== "cel"), [sitio, ruta, carpeta, w = 1440, h = 900, paso = 180] = N;
(async () => {
  const d = dir(carpeta), o = await abre(sitio, w, h, cel); await o.ir(ruta); if (!cel) await o.p.mouse.move(w / 2, h / 2);
  const total = await o.p.evaluate(() => document.documentElement.scrollHeight), foto = n => o.p.screenshot({ path: `${d}/${n}.jpg`, type: "jpeg", quality: 74 }), F = [], S = []; console.log("alto de la página:", total);
  await foto("b0000"); F.push(`${d}/b0000.jpg`); let ult = -1, y = 0, i = 1, q = 0; while (i < 420) { y = await baja(o, +paso); const n = "b" + String(i++).padStart(4, "0"); await foto(n); F.push(`${d}/${n}.jpg`); if (y === ult) { if (++q > 2) break; } else q = 0; ult = y; }
  i = 0; ult = -1; while (i < 200) { y = await baja(o, -paso * 2); const n = "s" + String(i++).padStart(4, "0"); await foto(n); S.push(`${d}/${n}.jpg`); if (y === ult || y <= 0) break; ult = y; }
  const c = cel ? 12 : 5, a = cel ? 220 : 480; for (let k = 0; k < F.length; k += c * 6) hoja(F.slice(k, k + c * 6), `${d}-baja-${k / (c * 6)}.jpg`, c, a); for (let k = 0; k < S.length; k += c * 6) hoja(S.slice(k, k + c * 6), `${d}-sube-${k / (c * 6)}.jpg`, c, a);
  if (o.fallas.length) console.log([...new Set(o.fallas)].slice(0, 15).join("\n")); await o.b.close();
})().catch(e => { console.error(e); process.exit(1); });
