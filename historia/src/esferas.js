// La retícula de puntos: miles de esferas (cuadros que miran a la cámara) que hacen de piso, forman letras y copas de árbol.
import { InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute, ShaderMaterial, Mesh, Vector2, Vector3, Vector4, CustomBlending, OneFactor, ZeroFactor } from "three";
import { COMUN, FONDO, con, VIVA } from "./comun.js";

// La orilla suave de las esferas sale de su transparencia, pero esa transparencia no debe quedarse en el lienzo: Safari la ensuciaba con puntos negros
export const OPACO = { blending: CustomBlending, blendSrc: OneFactor, blendDst: ZeroFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor };

export const PASO = 1.2;                                        // separación de la retícula del piso (m)

// Altura y tamaño de cada punto del piso. Lo usan las esferas y también el piso para dibujar su sombra.
export const OLAS = /* glsl */`
uniform vec4 uAuto[6]; uniform vec4 uPuntero, uOnda, uPlanoR; uniform vec4 uLote, uRed; uniform float uMar, uLoteF, uAltura; uniform sampler2D uPlano;
${VIVA ? "uniform float uPaso, uLoteG;\n#define PASO uPaso" : `const float PASO = ${PASO.toFixed(3)};`}
${VIVA ? "uniform sampler2D uOndas; uniform vec4 uOndasR; uniform float uOndasF;" : ""}
// devuelve: altura del centro, radio, tinte amarillo
vec3 puntoPiso(vec2 c){
  vec4 pl = texture2D(uPlano, (c - uPlanoR.xy) / uPlanoR.zw);
  vec2 k = floor(c / PASO + 0.5);
  float gr = step(0.5, 1.0 - min(1.0, mod(k.x, 6.0) + mod(k.y, 6.0)));
  float r = mix(0.135 * (1.0 - smoothstep(0.25, 0.8, uAltura)), 0.215 + 0.40 * uAltura, gr) * smoothstep(0.35, 0.65, pl.r)${VIVA ? " * PASO / 1.2" : ""};
  // el lote se despeja del centro hacia afuera cuando empieza la obra
  vec2 ql = abs(${VIVA ? "mat2(cos(uLoteG), sin(uLoteG), -sin(uLoteG), cos(uLoteG)) * (c - uLote.xy)" : "c - uLote.xy"}) - uLote.zw; float dl = max(ql.x, ql.y), lt = 0.0;
  if (dl < 1.2) { float fr = clamp(uLoteF * 1.35 - length((c - uLote.xy) / uLote.zw) * 0.25, 0.0, 1.0); r *= 1.0 - fr * step(dl, 0.6); lt = sin(fr * 3.1416) * step(dl, 0.6); }
  float t = uTiempo;
  float o = sin(c.x * 0.21 + t * 0.75) + sin(c.y * 0.155 - t * 0.6 + c.x * 0.06) + 0.6 * sin((c.x - c.y) * 0.11 + t * 0.9);
  float y = r + uMar * max(0.0, 1.0 + o * 0.62) + lt * 1.6, am = lt;
  // red de calles: pulsos amarillos que recorren el bulevar y entran a cada patio
  if (uRed.x > 0.0) {
    float zp = mod(c.y - 50.0 + 48.0, 96.0) - 48.0, eje = min(abs(abs(c.x) - 4.2), abs(abs(zp) - 1.8) + max(0.0, abs(c.x) - 66.0));
    float en = (1.0 - smoothstep(0.55, 1.0, eje)) * smoothstep(0.35, 0.65, pl.r), al = abs(c.x) < 5.4 ? c.y : abs(c.x) + c.y;
    float av = step(distance(c, uOnda.xy), uRed.y) * uRed.x, pu = pow(0.5 + 0.5 * sin(al * 0.13 - uTiempo * 2.4), 3.0);
    am = max(am, en * av * (0.6 + 0.4 * pu)); r = mix(r, 0.34 + 0.30 * pu, en * av); y += en * av * (0.3 + pu * 0.9);
  }
  // los tráilers hunden los puntos a su paso
  for (int i = 0; i < 6; i++) {
    vec4 a = uAuto[i]; vec2 d = c - a.xy; d = vec2(d.x * a.z + d.y * a.w, -d.x * a.w + d.y * a.z);   // x a lo largo
    vec2 q = abs(d) - vec2(11.5, 1.5); float s = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
    float h = smoothstep(1.5, -0.1, s); y = mix(y, -r * 1.5, h); y += 0.42 * exp(-pow((s - 1.9) * 1.25, 2.0));
  }
  float dp = distance(c, uPuntero.xy), lp = exp(-dp * dp / (uPuntero.w * uPuntero.w + 0.001)) * uPuntero.z; y += lp * 1.25; am = max(am, smoothstep(0.12, 0.7, lp));
  float ro = distance(c, uOnda.xy) - uOnda.z, on = exp(-ro * ro / 22.0) * uOnda.w; y += on * 3.2; am = max(am, smoothstep(0.25, 0.85, on));
${VIVA ? `  vec2 uo = (c - uOndasR.xy) / uOndasR.zw;
  if (uo.x > 0.0 && uo.x < 1.0 && uo.y > 0.0 && uo.y < 1.0) { float w = textureLod(uOndas, uo, 0.0).r; y = max(y + w * uOndasF, -r * 1.5); am = max(am, smoothstep(0.22, 0.85, w)); }
