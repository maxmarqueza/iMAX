// Uniformes compartidos por todos los materiales y funciones GLSL comunes: luz, niebla blanca y retícula de puntos.
import { Vector2, Vector3, Vector4, Color, DataTexture, UniformsLib, UniformsUtils, ShaderChunk } from "three";

// Hay equipos que no comparan la profundidad de la sombra por su cuenta (todo saldría sombreado). Para ellos se compara a mano, con orilla suave.
ShaderChunk.shadowmap_pars_fragment = /* glsl */`
float sombraAMano(sampler2D m, vec2 t, vec2 uv, float z){
  vec2 p = uv * t, b = floor(p), f = p - b; ivec2 tope = ivec2(t) - 1; float s = 0.0;
  vec3 wx = vec3(0.5 * (1.0 - f.x) * (1.0 - f.x), 0.75 - (f.x - 0.5) * (f.x - 0.5), 0.5 * f.x * f.x), wy = vec3(0.5 * (1.0 - f.y) * (1.0 - f.y), 0.75 - (f.y - 0.5) * (f.y - 0.5), 0.5 * f.y * f.y);
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++) s += wx[i] * wy[j] * step(z, texelFetch(m, clamp(ivec2(b) + ivec2(i, j) - 1, ivec2(0), tope), 0).r);
  return s;
}
` + ShaderChunk.shadowmap_pars_fragment.replace(/float depth = textureLod\( shadowMap, shadowCoord\.xy, 0\.0 \)\.r;[\s\S]*?#endif/, "shadow = sombraAMano( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z );");

const lin = (h) => { const c = new Color(h); return new Vector3(c.r, c.g, c.b); };
const vacia = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); vacia.needsUpdate = true;

export const U = {
  uTiempo: { value: 0 },
  uBlanco: { value: lin("#ffffff") },
  uBruma: { value: new Vector4(60, 190, 0, 0) },        // desde, hasta (m) · altura desde/hasta
  uFoco: { value: new Vector4(0, 0, 40, 40) },          // centro x, z y medios lados: fuera de aquí todo se desvanece
  uFocoF: { value: new Vector2(0, 30) },                // fuerza 0..1 y ancho del desvanecido
  uSol: { value: new Vector3(-0.52, 0.74, 0.43).normalize() },
  uSolC: { value: new Vector3(0.60, 0.565, 0.51) },
  uAmbA: { value: new Vector3(0.640, 0.695, 0.765) },     // cielo
  uAmbB: { value: new Vector3(0.560, 0.610, 0.690) },      // rebote del piso
  uAtlas: { value: vacia },
  uMascara: { value: vacia },
  uRes: { value: new Vector2(1, 1) },
  uReflejo: { value: vacia },
  uReflejoF: { value: 0 },
  uPuntero: { value: new Vector4(0, 0, 0, 0) },         // x, z en el piso · fuerza · radio
  uAuto: { value: [new Vector4(0, 999, 1, 0), new Vector4(0, 999, 1, 0), new Vector4(0, 999, 1, 0), new Vector4(0, 999, 1, 0), new Vector4(0, 999, 1, 0), new Vector4(0, 999, 1, 0)] }, // tráilers: x, z, dir (cos, sin)
  uOnda: { value: new Vector4(0, 0, 0, 0) },            // onda de choque: x, z, radio, fuerza
  uPlano: { value: vacia },                             // plano del parque visto desde arriba (dónde hay puntos, sombra fija…)
  uPlanoR: { value: new Vector4(-120, -420, 240, 520) },// x0, z0, ancho, largo que cubre el plano
  uLote: { value: new Vector4(0, 9999, 1, 1) },         // lote en obra: centro x, z y medios lados
  uAltura: { value: 0 },                                // 0 a ras de piso … 1 vista aérea (menos puntos, más grandes)
  uLoteF: { value: 0 },                                 // cuánto se ha despejado (0..1)
  uRed: { value: new Vector4(0, 0, 0, 0) },             // calles encendidas: fuerza, radio desde el centro de la onda
  uMar: { value: 0.34 },                                // altura de la ondulación de los puntos
  uReticula: { value: new Vector4(0, 0, 24, 1) },       // retícula del cielo: corrimiento x, y (px), paso (px), fuerza
  uPix: { value: 1 },                                   // pixeles reales por pixel de la página
  uEspejo: { value: 0 },                                // 1 mientras se dibuja el reflejo del piso
};

export const con = (extra, luces = true) => {
  const u = luces ? UniformsUtils.clone(UniformsLib.lights) : {};
  Object.assign(u, U, extra);
  return u;
};

export const COMUN = /* glsl */`
uniform float uTiempo;
uniform vec3 uBlanco, uSol, uSolC, uAmbA, uAmbB;
uniform vec4 uBruma, uFoco; uniform vec2 uFocoF;
float hash1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// Cuánto se desvanece a blanco un punto del mundo
float bruma(vec3 w){
  float d = distance(w, cameraPosition);
  float f = smoothstep(uBruma.x, uBruma.y, d); f = f * f * (3.0 - 2.0 * f) * 0.4 + f * 0.6;
  vec2 q = abs(w.xz - uFoco.xy) - uFoco.zw;
  float r = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float g = smoothstep(0.0, uFocoF.y, r) * uFocoF.x;
  return 1.0 - (1.0 - f) * (1.0 - g);
}
// Entorno inventado: cielo blanco, horizonte claro y piso gris azulado
vec3 entorno(vec3 r){
  vec3 c = mix(vec3(0.50, 0.57, 0.66), vec3(0.93, 0.955, 0.985), smoothstep(-0.12, 0.10, r.y));
  return mix(c, vec3(1.0), smoothstep(0.05, 0.55, r.y));
}
vec3 iluminar(vec3 alb, vec3 N, vec3 V, float ao, float sh, float g){
  float nl = max(dot(N, uSol), 0.0) * sh;
  vec3 amb = mix(uAmbB, uAmbA, N.y * 0.5 + 0.5) * (0.90 + 0.10 * N.z);
  vec3 c = alb * (amb * ao + uSolC * nl);
  float nv = max(dot(N, V), 0.0);
  float F = 0.035 + 0.965 * pow(1.0 - nv, 5.0);
  c += entorno(reflect(-V, N)) * F * g * mix(0.25, 1.0, ao);
  vec3 H = normalize(uSol + V);
  c += uSolC * pow(max(dot(N, H), 0.0), mix(18.0, 160.0, g)) * g * 0.55 * sh * step(0.0001, nl);
  return c;
}
`;

// Fondo blanco con la retícula fina del cielo; la niebla se funde a esto mismo para que nada deje silueta
export const FONDO = /* glsl */`
uniform vec4 uReticula; uniform float uPix, uEspejo;
vec3 fondo(vec3 w){
  vec3 dir = normalize(w - cameraPosition);
  vec2 p = (gl_FragCoord.xy - uReticula.xy) / uReticula.z, k = floor(p + 0.5), f = (p - k) * uReticula.z;
  float gr = step(mod(k.x, 6.0) + mod(k.y, 6.0), 0.5), r = mix(1.0, 1.9, gr) * uPix;
  float a = (1.0 - smoothstep(r - 0.6, r + 0.6, length(f))) * mix(0.30, 0.60, gr) * smoothstep(0.0, 0.10, dir.y) * uReticula.w;
  return mix(uBlanco, vec3(0.05, 0.12, 0.24), a);
}
`;
