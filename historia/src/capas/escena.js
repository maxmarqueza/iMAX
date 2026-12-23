// Opción B: la nave separada en cuatro capas que suben y bajan. Mismas partículas que la A; aquí cada una sabe a qué capa pertenece
import { crearGL } from "../toma/gl.js";
import { lim, mez, paso } from "../util.js";
import { CAMPOS } from "../parque/comun.js";
import { CAM, F, R, U, FO, SX, SY, LUZ, crearVista } from "../parque/vista.js";
import { abre, particulas } from "../parque/datos.js";
import { crearCampo, MX, MY, PASO, OX, OY } from "../parque/campo.js";
import { mascara } from "../parque/mascara.js";
import { crearCapas } from "./capas.js";
const FZ = { fino: 1.6 / 2.1, medio: 2.6 / 2.1, celular: 2.2 / 2.1 }, BASE = [-3, -8.5, 74.5, 61.5], ESQ = [[0, 13.8], [72, 13.8], [72, 60], [0, 60]], H = 12.2;
// altura de cada capa (terreno, nave, estructura, cubierta) según lo que se pide
const POSE = { nada: [0, 12, 26, 40], rentar: [0, 0, 19, 35], comprar: [9, 9, 9, 9], construir: [0, 24, 0, 41], armada: [9, 9, 9, 9] };
const LIND = (() => { const [x0, y0, x1, y1] = BASE, p = [], paso_ = .62; for (const [a, b] of [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]]) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / paso_); for (let i = 0; i < n; i++) p.push([mez(a[0], b[0], i / n), mez(a[1], b[1], i / n)]); } return p; })();

