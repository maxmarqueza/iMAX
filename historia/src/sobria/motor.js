// Dibuja la portada sobria: puntos muy finos pegados a cada superficie, sin corriente. Cada opción trae su escena, su luz y su toma (opciones.js)
import { crearGL } from "../toma/gl.js"; import { NC, CL, GR } from "../reticula/modelo.js"; import { LUZ } from "../reticula/nave.js"; import { CAMPOS, FP, VN, VM, VB, FB, VL, FL } from "./glsl.js"; import { reparte } from "./reparte.js"; import { radioDe } from "./opciones.js";
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), TOPE = 48, VER = "1";
async function imagen(u) { const r = await fetch(u); if (!r.ok) throw new Error(u); return createImageBitmap(await r.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" }); }
export async function crearMotor(lienzo, { ruta, op, O, escena, piezas, vista, tinta }) {
  const G = crearGL(lienzo, { suave: false }), { gl } = G, B = G.bloque(CAMPOS), com = B.glsl, [iL, iM] = await Promise.all([imagen(`${ruta}historia/sobria/luz-${op}.webp?v=${VER}`), imagen(ruta + "historia/reticula/simbolo.webp?v=2")]), marca = G.textura({ img: iM, filtro: "mip" });
  const li = document.createElement("canvas"); li.width = iL.width; li.height = iL.height; const cx = li.getContext("2d", { willReadFrequently: true }); cx.drawImage(iL, 0, 0); const luz = cx.getImageData(0, 0, iL.width, iL.height); li.width = li.height = 1;
  const { M } = escena, cu = [], lo = [], sitios = {}, mv = []; let nm = 0, vez = 0;
  const mete = (a, l) => { for (const v of l) a.push(v); }, caras = (c, m) => { for (let k = 0; k < c.length; k += NC) { const cl = c[k + 13]; if (cl === CL.logo) { mete(lo, c.slice(k, k + 9)); lo.push(c[k + 12], 0, m, 0); } else if (cl !== CL.vidrio && cl !== CL.malla && c[k + 18] !== GR.mesa) { mete(cu, c.slice(k, k + 9)); cu.push(cl, c[k + 18], m, c[k + 12]); } } };
  caras(M.c[0], -1); caras(M.c[2], -1);
  for (const [n, p, v] of piezas) { sitios[n] = []; mv.push([p.c[0], nm, v]); for (let i = 0; i < v; i++) { caras(p.c[0], nm); sitios[n].push(nm++); } } if (nm > TOPE) throw new Error("demasiados móviles: " + nm);
  const lote = (d) => { const b = G.bufer(new Float32Array(d)); return { n: d.length / 13, v: G.vao([[0, b, 3, gl.FLOAT, false, 52, 0, 1], [1, b, 3, gl.FLOAT, false, 52, 12, 1], [2, b, 3, gl.FLOAT, false, 52, 24, 1], [3, b, 4, gl.FLOAT, false, 52, 36, 1]]) }; }, cuerpo = lote(cu), logos = lote(lo);
  const P = { n: G.programa("nave", VN, FP, {}, com), m: G.programa("moviles", VM, FP, {}, com), b: G.programa("cuerpo", VB, FB, {}, com), l: G.programa("logo", VL, FL, {}, com) }, bN = gl.createBuffer(), bM = gl.createBuffer(), D = { n: 0, m: 0 }, E = { W: 1, H: 1, dpr: 1, nivel: 1, radio: 1 };
  const vN = G.vao([[0, bN, 3, gl.FLOAT, false, 16, 0], [1, bN, 4, gl.UNSIGNED_BYTE, false, 16, 12]]), vM = G.vao([[0, bM, 3, gl.FLOAT, false, 36, 0], [1, bM, 3, gl.FLOAT, false, 36, 12], [2, bM, 3, gl.FLOAT, false, 36, 24]]);
  B.pon("tinta", [...rgb(tinta || "#0c2249"), 1]); B.pon("pag", [...rgb("#f0f3f4"), 1]); B.pon("hoja", [...rgb("#fcfdfe"), 1]); B.pon("sol", [...LUZ, 0]); B.pon("ran", O.rampas); B.pon("lin", [O.barre.puntos, O.barre.lineas, 0, 0]); let ultima = null, espera = 0, obrero = null, espero = null;
  const sube = (b, d) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); }, llega = (R) => { E.radio = radioDe(O, ultima[0]); sube(bN, R.f); sube(bM, R.d); D.n = R.f.length / 4; D.m = R.d.length / 9; D.ms = R.ms; D.donde = R.donde; espero = null; X.sembrada = true; avisa(); X.alSembrar?.(); }, aqui = (p) => setTimeout(() => llega(reparte({ M, mv, luz, O }, p)), 30); let avisa;
  try { obrero = new Worker(ruta + "historia/sobria-obrero.js?v=" + VER); obrero.postMessage({ op, luz: { data: luz.data, width: luz.width, height: luz.height } }); obrero.onmessage = ({ data }) => { if (data.turno === vez) llega(data.R); }; obrero.onerror = () => { obrero = null; if (espero) aqui(espero); }; } catch { obrero = null; }
  const usa = {}, X = { gl, E, D, vista, listo: () => G.progs.every((p) => p.listo()),
    siembra() { ultima = [E.W, E.H]; vez++; espero = { W: E.W, H: E.H, VP: Array.from(vista.VP), ojo: [...vista.ojo], ppm: vista.k / vista.lejos, ra: radioDe(O, E.W) }; if (obrero) obrero.postMessage({ turno: vez, p: espero }); else aqui(espero); },
    mide(textos) {
      const W = lienzo.clientWidth || 1, H = lienzo.clientHeight || 1, d0 = window.devicePixelRatio || 1, dpr = Math.max(1, Math.min(W < 700 ? 3 : 2, Math.max(d0, W > 700 ? 2 : d0))); E.W = W; E.H = H; E.dpr = dpr; const w = Math.round(W * dpr), h = Math.round(H * dpr); if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; } vista.encuadra(W, H, textos); B.pon("VP", vista.VP); B.pon("ojo", [...vista.ojo, 1]); E.radio = radioDe(O, W);
      if (!ultima) X.siembra(); else if (Math.abs(ultima[0] - W) > 2 || Math.abs(ultima[1] - H) > 8) { clearTimeout(espera); espera = setTimeout(X.siembra, 180); }
    },
    empieza() { for (const k in sitios) usa[k] = 0; }, pon(n, m, vis = 1) { const s = sitios[n]; if (!s || usa[n] >= s.length) return; const i = s[usa[n]++]; B.d.set(m, X.mov0 + i * 12); B.d[X.vis0 + i] = vis; },
    // F: { t, plano, piso, movil, vent, barrido, fuerza }
    dibuja(F) {
      for (const k in sitios) for (let j = usa[k] || 0; j < sitios[k].length; j++) B.d[X.vis0 + sitios[k][j]] = 0; const ni = E.nivel;
      B.pon("px", [lienzo.width, lienzo.height, E.dpr, E.radio * E.dpr / Math.sqrt(ni)]); B.pon("tie", [F.t, 1, F.movil, 1]); B.pon("vent", [F.vent[0], F.vent[1], 0, 0]); B.pon("pla", [...O.plano.dir, F.plano]); B.pon("cen", [...O.plano.cen, F.piso, 0]); B.pon("des", O.orilla); B.pon("bar", [...O.barre.dir, F.barrido]); B.pon("aj", [O.cuerpo, F.fuerza, O.linea, O.tenue ?? 1]); B.sube();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, lienzo.width, lienzo.height); gl.depthMask(true); gl.clearColor(...B.d.slice(X.pag0, X.pag0 + 3), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
      P.b.usa(); gl.bindVertexArray(cuerpo.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, cuerpo.n); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      P.n.usa(); gl.bindVertexArray(vN); gl.drawArrays(gl.POINTS, 0, Math.round(D.n * ni)); if (F.movil > 0) { P.m.usa(); gl.bindVertexArray(vM); P.m.pon({ sombra: 1 }); gl.drawArrays(gl.POINTS, 0, D.m); P.m.pon({ sombra: 0 }); gl.drawArrays(gl.POINTS, 0, D.m); }
      P.l.usa({ marca }); gl.bindVertexArray(logos.v); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, logos.n); gl.bindVertexArray(null); gl.depthMask(true);
    },
  };
  X.hayNave = new Promise((ok) => { avisa = ok; }); let n = 0; for (const [k, tipo, c] of CAMPOS) { if (k === "mov") X.mov0 = n; if (k === "vis") X.vis0 = n; if (k === "pag") X.pag0 = n; n += (tipo === "mat4" ? 16 : 4) * (c || 1); } return X;
}
