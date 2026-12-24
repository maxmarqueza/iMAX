// Dibuja el plano de ejemplo del parque y lo guarda en plano.svg:  node plano.mjs
// No es un parque real. Visto desde arriba: 1 unidad = 40 cm, lienzo de 1054×588. Lo que se enciende encima (luces, rutas, tráiler) vive en la página.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const aqui = path.dirname(fileURLToPath(import.meta.url)), n = v => +(+v).toFixed(1);
let semilla = 11; const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647, entre = (a, b) => a + (b - a) * azar();
const R = (x, y, w, h, c, r = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ""} class="${c}"/>`, P = (d, c) => `<path d="${d}" class="${c}"/>`, C = (x, y, r, c) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" class="${c}"/>`;
const Q = (t, a, b, c, d) => a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3;

// ---------- carretera y entrada ----------
const TR = [[44, -20, 64, 110, 74, 230, 62, 344], [62, 344, 52, 436, 26, 520, 14, 612]], CARRETERA = `M44-20C64 110 74 230 62 344S26 520 14 612`;
const orilla = y => { let m = [1e9, 0]; for (const [a, b, c, d, e, f, g, h] of TR) for (let t = 0; t <= 1; t += .004) { const v = Math.abs(Q(t, b, d, f, h) - y); if (v < m[0]) m = [v, Q(t, a, c, e, g)]; } return m[1] + 25.4; };
const borde = []; for (let y = 398; y >= 190; y -= 13) borde.push(`L${n(orilla(y))} ${y}`);
const BOCA = `M${n(orilla(190))} 190C${n(orilla(226) + 1)} 226 100 270 134 270H198V318H134C100 318 ${n(orilla(360) + 1)} 362 ${n(orilla(398))} 398${borde.join("")}Z`;

// ---------- calles interiores ----------
const ANILLO = "M207 294V63Q207 41 229 41H971Q993 41 993 63V525Q993 547 971 547H229Q207 547 207 525Z", BULEVAR = "M196 280H904M196 308H904", GLORIA = "M956 294A26 26 0 1 1 904 294A26 26 0 1 1 956 294Z", ENLACE = "M956 294H993", CRUCES = "M480 280V308M732 280V308";
const NX = [240, 492, 744], AN = 216, AL = 104, ARR = 112, ABA = 372;
const entradas = NX.flatMap(x => [`M${x + 8} 318V341M${x + (x === 744 ? 128 : 146)} 318V341`, `M${x + 8} 270V247M${x + (x === 744 ? 128 : 146)} 270V247`]).join("");

// ---------- suelo y áreas verdes ----------
const izq = y => n(orilla(y) + 5); const lado = (a, b, paso) => { const s = []; for (let y = a; paso > 0 ? y <= b : y >= b; y += paso) s.push(`L${izq(y)} ${y}`); return s.join(""); };
const VERDES = [`M${izq(26)} 26${lado(36, 176, 14)}Q${izq(210) + 4} 252 134 262H192V62Q192 26 230 26Z`, `M${izq(420)} 420Q${izq(372) + 6} 330 134 326H192V526Q192 562 230 562H${izq(562)}${lado(548, 424, -14)}Z`, "M232 15.5H984Q1010 15.5 1010 26V28H232Z", "M232 560H1010V563Q1010 572.5 1000 572.5H232Z", "M1007.5 60H1030Q1038 60 1038 68V520Q1038 528 1030 528H1007.5Z"];
const JARDINES = [...NX.flatMap(x => { const f = x === 744 ? 118 : 136; return [[x + 14.5, 322.5, f - 5, 8], [x + 14.5, 257.5, f - 5, 8], ...(x === 744 ? [] : [[x + 152.5, 322.5, 74, 8], [x + 152.5, 257.5, 74, 8]])]; }), [224, 290.3, 248, 7.4], [488, 290.3, 236, 7.4], [740, 290.3, 150, 7.4]];
const LINDERO = `M${izq(14)} 14H1026Q1040 14 1040 28V560Q1040 574 1026 574H${izq(574)}${lado(560, 20, -20)}Z`;
const suelo = [P(LINDERO, "tierra"), ...NX.flatMap(x => [R(x - 12, 57, 240, 208, "lote", 5), R(x - 12, 323, 240, 208, "lote", 5)]), ...VERDES.map(d => P(d, "verde")), ...JARDINES.map(j => R(...j, "verde", 3.6)), C(930, 294, 14.5, "verde")];

