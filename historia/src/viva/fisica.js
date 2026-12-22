// Esferas con física: cada una tiene lugar, velocidad y peso, y todo se calcula en la tarjeta de video.
// Se guarda cuánto se apartó cada esfera de su lugar en la figura; un resorte la regresa. Al soltarse cae, rebota y rueda antes de volver.
import { WebGLRenderTarget, HalfFloatType, NearestFilter, RGBAFormat, InstancedBufferGeometry, ShaderMaterial, Mesh, Vector2, Vector3, Vector4, GLSL3, RawShaderMaterial, BufferGeometry, BufferAttribute, OrthographicCamera, Scene } from "three";
import { COMUN, FONDO, con, U } from "../comun.js";
import { CABEZA, OPACO, cuadro } from "../esferas.js";

// Lugar que le toca a la esfera k: se comparte entre el cálculo, el dibujo y la sombra
const OBJETIVO = /* glsl */`
uniform sampler2D tA, tB; uniform vec4 uPoseA, uPoseB, uCambio, uModo; uniform vec4 uCaja;
vec4 azar(ivec2 k){ vec4 p = fract(vec4(k.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p += dot(p, p.wzxy + 33.33); return fract((p.xxyz + p.yzzw) * p.zywx); }
// cuándo cambia de figura: una ola que corre a lo ancho, a lo alto o al azar (uModo: por x de salida, por x de llegada, por altura de llegada, al azar)
float turno(vec4 a, vec4 b, vec4 q){ return clamp(dot(uModo, vec4((a.x - uCaja.x) / uCaja.y, (b.x - uCaja.x) / uCaja.y, b.y / uCaja.z, q.w)) + 0.02, 0.01, 0.96); }
float gordo(vec4 p, vec4 P){ return p.w > 0.0 ? p.w * P.z : -p.w; }        // el radio crece con la figura
vec3 posar(vec4 p, vec4 P){
  if (p.w <= 0.0) return p.xyz;                                          // las que se quedan en el piso no giran con la figura
  vec2 g = p.xz - vec2(0.0, uCaja.w); float c = cos(P.x), s = sin(P.x); vec3 q = vec3(g.x * c + g.y * s, p.y * P.z + P.y, uCaja.w - g.x * s + g.y * c); q.x = q.x * P.z + P.w;
  return q + vec3(0.0, sin(uTiempo * 1.1 + p.x * 0.35) * 0.035, sin(uTiempo * 0.8 + p.x * 0.25 + p.y * 0.4) * 0.07);
}
`;

