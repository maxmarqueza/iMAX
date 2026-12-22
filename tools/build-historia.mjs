#!/usr/bin/env node
// Junta la portada 3D en un solo archivo. Uso: node tools/build-historia.mjs [viva | recorrido] [--ver]
//   viva (lo normal): historia/src/viva → historia/viva.js, la portada de un solo encuadre
//   recorrido: historia/src/app.js → historia/historia.js, la prueba con scroll (se guarda por sus encuadres)
import * as esbuild from "esbuild";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const recorrido = process.argv.includes("recorrido");
const op = {
  entryPoints: [path.join(raiz, recorrido ? "historia/src/app.js" : "historia/src/viva/app.js")], outfile: path.join(raiz, recorrido ? "historia/historia.js" : "historia/viva.js"), define: { __VIVA__: recorrido ? "false" : "true" },
  bundle: true, minify: true, format: "esm", target: ["es2020", "safari15"], legalComments: "none", nodePaths: [path.join(raiz, "tools/node_modules")],
  banner: { js: "/* Portada IMAX. Usa three.js (MIT), GSAP (gsap.com/standard-license) y Motion (MIT). Se genera con tools/build-historia.mjs */" }, logLevel: "info",
};
if (process.argv.includes("--ver")) { const c = await esbuild.context(op); await c.watch(); } else { await esbuild.build(op); console.log(Math.round(fs.statSync(op.outfile).size / 1024) + " KB"); }
