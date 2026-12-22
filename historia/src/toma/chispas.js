// Soldadura: destellos y chispas en las uniones cuando la estructura ya se asentó
import { GLSL } from "./comun.js";
const N = 15;                                                                // por unión: un destello y catorce chispas
const VS = /* glsl */`
layout(location = 0) in vec4 aP; uniform vec2 uK; flat out vec4 vC;
void main(){
  int k = gl_VertexID % ${N}; float s = aP.w, t = uC1.w, turno = floor(t * 1.15 + s * 7.0), pren = step(0.50, azar(vec2(s * 91.0, turno * 0.37))) * step(aP.x / 72.0 * 0.22 + aP.y / 42.0 * 0.08 + 0.44, uK.x) * uK.y, parp = 0.45 + 0.55 * azar(vec2(s * 17.0, floor(t * 26.0)));
  vec3 p = aP.xyz; float tam, a;
  if (k == 0) { tam = 3.0; a = parp * pren; }
  else { float q = float(k), f = fract(t * (1.5 + azar(vec2(q, s)) * 0.8) + q * 0.37), g = azar(vec2(q, floor(t * 1.5 + q * 0.37))) * 6.2832; p += vec3(cos(g), sin(g), 0.0) * f * (0.7 + 1.1 * azar(vec2(g, q))) + vec3(0.0, 0.0, 0.9 * f - 3.6 * f * f); tam = 0.21; a = pren * (1.0 - f) * 1.7; }
  if (a < 0.01) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; return; }
  gl_Position = uVP * vec4(p, 1.0); gl_PointSize = clamp(tam / (gl_Position.w * uPx.z), k == 0 ? 6.0 : 2.2, 220.0); gl_Position.z -= 0.0012 * gl_Position.w; vC = vec4(k == 0 ? vec3(0.62, 0.82, 1.0) : vec3(1.0, 0.62, 0.20), a);
}`;
const FS = /* glsl */`flat in vec4 vC; out vec4 sale; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = length(q), a = vC.b > 0.5 ? exp(-d * d * 26.0) * 1.7 + 0.42 * exp(-d * 3.6) + 0.30 * exp(-abs(q.x) * 26.0 - abs(q.y) * 2.6) + 0.30 * exp(-abs(q.y) * 26.0 - abs(q.x) * 2.6) : 1.0 - smoothstep(0.5, 1.0, d); sale = vec4(vC.rgb * a * vC.a * (1.0 - smoothstep(0.82, 1.0, d)), 0.0); }`;
export function crearChispas(G, bloque, H, bin) {
  const { gl } = G, p = G.programa("chispas", VS, FS, {}, bloque.glsl + GLSL), l = []; let n = 0;
  for (const e of H.estructura) if (e.tipo === "columna") { const m = new Float32Array(bin, e.m[0], e.m[1]); for (let i = 0; i < e.n; i++) for (let k = 0; k < N; k++) l.push(m[i * 12 + 3], m[i * 12 + 7], H.nave.ZV - .35, ((i * 7 + 3 + e.n) % 23) / 23), n++; }
  const v = G.vao([[0, G.bufer(new Float32Array(l)), 4, gl.FLOAT]]);
  return { pinta(arma, k) { gl.depthMask(false); gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE); p.usa().pon({ uK: [arma, k] }); gl.bindVertexArray(v); gl.drawArrays(gl.POINTS, 0, n); gl.depthMask(true); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); } };
}