const CALCULO = /* glsl */`precision highp float; precision highp int; precision highp sampler2D;
layout(location = 0) out vec4 oD; layout(location = 1) out vec4 oV;
uniform sampler2D tD, tV; uniform float uTiempo, uDt; uniform vec3 uOjo, uRayo, uDedoV; uniform vec4 uTecho, uDedo, uIman, uGolpe; uniform vec2 uGolpeR, uImanR; uniform vec4 uTr[2]; uniform vec2 uTrV[2];
${OBJETIVO}
void main(){
  ivec2 k = ivec2(gl_FragCoord.xy); vec4 D = texelFetch(tD, k, 0), W = texelFetch(tV, k, 0), a = texelFetch(tA, k, 0), b = texelFetch(tB, k, 0), q = azar(k);
  vec3 d = D.xyz, v = W.xyz; float h = D.w, calor = W.w, tu = turno(a, b, q), s0 = step(tu, uCambio.y), s1 = step(tu, uCambio.x), r = mix(gordo(a, uPoseA), gordo(b, uPoseB), s1), dt = uDt;
  vec3 pa = posar(a, uPoseA), pb = posar(b, uPoseB), o = mix(pa, pb, s1);
  if (s0 != s1) { d += mix(pa, pb, s0) - o; float l = length(d); v += vec3((q.x - 0.5) * 7.0, uCambio.z * (0.55 + q.y) * min(1.0, l * 0.12), uCambio.w * (0.4 + q.z)) ; calor = max(calor, 0.75 * step(q.w, 0.22)); }
  vec3 p = o + d; float ll = length(d), suelto = min(h, 1.0), amarre = (1.0 - suelto) * (1.0 - suelto);

  // resorte a su lugar: fuerte cerca, con tope de lejos, y un remolino mientras viaja
  float kr = mix(38.0, 74.0, q.x); vec3 f = -d * kr / (1.0 + ll * 0.34) * amarre;
  f += vec3(-d.z, 0.0, d.x) * 2.6 / (1.0 + ll * 0.18) * amarre * smoothstep(0.6, 4.0, ll);
  f += vec3(0.0, 1.0, 0.0) * smoothstep(3.0, 14.0, ll) * 26.0 * amarre * step(p.y, 9.0);
  f -= v * mix(mix(5.4, 7.6, q.y), 0.35, suelto); f.y -= 24.0 * suelto;

  // el cursor: aparta las esferas de la línea de la mirada y las arrastra un poco
  vec3 w = p - uOjo; float t = dot(w, uRayo); vec3 e = w - uRayo * t; float g = exp(-dot(e, e) / (uDedo.y * uDedo.y)) * uDedo.x * step(1.0, t);
  f += (normalize(e + vec3(0.0, 0.001, 0.0)) * 150.0 - uRayo * 95.0 * (0.4 + q.z) + uDedoV * 7.0) * g; calor = max(calor, smoothstep(0.10, 0.55, g));

  // dejar presionado: las jala y las pone a girar en una bola
  if (uIman.w > 0.0) {
    float l = distance(uIman.xyz, p), m = uIman.w * (1.0 - smoothstep(uImanR.x * 0.55, uImanR.x, l)), z = q.y * 2.0 - 1.0, an = q.z * 6.2831853 + uTiempo * 1.7, ra = sqrt(max(0.0, 1.0 - z * z)); vec3 e2 = vec3(ra * cos(an), z, ra * sin(an)); e2.xy = vec2(e2.x * 0.93 - e2.y * 0.37, e2.x * 0.37 + e2.y * 0.93);
    vec3 c = uIman.xyz + e2 * uImanR.y * pow(q.x, 0.3333) - p; f = mix(f, c * mix(46.0, 78.0, q.w) / (1.0 + length(c) * 0.24) - v * 6.2, m); h = max(h, m * 0.9); calor = max(calor * (1.0 - m * 0.2), m * step(abs(z), 0.15));
  }
  // clic: una onda que empuja al pasar
  if (uGolpe.w > 0.0) { vec3 c = p - uGolpe.xyz; float l = length(c); if (l < uGolpeR.y && l >= uGolpeR.x) { float m = uGolpe.w * exp(-l * 0.13); v += (normalize(c + vec3(0.0, 0.5, 0.55)) * (12.0 + 11.0 * q.x) + vec3(q.y - 0.5, q.z * 0.8, q.w - 0.5) * 9.0) * m; h = max(h, (0.7 + 0.75 * q.z) * min(1.0, m * 1.5)); calor = max(calor, m * step(q.w, 0.45)); } }

  float te = dot(p - uOjo, uTecho.xyz) + 0.35; if (uTecho.w > 0.0 && te > 0.0) { f -= uTecho.xyz * te * 150.0; v -= uTecho.xyz * max(0.0, dot(v, uTecho.xyz)) * min(1.0, dt * 46.0); }
  v += f * dt; float vm = length(v); if (vm > 46.0) v *= 46.0 / vm; d += v * dt; p = o + d;

  // tráilers: caja que empuja hacia los lados, hacia arriba y hacia adelante
  for (int i = 0; i < 2; i++) {
    vec4 u = uTr[i]; vec2 c = p.xz - u.xy; float l = c.x * u.z + c.y * u.w, s = -c.x * u.w + c.y * u.z; vec3 m = vec3(uTrV[i].y, 4.35, 1.55) + r; float y = p.y; if (abs(l) < m.x - 1.0 && abs(s) < m.z && y >= m.y - 0.3 && h < 0.2) h = 0.35 + 0.75 * q.y;
    if (abs(l) < m.x && abs(s) < m.z && y < m.y) {
      float ps = m.z - abs(s), pl = m.x - l, py = m.y - y; vec3 lado = vec3(-u.w, 0.0, u.z) * (s < 0.0 ? -1.0 : 1.0), al = vec3(u.z, 0.0, u.w), n = ps < py ? lado : vec3(0.0, 1.0, 0.0); float pe = min(ps, py);
      if (l > m.x - 1.2 && pl < 1.2) { n = normalize(al * 0.8 + lado * 0.7 + vec3(0.0, 0.5, 0.0)); pe = pl; }
      d += n * pe * 0.9; float vn = dot(v, n), em = uTrV[i].x * (0.55 + 0.6 * q.x); v += n * max(0.0, em * 0.62 - vn) + al * uTrV[i].x * 0.28 * q.y + vec3(0.0, em * 0.42 * q.z, 0.0) * step(h, 0.6); h = max(h, 0.75 + 0.7 * q.y); calor = max(calor, step(q.w, 0.35)); p = o + d;
    }
  }
  // piso: rebota y rueda
  if (p.y < r) { d.y += r - p.y; if (v.y < 0.0) v.y *= -mix(0.30, 0.52, q.x); v.xz *= exp(-dt * 2.2); if (abs(v.y) < 0.6) v.y = 0.0; }
  h = max(0.0, h - dt / mix(0.75, 1.5, q.z)); calor = max(0.0, calor - dt * mix(0.55, 1.3, q.x));
  oD = vec4(d, h); oV = vec4(v, calor);
}`;

