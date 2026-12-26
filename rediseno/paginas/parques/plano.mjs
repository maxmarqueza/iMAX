// Dibuja el parque de ejemplo y lo guarda en plano.css (la imagen) y plano.js (lo verde del Lote 4, que la escena enciende):  node plano.mjs [salida.svg]
// No es un parque real. Visto desde arriba, a escala: 1 unidad = 50 cm, lienzo de 1054×588 (527 × 294 m). Lo que se enciende encima (luces, rutas, tráiler) vive en index.escena.html e index.js.
// Medidas: caja de 53 pies, 2.6 × 16.15 m · nave de siete módulos de 15 × 45 m, un andén por módulo · rampa 12.4 m por fuera y 3.6 bajo techo · patio de 38 m · circuito de carga de 11 m, de un solo sentido, con curvas de 18 m de radio.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const aqui = path.dirname(fileURLToPath(import.meta.url)), n = v => +(+v).toFixed(1), ALTO = 588;
let semilla = 11; const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647, entre = (a, b) => a + (b - a) * azar();
const R = (x, y, w, h, c, r = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ""} class="${c}"/>`, P = (d, c) => `<path d="${d}" class="${c}"/>`, C = (x, y, r, c) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" class="${c}"/>`, serie = (k, f) => Array.from({ length: k }, (_, i) => f(i));
const Q = (t, a, b, c, d) => a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3;

// ---------- carretera y entrada: la caseta al centro, personal junto a ella y carga por las orillas ----------
const TR = [[44, -20, 64, 110, 74, 230, 62, 344], [62, 344, 52, 436, 26, 520, 14, 612]], CARRETERA = "M44-20C64 110 74 230 62 344S26 520 14 612";
const orilla = y => { let m = [1e9, 0]; for (const [a, b, c, d, e, f, g, h] of TR) for (let t = 0; t <= 1; t += .004) { const v = Math.abs(Q(t, b, d, f, h) - y); if (v < m[0]) m = [v, Q(t, a, c, e, g)]; } return m[1] + 25.4; };
const izq = y => n(orilla(y) + 5), sube = (a, b, paso) => { const s = []; for (let y = a; paso > 0 ? y <= b : y >= b; y += paso) s.push(`L${izq(y)} ${y}`); return s.join(""); };
const borde = []; for (let y = 438; y >= 150; y -= 12) borde.push(`L${n(orilla(y))} ${y}`);
const BOCA = `M${n(orilla(150))} 150C${n(orilla(200) + 3)} 200 108 269 148 270H150A46 46 0 0 0 196 224V364A46 46 0 0 0 150 318H148C108 319 ${n(orilla(388) + 3)} 388 ${n(orilla(438))} 438${borde.join("")}Z`;

// ---------- calles: el circuito de carga rodea todo; el bulevar, para personal y visitas, va por en medio ----------
const ANILLO = "M207 294V71A36 36 0 0 1 243 35H957A36 36 0 0 1 993 71V517A36 36 0 0 1 957 553H243A36 36 0 0 1 207 517Z", BULEVAR = "M196 280H904M196 308H904", GLORIA = "M956 294A26 26 0 1 1 904 294A26 26 0 1 1 956 294Z", ENLACE = "M956 294H993", CRUCES = "M474 280V308M726 280V308";

// ---------- lotes: tres arriba (1, 2, 3) y tres abajo (4, 5, 6); los de arriba son el espejo de los de abajo ----------
const NX = [243, 495, 747], NAVE = 210, MOD = 30, Y0 = 371, Y1 = 461, PAT = 537, ANDEN = 7.8;                                    // la nave va de Y0 (frente, al bulevar) a Y1 (andenes, al patio)
const LOTES = [[1, 0, 1], [2, 1, 1], [3, 2, 1], [4, 0, 0], [5, 1, 0], [6, 2, 0]].map(([num, c, arriba]) => ({ num, x: NX[c], arriba, a: [218, 474, 726][c], b: [474, 726, 982][c], sal: c === 2 ? 115 : 179, obra: num === 3 }));
const V = (l, y, h = 0) => l.arriba ? ALTO - y - h : y;                                                                          // la misma medida, del lado de arriba o del de abajo
const BOCAS = l => [l.x + 9, l.x + 170];                                                                                          // por dónde entra y sale el tráiler: 32 de ancho

