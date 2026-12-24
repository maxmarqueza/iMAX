// Junta las respuestas con el dibujo: calcula medidas, las lleva con suavidad de una a otra, mueve la cámara para que todo quepa y pone las medidas encima.
// const P = plano(lienzo, capa, { orilla }); P.pide({ quiero, m2, andenes, oficinas, altura, energia, uso }); P.entra();
import { motor, Malla, camara, matriz } from "./motor.js"; import { nave, parque, lote, medidasNave, medidasParque, medidasLote, PASO, FONDO, SIERRA } from "./dibujos.js"; import * as p from "../../comun/laminas/piezas.js"; import { caja, tractor } from "../../../historia/src/portada/piezas.js";
const PI = Math.PI, lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], num = (v) => Math.round(v).toLocaleString("es-MX"), suave = (u) => u * u * (3 - 2 * u), azar = (i) => { const s = Math.sin(i * 91.7 + 4.3) * 43758.5453; return s - Math.floor(s); };
const PERNO = 13.5, EJE = 2.3, SEP = PERNO - EJE;

export function plano(lienzo, capa, { orilla = () => ({ l: 20, t: 20, r: 20, b: 20 }), poco = false, chico = false } = {}) {
  let G; try { G = motor(lienzo, { suave: !poco, nubes: chico ? 8 : 12, sombra: chico ? 1536 : 2560 }); } catch (e) { console.error(e); } if (!G) return null;
  // piezas que se repiten: se arman una vez y luego solo se acomodan
  const hoja = (fn) => { const M = p.escena(); fn(M); return new Malla().llena(M, null); }, de = (M0) => hoja((M) => M.mete(M0, p.mat())), Z = { caja: de(caja(true)), lisa: de(caja(false)), oscuro: de(tractor(.82, true)), claro: de(tractor(.06, true)), autoA: hoja((M) => p.auto(M, 0, 0, 0, { tinta: .05 })), autoB: hoja((M) => p.auto(M, 0, 0, 0, { tinta: .82 })), autoC: hoja((M) => p.auto(M, 0, 0, 0, { tinta: .3, alto: true })), gente: hoja((M) => p.persona(M, 0, 0)), carga: hoja((M) => p.montacargas(M, 0, 0)), arbol: hoja((M) => p.arbol(M, 0, 0, { h: 6.4, s: 3 })), arbolB: hoja((M) => p.arbol(M, 0, 0, { h: 5.6, s: 8 })) };
  const V = camara(-39, 36), base = new Malla(), cotas = [0, 1, 2].map(() => { const e = document.createElement("span"); e.className = "cota"; capa.append(e); return e; });
  let pide, modo = "", S = null, D = null, sale = 0, asoma = 1, apaga = 0, W = 0, H = 0, dpr = 2, quieto = 0, corre = 0, antes = 0, geo = true, primera = true, dentro = false, avisado = false, avisa;

  // ———— a dónde hay que llegar ————
  const metaDe = (q) => {
    if (q.quiero === "parque") { const m = medidasParque(q); return { modo: "parque", ...m }; } if (q.quiero === "lote") return { modo: "lote", ...medidasLote(q), uso: q.uso || "", energia: q.energia ? 1 : 0 };
    const m = medidasNave(q), H = lim(q.altura || 9, 4.5, 24); return { modo: "nave", ...m, H, paso: m.L / m.dientes, niv: q.oficinas || 0, patio: m.frente ? FONDO : 21, obra: q.quiero === "construir" ? 1 : 0, cerca: q.quiero === "comprar" ? 1 : 0, energia: q.energia ? 1 : 0, altura: q.altura ? 1 : 0 };
  };
  const lugar = (m, i) => { const libre = m.of ? m.of + 7 : 4, x1 = m.L - libre, x0 = 6, n = m.frente, w = Math.min(PASO * 1.5, (x1 - x0) / Math.max(1, n)); return x1 - w * (n - i - .5) - Math.max(0, (x1 - x0 - w * n) * .32); };
  function arranca(q) { D = metaDe(q); modo = D.modo; S = { ...D, andenes: [], v: [] }; if (modo === "nave") for (let i = 0; i < D.frente; i++) S.andenes.push({ x: lugar(D, i), a: 1, abre: (i * 7 + 2) % 5 === 3 }); if (modo === "nave") for (const i of ocupa(D)) S.v.push({ i, t: poco ? 1 : 0, espera: .9 + S.v.length * .22, alfa: poco ? 1 : 0 }); encuadra(1e9); geo = true; }
  const ocupa = (m) => { if (m.obra || !m.frente) return []; const n = Math.max(1, Math.min(7, Math.round(m.frente * .42))), o = []; for (let k = 0; k < n; k++) o.push(Math.min(m.frente - 1, Math.floor((k + .5) * m.frente / n))); return o; };

  // ———— cámara: todo cabe, pero una nave grande sí se ve más grande ————
  const caja3 = () => { const s = S, o = []; let x0, x1, y0, y1, z1; if (modo === "nave") { const c = s.cerca; x0 = -6 - 6 * c; x1 = s.L + 14 + 5 * Math.max(c, s.energia); y0 = -s.patio - 5 - 4 * c; y1 = s.W + 3 + 5 * c; z1 = s.H + SIERRA; for (const [x, y, z] of [[0, s.W, z1], [s.L, s.W, z1], [s.L, 0, z1], ...(s.obra > .3 ? [[(s.cubierto || 0) - 12, 2, z1 + 14]] : [])]) o.push([x, y, z]); } else if (modo === "parque") { x0 = 0; x1 = s.L; y0 = -4; y1 = s.W; o.push([0, s.W, 12], [s.L, 0, 14]); } else { x0 = -12; x1 = s.L + 15; y0 = -16; y1 = s.W; o.push([0, s.W, 6]); } for (const x of [x0, x1]) for (const y of [y0, y1]) o.push([x, y, 0]); return o; };
  function encuadra(dt) { const c = caja3(), x = c.map((q) => pp(q, V.R)), y = c.map((q) => pp(q, V.U)), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y), o = orilla(W / dpr, H / dpr), aw = W - (o.l + o.r) * dpr, ah = H - (o.t + o.b) * dpr, cabe = Math.min(aw / (x1 - x0), ah / (y1 - y0)), tope = (modo === "nave" ? 9.5 : 12) * dpr * Math.min(1, W / dpr / 620), k = Math.min(cabe, tope), e = 1 - Math.exp(-dt / 1000 * 6.5), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; V.k += (k - V.k) * e; const m = [0, 1, 2].map((i) => V.R[i] * cx + V.U[i] * cy); V.mira = V.mira.map((v, i) => v + (m[i] - v) * e); V.dx = (o.l - o.r) / 2 * dpr; V.dy = (o.t - o.b) / 2 * dpr; return Math.abs(k - V.k) / k + Math.hypot(...m.map((v, i) => v - V.mira[i])) / 60; }
  const enHoja = (q) => [W / 2 / dpr + (V.k * (pp(q, V.R) - pp(V.mira, V.R)) + V.dx) / dpr, H / 2 / dpr - (V.k * (pp(q, V.U) - pp(V.mira, V.U)) - V.dy) / dpr];

  // ———— un paso: todo se acerca a su meta ————
  function paso(dt) {
    let falta = 0; const e = poco ? 1 : 1 - Math.exp(-dt / 1000 * 6.2), va = (k, esc = 1) => { const d = D[k] - S[k]; if (Math.abs(d) < .002 * esc) S[k] = D[k]; else { S[k] += d * e; falta = Math.max(falta, Math.abs(d) / esc); geo = true; } };
    if (modo === "nave") {
      va("L", 10); va("W", 10); va("H", 2); va("paso", 2); va("of", 3); va("niv"); va("patio", 8); va("obra"); va("cerca"); va("energia"); va("altura");
      for (let i = S.andenes.length; i < D.frente; i++) S.andenes.push({ x: lugar(D, i) * (S.L / D.L), a: 0, abre: (i * 7 + 2) % 5 === 3 });
      S.andenes.forEach((d, i) => { const hay = i < D.frente, x = hay ? lugar(D, i) : d.x, a = hay ? 1 : 0, q = Math.abs(x - d.x) + Math.abs(a - d.a); if (q > .004) { d.x += (x - d.x) * e; d.a += (a - d.a) * e; geo = true; falta = Math.max(falta, q); } else { d.x = x; d.a = a; } }); while (S.andenes.length > D.frente && S.andenes.at(-1).a < .02) S.andenes.pop();
      const o = ocupa(D); for (const i of o) if (!S.v.some((v) => v.i === i && !v.fuera)) S.v.push({ i, t: poco ? 1 : 0, espera: .35 + (S.v.length % 4) * .16, alfa: poco ? 1 : 0 });
      for (const v of S.v) { v.fuera = !o.includes(v.i); if (v.fuera) { v.alfa = Math.max(0, v.alfa - dt / 260); falta = 1; } else if (v.espera > 0) { v.espera -= dt / 1000; falta = 1; } else if (v.t < 1 && (S.andenes[v.i]?.a || 0) > .86) { v.t = Math.min(1, v.t + dt / 2100); v.alfa = Math.min(1, v.t * 5); falta = 1; } else if (v.t < 1) falta = 1; } S.v = S.v.filter((v) => !v.fuera || v.alfa > 0);
    } else { va("L", 20); va("W", 20); if (modo === "lote") { va("energia"); if (S.uso !== D.uso) { S.uso = D.uso; geo = true; } } else if (S.franjas !== D.franjas) { S.franjas = D.franjas; S.W = D.W; geo = true; } }
    return Math.max(falta, encuadra(poco ? 1e9 : dt));
  }

  // ———— lo que va suelto: tráileres, autos, gente y árboles ————
  function sueltos(px) {
    const o = [], pon = (malla, x, y, g = 0, alfa = 1, z = 0) => o.push({ malla, m: matriz(p.mat(x, y, z, g * PI / 180)), alfa }), camion = (x, y, g, claro, alfa = 1) => { const a = g * PI / 180; pon(claro ? Z.lisa : Z.caja, x, y, g, alfa); pon(claro ? Z.claro : Z.oscuro, x - Math.sin(a) * PERNO, y + Math.cos(a) * PERNO, g, alfa); };
    if (modo === "nave") {
      const s = S; for (const v of s.v) { const d = s.andenes[v.i]; if (!d || v.alfa <= 0) continue; const u = suave(v.t), yr = -20.5 + (20.5 - .38) * u, R = (y) => p.rampaZ(y) * d.a, K = yr - PERNO, zk = R(K), ze = R(K + SEP), m = p.mat(d.x, K + SEP, ze, PI, Math.asin((zk - ze) / SEP)), c = (v.i * 5 + 1) % 3 === 0; for (let f = 0; f < 3; f++) m[f * 4 + 3] -= m[f * 4 + 1] * EJE; o.push({ malla: c ? Z.lisa : Z.caja, m: matriz(m), alfa: v.alfa }, { malla: c ? Z.claro : Z.oscuro, m: matriz(p.mat(d.x, K, zk, PI, Math.asin((R(K - 4.75) - zk) / 4.75))), alfa: v.alfa }); }
      const sinTrailer = s.v.every((v) => v.alfa < .5); if (sinTrailer && !s.v.length) camion(s.L * .42 + 11, -s.patio + 5.5, 90, false); const xo = s.L - s.of; if (s.of > 6) { const n = Math.min(5, Math.floor(s.of / 3)); for (let i = 0; i < n; i++) if (i !== 2) pon([Z.autoA, Z.autoB, Z.autoC, Z.autoA, Z.autoB][i], xo + 1.6 + i * 2.95, -13.8, i % 2 ? 180 : 0, lim(s.niv * 2)); }
      if (px > 2) { const m = (xo + s.L) / 2, g = [[m - .6, -10.4, 40], [m + .7, -10.9, 210]]; if (s.obra > .5) g.push([s.cubierto - 9, -4, 60], [s.cubierto - 8, -3.4, 200], [s.cubierto * .45, s.W * .3, 20]); else g.push([s.L * .3, -20, 80], [s.L * .3 + 1.2, -20.4, 250]); for (const [x, y, a] of g) pon(Z.gente, x, y, a, 1, .03); if (!s.obra) pon(Z.carga, Math.max(3, s.L * .12), -5.5, 160); }
      const n = Math.min(7, Math.max(2, Math.floor(s.W / 9))); if (!s.energia) for (let i = 0; i < n; i++) pon(i % 2 ? Z.arbolB : Z.arbol, s.L + 8.6, s.W * (i + .7) / n + 1, i * 70); else pon(Z.arbol, s.L + 9.5, s.W * .92, 0);
    } else if (modo === "parque") { const f = S.W / S.franjas; for (let k = 0; k < S.franjas; k++) { const m = f * (k + .5); camion(S.L * (.72 - k * .13) % (S.L - 40) + 14, m - 4.6, 90, k % 2 === 1); if (S.L > 240) camion(S.L * (.28 + k * .09), m + 4.6, -90, k % 2 === 0); } camion(S.L - 8, S.W * .3, 0, false); }
    else { const s = S; camion(s.L * .7, -10, 90, false); pon(Z.autoB, s.L * .22, -7.6, -90); if (s.uso !== "patio") { pon(Z.gente, s.L * .56 + .2, s.W * .46 - 1.1, 0); pon(Z.gente, s.L * .56 + 3, s.W * .46 - 2, 110); } else camion(s.L * .62, 8, 90, true); if (px > 2) { pon(Z.gente, s.L * .34, -2.6, 70); for (let i = 0; i < Math.min(6, s.L / 18); i++) pon(i % 2 ? Z.arbolB : Z.arbol, s.L + 6.5, s.W * (i + .6) / Math.min(6, s.L / 18), i * 50); } }
    return o;
  }
  // ———— medidas a escala: sus rayas van en el dibujo, su número encima ————
  function acota(M, px) {
    const g = { g: 1, t: .8 }, r = 4.5 / px, l = []; const linea = (a, b, tx, eje) => { M.hilo(a, b, g); for (const q of [a, b]) eje === "x" ? M.hilo([q[0], q[1] - r, q[2]], [q[0], q[1] + r, q[2]], g) : eje === "y" ? M.hilo([q[0] - r, q[1], q[2]], [q[0] + r, q[1], q[2]], g) : M.hilo([q[0] - r * .7, q[1] - r * .7, q[2]], [q[0] + r * .7, q[1] + r * .7, q[2]], g); l.push([a.map((v, i) => (v + b[i]) / 2), tx, eje]); };
    if (modo === "nave") { const s = S, y = -s.patio - 3.2 - (s.cerca > .02 ? 5.5 * s.cerca : 0) - 8 / px, x = s.L + 13.2 + 4 / px + 4.5 * s.cerca; linea([0, y, 0], [s.L, y, 0], `${num(D.L)} m`, "x"); linea([x, 0, 0], [x, s.W, 0], `${num(D.W)} m`, "y"); if (s.altura > .4) linea([-1.6 - 3 / px, 0, 0], [-1.6 - 3 / px, 0, s.H], `${+D.H.toFixed(1)} m libres`, "z"); }
    else { const y = modo === "lote" ? -17.5 - 6 / px : -4 - 8 / px, x = S.L + (modo === "lote" ? 12.5 : 0) + 7 / px; linea([0, y, 0], [S.L, y, 0], `${num(D.L)} m`, "x"); linea([x, 0, 0], [x, S.W, 0], `${num(D.W)} m`, "y"); } return l;
  }
  let L = [];
  function cuadro(ms) {
    corre = 0; const dt = Math.min(48, ms - antes || 16); antes = ms; if (!dentro || !S) return; if (!W) mide(); let falta;
    if (apaga) { asoma = Math.max(0, asoma - dt / 240); falta = 1; if (!asoma) { apaga = 0; arranca(pide); sale = 0; asoma = 1; G.limpia(); } } else falta = paso(dt); if (sale < 1.12) { sale = poco ? 1.12 : Math.min(1.12, sale + dt / (primera ? 1500 : 1000)); falta = 1; if (sale >= 1.12) primera = false; }
    const px = V.k / 2, cambia = geo; if (geo) { const M = p.escena(); ({ nave, parque, lote })[modo](M, S, px); L = acota(M, V.k / dpr); base.llena(M, V.F, 420 + S.L); geo = false; quieto = 0; }
    if (falta > .004) quieto = 0; else quieto += dt; const s = sueltos(px), c = [...base.caja]; if (modo !== "nave") c[5] = Math.max(c[5], 14); c[2] = Math.min(c[2], -1.3); c[5] += 1;
    G.pinta(V, [{ malla: base, alfa: asoma, fija: true }, ...s.map((q) => ({ ...q, alfa: q.alfa * asoma }))], { caja: c, sale: sale >= 1.12 ? 9 : sale, dt, cambia, completo: primera || quieto > 60, rapidez: sale < 1.12 ? 15 : falta > .05 ? 24 : 10 });
    const ve = sale > .9 && asoma > .9; cotas.forEach((e, i) => { const q = L[i]; e.classList.toggle("es-visible", !!q && ve); if (!q) return; const [x, y] = enHoja(q[0]); if (e.dataset.texto !== q[1]) e.dataset.texto = q[1]; e.dataset.eje = q[2]; e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }); avisa?.({ metro: V.k / dpr, D, modo });
    if (quieto > 110 && !avisado) { avisado = true; lienzo.dispatchEvent(new Event("quieto")); } else if (quieto < 60) avisado = false;
    if (quieto < 950) corre = requestAnimationFrame(cuadro); else lienzo.dispatchEvent(new Event("quieto"));
  }
  const sigue = () => { quieto = 0; if (!corre && dentro && S) { antes = performance.now(); corre = requestAnimationFrame(cuadro); } };
  function mide() { const w = lienzo.clientWidth, h = lienzo.clientHeight; if (!w || !h) return; const max = chico ? 2.4e6 : 5.2e6; dpr = Math.min(3, Math.max(2, devicePixelRatio || 1)); dpr = Math.min(dpr, Math.max(1.4, Math.sqrt(max / (w * h)))); W = Math.round(w * dpr); H = Math.round(h * dpr); G.mide(W, H); V.linea = 1.2; V.fino = lim(.36 * dpr, .66, 1); if (S) { encuadra(1e9); geo = true; } }
  new ResizeObserver(() => { if (Math.abs(lienzo.clientWidth * dpr - W) > 2 || Math.abs(lienzo.clientHeight * dpr - H) > 2) { mide(); sigue(); } }).observe(lienzo); lienzo.addEventListener("logo", sigue); lienzo.addEventListener("webglcontextlost", (e) => { e.preventDefault(); dentro = false; lienzo.dispatchEvent(new Event("perdido")); });
  return {
    pide(q) { pide = q; const m = metaDe(q); if (!S || (!dentro && sale === 0)) { mide(); arranca(q); return m; } if (m.modo !== modo && !apaga) { if (poco) { arranca(q); G.limpia(); } else apaga = 1; } else if (!apaga) { D = m; geo = true; } sigue(); return m; },
    // el rectángulo de la hoja que ocupa el dibujo, en puntos del lienzo
    marco() { const c = caja3().map((q) => enHoja(q).map((v) => v * dpr)), x = c.map((q) => q[0]), y = c.map((q) => q[1]), m = 6 * dpr; return [Math.max(0, Math.min(...x) - m), Math.max(0, Math.min(...y) - m), Math.min(W, Math.max(...x) + m), Math.min(H, Math.max(...y) + m)]; },
    // el dibujo ya terminado, listo para copiarse (hay que usarlo en el mismo instante)
    toma() { if (S && dentro) { sale = 9; for (let i = 0; i < 400 && paso(48) > .004; i++); quieto = 61; if (corre) cancelAnimationFrame(corre); quieto = 61; dentro = true; for (let i = 0; i < 2; i++) { antes = performance.now() - 48; quieto = 61; cuadro(performance.now()); } } return lienzo; }, medidas: () => L.map((q) => [q[1], ...enHoja(q[0]), q[2]]),
    entra() { dentro = true; sigue(); }, sigue, alCambiar(fn) { avisa = fn; }, estado: () => ({ modo, D, S, quieto, corre: !!corre }), G, V
  };
}
