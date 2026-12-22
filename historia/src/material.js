// Material único para naves, tráilers, caseta, grúa… Los detalles (lámina, juntas, cortinas, puntos) se dibujan en el sombreador.
import { ShaderMaterial, Vector2, Vector3, Vector4, FrontSide, DoubleSide, RGBADepthPacking, DataTexture, RGBAFormat, FloatType, NearestFilter } from "three";
import { COMUN, FONDO, con, VIVA } from "./comun.js";

export const VERT_PIEZAS = /* glsl */`
#ifdef PIEZAS
  attribute float aPieza;
  uniform sampler2D uPiezas;
  // Cada pieza trae su matriz (3 renglones) y su estado: asentada, brillo
  void moverPieza(inout vec3 p, inout vec3 n, out vec2 est){
    int k = int(aPieza + 0.5);
    vec4 a = texelFetch(uPiezas, ivec2(0, k), 0), b = texelFetch(uPiezas, ivec2(1, k), 0), c = texelFetch(uPiezas, ivec2(2, k), 0), e = texelFetch(uPiezas, ivec2(3, k), 0);
    vec4 q = vec4(p, 1.0);
    p = vec3(dot(a, q), dot(b, q), dot(c, q));
    n = vec3(dot(a.xyz, n), dot(b.xyz, n), dot(c.xyz, n));
    est = e.xy;
  }
#endif
`;

// Instancias (tarimas, racks, tráilers estacionados): aparecen cuando el frente uCrece pasa por su lugar
export const VERT_INST = /* glsl */`
#ifdef USE_INSTANCING
  attribute vec4 aInst; uniform vec2 uCrece;
  float crecer(mat4 M){ float t = clamp((M[3].z - uCrece.x) / uCrece.y - aInst.w * 0.9, 0.0, 1.0); float q = t - 1.0; return t <= 0.0 ? 0.0 : 1.0 + 2.4 * q * q * q + 1.4 * q * q; }
#endif
`;