// ---------- suelo y áreas verdes ----------
const VERDES = [`M${izq(26)} 26${sube(36, 134, 14)}C${n(izq(200) + 6)} 200 110 260.5 146 262H150A38 38 0 0 0 188 224V71Q188 26 233 21H${izq(21)}Z`, `M${izq(454)} 454C${n(izq(388) + 6)} 388 110 327.5 146 326H150A38 38 0 0 1 188 364V517Q188 562 233 567H${izq(567)}${sube(552, 468, -14)}Z`, "M236 16H1022Q1036 16 1036 30V558Q1036 572 1022 572H236V566H957Q1006 566 1006 517V71Q1006 22 957 22H236Z"];
const JARDINES = [...LOTES.filter(l => !l.obra).flatMap(l => [[l.x + 20, V(l, 323, 7), l.sal - 23, 7], ...(l.sal > 150 ? [[l.x + l.sal + 14, V(l, 323, 7), 34, 7]] : [])]), [236, 290.4, 229, 7.2], [483, 290.4, 234, 7.2], [735, 290.4, 152, 7.2]];
const LADOS = LOTES.filter(l => !l.obra).flatMap(l => [[l.a + (l.a === 218 ? 3 : 2), V(l, 358, 176), l.x - 12 - l.a - 3, 176], [l.x + 222, V(l, 358, 176), l.b - l.x - 224, 176]]);
const ORILLAS = LOTES.filter(l => !l.obra).flatMap(l => { const [e, s] = BOCAS(l); return [[l.x - 4, e - l.x + 2], [e + 34, s - e - 36], [s + 34, l.x + 214 - s - 34]].map(([x, w]) => [x, V(l, 538, 3), w, 3]); });
const LINDERO = `M${izq(14)} 14H1026Q1040 14 1040 28V560Q1040 574 1026 574H${izq(574)}${sube(560, 20, -20)}Z`;
const BARDA = `M139 265.8C108 264 ${n(izq(198) + 3)} 198 ${izq(140)} 140${sube(126, 20, -14)}L${izq(14)} 14H1026Q1040 14 1040 28V560Q1040 574 1026 574H${izq(574)}${sube(560, 448, -14)}C${n(izq(390) + 3)} 390 108 324 139 322.2`;
const suelo = [P(LINDERO, "tierra"), ...LOTES.map(l => R(l.a + 1, V(l, 318, 224), l.b - l.a - 2, 224, l.obra ? "suelta" : "lote")), ...VERDES.map(d => P(d, "verde")), ...JARDINES.map(j => R(...j, "verde", 3)), ...LADOS.map(j => R(...j, "verde", 3)), ...ORILLAS.map(j => R(...j, "verde", 1.5)), C(930, 294, 14.5, "verde")];

// ---------- arbolado: cada tamaño es una sola línea de puntos ----------
const T = { 3.6: [], 4.6: [], 6.2: [] }, arbol = (x, y, r, d = 1.4) => T[r].push([n(x + entre(-d, d)), n(y + entre(-d, d))]);
for (const [x, y, w, h] of JARDINES) for (let a = x + 6; a < x + w - 3; a += 14.4) arbol(a, y + h / 2, 3.6, .6);
for (const [x, y, w, h] of LADOS) for (let b = y + 10; b < y + h - 6; b += 15.6) arbol(x + w / 2, b, w > 11 ? 4.6 : 3.6, .8);
for (let x = 246; x < 1000; x += 15.4) { arbol(x, 19.4, 3.6, .8); arbol(x + 6, 568.8, 3.6, .8); } for (let y = 72; y < 520; y += 13.6) { arbol(1016, y, 3.6); arbol(1028, y + 6, 4.6); }
const SERVICIO = [106, 78, 92, 62], fuera = (x, y) => x > SERVICIO[0] - 8 && y > SERVICIO[1] - 8 && y < SERVICIO[1] + SERVICIO[3] + 8;
const pasto = (x0, y0, x1, y1, k, d) => { const L = []; for (let i = 0; i < 900 && L.length < k; i++) { const x = entre(x0, x1), y = entre(y0, y1); if (x < orilla(y) + 14 || (y > 180 && y < 408 && x < 128) || fuera(x, y) || L.some(q => Math.hypot(q[0] - x, q[1] - y) < d)) continue; L.push([x, y]); arbol(x, y, [4.6, 6.2, 6.2, 4.6][L.length % 4], 0); } };
pasto(100, 34, 180, 230, 20, 17); pasto(60, 362, 180, 554, 27, 17); arbol(925, 290, 4.6, .4); arbol(936, 292, 4.6, .4); arbol(929, 301, 4.6, .4);
const linea = (L, dx = 0, dy = 0) => L.map(([x, y]) => `M${n(x + dx)} ${n(y + dy)}h0`).join(""), copas = Object.entries(T).map(([r, L]) => { r = +r; const g = (d, c, k) => `<path d="${d}" class="${c}" stroke-width="${n(r * k)}"/>`; return g(linea(L, r * .34, r * .46), "copa-s", 2) + g(linea(L), "copa", 2) + g(linea(L, -r * .26, -r * .3), "copa-l", 1.12); }).join("");

