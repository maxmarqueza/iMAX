// El cielo vivo de la portada: nubes grabadas que se dibujan en el momento, raya por raya, y un aire que mueve el cursor. Todo nace de cuentas: no hay ninguna imagen.
// Va encima de la foto y de las películas (que traen el cielo limpio) y solo pinta donde de verdad hay cielo: por eso la grúa, el árbol y la nave tapan a las nubes.
// Lugares del cielo en radianes: x hacia la derecha del norte de la escena, y hacia arriba del horizonte. La cámara dice hacia dónde mira y las nubes se quedan en su lugar.
const V = `#version 300 es
in vec2 p; out vec2 v; void main() { v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
const CABEZA = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; in vec2 v; out vec4 o;`;
const RUIDO = `
uint hh(uvec2 q) { q = q * uvec2(1597334673u, 3812015801u); uint n = (q.x ^ q.y) * 1597334673u; n ^= n >> 15; n *= 2246822519u; n ^= n >> 13; return n; }
float az(vec2 p) { return float(hh(uvec2(ivec2(floor(p)) + 32768)) >> 8) / 16777215.; }
float vn(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y) * 2. - 1.; }`;
// ——— 1. El molde: cada nube es un montón de bolas. Se talla una sola vez: su relieve (x) y qué tan adentro del contorno queda cada punto (y); y de ahí, hacia dónde va el trazo, la luz con sus sombras y el cuerpo ———
const BOLA = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; uniform sampler2D uBolas; uniform int uDe; uniform vec4 uCajon; out vec2 v; flat out vec2 b; void main() { int i = uDe + gl_InstanceID; vec4 q = texelFetch(uBolas, ivec2(i & 127, i >> 7), 0); v = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 3.6 - 1.8; b = q.zw; gl_Position = vec4((q.xy + v * q.z - uCajon.xy) / (uCajon.zw - uCajon.xy) * 2. - 1., 0., 1.); }`, RELIEVE = `#version 300 es
precision highp float; in vec2 v; flat in vec2 b; out vec4 o; void main() { float m = dot(v, v); o = vec4(m < 1. ? max(0., b.y + b.x * sqrt(1. - m) + .6) : 0., (1. - sqrt(m)) * b.x, 0., 1.); }`, TALLA = `${CABEZA}
uniform sampler2D a; uniform vec4 uTeja; uniform vec2 uE; uniform vec3 uSol; vec2 lee(vec2 q) { return texture(a, uTeja.xy + clamp(q, vec2(.002), vec2(.998)) * uTeja.zw).xy; }
float z(vec2 q) { return lee(q).x; }
float zz(vec2 q, float r) { vec2 k = r / uE; float s = z(q) * 2.; for (int i = 0; i < 6; i++) { float w = float(i) * 1.0472; s += z(q + vec2(cos(w), sin(w)) * k); } return s / 8.; }
void main() {
  vec2 q = v, k; float h = zz(q, .006), cu = lee(q).y, y = q.y * uE.y - .35; vec2 g = vec2(0.), G = vec2(0.);
  k = .012 / uE; g = vec2(zz(q + vec2(k.x, 0.), .006) - zz(q - vec2(k.x, 0.), .006), zz(q + vec2(0., k.y), .006) - zz(q - vec2(0., k.y), .006)) / .024; k = .07 / uE; G = vec2(zz(q + vec2(k.x, 0.), .05) - zz(q - vec2(k.x, 0.), .05), zz(q + vec2(0., k.y), .05) - zz(q - vec2(0., k.y), .05)) / .14;
  vec3 n = normalize(vec3(-g, .8)), N = normalize(vec3(-G, .8)), L = normalize(uSol); float d = clamp(dot(n, L), 0., 1.), D = clamp(dot(N, L), 0., 1.), so = 0., ao = 0.; vec2 dir = normalize(L.xy); float pen = L.z / length(L.xy);
  for (int i = 1; i <= 22; i++) { float s = float(i) * .019 * (1. + float(i) * .05); so = max(so, (z(q + dir * s / uE) - h - pen * s - .012) / (.03 + s * .42)); } so = 1. - clamp(so, 0., 1.);
  for (int i = 0; i < 12; i++) { float w = float(i) * 2.39996, r = .03 + .012 * float(i); ao += clamp((z(q + vec2(cos(w), sin(w)) * r / uE) - h) / r, 0., 1.5); } ao = 1. - clamp(ao / 12. * 1.15, 0., 1.);
  float l = (d * .62 + D * .38) * so * mix(.55, 1., ao), am = (.10 + .20 * n.y + .10 * n.z) * ao; vec2 w = vec2(n.x * .62, .46 + max(-.16, n.y * .55)); o = vec4(w.x / length(w), cu, clamp((l * .98 + max(0., am)) * mix(.50, 1., smoothstep(.02, .55, y)), 0., 1.), 1.); }`;
// ——— 2. La masa de este momento, en chico: hacia dónde va el trazo, cuerpo, luz y deshilachado ———
const MASA = `${CABEZA}
uniform sampler2D uMolde; uniform vec2 uCentro, uMedio; uniform float uT, uBrota, uFilas; uniform vec2 uTeja; uniform vec4 uCaja[8], uTipo[8]; uniform int uCuantas;${RUIDO}
float fb(vec2 p) { return vn(p) * .6 + vn(p * 2.1 + 17.) * .3 + vn(p * 4.3 + 41.) * .1; }
void main() {
  vec2 S = uCentro + (v * 2. - 1.) * uMedio; o = vec4(0.);
  for (int k = 0; k < uCuantas; k++) {
    vec4 c = uCaja[k], ti = uTipo[k]; vec2 q = (S - c.xy) / c.w; if (abs(q.x) > c.z * 2.1 || q.y < -.55 || q.y > 1.6) continue; float s = ti.x * 31.7, t = uT;
    vec2 w = vec2(fb(q * 1.9 + vec2(s, -t * .028)), fb(q * 1.9 + vec2(s + 53., 9. - t * .028))) * .04 + vec2(vn(q * 7. + vec2(s, -t * .05)), vn(q * 7. + vec2(s + 7., -t * .05))) * .012 + vec2(vn(q * 19. + vec2(s, -t * .08)), vn(q * 19. + vec2(s + 3., -t * .08))) * .006, r = q + w;
    vec2 u = vec2(r.x / (c.z * 1.25) * .5 + .5, (r.y + .35) / 1.8); vec2 f = step(0., u) * step(u, vec2(1.)), e = .5 / uTeja; vec4 m = texture(uMolde, (clamp(u, e, 1. - e) + vec2(float(k & 1), float(k >> 1))) / vec2(2., uFilas)) * f.x * f.y; if (f.x * f.y < .5) m.y = -1.;
    float br = smoothstep(0., 1., uBrota * 1.7 - .7 * length(q - vec2(0., .2)) / c.z), y = r.y + .07 * vn(vec2(q.x * 2.1, s)), piso = smoothstep(-.03, .30, y), cu = smoothstep(-.012, .045, m.y) * piso * br * ti.w;
    float en = smoothstep(c.z * 2., c.z * .3, abs(q.x - ti.y * c.z * .55)), fl = en * exp(-pow((q.y - .02 - .06 * vn(vec2(q.x * 1.3, s))) / .13, 2.)) * smoothstep(-.40, .60, fb(vec2(q.x * 1.1 + s - t * .02, q.y * 7.) + w * 2.)) * ti.z, ha = smoothstep(-.05, .0, m.y) * smoothstep(-.10, .22, y) * .20;
    fl = max(fl, ha) * br * ti.w; if (cu > o.y) { o.x = m.x * smoothstep(-.02, .22, y); o.z = m.z; } o.y = max(o.y, cu); o.w = max(o.w, fl); } }`;
// ——— 3. La trama: trazos cortos y parejos, como de buril, que siguen el contorno de cada bulto. Cada trazo es una onda chica con su lugar fijo en el cielo ———
const TRAMA = `${CABEZA}
uniform sampler2D a; uniform vec2 uCentro, uMedio; uniform float uRad, uPaso, uT;${RUIDO}
void main() {
  vec4 m = texture(a, v); o = vec4(0.); if (m.y + m.w < .003) return; vec2 q = (uCentro + (v * 2. - 1.) * uMedio) / uRad; float ce = uPaso * 1.9; vec2 c0 = floor(q / ce), z = vec2(0.); float F = 6.28318 / uPaso;
  for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) { vec2 c = c0 + vec2(i, j); uint h = hh(uvec2(ivec2(c) + 32768)); for (int n = 0; n < 2; n++) {
    vec2 x = (c + vec2(float(h & 1023u), float((h >> 10) & 1023u)) / 1023.) * ce; float fa = float(h >> 20) / 4096. * 6.28318; h = h * 1664525u + 1013904223u; h ^= h >> 13; vec2 d = q - x; if (dot(d, d) > ce * ce * 4.) continue;
    float ox = texture(a, ((x * uRad - uCentro) / uMedio) * .5 + .5).x; vec2 w = vec2(ox, sqrt(max(0., 1. - ox * ox))), l = vec2(dot(d, vec2(w.y, -w.x)) / (uPaso * 1.75), dot(d, w) / (uPaso * 1.05)); float e = exp(-.5 * dot(l, l)), f = F * dot(d, w) + fa - uT * .3; z += e * vec2(cos(f), sin(f)); } }
  o = vec4(z, 0., 1.); }`;
// ——— 4. El aire: una corriente chica que empuja el cursor ———
const PASO = { chorro: `uniform sampler2D a; uniform vec4 uSeg; uniform vec2 uF, uM; uniform float uR; void main() { vec2 p = v * uM, d = uSeg.zw - uSeg.xy; float t = clamp(dot(p - uSeg.xy, d) / max(dot(d, d), 1e-4), 0., 1.), l = length(p - uSeg.xy - d * t) / uR; o = texture(a, v) + vec4(uF * exp(-l * l), 0., 0.); }`,
  lleva: `uniform sampler2D a; uniform vec2 uM; uniform float uD, uK; void main() { vec2 u = texture(a, v).xy; o = vec4(texture(a, v - u * uD / uM).xy * uK, 0., 1.); }`,
  giro: `uniform sampler2D a; void main() { ivec2 i = ivec2(gl_FragCoord.xy), m = textureSize(a, 0) - 1; o = vec4(texelFetch(a, min(i + ivec2(1, 0), m), 0).y - texelFetch(a, max(i - ivec2(1, 0), 0), 0).y - texelFetch(a, min(i + ivec2(0, 1), m), 0).x + texelFetch(a, max(i - ivec2(0, 1), 0), 0).x, 0., 0., 1.) * .5; }`,
  enrosca: `uniform sampler2D a, b; uniform float uD, uK; void main() { ivec2 i = ivec2(gl_FragCoord.xy), m = textureSize(a, 0) - 1; float c = texelFetch(b, i, 0).x; vec2 g = vec2(abs(texelFetch(b, min(i + ivec2(1, 0), m), 0).x) - abs(texelFetch(b, max(i - ivec2(1, 0), 0), 0).x), abs(texelFetch(b, min(i + ivec2(0, 1), m), 0).x) - abs(texelFetch(b, max(i - ivec2(0, 1), 0), 0).x)) * .5; g /= length(g) + 1e-3; o = vec4(texelFetch(a, i, 0).xy + vec2(g.y, -g.x) * c * uK * uD, 0., 1.); }`,
  junta: `uniform sampler2D a; void main() { ivec2 i = ivec2(gl_FragCoord.xy), m = textureSize(a, 0) - 1; o = vec4(.5 * (texelFetch(a, min(i + ivec2(1, 0), m), 0).x - texelFetch(a, max(i - ivec2(1, 0), 0), 0).x + texelFetch(a, min(i + ivec2(0, 1), m), 0).y - texelFetch(a, max(i - ivec2(0, 1), 0), 0).y), 0., 0., 1.); }`,
  aprieta: `uniform sampler2D a, b; void main() { ivec2 i = ivec2(gl_FragCoord.xy), m = textureSize(a, 0) - 1; o = vec4((texelFetch(a, min(i + ivec2(1, 0), m), 0).x + texelFetch(a, max(i - ivec2(1, 0), 0), 0).x + texelFetch(a, min(i + ivec2(0, 1), m), 0).x + texelFetch(a, max(i - ivec2(0, 1), 0), 0).x - texelFetch(b, i, 0).x) * .25, 0., 0., 1.); }`,
  suelta: `uniform sampler2D a, b; void main() { ivec2 i = ivec2(gl_FragCoord.xy), m = textureSize(a, 0) - 1; o = vec4(texelFetch(a, i, 0).xy - .5 * vec2(texelFetch(b, min(i + ivec2(1, 0), m), 0).x - texelFetch(b, max(i - ivec2(1, 0), 0), 0).x, texelFetch(b, min(i + ivec2(0, 1), m), 0).x - texelFetch(b, max(i - ivec2(0, 1), 0), 0).x), 0., 1.); }`,
  // lo que el aire se lleva: x chispa, y sombra, zw cuánto se corrió el cielo en cada lugar
  arrastra: `uniform sampler2D a, b; uniform vec2 uM; uniform vec4 uSeg; uniform vec2 uF; uniform float uD, uR; uniform vec3 uK; void main() { vec2 u = texture(b, v).xy; vec4 c = texture(a, v - u * uD / uM); c.zw = (c.zw + u * uD) * uK.z; c.zw /= max(1., length(c.zw) / 120.); c.x *= uK.x; c.y *= uK.y; vec2 p = v * uM, d = uSeg.zw - uSeg.xy; float t = clamp(dot(p - uSeg.xy, d) / max(dot(d, d), 1e-4), 0., 1.), l = length(p - uSeg.xy - d * t) / uR, e = exp(-l * l * 1.9); c.x = max(c.x, uF.x * e); c.y = max(c.y, uF.y * exp(-l * l * .42)); o = c; }` };
// ——— 5. Lo que se ve: los trazos, más gruesos y juntos donde pega el sol hasta cerrarse, y sueltos hasta volverse puntos en la orilla; y los cuadritos del aire ———
const PINTA = `${CABEZA}
uniform sampler2D uMasa, uTrama, uAire, uFondo; uniform vec2 uCentro, uMedio, uPx, uMasaPx, uTramaPx; uniform vec4 uCorte; uniform float uPaso, uDpr, uLlave, uVe, uAnima;${RUIDO}
vec4 suave(sampler2D s, vec2 u, vec2 m) { vec2 x = u * m - .5, f = fract(x), a = f * f, b = a * f, w0 = (1. - 3. * f + 3. * a - b) / 6., w1 = (4. - 6. * a + 3. * b) / 6., w3 = b / 6., g1 = 1. - w0 - w1, g0 = w0 + w1, h0 = (x - f - .5 + w1 / g0) / m, h1 = (x - f + 1.5 + w3 / g1) / m; return g0.y * (g0.x * texture(s, h0) + g1.x * texture(s, vec2(h1.x, h0.y))) + g1.y * (g0.x * texture(s, vec2(h0.x, h1.y)) + g1.x * texture(s, h1)); }
float tr(ivec2 q) { int r = 0; for (int k = 0; k < 3; k++) { int x = (q.x >> k) & 1, y = (q.y >> k) & 1; r += ((x ^ y) * 2 + y) << (2 * (2 - k)); } return (float(r) + .5) / 64.; }
void main() {
  vec2 px = v * uPx, S = uCentro + (v * 2. - 1.) * uMedio; vec4 ai = texture(uAire, v); vec2 u = v - ai.zw / uPx; vec4 m = suave(uMasa, u, uMasaPx); float T = m.y * clamp(.05 + .30 * smoothstep(.0, .5, m.z) + .60 * smoothstep(.35, 1., m.z), 0., 1.1);
  o = vec4(0.); if (uLlave > 0.) { vec3 f = texture(uFondo, uCorte.xy + v * uCorte.zw).rgb; o.a = smoothstep(.30, .12, f.r) * smoothstep(.50, .66, f.b) * smoothstep(.62, .50, f.g) * smoothstep(-.006, .002, S.y); } else o.a = 1.; float cielo = o.a * uVe * mix(.30, 1., smoothstep(20., 104., uPx.y - px.y)); o = vec4(0.); if (cielo < .004) return;
  vec4 s = vec4(0.);
  if (m.y + m.w > .004) {
    vec2 z = suave(uTrama, u, uTramaPx).xy; if (dot(ai.zw, ai.zw) > 9.) { vec2 k = 6. / uPx; float es = length(texture(uAire, v + vec2(k.x, 0.)).zw - texture(uAire, v - vec2(k.x, 0.)).zw) + length(texture(uAire, v + vec2(0., k.y)).zw - texture(uAire, v - vec2(0., k.y)).zw); z = mix(z, suave(uTrama, v, uTramaPx).xy, smoothstep(5., 13., es)); } z *= 1.45; float am = length(z), N = z.x / mix(1.15, am + .25, .45), cola = m.w * (1. - m.y), cu = clamp(m.y * (.22 + .60 * T) + cola * .15, 0., 1.), thr = 1.45 - 2.30 * cu;
    float li = clamp((N - thr) * uPaso * uDpr * .16 + .5, 0., 1.) * smoothstep(.0, .09, m.y + cola * .5);
    vec3 col = mix(vec3(.47, .69, .95), vec3(.95, .972, 1.), smoothstep(.10, .55, T)); col = mix(col, vec3(1., .925, .895), smoothstep(.72, 1., T) * .55); float al = li * clamp(.40 + .85 * T, 0., 1.);
    float velo = m.y * (.03 + .10 * m.z + .40 * pow(m.z, 5.)) * smoothstep(.1, .8, m.y) + m.w * .015; s = vec4(mix(vec3(.72, .85, 1.), vec3(1.), m.z) * velo, velo); float ro = smoothstep(.10, .55, ai.x) * uAnima * .8; al *= 1. - ro; s *= 1. - ro * .6; s = s * (1. - al) + vec4(col, 1.) * al; }
  // (junto a la barra del menú las nubes se aclaran, para que se lea)
  // por donde pasa el aire quedan cuadritos: oscuros en la orilla, claros en el cuerpo y blancos al frente; sobre una nube, ella misma se deshace en cuadritos
  if (uAnima > 0.) { float ca = 4.; ivec2 id = ivec2(floor(px / ca)); vec2 ce = (vec2(id) + .5) * ca / uPx, en = fract(px / ca); vec4 a2 = texture(uAire, ce);
    if (a2.x + a2.y > .01) { float cu = step(.125, en.x) * step(en.x, .875) * step(.125, en.y) * step(en.y, .875), b = tr(id), ro = smoothstep(.10, .55, a2.x) * uAnima; vec4 m2 = texture(uMasa, ce - a2.zw / uPx), pu = vec4(0.); float t2 = clamp(m2.y * (.25 + .7 * m2.z), 0., 1.), ch = a2.x * uAnima, cl = max(ch > .2 ? .47 + .5 * smoothstep(.2, .85, ch) : 0., ro * t2 * 1.25);
      if (a2.y * uAnima * .62 > b + .06) pu = vec4(vec3(.027, .30, .70), 1.) * .62; if (cl > b) pu = vec4(.60, .775, .965, 1.) * .80; if ((ch > .72 && b < .9) || ro * t2 > b * .55 + .40) pu = vec4(.955, .97, .99, 1.); s = s * (1. - pu.a * cu) + pu * cu; } }
  o = s * cielo;
}`;
// Una nube: dónde se apoya (x, y), cuánto mide de medio ancho (an) y de alto (al), su semilla, hacia qué lado se deshilacha y cuánto, dónde tiene el copete (pico: -1 a 1) y qué tan presente está
function bolas({ an, al, sem, pico = -.1, copos = 1, grano = 1, copa = 3.2 }) {
  let s = sem * 7919 + 13; const r = (a = 1, b = 0) => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return b + (a - b) * (s / 4294967296); }, q = an / al, B = [], pon = (x, y, R, z) => B.push([x, y, R, z]);
  // cada cúpula lleva copos medianos repartidos como semillas de girasol, y cada copo otros más chicos: así la orilla sale redonda y apretada, como coliflor
  const copo = (x, y, z, R, n, k) => { const g = r(6.28); for (let i = 0; i < n; i++) { const fr = 1 - (i + .5) / n * 1.06, hy = Math.sqrt(1 - fr * fr), a = g + i * 2.39996 + r(.5), dx = Math.cos(a) * hy, dy = Math.sin(a) * hy; if (dy < -.45) continue; const Q = R * r(.44, .26), D = R - Q * r(.86, .64), X = x + dx * D, Y = y + dy * D, Z = z + fr * D; pon(X, Y, Q, Z); if (k > 1 && Q > .05) copo(X, Y, Z, Q, 9, k - 1); } };
  const cupula = (x, top, R, z) => { const y = Math.max(top - R, R * .35); pon(x, y, R, z); copo(x, y, z, R, 20, 2); for (let b = y - R * .8, Q = R; b > -.02; b -= Q * .9) { Q *= r(1.08, .92); pon(x + r(.16, -.16) * R, b, Q, z - .04); copo(x, b, z - .04, Q, 11, 2); } };
  // varias hileras: la de atrás hace la silueta, con el copete; las de adelante, más bajas, le dan cuerpo
  const cima = x => Math.sqrt(Math.max(0, 1 - Math.abs(x / (q * 1.02)) ** copa)), x0 = pico * q * .7, hilera = (alto, R0, z, corre, orilla) => { const pone = (x, k) => { const c = cima(x), t = alto * c * (k ? r(1, .80) : 1), R = Math.max(.07, R0 * (.45 + .55 * c) * (k ? r(1.1, .82) : 1)); cupula(x, Math.max(t, R * 1.15), R, z + r(.05, -.05)); return R; }; const c0 = x0 + corre; let R = pone(c0, 0); for (const l of [-1, 1]) { let x = c0, a = R; for (let i = 1; i < 14; i++) { const e = R0 * (.45 + .55 * cima(x + l * a)); x += l * (a + e) * r(.76, .58); if (Math.abs(x) > q * orilla) break; a = pone(x, i); } } };
  const g = grano, h = (a, R, z, o) => hilera(a, Math.min(R, q * R * .85) * g, z, a < 1 ? r(.2, -.2) : 0, o); h(1, .47, 0, 1); if (g < .9) h(.80, .38, .16, .92); h(.60, .30, .28, .86); if (g < .9) h(.44, .25, .38, .82); h(.30, .20, .46, .78);
  return { B: copos < 1 ? B.filter(() => r() < copos) : B, q };
}
const quien = g => { const r = g.getParameter(g.RENDERER); return /webkit/i.test(r) ? g.getParameter(g.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ?? g.RENDERER) : r; };   // sin tarjeta de video iría a tirones: mejor las nubes en foto
export function cielo(lienzo, { nubes, quieta = false, fino = true }) {
  let nueva = true; new ResizeObserver(() => { nueva = true; }).observe(lienzo);
  const gl = lienzo.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true }); if (!gl || /swiftshader|llvmpipe|software|basic render/i.test(quien(gl))) return null; const suma = () => gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"); if (!suma()) return null;
  const aire_ = fino && !quieta; let junto = null, P = null, pend = null, ids = null, molde = null;
  const hace = (t, c) => { const s = gl.createShader(t); gl.shaderSource(s, c); gl.compileShader(s); return s; }, pide = (f, w = V) => { const p = gl.createProgram(), b = hace(gl.FRAGMENT_SHADER, f); gl.attachShader(p, hace(gl.VERTEX_SHADER, w)); gl.attachShader(p, b); gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p); return { p, b }; };
  // los programas se piden todos juntos y se revisan después, para no detener la página mientras se preparan
  function monta() { suma(); junto = gl.getExtension("KHR_parallel_shader_compile"); P = null; pend = { bola: pide(RELIEVE, BOLA), talla: pide(TALLA), masa: pide(MASA), trama: pide(TRAMA), pinta: pide(PINTA) }; if (aire_) for (const k in PASO) pend[k] = pide(CABEZA + PASO[k]); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.disable(gl.BLEND); }
  function listo(ya = false) {
    if (P) return true; if (!pend) return false; if (!ya && junto) for (const k in pend) if (!gl.getProgramParameter(pend[k].p, junto.COMPLETION_STATUS_KHR)) return false; const q = {};
    for (const k in pend) { const { p, b } = pend[k]; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn("cielo:", k, gl.getShaderInfoLog(b) || gl.getProgramInfoLog(p)); pend = null; return false; } const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const c = gl.getActiveUniform(p, i).name.replace("[0]", ""); u[c] = gl.getUniformLocation(p, c); } q[k] = { p, u }; } P = q; pend = null; funde(); return true; }
  monta();
  const tela = (w, h, fi = gl.LINEAR) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); pone(fi); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f, w, h }; }, pone = fi => { for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, fi], [gl.TEXTURE_MAG_FILTER, fi], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); }, borra = x => { if (x) for (const q of Array.isArray(x) ? x : [x]) { gl.deleteTexture(q.t); gl.deleteFramebuffer(q.f); } };
  let AN = 960, AL = 540, datos = [], W = 0, H = 0, dpr = 1, tope = Math.min(2, devicePixelRatio || 1), paso = 4.1, mas, tra, vel, pre, div, air, fondo = null, vivo = 0, nace = null, seg = null, ult = null, perdido = false, ciega = false, ligera = false;
  const usa = (k, d) => { const q = P[k]; gl.useProgram(q.p); gl.bindFramebuffer(gl.FRAMEBUFFER, d ? d.f : null); gl.viewport(0, 0, d ? d.w : lienzo.width, d ? d.h : lienzo.height); return q.u; }, pega = (n, t, u) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, n); }, ya = () => gl.drawArrays(gl.TRIANGLES, 0, 3);
  // el relieve de cada nube se talla una vez, al empezar
  function funde() {
    [AN, AL] = lienzo.clientWidth < 700 ? [640, 360] : [960, 540];
    datos = nubes.slice(0, 8).map(n => ({ n, ...bolas(n) })); const todas = datos.flatMap(d => d.B), al = Math.ceil(todas.length / 128), F = new Float32Array(128 * al * 4); todas.forEach((b, i) => F.set(b, i * 4)); if (ids) gl.deleteTexture(ids); ids = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ids); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 128, al, 0, gl.RGBA, gl.FLOAT, F); pone(gl.NEAREST);
    borra(molde); const al2 = AL * Math.ceil(datos.length / 2), cru = tela(AN * 2, al2); molde = tela(AN * 2, al2); let u = usa("bola", cru), i = 0; gl.clearColor(0, -1, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.clearColor(0, 0, 0, 0); pega(0, ids, u.uBolas); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); datos.forEach((d, k) => { gl.viewport((k & 1) * AN, (k >> 1) * AL, AN, AL); gl.uniform4f(u.uCajon, -d.q * 1.25, -.35, d.q * 1.25, 1.45); gl.uniform1i(u.uDe, i); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, d.B.length); i += d.B.length; }); gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND);
    u = usa("talla", molde); pega(0, cru.t, u.a); gl.uniform3f(u.uSol, -.62, .62, .50); datos.forEach((d, k) => { const X = k & 1, Y = k >> 1, m = Math.ceil(datos.length / 2); gl.viewport(X * AN, Y * AL, AN, AL); gl.uniform4f(u.uTeja, X / 2, Y / m, .5, 1 / m); gl.uniform2f(u.uE, d.q * 2.5, 1.8); ya(); }); borra(cru); }
  function mide() {
    if (!nueva && W) return true; const w = lienzo.clientWidth, h = lienzo.clientHeight; if (!w || !h) return false; nueva = false; const a = Math.round(w * tope), b = Math.round(h * tope); if (w === W && h === H && a === lienzo.width && b === lienzo.height) return true; W = w; H = h; dpr = tope; lienzo.width = a; lienzo.height = b; borra(mas); borra(tra); mas = tela(Math.ceil(w / 2), Math.ceil(h / 2)); paso = w < 700 ? 3 : 4.1; const f = (w < 700 ? 1.5 : 1) * (ligera ? .75 : 1); tra = tela(Math.ceil(w * f), Math.ceil(h * f));
    [vel, pre, div, air].forEach(borra); vel = pre = div = null; if (aire_) { const s = [Math.ceil(w / 11), Math.ceil(h / 11)]; vel = [tela(...s), tela(...s)]; pre = [tela(...s), tela(...s)]; div = tela(...s); air = [tela(Math.ceil(w / 4), Math.ceil(h / 4)), tela(Math.ceil(w / 4), Math.ceil(h / 4))]; } else air = [tela(2, 2)]; return true; }
  const cruza = a => a.reverse();
  function aire(dt) {
    const d = Math.min(dt, 34) / 1000, M = [W, H]; let u, f = [0, 0], s = seg || [0, 0, 0, 0], r = 0; if (seg) { const q = Math.max(seg[4], 4) / 1000, x = (s[2] - s[0]) / q, y = (s[3] - s[1]) / q, l = Math.hypot(x, y); r = Math.min(1, l / 620); const k = Math.min(1, 1300 / Math.max(l, 1)); f = [x * k * .078, y * k * .078]; vivo = 4200; } seg = null;
    if (r > 0) { u = usa("chorro", vel[1]); pega(0, vel[0].t, u.a); gl.uniform4f(u.uSeg, s[0], s[1], s[2], s[3]); gl.uniform2f(u.uF, ...f); gl.uniform2f(u.uM, ...M); gl.uniform1f(u.uR, 44); ya(); cruza(vel); }
    u = usa("giro", div); pega(0, vel[0].t, u.a); ya(); u = usa("enrosca", vel[1]); pega(0, vel[0].t, u.a); pega(1, div.t, u.b); gl.uniform1f(u.uD, d); gl.uniform1f(u.uK, 14); ya(); cruza(vel);
    u = usa("junta", div); pega(0, vel[0].t, u.a); ya(); u = usa("aprieta", pre[1]); for (let i = 0; i < 14; i++) { gl.bindFramebuffer(gl.FRAMEBUFFER, pre[1].f); pega(0, pre[0].t, u.a); pega(1, div.t, u.b); ya(); cruza(pre); }
    u = usa("suelta", vel[1]); pega(0, vel[0].t, u.a); pega(1, pre[0].t, u.b); ya(); cruza(vel);
    u = usa("lleva", vel[1]); pega(0, vel[0].t, u.a); gl.uniform2f(u.uM, ...M); gl.uniform1f(u.uD, d); gl.uniform1f(u.uK, Math.exp(-d * 1.7)); ya(); cruza(vel);
    u = usa("arrastra", air[1]); pega(0, air[0].t, u.a); pega(1, vel[0].t, u.b); gl.uniform2f(u.uM, ...M); gl.uniform4f(u.uSeg, s[0], s[1], s[2], s[3]); gl.uniform2f(u.uF, r, r * .9); gl.uniform1f(u.uD, d); gl.uniform1f(u.uR, 40); gl.uniform3f(u.uK, Math.exp(-d * 2.9), Math.exp(-d * 1.7), Math.exp(-d * 2.5)); ya(); cruza(air);
    vivo -= dt;
  }
  lienzo.addEventListener("webglcontextlost", e => { e.preventDefault(); perdido = true; P = null; }); lienzo.addEventListener("webglcontextrestored", () => { perdido = false; W = 0; fondo = ids = molde = null; mas = tra = vel = pre = div = air = null; monta(); });
  return {
    listo, get roto() { return ciega || (!P && !pend && !perdido); }, get vivo() { return vivo > 0 || !!seg; }, get nacio() { return nace ?? 1e9; }, nubes(n) { nubes = n; if (P) funde(); }, baja() { if (tope > 1) tope = Math.max(1, tope - .5); else if (ligera) return 0; else { ligera = true; tope = .8; } W = 0; return tope; },
    cursor(x, y, t) { if (!aire_) return; if (ult && t - ult[2] < 120) { seg = seg ? [seg[0], seg[1], x, H - y, seg[4] + t - ult[2]] : [ult[0], ult[1], x, H - y, t - ult[2]]; } ult = [x, H - y, t]; }, sale() { ult = null; },
    // vista: {abre: media apertura a lo ancho (rad), sube, gira}; fuente: la foto o la película, con el recorte que se ve [x, y, ancho, alto] (0 a 1, desde abajo); hecha: las nubes ya formadas, sin verlas nacer
    pinta(t, dt, vista, fuente, recorte, ve = 1, nuevo = true, hecha = false) {
      if (perdido || gl.isContextLost() || !listo() || !mide()) return false; nace ??= hecha ? t - 9e3 : t; const T = quieta ? 0 : t / 1000, brota = quieta ? 1 : Math.min(1, (t - nace) / 2600), e = 1 - (1 - brota) ** 3;
      const mx = vista.abre, rad = 2 * mx / W, my = Math.atan(Math.tan(mx) * H / W), cx = vista.gira, cy = vista.sube;
      if (aire_ && (vivo > 0 || seg)) aire(dt);
      let u = usa("masa", mas); pega(0, molde.t, u.uMolde); gl.uniform1f(u.uFilas, Math.ceil(datos.length / 2)); gl.uniform2f(u.uTeja, AN, AL); gl.uniform2f(u.uCentro, cx, cy); gl.uniform2f(u.uMedio, mx, my); gl.uniform1f(u.uT, T); gl.uniform1f(u.uBrota, e); const C = [], K = []; for (const { n, q } of datos) { C.push(n.x + (quieta ? 0 : .035 * Math.sin(T * .021 * (n.ritmo || 1) + n.sem)), n.y, q, n.al); K.push(n.sem, n.lado || 1, n.cola ?? 1, n.esta ?? 1); } while (C.length < 32) { C.push(0, 0, 0, 1); K.push(0, 0, 0, 0); } gl.uniform4fv(u.uCaja, C); gl.uniform4fv(u.uTipo, K); gl.uniform1i(u.uCuantas, datos.length); ya(); u = usa("trama", tra); pega(0, mas.t, u.a); gl.uniform2f(u.uCentro, cx, cy); gl.uniform2f(u.uMedio, mx, my); gl.uniform1f(u.uRad, rad); gl.uniform1f(u.uPaso, paso); gl.uniform1f(u.uT, T); ya();
      if (fuente && (nuevo || !fondo)) { gl.activeTexture(gl.TEXTURE0); if (!fondo) { fondo = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, fondo); pone(gl.LINEAR); } gl.bindTexture(gl.TEXTURE_2D, fondo); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fuente); } catch (x) { ciega = x.name === "SecurityError"; } gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); }
      u = usa("pinta", null); pega(0, mas.t, u.uMasa); pega(1, air[0].t, u.uAire); if (fondo) pega(2, fondo, u.uFondo); gl.uniform2f(u.uCentro, cx, cy); gl.uniform2f(u.uMedio, mx, my); gl.uniform2f(u.uPx, W, H); gl.uniform2f(u.uMasaPx, mas.w, mas.h); gl.uniform4f(u.uCorte, ...(recorte || [0, 0, 1, 1])); pega(3, tra.t, u.uTrama); gl.uniform2f(u.uTramaPx, tra.w, tra.h); gl.uniform1f(u.uPaso, paso); gl.uniform1f(u.uDpr, dpr); gl.uniform1f(u.uLlave, fondo ? 1 : 0); gl.uniform1f(u.uVe, ve); gl.uniform1f(u.uAnima, aire_ ? 1 : 0); ya(); return true;
    } };
}
