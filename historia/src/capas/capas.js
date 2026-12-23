// Dibujo de las capas: unos planos invisibles guardan la profundidad de cada capa, para que tape a la de abajo, y encima van las partículas
import { COMUN, VSUELTA, FS } from "../parque/comun.js";
import { IW0, IW1, PX0, PY0 } from "../parque/datos.js";
// profundidad: 1/w, que en pantalla sí es lineal. Las capas se levantan sin perder su lugar en la toma
const PROF = `const float I0 = 1. / 620., I1 = 1. / 260.; float prof(float w) { return 1. - 2. * (1. / w - I0) / (I1 - I0); }\n`;
const VS = `
layout(location = 0) in uvec4 a; uniform sampler2D tCampo, tMascara; ${VSUELTA} ${PROF}
float techo(vec3 P, float z0, float z1) { float s = 0.; for (int i = 0; i < 3; i++) { float z = mix(z0, z1, float(i) * .5); vec2 q = abs(P.xy + L.xy / L.z * z - vec2(36., 36.9)) - vec2(36., 23.1); float b = .4 + z * .16; s = max(s, (1. - smoothstep(-b, b, max(q.x, q.y))) / (1. + z * .035)); } return s; }
void main() {
  vec2 d = vec2(a.xy) * .0625 + vec2(${PX0.toFixed(1)}, ${PY0.toFixed(1)}); float w = 1. / (${IW0.toFixed(8)} + ${(IW1 - IW0).toFixed(8)} * float(a.z) / 4095.), r = float(a.w & 255u) / 128., al = 1.; uint s = a.w >> 8, g = s & 7u, k = s >> 3; vec3 h = azar(a.x * 1597334677u ^ a.y * 3812015801u ^ g);
  vec3 P = C.xyz + rayo(d) * w; bool red = k == 3u; float az = red ? 0. : alt[int(g)];
  // al juntarse, lo que queda adentro ya no se ve
  if (g == 0u && !red && P.z > .015 && P.z < .75 && P.x > -.1 && P.x < 72.1 && P.y > 13.7 && P.y < 60.1) r *= smoothstep(.7, 2.4, alt.y - alt.x);
  if (g == 1u && P.z > 10.5 && P.x > .6 && P.x < 71.4 && P.y > 14.4 && P.y < 59.4) r *= smoothstep(.4, 2.5, alt.w - alt.y);
  if (g == 2u) r *= smoothstep(.4, 2.5, abs(alt.w - alt.z)) * smoothstep(.05, .5, est.w - 1.);
  // cada capa le da sombra al terreno, más suave entre más alta
  if (g == 0u && !red && P.z < .4) { float so = max(techo(P, alt.y - alt.x, alt.y - alt.x + 13.), techo(P, alt.w - alt.x + 11.5, alt.w - alt.x + 12.2) * .8); r = mix(r, max(r, dens.x * .72), so * .55); }
  float hh = texture(tCampo, (P.xy - mar.xy) * mar.zw).r, cr = max(0., hh); P.z += hh * (g == 0u ? 1. : .25); r = max(r * (1. + clamp(hh * .5, -.35, .25)), min(r + cr * .6 * dens.y, .84 * dens.y));
  float iz = P.z + az;
  // barrido de luz que recorre la nave de abajo hacia arriba
  float ba = red ? 0. : bar.z * (1. - smoothstep(0., bar.y, abs(iz + (P.x + P.y) * .16 - bar.x))), viv = ba * .4; r *= 1. + .16 * ba;
  // la capa señalada se queda; las demás se aclaran
  if (!red) { float mia = res[int(g)]; al *= 1. - .62 * bar.w * (1. - mia); viv = max(viv, .55 * mia); }
  if (red && est.z > 0.) al *= 1. - .5 * est.z;
  P.z = iz;
  // entrada: el terreno se forma desde la retícula y de él salen las capas
  if (est.w < 3.4) {
    float D = distance(P.xy, vec2(34., -6.)), e0 = g == 0u ? .05 : .55 + .16 * float(g), t = clamp((est.w - e0 - D / 240.) / (.75 + .3 * h.y), 0., 1.), e = 1. - pow(1. - t, 3.); vec3 N = vec3(floor(P.xy / 8. + .5) * 8., 0.), Z = mix(N, P, g == 0u ? e : 1.); if (g > 0u) Z.z -= (1. - e) * (4. + 8. * h.x); else { float z = sin(e * PI); Z.z += z * (2. + 7. * h.x); } P = Z; r *= smoothstep(.02, .7, e);
  }
  vec3 p = aDis(P); vec2 px = (p.xy - enc.xy) * enc.z; vec4 m = texture(tMascara, px * pant.zw);
  if (red) { r *= sqrt(m.g) * (1. - .75 * smoothstep(1., 6., alt.x) * step(max(abs(P.x - 35.7) - 38.7, abs(P.y - 26.5) - 35.), 0.)); al *= (1. - smoothstep(470., 900., p.z) * .7) * smoothstep(0., .35, m.g); } else if (m.r < .996) { float q = 1. - m.r, c = h.z * .86; r *= smoothstep(c, c + .14, m.r) * (1. - .35 * q); q *= q; p.xy += (h.xy - vec2(.62, .60)) * vec2(26., 16.) * q; }
  punto(p.xy, k == 5u ? r * 1.42 : r, mix(k == 5u ? OSCURO : tinta(r), VIVO, clamp(max(viv, cr * 2.4), 0., .85)), al); if (gl_Position.x < 1.5) gl_Position.z = red ? prof(p.z + 2.) : prof(p.z - 1.1);
}`;
const VSP = `layout(location = 0) in vec4 p; ${PROF} void main() { vec3 P = p.xyz; P.z += alt[int(p.w)]; vec3 d = aDis(P); vec2 px = (d.xy - enc.xy) * enc.z; gl_Position = vec4(px.x * pant.x - 1., 1. - px.y * pant.y, est.w < 1.7 && p.w > .5 ? 2. : prof(d.z), 1.); }`;
const VSD = `layout(location = 0) in vec4 q; layout(location = 1) in vec2 h; uniform sampler2D tMascara; ${VSUELTA} ${PROF} void main() { vec3 d = aDis(q.xyz); float m = texture(tMascara, (d.xy - enc.xy) * enc.z * pant.zw).r; punto(d.xy, q.w * smoothstep(.2, .9, m) * smoothstep(1.4, 2.4, est.w), mix(tinta(q.w), VIVO, h.x), h.y); if (gl_Position.x < 1.5) gl_Position.z = prof(d.z - .5); }`;
function planos() {
  const v = [], cara = (c, a, b, d, e) => { for (const q of [a, b, d, a, d, e]) v.push(...q, c); }, caja = (c, x0, y0, z0, x1, y1, z1) => { cara(c, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); cara(c, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]); cara(c, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]); cara(c, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]); cara(c, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]); };
  const piso = (c, x0, y0, x1, y1, z) => cara(c, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]);
  for (const i of [1, 3, 4]) { const x = 12 * i + 3.14; caja(0, x - 1.25, -.4, -.3, x + 1.25, 12.6, 3.0); }                          // tráileres en su andén
  piso(1, 0, 13.8, 72, 60, 0); cara(1, [0, 13.8, -.5], [72, 13.8, -.5], [72, 13.8, 13.3], [0, 13.8, 13.3]); cara(1, [0, 13.8, -.5], [0, 60, -.5], [0, 60, 13.3], [0, 13.8, 13.3]); cara(1, [72, 13.8, -.5], [72, 60, -.5], [72, 60, 13.3], [72, 13.8, 13.3]); cara(1, [0, 60, -.5], [72, 60, -.5], [72, 60, 13.3], [0, 60, 13.3]);
  caja(1, -1.6, -2.4, -.5, 12, 13.8, 8.9); for (const x of [7, 15.5, 24, 32.5, 41, 49.5]) caja(1, x - 1.1, 22.2, 0, x + 1.1, 55.3, 5.6); caja(3, .4, 14.2, 11.5, 71.6, 59.6, 12.15); return new Float32Array(v);
}
export function crearCapas(G, B, P) {
  const { gl } = G, c = B.glsl + COMUN, prog = G.programa("capas", VS, FS, {}, c), pp = G.programa("planos", VSP, "out vec4 o; void main() { o = vec4(0.); }", {}, c), pd = G.programa("guías", VSD, FS, {}, c), vao = G.vao([[0, G.bufer(P.d), 4, gl.UNSIGNED_SHORT, "entero", 8, 0]]), pl = planos(), vp = G.vao([[0, G.bufer(pl), 4, gl.FLOAT, false, 16, 0]]);
  const tope = 6000, ds = new Float32Array(tope * 6), bs = G.bufer(ds, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), vd = G.vao([[0, bs, 4, gl.FLOAT, false, 24, 0], [1, bs, 2, gl.FLOAT, false, 24, 16]]);
  const sueltos = { n: 0, punto(x, y, z, r, vivo = 0, al = 1) { if (r > .02 && this.n < tope) ds.set([x, y, z, r, vivo, al], 6 * this.n++); } };
  return { sueltos, pinta(tex) {
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.colorMask(false, false, false, false); pp.usa(); gl.bindVertexArray(vp); gl.drawArrays(gl.TRIANGLES, 0, pl.length / 4); gl.colorMask(true, true, true, true); gl.depthMask(false);
    prog.usa(tex); gl.bindVertexArray(vao); gl.drawArrays(gl.POINTS, 0, P.n); if (sueltos.n) { pd.usa(tex); gl.bindVertexArray(vd); gl.bindBuffer(gl.ARRAY_BUFFER, bs); gl.bufferSubData(gl.ARRAY_BUFFER, 0, ds, 0, sueltos.n * 6); gl.drawArrays(gl.POINTS, 0, sueltos.n); }
  } };
}