export async function crearEscena(lienzo, { ruta, dprMax = 2, quieta = false, textos = () => [], fuerza = null }) {
  const G = crearGL(lienzo, { suave: false }), { gl } = G, B = G.bloque(CAMPOS), V = crearVista(), campo = crearCampo(), tex = {}, juegos = {}; let nombre = null, Q = null;
  const medir = { W: 0, H: 0, dpr: 1, nivel: 0 }, E = { t: 0, intro: 0, verbo: null, armada: 0, L: 0, dentro: 0, sobre: null, capa: -1, vida: 0, tx: 0, ty: 0, z: [0, 0, 0, 0], v: [0, 0, 0, 0], res: [0, 0, 0, 0] };
  tex.tCampo = G.textura({ w: MX, h: MY, int: gl.R16F, fmt: gl.RED, tipo: gl.FLOAT, datos: campo.d });
  const elige = () => fuerza || (medir.W < 620 && V.alto && V.x0 >= 564 && V.x0 + medir.W / V.s <= 1456 ? "celular" : V.s * medir.dpr >= 1.45 ? "fino" : "medio");
  function mide() { const W = lienzo.clientWidth || 1, h = lienzo.clientHeight || 1; medir.W = W; medir.H = h; medir.dpr = Math.min(devicePixelRatio || 1, dprMax) * [1, .8, .62][medir.nivel]; V.encuadra(W, h); const a = Math.round(W * medir.dpr), b = Math.round(h * medir.dpr); if (lienzo.width !== a || lienzo.height !== b) { lienzo.width = a; lienzo.height = b; } mascara(G, tex, V, medir, textos()); const n = elige(); if (n !== nombre) pide(n); }
  function pide(n) { nombre = n; juegos[n] ??= abre(`${ruta}${n}.bin`).then(particulas); return juegos[n].then((P) => { if (nombre !== n) return; Q = crearCapas(G, B, P); Q.fz = FZ[n]; Q.n = P.n; }); }
  mide(); await juegos[nombre]; await 0; B.pon("C", [...CAM, FO]); B.pon("F", [...F, SX]); B.pon("R", [...R, SY]); B.pon("U", [...U, 0]); B.pon("mar", [OX - PASO / 2, OY - PASO / 2, 1 / (MX * PASO), 1 / (MY * PASO)]); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  // qué capa hay bajo el cursor: la más alta que toque el rayo
  function toca(x, y) {
    const en = (z, r, m = 0) => { const p = V.piso(x, y, z); return p[0] > r[0] - m && p[0] < r[2] + m && p[1] > r[1] - m && p[1] < r[3] + m; }, N = [0, 13.8, 72, 60], alto = (z0, z1) => { for (let k = 0; k <= 8; k++) if (en(mez(z1, z0, k / 8), N)) return true; return false; };
    if (en(E.z[3] + H, N, .5)) return 3; if (alto(E.z[1], E.z[1] + 13.3) || en(E.z[1] + 9, [-1.6, -2.4, 12, 14]) || en(E.z[1] + 3, [-1.6, -2.4, 12, 14])) return 1; if (alto(E.z[2], E.z[2] + H)) return 2; return en(E.z[0], BASE, 1) ? 0 : -1;
  }
  const modo = () => E.verbo || (E.armada > 0 ? "armada" : "nada"), resalta = () => (["armada", "comprar"].includes(modo()) ? -1 : E.capa);          // con la nave unida no se aparta ninguna capa
  const X = { G, V, E, medir, campo, trafico: { autos: [], llama() {} }, get n() { return Q?.n; }, get nombre() { return nombre; }, mide,
    listo: () => Q && G.progs.every((p) => p.listo()),
    baja() { if (medir.nivel > 1) return false; medir.nivel++; mide(); return true; }, sube() { if (!medir.nivel) return false; medir.nivel--; mide(); return true; },
    verbo(v) { E.verbo = v; if (v) E.armada = 0; },
    // los avisos van pegados a su capa
    ancla(a) { return a.capa === undefined ? null : [a.p[0], a.p[1], a.p[2] + E.z[a.capa]]; }, senala: resalta, junta: () => E.armada > 0 && !E.verbo,
    apunta(px, py, dt = 16) { const [x, y] = V.aDisenio(px, py), p = V.piso(x, y); if (E.dentro && E.intro > 2.6) { const v = Math.hypot(x - E.tx, y - E.ty) / Math.max(8, dt), f = lim((v - .1) / 1.6); if (f > .02) campo.golpe(p[0], p[1], .22 * f, 6); } E.tx = x; E.ty = y; E.dentro = 1; E.capa = E.intro > 2.6 ? toca(x, y) : -1; E.sobre = E.capa >= 0 ? "capa" : null; E.vida = 1e9; },
    suelta(seg = 0) { if (seg) E.vida = seg; else { E.dentro = 0; E.sobre = null; E.capa = -1; } },
    onda(px, py, f = 2.4) { const [x, y] = V.aDisenio(px, py), p = V.piso(x, y); campo.golpe(p[0], p[1], f, 7); return p; },
    // clic en la nave: se junta; otro clic, o unos segundos, y se vuelve a separar
    clic() { if (E.capa < 0) return true; if (E.verbo) return false; E.armada = E.armada > 0 ? 0 : 7; return true; },
    cuadro(dt, dibuja = true) {
      E.t += dt; E.intro += dt; E.vida -= dt; if (E.vida <= 0 && E.dentro) X.suelta(); if (E.armada > 0) E.armada -= dt; E.L += lim((E.verbo === "comprar" ? 1 : 0) - E.L, -dt * 1.1, dt * 1.1);
      const m = POSE[modo()], ini = E.intro, cap = resalta(); for (let i = 0; i < 4; i++) { let a = ini < 1.15 + .13 * i ? 0 : m[i]; if (i && modo() === "nada" && ini > 3) a += Math.sin(E.t * .8 - i * .7) * .35; if (i && cap === i && a > 0) a += 1.1; const w = 5.2 - i * .35, h = dt / 2; for (let k = 0; k < 2; k++) { E.v[i] += ((a - E.z[i]) * w * w - 2 * w * .92 * E.v[i]) * h; E.z[i] += E.v[i] * h; } E.z[i] = Math.max(i ? E.z[0] : 0, E.z[i]); E.res[i] += ((cap === i ? 1 : 0) - E.res[i]) * (1 - Math.exp(-dt * 9)); }
      if (campo.paso(dt)) tex.tCampo.sube(campo.d); if (!dibuja || !Q || gl.isContextLost()) return;
      const { W, H: A, dpr } = medir, fz = Q.fz, z = E.z, ci = (E.t + 3.5) % 8, sube = mez(-12, 92, lim(ci / 3.4)), D = Q.sueltos; D.n = 0;
      // guías punteadas entre capas y lindero
      const orden = [1, 2, 3].sort((a, b) => z[a] - z[b]); for (const [x, y] of ESQ) { let b = z[0]; for (const i of orden) { const c = i === 3 ? z[3] + H - .7 : z[i] - (i === 1 ? .55 : 0); for (let q = b + .5 + (E.t * .8) % 1.1; q < c - .2; q += 1.1) D.punto(x, y, q, .40 * Math.sqrt(fz) * lim((c - b - 1) / 3), 0, .9); b = Math.max(b, i === 3 ? c : z[i] + (i === 1 ? 13.3 : H)); } }
      if (E.L > .01) { const n = LIND.length, k = paso(0, 1, E.L); for (let i = 0; i < n; i++) { const [x, y] = LIND[i], u = lim(E.L * 1.6 - i / n * .6), c = .5 + .5 * Math.sin(i * .22 - E.t * 3); D.punto(x, y, z[0] + .25, (.62 + .3 * c) * u, 1, 1); for (let j = 0; j < 7; j++) { const f = (j + E.t * .5 + (i % 2) * .5) % 7; D.punto(x, y, z[0] + .4 + f * .8 * k, (.5 - .055 * f) * u * Math.min(1, f * 2) * Math.sqrt(fz), 1, .9 - f * .1); } } }
      B.pon("L", [...LUZ, E.t]); B.pon("enc", [V.x0, V.y0, V.s, dpr]); B.pon("pant", [2 / W, 2 / A, 1 / V.mk[0], 1 / V.mk[1]]); B.pon("est", [0, 0, paso(0, 1, E.L), E.intro]); B.pon("est2", [0, 0, 1, 0]); B.pon("dens", [.8 * fz, fz, 0, 0]); B.pon("alt", z); B.pon("res", E.res); B.pon("bar", [sube, 5, ini > 4 && ci < 3.4 && !quieta ? 1 : 0, Math.max(...E.res)]); B.sube();
      gl.viewport(0, 0, lienzo.width, lienzo.height); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); Q.pinta(tex);
    },
    espera() { gl.finish(); }, fuera() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
  return X;
}
