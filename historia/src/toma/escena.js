// Director de la toma: carga por partes, avance de obra, techo que se abre, día y noche, cámara y orden de dibujo
import { crearGL, comparaSombras } from "./gl.js";
import { CAMPOS } from "./comun.js";
import { crearCamara } from "./camara.js";
import { programaFondo } from "./fondo.js";
import { crearPiezas } from "./piezas.js";
import { crearMallas } from "./mallas.js";
import { crearActores } from "./actores.js";
import { crearChispas } from "./chispas.js";
import { imagen, geometria, datos } from "./datos.js";
import { lim, paso, lin, mez, sale, suave } from "../util.js";

export const ETAPAS = [[0, "Plano"], [.2, "Terreno"], [.4, "Cimentación"], [.6, "Estructura"], [.8, "Muros y techo"], [1, "Operación"]];
const VEL = 1.0, mez3 = (a, b, t) => [mez(a[0], b[0], t), mez(a[1], b[1], t), mez(a[2], b[2], t)];
export const altoTecho = (x) => 9.2 + 3 * (1 - Math.abs((((x % 24) + 24) % 24) - 12) / 12);

export async function crearEscena(lienzo, op) {
  const { ruta, chico, dprMax = 2 } = op, eq = chico ? "m" : "d", G = crearGL(lienzo, { suave: true }), { gl } = G, B = G.bloque(CAMPOS), compara = !op.sombraAMano && comparaSombras(G), tex = {}, cola = [], falta = new Set(), ya = {};
  const defs = { PIEZAS: 1335, SOMBRA_MANO: compara ? false : 1, PASOS: chico ? 5 : 8 }, medir = { W: 1, H: 1, dpr: 1, nivel: 0 };
  const pide = (k, nombre, f = "mip") => { falta.add(k); ya[k] = imagen(`${ruta}${nombre}-${eq}`).then((img) => new Promise((ok) => cola.push(() => { tex[k] = G.textura({ img, filtro: f }); img.close?.(); falta.delete(k); ok(); }))); return ya[k]; };
  // primero lo que se necesita para arrancar; lo demás baja mientras se dibuja el plano
  const arranque = [geometria(ruta + "toma.bin"), datos(`${ruta}datos-${eq}.bin`)], pPlano = pide("tPlano", "plano"); pide("tT", "t-todo");
  const [{ H, bin }, D] = await Promise.all(arranque); defs.PIEZAS = H.piezas.n; const caja = D.H.caja, V = crearCamara(H, caja.C);
  for (const [k, n] of [["tGc", "g-cielo"], ["tGs", "g-sol"], ["tMc", "m-cielo"], ["tMs", "m-sol"], ["tCc", "c-cielo"], ["tCs", "c-sol"], ["tCl", "c-luces"], ["tOc", "o-cielo"], ["tOs", "o-sol"], ["tOl", "o-luces"]]) pide(k, n);
  for (const [k, d] of [["tDC", D.C], ["tDO", D.O]]) tex[k] = G.textura({ w: d.w, h: d.h, int: gl.RG16UI, fmt: gl.RG_INTEGER, tipo: gl.UNSIGNED_SHORT, datos: d.D, filtro: "cerca" });
  const nada = G.textura({ w: 1, h: 1, int: gl.RGBA8, fmt: gl.RGBA, tipo: gl.UNSIGNED_BYTE, datos: new Uint8Array(4) }), pF = programaFondo(G, B, defs, false), pO = programaFondo(G, B, defs, 1), Q = crearPiezas(G, B, H, bin, defs), T = crearMallas(G, B, H, bin, defs), A = crearActores(T, H), W = crearChispas(G, B, H, bin), nS = chico ? 1024 : 2048, somA = G.sombra(nS, compara), somB = G.sombra(nS, compara); tex.tAper = Q.tAper; tex.tEdo = Q.tEdo; tex.tSomA = somA; tex.tSomB = somB;
  falta.add("tLogos"); { const i = new Image(); i.onload = () => cola.push(() => { tex.tLogos = G.textura({ img: i, filtro: "mip" }); falta.delete("tLogos"); }); i.src = ruta + "logos.webp"; }
  const nadaVao = gl.createVertexArray();

  // ---- sol: vista en paralelo que cubre la nave y el patio
  const S = H.sol, VL = (() => {
    const r = Math.hypot(S[0], S[1]), ux = [-S[1] / r, S[0] / r, 0], uy = [-S[2] * ux[1], S[2] * ux[0], S[0] * ux[1] - S[1] * ux[0]].map((v, i) => [S[1] * ux[2] - S[2] * ux[1], S[2] * ux[0] - S[0] * ux[2], S[0] * ux[1] - S[1] * ux[0]][i]), e = [ux, uy, S], mi = [1e9, 1e9, 1e9], ma = [-1e9, -1e9, -1e9];
    for (const x of [-12, 86]) for (const y of [-34, 44]) for (const z of [-1.4, 13]) e.forEach((v, i) => { const q = v[0] * x + v[1] * y + v[2] * z; mi[i] = Math.min(mi[i], q); ma[i] = Math.max(ma[i], q); }); const M = new Float32Array(16);
    e.forEach((v, i) => { const k = 2 / (ma[i] - mi[i]) * (i === 2 ? -1 : 1); M[i] = v[0] * k; M[4 + i] = v[1] * k; M[8 + i] = v[2] * k; M[12 + i] = -(ma[i] + mi[i]) / 2 * k; }); M[15] = 1; return M;
  })();

  // ---- estado
  const E = { t: 0, u: 0, corre: 0, correMeta: 0, planoK: 0, planoT: 0, viaje: null, mano: null, noche: 0, nocheMeta: 0, abre: 0, abreMeta: 0, desde: [6, -4], traza: 0, vivo: 0, rel: 0, lote: 0, zona: null, zonaK: 0, radio: 0, foco: [8, 6], quieto: 9, acerca: 0, acercaMeta: 0, fantasma: 1, reloj: 0 }, P = { x: 0, y: 0, dentro: 0, nuevo: 0 }, cam = { x: 0, y: 0 };
  // hasta dónde puede avanzar la obra con lo que ya bajó
  const listo = (...l) => l.every((k) => !falta.has(k)), tope = () => !listo("tT") ? .02 : !listo("tGc", "tGs") ? .2 : !listo("tMc", "tMs", "tOc", "tOs", "tOl") ? .598 : !listo("tCc", "tCs", "tCl") ? .8 : 1;

  // ---- cómo llega cada pieza a su lugar
  const llega = Q.I.map((q) => { const x = q.c[0] / 72, y = q.c[1] / 42, z = lim(q.c[2] / 12); let s, l = .20, d = [0, 0, 9], g = 0, ab = 0;
    if (q.tipo === 0) { s = .34 + (x * .55 + y * .45) * .44; l = .16; d = [0, 0, 7]; ab = 1; } else if (q.tipo === 1) { s = .80 + (x * .5 + y * .5) * .06; l = .14; d = [0, 0, 6]; } else if (q.tipo < 5) { s = .74 + (x + y) * .05; l = .14; d = [0, 0, 5]; } else if (q.tipo === 5) { s = .80 + x * .05; l = .15; d = [0, 0, 10]; }
    else { const a = q.cara === 1 ? y : x; s = (q.cara === 2 || q.cara === 3 ? 0 : .10) + a * .22 + z * .10; l = .22; d = q.cara === 0 ? [0, -7, 2.5] : q.cara === 1 ? [-7, 0, 2.5] : q.cara === 2 ? [0, 4, 7] : [4, 0, 7]; if (q.tipo === 10) { s = .78; l = .16; } if (q.tipo === 8) { s += .12; } if (q.tipo === 11) { s = a * .16; d = [0, 0, 11]; } g = (q.s + q.k) % 2 ? .35 : -.35; }
    return { s, l, d, g, ab }; }), sal = { d: [0, 0, 0], a: 1, g: 0, ab: 0 };
  function obra(q, i) { const c = llega[i], t = (E.muros - c.s) / c.l; if (t >= 1) return null; if (t <= 0) { sal.d[0] = c.d[0]; sal.d[1] = c.d[1]; sal.d[2] = c.d[2]; sal.a = 0; sal.g = 0; sal.ab = 0; return sal; } const e = Math.pow(1 - t, 2.6); sal.d[0] = c.d[0] * e; sal.d[1] = c.d[1] * e; sal.d[2] = c.d[2] * e; sal.a = paso(0, .3, t); sal.g = c.g * e; sal.ab = c.ab * (1 - paso(.45, 1, t)); return sal; }

  // ---- techo
  const enTecho = (px, py) => { let z = 11, p; for (let i = 0; i < 6; i++) { p = V.piso(px, py, z); z = altoTecho(lim(p[0], 0, 72)); } p[2] = z; return p; };
  const esTecho = (p) => p[0] > -.5 && p[0] < 72.5 && p[1] > -3.4 && p[1] < 43;
  function techo(dt) {
    const px = (P.x + 1) / 2 * V.W, py = (1 - P.y) / 2 * V.H; let q = P.dentro ? enTecho(px, py) : null; if (q && !esTecho(q)) q = null; E.sobreTecho = !!q; let R = 0, vel = 9;
    if (E.u < .999) { q = null; R = 0; } else if (q) { R = chico ? 12.5 : 11; E.quieto = 0; } else { E.quieto += dt; const f = E.fantasma && !E.abreMeta && !E.loteMeta && E.quieto > 2.2 && !P.dentro; if (f) { E.reloj += dt; const c = E.reloj / 9.5, k = Math.floor(c), w = c - k, L = [[14, 9], [41, 14], [58, 20], [30, 27], [8, 27]], a = L[k % L.length], b = [a[0] + 9 * Math.cos(k * 2.4), a[1] + 5 * Math.sin(k * 1.7)]; R = 10.5 * paso(0, .16, w) * (1 - paso(.76, .94, w)); q = [mez(a[0], b[0], w), mez(a[1], b[1], w)]; vel = w < .05 ? 60 : 4; } }
    if (q) { const k = E.radio < .4 ? 1 : 1 - Math.exp(-dt * vel); E.foco[0] += (q[0] - E.foco[0]) * k; E.foco[1] += (q[1] - E.foco[1]) * k; } E.radio += (R - E.radio) * (1 - Math.exp(-dt * (R > E.radio ? 6.5 : 4))); if (R === 0 && E.radio < .3) E.radio = 0;
    E.abre += Math.sign(E.abreMeta - E.abre) * Math.min(Math.abs(E.abreMeta - E.abre), dt / 1.5); const I = Q.I, r = E.radio, onda = E.abre * 104, m = Q.meta, [fx, fy] = E.foco, [dx, dy] = E.desde;
    for (let i = 0; i < Q.hojas; i++) { const h = I[i]; if (h.fija) continue; let v = 0; if (r > 0) { const d = Math.hypot(h.c[0] - fx, h.c[1] - fy); v = 1 - paso(r * .60, r, d); } if (onda > 0) { const d = Math.hypot(h.c[0] - dx, h.c[1] - dy); v = Math.max(v, lim((onda - d) / 9)); } m[i] = v; }
    Q.resorte(dt);
  }

  // ---- avance de obra: solo o a mano
  function avance(dt) {
    E.noche += Math.sign(E.nocheMeta - E.noche) * Math.min(Math.abs(E.nocheMeta - E.noche), dt / 2.6); const t = tope(); if (E.mano !== null) { const m = Math.min(E.mano, t); E.u += (m - E.u) * (1 - Math.exp(-dt * 8)); if (Math.abs(m - E.u) < .0008) E.u = m; }
    else if (E.viaje) { const v = E.viaje; if (v.espera > 0) v.espera -= dt; else { const n = Math.min(1, v.t + dt / v.seg), f = v.f(n), u = mez(v.de, v.a, f); if (v.a > v.de && u > t) { E.u = Math.max(E.u, t); } else { v.t = n; E.u = u; if (n >= 1) { E.viaje = null; E.u = v.a; v.fin?.(); } } } }
    const u = E.u; E.traza = Math.min(1, E.traza + dt / 1.5); E.tierra = suave(lin(.02, .2, u)); E.losa = lin(.2, .4, u); E.arma = lin(.4, .605, u); E.muros = lin(.6, .85, u); E.dentro = lin(.605, .70, u); E.sitio = lin(.84, .985, u); E.vivo = lin(.95, 1, u); E.fin = u >= .9995;
  }

  // ---- luz del día o de la noche
  function luz(dt) {
    const m = E.nocheMeta, n = E.noche, s = 1 - paso(0, .52, n), tarde = paso(0, .34, n), kc = mez3([1, 1, 1], [.034, .050, .092], paso(.08, .72, n)), ola = n <= 0 ? 1 : lin(.34, 1, n), lam = n <= 0 ? .8 : mez(.8 * (1 - paso(0, .22, n)), 1.75, paso(.30, .46, n)) ;
    B.pon("uSol", [...S, n]); B.pon("uKC", [...kc, 1]); B.pon("uKS", s <= .002 ? [0, 0, 0, 0] : [s * mez(1, 1.15, tarde), s * mez(1, .66, tarde), s * mez(1, .36, tarde), 1]); B.pon("uKL", [lam, lam * .985, lam * .96, m ? Math.max(ola, .0001) : n <= 0 ? 1 : n > .34 ? 1 : Math.max(.0001, 1)]); if (!m && n > 0) { const l = mez(.8, 1.75, paso(0, .8, n)); B.pon("uKL", [l, l * .985, l * .96, 1]); }
    const p = paso(.12, .78, n); E.pag = p < .5 ? mez3([1, 1, 1], [.45, .55, .73], p * 2) : mez3([.45, .55, .73], [.043, .080, .150], p * 2 - 1); B.pon("uPag", [...E.pag, mez(op.gris ?? .905, op.grisN ?? .215, p)]); B.pon("uTin", [...mez3([.086, .224, .478], [.62, .74, .95], p), 1]); B.pon("uNube", [E.t * .010, E.t * .0055, 0, chico ? .20 : .26]);
  }

  function encuadre() {
    const { W, H: h, dpr } = medir, pw = lienzo.width, ph = lienzo.height, v = V.vista, lod = (t, c) => Math.max(0, Math.log2(t.w / (c[2] - c[0]) * v[2] / (V.placa[2] - V.placa[0]) / pw) - .2);
    B.pon("uVP", V.VP); B.pon("uVL", VL); B.pon("uC0", [...V.c0, 0]); B.pon("uC1", [...V.c1, E.t]); B.pon("uX", [...V.x, 0]); B.pon("uY", [...V.y, 0]); B.pon("uF", [...V.f, 0]); B.pon("uVista", v); B.pon("uPlaca", V.placa); B.pon("uCajaC", caja.C); B.pon("uCajaO", caja.O); B.pon("uCajaM", caja.M);
    B.pon("uMov", [V.ax, V.ay, V.az, V.wf / (1 - V.az * V.wf)]); B.pon("uProf", [V.A, V.B, V.falta, 0]); B.pon("uPx", [pw, ph, v[2] / pw, v[2] / pw / (V.placa[2] - V.placa[0])]); B.pon("uLod", [tex.tCc ? lod(tex.tCc, caja.C) : 0, tex.tOc ? lod(tex.tOc, caja.O) : 0, tex.tGc ? lod(tex.tGc, caja.C) : 0, 1]);
  }
  const progs = () => G.progs.every((p) => p.listo());
  let ajusta = null;
  const X = {
    G, E, P, V, Q, T, A, H, tex, falta, medir, compara, ETAPAS, listo: progs, caja,
    // tamaño del lienzo: nunca más puntos de los que la imagen puede dar
    mide() { const W = lienzo.clientWidth, h = lienzo.clientHeight, tapa = [1, .8, .64, .5][medir.nivel]; medir.W = W; medir.H = h; medir.dpr = Math.min(devicePixelRatio || 1, dprMax) * tapa; const w = Math.max(2, Math.round(W * medir.dpr)), a = Math.max(2, Math.round(h * medir.dpr)); if (lienzo.width !== w || lienzo.height !== a) { lienzo.width = w; lienzo.height = a; } V.encuadra(W, h); },
    baja() { if (medir.nivel >= 3) return false; medir.nivel++; X.mide(); return true; }, sube() { if (!medir.nivel) return false; medir.nivel--; X.mide(); return true; },
    // sube a la tarjeta gráfica lo que va llegando, una cosa por cuadro
    surte(n = 1) { while (n-- > 0 && cola.length) cola.shift()(); return cola.length; },
    velo(v) { ajusta = v; }, texto(l) { V.encuadra(medir.W, medir.H, l); },
    viaja(a, seg, o = {}) { E.mano = null; const de = E.u; E.viaje = { de, a, seg: Math.max(.05, seg * (o.fijo ? 1 : Math.max(.25, Math.abs(a - de)))), t: 0, espera: o.espera || 0, fin: o.fin, f: o.f || ((x) => x) }; },
    pon(u) { E.mano = null; E.viaje = null; E.u = u; }, lleva(u) { E.viaje = null; E.mano = u; }, suelta() { E.mano = null; },
    abre(si, desde) { if (desde) E.desde = desde; E.abreMeta = si ? 1 : 0; }, enTecho, esTecho,
    cuadro(dt, dibuja = true) {
      E.t += dt; avance(dt); techo(dt); const en = E.vivo; if (en > 0) E.rel += dt; if (dibuja || en > 0) A.mueve(E.rel, dt, en, E.noche);
      // cámara: la mirada sigue al cursor con peso y respira un poco
      const f = 1 - Math.exp(-dt * 2.6), mx = P.dentro || P.nuevo ? P.x : 0, my = P.dentro || P.nuevo ? P.y : 0; cam.x += (mx - cam.x) * f; cam.y += (my - cam.y) * f; const q = op.quieta ? 0 : 1; V.ax = (cam.x * 1.5 + Math.sin(E.t * .23) * .32) * q; V.ay = (cam.y * .8 + Math.sin(E.t * .17 + 1) * .18) * q; V.az = E.acerca * 0; E.acerca += (E.acercaMeta - E.acerca) * (1 - Math.exp(-dt * 1.3)); V.acerca = E.acerca; E.corre += (E.correMeta - E.corre) * (op.quieta ? 1 : 1 - Math.exp(-dt * 2.2)); V.corre = E.corre; V.mira();
      E.planoK += ((E.loteMeta || 0) - E.planoK) * (1 - Math.exp(-dt * 5)); E.planoT = E.loteMeta ? Math.min(1, E.planoT + dt / 1.7) : E.planoK < .02 ? 0 : E.planoT; E.lote += ((E.loteMeta || 0) - E.lote) * (1 - Math.exp(-dt * (E.loteMeta ? 1.9 : 5))); E.zonaK += ((E.zona ? 1 : 0) - E.zonaK) * (1 - Math.exp(-dt * 7)); if (E.zona) E.zonaV = E.zona; if (!dibuja) { Q.escribe(E.muros < 1 ? obra : null); return; }
      X.surte(1); encuadre(); luz(dt); B.pon("uObra", [E.tierra, E.losa, E.dentro, E.sitio]); B.pon("uObra2", [1 - paso(.62, .9, E.u), E.traza, 0, 0]); B.pon("uZona", E.zonaV || [0, 0, 1, 1]); B.pon("uZonaK", [E.zonaK > .01 ? E.zonaK : 0, E.lote > .004 ? Math.min(1, E.lote * 1.01) : 0, E.planoK > .01 ? E.planoT : 0, E.planoK]); B.pon("uVelo", ajusta || [-9, -9, 1, 1]); A.faros.forEach((q, i) => { B.pon("uFaroP", [...q.p, 0], i); B.pon("uFaroD", [q.d[0], q.d[1], 0, q.f], i); }); B.sube();
      const cambia = Q.escribe(E.muros < 1 ? obra : null), hayObra = !E.fin, abierto = Q.abiertas > 0, ar = [E.arma, 0];
      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.CULL_FACE); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.4, 3);
      if (E.noche < 1) {                                                   // sombras del sol
        gl.viewport(0, 0, nS, nS); if (en > 0) { gl.bindFramebuffer(gl.FRAMEBUFFER, somA.fb); gl.clear(gl.DEPTH_BUFFER_BIT); T.pS.usa(); A.pinta(T.pS, { dentro: abierto || hayObra }); X.somA = 1; } else if (X.somA !== 0) { gl.bindFramebuffer(gl.FRAMEBUFFER, somA.fb); gl.clear(gl.DEPTH_BUFFER_BIT); X.somA = 0; }
        if (cambia || hayObra || X.somB !== 1) { gl.bindFramebuffer(gl.FRAMEBUFFER, somB.fb); gl.clear(gl.DEPTH_BUFFER_BIT); Q.sombra(); if (hayObra && E.arma > 0 && E.arma < 1.01) { T.pS.usa(); for (const l of T.est) l.dibuja(T.pS, ar); } X.somB = hayObra ? 0 : 1; }
      }
      gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, lienzo.width, lienzo.height); gl.clearColor(E.pag[0], E.pag[1], E.pag[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const t = X.t || (X.t = {}); for (const k of ["tT", "tGc", "tGs", "tMc", "tMs", "tCc", "tCs", "tCl", "tOc", "tOs", "tOl", "tPlano", "tLogos"]) t[k] = tex[k] || nada; Object.assign(t, { tDC: tex.tDC, tDO: tex.tDO, tEdo: Q.tEdo, tAper: Q.tAper, tSomA: somA, tSomB: somB });
      gl.depthFunc(gl.ALWAYS); (hayObra ? pO : pF).usa(t).pon({ uWM: D.H.wm / 65535 }); gl.bindVertexArray(nadaVao); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.BLEND); if (en > 0) { gl.depthMask(false); gl.blendFuncSeparate(gl.DST_COLOR, gl.ZERO, gl.ZERO, gl.ONE); A.manchas(); gl.depthMask(true); } gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
      if (hayObra && E.arma > 0) { T.pO.usa(t); for (const l of T.est) l.dibuja(T.pO, ar); }
      if (hayObra ? E.muros > 0 : abierto) Q.pinta(t, hayObra);
      if (hayObra && E.arma > .42 && E.muros < .3) W.pinta(E.arma, 1 - paso(.02, .3, E.muros));
      if (en > 0) { T.pN.usa(t); A.pinta(T.pN, { dentro: abierto || hayObra, techo: true }); } gl.bindVertexArray(null);
    },
    espera() { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); },
    fuera() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
  X.mide(); await Promise.race([pPlano, new Promise((ok) => { const f = () => { X.surte(1); falta.has("tPlano") ? setTimeout(f, 16) : ok(); }; f(); })]); return X;
}
