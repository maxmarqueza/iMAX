// Todo en puntos de una sola tinta: el tono de cada superficie es el tamaño de su punto y la malla va pegada a la superficie.
// Los colores salen tal como se ven en pantalla (sin conversión al final).
import { ShaderMaterial, Vector4, DoubleSide, FrontSide } from "three";
import { con, COMUN } from "../comun.js";
import { VERT_PIEZAS, VERT_INST, FIJO } from "../material.js";

export const TINTA = /* glsl */`
uniform vec2 uRes; uniform float uPto, uPix; uniform vec3 uTin, uAma, uBa; uniform vec4 uCg[4]; uniform vec2 uCw[4]; uniform vec4 uLr[3];
// distancia (px) al cuadro de texto más cercano
float alTexto(){ vec2 s = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y); float d = 1e5; for (int i = 0; i < 3; i++) { vec2 q = abs(s - uLr[i].xy) - uLr[i].zw; d = min(d, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0)); } return d / uPix; }
uniform vec4 uIsla; uniform vec2 uLejos;
float lejos(vec3 w){ vec2 q = abs(w.xz - uIsla.xy) - uIsla.zw; return 1.0 - smoothstep(uLejos.x, uLejos.y, length(max(q, 0.0))); }
float tonoDe(vec3 c){ float l = pow(clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0), 0.4545); return clamp((0.965 - l) * 1.16, 0.0, 0.94); }
// cada cara se reparte en un número entero de puntos, así ninguno sale cortado
float parte(float L, float p){ return L / max(1.0, floor(L / p + 0.5)); }
vec2 celda(vec2 S, float p){ if (S.x <= 0.0) return vec2(p); vec2 c = vec2(parte(S.x, p), parte(S.y, p)); if (S.x < p * 0.75) c.y = parte(S.y, max(S.x * 1.3, p * 0.8)); if (S.y < p * 0.75) c.x = parte(S.x, max(S.y * 1.3, p * 0.8)); return c; }
float punto(vec2 uv, vec2 ce, float a){
  vec2 gx = dFdx(uv), gy = dFdy(uv), z = (fract(uv / ce) - 0.5) * ce; float m = min(ce.x, ce.y), r = min(sqrt(a * ce.x * ce.y / 3.1416), m * 0.60), d = length(z);
  vec2 q = z / max(d, 1e-6); float f = max(length(vec2(dot(q, gx), dot(q, gy))), 1e-6), R = max(r, f * 0.5), k = clamp((R - d) / f + 0.5, 0.0, 1.0) * min(1.0, r * r / (R * R));
  float px = sqrt(ce.x / max(length(vec2(gx.x, gy.x)), 1e-6) * ce.y / max(length(vec2(gx.y, gy.y)), 1e-6)); return mix(k, a * 0.92, smoothstep(3.4, 2.1, px));
}
// donde pasa una señal los puntos se agrupan y escriben cifras y signos
const int GL[14] = int[14](31599, 11415, 29671, 29647, 23497, 31183, 31215, 29257, 31727, 31695, 5265, 17492, 1488, 10922);
float senal(vec3 p){ float r = uBa.z * max(0.0, 1.0 - abs(p.x - uBa.x) / uBa.y); for (int i = 0; i < 4; i++) if (uCw[i].y > 0.003) r = max(r, uCw[i].y * max(0.0, 1.0 - abs(distance(p, uCg[i].xyz) - uCg[i].w) / uCw[i].x)); return r; }
float azar2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float codigo(float m, vec2 uv, float a, float k){
  if (k < 0.02) return m; vec2 ce = uPto * vec2(2.7, 3.9), id = floor(uv / ce), f = fract(uv / ce) * vec2(4.0, 6.0) - 0.5; float h = azar2(id); if (k * 1.5 < h) return m;
  int g = GL[int(azar2(id + floor(uTiempo * 5.0 + h * 9.0) * 0.37) * 13.99)]; float b = 0.0, w = max(length(fwidth(uv / ce * vec2(4.0, 6.0))) * 0.6, 0.05);
  if (f.x > 0.0 && f.x < 3.0 && f.y > 0.0 && f.y < 5.0) { int c = int(f.x), l = 4 - int(f.y); b = float((g >> (14 - (l * 3 + c))) & 1) * clamp((0.56 - length(fract(f) - 0.5)) / w + 0.5, 0.0, 1.0); }
  return a > 0.5 ? 1.0 - b : b * 0.98;
}
`;

