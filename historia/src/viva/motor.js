// Motor de la portada viva: dibuja la escena, le suma sombra de contacto y desenfoque de lente, y se adapta a la velocidad del equipo.
import { WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, DirectionalLight, PCFShadowMap, BasicShadowMap, WebGLRenderTarget, HalfFloatType, DepthTexture, UnsignedIntType, LessEqualCompare, LinearFilter, NearestFilter, RGFormat, Mesh, PlaneGeometry, ShaderMaterial, BufferGeometry, BufferAttribute, Vector2, Vector3, Vector4, Matrix4 } from "three";
import { U } from "../comun.js";
import { LOTE_S } from "../suelo.js";
import { lim, mez } from "../util.js";

// ------------------------------------------------------------------ Cada escena guarda sus propios valores compartidos (puede haber dos en la misma página)
const TODO = { ...U, LOTE_S }, INICIAL = Object.fromEntries(Object.entries(TODO).map(([k, u]) => [k, u.value]));
const copia = (v) => (Array.isArray(v) ? v.map(copia) : v && v.clone && !v.isTexture ? v.clone() : v);
export const estadoU = () => Object.fromEntries(Object.entries(INICIAL).map(([k, v]) => [k, copia(v)]));
export function conU(S, fn) { for (const k in TODO) TODO[k].value = S[k]; try { return fn(); } finally { for (const k in TODO) S[k] = TODO[k].value; } }

export const hayGL = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };

// ¿El equipo compara bien la profundidad de las sombras? Con el fondo a 0.5, 0.3 debe dar luz y 0.8 sombra
export function comparaSombras(r, aMano) {
  if (aMano) return false;
  const d = new DepthTexture(4, 4, UnsignedIntType); d.compareFunction = LessEqualCompare; d.minFilter = d.magFilter = LinearFilter;
  const a = new WebGLRenderTarget(4, 4, { depthTexture: d }), b = new WebGLRenderTarget(1, 1), px = new Uint8Array(4), gl = r.getContext(), e = new Scene();
  const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: { s: { value: d } }, depthTest: false, vertexShader: "void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: "uniform sampler2DShadow s; void main(){ gl_FragColor = vec4(texture(s, vec3(0.5, 0.5, 0.3)), texture(s, vec3(0.5, 0.5, 0.8)), textureLod(s, vec3(0.5, 0.5, 0.3), 0.0), 1.0); }" }));
  m.frustumCulled = false; e.add(m);
  r.setRenderTarget(a); gl.clearDepth(0.5); r.clear(); gl.clearDepth(1); r.setRenderTarget(b); r.render(e, new PerspectiveCamera()); r.readRenderTargetPixels(b, 0, 0, 1, 1, px); r.setRenderTarget(null);
  a.dispose(); b.dispose(); d.dispose(); m.geometry.dispose(); m.material.dispose();
  return px[0] > 200 && px[1] < 60 && px[2] > 200;
}