const DIBUJO_V = /* glsl */`
uniform sampler2D tD, tV, cA, cB, nA, nB; uniform int uAncho; varying vec4 vNo; varying float vQuieta; varying vec2 vL;
${OBJETIVO}
vec3 lugar(out float r, out vec3 col, out vec4 no, out float quieta){
  ivec2 k = ivec2(gl_InstanceID % uAncho, gl_InstanceID / uAncho); vec4 D = texelFetch(tD, k, 0), W = texelFetch(tV, k, 0), a = texelFetch(tA, k, 0), b = texelFetch(tB, k, 0), q = azar(k); float tu = turno(a, b, q), s = step(tu, uCambio.x), m = smoothstep(tu, tu + 0.16, uCambio.x);
  r = mix(gordo(a, uPoseA), gordo(b, uPoseB), m); col = mix(texelFetch(cA, k, 0).rgb, texelFetch(cB, k, 0).rgb, m); col = pow(col, vec3(2.2)); col = mix(col, vec3(1.0, 0.50, 0.004), smoothstep(0.20, 0.34, W.w));
  vec4 P = s > 0.5 ? uPoseB : uPoseA; no = s > 0.5 ? texelFetch(nB, k, 0) : texelFetch(nA, k, 0); no.xyz = (no.xyz * 2.0 - 1.0) * 0.75; float c = cos(P.x), z = sin(P.x); no.xz = vec2(no.x * c + no.z * z, -no.x * z + no.z * c); quieta = exp(-length(D.xyz) * 1.6);
  return mix(posar(a, uPoseA), posar(b, uPoseB), s) + D.xyz;
}
`;
const DIBUJO_F = /* glsl */`
#include <common>
${COMUN}
${FONDO}
varying vec2 vQ; varying vec3 vCol, vC; varying float vS, vR, vSuave, vQuieta; varying vec4 vNo; varying vec2 vL; uniform mat4 projectionMatrix; uniform mat4 directionalShadowMatrix[1];
#ifdef SHADOWMAP_TYPE_PCF
  uniform sampler2DShadow directionalShadowMap[1];
#else
  uniform sampler2D directionalShadowMap[1];
#endif
float sombraAqui(vec3 w){
  vec4 s = directionalShadowMatrix[0] * vec4(w, 1.0); s.xyz /= s.w; if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0 || s.z > 1.0) return 1.0;
  #ifdef SHADOWMAP_TYPE_PCF
    vec2 t = 1.1 / vec2(textureSize(directionalShadowMap[0], 0)); float a = 0.0;
    a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(0.9, 0.4), s.z), 0.0); a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(-0.4, 0.9), s.z), 0.0); a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(-0.9, -0.4), s.z), 0.0); a += textureLod(directionalShadowMap[0], vec3(s.xy + t * vec2(0.4, -0.9), s.z), 0.0); return a * 0.25;
  #else
    return step(s.z, textureLod(directionalShadowMap[0], s.xy, 0.0).r);
  #endif
}
void main(){
  float d = length(vQ), a = fwidth(d), al = 1.0 - smoothstep(1.0 - a * 1.2, 1.0, d); if (al < 0.02) discard;
  float z = sqrt(max(0.0, 1.0 - min(d * d, 0.985))); vec3 X = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Y = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 V = normalize(cameraPosition - vC), N = normalize(X * vQ.x + Y * vQ.y + V * z), w = vC + N * vR;
  float oc = mix(1.0, clamp(vNo.w + dot(N, vNo.xyz), 0.0, 1.0), vQuieta), piso = smoothstep(0.0, 0.6, w.y + 0.25);
  vec3 c = iluminar(vCol, N, V, (0.66 + 0.34 * smoothstep(-1.0, 0.5, N.y)) * oc * mix(0.7, 1.0, piso), sombraAqui(w + uSol * 0.10 + N * 0.03), 0.92);
  // el amarillo deja pasar algo de luz: así la sombra se queda dorada y no se ve verdosa
  c += vCol * smoothstep(0.15, 0.6, vCol.r - vCol.b) * 0.30 * oc * (0.62 + 0.38 * N.y);
  c = mix(c, fondo(vC), bruma(vC)); gl_FragColor = vec4(c, al);
  vec4 cp = projectionMatrix * viewMatrix * vec4(w, 1.0); gl_FragDepth = cp.z / cp.w * 0.5 + 0.5;
  #include <colorspace_fragment>
}`;

