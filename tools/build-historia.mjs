#!/usr/bin/env node
// Junta la portada 3D (historia/src) en un solo archivo: historia/historia.js. Uso: node tools/build-historia.mjs [--ver]
import * as esbuild from "esbuild";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const op = {
  entryPoints: [path.join(raiz, "historia/src/app.js")], outfile: path.join(raiz, "historia/historia.js"),
  bundle: true, minify: true, format: "esm", target: ["es2020", "safari15"], legalComments: "none", nodePaths: [path.join(raiz, "tools/node_modules")],
  banner: { js: "/* Portada IMAX. Usa three.js (MIT), GSAP (gsap.com/standard-license) y Motion (MIT). Se genera con tools/build-historia.mjs */" }, logLevel: "info",
};
if (process.argv.includes("--ver")) { const c = await esbuild.context(op); await c.watch(); } else { await esbuild.build(op); console.log(Math.round(fs.statSync(op.outfile).size / 1024) + " KB"); }