// ---------- arbolado: cada tamaño es una sola línea de puntos ----------
const T = { 3.6: [], 4.6: [], 6.2: [] }, arbol = (x, y, r, d = 1.4) => T[r].push([n(x + entre(-d, d)), n(y + entre(-d, d))]);
for (const [x, y, w, h] of JARDINES) for (let a = x + 6; a < x + w - 3; a += 14.4) arbol(a, y + h / 2, 3.6, .7);
for (let x = 240; x < 1000; x += 15.4) { arbol(x, 21.6, 3.6); arbol(x + 6, 566.2, 3.6); } for (let y = 72; y < 520; y += 13.6) { arbol(1016, y, 3.6); arbol(1029, y + 6, 4.6); }
const pasto = (x0, y0, x1, y1, k, d) => { const L = []; for (let i = 0; i < 900 && L.length < k; i++) { const x = entre(x0, x1), y = entre(y0, y1); if (x < orilla(y) + 14 || L.some(q => Math.hypot(q[0] - x, q[1] - y) < d) || Math.hypot(x - 146, y - 120) < 44) continue; L.push([x, y]); arbol(x, y, [4.6, 6.2, 6.2, 4.6][L.length % 4], 0); } };
pasto(100, 36, 184, 252, 24, 17); pasto(60, 344, 184, 552, 30, 17); arbol(925, 290, 4.6, .4); arbol(936, 292, 4.6, .4); arbol(929, 301, 4.6, .4);
const linea = (L, dx = 0, dy = 0) => L.map(([x, y]) => `M${n(x + dx)} ${n(y + dy)}h0`).join(""), copas = Object.entries(T).map(([r, L]) => { r = +r; const g = (d, c, k) => `<path d="${d}" class="${c}" stroke-width="${n(r * k)}"/>`; return g(linea(L, r * .34, r * .46), "copa-s", 2) + g(linea(L), "copa", 2) + g(linea(L, -r * .26, -r * .3), "copa-l", 1.12); }).join("");

// ---------- calles dibujadas ----------
const cebra = []; for (const [x, y, v] of [[198, 263, 1], [198, 325, 1], [222, 271, 0], [222, 299, 0]]) for (let k = 0; k < (v ? 5 : 5); k++) cebra.push(v ? R(x + .6 + k * 3.8, y - 2.6, 2, 5.4, "cebra") : R(x - 2.6, y + 1 + k * 3.8, 5.4, 2, "cebra"));
const calles = [P(CARRETERA, "l c0"), P(CARRETERA, "l c1"), P(CARRETERA, "l c2"), P(BOCA, "boca"), P(entradas, "l e0"), P(ANILLO, "l v0"), P(BULEVAR, "l b0"), P(GLORIA, "l b0"), P(ENLACE, "l b0"), P(entradas, "l e1"), P(BOCA, "boca1"), P(ANILLO, "l v1"), P(BULEVAR, "l b1"), P(GLORIA, "l b1"), P(ENLACE, "l b1"), P(CRUCES, "l x1"), P(ANILLO, "l v2"), P(BULEVAR, "l b2"), R(195, 268.4, 24, 51.2, "blanco"), ...cebra, R(110, 292.4, 76, 3.2, "isleta", 1.6)];

// ---------- acceso: isletas, techo y caseta ----------
const acceso = [R(126, 280.4, 40, 2.6, "isleta", 1.3), R(126, 305, 40, 2.6, "isleta", 1.3), R(139, 266, 20, 58, "sombra", 3), R(136, 262, 20, 58, "techo", 3), R(140, 284, 12, 20, "caseta", 2)];

