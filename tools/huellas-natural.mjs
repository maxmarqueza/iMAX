#!/usr/bin/env node
// Por dónde pasan las llantas de los tráileres en el patio de la portada natural: Blender las marca en el piso. Uso: node tools/huellas-natural.mjs (después de cambiar historia/src/natural/rutas.js y antes de hornear)
import fs from "node:fs"; import { patio, CICLO } from "../historia/src/natural/rutas.js"; import { SEP } from "../historia/src/portada/maniobra.js";
const L = []; for (let t = 0; t < CICLO; t += .1) for (const q of patio(t)) { if (q.quieto) continue; for (const [x, y, a] of [[q.x, q.y, q.g], [q.x - Math.sin(q.g) * 4.1, q.y + Math.cos(q.g) * 4.1, q.g], [q.x + Math.sin(q.c) * SEP, q.y - Math.cos(q.c) * SEP, q.c]]) for (const u of [-1, 1]) L.push([+(x + u * Math.cos(a)).toFixed(2), +(y + u * Math.sin(a)).toFixed(2)]); }
fs.writeFileSync(new URL("../historia/natural/huellas.json", import.meta.url), JSON.stringify(L)); console.log("LISTA", L.length);
