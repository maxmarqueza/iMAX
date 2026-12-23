// Dibujo de la portada institucional. Todo va en una sola tinta: t = 0 azul marino, t = 240/255 el gris de la página y t = 1 blanco
export const RAMPA = `
uniform vec3 tin; const float T0 = 240.0 / 255.0; const vec3 PAG = vec3(240.0, 243.0, 244.0) / 255.0;
vec3 tinta(float t){ return t < T0 ? mix(tin, PAG, max(t, 0.0) / T0) : mix(PAG, vec3(1.0), (t - T0) / (1.0 - T0)); }
// el mismo revelado de la imagen (insti_luz.py): de luz a tono
float revela(float L){ float x = L / 1.009, t = .94 * sqrt(max(x, 0.0)); return t > .94 ? .94 + .06 * (1.0 - exp(-(t - .94) / .10)) : .94 * max(0.0, (t / .94 - .16) / .84); }
`;
export const CAMARA = `
uniform mat4 VP; uniform vec3 cp, cf, cr; uniform vec4 lente;  // k, sx, sy, alto
vec3 mundo(vec2 uv, float d){ return cp + d * (cf + cr * ((uv.x - .5 + lente.y) / lente.x) + vec3(0.0, 0.0, (lente.w * .5 + lente.z - uv.y) / lente.x)); }  // uv en anchos de imagen
`;
// ---- la imagen: primero la estructura, luego la nave terminada; cada punto aparece cuando le toca
export const vsPlana = "void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0; gl_Position = vec4(q, 0.0, 1.0); }";
export const fsImagen = `
uniform sampler2D iF, iE, iM; uniform vec4 lugar; uniform vec2 alto; uniform vec2 av; uniform vec4 espejo; uniform float reloj, listo; out vec4 c;
float ola(vec2 p, float t){ return sin(dot(p, vec2(3.1, 1.7)) + t * 1.3) * .5 + sin(dot(p, vec2(-2.2, 4.3)) - t * 1.7) * .32 + sin(dot(p, vec2(6.4, 3.3)) + t * 2.3) * .18; }
float azar(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  vec2 px = vec2(gl_FragCoord.x, alto.x - gl_FragCoord.y) / alto.y, uv = (px - lugar.xy) / lugar.z; float t = T0; vec2 gx = vec2(1.0 / (alto.y * lugar.z), 0.0), gy = vec2(0.0, 1.0 / (alto.y * lugar.z * lente.w));
  if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < lente.w) {
    vec2 q = vec2(uv.x, uv.y / lente.w);
    if (listo > 0.0) { vec3 r = mundo(uv, 1.0) - cp; float d = (.16 - cp.z) / r.z; if (d > 0.0) { vec2 p = cp.xy + r.xy * d; vec2 b = min(p - espejo.xy, espejo.zw - p); if (min(b.x, b.y) > 0.0) q += listo * smoothstep(0.0, 1.2, b.x) * smoothstep(0.0, 4.5, b.y) * vec2(.00022, .0011) * vec2(ola(p.yx * 1.3, reloj), ola(p, reloj)); } }
    float f = textureGrad(iF, q, gx, gy).r; if (av.y >= 1.3) t = f;
    else { vec4 m = textureLod(iM, q, 0.0); float e = textureGrad(iE, q, gx, gy).r, a = smoothstep(0.0, .13, av.x - m.r), b = smoothstep(0.0, .11, av.y - m.g); t = mix(mix(T0, e, a), f, b); }
  }
  c = vec4(tinta(t) + (azar(gl_FragCoord.xy) - .5) * .9 / 255.0, 1.0);
}`;
// ---- partículas: solo para construir. Llegan en carriles paralelos a la nave, bajan a su lugar y desaparecen cuando la pieza ya está puesta
export const vsPolvo = `
layout(location=0) in vec2 a; layout(location=1) in float ad; layout(location=2) in vec2 ot;
uniform vec4 etapa; uniform vec2 fondo; uniform float T, atras, al, dpr, tam, lado, techo; uniform vec4 lugar; uniform vec2 alto; out float va; 
float h(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
void main(){
  float id = float(gl_VertexID), h1 = h(id + .3), h2 = h(id * 1.7 + 5.1), h3 = h(id * .61 + 9.7), o = ot.x, t = ot.y, llega = etapa.x + o * etapa.y, vuelo = etapa.z * (.82 + .36 * h1), u = (T - atras - llega + vuelo) / vuelo; va = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; if (u <= 0.0) return;
  float s = clamp(u, 0.0, 1.0), e = 1.0 - s, d = mix(fondo.x, fondo.y, ad); vec2 uv = vec2(a.x, a.y * lente.w); vec3 p = mundo(uv, d);
  float dir = lado > 0.0 ? (h3 < .66 ? 1.0 : -1.0) : (h3 < .86 ? sign(p.x + .01) : -sign(p.x + .01)), largo = mix(46.0, 118.0, h1), g = h(id * 2.3 + 1.9) - .5;
  // viajan en hilos paralelos al eje de la nave y se acomodan al final
  float x = largo * pow(e, 1.75), baja = 1.0 - smoothstep(.36, .97, s); vec2 hilo = vec2((floor(p.y / 7.0 + h2) + .5) * 7.0, (floor(p.z / 2.4 + h2 * .9) + 1.0) * 2.4); hilo.y += .42 * sin((p.x + dir * x) * .055 + hilo.x * .9); p.x += dir * x; p.yz = mix(p.yz, hilo + g * vec2(.5, .16), baja);
  vec4 q = VP * vec4(p, 1.0); if (q.w < 6.0) return; gl_Position = q; float y = (1.0 - q.y / q.w) * .5 * alto.x / alto.y;
  va = al * smoothstep(0.0, .26, s) * mix(.42, 1.0, s) * mix(1.0, .5, t * t) * (1.0 - smoothstep(llega + etapa.w, llega + etapa.w + .5, T)) * smoothstep(techo - 14.0, techo + 26.0, y); gl_PointSize = dpr * tam * mix(1.0, .84, s);
}`;
export const fsPolvo = "in float va; out vec4 c; void main(){ vec2 q = gl_PointCoord - .5; float r = 1.0 - smoothstep(.30, .52, length(q)); c = vec4(tin, 1.0) * (va * r); }";
// ---- lo que se mueve: tráileres y gente, con la misma luz de la imagen
export const LUZ = `
uniform highp sampler2D sM; uniform mat4 LM[3]; uniform vec3 sol; uniform int cuantas; uniform float grano;
float tapa(int i, vec3 p){ vec4 q = LM[i] * vec4(p, 1.0); vec3 s = q.xyz * .5 + .5; if (min(s.x, s.y) < .004 || max(s.x, s.y) > .996 || s.z > 1.0) return 0.0; s.x = (s.x + float(i)) / 3.0; float n = 0.0; ivec2 m = textureSize(sM, 0) - 1; vec2 g = s.xy * vec2(textureSize(sM, 0)) - .5; vec2 f = fract(g); ivec2 b = ivec2(floor(g)); 
  for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) { float w = (x == -1 ? 1.0 - f.x : x == 2 ? f.x : 1.0) * (y == -1 ? 1.0 - f.y : y == 2 ? f.y : 1.0); n += w * step(texelFetch(sM, clamp(b + ivec2(x, y), ivec2(0), m), 0).r, s.z - .0022); } return n / 9.0; }
uniform vec4 alero; float techito(vec3 p){ float k = (5.42 - p.z) / sol.z; if (k < 0.0) return 0.0; vec2 q = p.xy + sol.xy * k; return step(alero.x, q.x) * step(q.x, alero.y) * smoothstep(10.0, 10.12, q.y) * step(alero.z, abs(q.x)); }
`;
export const vsPieza = `
layout(location=0) in vec4 a; layout(location=1) in vec4 n; layout(location=2) in vec4 to; uniform mat4 M, H[7]; uniform float es; uniform mat4 V; out vec3 vp, vn; out vec3 vt;
void main(){ mat4 m = M * H[int(a.w + .5)]; vec4 p = m * vec4(a.xyz * es, 1.0); vp = p.xyz; vn = mat3(m) * n.xyz; vt = vec3(to.x * to.x, to.y * 255.0, n.w); gl_Position = V * p; }`;
export const fsPieza = `
in vec3 vp, vn; in vec3 vt; uniform float tono, ver; uniform int propia; out vec4 c;
void main(){
  vec3 n = normalize(vn), o = normalize(cp - vp); float al = vt.x, cl = floor(vt.y + .5); if (cl == 3.0 && tono >= 0.0) al = tono; float s = max(0.0, dot(n, sol)); if (s > 0.0 && propia >= 0) s *= 1.0 - tapa(propia, vp + n * .06); s *= 1.0 - techito(vp);
  float ao = vt.z, L = al * (.8276 * s + ao), F = pow(1.0 - max(0.0, dot(n, o)), 5.0); if (cl == 1.0) L = .02 + (.045 + .8 * F) * ao; else L += .035 * F * ao; c = vec4(tinta(revela(L)), 1.0) * ver;
}`;
export const vsSolo = "layout(location=0) in vec4 a; uniform mat4 M, V; uniform float es; void main(){ gl_Position = V * (M * vec4(a.xyz * es, 1.0)); }";
export const fsNada = "out vec4 c; void main(){ c = vec4(0.0); }";
// ---- sombra en el piso: la del sol y la que queda pegada bajo cada tráiler
export const vsPiso = "layout(location=0) in vec4 a; uniform float es; out vec3 vp; void main(){ vp = a.xyz * es; gl_Position = VP * vec4(vp, 1.0); }";
export const fsPiso = `
in vec3 vp; uniform vec4 cajas[12]; uniform float ver3[3]; uniform vec2 ranura[8]; uniform int hoyos; uniform float plano; out vec4 c;
void main(){
  if (plano > 0.0 && vp.y > -3.2) for (int i = 0; i < hoyos; i++) if (vp.x > ranura[i].x && vp.x < ranura[i].y) discard;
  float f = 1.0; for (int i = 0; i < cuantas; i++) { float s = tapa(i, vp) * (1.0 - techito(vp)) * .276, b = 0.0; for (int k = 0; k < 2; k++) { vec4 q = cajas[i * 4 + k * 2], w = cajas[i * 4 + k * 2 + 1]; vec2 r = vp.xy - q.xy; r = abs(vec2(r.x * q.z + r.y * q.w, -r.x * q.w + r.y * q.z)) - w.xy; float d = length(max(r, 0.0)) + min(max(r.x, r.y), 0.0); b = max(b, .30 * (1.0 - smoothstep(-.7, 1.5, d))); } f *= 1.0 - ver3[i] * (1.0 - (1.0 - s) * (1.0 - b)); }
  c = vec4(tin, 1.0) * (1.0 - f);
}`;
// sombra de la gente: su silueta acostada en el piso
export const vsTirada = "layout(location=0) in vec4 a; uniform mat4 M, H[7]; uniform float es; uniform vec3 sol; void main(){ vec3 p = (M * (H[int(a.w + .5)] * vec4(a.xyz * es, 1.0))).xyz; p -= sol * (max(p.z, 0.0) / sol.z); gl_Position = VP * vec4(p.xy, .015, 1.0); }";
export const fsTirada = "uniform float ver; out vec4 c; void main(){ c = vec4(tinta(mix(T0, .70, ver)), 1.0); }";
// ---- banderas
export const vsTela = `
uniform vec4 asta; uniform vec2 viento; uniform float reloj; out vec2 vu; out vec3 vn;
vec3 tela(vec2 u){ float w = reloj * 3.1 + asta.w * 5.0, k = u.x * 1.05, on = sin(k * 4.6 - w) * .30 + sin(k * 8.3 - w * 1.55 + u.y * 1.4) * .10; vec2 l = normalize(vec2(-viento.y, viento.x)); float r = u.x * 3.3; return vec3(asta.xy + viento * r * .965 + l * on * u.x * 1.15, asta.z - u.y * 2.05 - u.x * u.x * .42 + sin(k * 3.6 - w * .9) * .09 * u.x); }
void main(){ int i = gl_VertexID / 6, k = gl_VertexID % 6; vec2 c = vec2(i % 26, i / 26), q = vec2(k == 1 || k == 2 || k == 4, k == 2 || k == 4 || k == 5), u = (c + q) / vec2(26.0, 8.0); vec3 p = tela(u); vn = normalize(cross(tela(u + vec2(.01, 0.0)) - p, tela(u + vec2(0.0, .01)) - p)); vu = u; gl_Position = VP * vec4(p, 1.0); }`;
export const fsTela = `
in vec2 vu; in vec3 vn; uniform sampler2D sim; uniform vec3 sol; uniform float ver; out vec4 c;
void main(){ vec2 q = (vu - vec2(.5)) * vec2(3.3, 2.05) / 1.35 * vec2(700.0 / 606.0, 1.0) + .5; float s = (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) ? texture(sim, q).a : 0.0, l = abs(dot(normalize(vn), sol)); float t = mix(.03 + .20 * l, .80 + .2 * l, s); c = vec4(tinta(t), 1.0) * ver; }`;
export const fsVelo = "uniform float velo; out vec4 c; void main(){ c = vec4(PAG, 1.0) * velo; }";
