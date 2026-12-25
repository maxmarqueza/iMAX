// node compara.cjs <ruta de primero> <ruta nuestra> <carpeta> [ancho] [alto] [cel] [paso=450]  → a la izquierda la referencia, a la derecha la nuestra, misma pantalla y mismo avance
// Si las dos páginas no miden igual, agrega «prop»: avanza en proporción al alto de cada una
const { abre, hoja, dir } = require("./nav.cjs"); const { execFileSync } = require("child_process"); const A = process.argv.slice(2), cel = A.includes("cel"), prop = A.includes("prop"), N = A.filter(x => x !== "cel" && x !== "prop"), [ra, rb, carpeta, w = 1440, h = 900, paso = 450] = N;
const quieta = async p => { let v = -1; for (let i = 0; i < 30; i++) { const n = await p.evaluate(() => scrollY); if (Math.abs(n - v) < .5) return n; v = n; await p.waitForTimeout(70); } return v; };   // espera a que el scroll suave termine: si no, la última corrección es hacia arriba y la barra sale
(async () => {
  const d = dir(carpeta), alto = {}; let n = 0;
  for (const [s, r, k] of [["primero", ra, "a"], ["nuestro", rb, "b"]]) {
    const o = await abre(s, w, h, cel); await o.ir(r); if (!cel) await o.p.mouse.move(w / 2, h / 2); alto[k] = await o.p.evaluate(() => document.documentElement.scrollHeight - innerHeight); if (k === "a") n = Math.min(60, Math.ceil(alto.a / paso));
    for (let i = 0; i <= n; i++) { const y = prop ? alto[k] * i / n : i * paso; for (let j = 0; j < 40; j++) { const v = await quieta(o.p), q = y - v; if (Math.abs(q) < 3) break; const u = Math.sign(q) * Math.min(Math.abs(q), 240); if (cel) await o.p.evaluate(u => scrollBy(0, u), u); else await o.p.mouse.wheel(0, u); await o.p.waitForTimeout(140); const v2 = await o.p.evaluate(() => scrollY); if (v2 === v) break; } await o.p.waitForTimeout(700); await o.p.screenshot({ path: `${d}/${k}${String(i).padStart(3, "0")}.jpg`, type: "jpeg", quality: 80 }); }
    if (o.fallas.length) console.log(s, [...new Set(o.fallas)].slice(0, 10).join("\n")); await o.b.close();
  }
  console.log("alto con scroll: referencia", alto.a, "· nuestra", alto.b); const P = []; for (let i = 0; i <= n; i++) { const k = String(i).padStart(3, "0"); execFileSync("montage", [`${d}/a${k}.jpg`, `${d}/b${k}.jpg`, "-tile", "2x1", "-geometry", "+6+6", "-background", "#c33", `${d}/par-${k}.jpg`]); P.push(`${d}/par-${k}.jpg`); }
  const c = cel ? 5 : 2, a = cel ? 460 : 1000, f = cel ? 4 : 5; for (let k = 0; k < P.length; k += c * f) hoja(P.slice(k, k + c * f), `${d}-${k / (c * f)}.jpg`, c, a);
})().catch(e => { console.error(e); process.exit(1); });