const VERT = /* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec2 aUv; attribute vec4 aCol, aMat;
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;
#ifdef USE_INSTANCING
  flat varying vec4 vInst;
#endif
${VERT_PIEZAS}
${VERT_INST}
void main(){
  vec3 transformed = position; vec3 nn = normal; vec2 est = vec2(1.0, 0.0);
  #ifdef PIEZAS
    moverPieza(transformed, nn, est);
  #endif
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix; vInst = aInst; transformed *= crecer(M); if (crecer(M) <= 0.0) transformed = vec3(0.0);
  #endif
  vec4 worldPosition = M * vec4(transformed, 1.0);
  vN = normalize(mat3(M) * nn);
  vec3 transformedNormal = normalize(mat3(viewMatrix) * vN);
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  vU = aUv; vC = vec4(pow(aCol.rgb, vec3(2.2)), mix(1.0, aCol.a, est.x)); vM = aMat; vW = worldPosition.xyz; vBrillo = est.y;
  #include <shadowmap_vertex>
}`;

const FRAG = /* glsl */`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${COMUN}
${FONDO}
uniform sampler2D uAtlas, uMascara;
uniform float uLuces, uOpaco; uniform vec4 uLetra; uniform vec3 uLetraC;
#ifdef USE_INSTANCING
  flat varying vec4 vInst;
#endif
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;

// Línea suave de ancho w (m) en x = 0 mod p; se apaga cuando ya no cabe en la pantalla
float linea(float x, float p, float w){
  float a = fwidth(x), d = abs(fract(x / p + 0.5) - 0.5) * p;
  return (1.0 - smoothstep(w * 0.5 - a * 0.5, w * 0.5 + a, d)) * clamp(w * 2.2 / a, 0.0, 1.0) * (1.0 - smoothstep(0.35, 0.9, a / p));
}
void main(){
  if (uEspejo > 0.5 && vW.y < 0.02) discard;
  vec3 N = normalize(gl_FrontFacing ? vN : -vN), V = normalize(cameraPosition - vW);
  vec3 alb = vC.rgb;
  #ifdef USE_INSTANCING
    alb *= vInst.rgb;
  #endif
  float ao = vC.a, g = vM.z / 255.0, em = vM.y / 255.0; int p = int(vM.x + 0.5); float q = vM.w;
  // eje horizontal de la cara, para inclinar la normal en las costillas de la lámina
  vec3 T = normalize(abs(N.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : cross(vec3(0.0, 1.0, 0.0), N));
  float fu = fwidth(vU.x), fv = fwidth(vU.y);
  if (p == 1) {                                                          // lámina acanalada
    float per = q > 0.0 ? q * 0.1 : 0.5, x = vU.x / per, ve = 1.0 - smoothstep(0.18, 0.5, fu / per);
    float t = fract(x) - 0.5, s = smoothstep(0.16, 0.22, abs(t)) - smoothstep(0.38, 0.44, abs(t));
    N = normalize(N + T * sign(t) * s * 0.75 * ve);
    alb *= 1.0 - 0.22 * ve * smoothstep(0.40, 0.5, abs(t));
    alb *= 1.0 - 0.25 * linea(vU.y, 6.1, 0.05);
  } else if (p == 2) {                                                   // panel de concreto o aislado
    float pu = q > 0.0 ? q * 0.1 : 8.0;
    alb *= 1.0 - 0.42 * max(linea(vU.x, pu, 0.07), linea(vU.y, 3.4, 0.05));
    alb *= 0.965 + 0.05 * hash1(floor(vec2(vU.x / pu, vU.y / 3.4)));
  } else if (p == 3) {                                                   // muro con retícula de puntos; el texto se lee por el tamaño del punto
    float s = 0.40; vec2 c = floor(vU / s), f = (fract(vU / s) - 0.5) * s; vec2 m = (c + 0.5) * s / vec2(42.0, 9.0);
    float t = texture2D(uMascara, m).r, r = mix(0.045, 0.172, t), a = max(fu, fv);
    float d = 1.0 - smoothstep(r - a * 0.6, r + a * 0.6, length(f));
    float lejos = smoothstep(0.16, 0.42, a / s), cob = 3.1416 * r * r / (s * s);
    d = mix(d, cob, lejos);
${VIVA ? "    t = mix(t, texture2D(uMascara, vU / vec2(42.0, 9.0)).r, lejos); d = mix(d, mix(0.12, 0.94, t), lejos);   // desde el aire los puntos ya no se distinguen: letra lisa y sin escalones\n" : ""}    alb = mix(alb, mix(vec3(0.30, 0.42, 0.56), vec3(0.92, 0.95, 1.0), t), d * mix(0.55, 1.0, t));
    alb *= 1.0 - 0.45 * linea(vU.x, 8.0, 0.06);
  } else if (p == 4) {                                                   // cortina seccional
    float h = 0.56, y = vU.y / h, ve = 1.0 - smoothstep(0.2, 0.6, fv / h);
    alb *= 1.0 - 0.38 * linea(vU.y, h, 0.035);
    N = normalize(N + vec3(0.0, 1.0, 0.0) * (smoothstep(0.80, 0.98, fract(y)) - smoothstep(0.20, 0.02, fract(y))) * 0.5 * ve);
    vec2 w = abs(vec2(vU.x - 1.45, vU.y - 1.96)); float vid = step(w.x, 0.34) * step(w.y, 0.13);
    alb = mix(alb, vec3(0.03, 0.07, 0.13), vid);
  } else if (p == 5) {                                                   // cubierta engargolada
    float x = vU.x / 0.6, ve = 1.0 - smoothstep(0.15, 0.5, fu / 0.6);
    float t = fract(x) - 0.5;
    if (uLetra.w > 0.0) {                                                // letra gigante en medio tono: uLetra = u0, v0, lado (uv; negativo en espejo), avance
      float pz = 1.35; vec2 c = floor(vU / pz), f2 = (fract(vU / pz) - 0.5) * pz, cc = (c + 0.5) * pz; vec2 lc = vec2(cc.x / 47.3, cc.y / 55.3); if (uLetra.z < 0.0) lc.x = 1.0 - lc.x;
      float cob = texture2D(uAtlas, uLetra.xy + lc * abs(uLetra.z)).a; float rr = 0.70 * cob * clamp(uLetra.w * 2.2 - length(lc - 0.5) * 1.6, 0.0, 1.0);
      float aa = max(fu, fv), dd = 1.0 - smoothstep(rr - aa * 0.7, rr + aa * 0.7, length(f2)); dd = mix(dd, min(1.0, 3.1416 * rr * rr / (pz * pz)), smoothstep(0.3, 0.7, aa / pz));
      alb = mix(alb, uLetraC, dd * step(0.01, rr));
    }
    alb *= 1.0 - 0.30 * linea(vU.x, 0.6, 0.06); N = normalize(N + vec3(sign(t) * smoothstep(0.40, 0.5, abs(t)) * 0.6 * ve, 0.0, 0.0));
  } else if (p == 6) {                                                   // franja de seguridad
    float x = vU.x + vU.y, per = q > 0.0 ? q * 0.1 : 0.9, a = fwidth(x), d = abs(fract(x / per) - 0.5) * per;
    alb = mix(vec3(0.010, 0.020, 0.038), alb, smoothstep(per * 0.25 - a * 0.6, per * 0.25 + a * 0.6, d));
  } else if (p == 7) {                                                   // ventana con gente trabajando adentro
    float cu = max(q, 10.0) * 0.1; vec2 c = floor(vec2(vU.x / cu, vU.y / 3.6)); float h = hash1(c + floor(vW.xz / 40.0));
    float m = max(linea(vU.x, cu, 0.10), linea(vU.y, 1.8, 0.07));
    vec3 dentro = mix(vec3(0.34, 0.47, 0.62), vec3(1.0, 0.90, 0.70), step(0.55, h)) * mix(0.55, 1.05, hash1(c + 7.3));
    dentro *= 0.75 + 0.45 * fract(vU.y / 3.6);
    alb = mix(dentro, vec3(0.012, 0.03, 0.06), m); em = (1.0 - m) * mix(0.35, 0.8, uLuces);
  } else if (p == 8) {                                                   // caja de tráiler
    alb *= 1.0 - 0.16 * linea(vU.x, 1.22, 0.03);
    N = normalize(N + T * sin(vU.x * 6.2832 / 0.305) * 0.05 * (1.0 - smoothstep(0.1, 0.4, fu / 0.305)));
  } else if (p == 9) {                                                   // montante de rack: perforaciones
    vec2 f = fract(vU / vec2(0.12, 0.16)) - 0.5; alb *= 1.0 - 0.5 * (1.0 - smoothstep(0.16, 0.24, length(f))) * (1.0 - smoothstep(0.1, 0.4, fv / 0.16));
  } else if (p == 10) {                                                  // caja de cartón con cinta
    float w = abs(vU.x - q * 0.05); alb = mix(alb, alb * 1.28 + 0.05, step(w, 0.07));
    alb *= 1.0 - 0.25 * linea(vU.y, 0.9, 0.02);
  } else if (p == 11) {                                                  // calca del atlas
    vec4 t = texture2D(uAtlas, vU); if (q > 0.5 && t.a < 0.02) discard; alb = mix(alb, t.rgb, t.a);
  }
  float sh = getShadowMask();
  vec3 c = iluminar(alb, N, V, ao, sh, g);
  c = mix(c, alb * 1.06, em);
  c = mix(c, vec3(1.0, 0.54, 0.004) * (0.62 + 0.45 * max(dot(N, uSol), 0.0)), vBrillo);
  c = mix(c, fondo(vW), bruma(vW));
  gl_FragColor = vec4(c, uOpaco);
  #include <colorspace_fragment>
}`;

