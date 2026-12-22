// La toma: junta las placas de luz, abre el techo donde toca y escribe la profundidad para que lo que se mueve pase por detrás y por delante
import { GLSL, SOMBRAS, FAROS } from "./comun.js";
export const VS = "out vec2 vUv; void main(){ vUv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0; gl_Position = vec4(vUv * 2.0 - 1.0, 0.0, 1.0); }";
export const PLACA = /* glsl */`
uniform highp usampler2D tDC, tDO; uniform sampler2D tEdo, tAper; uniform float uWM;
vec2 aUv(vec2 s){ return vec2((s.x - uPlaca.x) / (uPlaca.z - uPlaca.x), (uPlaca.w - s.y) / (uPlaca.w - uPlaca.y)); }
vec2 en(vec4 c, vec2 uv){ return (uv - c.xy) / (c.zw - c.xy); }
ivec2 tam(highp usampler2D t){ return textureSize(t, 0) - ivec2(0, 4); }          // los últimos cuatro renglones traen los alcances
float leeW(highp usampler2D t, vec2 uv){ ivec2 n = tam(t); return float(texelFetch(t, clamp(ivec2(floor(uv * vec2(n))), ivec2(0), n - 1), 0).g) * uWM; }
vec2 alcance(highp usampler2D t, vec2 uv){ ivec2 n = tam(t), c = clamp(ivec2(floor(uv * vec2(n))), ivec2(0), n - 1) / 40; int i = c.y * ((n.x + 39) / 40) + c.x; return vec2(texelFetch(t, ivec2(i % n.x, n.y + i / n.x), 0).rg) * uWM; }
vec4 edo(int k){ return texelFetch(tEdo, ivec2(k & 63, k >> 6), 0); }
// de la pantalla a la placa: la recta por la que se mueve un punto según su distancia
vec2 recta(vec2 uv){ return uVista.xy + uv * uVista.zw - uMov.xy * uMov.w; }
vec2 punto(vec2 a, float w){ return a * (1.0 - uMov.z * w) + uMov.xy * w; }
// qué se ve por este punto con la cámara movida: avanza de cerca a lejos dentro del alcance y luego parte a la mitad hasta dar con la orilla exacta
vec2 resuelve(highp usampler2D t, vec4 caja, vec2 a, out float w){
  vec2 s = punto(a, uMov.w); float v = length(uMov.xy);
  if (v + abs(uMov.z) > 1e-4) {
    vec2 r = alcance(t, en(caja, aUv(s))); float l = max(r.x - uWM * 2.0, 0.0), h = r.y + uWM * 2.0, p = (h - l) / float(PASOS), b; for (int i = 0; i < PASOS; i++) { h -= p; if (leeW(t, en(caja, aUv(punto(a, h)))) >= h) break; }
    b = h + p; for (int i = 0; i < 5; i++) { float m = (h + b) * 0.5; if (leeW(t, en(caja, aUv(punto(a, m)))) >= m) h = m; else b = m; }
    float T = (uPlaca.z - uPlaca.x) * (caja.z - caja.x) / float(tam(t).x); vec2 d = uMov.xy / max(v, 1e-6) * T; v /= T; s = punto(a, h); w = leeW(t, en(caja, aUv(s)));
    // el rayo pasó por detrás de una orilla: si sale del otro lado y ahí hay algo, es eso; si no, se rellena con el fondo de junto
    if ((w - h) * v > 0.6) { float f = leeW(t, en(caja, aUv(punto(a, l)))); vec2 q = punto(a, f); w = leeW(t, en(caja, aUv(q))); if (abs(w - f) * v < 0.6 && f < h) s = q; else { s = punto(a, b) + d * 2.6; w = leeW(t, en(caja, aUv(s))); } }
    // y se aparta del filo de lo que está adelante, que en la imagen viene mezclado con su color
    d *= 1.6; if ((leeW(t, en(caja, aUv(s - d))) - w) * v > 1.5) s += d; else if ((leeW(t, en(caja, aUv(s + d))) - w) * v > 1.5) s -= d;
  }
  w = max(leeW(t, en(caja, aUv(s))), 1e-5); return s;
}
vec3 mundo(vec2 s, float w){ return uC0.xyz + (uF.xyz + uX.xyz * s.x + uY.xyz * s.y) / w; }
float orilla(vec2 uv){ return uProf.z > 0.5 ? smoothstep(0.004, 0.12, en(uCajaC, uv).x) : 1.0; }          // celular acostado: a la izquierda ya no hay imagen, sigue el papel
float hondo(float w){ return clamp(uProf.x + uProf.y / max(1.0 / w - uMov.z, 1.0), 0.0, 1.0); }
`;
const FS = /* glsl */`
in vec2 vUv; out vec4 sale;
uniform sampler2D tCc, tCs, tCl, tOc, tOs, tOl, tPlano;
#ifdef OBRA
uniform sampler2D tT, tGc, tGs;
#endif
${PLACA}
float quieta(uint id){ if (id == 0u || id > uint(PIEZAS)) return 1.0; return edo(int(id) * 2 - 1).z; }
// qué tanto tapa el techo (x) y qué tanto es la maqueta blanca de alrededor (y), con la orilla suave
vec2 mezcla(vec2 uv, out uint id){
  vec2 n = vec2(tam(tDC)), p = en(uCajaC, uv) * n, s = vec2(0.0); float e = uPx.w * n.x / (uCajaC.z - uCajaC.x); ivec2 m = ivec2(n) - 1; id = texelFetch(tDC, clamp(ivec2(floor(p)), ivec2(0), m), 0).r;
  bool cerca = e < 1.25; vec2 q = p - 0.5, f = fract(q), o = vec2(0.125, 0.375) * e;          // imagen ampliada: entre los cuatro vecinos y afilada a un punto de la pantalla · imagen reducida: cuatro muestras dentro del punto
  for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1), g = mix(1.0 - f, f, d); uint k = texelFetch(tDC, clamp(ivec2(floor(cerca ? q + d : p + o)), ivec2(0), m), 0).r; s += vec2(quieta(k), k >= 4000u || k == 0u ? 1.0 : 0.0) * (cerca ? g.x * g.y : 0.25); o = vec2(-o.y, o.x); }
  return cerca ? clamp((s - 0.5) / clamp(e * 1.15, 0.4, 1.0) + 0.5, 0.0, 1.0) : s;
}
vec3 luzC(vec2 uv, vec3 P){
  vec2 q = en(uCajaC, uv); float l = uLod.x; vec3 c = dec(textureLod(tCc, q, l).rgb, KC), o = c * uKC.rgb;
  if (uKS.a > 0.0) o += dec(textureLod(tCs, q, l).rgb, KS) * uKS.rgb * nube(P.xy) * mix(0.10, 1.0, som(tSomA, aSol(P + uSol.xyz * 0.30), 1.4));
  if (uKL.a > 0.0) o += dec(textureLod(tCl, q, l).rgb, KL) * uKL.rgb * prende(P);
  return o + faros(P) * clamp(c * 2.3, 0.0, 0.85) * 2.2;
}
vec3 luzO(vec2 uv, vec3 P){
  vec2 q = en(uCajaO, uv); float l = uLod.y, a = textureLod(tAper, vec2((P.x + 0.0) / 72.0, (P.y + 3.2) / 46.1), 0.0).r; vec3 o = dec(textureLod(tOc, q, l).rgb, KC) * uKC.rgb * mix(0.30, 1.0, a);
  if (uKS.a > 0.0) { vec3 s = aSol(P + uSol.xyz * 0.42); o += dec(textureLod(tOs, q, l).rgb, KS) * uKS.rgb * nube(P.xy) * mix(0.16, 1.0, som(tSomA, s, 1.4) * som(tSomB, s, 1.6)); }
  return o + dec(textureLod(tOl, q, l).rgb, KL) * uKL.rgb * mix(0.62, prende(P), uSol.w);
}
float reja(vec2 p, float paso, float g, float px){ vec2 q = abs(fract(p / paso - 0.5) - 0.5) * paso; float d = min(q.x, q.y); return 1.0 - smoothstep(g - px, g + px, d); }
// zona señalada y perímetro del lote: trazos amarillos sobre el piso
vec4 trazos(vec3 P, float px){
  vec4 o = vec4(0.0);
  if (uZonaK.x > 0.0 && P.z < 0.35) { vec2 c = (uZona.xy + uZona.zw) * 0.5, h = (uZona.zw - uZona.xy) * 0.5, q = abs(P.xy - c) - h; float d = max(q.x, q.y), g = max(0.11, px * 0.9); o = vec4(1.0, 0.76, 0.055, (max(1.0 - smoothstep(g, g + px * 1.2, abs(d)), d < 0.0 ? 0.16 : 0.0)) * uZonaK.x); }
  if (uZonaK.y > 0.0 && P.z < 0.4) { vec2 c = vec2(35.5, 13.0), h = vec2(68.5, 49.0), q = abs(P.xy - c) - h; float d = max(q.x, q.y), g = max(0.20, px * 1.4); float a = atan(P.y - c.y, P.x - c.x) / 6.2831853 + 0.64; a = fract(a); float l = (1.0 - smoothstep(g, g + px * 1.2, abs(d))) * step(a, uZonaK.y); o = mix(o, vec4(1.0, 0.76, 0.055, 1.0), l * (1.0 - o.a)); o.a = max(o.a, l); }
  return o;
}
#ifdef OBRA
float olaSitio(vec3 P){ return length(P.xy - vec2(6.0, -6.0)) + ruido(P.xy * 0.22) * 7.0; }
#endif
void main(){
  vec2 a = recta(vUv), s, uv; float w, wo; uint id; vec3 L, P;
  s = resuelve(tDC, uCajaC, a, w); uv = aUv(s); P = mundo(s, w); vec2 mz = mezcla(uv, id); float cer = mz.x, px = uPx.z / w; bool mesa = id >= 4000u || id == 0u; if (id == 0u) { w = 1e-5; P = mundo(s, w); } vec4 tr = vec4(0.0); float papel = 0.0, atras = 0.0; vec3 capa = vec3(0.0);
  #ifdef OBRA
    // suelo de la obra: papel → tierra → losa
    vec3 dv = uF.xyz + uX.xyz * a.x + uY.xyz * a.y, P0 = uC1.xyz + dv * (-uC1.z / dv.z); vec3 r0 = P0 - uC0.xyz; float w0 = 1.0 / dot(r0, uF.xyz); vec2 uv0 = aUv(vec2(dot(r0, uX.xyz), dot(r0, uY.xyz)) * w0), qg = en(uCajaC, uv0); bool lote = P0.x > -33.0 && P0.x < 104.0 && P0.y > -36.0 && P0.y < 62.0;
    float sB = 1.0, sA = 1.0; if (uKS.a > 0.0) { vec3 q = aSol(P0 + uSol.xyz * 0.12); sB = som(tSomB, q, 1.5); sA = som(tSomA, q, 1.5); }
    float fr = dot(P0.xy - vec2(-14.0, -36.0), vec2(0.80, 0.60)) + ruido(P0.xy * 0.35) * 3.4 - uObra.y * 176.0;                  // frente de colado: negativo = ya hay losa
    vec3 Lt = dec(textureLod(tT, qg, uLod.z).rgb, KS) * mix(uKC.rgb * 0.5, uKS.rgb, 0.75) * mix(0.35, 1.0, sB), Lg = dec(textureLod(tGc, qg, uLod.z).rgb, KC) * uKC.rgb + dec(textureLod(tGs, qg, uLod.z).rgb, KS) * uKS.rgb * sA * mix(0.10, 1.0, sB);
    bool firme = (P0.x > -0.35 && P0.x < 72.4 && P0.y > 0.0 && P0.y < 42.4) || (P0.x > 12.3 && P0.y <= 0.0) || P0.x >= 72.4;          // donde sí se cuela concreto
    if (lote && firme) {
      float arm = (1.0 - smoothstep(8.0, 13.0, fr)) * step(0.0, fr); if (arm > 0.0) { float r = reja(P0.xy, 0.8, 0.035, px * 0.8) * clamp(0.10 / px, 0.25, 1.0); Lt = mix(Lt, Lt * 0.80 + vec3(0.05), arm); Lt = mix(Lt, vec3(0.10, 0.075, 0.06), r * arm * 0.9); }      // varilla
      float moja = smoothstep(-9.0, -0.2, fr); Lg *= mix(vec3(1.0), vec3(0.50, 0.53, 0.57), moja); L = mix(Lg, Lt, smoothstep(-0.12, 0.12, fr)); L += vec3(0.9, 0.62, 0.05) * (1.0 - smoothstep(0.0, 0.22 + px, abs(fr))) * 0.55 * step(0.001, uObra.y) * step(uObra.y, 0.999);
    } else L = lote ? mix(Lg, Lt, smoothstep(-6.0, 6.0, fr)) : Lt;
    float nace = length((P0.xy - vec2(30.0, 6.0)) * vec2(1.0, 1.25)) + ruido(P0.xy * 0.16) * 12.0; papel = smoothstep(0.0, 9.0, nace - uObra.x * 170.0); float hw = w0;
    // interior: se equipa de izquierda a derecha
    vec2 so = resuelve(tDO, uCajaO, a, wo); vec2 qo = en(uCajaO, aUv(so)); vec3 Po = mundo(so, wo); bool hayO = all(greaterThan(qo, vec2(0.0))) && all(lessThan(qo, vec2(1.0))); uint io = hayO ? texelFetch(tDO, ivec2(qo * vec2(tam(tDO))), 0).r : 0u; float eq = Po.x + ruido(Po.xy * 0.5) * 2.0 - uObra.z * 80.0 + 2.0;
    bool sala = io >= 3100u && io < 3400u && Po.x > -0.4 && Po.x < 72.1 && Po.y > -2.4 && Po.y < 42.1 && (Po.y > 0.0 || Po.x < 12.0); if (sala && eq < 0.0 && uObra.z > 0.0) { L = luzO(aUv(so), Po); L += vec3(0.9, 0.62, 0.05) * smoothstep(-0.7, 0.0, eq) * 0.5 * step(uObra.z, 0.999); hw = wo; papel = 0.0; }
    float pasa = olaSitio(P) - uObra.w * 175.0; bool ya = pasa < 0.0 && uObra.w > 0.0;
    float tz = uObra2.y * 260.0 - length(P.xy - vec2(6.0, -6.0)), li = textureLod(tPlano, en(uCajaC, uv), 0.0).r * uObra2.x * smoothstep(0.0, 22.0, tz);
    if (!ya) { capa = tono(L); if (!lote && hw == w0) capa = mix(capa, uPag.rgb, id > 3399u ? 0.96 : 0.62); capa = mix(capa, uPag.rgb, papel); capa = mix(capa, mix(vec3(1.0), uTin.rgb, papel), li * mix(0.55, 0.85, papel)); if (mesa) papel = max(papel, 1.0 - uObra.x); gl_FragDepth = hondo(hw); if (!mesa) { sale = vec4(mix(uPag.rgb, capa, orilla(aUv(a))), 1.0); return; } }
  #endif
  if (cer > 0.002) { vec2 u2 = uv; if (id >= 3400u && id < 3500u) { float f = uC1.w; u2 += vec2(sin(f * 1.7 + P.x * 0.55 + P.z * 0.7) + 0.6 * sin(f * 3.1 + P.y * 0.9 + P.z), 0.5 * cos(f * 2.1 + P.x * 0.8)) * 0.00042 * smoothstep(0.6, 4.5, P.z); } L = luzC(u2, P); }
  if (cer < 0.998) {                                                       // techo abierto: se ve adentro
    vec2 s2 = resuelve(tDO, uCajaO, a, wo); vec3 P2 = mundo(s2, wo); vec3 Lo = luzO(aUv(s2), P2); vec4 t2 = trazos(P2, uPx.z / wo); Lo = mix(Lo, t2.rgb * 1.5, t2.a * 0.75); L = mix(Lo, L, cer); atras = step(42.45, P2.y) * (1.0 - cer); if (cer < 0.5) { w = wo; P = P2; } else tr = trazos(P, px);
  } else tr = trazos(P, px);
  vec3 c = tono(L); c = mix(c, tono(tr.rgb * 1.7), tr.a * (mesa ? 0.0 : 0.95));
  c = mix(c, uPag.rgb * mix(0.97, 1.0, uSol.w), atras);
  float me = mz.y; if (me > 0.0) {                                          // las naves vecinas y la mesa: maqueta blanca con retícula de puntos
    vec3 b; float lj = length((P.xy - vec2(34.0, 12.0)) * vec2(0.82, 1.0)), f = 1.0 - smoothstep(70.0, 165.0, lj), g = dot(c, LUMA); b = mix(uPag.rgb, uPag.rgb * mix(1.0, clamp(g / uPag.w, 0.0, 1.03), id == 4001u ? 0.06 : 0.80), f);
    if (mesa && P.z < -0.3) { vec3 D = P - uC1.xyz; float zz = dot(D, uF.xyz); D /= zz; mat2 J = mat2(uX.xy - D.xy * uX.z / D.z, uY.xy - D.xy * uY.z / D.z) * zz * uPx.z; vec2 q = (fract(P.xy / 5.0) - 0.5) * 5.0; { float d = length(inverse(J) * q), r = max(0.16 / px, 0.5); b = mix(b, mix(uTin.rgb, uPag.rgb, 0.30), (1.0 - smoothstep(r - 0.5, r + 0.6, d)) * 0.42 * (1.0 - smoothstep(60.0, 128.0, lj))); } }
    #ifdef OBRA
      if (!ya) { b = mix(b, uPag.rgb, papel * 0.65); b = mix(b, uTin.rgb, li * 0.5 * (1.0 - smoothstep(66.0, 150.0, lj))); }
    #endif
    c = mix(c, b, me);
  }
  #ifndef OBRA
    if (uZonaK.z > 0.0) {                                                 // comprar: el plano de la propiedad se enciende sobre ella
      float ola = length(P.xy - vec2(6.0, -6.0)) - uZonaK.z * 175.0, li = textureLod(tPlano, en(uCajaC, uv), 0.0).r * smoothstep(0.0, -26.0, ola) * (1.0 - me * 0.6) * (id >= 3400u && id < 3750u ? 0.35 : 1.0) * (1.0 - tr.a), fr = (1.0 - smoothstep(0.0, 0.35 + px, abs(ola))) * step(uZonaK.z, 0.985) * (1.0 - me);
      c = mix(c, mix(vec3(dot(c, LUMA)), uPag.rgb, 0.30), smoothstep(0.0, -30.0, ola) * 0.34 * uZonaK.w); c = mix(c, uTin.rgb, li * 0.80 * uZonaK.w); c = mix(c, vec3(1.0, 0.76, 0.055), fr * 0.9);
    }
  #endif
  #ifdef OBRA
    if (ya && !mesa) { float o = 1.0 - smoothstep(0.0, 0.30 + px, abs(pasa + 0.2)); c = mix(c, vec3(1.0, 0.80, 0.18), o * 0.8 * step(uObra.w, 0.97)); }
  #endif
  vec2 v = (vUv - uVelo.xy) / uVelo.zw; v *= v; float ve = 1.0 - smoothstep(0.45, 1.0, pow(dot(v * v, vec2(1.0)), 0.25)); c = mix(c, uPag.rgb, ve * max(me, 0.80 * smoothstep(-2.0, -8.0, P.x) * smoothstep(26.0, 40.0, P.y)));
  sale = vec4(mix(uPag.rgb, c, orilla(aUv(a))), 1.0); gl_FragDepth = hondo(w);
}`;
export const programaFondo = (G, bloque, defs, obra) => G.programa(obra ? "toma-obra" : "toma", VS, FS, { ...defs, OBRA: obra }, bloque.glsl + GLSL + SOMBRAS + FAROS);