// ---------- calles dibujadas ----------
const entradas = LOTES.filter(l => !l.obra).flatMap(l => [l.x + 10, l.x + l.sal + 6].map(x => `M${x} ${V(l, 316)}V${V(l, 346)}`)).join("");
const mueca = LOTES.filter(l => !l.obra).map(l => BOCAS(l).map(x => { const y = V(l, 536), s = l.arriba ? -1 : 1; return `M${x} ${y}v${2 * s}q0 ${5 * s} -5 ${6 * s}h42q-5 ${-1 * s} -5 ${-6 * s}v${-2 * s}Z`; }).join("")).join("");
const cebra = [...serie(5, k => R(198.4 + k * 4, 290.4, 2.2, 7.2, "cebra")), ...serie(5, k => R(224, 271.2 + k * 3.9, 7, 2.1, "cebra") + R(224, 299.2 + k * 3.9, 7, 2.1, "cebra"))];
const flecha = (x, y, g) => `<path d="M-6 0H4M.6-2.6 4.4 0 .6 2.6" transform="translate(${x} ${y})${g ? ` rotate(${g})` : ""}" class="l flecha"/>`, FLECHAS = [...[330, 600, 870].flatMap(x => [flecha(x, 547.5, 0), flecha(x, 558.5, 0), flecha(x, 29.5, 180), flecha(x, 40.5, 180)]), ...[140, 430].flatMap(y => [flecha(201.5, y, 90), flecha(212.5, y, 90), flecha(987.5, y, 270), flecha(998.5, y, 270)])];
const calles = [P(CARRETERA, "l c0"), P(CARRETERA, "l c1"), P(CARRETERA, "l c2"), P(BOCA, "boca"), P(entradas, "l e0"), P(ANILLO, "l v0"), P(BULEVAR, "l b0"), P(GLORIA, "l b0"), P(ENLACE, "l b0"), P(entradas, "l e1"), P(BOCA, "boca1"), P(ANILLO, "l v1"), P(BULEVAR, "l b1"), P(GLORIA, "l b1"), P(ENLACE, "l b1"), P(CRUCES, "l x1"), P(ANILLO, "l v2"), P(BULEVAR, "l b2"), P(mueca, "patio"), R(195, 268, 25, 52, "blanco"), ...cebra, ...FLECHAS];

// ---------- acceso: camellón con la caseta, isletas entre personal y carga, y un techo sobre los cuatro carriles ----------
const acceso = [R(104, 291, 86, 6, "isleta", 3), R(118, 280.4, 44, 2.6, "isleta", 1.3), R(118, 305, 44, 2.6, "isleta", 1.3), R(139, 268, 20, 58, "sombra", 3), R(136, 264, 20, 60, "techo", 3), R(139, 290.4, 14, 7.2, "caseta", 1.4)];