// ------------------------------------------------------------------ Pasadas a pantalla completa
const TRI = new BufferGeometry(); TRI.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
const camO = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
export function pase(frag, uniforms, defines = {}) {
  const m = new ShaderMaterial({ vertexShader: "varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: frag, uniforms, defines, depthTest: false, depthWrite: false });
  const o = new Mesh(TRI, m), e = new Scene(); o.frustumCulled = false; e.add(o);
  return { m, u: uniforms, ir(r, destino) { r.setRenderTarget(destino); r.render(e, camO); } };
}
const PROF = /* glsl */`
uniform sampler2D tProf; uniform vec4 uProy; uniform vec2 uCN;
float zDe(float d){ return uCN.x * uCN.y / (uCN.y - d * (uCN.y - uCN.x)); }
vec3 posDe(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0 + uProy.zw) * z / uProy.xy, -z); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;
// Sombra de contacto (GTAO): cuánto cielo ve cada punto de la imagen. Sale a media resolución: r = luz, g = distancia
const AO = /* glsl */`
varying vec2 vUv; uniform vec2 uTam; uniform vec3 uRadio;
${PROF}
void main(){
  float d0 = textureLod(tProf, vUv, 0.0).r; if (d0 >= 0.99999) { gl_FragColor = vec4(1.0, 1000.0, 0.0, 1.0); return; }
  float z = zDe(d0); vec3 p = posDe(vUv, z); vec2 px = 1.0 / vec2(textureSize(tProf, 0));
  #define PT(o) posDe(vUv + (o), zDe(textureLod(tProf, vUv + (o), 0.0).r))
  vec3 r = PT(vec2(px.x, 0.0)) - p, l = p - PT(vec2(-px.x, 0.0)), u = PT(vec2(0.0, px.y)) - p, b = p - PT(vec2(0.0, -px.y));
  vec3 N = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b)), V = normalize(-p);
  float R = uRadio.x, rp = min(R * uProy.y * 0.5 * uTam.y / z, uRadio.y); if (rp < 1.2) { gl_FragColor = vec4(1.0, z, 0.0, 1.0); return; }
  float fi = ign(gl_FragCoord.xy), fr = ign(gl_FragCoord.yx + 37.3), luz = 0.0; vec2 pt = 1.0 / uTam;
  for (int s = 0; s < CORTES; s++) {
    float a = (float(s) + fi) / float(CORTES) * 3.14159265; vec2 om = vec2(cos(a), sin(a)); vec3 D = vec3(om, 0.0), O = D - V * dot(D, V), eje = normalize(cross(O, V)), pn = N - eje * dot(N, eje);
    float ln = length(pn), cn = clamp(dot(pn, V) / ln, 0.0, 1.0), n = sign(dot(O, pn)) * acos(cn), lo0 = cos(n + 1.5707963), lo1 = cos(n - 1.5707963), h0 = lo0, h1 = lo1;
    for (int k = 0; k < PASOS; k++) {
      float t = (float(k) + fr) / float(PASOS); t = t * t + 1.3 / rp; vec2 o = om * t * rp * pt;
      vec3 q0 = PT(o) - p, q1 = PT(-o) - p; float l0 = length(q0), l1 = length(q1);
      h0 = max(h0, mix(lo0, dot(q0 / l0, V), clamp((R - l0) / (R * 0.62), 0.0, 1.0))); h1 = max(h1, mix(lo1, dot(q1 / l1, V), clamp((R - l1) / (R * 0.62), 0.0, 1.0)));
    }
    float a0 = -acos(clamp(h1, -1.0, 1.0)), a1 = acos(clamp(h0, -1.0, 1.0));
    luz += ln * ((cn + 2.0 * a0 * sin(n) - cos(2.0 * a0 - n)) + (cn + 2.0 * a1 * sin(n) - cos(2.0 * a1 - n))) * 0.25;
  }
  gl_FragColor = vec4(clamp(luz / float(CORTES), 0.0, 1.0), z, 0.0, 1.0);
}`;
const AO_SUAVE = /* glsl */`
varying vec2 vUv; uniform sampler2D tAO; uniform vec2 uDir;
void main(){
  vec4 c = textureLod(tAO, vUv, 0.0); float s = c.r, w = 1.0;
  for (int i = 1; i < 5; i++) for (float g = -1.0; g < 2.0; g += 2.0) { vec4 q = textureLod(tAO, vUv + uDir * float(i) * g, 0.0); float k = exp(-abs(q.g - c.g) / (0.012 * c.g + 0.02)) * (1.0 - float(i) * 0.12); s += q.r * k; w += k; }
  gl_FragColor = vec4(s / w, c.g, 0.0, 1.0);
}`;
// Tinte de la sombra de contacto y enfoque del lente, iguales en las dos pasadas finales
const MEZCLA = /* glsl */`
uniform sampler2D tColor, tAO; uniform mat4 uMundo; uniform vec4 uNiebla, uCampo, uFocoZ; uniform vec2 uCampoF, uFuerza;
float nieblaDe(vec3 pv){
  float d = length(pv), f = smoothstep(uNiebla.x, uNiebla.y, d); f = f * f * (3.0 - 2.0 * f) * 0.4 + f * 0.6; vec3 w = (uMundo * vec4(pv, 1.0)).xyz;
  vec2 q = abs(w.xz - uCampo.xy) - uCampo.zw; float r = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  return 1.0 - (1.0 - f) * (1.0 - smoothstep(0.0, uCampoF.y, r) * uCampoF.x);
}
float cocDe(float z, float d){ return d >= 0.99999 ? 1.0 : z < uFocoZ.y ? -(1.0 - smoothstep(uFocoZ.x, uFocoZ.y, z)) : smoothstep(uFocoZ.z, uFocoZ.w, z); }
vec3 conSombra(vec3 c, float ao, float n){
  ao = mix(1.0, pow(ao, uFuerza.x), 1.0 - n);
  vec3 a = 2.0404 * c - 0.3324, b = -4.7951 * c + 0.6417, k = 2.7552 * c + 0.6903, r = max(vec3(ao), ((ao * a + b) * ao + k) * ao);   // en lo claro la luz rebota y la sombra pesa menos
  return c * mix(vec3(0.36, 0.46, 0.62), vec3(1.0), clamp(mix(vec3(ao), r, 0.35), 0.0, 1.0));
}
`;
const PREVIA = /* glsl */`
varying vec2 vUv; ${PROF} ${MEZCLA}
void main(){
  // cada pixel chico junta cuatro grandes; pesan más los desenfocados para que la orilla de lo nítido no deje halo
  ivec2 p = ivec2(gl_FragCoord.xy) * 2, t = textureSize(tColor, 0) - 1; vec3 c = vec3(0.0); float w = 0.0, k = 0.0, zz = 0.0, dd = 0.0;
  for (int i = 0; i < 4; i++) { ivec2 q = min(p + ivec2(i & 1, i >> 1), t); float d = texelFetch(tProf, q, 0).r, z = zDe(d), f = cocDe(z, d), m = 0.03 + abs(f); c += texelFetch(tColor, q, 0).rgb * m; w += m; k += f * m; zz += z * m; dd += (d >= 0.99999 ? 1.0 : 0.0) * m; }
  c /= w; gl_FragColor = vec4(conSombra(c, textureLod(tAO, vUv, 0.0).r, dd / w > 0.5 ? 1.0 : nieblaDe(posDe(vUv, zz / w))), k / w);
}`;
// Desenfoque de lente: disco de muestras; lo de atrás no mancha lo que está en foco
const LENTE = /* glsl */`
varying vec2 vUv; uniform sampler2D tPrevia; uniform vec2 uTam; uniform float uDisco;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main(){
  vec4 c = textureLod(tPrevia, vUv, 0.0); vec3 s = c.rgb; float w = 1.0, cerca = 0.0, fi = ign(gl_FragCoord.xy) * 6.2831853, c0 = abs(c.a);
  for (int i = 0; i < MUESTRAS; i++) {
    float r = sqrt((float(i) + 0.5) / float(MUESTRAS)) * uDisco, a = float(i) * 2.39996323 + fi; vec4 q = textureLod(tPrevia, vUv + vec2(cos(a), sin(a)) * r / uTam, 0.0);
    float t = abs(q.a); if (q.a > c.a) t = min(t, c0 * 2.0); float m = smoothstep(r - 0.75, r + 0.75, t * uDisco); s += mix(s / w, q.rgb, m); w += 1.0; if (q.a < 0.0) cerca += m;
  }
  gl_FragColor = vec4(s / w, clamp(cerca / float(MUESTRAS) * 2.4, 0.0, 1.0));
}`;
const FINAL = /* glsl */`
varying vec2 vUv; uniform sampler2D tLente; uniform vec4 uReticula; uniform float uPix, uReticulaF, uReticulaT; ${PROF} ${MEZCLA}
void main(){
  float d = textureLod(tProf, vUv, 0.0).r, z = zDe(d); vec3 c = textureLod(tColor, vUv, 0.0).rgb;
  #ifdef CON_AO
    // la sombra viene a media resolución: se toman los vecinos que están a la misma distancia
    vec2 ta = vec2(textureSize(tAO, 0)), pa = vUv * ta - 0.5, ba = floor(pa), fa = pa - ba; float s = 0.0, w = 0.0;
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) { vec4 q = texelFetch(tAO, clamp(ivec2(ba) + ivec2(i, j), ivec2(0), ivec2(ta) - 1), 0); float k = (i == 0 ? 1.0 - fa.x : fa.x) * (j == 0 ? 1.0 - fa.y : fa.y) * exp(-abs(q.g - z) / (0.01 * z + 0.02)) + 1e-4; s += q.r * k; w += k; }
    c = conSombra(c, s / w, d >= 0.99999 ? 1.0 : nieblaDe(posDe(vUv, z)));
  #endif
  #ifdef CON_LENTE
    vec4 b = textureLod(tLente, vUv, 0.0); c = mix(c, b.rgb, max(smoothstep(0.03, 0.22, abs(cocDe(z, d))), smoothstep(0.0, 0.5, b.a)));
  #endif
  // retícula de puntos del fondo: solo donde la niebla ya borró la escena
  vec3 pv = posDe(vUv, z), dir = normalize(mat3(uMundo) * pv); vec2 pr = (gl_FragCoord.xy - uReticula.xy) / uReticula.z, kr = floor(pr + 0.5), fr = (pr - kr) * uReticula.z;
  float gr = step(mod(kr.x, 6.0) + mod(kr.y, 6.0), 0.5), rr = mix(1.0, 1.9, gr) * uPix, n = d >= 0.99999 ? 1.0 : nieblaDe(pv);
  c = mix(c, vec3(0.05, 0.12, 0.24), (1.0 - smoothstep(rr - 0.6, rr + 0.6, length(fr))) * mix(0.30, 0.60, gr) * max(smoothstep(0.0, 0.10, dir.y), uReticulaT) * uReticulaF * n * n);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor.rgb += (ign(gl_FragCoord.xy) - 0.5) / 255.0;
}`;

// Niveles de calidad: de la imagen completa a la más ligera
const NIVELES = [{ dpr: 2, ao: 1, lente: 1 }, { dpr: 1.7, ao: 1, lente: 1 }, { dpr: 1.4, ao: 1, lente: 1 }, { dpr: 1.15, ao: 1, lente: 1 }, { dpr: 1, ao: 1, lente: 0 }, { dpr: 1, ao: 0, lente: 0 }, { dpr: 0.8, ao: 0, lente: 0 }];

export function crearMotor({ lienzo, chico, mapa = chico ? 2048 : 4096, sombraAMano = false, reflejo = true, nivel = 0 }) {
  const r = new WebGLRenderer({ canvas: lienzo, antialias: false, alpha: true, powerPreference: "high-performance", stencil: false });
  r.setClearColor(0xffffff, 1); r.shadowMap.enabled = true; const porEquipo = comparaSombras(r, sombraAMano); r.shadowMap.type = porEquipo ? PCFShadowMap : BasicShadowMap; r.info.autoReset = false;
  const escena = new Scene(), cam = new PerspectiveCamera(30, 1, 0.5, 900), sol = new DirectionalLight(0xffffff, 1);
  sol.castShadow = true; sol.shadow.mapSize.set(mapa, mapa); sol.shadow.bias = -0.0005; sol.shadow.normalBias = 0.05; sol.shadow.radius = 2.6; escena.add(sol, sol.target);
  const espejo = new WebGLRenderTarget(8, 8, { type: HalfFloatType }); U.uReflejo.value = espejo.texture; U.uReflejoF.value = reflejo ? 1 : 0;

  // --- lienzos intermedios
  const hacerProf = () => { const d = new DepthTexture(8, 8, UnsignedIntType); d.minFilter = d.magFilter = NearestFilter; return d; };
  const rt = new WebGLRenderTarget(8, 8, { type: HalfFloatType, samples: 4, depthTexture: hacerProf() });
  const media = (o = {}) => new WebGLRenderTarget(8, 8, { type: HalfFloatType, depthBuffer: false, ...o }), aoA = media({ format: RGFormat, minFilter: NearestFilter, magFilter: NearestFilter }), aoB = media({ format: RGFormat, minFilter: NearestFilter, magFilter: NearestFilter }), previa = media(), lente = media();
  const uP = { tProf: { value: rt.depthTexture }, uProy: { value: new Vector4() }, uCN: { value: new Vector2() } };
  const uM = { tColor: { value: rt.texture }, tAO: { value: aoA.texture }, uMundo: { value: new Matrix4() }, uNiebla: { value: new Vector4(1e4, 2e4, 0, 0) }, uCampo: { value: new Vector4() }, uCampoF: { value: new Vector2(0, 1) }, uFocoZ: { value: new Vector4(0, 0, 1e4, 2e4) }, uFuerza: { value: new Vector2(1.35, 0) } };
  const pAO = pase(AO, { ...uP, uTam: { value: new Vector2() }, uRadio: { value: new Vector3(3, 56, 0) } }, { CORTES: chico ? 2 : 3, PASOS: chico ? 4 : 5 }), pSu = pase(AO_SUAVE, { tAO: { value: null }, uDir: { value: new Vector2() } });
  const pPr = pase(PREVIA, { ...uP, ...uM }), pLe = pase(LENTE, { tPrevia: { value: previa.texture }, uTam: { value: new Vector2() }, uDisco: { value: 12 } }, { MUESTRAS: chico ? 26 : 44 });
  const M_RET = { value: 1 }, M_TODO = { value: 0 }, finales = {}, final = (ao, le) => finales[`${ao}${le}`] ||= pase(FINAL, { ...uP, ...uM, tLente: { value: lente.texture }, uReticula: U.uReticula, uPix: U.uPix, uReticulaF: M_RET, uReticulaT: M_TODO }, { ...(ao ? { CON_AO: 1 } : {}), ...(le ? { CON_LENTE: 1 } : {}) });

  const M = {
    r, escena, cam, sol, espejo, rt, W: 0, H: 0, dpr: 1, vertical: 0, nivel, porEquipo, pasos: NIVELES.length, ocultos: [], fondoEntero: M_TODO,
    lente: { cerca: [0, 0], lejos: [1e4, 2e4], disco: 0.012 }, contacto: { radio: 3, px: 56, fuerza: 1.35 },
    medir() {
      const W = M.W = lienzo.clientWidth || 1, H = M.H = lienzo.clientHeight || 1, q = NIVELES[M.nivel], tope = chico ? 1.9e6 : 5.2e6;
      const d = M.dpr = Math.min(devicePixelRatio || 1, q.dpr, Math.sqrt(tope / (W * H))); r.setPixelRatio(d); r.setSize(W, H, false);
      const w = lienzo.width, h = lienzo.height, w2 = Math.max(1, w >> 1), h2 = Math.max(1, h >> 1); rt.setSize(w, h); U.uRes.value.set(w, h);
      for (const t of [aoA, aoB, previa, lente]) t.setSize(w2, h2); espejo.setSize(reflejo ? w2 : 1, reflejo ? h2 : 1); pAO.u.uTam.value.set(w2, h2); pLe.u.uTam.value.set(w2, h2);
      cam.aspect = W / H; const s = lim((cam.aspect - 0.72) / 0.58); M.vertical = 1 - s * s * (3 - 2 * s); U.uPix.value = d; U.uReticula.value.z = 24 * d;
    },
    // c: { px, py, pz, tx, ty, tz, fov, sx, sy } — corrimiento de la imagen en partes de la pantalla
    apuntar(c) {
      cam.position.set(c.px, c.py, c.pz); cam.lookAt(c.tx, c.ty, c.tz); cam.fov = c.fov; if (c.near) { cam.near = c.near; cam.far = c.far; } if (c.sx || c.sy) cam.setViewOffset(M.W, M.H, -c.sx * M.W, -c.sy * M.H, M.W, M.H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      cam.getWorldDirection(vv); const q = U.uReticula.value; q.x = Math.round(-Math.atan2(vv.x, -vv.z) * lienzo.height * 0.9) + lienzo.width / 2; q.y = Math.round(-vv.y * lienzo.height * 0.9) + lienzo.height / 2;
    },
    // la sombra del sol cubre un cuadro de medio lado S alrededor de (x, z); brinca de texel en texel para que no tiemble
    asolear(x, z, S) {
      const t = 2 * S / mapa, c = sol.shadow.camera; sol.target.position.set(Math.round(x / t) * t, 0, Math.round(z / t) * t); sol.position.copy(sol.target.position).addScaledVector(U.uSol.value, S * 2.1);
      if (c.right !== S) { c.left = c.bottom = -S; c.right = c.top = S; c.near = 5; c.far = S * 4.2; c.updateProjectionMatrix(); }
    },
    pintar(destino = null) {
      r.info.reset(); const q = NIVELES[M.nivel]; U.uReticula.value.w = 0; if (reflejo) reflejar(); else U.uReflejoF.value = 0;
      r.setRenderTarget(rt); r.render(escena, cam); r.shadowMap.autoUpdate = true;      // el reflejo ya calculó las sombras de este cuadro
      const e = cam.projectionMatrix.elements; uP.uProy.value.set(e[0], e[5], e[8], e[9]); uP.uCN.value.set(cam.near, cam.far); uM.uMundo.value.copy(cam.matrixWorld);
      uM.uNiebla.value.copy(U.uBruma.value); uM.uCampo.value.copy(U.uFoco.value); uM.uCampoF.value.copy(U.uFocoF.value); const L = M.lente; uM.uFocoZ.value.set(L.cerca[0], L.cerca[1], L.lejos[0], L.lejos[1]);
      uM.uFuerza.value.x = M.contacto.fuerza; pAO.u.uRadio.value.set(M.contacto.radio, M.contacto.px * M.dpr / 2, 0);
      if (q.ao) { pAO.ir(r, aoA); for (let i = 0; i < 2; i++) { const [a, b] = i ? [aoB, aoA] : [aoA, aoB]; pSu.u.tAO.value = a.texture; pSu.u.uDir.value.set(i ? 0 : 1 / aoA.width, i ? 1 / aoA.height : 0); pSu.ir(r, b); } }
      if (q.lente && L.disco > 0) { pLe.u.uDisco.value = L.disco * lente.height; pPr.ir(r, previa); pLe.ir(r, lente); }
      final(q.ao, q.lente && L.disco > 0 ? 1 : 0).ir(r, destino); r.setRenderTarget(null);
    },
    bajar() { if (M.nivel >= NIVELES.length - 1) return false; const d = M.dpr; do M.nivel++; while (M.nivel < NIVELES.length - 1 && NIVELES[M.nivel].ao === NIVELES[M.nivel - 1].ao && NIVELES[M.nivel].lente === NIVELES[M.nivel - 1].lente && Math.min(devicePixelRatio || 1, NIVELES[M.nivel].dpr) >= d); M.medir(); return true; },
    subir() { if (M.nivel <= 0) return false; M.nivel--; M.medir(); return true; },
    // espera a que la tarjeta termine de verdad: sirve para medir cuánto tarda un cuadro al cargar
    esperar() { const gl = r.getContext(), p = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p); },
  };

  // --- reflejo del piso: la misma escena vista desde abajo, a media resolución
  const cr = new PerspectiveCamera(), vv = new Vector3(), X = new Vector3(), Y = new Vector3(), Z = new Vector3(), m4 = new Matrix4();
  function reflejar() {
    if (U.uReflejoF.value < 0.01) return;
    cr.near = cam.near; cr.far = cam.far; cr.position.set(cam.position.x, -cam.position.y, cam.position.z); cam.matrixWorld.extractBasis(X, Y, Z); X.y *= -1; Y.set(-Y.x, Y.y, -Y.z); Z.y *= -1;
    m4.makeBasis(X, Y, Z); cr.quaternion.setFromRotationMatrix(m4); cr.updateMatrixWorld(); cr.projectionMatrix.copy(cam.projectionMatrix); cr.projectionMatrix.elements[9] *= -1; cr.projectionMatrixInverse.copy(cr.projectionMatrix).invert();
    const v = M.ocultos.map((o) => o.visible); U.uEspejo.value = 1; M.ocultos.forEach((o) => { o.visible = false; });
    r.setRenderTarget(espejo); r.clear(); r.render(escena, cr); r.shadowMap.autoUpdate = false; U.uEspejo.value = 0; M.ocultos.forEach((o, i) => { o.visible = v[i]; });
  }
  return M;
}

// ------------------------------------------------------------------ Puntero suavizado: posición en la pantalla, rayo en la escena y velocidad
export function crearPuntero(cam) {
  const p = { x: 0, y: 0, sx: 0, sy: 0, dentro: 0, f: 0, rayo: new Vector3(0, 0, -1), ojo: cam.position };
  p.mover = (dt) => { const k = 1 - Math.exp(-dt * 4.2); p.sx += (p.x * p.dentro - p.sx) * k; p.sy += (p.y * p.dentro - p.sy) * k; p.f = mez(p.dentro, p.f, Math.exp(-dt * 9)); };
  p.lanzar = () => p.rayo.set(p.x, p.y, 0.5).unproject(cam).sub(cam.position).normalize();
  // dónde toca el rayo un plano (eje: 1 = piso a la altura h, 2 = pared en z = h)
  p.toca = (eje, h) => { const d = eje === 1 ? p.rayo.y : p.rayo.z, o = eje === 1 ? cam.position.y : cam.position.z, k = (h - o) / d; return k > 0 && isFinite(k) ? [cam.position.x + p.rayo.x * k, cam.position.y + p.rayo.y * k, cam.position.z + p.rayo.z * k, k] : null; };
  return p;
}
