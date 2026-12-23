// Junta todo: carga las partículas, lleva el estado de la toma y dibuja cada cuadro
import { crearGL } from "../toma/gl.js";
import { lim, mez, paso } from "../util.js";
import { CAMPOS } from "./comun.js";
import { CAM, F, R, U, FO, SX, SY, LUZ, RANGO, crearVista } from "./vista.js";
import { abre, particulas, mapa, moviles } from "./datos.js";
import { crearCampo, MX, MY, PASO, OX, OY } from "./campo.js";
import { crearQuietas } from "./quietas.js";
import { crearMoviles } from "./moviles.js";
import { crearTrafico } from "./trafico.js";
import { dibujaSueltas } from "./sueltas.js";
const FZ = { fino: 1, medio: 3.1 / 2.1, celular: 2.4 / 2.1 }, GATE = [-60, -50];
const NAVE = (p) => p[0] > -4 && p[0] < 76 && p[1] > -3 && p[1] < 46 && p[2] > -2, OBRA = (p) => p[0] > 50 && p[0] < 134 && p[1] > 102 && p[1] < 152;

export async function crearEscena(lienzo, { ruta, dprMax = 2, quieta = false, textos = () => [], fuerza = null }) {
  const G = crearGL(lienzo, { suave: false }), { gl } = G, B = G.bloque(CAMPOS), V = crearVista(), campo = crearCampo(), tex = {}, juegos = {}; let nombre = null, Q = null, mp = null, tr = null, M = null;
  const medir = { W: 0, H: 0, dpr: 1, nivel: 0 }, E = { t: 0, intro: 0, A: 0, F: 0, L: 0, verbo: null, cx: 900, cy: 450, tx: 900, ty: 450, k: 0, dentro: 0, ln: 0, lo: 0, tl: 0, piso: [30, 0, 0], sobre: null, vida: 0 };
  tex.tCampo = G.textura({ w: MX, h: MY, int: gl.R16F, fmt: gl.RED, tipo: gl.FLOAT, datos: campo.d });
  const elige = () => fuerza || (medir.W < 620 && V.alto && V.x0 >= 484 && V.x0 + medir.W / V.s <= 1330 ? "celular" : V.s * medir.dpr >= 1.45 ? "fino" : "medio");
  function mide() {
    const W = lienzo.clientWidth || 1, H = lienzo.clientHeight || 1; medir.W = W; medir.H = H; medir.dpr = Math.min(devicePixelRatio || 1, dprMax) * [1, .8, .62][medir.nivel]; V.encuadra(W, H); const w = Math.round(W * medir.dpr), h = Math.round(H * medir.dpr); if (lienzo.width !== w || lienzo.height !== h) { lienzo.width = w; lienzo.height = h; } mascara(); const n = elige(); if (n !== nombre) pide(n);
  }
  // dónde se deshacen las partículas para dejar limpio el texto. r: parque · g: retícula del terreno
  function mascara() {
    const { W, H } = medir, q = 6, w = Math.ceil(W / q) + 1, h = Math.ceil(H / q) + 1, d = new Uint8Array(w * h * 2), T = textos(), s = V.s; if (!T.length) d.fill(255); else {
      const x1 = Math.max(...T.map((r) => r[2])), y1 = Math.max(...T.map((r) => r[3])), k = Math.min(1.25, W / 1440), an = V.alto ? 96 : 236 * k, cx = x1 - 118 * k, cy = y1 - 96 * k, top = V.alto ? 0 : 1;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const x = i * q, y = j * q; let e; if (V.alto) e = y - y1 + 4 + Math.sin(x * .021 + 1) * 12; else e = Math.hypot(Math.max(x - cx, 0), Math.max((y - cy) * 1.12, 0)) - 118 * k + (Math.sin(x * .013 + y * .008) + Math.sin(y * .021 - x * .006 + 2)) * 9 * k;
        let m = paso(0, an, e); if (top) m *= paso(52, 100, y); let g = 1; for (const r of T) { const a = Math.max(r[0] - x, x - r[2], 0), b = Math.max(r[1] - y, y - r[3], 0); g = Math.min(g, paso(4, 34, Math.hypot(a, b))); } g *= paso(60, 110, y); d[(j * w + i) * 2] = m * 255; d[(j * w + i) * 2 + 1] = g * 255;
      }
    }
    tex.tMascara?.borra(); tex.tMascara = G.textura({ w, h, int: gl.RG8, fmt: gl.RG, tipo: gl.UNSIGNED_BYTE, datos: d }); V.mk = [q * (w), q * (h)];
  }
  function pide(n) { nombre = n; juegos[n] ??= abre(`${ruta}${n}.bin`).then(particulas); return juegos[n].then((P) => { if (nombre !== n) return; const m = mapa(P, 1); mp = m; Q = crearQuietas(G, B, P); Q.fz = FZ[n]; Q.n = P.n; tex.tMapa = G.textura({ w: m.W, h: m.H, int: gl.R32F, fmt: gl.RED, tipo: gl.FLOAT, datos: m.m, filtro: "cerca" }); }); }
  mide(); const pm = abre(`${ruta}moviles.bin`).then((b) => { M = crearMoviles(G, B, moviles(b)); tex.tSombra = M.tSombra; tr = crearTrafico(M); }); await Promise.all([juegos[nombre].then(() => 0), pm]); await 0;
  B.pon("C", [...CAM, FO]); B.pon("F", [...F, SX]); B.pon("R", [...R, SY]); B.pon("U", [...U, 0]); B.pon("mar", [OX - PASO / 2, OY - PASO / 2, 1 / (MX * PASO), 1 / (MY * PASO)]); B.pon("som", M.som); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const bajo = (x, y) => { const w = mp ? mp.en(x, y) : 1e4; return w < 9e3 ? V.en(x, y, w) : V.piso(x, y); }, lejos = 1 / 340, oT = {}, tapa = (x, y) => { V.disenio([x, y, .35], oT); return oT.w - mp.en(oT.x, oT.y) > 22; }, ve = (x, y) => (E.intro > 4 ? 1 : lim((E.intro - .55 - Math.hypot(x - GATE[0], y - GATE[1]) * lejos) / .6));
  const X = { G, V, E, medir, campo, get trafico() { return tr; }, get n() { return Q?.n; }, get nombre() { return nombre; }, mide, bajo,
    listo: () => Q && G.progs.every((p) => p.listo()),
    baja() { if (medir.nivel > 1) return false; medir.nivel++; mide(); return true; }, sube() { if (!medir.nivel) return false; medir.nivel--; mide(); return true; },
    verbo(v) { E.verbo = v; },
    // cursor o dedo, en px de la página
    apunta(px, py, dt = 16) { const [x, y] = V.aDisenio(px, py), p = bajo(x, y); if (E.dentro && E.intro > 1.6) { const v = Math.hypot(x - E.tx, y - E.ty) / Math.max(8, dt), f = lim((v - .10) / 1.6); if (f > .02) campo.golpe(p[0], p[1], .32 * f, 6); } E.tx = x; E.ty = y; E.piso = p; if (!E.dentro) { E.cx = x; E.cy = y; } E.dentro = 1; E.sobre = NAVE(p) ? "nave" : OBRA(p) ? "obra" : null; E.vida = 1e9; },
    suelta(seg = 0) { if (seg) E.vida = seg; else { E.dentro = 0; E.sobre = null; } },
    onda(px, py, f = 3) { const [x, y] = V.aDisenio(px, py), p = bajo(x, y); campo.golpe(p[0], p[1], f, 7); return p; },
    cuadro(dt, dibuja = true) {
      E.t += dt; E.intro += dt; E.vida -= dt; if (E.vida <= 0 && E.dentro) X.suelta(); const va = (k, a, v) => { E[k] += lim(a - E[k], -v * dt, v * dt); }, q = 1 - Math.exp(-dt * 13);
      va("A", E.verbo === "rentar" ? 1 : 0, .85); va("F", E.verbo === "construir" ? 1 : 0, .72); va("L", E.verbo === "comprar" ? 1 : 0, 1.1); E.cx += (E.tx - E.cx) * q; E.cy += (E.ty - E.cy) * q; const li = E.intro > 2.2 && E.dentro; va("ln", li && E.sobre === "nave" ? 1 : 0, 2.6); va("lo", li && E.sobre === "obra" ? 1 : 0, 2.6); va("k", li ? 1 : 0, 3);
      const vivo = paso(.9, 2.2, E.intro); if (!quieta || E.t < .1) { tr.avanza(dt * vivo); for (const a of tr.aviso.splice(0)) { if (a[0] === "anden") campo.golpe(a[1], a[2], .20, 6); else campo.golpe(-61 + (a[0] > 1 ? 2 : 0), a[0] > 1 ? -43.5 : -56.4, .15, 6); } } if (campo.paso(dt)) tex.tCampo.sube(campo.d);
      if (!dibuja || !Q || gl.isContextLost()) return; const { W, H, dpr } = medir, fz = Q.fz, rl = 118 * (V.alto ? 1.25 : 1); M.empieza(); tr.dibuja(E.t, ve); dibujaSueltas(M, E.t, { fz, plumas: tr.plumas, ve, lote: E.L, obra: E.F, tapa });
      B.pon("L", [...LUZ, E.t]); B.pon("enc", [V.x0, V.y0, V.s, dpr]); B.pon("pant", [2 / W, 2 / H, 1 / V.mk[0], 1 / V.mk[1]]); B.pon("cur", [E.cx, E.cy, rl, E.k]); B.pon("est", [E.A, E.F, paso(0, 1, E.L), E.intro]); B.pon("est2", [paso(0, 1, E.ln), paso(0, 1, E.lo), 1, 0]); B.pon("dens", [.80 * fz, fz, 0, 0]); B.pon("map", [RANGO.x0, RANGO.y0, mp.W, mp.H]); B.sube();
      M.sombras(); gl.viewport(0, 0, lienzo.width, lienzo.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); Q.pinta(tex); const o = {}; M.pinta(tex, fz, (x, y, z) => { V.ver([x, y, z], o); return o.x > -260 && o.x < W + 260 && o.y > -160 && o.y < H + 200; });
    },
    espera() { gl.finish(); }, fuera() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
  return X;
}