const SOMBRA_V = /* glsl */`
#include <common>
${VERT_PIEZAS}
${VERT_INST}
void main(){
  vec3 p = position; vec3 n = normal; vec2 e;
  #ifdef PIEZAS
    moverPieza(p, n, e);
  #endif
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
    M = modelMatrix * instanceMatrix; p *= crecer(M);
  #endif
  gl_Position = projectionMatrix * viewMatrix * M * vec4(p, 1.0);
}`;
const SOMBRA_F = "void main(){ gl_FragColor = vec4(1.0); }";

export const FIJO = new Vector2(-9999, 1);
export function material({ piezas = null, dos = false, crece = FIJO } = {}) {
  const def = {}; if (piezas) def.PIEZAS = 1;
  const m = new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines: def, lights: true, side: dos ? DoubleSide : FrontSide,
    uniforms: con({ uPiezas: { value: piezas }, uLuces: { value: 1 }, uOpaco: { value: 1 }, uCrece: { value: crece }, uLetra: { value: new Vector4(0, 0, 0, 0) }, uLetraC: { value: new Vector3(0.0085, 0.030, 0.078) } }) });
  return m;
}
export function sombra(piezas = null, crece = FIJO) {
  const def = {}; if (piezas) def.PIEZAS = 1;
  return new ShaderMaterial({ vertexShader: SOMBRA_V, fragmentShader: SOMBRA_F, defines: def, uniforms: { uPiezas: { value: piezas }, uCrece: { value: crece } } });
}

