// Vehículos y gente: las mismas partículas, pegadas a cada pieza. Una pasada blanca borra lo que tapan y otra pone los puntos
import { COMUN, VSUELTA, FS } from "./comun.js";
import { CAM, F, R, U, FO, LUZ } from "./vista.js";
const TAPA = `uniform highp sampler2D tMapa; bool tapado(vec3 p, float libre) { ivec2 q = ivec2((p.xy - map.xy) * .5); if (q.x < 0 || q.y < 0 || q.x >= int(map.z) || q.y >= int(map.w)) return false; return p.z > texelFetch(tMapa, q, 0).r + libre; }`;
const VS = `
layout(location = 0) in vec3 p; layout(location = 1) in vec3 n; layout(location = 2) in float ink; layout(location = 3) in uvec2 c; layout(location = 4) in uint v; uniform vec4 m0, m1, m2, nv[3], ob; uniform sampler2D tMascara; ${TAPA} ${VSUELTA}
void main() {
  float az = azar(uint(gl_VertexID) * 747796405u).x; int b = int(mod(ob.x + az - .5 + 32., 32.)); bool halo = ob.z > 0.; vec4 q = vec4(p / 512., 1.); vec3 P = vec3(dot(m0, q), dot(m1, q), dot(m2, q)), d = aDis(P); vec2 px = (d.xy - enc.xy) * enc.z;
  if (((v >> b) & 1u) == 0u || ob.w < .02 || px.x < -9. || px.y < -9. || px.x * pant.z > 1.02 || px.y * pant.w > 1.02 || tapado(d, 1.7)) { punto(vec2(0.), 0., vec3(0.), 0.); return; }
  uint cara = c.x & 3u, tipo = c.x >> 2; float pm = C.w * 1440. / d.z, r = 0., dd = nv[0].w;
  if (tipo == 0u) {
    vec4 z = nv[cara]; float ku = floor(z.x), kv = floor(z.y), lu = float(c.y & 15u), lv = float(c.y >> 4); if (lu < ku || lv < kv) { punto(vec2(0.), 0., vec3(0.), 0.); return; }
    float ou = 1. - smoothstep(.25, .75, z.x - ku), ov = 1. - smoothstep(.25, .75, z.y - kv), pe = (lu > ku ? 1. : ou) * (lv > kv ? 1. : ov), ar = z.z * exp2(ku + kv) * pe / ((1. + ou) * (1. + ov) * .25); vec3 N = vec3(dot(m0.xyz, n), dot(m1.xyz, n), dot(m2.xyz, n)); float nl = dot(N, L.xyz), so = smoothstep(0., .12, nl), tm = ink < .12 ? max(ink, ob.y) : ink;
    float T = tm + (1. - tm) * min(.82, mix(.52, .15 * clamp(1. - nl / .75, 0., 1.), so)); r = min(max(sqrt(T * ar / PI), .20 * sqrt(pe)), .485 * dd); if (pe < .03) r = 0.;
  } else if (tipo == 1u) { float z = log2(1.28 * sqrt(dens.y) / (.14 * pm)), k = max(0., floor(z)), l = float(c.y & 15u); if (l < k) { punto(vec2(0.), 0., vec3(0.), 0.); return; } r = .46 * pow(clamp(pm / 7.5, .4, 1.5), .4) * sqrt(dens.y); } else r = .060 * pm * sqrt(ink);
  float f = ajeno(P.xy), ve = ob.w * smoothstep(az * .8, az * .8 + .2, texture(tMascara, px * pant.zw).r); if (halo) punto(d.xy, (max(r, dd * .62) + ob.z) * ve, vec3(1.), 1.); else punto(d.xy, r * ve * (1. - .22 * f), tinta(r), 1. - .60 * f);
}`;
const VSS = `layout(location = 0) in vec4 q; layout(location = 1) in vec3 h; layout(location = 2) in vec2 e; uniform sampler2D tMascara; ${TAPA} ${VSUELTA}
void main() { vec3 d = aDis(q.xyz); vec2 m = texture(tMascara, (d.xy - enc.xy) * enc.z * pant.zw).rg; float v = h.z > 0. ? smoothstep(.2, .9, m.g) : smoothstep(.15, .85, m.r); if (q.w < .02 || v < .02 || (e.x > 0. && tapado(d, e.x))) { punto(vec2(0.), 0., vec3(0.), 0.); return; } if (BLANCO > .5) punto(d.xy, h.x > 0. ? (q.w + h.x) * v : 0., vec3(1.), h.y); else punto(d.xy, q.w * v, mix(tinta(q.w), VIVO, h.z), h.y * (1. - .62 * (h.z > 0. ? 0. : ajeno(q.xy)))); }`;
const VSB = `layout(location = 0) in vec3 p; uniform vec4 m0, m1, m2, e0, e1; void main() { vec4 q = vec4(mix(e0.xyz, e1.xyz, p), 1.); vec3 P = vec3(dot(m0, q), dot(m1, q), dot(m2, q)); P.xy -= L.xy / L.z * max(0., P.z); gl_Position = vec4((P.xy - som.xy) * som.zw * 2. - 1., 0., 1.); }`;
const FSB = `uniform vec4 e0; out vec4 o; void main() { o = vec4(e0.w); }`;
const pp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
// matriz de una pieza: lugar, giro (0 = hacia +y) e inclinación
export function mat(x, y, z, g = 0, i = 0) { const c = Math.cos(g), s = Math.sin(g), a = Math.cos(i), b = Math.sin(i); return [c, -s * a, s * b, x, s, c * a, -c * b, y, 0, b, a, z]; }
export function crearMoviles(G, B, Q, tope = 7000) {
  const { gl } = G, comun = B.glsl + COMUN, prog = G.programa("moviles", VS, FS, {}, comun), ps = G.programa("sueltas", VSS, FS, { BLANCO: "0.0" }, comun), pb = G.programa("sueltas blancas", VSS, FS, { BLANCO: "1.0" }, comun), psom = G.programa("sombra", VSB, FSB, {}, comun);
  const b = G.bufer(Q.d), vao = G.vao([[0, b, 3, gl.SHORT, false, 16, 0], [1, b, 3, gl.BYTE, true, 16, 6], [2, b, 1, gl.UNSIGNED_BYTE, true, 16, 9], [3, b, 2, gl.UNSIGNED_BYTE, "entero", 16, 10], [4, b, 1, gl.UNSIGNED_INT, "entero", 16, 12]]), nv = new Float32Array(12);
  const ds = new Float32Array(tope * 9), bs = G.bufer(ds, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), vs = G.vao([[0, bs, 4, gl.FLOAT, false, 36, 0], [1, bs, 3, gl.FLOAT, false, 36, 16], [2, bs, 2, gl.FLOAT, false, 36, 28]]);
  const cubo = [], C8 = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i & 1, i >> 1 & 1, i >> 2]); for (const c of [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]]) for (const i of [0, 1, 2, 0, 2, 3]) cubo.push(...C8[c[i]]); const bc = G.vao([[0, G.bufer(new Float32Array(cubo)), 3, gl.FLOAT, false, 12, 0]]);
  const SW = 1120, SH = 960, tSombra = G.textura({ w: SW, h: SH, int: gl.R8, fmt: gl.RED, tipo: gl.UNSIGNED_BYTE, filtro: "lineal" }), fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tSombra.t, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  const M = { progs: [prog, ps, pb, psom], tSombra, som: [-128, -78, 1 / 350, 1 / 300], n: 0, piezas: [], tope,
    // pieza de este cuadro: nombre, matriz, tinte y aparición; caja = medidas para su sombra
    pon(k, m, tinte = 0, ve = 1, caja = null) { const v = [m[3] - CAM[0], m[7] - CAM[1], m[11] - CAM[2]]; M.piezas.push({ k, m, tinte, ve, caja, w: pp(v, F) }); },
    punto(x, y, z, r, halo = 0, al = 1, vivo = 0, libre = 1.7) { if (M.n >= tope) return; const i = M.n++ * 9; ds[i] = x; ds[i + 1] = y; ds[i + 2] = z; ds[i + 3] = r; ds[i + 4] = halo; ds[i + 5] = al; ds[i + 6] = vivo; ds[i + 7] = libre; },
    empieza() { M.n = 0; M.piezas.length = 0; },
    sombras() {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, SW, SH); gl.disable(gl.BLEND); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); psom.usa(); gl.bindVertexArray(bc);
      for (const q of M.piezas) if (q.caja && q.ve > .3) { const c = q.caja, m = q.m; for (let i = 0; i < c.length; i += 6) { psom.pon({ m0: m.slice(0, 4), m1: m.slice(4, 8), m2: m.slice(8, 12), e0: [c[i], c[i + 1], c[i + 2], q.ve], e1: [c[i + 3], c[i + 4], c[i + 5], 0] }); gl.drawArrays(gl.TRIANGLES, 0, 36); } }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.enable(gl.BLEND);
    },
    pinta(tex, fz, muestra) {
      M.piezas.sort((a, z) => z.w - a.w); if (M.piezas.length) { prog.usa(tex); gl.bindVertexArray(vao); }
      for (const q of M.piezas) {
        const [o, n] = Q.piezas[q.k], m = q.m; if (!muestra(m[3], m[7], m[11])) continue; const P = [m[3], m[7], m[11]], dx = CAM[0] - P[0], dy = CAM[1] - P[1], lx = m[0] * dx + m[4] * dy, ly = m[1] * dx + m[5] * dy; let t = Math.atan2(lx, ly) / (2 * Math.PI); t -= Math.floor(t);
        const v = P.map((a, i) => a - CAM[i]), w = pp(v, F), xr = pp(v, R) / w, yu = pp(v, U) / w, j = (e) => { const a = [m[e], m[4 + e], m[8 + e]], f = pp(a, F); return [(pp(a, R) - xr * f) / w * FO * 1440, -(pp(a, U) - yu * f) / w * FO * 1440]; }, J = [j(0), j(1), j(2)], dd = 1.34 * fz;
        [[1, 2], [0, 2], [0, 1]].forEach(([a, c], i) => { const A = J[a], D = J[c], la = Math.hypot(...A), ld = Math.hypot(...D), ar = Math.abs(A[0] * D[1] - A[1] * D[0]), sn = Math.sqrt(Math.max(.10, Math.min(1, ar / (la * ld)))), b_ = q.k === "persona" || q.k === "guardia" ? .085 : /sedan|suv|pickup|hatch|monta/.test(q.k) ? .13 : Q.b; nv.set([Math.max(0, Math.log2(dd / (b_ * la * sn))), Math.max(0, Math.log2(dd / (b_ * ld * sn))), ar * b_ * b_, dd], i * 4); });
        const u = { m0: m.slice(0, 4), m1: m.slice(4, 8), m2: m.slice(8, 12), nv }; for (const h of [.75, 0]) { prog.pon({ ...u, ob: [t * 32, q.tinte, h, q.ve] }); gl.drawArrays(gl.POINTS, o, n); }
      }
      if (M.n) { gl.bindBuffer(gl.ARRAY_BUFFER, bs); gl.bufferSubData(gl.ARRAY_BUFFER, 0, ds, 0, M.n * 9); for (const p of [pb, ps]) { p.usa(tex); gl.bindVertexArray(vs); gl.drawArrays(gl.POINTS, 0, M.n); } }
    },
  }; return M;
}