// ---------- naves con techo en diente de sierra, oficinas, patios y andenes ----------
const sombra = (x, y, w, h, d) => `<path d="M${n(x)} ${n(y + h)}l${d} ${d}h${n(w)}v${n(-h)}l${-d} ${-d}v${n(h)}Z" class="sombra"/>`;
const andenes = (x, k) => serie(k, i => x + i * MOD + ANDEN);
// una caja a la vez: [andén, con tracto]. Se dibuja antes que la nave, porque los últimos 3.6 m quedan bajo techo
const patio = (l, x, w, D, llenos) => { const y = l.arriba ? ALTO - Y1 : Y1, s = l.arriba ? -1 : 1; return [R(x, V(l, Y1, PAT - Y1), w, PAT - Y1, "patio", 2), P(serie(6, j => `M${n(x + w * (j + .5) / 6)} ${n(V(l, Y1 + 1))}v${s * (PAT - Y1 - 2)}`).join("") + `M${x + 1} ${V(l, Y1 + 38)}h${w - 2}`, "l junta"),
  ...D.map(a => `<rect x="${n(a - 4.6)}" y="${n(V(l, Y1, 25))}" width="9.2" height="25" fill="url(#rampa${l.arriba ? "n" : "s"})"/>`), P(D.map(a => `M${n(a - 5)} ${y}v${s * 25}M${n(a + 5)} ${y}v${s * 25}`).join(""), "l murete"), P(D.map(a => `M${n(a + 7.6)} ${n(y + s * 1.2)}h3.6`).join(""), "l puerta"),
  ...llenos.map(([i, t]) => `<use href="#${t ? "trailer" : "caja"}" transform="translate(${n(D[i])} ${n(y - s * 7.2)})${s < 0 ? " scale(1-1)" : ""}"/>`)].join(""); };
const nave = (l, x, k, ox, ow = 48) => { const w = k * MOD, y = V(l, Y0, 90), of = V(l, 356, 15); return [sombra(x, y, w, 90, 6), R(x, y, w, 90, "nave", 1), ...serie(k, j => `<rect x="${n(x + j * MOD)}" y="${y + .8}" width="${MOD}" height="88.4" fill="url(#falda)"/>`), P(serie(k, j => `M${n(x + j * MOD + 1.6)} ${y + 1.4}v87.2`).join(""), "l vidrio"), P(`M${x} ${l.arriba ? y + 89.4 : y + .6}h${w}`, "l ladrillo"), P(andenes(x, k).map(a => `M${n(a - 4.6)} ${l.arriba ? y : y + 90}h9.2`).join(""), "l cortina"),
  sombra(ox, of, ow, 15, 3), R(ox, of, ow, 15, "oficina", 1), P(serie(Math.floor((ow - 4) / 6.2), j => `M${n(ox + 3.6 + j * 6.2)} ${l.arriba ? of + 12.6 : of + 2.4}h3.6`).join(""), "l ventana")].join(""); };
const andador = (l, x) => R(x - 2.5, V(l, 353, 18), 5, 18, "anda", 1) + R(x - 4, V(l, 368, 3), 8, 3, "oficina");
const estac = l => { const y = V(l, 330.5, 23), w = l.sal + 14, k = Math.floor((l.sal - 19) / 5.4), x0 = l.x + 18, cy = l.arriba ? y + 11.8 : y + .8, G = { auto: [], auto2: [], auto3: [] }; for (let j = 0; j < k; j++) if (azar() > .28) G[["auto", "auto2", "auto", "auto3"][Math.floor(azar() * 4)]].push(`M${n(x0 + j * 5.4 + 2.7)} ${n(cy + 2.6)}v5`); return R(l.x + 3, y, w, 23, "estac", 3) + P(serie(k + 1, j => `M${n(x0 + j * 5.4)} ${n(cy)}v10.4`).join(""), "l cajon") + Object.entries(G).filter(([, L]) => L.length).map(([c, L]) => P(L.join(""), "l " + c)).join(""); };
// en obra: la plataforma con sus zapatas, columnas ya paradas y las primeras armaduras; el piso y el patio se cuelan después
const obra = l => { const x = l.x, y = V(l, Y0, 90), ejes = serie(8, i => x + i * MOD), marcos = serie(6, j => y + j * 18); return [R(x - 12, y - 10, 234, 110, "plataforma", 3), P(ejes.flatMap(a => marcos.map(b => `M${n(a - 2.4)} ${n(b)}h4.8`)).join(""), "l zapata"), P(marcos.map(b => `M${x} ${n(b)}H${x + 4 * MOD}`).join("") + `M${x + 1.6} ${y}v90M${x + MOD + 1.6} ${y}v90`, "l viga"), P(ejes.slice(0, 6).flatMap(a => marcos.map(b => `M${n(a - 1.2)} ${n(b)}h2.4`)).join(""), "l columna"), P(serie(9, i => `M${n(x + 3 + i * 3.2)} ${y}v90M${n(x + 33 + i * 3.2)} ${y}v54`).join(""), "l polin"),
  R(x + 128, y + 104, 12, 7, "grua", 2), P(`M${x + 134} ${y + 107.5}L${x + 122} ${y + 57}`, "l pluma"), R(x + 176, y - 26, 26, 9, "oficina", 1), R(x + 40, y - 24, 28, 3, "material"), R(x + 40, y - 19, 28, 3, "material"), P(`M${x + 25} ${y - 13}V45`, "l camino")].join(""); };