` : ""}${VIVA ? `  float cre = 1.0 + (PASO / 1.2 - 1.0) * 0.95 * smoothstep(0.25, 0.6, am); y += r * (cre - 1.0); r *= cre;
` : ""}  return vec3(y, r, am);
}
`;

export const FRAG = /* glsl */`
#include <common>
${COMUN}
${FONDO}
varying vec2 vQ; varying vec3 vCol, vC; varying float vS, vR, vSuave;
void main(){
  float d = length(vQ), a = fwidth(d);
  #ifdef SUAVE
    float al = (1.0 - smoothstep(1.0 - vSuave, 1.0, d)) * (1.0 - 0.45 * vSuave);
  #else
    float al = 1.0 - smoothstep(1.0 - a * 1.2, 1.0, d);
  #endif
  if (al < 0.02) discard;
  float z = sqrt(max(0.0, 1.0 - min(d * d, 0.98)));
  vec3 X = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 V = normalize(cameraPosition - vC), N = normalize(X * vQ.x + Y * vQ.y + V * z);
  vec3 c = iluminar(vCol, N, V, 0.62 + 0.38 * smoothstep(-1.0, 0.6, N.y), vS, 0.55);
  c = mix(c, fondo(vC), bruma(vC));
  gl_FragColor = vec4(c, al);
  #include <colorspace_fragment>
}`;

