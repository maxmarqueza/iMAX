#!/usr/bin/env node
// Junta la portada 3D en un solo archivo. Uso: node tools/build-historia.mjs [reticula | parque | capas | toma | viva | trama | recorrido] [--ver]
//   reticula: historia/src/reticula → historia/reticula.js, la nave en puntos reticulados sobre gris fino, sin interactividad (antes, si cambió la escena: node tools/luz-reticula.mjs)
//   parque: historia/src/parque → historia/parque.js, el parque industrial en partículas azules, una sola toma (sin three.js)
//   capas: el mismo código con la nave por capas (historia/src/capas) → historia/capas.js
//   toma: historia/src/toma → historia/toma.js, la portada de una sola toma renderizada con luz real (sin three.js)
//   viva (lo normal): historia/src/viva → historia/viva.js, la portada de un solo encuadre
//   trama: historia/src/trama → historia/trama.js, la portada en puntos de una sola tinta
//   recorrido: historia/src/app.js → historia/historia.js, la prueba con scroll (se guarda por sus encuadres)
import * as esbuild from "esbuild";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const recorrido = process.argv.includes("recorrido"), trama = process.argv.includes("trama"), toma = process.argv.includes("toma"), capas = process.argv.includes("capas"), parque = capas || process.argv.includes("parque"), reticula = process.argv.includes("reticula");
const op = {
  entryPoints: [path.join(raiz, reticula ? "historia/src/reticula/app.js" : recorrido ? "historia/src/app.js" : parque ? "historia/src/parque/app.js" : toma ? "historia/src/toma/app.js" : trama ? "historia/src/trama/app.js" : "historia/src/viva/app.js")], outfile: path.join(raiz, reticula ? "historia/reticula.js" : recorrido ? "historia/historia.js" : capas ? "historia/capas.js" : parque ? "historia/parque.js" : toma ? "historia/toma.js" : trama ? "historia/trama.js" : "historia/viva.js"), define: { __VIVA__: recorrido ? "false" : "true", __TRAMA__: trama ? "true" : "false", __CAPAS__: capas ? "true" : "false" },
  bundle: true, minify: true, format: "esm", target: ["es2020", "safari15"], legalComments: "none", nodePaths: [path.join(raiz, "tools/node_modules")],
  banner: { js: reticula ? "/* Portada IMAX en puntos reticulados. Se genera con tools/build-historia.mjs reticula */" : parque ? "/* Portada IMAX, el parque en partículas. Se genera con tools/build-historia.mjs */" : toma ? "/* Portada IMAX de una sola toma. Se genera con tools/build-historia.mjs */" : "/* Portada IMAX. Usa three.js (MIT), GSAP (gsap.com/standard-license) y Motion (MIT). Se genera con tools/build-historia.mjs */" }, logLevel: "info",
};
if (process.argv.includes("--ver")) { const c = await esbuild.context(op); await c.watch(); } else { await esbuild.build(op); console.log(Math.round(fs.statSync(op.outfile).size / 1024) + " KB"); }