const D = (x, k = 7) => andenes(x, k), [L1, L2, L3, L4, L5, L6] = LOTES;
const lotes = [patio(L1, 233, 230, [...D(243, 3), ...D(363, 3)], [[0, 1], [2, 0], [3, 0], [4, 1]]), patio(L2, 485, 230, D(495), [[0, 0], [2, 1], [3, 0], [6, 1]]), patio(L4, 233, 230, D(243), [[3, 0], [4, 1], [6, 0]]), patio(L5, 485, 230, D(495), [[1, 1], [2, 0], [4, 0], [5, 1]]), patio(L6, 737, 230, D(747), [[0, 0], [1, 0], [4, 1], [6, 0]]),
  ...LOTES.filter(l => !l.obra).map(estac), andador(L1, 275), andador(L1, 395), andador(L2, 555), andador(L4, 303), andador(L5, 555), andador(L6, 807),
  nave(L1, 243, 3, 297, 34), nave(L1, 363, 3, 417, 34), nave(L2, 495, 7, 645), obra(L3), nave(L4, 243, 7, 393), nave(L5, 495, 7, 645), nave(L6, 747, 7, 897)];
const [sx, sy, sw, sh] = SERVICIO, servicios = [R(sx, sy, sw, sh, "estac", 4), C(sx + 24, sy + 33, 15, "sombra"), C(sx + 22, sy + 31, 15, "tanque"), C(sx + 22, sy + 31, 10, "tanque2"), R(sx + 46, sy + 12, 26, 38, "sub", 2), ...[16, 28, 40].map(y => R(sx + 50, sy + y, 18, 6, "trafo", 1))];

