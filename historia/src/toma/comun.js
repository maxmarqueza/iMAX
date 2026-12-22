// Valores compartidos y funciones GLSL de la toma: cámara, luz del día y de la noche, sombras y tono
export const CAMPOS = [
  ["uVP", "mat4"], ["uVL", "mat4"],                                  // cámara viva y sol
  ["uC0", "vec4"], ["uC1", "vec4"],                                  // cámara de la placa · cámara viva (w: tiempo)
  ["uX", "vec4"], ["uY", "vec4"], ["uF", "vec4"],                    // ejes de la cámara
  ["uVista", "vec4"], ["uPlaca", "vec4"],                            // ventana que se ve y límites de la placa (en tangentes)
  ["uCajaC", "vec4"], ["uCajaO", "vec4"], ["uCajaM", "vec4"],        // qué parte de la placa trae cada imagen
  ["uMov", "vec4"], ["uProf", "vec4"], ["uPx", "vec4"], ["uLod", "vec4"], // paralaje · profundidad · pantalla · nivel de detalle
  ["uSol", "vec4"], ["uKC", "vec4"], ["uKS", "vec4"], ["uKL", "vec4"], // sol (w: qué tan de noche) · fuerza de cielo, sol y lámparas (w: avance del encendido)
  ["uPag", "vec4"], ["uTin", "vec4"],                                // color de la página y de la tinta
  ["uObra", "vec4"], ["uObra2", "vec4"],                             // avance: tierra, losa, interior, sitio · plano, luces de obra, -, -
  ["uNube", "vec4"],                                                 // deriva de las nubes y fuerza
  ["uZona", "vec4"], ["uZonaK", "vec4"],                             // zona señalada (x0, y0, x1, y1) y su fuerza · perímetro del lote
  ["uVelo", "vec4"],                                                 // velo claro detrás del título (centro y tamaño en pantalla)
  ["uFaroP", "vec4", 3], ["uFaroD", "vec4", 3],                      // faros de los camiones
];
// k de cada luz al guardarla en 8 bits
export const GLSL = /* glsl */`
#define KC 0.5
#define KS 1.0
#define KL 1.0
const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
vec3 dec(vec3 e, float k){ vec3 q = e * e; return k * q / (1.0002 - q); }
vec3 tono(vec3 c){
  c *= 1.55; c = max(mat3(0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859) * c, vec3(1e-10));
  c = clamp((log2(c) + 12.47393) / 16.499999, 0.0, 1.0); vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232;
  c = pow(max(c, vec3(0.0)), vec3(1.12)) * 1.04; float l = dot(c, LUMA); c = l + (c - l) * 1.18;
  return clamp(mat3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405) * c, 0.0, 1.0);
}
float azar(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
float ruido(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(azar(i), azar(i + vec2(1, 0)), f.x), mix(azar(i + vec2(0, 1)), azar(i + vec2(1, 1)), f.x), f.y); }
// sombra de las nubes que pasan sobre el lote
float nube(vec2 p){ if (uNube.w <= 0.0) return 1.0; p = p * 0.013 + uNube.xy; float n = ruido(p) * 0.62 + ruido(p * 2.3 + 7.1) * 0.27 + ruido(p * 5.1 + 3.7) * 0.11; return 1.0 - uNube.w * smoothstep(0.50, 0.74, n); }
// encendido: las lámparas prenden en ola desde la esquina de la nave
float prende(vec3 P){ float d = length(P.xy - vec2(2.0, -2.0)) + azar(floor(P.xy / 6.0)) * 9.0; float a = uKL.w * 150.0; return smoothstep(d, d + 5.0, a) * mix(smoothstep(-9.5, -7.5, P.x), 1.0, uSol.w); }
float altoTecho(float x){ float q = mod(x, 24.0); return 9.2 + 3.0 * (1.0 - abs(q - 12.0) / 12.0); }
bool dentro(vec3 P){ return P.x > -0.05 && P.x < 72.05 && P.y > 13.6 && P.y < 42.05 && P.z < altoTecho(P.x) + 0.2; }
`;
// sombras: dos mapas, uno con lo que se mueve y otro con la nave como está en ese momento
export const SOMBRAS = /* glsl */`
#ifdef SOMBRA_MANO
uniform sampler2D tSomA, tSomB;
float som1(sampler2D t, vec3 q){ vec2 n = vec2(textureSize(t, 0)), p = q.xy * n - 0.5, f = fract(p); ivec2 i = ivec2(floor(p)); vec4 d = vec4(texelFetch(t, i, 0).r, texelFetch(t, i + ivec2(1, 0), 0).r, texelFetch(t, i + ivec2(0, 1), 0).r, texelFetch(t, i + ivec2(1, 1), 0).r); vec4 s = step(vec4(q.z), d); return mix(mix(s.x, s.y, f.x), mix(s.z, s.w, f.x), f.y); }
#define SM sampler2D
#else
uniform sampler2DShadow tSomA, tSomB;
float som1(sampler2DShadow t, vec3 q){ return textureLod(t, q, 0.0); }
#define SM sampler2DShadow
#endif
float som(SM t, vec3 q, float r){ if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0 || q.z > 0.999 || q.z < 0.0) return 1.0; vec2 d = r / vec2(textureSize(t, 0)); return (som1(t, q) * 2.0 + som1(t, q + vec3(d.x, d.y * 0.4, 0.0)) + som1(t, q + vec3(-d.x, -d.y * 0.4, 0.0)) + som1(t, q + vec3(-d.x * 0.4, d.y, 0.0)) + som1(t, q + vec3(d.x * 0.4, -d.y, 0.0))) / 6.0; }
vec3 aSol(vec3 P){ vec4 q = uVL * vec4(P, 1.0); return q.xyz * 0.5 + 0.5; }
`;
// un tráiler encendido alumbra lo que tiene enfrente
export const FAROS = /* glsl */`
vec3 faros(vec3 P){
  vec3 s = vec3(0.0); if (uSol.w < 0.02) return s;
  for (int i = 0; i < 3; i++) { if (uFaroD[i].w <= 0.0) continue; vec3 v = P - uFaroP[i].xyz; float a = dot(v.xy, uFaroD[i].xy), l = dot(v.xy, vec2(-uFaroD[i].y, uFaroD[i].x)); if (a < 0.3) continue; float an = 1.1 + a * 0.30, c = exp(-l * l / (an * an)) * smoothstep(0.2, 2.6, a) * exp(-a * 0.085) * smoothstep(5.5, 1.0, P.z - a * 0.03); float dos = 0.75 + 0.25 * cos(clamp(l / (0.5 + a * 0.10), -3.14, 3.14)); s += vec3(1.0, 0.93, 0.80) * c * dos * uFaroD[i].w; }
  return s * uSol.w;
}
`;