// ---------- naves con techo en diente de sierra, oficinas, patios y andenes ----------
const sombra = (x, y, w, h, d) => `<path d="M${n(x)} ${n(y + h)}l${d} ${d}h${n(w)}v${n(-h)}l${-d} ${-d}v${n(h)}Z" class="sombra"/>`;
const nave = (x, y, w, h, arriba, der) => { const k = Math.round(w / 18), p = w / k, s = [sombra(x, y, w, h, 6), R(x, y, w, h, "nave", 1)]; for (let j = 0; j < k; j++) s.push(`<rect x="${n(x + j * p)}" y="${y + .8}" width="${n(p)}" height="${h - 1.6}" fill="url(#falda)"/>`); s.push(P(Array.from({ length: k }, (_, j) => `M${n(x + (j + 1) * p - 2)} ${y + 1.4}v${h - 2.8}`).join(""), "l vidrio"), P(`M${x} ${arriba ? y + h - .6 : y + .6}h${w}`, "l ladrillo")); const ox = der ? x + w - 66 : x + 18, oy = arriba ? y + h : y - 13; s.push(sombra(ox, oy, 48, 13, 3), R(ox, oy, 48, 13, "oficina", 1), P(Array.from({ length: 7 }, (_, j) => `M${n(ox + 3.6 + j * 6.2)} ${arriba ? oy + 10.6 : oy + 2.4}h3.6`).join(""), "l ventana")); return s.join(""); };
const caja = (x, y, s, t) => `<use href="#${t ? "trailer" : "caja"}" transform="translate(${n(x)} ${n(y)})${s < 0 ? " scale(1-1)" : ""}"/>`;
const patio = (x, y, w, arriba, llenos, obra) => { const s = [R(x - 6, y, w + 12, 54, "patio", 3), P(Array.from({ length: 6 }, (_, j) => `M${n(x - 6 + (w + 12) * (j + .5) / 6)} ${y + 1}v52`).join("") + `M${x - 5} ${y + 27}h${w + 10}`, "l junta")]; if (!obra) { const p = (w - 24) / 12; for (let j = 0; j < 12; j++) { const ax = x + 14 + j * p, ay = arriba ? y + 34 : y; s.push(`<rect x="${n(ax)}" y="${ay}" width="${n(p - 4)}" height="20" fill="url(#rampa${arriba ? "n" : "s"})"/>`); } s.push(P(Array.from({ length: 12 }, (_, j) => `M${n(x + 14 + j * p)} ${arriba ? y + 53 : y + 1}h${n(p - 4)}`).join(""), "l cortina")); llenos.forEach((j, i) => s.push(caja(x + 20 + j * p, arriba ? y + 53.4 : y + .6, arriba ? -1 : 1, i % 3 === 0))); } return s.join(""); };
const estac = (x, w, arriba) => { const y = arriba ? 231 : 335.5, s = [R(x, y, w, 21.5, "estac", 3)], cy = arriba ? y + .8 : y + 10.4, k = Math.floor((w - 26) / 6.2), x0 = x + 13, G = { auto: [], auto2: [], auto3: [] }; s.push(P(Array.from({ length: k + 1 }, (_, j) => `M${n(x0 + j * 6.2)} ${n(cy)}v10.4`).join(""), "l cajon")); for (let j = 0; j < k; j++) if (azar() > .3) G[["auto", "auto2", "auto", "auto3"][Math.floor(azar() * 4)]].push(`M${n(x0 + j * 6.2 + 3.1)} ${n(cy + 2.7)}v4.8`); for (const c in G) if (G[c].length) s.push(P(G[c].join(""), "l " + c)); return s.join(""); };
const obra = (x, y, w, h) => { const px = [], c = []; for (let j = 0; j <= 9; j++) px.push(`M${n(x + w * j / 9)} ${y}v${h}`); for (let j = 0; j <= 4; j++) px.push(`M${x} ${n(y + h * j / 4)}h${w}`); for (let i = 0; i <= 9; i++) for (let j = 0; j <= 4; j++) c.push(`M${n(x + w * i / 9 - 1.6)} ${n(y + h * j / 4)}h3.2`); return R(x, y, w, h, "firme", 1) + P(px.join(""), "l viga") + P(c.join(""), "l columna"); };
const lotes = [patio(240, 58, AN, true, [1, 2, 4, 7, 8, 10]), patio(492, 58, AN, true, [0, 2, 3, 6, 9, 11]), patio(744, 58, AN, true, [], true), patio(240, 476, AN, false, [0, 1, 3, 8, 9, 11]), patio(492, 476, AN, false, [1, 4, 5, 7, 10]), patio(744, 476, AN, false, [2, 3, 6, 9]), estac(244, 154, true), estac(496, 154, true), estac(748, 136, true), estac(244, 154, false), estac(496, 154, false), estac(748, 136, false), nave(240, ARR, 104, AL, true, false), nave(352, ARR, 104, AL, true, true), nave(492, ARR, AN, AL, true, true), obra(744, ARR, AN, AL), nave(240, ABA, AN, AL, false, true), nave(492, ABA, AN, AL, false, true), nave(744, ABA, AN, AL, false, true)];
const servicios = [C(136, 107, 17, "sombra"), C(133, 103, 17, "tanque"), C(133, 103, 11, "tanque2"), R(154, 116, 26, 32, "sub", 2), R(157.6, 120, 18.8, 5.6, "trafo", 1), R(157.6, 129.2, 18.8, 5.6, "trafo", 1), R(157.6, 138.4, 18.8, 5.6, "trafo", 1)];