export const CABEZA = /* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
${COMUN}
${OLAS}
varying vec2 vQ; varying vec3 vCol, vC; varying float vS, vR, vSuave;
#ifdef USE_SHADOWMAP
  #ifdef SHADOWMAP_TYPE_PCF
    uniform sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  #else
    uniform sampler2D directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
  #endif
#endif
float sombraEn(vec3 w){
  #ifdef USE_SHADOWMAP
    vec4 s = directionalShadowMatrix[0] * vec4(w + uSol * 0.35, 1.0); s.xyz /= s.w;
    if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
    #ifdef SHADOWMAP_TYPE_PCF
      return textureLod(directionalShadowMap[0], vec3(s.xy, s.z), 0.0);
    #else
      return step(s.z, textureLod(directionalShadowMap[0], s.xy, 0.0).r);
    #endif
  #else
    return 1.0;
  #endif
}
void poner(vec3 c, float r){
  vec4 mv = viewMatrix * vec4(c, 1.0); vSuave = 0.0;
  #ifdef SUAVE
    // cerca del lente se ven grandes y desenfocadas
    float cerca = 1.0 - smoothstep(2.5, 11.0, -mv.z); vSuave = cerca * 0.85; r *= 1.0 + cerca * 0.55;
    if (cerca <= 0.0) r = 0.0;
  #else
    if (-mv.z < 2.6) r = 0.0;
  #endif
  mv.xy += position.xy * r; vQ = position.xy; vC = c; vR = r;
  gl_Position = projectionMatrix * mv;
  if (r <= 0.0005) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`;

export const cuadro = () => { const g = new InstancedBufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

export function malla(geo, vert, uniforms, def = {}) {
  const m = new Mesh(geo, new ShaderMaterial({ vertexShader: CABEZA + vert, fragmentShader: FRAG, uniforms: con(uniforms), lights: true, defines: def, alphaToCoverage: true, ...OPACO }));
  m.frustumCulled = false; m.receiveShadow = true; return m;
}

// ------------------------------------------------------------------ Piso: la retícula sigue a la cámara, los puntos no se mueven de lugar
// salto = 6 dibuja solo los puntos grandes, para cubrir todo el horizonte desde el aire; hueco: medio ancho y largo que ya cubre la retícula fina
export function pisoDePuntos(nx, nz, { salto = 1, hueco = [0, 0], centro = new Vector2() } = {}) {
  const g = cuadro(), n = nx * nz, a = new Float32Array(n * 2);
  for (let j = 0, k = 0; j < nz; j++) for (let i = 0; i < nx; i++) { a[k++] = (i - (nx >> 1)) * salto; a[k++] = (j - (nz >> 1)) * salto; }
  g.setAttribute("aIJ", new InstancedBufferAttribute(a, 2)); g.instanceCount = n;
  const u = { uCentro: { value: centro }, uHueco: { value: new Vector2(...hueco) } };
  const m = malla(g, /* glsl */`
attribute vec2 aIJ; uniform vec2 uCentro, uHueco;
void main(){
  vec2 k = floor(uCentro / PASO), c = (floor(k / ${salto.toFixed(1)}) * ${salto.toFixed(1)} + aIJ) * PASO;
  vec3 p = puntoPiso(c); vec3 w = vec3(c.x, p.x, c.y);
  vCol = mix(vec3(0.0085, 0.030, 0.078), vec3(1.0, 0.54, 0.006), ${VIVA ? "smoothstep(0.43, 0.50, p.z)" : "p.z"});
  float f = bruma(w); vS = f > 0.97 ? 1.0 : sombraEn(w);
  if (uHueco.x > 0.0) { vec2 q = abs(c - k * PASO); p.y *= q.x < uHueco.x && q.y < uHueco.y ? 0.0 : smoothstep(0.55, 0.95, uAltura); }
  poner(w, f > 0.985 || p.x < -p.y ? 0.0 : p.y);
}`, u);
  m.userData.centro = centro; return m;
}

