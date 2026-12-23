// Dibuja la escena: caras con puntos reticulados, líneas finas y copas de árbol. Una sola pasada por cuadro, sin imágenes precocinadas
import { crearGL } from "../toma/gl.js";
import { CAMPOS, COMUN, VC, FC, VH, FH, VG, FG, VF, FF } from "./glsl.js";
import { NC, NH, CL, GR } from "./modelo.js"; import { acomoda } from "./atlas.js"; import { LUZ, MESA } from "./nave.js";
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), TIRA = [0, 3, 6, 9, 13, 17, 21, 25], ANCHOS = [3, 3, 3, 4, 4, 4, 4, 1], PASO = 26;
async function imagen(u) { const r = await fetch(u); if (!r.ok) throw new Error(u); return createImageBitmap(await r.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" }); }

export async function crearMotor(lienzo, { ruta, escena, piezas, vista, letra = "a", op = 0, tonos = {} }) {
  const G = crearGL(lienzo), { gl } = G, B = G.bloque(CAMPOS), com = B.glsl + COMUN, [iL, iM] = await Promise.all([imagen(ruta + "historia/reticula/luz-" + letra + ".webp?v=1"), imagen(ruta + "historia/reticula/logo.webp?v=1")]);
  const luz = G.textura({ img: iL, filtro: "lineal" }), marca = G.textura({ img: iM, filtro: "mip" }); const { M, gotas } = escena, { r } = acomoda([M.c[0], M.c[2]]);
  // reparte las caras en listas según cómo se dibujan
  const suelo = (g) => op === 1 && [GR.piso, GR.sitio, GR.calle, GR.mesa].includes(g), L = { llenas: [], suelo: [], vidrios: [], huecas: [], marcas: [], moviles: [], marcasM: [] }, mete = (a, c, at, m) => { for (let i = 0; i < c.length / NC; i++) { const q = c.slice(i * NC, i * NC + NC), cl = q[13], d = cl === CL.logo ? (m >= 0 ? L.marcasM : L.marcas) : m >= 0 ? L.moviles : cl === CL.vidrio ? L.vidrios : cl === CL.malla || q[18] === GR.techo ? L.huecas : suelo(q[18]) ? L.suelo : L.llenas; d.push(...q.slice(0, 9), ...q.slice(12, 16), ...q.slice(16, 20), ...q.slice(20, 24), ...(at ? at.slice(i * 4, i * 4 + 4) : [0, 0, 0, 0]), m); } };
  mete(L, M.c[0], r[0], -1); mete(L, M.c[2], r[1], -1); const sitios = {}, hm = []; let nm = 0; for (const [n, p, k] of piezas) { sitios[n] = []; for (let i = 0; i < k; i++) { mete(L, p.c[0], null, nm); sitios[n].push(nm++); } } if (nm > 36) throw new Error("demasiados móviles");
  const lote = (d) => { const f = new Float32Array(d), b = G.bufer(f); return { n: f.length / PASO, v: G.vao(TIRA.map((o, i) => [i, b, ANCHOS[i], gl.FLOAT, false, PASO * 4, o * 4, 1])) }; }, D = {}; for (const k in L) D[k] = lote(L[k]);
  const lh = []; for (const e of [0, 2]) for (let i = 0; i < M.h[e].length; i += NH) lh.push(...M.h[e].slice(i, i + NH)); const bh = G.bufer(new Float32Array(lh)), H = { n: lh.length / NH, v: G.vao([[0, bh, 3, gl.FLOAT, false, NH * 4, 0, 1], [1, bh, 3, gl.FLOAT, false, NH * 4, 12, 1], [2, bh, 4, gl.FLOAT, false, NH * 4, 24, 1]]) };
  const gt = new Float32Array(gotas.flat()), bg = G.bufer(gt), A = { n: gotas.length, v: G.vao([[0, bg, 3, gl.FLOAT, false, 20, 0, 1], [1, bg, 2, gl.FLOAT, false, 20, 12, 1]]) }, nada = gl.createVertexArray();
  const P = { fondo: G.programa("fondo", VF, FF, {}, com), cara: G.programa("cara", VC, FC, {}, com), hilo: G.programa("hilo", VH, FH, {}, com), gota: G.programa("gota", VG, FG, {}, com) };
  const E = { W: 1, H: 1, dpr: 1, dprMax: 2, nivel: 1, paso: 2.6, retic: 20, grueso: 1, sitios };
  B.pon("tinta", [...rgb(tonos.tinta || "#0a316c"), 1]); B.pon("hoja", [...rgb(tonos.hoja || "#fbfcfd"), 1]); B.pon("pag", [...rgb(tonos.pag || "#f0f3f4"), tonos.liso ? 0 : 1]); B.pon("sol", [...LUZ, 0]);
  const usa = {}, X = { gl, E, vista, azul: (h) => B.pon("tinta", [...rgb(h), 1]), tono: (h) => B.pon("pag", [...rgb(h), tonos.liso ? 0 : 1]), listo: () => G.progs.every((p) => p.listo()),
    mide(textos) {
      const W = lienzo.clientWidth || 1, Hh = lienzo.clientHeight || 1, d0 = window.devicePixelRatio || 1, dpr = Math.max(1, Math.min(E.dprMax, Math.max(d0, W > 700 ? 2 : d0)) * E.nivel); E.W = W; E.H = Hh; E.dpr = dpr; const w = Math.round(W * dpr), h = Math.round(Hh * dpr); if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; } vista.encuadra(W, Hh, textos);
      B.pon("VP", vista.VP); X.ex = [vista.k, E.retic, 0, vista.cy]; B.pon("ex", X.ex); const [x0, y0, x1, y1] = MESA; [[x0, y1], [x1, y1], [x1, y0], [x0, y0]].forEach(([x, y], i) => { const q = vista.ver([x, y, -1.2]); B.pon("mesa", [q[0], q[1], 0, 0], i); }); const t = textos || [0, 0, 0, 0]; B.pon("txt", [(t[0] + t[2]) / 2, (t[1] + t[3]) / 2, (t[2] - t[0]) / 2, (t[3] - t[1]) / 2]);
    },
    empieza() { for (const k in sitios) usa[k] = 0; X.bultos = []; },
    pon(n, m, vis = 1, bul) { const s = sitios[n]; if (!s || usa[n] >= s.length) return; const i = s[usa[n]++]; B.d.set(m, X.mov0 + i * 12); B.d[X.vis0 + i] = vis; if (bul && vis > .05) X.bultos.push([m, bul, vis]); },
    dibuja({ t, ent, obra = 1, vent = [0, 0], brillo = [-999, 1, 0, 0] }) {
      for (const k in sitios) for (let j = usa[k] || 0; j < sitios[k].length; j++) B.d[X.vis0 + sitios[k][j]] = 0; for (let i = 0; i < 8; i++) { const b = X.bultos[i]; if (!b) { B.pon("bul", [0, 0, 0, 0], i * 3); continue; } const [m, c, v] = b, l = Math.hypot(m[0], m[4]) || 1; B.pon("bul", [m[3], m[7], m[11], v], i * 3); B.pon("bul", [m[0] / l, m[4] / l, c[3], c[5]], i * 3 + 1); B.pon("bul", [c[1], c[4], c[2] - .9, 0], i * 3 + 2); }
      B.pon("px", [lienzo.width, lienzo.height, E.dpr, E.paso * E.dpr]); B.pon("cfg", [t, E.esc || vista.k / vista.lejos / E.paso, op, E.grueso]); B.pon("ent", [ent, obra, 0, 0]); B.pon("vent", [vent[0], vent[1], 0, 0]); B.pon("brillo", [brillo[0], brillo[1], brillo[2], brillo[3] || 0]); B.sube();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, lienzo.width, lienzo.height); gl.colorMask(true, true, true, true); gl.depthMask(true); gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.colorMask(true, true, true, false); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      const da = (o) => { if (!o.n) return; gl.bindVertexArray(o.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, o.n); }; P.fondo.usa(); gl.bindVertexArray(nada); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (op === 1) {                                                              // reflejo de la nave en el patio
        const v = vista.VP, m = v.slice(); for (let f = 8; f < 12; f++) m[f] = -m[f]; B.pon("VP", m); B.pon("ex", [X.ex[0], X.ex[1], 1, X.ex[3]]); B.sube(); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); P.cara.usa({ luz, marca }); da(D.llenas); da(D.moviles); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); da(D.huecas); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); P.hilo.usa(); da(H); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT); B.pon("VP", v); B.pon("ex", X.ex); B.sube();
      }
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); P.cara.usa({ luz, marca }); da(D.llenas); da(D.moviles); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); da(D.huecas); P.gota.usa(); da(A); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); P.cara.usa({ luz, marca }); da(D.suelo); da(D.vidrios); da(D.marcas); da(D.marcasM); P.hilo.usa(); da(H); gl.depthMask(true); gl.bindVertexArray(null);
    },
  };
  let n = 0; for (const [k, tipo, c] of CAMPOS) { if (k === "mov") X.mov0 = n; if (k === "vis") X.vis0 = n; n += (tipo === "mat4" ? 16 : 4) * (c || 1); } return X;
}