const estilo = `.l{fill:none}.tierra{fill:#eceff2}.lote{fill:#f5f6f8}.verde{fill:#dbe7d5}.copa,.copa-l,.copa-s{fill:none;stroke-linecap:round}.copa{stroke:#93b788}.copa-l{stroke:#b2d0a6}.copa-s{stroke:#0b1220;stroke-opacity:.13}
.c0{stroke:#e2d5ab;stroke-width:54}.c1{stroke:#f3e9cb;stroke-width:51}.c2{stroke:#fff;stroke-width:2.6;stroke-dasharray:14 10}.boca{fill:#fff;stroke:#d3dae3;stroke-width:2.6}.boca1,.blanco{fill:#fff}
.v0{stroke:#d3dae3;stroke-width:24.6}.v1{stroke:#fff;stroke-width:22}.v2{stroke:#c9d1db;stroke-width:1;stroke-dasharray:7 6}.b0{stroke:#d3dae3;stroke-width:22.6}.b1{stroke:#fff;stroke-width:20}.b2{stroke:#c9d1db;stroke-width:.9;stroke-dasharray:7 6}.x1{stroke:#fff;stroke-width:14}.e0{stroke:#d3dae3;stroke-width:11}.e1{stroke:#fff;stroke-width:9}
.cebra{fill:#c6cfda}.isleta{fill:#c6cfda}.techo{fill:#fff;stroke:#b8c1cd;stroke-width:.8}.caseta{fill:#0b1220}.sombra{fill:#0b1220;fill-opacity:.13}
.nave{fill:#fff}.vidrio{stroke:#b9d2ef;stroke-width:3.6}.ladrillo{stroke:#b9785c;stroke-width:1.7}.oficina{fill:#eaf0f8;stroke:#c4d2e4;stroke-width:.6}.ventana{stroke:#6f98cb;stroke-width:2}
.patio{fill:#dde2e9}.junta{stroke:#ccd3dd;stroke-width:.7}.cortina{stroke:#566172;stroke-width:2.2}.estac{fill:#e6eaef}.cajon{stroke:#fff;stroke-width:.8}.auto,.auto2,.auto3{stroke-width:4;stroke-linecap:round}.auto{stroke:#9aa6b6}.auto2{stroke:#4d76b0}.auto3{stroke:#fff}
.caja{fill:#fff;stroke:#b3bdca;stroke-width:.6}.costilla{stroke:#d9dfe7;stroke-width:.6}.tractor{fill:#0b1220}.parabrisas{fill:#7f8b9c}.firme{fill:#e4e8ed}.viga{stroke:#c0ab80;stroke-width:1.2}.columna{stroke:#8a6a3d;stroke-width:3.2}
.tanque{fill:#dfe8f4;stroke:#b9c9de;stroke-width:.8}.tanque2{fill:#fff}.sub{fill:#dde2e9;stroke:#b8c1cd;stroke-width:.7}.trafo{fill:#8b97a7}`.replace(/\n/g, "");
const cajaSvg = `<path d="M-3.4 2h8.4v33h-8.4z" class="sombra"/><rect x="-4" width="8" height="33" rx="1" class="caja"/><path d="M-4 5.5h8M-4 11h8M-4 16.5h8M-4 22h8M-4 27.5h8" class="l costilla"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1054 588" width="1054" height="588"><style>${estilo}</style><defs><linearGradient id="rampas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f9bab"/><stop offset="1" stop-color="#dde2e9" stop-opacity="0"/></linearGradient><linearGradient id="rampan" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8f9bab"/><stop offset="1" stop-color="#dde2e9" stop-opacity="0"/></linearGradient><linearGradient id="falda"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e8ef"/></linearGradient><g id="caja">${cajaSvg}</g><g id="trailer">${cajaSvg}<rect x="-3.7" y="34.4" width="7.4" height="9.6" rx="2" class="tractor"/><rect x="-3" y="39.6" width="6" height="2.2" rx=".8" class="parabrisas"/></g></defs><path d="M0 0h1054v588H0z" fill="#e3e7ec"/>${[...suelo, ...calles, ...servicios, ...lotes, copas, ...acceso].join("")}</svg>\n`;
fs.writeFileSync(path.join(aqui, "plano.svg"), svg);
console.log("plano.svg", (svg.length / 1024).toFixed(1), "KB,", (svg.match(/<(rect|path|circle|use)/g) || []).length, "trazos");
// lo que la página necesita para encender piezas, con las mismas medidas
if (process.argv.includes("--datos")) console.log(JSON.stringify({ BOCA, ANILLO, BULEVAR, GLORIA, VERDES, JARDINES: JARDINES.map(j => j.map(n)), copas: Object.fromEntries(Object.entries(T).map(([r, L]) => [r, linea(L)])) }, null, 1));