const VERT = /* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec2 aUv; attribute vec4 aCol, aMat, aCara;
varying vec2 vU; varying vec3 vC, vN, vW; flat varying vec4 vM, vL;
${VERT_PIEZAS}
${VERT_INST}
void main(){
  vec3 transformed = position, nn = normal; vec2 est = vec2(1.0, 0.0);
  #ifdef PIEZAS
    moverPieza(transformed, nn, est);
  #endif
  mat4 M = modelMatrix; vC = pow(aCol.rgb, vec3(2.2));
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix; vC *= aInst.rgb; transformed *= crecer(M);
  #endif
  vec4 worldPosition = M * vec4(transformed, 1.0); vN = normalize(mat3(M) * nn); vec3 transformedNormal = normalize(mat3(viewMatrix) * vN);
  vec4 mvPosition = viewMatrix * worldPosition; gl_Position = projectionMatrix * mvPosition; vU = aUv; vM = aMat; vL = aCara; vW = worldPosition.xyz;
  #include <shadowmap_vertex>
}`;
const FRAG = /* glsl */`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${COMUN}
${TINTA}
uniform sampler2D uAtlas, uMascara; uniform vec4 uLetra; uniform float uActiva, uAcento, uLlena;
varying vec2 vU; varying vec3 vC, vN, vW; flat varying vec4 vM, vL;
float linea(float x, float p, float w){ float a = fwidth(x), d = abs(fract(x / p + 0.5) - 0.5) * p; w = max(w, a * 0.9); return (1.0 - smoothstep(w * 0.5 - a * 0.5, w * 0.5 + a * 0.5, d)) * (1.0 - smoothstep(0.12, 0.30, a / p)); }
void main(){
  float velo = smoothstep(4.0, 34.0, alTexto()) * lejos(vW);
  if (uLlena > 0.5) { gl_FragColor = vec4(mix(vec3(1.0), uTin, velo), 0.0); return; }
  vec3 N = normalize(gl_FrontFacing ? vN : -vN), V = normalize(cameraPosition - vW), alb = vC; float em = vM.y / 255.0, q = vM.w, li = 0.0, tinta = 0.0, blanco = 0.0; int p = int(vM.x + 0.5);
  float ama = step(0.45, vC.r) * step(vC.b, 0.05) * uAcento;                          // piezas amarillas: van en amarillo solo donde hay acento
  if (ama < 0.5 && vC.b < 0.05 && vC.r > 0.45) alb = vec3(0.32);
  if (p == 1) li = linea(vU.y, 6.1, 0.05) * 0.5;
  else if (p == 2) li = max(linea(vU.x, q > 0.0 ? q * 0.1 : 8.0, 0.06), linea(vU.y, 3.4, 0.04)) * 0.7;
  else if (p == 3) { blanco = smoothstep(0.42, 0.58, texture2D(uMascara, vU / vec2(42.0, 9.0)).r); }
  else if (p == 4) li = linea(vU.y, 0.56, 0.04) * 0.6;
  else if (p == 5 && uLetra.w > 0.0) {
    vec2 f = vec2(vU.x / 47.3, vU.y / 55.3); float c;
    if (uLetra.z > 0.0) c = texture2D(uAtlas, uLetra.xy + f * uLetra.z).a; else { vec2 m = (f - vec2(0.5, 0.5)) / vec2(0.90, 0.50) + 0.5; c = max(abs(m.x - 0.5), abs(m.y - 0.5)) < 0.5 ? texture2D(uMascara, m).r : 0.0; }
    tinta = smoothstep(0.40, 0.60, c) * step(length(f - 0.5) * 1.42, uLetra.w * 1.05);
  } else if (p == 6) { float x = vU.x + vU.y, per = q > 0.0 ? q * 0.1 : 0.9; alb *= mix(0.25, 1.0, step(per * 0.25, abs(fract(x / per) - 0.5) * per)); }
  else if (p == 7) { float cu = max(q, 10.0) * 0.1; li = max(linea(vU.x, cu, 0.10), linea(vU.y, 1.8, 0.07)); alb = vec3(0.10 + 0.30 * hash1(floor(vec2(vU.x / cu, vU.y / 3.6)))); }
  else if (p == 10) li = linea(vU.y, 0.9, 0.02) * 0.4;
  else if (p == 11) { vec4 t = texture2D(uAtlas, vU); if (q > 0.5 && t.a < 0.4) discard; if (q > 0.5) blanco = 1.0; else tinta = smoothstep(0.35, 0.65, t.a); }
  vec3 c = mix(iluminar(alb, N, V, 1.0, getShadowMask(), 0.0), alb * 1.06, em); float a = tonoDe(c); if (ama > 0.5) a = clamp((0.62 - pow(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.4545)) * 1.7, 0.0, 0.8);
  float k; if (vL.x < 0.0) k = a; else { vec2 uv = vU - vL.zw; vec2 ce = celda(vL.xy, uPto); k = punto(uv, ce, a); k = codigo(k, vU, a, senal(vW)); }
  k = max(k, li); k *= 1.0 - blanco;
  vec3 base = mix(vec3(1.0), uAma, ama), o = mix(base, uTin, k); o = mix(o, mix(uTin, uAma, uActiva), tinta);
  gl_FragColor = vec4(mix(vec3(1.0), o, velo), velo);
}`;
export function material({ piezas = null, acento = 0, llena = 0, dos = false } = {}) {
  return new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines: piezas ? { PIEZAS: 1 } : {}, lights: true, side: dos ? DoubleSide : FrontSide,
    uniforms: con({ uPiezas: { value: piezas }, uCrece: { value: FIJO }, uLetra: { value: new Vector4(0, 0, 0, 0) }, uActiva: { value: 0 }, uAcento: { value: acento }, uLlena: { value: llena } }) });
}