const estilo = `.l{fill:none}.tierra{fill:#eceff2}.lote{fill:#f5f6f8}.suelta{fill:#efe8da}.verde{fill:#dbe7d5}.barda{stroke:#9aa6b6;stroke-width:1.5}.copa,.copa-l,.copa-s{fill:none;stroke-linecap:round}.copa{stroke:#93b788}.copa-l{stroke:#b2d0a6}.copa-s{stroke:#0b1220;stroke-opacity:.13}
.c0{stroke:#e2d5ab;stroke-width:54}.c1{stroke:#f3e9cb;stroke-width:51}.c2{stroke:#fff;stroke-width:2.6;stroke-dasharray:14 10}.boca{fill:#fff;stroke:#d3dae3;stroke-width:2.6}.boca1,.blanco{fill:#fff}
.v0{stroke:#d3dae3;stroke-width:24.6}.v1{stroke:#fff;stroke-width:22}.v2{stroke:#c9d1db;stroke-width:1;stroke-dasharray:7 6}.b0{stroke:#d3dae3;stroke-width:22.6}.b1{stroke:#fff;stroke-width:20}.b2{stroke:#c9d1db;stroke-width:.9;stroke-dasharray:7 6}.x1{stroke:#fff;stroke-width:14}.e0{stroke:#d3dae3;stroke-width:14}.e1{stroke:#fff;stroke-width:12}.flecha{stroke:#b3becb;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.cebra{fill:#c6cfda}.isleta{fill:#c6cfda}.techo{fill:#fff;stroke:#b8c1cd;stroke-width:.8}.caseta{fill:#0b1220}.sombra{fill:#0b1220;fill-opacity:.13}
.nave{fill:#fff}.vidrio{stroke:#a9c8ec;stroke-width:3.2}.ladrillo{stroke:#b9785c;stroke-width:1.7}.oficina{fill:#eaf0f8;stroke:#c4d2e4;stroke-width:.6}.ventana{stroke:#6f98cb;stroke-width:2}.anda{fill:#fff}.puerta{stroke:#8b97a7;stroke-width:1.6}
.patio{fill:#dde2e9}.junta{stroke:#ccd3dd;stroke-width:.7}.murete{stroke:#e6bd4f;stroke-width:.9}.cortina{stroke:#566172;stroke-width:2.2}.estac{fill:#e6eaef}.cajon{stroke:#fff;stroke-width:.8}.auto,.auto2,.auto3{stroke-width:3.6;stroke-linecap:round}.auto{stroke:#9aa6b6}.auto2{stroke:#4d76b0}.auto3{stroke:#fff}
.caja{fill:#fff;stroke:#a9b4c2;stroke-width:.6}.costilla{stroke:#d9dfe7;stroke-width:.5}.tractor{fill:#0b1220}.parabrisas{fill:#7f8b9c}.plataforma{fill:#e2d8c4}.zapata{stroke:#cfc3aa;stroke-width:4.8}.viga{stroke:#c0ab80;stroke-width:1.2}.columna{stroke:#8a6a3d;stroke-width:2.4}.polin{stroke:#d9cba9;stroke-width:.6}.grua{fill:#e0a92e}.pluma{stroke:#c98f1c;stroke-width:1.8;stroke-linecap:round}.material{fill:#c0ab80}.camino{stroke:#e2d8c4;stroke-width:14}
.tanque{fill:#dfe8f4;stroke:#b9c9de;stroke-width:.8}.tanque2{fill:#fff}.sub{fill:#d3dae3;stroke:#b8c1cd;stroke-width:.7}.trafo{fill:#8b97a7}`.replace(/\n/g, "");
const cajaSvg = `<path d="M-2 1.6h5.4v32h-5.4z" class="sombra"/><rect x="-2.6" width="5.2" height="32.3" rx=".7" class="caja"/><path d="M-2.6 8h5.2M-2.6 14h5.2M-2.6 20h5.2M-2.6 26h5.2" class="l costilla"/>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1054 588" width="1054" height="588"><style>${estilo}</style><defs><linearGradient id="rampas" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f8b9c"/><stop offset="1" stop-color="#d3dae3"/></linearGradient><linearGradient id="rampan" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7f8b9c"/><stop offset="1" stop-color="#d3dae3"/></linearGradient><linearGradient id="falda"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe6ee"/></linearGradient><g id="caja">${cajaSvg}</g><g id="trailer"><rect x="-1.6" y="28" width="3.2" height="8" class="tractor"/>${cajaSvg}<rect x="-2.5" y="34.4" width="5" height="9" rx="1.3" class="tractor"/><rect x="-2" y="39.4" width="4" height="1.7" rx=".5" class="parabrisas"/></g></defs><path d="M0 0h1054v588H0z" fill="#e3e7ec"/>${[...suelo, ...calles, P(BARDA, "l barda"), ...servicios, ...lotes, copas, ...acceso].join("")}</svg>`;

const url = "data:image/svg+xml," + svg.replace(/"/g, "'").replace(/[%#<>{}]/g, c => encodeURIComponent(c));
fs.writeFileSync(path.join(aqui, "plano.css"), `/* Lo escribe plano.mjs; no se edita a mano. El parque de ejemplo, a escala: 1 unidad = 50 cm. */\n.parques { --plano: url("${url}"); }\n`);
// los árboles del jardín de Tu nave, en tres tandas, para encenderlos en su turno: [radio, puntos]
const cerca = Object.entries(T).flatMap(([r, L]) => L.filter(([x, y]) => y > 322 && y < 560 && x < 474).map(([x, y]) => [+r, x, y])), tandas = [0, 1, 2].map(i => { const g = {}; cerca.filter((_, k) => k % 3 === i).forEach(([r, x, y]) => (g[r] ??= []).push([x, y])); return g; });
const caja4 = ([x, y, w, h]) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`, verde = VERDES[1] + [...JARDINES, ...LADOS].filter(([x, y]) => y > 318 && x < 474).map(caja4).join("");
fs.writeFileSync(path.join(aqui, "plano.js"), `// Lo escribe plano.mjs; no se edita a mano. Lo verde del Lote 4 y de su orilla: el trazo y los árboles, en tres tandas de { radio: [[x, y], …] }\nexport const VERDE = ${JSON.stringify(verde)};\nexport const COPAS = ${JSON.stringify(tandas)};\n`);
if (process.argv[2]) fs.writeFileSync(process.argv[2], svg);
console.log("plano:", (svg.length / 1024).toFixed(1), "KB,", (svg.match(/<(rect|path|circle|use)/g) || []).length, "trazos; en la hoja de estilos,", (url.length / 1024).toFixed(1), "KB");