// Vidrio: se ve el interior y refleja el cielo blanco según el ángulo
export function vidrio(piezas = null) {
  const def = {}; if (piezas) def.PIEZAS = 1;
  return new ShaderMaterial({ vertexShader: VERT, defines: def, lights: true, transparent: true, depthWrite: false, uniforms: con({ uPiezas: { value: piezas } }),
    fragmentShader: /* glsl */`
#include <common>
${COMUN}
${FONDO}
varying vec2 vU; varying vec4 vC; flat varying vec4 vM; varying vec3 vN, vW; varying float vBrillo;
void main(){
  vec3 N = normalize(gl_FrontFacing ? vN : -vN), V = normalize(cameraPosition - vW);
  float F = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
  vec3 R = reflect(-V, N);
  vec3 c = entorno(R) * mix(0.75, 1.0, smoothstep(-0.2, 0.5, R.y));
  float a = clamp(0.10 + F * 0.85, 0.0, 0.92);
  c = mix(vec3(0.05, 0.12, 0.22), c, clamp(F * 1.6 + 0.12, 0.0, 1.0));
  c = mix(c, vec3(1.0, 0.54, 0.004), vBrillo);
  float b = bruma(vW);
  gl_FragColor = vec4(c, mix(a, 0.0, b));
  #include <colorspace_fragment>
}` });
}

// Tabla de piezas móviles: 4 texeles por pieza (3 renglones de la matriz y su estado)
export class Piezas {
  constructor(n) {
    this.n = n; this.d = new Float32Array(n * 16);
    this.tex = new DataTexture(this.d, 4, n, RGBAFormat, FloatType); this.tex.minFilter = this.tex.magFilter = NearestFilter; this.tex.needsUpdate = true;
    for (let i = 0; i < n; i++) this.pon(i, null);
  }
  // Mueve la pieza i: desplazamiento, giro alrededor de su pivote, escala, asentada 0..1 y brillo amarillo 0..1
  pon(i, piv, dx = 0, dy = 0, dz = 0, rx = 0, ry = 0, rz = 0, s = 1, asentada = 1, brillo = 0, sy = s) {
    const o = i * 16, d = this.d;
    const cy = Math.cos(ry), sY = Math.sin(ry), cx = Math.cos(rx), sX = Math.sin(rx), cz = Math.cos(rz), sZ = Math.sin(rz);
    const r0 = (cy * cz + sY * sX * sZ) * s, r1 = (-cy * sZ + sY * sX * cz) * sy, r2 = sY * cx * s;
    const r3 = cx * sZ * s, r4 = cx * cz * sy, r5 = -sX * s;
    const r6 = (-sY * cz + cy * sX * sZ) * s, r7 = (sY * sZ + cy * sX * cz) * sy, r8 = cy * cx * s;
    const px = piv ? piv[0] : 0, py = piv ? piv[1] : 0, pz = piv ? piv[2] : 0;
    d[o] = r0; d[o + 1] = r1; d[o + 2] = r2; d[o + 3] = px + dx - (r0 * px + r1 * py + r2 * pz);
    d[o + 4] = r3; d[o + 5] = r4; d[o + 6] = r5; d[o + 7] = py + dy - (r3 * px + r4 * py + r5 * pz);
    d[o + 8] = r6; d[o + 9] = r7; d[o + 10] = r8; d[o + 11] = pz + dz - (r6 * px + r7 * py + r8 * pz);
    d[o + 12] = asentada; d[o + 13] = brillo;
  }
  lista() { this.tex.needsUpdate = true; }
}