export function crearFisica(r, { TX, TY, z = 48, ancho = 30, alto = 10 }) {
  const rt = () => { const t = new WebGLRenderTarget(TX, TY, { count: 2, type: HalfFloatType, format: RGBAFormat, minFilter: NearestFilter, magFilter: NearestFilter, depthBuffer: false }); return t; }, est = [rt(), rt()]; let cual = 0;
  const com = { tA: { value: null }, tB: { value: null }, uPoseA: { value: new Vector4(0, 0, 1, 0) }, uPoseB: { value: new Vector4(0, 0, 1, 0) }, uCambio: { value: new Vector4(0, 0, 0, 0) }, uModo: { value: new Vector4(0.7, 0, 0, 0.2) }, uCaja: { value: new Vector4(-ancho / 2, ancho, alto, z) }, tD: { value: null }, tV: { value: null } };
  const uC = { ...com, uTiempo: { value: 0 }, uDt: { value: 0 }, uOjo: { value: new Vector3() }, uRayo: { value: new Vector3(0, 0, -1) }, uDedoV: { value: new Vector3() }, uTecho: { value: new Vector4(0, 1, 0, 0) }, uDedo: { value: new Vector4(0, 1.5, 0, 0) }, uIman: { value: new Vector4(0, 0, 0, 0) }, uImanR: { value: new Vector2(8, 2.6) }, uGolpe: { value: new Vector4(0, 0, 0, 0) }, uGolpeR: { value: new Vector2(0, 0) }, uTr: { value: [new Vector4(0, 9999, 1, 0), new Vector4(0, 9999, 1, 0)] }, uTrV: { value: [new Vector2(), new Vector2()] } };
  const geo = new BufferGeometry(); geo.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const paso = new Mesh(geo, new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: "in vec3 position; void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: CALCULO, uniforms: uC, depthTest: false, depthWrite: false })), eP = new Scene(), cO = new OrthographicCamera(-1, 1, 1, -1, 0, 1); paso.frustumCulled = false; eP.add(paso);
  const uD = { ...com, cA: { value: null }, cB: { value: null }, nA: { value: null }, nB: { value: null }, uAncho: { value: TX } };

  const g = cuadro(); g.instanceCount = TX * TY;
  const malla = new Mesh(g, new ShaderMaterial({ lights: true, uniforms: con(uD), alphaToCoverage: true, ...OPACO, fragmentShader: DIBUJO_F, vertexShader: CABEZA + DIBUJO_V + /* glsl */`
void main(){ float r, q; vec3 col; vec4 no; vec3 w = lugar(r, col, no, q); vCol = col; vNo = no; vQuieta = q; vS = 1.0; vL = vec2(0.0); poner(w, r); }` }));
  malla.frustumCulled = false; malla.castShadow = malla.receiveShadow = true;
  malla.customDepthMaterial = new ShaderMaterial({ uniforms: con(uD, false), side: 2, fragmentShader: "varying vec2 vQ; void main(){ if (dot(vQ, vQ) > 1.0) discard; gl_FragColor = vec4(1.0); }", vertexShader: `#include <common>\n${COMUN}\nvarying vec2 vQ;\n${DIBUJO_V}\nvoid main(){ float r, q; vec3 col; vec4 no; vec3 w = lugar(r, col, no, q); vec4 mv = viewMatrix * vec4(w, 1.0); mv.xy += position.xy * r; vQ = position.xy; vNo = no; vQuieta = q; vL = vec2(0.0); gl_Position = projectionMatrix * mv; }` });

  const F = {
    malla, u: uC, com, actual: null, sig: null, avance: 0, dura: 1.4,
    // k: figura; modo: cómo corre la ola; sube: impulso al salir
    poner(k) { F.actual = k; com.tA.value = com.tB.value = k.pos; uD.cA.value = uD.cB.value = k.col; uD.nA.value = uD.nB.value = k.nor; com.uCambio.value.set(0, 0, 0, 0); F.sig = null; },
    cambiar(k, { modo = [0.72, 0, 0, 0.2], dura = 1.4, sube = 9, frente = 5 } = {}) { if (F.sig) return false; F.sig = k; F.dura = dura; F.avance = 0; com.tB.value = k.pos; uD.cB.value = k.col; uD.nB.value = k.nor; com.uModo.value.set(...modo); com.uCambio.value.set(0, 0, sube, frente); return true; },
    limpiar() { for (const t of est) { r.setRenderTarget(t); r.setClearColor(0, 0); r.clear(); } r.setRenderTarget(null); r.setClearColor(0xffffff, 1); },
    // avanza la física en pasos cortos; antesDe(dt) deja mover tráilers y golpes en cada paso
    mover(dt, t, antesDe) {
      const n = Math.min(4, Math.max(1, Math.ceil(dt / 0.0095))), h = dt / n; uC.uDt.value = h;
      for (let i = 0; i < n; i++) {
        if (F.sig) { const c = com.uCambio.value; c.y = c.x; F.avance = Math.min(1, F.avance + h / F.dura); c.x = F.avance; }
        uC.uTiempo.value = t - dt + h * (i + 1); antesDe?.(h, i, n); com.tD.value = est[cual].textures[0]; com.tV.value = est[cual].textures[1]; cual ^= 1; const at = r.autoClear; r.autoClear = false; r.setRenderTarget(est[cual]); r.render(eP, cO); r.autoClear = at;
        if (F.sig && F.avance >= 1) { com.uPoseA.value.copy(com.uPoseB.value); F.poner(F.sig); }
      }
      r.setRenderTarget(null); com.tD.value = est[cual].textures[0]; com.tV.value = est[cual].textures[1];
    },
    est,
  };
  return F;
}