// ------------------------------------------------------------------ Letras: cada punto vive en la retícula del piso y sube a su lugar en la palabra
// lista: [{x, y, z, r, tono}] en coordenadas del mundo
export function letrasDePuntos(lista, { semilla = 1, reg = 7, piso = null } = {}) {
  const n = lista.length, a = new Float32Array(n * 4), b = new Float32Array(n * 4), c = new Float32Array(n * 4);
  let s = semilla; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  lista.forEach((q, i) => {
    a.set([q.x, q.y, q.z, q.r], i * 4);
    // sale de un punto cercano de la retícula
    const [ox, oz] = piso ? piso(az) : [q.x + (az() - 0.5) * 2 * reg, q.z + 3 + (az() - 0.35) * 3.2 * reg], gx = Math.round(ox / PASO) * PASO, gz = Math.round(oz / PASO) * PASO;
    b.set([gx, gz, az(), az()], i * 4);
    c.set([az() - 0.5, az() - 0.5, az(), q.tono || 0], i * 4);
  });
  const hacer = (def) => {
    const g = cuadro(); g.setAttribute("aCasa", new InstancedBufferAttribute(a, 4)); g.setAttribute("aPiso", new InstancedBufferAttribute(b, 4)); g.setAttribute("aAzar", new InstancedBufferAttribute(c, 4)); g.instanceCount = n;
    return g;
  };
  const u = { uForma: { value: 0 }, uEstalla: { value: 0 }, uTinte: { value: 0 }, uRaton: { value: new Vector4(0, 0, 0, 0) }, uMueve: { value: new Vector4(0, 0, 0, 0) }, uSale: { value: new Vector4(0, 0.65, 16, 26) } };     // uSale: se abre con los tráilers, empuje hacia la cámara, velocidad y dispersión
  const VERT = /* glsl */`
attribute vec4 aCasa, aPiso, aAzar; uniform float uForma, uEstalla, uTinte; uniform vec4 uRaton, uMueve, uSale;
vec3 lugar(out float r, out float am){
  float t = clamp(uForma * 1.9 - aPiso.z * 0.62 - (aCasa.y) * 0.022, 0.0, 1.0); float e = 1.0 - pow(1.0 - t, 3.2);
  vec3 a = vec3(aPiso.x, aCasa.w, aPiso.y), b = aCasa.xyz;
  // la figura puede girar sobre su eje y subir (uMueve: centro x, z, giro, altura)
  vec2 g0 = b.xz - uMueve.xy; float cg = cos(uMueve.z), sg = sin(uMueve.z); b.xz = uMueve.xy + vec2(g0.x * cg + g0.y * sg, -g0.x * sg + g0.y * cg); b.y += uMueve.w;
  vec3 p = mix(a, b, e);
  p.y += sin(e * 3.14159) * (3.0 + 5.0 * aPiso.w) * (1.0 - e * 0.4);
  p.xz += (aAzar.xy * 9.0) * sin(e * 3.14159) * (1.0 - e);
  // respiración leve ya formadas
  p += vec3(0.0, sin(uTiempo * 1.1 + aCasa.x * 0.35) * 0.05, sin(uTiempo * 0.8 + aCasa.x * 0.25 + aCasa.y * 0.4) * 0.10) * e * uSale.x;
  // un tráiler que cruza las letras las abre como cortina
  for (int i = 0; i < 4; i++) {
    vec4 u = uAuto[i]; vec2 d = p.xz - u.xy; float l = d.x * u.z + d.y * u.w, s = -d.x * u.w + d.y * u.z, as = abs(s);
    float k = smoothstep(16.0, 10.5, abs(l - 2.0)) * smoothstep(6.6, 4.4, p.y) * smoothstep(4.2, 1.6, as) * e * uSale.x;
    float ns = sign(s) * (2.0 + as * 0.52 + aAzar.z * 0.5), ds = (ns - s) * k; p.x += -u.w * ds; p.z += u.z * ds; p.y += k * (0.5 + 0.9 * aPiso.w); p.z += (aAzar.x) * k * 1.6;
  }
  // el puntero las aparta
  vec2 dr = p.xy - uRaton.xy; float q = exp(-dot(dr, dr) / 5.0) * uRaton.z * e; p.xy += normalize(dr + 0.001) * q * 1.5; p.z += q * 3.2;
  am = max(aAzar.w, smoothstep(0.25, 0.8, q));
  // estallido: salen hacia la cámara y vuelven a caer en la retícula
  float x = clamp(uEstalla * 1.35 - aAzar.z * 0.35, 0.0, 1.0);
  if (x > 0.0) {
    vec3 dir = normalize(vec3((b.x - uMueve.x) * 0.10 + aAzar.x * 1.6, 0.55 + aAzar.z * 0.9 + (aCasa.y - 6.0) * 0.06, uSale.y + aAzar.y * 1.4));
    float v = uSale.z + uSale.w * aPiso.w; vec3 f = p + dir * v * (1.0 - pow(1.0 - x, 2.2)); f.y -= 13.0 * x * x * (1.0 + aAzar.z);
    vec2 g = floor(f.xz / PASO + 0.5) * PASO; float ca = smoothstep(0.72, 1.0, x);
    f.xz = mix(f.xz, g, ca); f.y = max(mix(f.y, aCasa.w, ca), aCasa.w); p = f;
  }
  r = aCasa.w * mix(1.0, 0.75, smoothstep(0.7, 1.0, x)) * smoothstep(0.0, 0.05, uForma) * (1.0 - smoothstep(0.985, 1.0, uEstalla));
  return p;
}
`;
  const cuerpo = VERT + /* glsl */`
void main(){
  float r, am; vec3 w = lugar(r, am);
  vCol = mix(mix(vec3(0.0085, 0.030, 0.078), vec3(0.016, 0.075, 0.23), aAzar.z * 0.7), vec3(1.0, 0.54, 0.006), clamp(am + uTinte, 0.0, 1.0));
  vS = sombraEn(w); poner(w, r);
}`;
  const m = malla(hacer(), cuerpo, u);
  // versión desenfocada para las que pasan frente al lente
  const s2 = new Mesh(hacer(), new ShaderMaterial({ vertexShader: CABEZA + cuerpo, fragmentShader: FRAG, uniforms: con(u), lights: true, defines: { SUAVE: 1 }, transparent: true, depthWrite: false }));
  s2.frustumCulled = false; s2.renderOrder = 20; s2.receiveShadow = true;
  // sombra: cuadros que miran al sol
  m.castShadow = true;
  m.customDepthMaterial = new ShaderMaterial({
    uniforms: con(u, false), side: 2,
    vertexShader: `#include <common>\n${COMUN}\nuniform vec4 uAuto[6];\nconst float PASO = ${PASO.toFixed(3)};\nvarying vec2 vQ;\n${VERT}\nvoid main(){ float r, am; vec3 w = lugar(r, am); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: "varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }",
  });
  return { malla: m, suave: s2, u, n };
}

// ------------------------------------------------------------------ Copas de árbol: nubes de puntos que florecen en amarillo
export function copas(arboles, porArbol = 150) {
  const n = arboles.length * porArbol, a = new Float32Array(n * 4), b = new Float32Array(n * 4);
  let s = 77; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let k = 0;
  arboles.forEach((t, i) => {
    for (let j = 0; j < porArbol; j++, k++) {
      // esfera de Fibonacci con algo de relleno, un poco aplastada abajo
      const y = 1 - (j + 0.5) / porArbol * 2, f = j * 2.399963, q = Math.sqrt(1 - y * y), rr = t.r * (0.62 + 0.42 * Math.pow(az(), 0.45));
      const yy = y < 0 ? y * 0.62 : y * 0.95;
      a.set([t.x + Math.cos(f) * q * rr, t.h + yy * rr, t.z + Math.sin(f) * q * rr, (0.10 + 0.11 * az()) * (t.r / 2.1)], k * 4);
      b.set([az(), az(), i, (y + 1) / 2], k * 4);
    }
  });
  const g = cuadro(); g.setAttribute("aCasa", new InstancedBufferAttribute(a, 4)); g.setAttribute("aAzar", new InstancedBufferAttribute(b, 4)); g.instanceCount = n;
  const u = { uFlor: { value: 0 }, uFlorC: { value: new Vector4(0, 0, 0, 0) } };
  const cuerpo = /* glsl */`
attribute vec4 aCasa, aAzar; uniform float uFlor; uniform vec4 uFlorC;
vec3 lugar(out float r, out float fl){
  vec3 p = aCasa.xyz; float t = uTiempo * 0.9 + aCasa.x * 0.13 + aCasa.z * 0.09;
  p += vec3(sin(t + aAzar.x * 6.0) * 0.09, sin(t * 0.8 + aAzar.y * 6.0) * 0.06, cos(t * 0.7) * 0.07);
  float d = distance(aCasa.xz, uFlorC.xy); fl = smoothstep(0.0, 1.0, (uFlorC.z - d) / 14.0 - aAzar.x * 0.7) * uFlor;
  r = aCasa.w * (1.0 + fl * 0.38 + 0.35 * sin(fl * 3.1416));
  return p;
}
`;
  const m = malla(g, cuerpo + /* glsl */`
void main(){
  float r, fl; vec3 w = lugar(r, fl); float f = bruma(w);
  vec3 tinta = mix(vec3(0.010, 0.040, 0.10), vec3(0.055, 0.15, 0.30), aAzar.w * 0.75);
  vCol = mix(tinta, mix(vec3(1.0, 0.44, 0.002), vec3(1.0, 0.66, 0.05), aAzar.y), ${VIVA ? "smoothstep(-0.05, 0.05, fl - 0.25 - 0.5 * aAzar.y)" : "fl"});
  vS = f > 0.97 ? 1.0 : mix(0.35, 1.0, aAzar.w) ; poner(w, f > 0.985 ? 0.0 : r);
}`, u);
  m.castShadow = true;
  m.customDepthMaterial = new ShaderMaterial({
    uniforms: con(u, false), side: 2,
    vertexShader: `#include <common>\n${COMUN}\nvarying vec2 vQ;\n${cuerpo}\nvoid main(){ float r, fl; vec3 w = lugar(r, fl); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r * 1.25; vQ = position.xy; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: "varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }",
  });
  return { malla: m, u };
}
