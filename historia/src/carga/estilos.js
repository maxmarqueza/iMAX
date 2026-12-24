// Dos maneras de dibujar la nave con sus mismos colores; el cielo, las nubes y el pasto no cambian:
//   puntos: toda la nave en puntos muy finos, en retícula; entre uno y otro se asoma el azul, y nada se ve macizo
//   grabado: ilustración arquitectónica, como un grabado iluminado a mano: colores planos, contornos finos y sombras de rayas que siguen la perspectiva
// Qué es cada punto de la imagen y hacia dónde mira viene en -t.webp; el color plano y las sombras del grabado, en -g y -s (tools/traza-natural.mjs)
const cambia = (s, ...l) => { for (const [a, b] of l) { if (!s.includes(a)) throw new Error("estilos: ya no está «" + a.slice(0, 50) + "»"); s = s.replace(a, () => b); } return s; };
// est: lo que mide el estilo (ver medidas) · liso: 1 mientras se reparten los puntos blancos de la entrada, que se calculan con la nave sin estilo
const COMUN = "uniform vec4 est; uniform float liso;\n", PANT = "uniform vec4 pant;\n";
const LEE = `
uniform sampler2D iT; int clase(vec2 q){ return int(texelFetch(iT, ivec2(q * vec2(textureSize(iT, 0))), 0).r * 255.0 / 16.0 + .5); }
// el logotipo, siempre en su color oficial: marino en la fachada y blanco en el muro (que está a la izquierda). Alrededor queda un filo limpio
bool esLogo(vec2 q){ vec2 t = 1.6 / vec2(textureSize(iT, 0)); return clase(q) == 10 || clase(q + vec2(t.x, 0.0)) == 10 || clase(q - vec2(t.x, 0.0)) == 10 || clase(q + vec2(0.0, t.y)) == 10 || clase(q - vec2(0.0, t.y)) == 10; }
vec3 logo(vec3 C, vec2 q){ return q.x < .3 ? C : mix(vec3(.047, .133, .286), C, clamp((dot(C, vec3(.30, .59, .11)) - .36) / .44, 0.0, 1.0)); }
// cuánto de este punto es de la nave: x, con lo que ya va de la estructura; y, solo lo terminado
vec2 deNave(vec2 q){ float n = smoothstep(.25, .75, texture(iT, q).b) * (1.0 - liso); if (av.y >= 1.3) return vec2(n); vec2 e = etapa(q); return n * vec2(max(e.y, e.x * smoothstep(.08, .20, distance(textureLod(iE, q, 0.0).rgb, textureLod(iV, q, 0.0).rgb))), e.y); }
`, FIN = "c = vec4(min(f.rgb * campo(cp.xy + ry.xy * dd, pasto), vec3(f.a)), f.a);";
// En celular la nave se ve más chica: ahí todo va más fino
// ---- puntos. est: separación (px reales), punto más chico y más grande (parte de la separación)
const PUNTOS = COMUN + `
float luzDe(vec3 c){ return dot(c, vec3(.30, .59, .11)); }
float punto(float L){ vec2 g = vec2(gl_FragCoord.x, pant.y - gl_FragCoord.y), r = mod(g, est.x) - est.x * .5; return clamp(mix(est.y, est.z, smoothstep(.05, .85, L)) * est.x - length(r) + .5, 0.0, 1.0); }
// el color del punto, un poco más claro y más vivo, para que de lejos, ya mezclado con el azul, la pieza se vea de su mismo color; y el velo de lo oscuro, que si no se perdería en el azul
vec3 delPunto(vec3 C, float L){ return clamp((L + (C - L) * 1.32) * mix(1.75, 1.05, smoothstep(0.0, .7, L)) + .04 * (1.0 - L), 0.0, 1.0); }
float velo(float L){ return mix(.72, 0.0, smoothstep(.05, .50, L)); }
vec4 enPuntos(vec3 C, float a){ float L = luzDe(C), on = punto(L), v = velo(L); return vec4(mix(C * .85 * v, delPunto(C, L), on), mix(v, 1.0, on)) * a; }
`, SOBRE = "uniform vec3 fondo;\nvec3 sobre(vec3 C, float mas){ float L = luzDe(C); return mix(mix(fondo, C * .85, max(velo(L), mas)), delPunto(C, L), punto(L)); }\n";
// el logotipo de las cajas va liso: ni puntos ni rayas
const LOGO = "#define ESLOGO (cl == 0.0 && al < .02 && al > .013)\n";
// ---- grabado. est: separación de las rayas (px reales), fuerza del sombreado, cuánto oscurece la tinta, cuánto tiembla la mano (px css)
const RAYAS = `
// una familia de rayas: s, en qué raya va; g, cuánto avanza s por punto de pantalla; k, qué parte cubren. Donde la perspectiva las junta, se quita una de cada dos sin que se note
float una(float d, float w, float g){ float W = max(w, g); return clamp((W * .5 - d) / g + .5, 0.0, 1.0) * min(1.0, w / g); }
float rayas(float s, float g, float k){ if (k < .004) return 0.0; g = max(g, 1e-7); float n = -log2(g * est.x), n0 = floor(n), f = smoothstep(.15, .85, n - n0), e = exp2(n0 + 1.0), u = s * e, G = g * e, par = abs(fract(u * .5 + .5) - .5) * 2.0, non = abs(fract(u * .5) - .5) * 2.0; return max(una(par, min(k * (2.0 - f), 1.9), G), una(non, k * f, G)); }
// la tinta de cada pieza es su mismo color, mucho más oscuro
vec3 tintaDe(vec3 P){ return mix(P * est.z, vec3(.09, .12, .18), .25); }
`;
const GRABADO = COMUN + RAYAS + `
uniform sampler2D iS; uniform vec4 fuga; uniform float uno;          // fuga: hacia dónde se van, en la imagen, las líneas del frente y las del costado, y cuánto sube la fuga de una diagonal a 45° en cada uno · uno: un punto de pantalla, en anchos de imagen
// cuánto le toca a cada familia: primero una; en lo más oscuro se cruzan dos y tres
vec3 reparte(float D){ float a = min(D, .40), r = 1.0 - (1.0 - D) / .60, b = clamp(r, 0.0, .38), c = clamp(1.0 - (1.0 - r) / (1.0 - b), 0.0, .40); return vec3(a, b, c); }
float haz(vec2 v, vec2 p, float k){ vec2 d = p - v; float s = d.y / d.x; return rayas(s * 64.0, length(vec2(s, 1.0) / d.x) * 64.0 * uno, k); }
float recta(vec2 px, vec2 n, float k){ return rayas(dot(px, n) / 64.0, 1.0 / 64.0, k); }
float tinta(int k, vec2 p, vec2 px, float D){
  if (k == 12) return D * .55; vec3 r = reparte(D); float h = lente.w * .5 + lente.z, a, b, c; vec2 X = vec2(fuga.x, h), Y = vec2(fuga.y, h);          // 12: los cantos delgados (columnas, astas, remates) van en tono parejo
  if (k == 1 || k == 5) { a = recta(px, vec2(1.0, 0.0), r.x); b = haz(X - vec2(0.0, fuga.z * .75), p, r.y); c = haz(X + vec2(0.0, fuga.z * .55), p, r.z); }
  else if (k == 6) { a = haz(X - vec2(0.0, fuga.z * .9), p, r.x); b = recta(px, vec2(1.0, 0.0), r.y); c = haz(X, p, r.z); }
  else if (k == 2 || k == 7) { a = haz(Y, p, r.x); b = haz(Y + vec2(0.0, fuga.w * .60), p, r.y); c = recta(px, vec2(1.0, 0.0), r.z); }
  else if (k == 3 || k == 8 || k == 9) { a = haz(X, p, r.x); b = haz(vec2(mix(fuga.x, 6.0, .4), h), p, r.y); c = haz(Y, p, r.z); }
  else { a = recta(px, vec2(.52, .854), r.x); b = recta(px, vec2(.94, .34), r.y); c = recta(px, vec2(-.5, .866), r.z); }
  return 1.0 - (1.0 - a) * (1.0 - b) * (1.0 - c);
}
`;
// los tráileres y la gente, igual: color plano, rayas que van pegadas a la lámina (no a la pantalla) y sombra rayada en el piso
const PLANO = "vec3 W = solC * s + (cieC * hemi + solC * vec3(.075, .068, .058) * (1.0 - n.z)) * ao, P = cl == 1.0 ? revela(L * 1.6) : revela(B * vec3(2.45, 2.36, 2.25)), a = abs(vq), w = fwidth(vl); float D = clamp((1.75 - dot(W, vec3(.3333))) / 1.45, 0.0, 1.0) * .60 * est.y, k1, t; bool la = a.x > a.y && a.x > a.z, ar = a.z > a.y; k1 = min(D * (la ? .60 : 1.0), .42); float k2 = clamp(1.0 - (1.0 - D) / (la ? .40 : .54), 0.0, .40); t = 1.0 - (1.0 - rayas(la ? vl.z : vl.x, la ? w.z : w.x, k1)) * (1.0 - rayas(la ? (vl.y + vl.z) * .7 : ar ? vl.y : vl.z, la ? length(w.yz) * .7 : ar ? w.y : w.z, k2)); t = 1.0 - (1.0 - t) * (1.0 - cos1 * .62); if (ejes.x < -90.0) t = D * .5; if (ESLOGO) { P = vec3(.047, .133, .286); t = 0.0; }";
export const ESTILO = {
  puntos: { redondos: true, medidas: (d, W) => [Math.max(3, Math.round((W < 700 ? 1.67 : 2.5) * d)), .34, .49, 0],
    nave: (f) => cambia(f, ["void main(){", PUNTOS + LEE + "void main(){"], [FIN, FIN + " vec2 nv = deNave(q); if (nv.x > 0.0 && c.a > 0.0) { vec4 z = c; vec3 C = z.rgb / z.a; c = mix(z, enPuntos(C, z.a), nv.x); if (esLogo(q)) c = mix(c, vec4(logo(C, q) * z.a, z.a), nv.y); }"]),          // 10: el logotipo se queda entero, en su color
    pieza: (f) => LOGO + PANT + PUNTOS + SOBRE + cambia(f, ["c = vec4(revela(L), 1.0) * ver;", "vec3 C = revela(L); c = vec4(liso > .5 || ESLOGO ? C : sobre(C, 0.0), 1.0) * ver;"]),
    tela: (f) => PANT + PUNTOS + SOBRE + cambia(f, ["c = vec4(mix(ban * (.86 + .55 * l),", "vec3 T = ban * (.86 + .55 * l); c = vec4(mix(liso > .5 ? T : sobre(T, .86),"]) },
  grabado: { foto: "-g", sombra: "-s", lineas: true, medidas: (d, W) => (W < 700 ? [1.9 * d, .86, .34, 1.2] : [2.2 * d, 1, .30, 1.6]),
    nave: (f) => cambia(f, ["void main(){", GRABADO + LEE + "void main(){"], [FIN, FIN + ` float nv = deNave(q).y; if (nv > 0.0 && c.a > 0.0) {
    int k = clase(q); vec3 P = c.rgb / c.a; vec2 px = vec2(gl_FragCoord.x, pant.y - gl_FragCoord.y), s = px / pant.z, tm = (vec2(ruido2(s * .035), ruido2(s * .035 + 31.0)) - .5) * est.w * pant.z; float D = textureLod(iS, q, 0.0).r * est.y * (.86 + .28 * ruido2(s * vec2(.05, .08)));
    c.rgb = mix(c.rgb, (k == 10 ? logo(P, q) : mix(P, tintaDe(P), tinta(k, vec2(q.x, q.y * lente.w) + tm * uno, px + tm, min(D, .92)) * (k == 6 || k == 7 ? .66 : 1.0))) * c.a, nv); }`]),
    vsPieza: (f) => cambia(f, ["out vec3 vt;", "out vec3 vt, vq;"], ["vl = a.xyz * es;", "vl = a.xyz * es; vq = n.xyz;"]),
    pieza: (f) => LOGO + COMUN + RAYAS + cambia(f, ["in vec3 vt;", "in vec3 vt, vq;"], ["float s = max(0.0, dot(n, sol));", "vec3 B = b; float s = max(0.0, dot(n, sol));"], ["{ float y = vl.y - .375, w = fwidth(y) * 1.3 + 1e-4, d = y - .6 * floor(y / .6 + .5); b *=", "{ float y = vl.y - .375, w = fwidth(y) * 1.3 + 1e-4, d = y - .6 * floor(y / .6 + .5); cos1 = raya(d, .5 * w, w); b *="], ["vec3 n = normalize(vn),", "float cos1 = 0.0; vec3 n = normalize(vn),"], ["c = vec4(revela(L), 1.0) * ver;", PLANO + " c = vec4(mix(P, tintaDe(P), liso > .5 ? D * .5 : t), 1.0) * ver;"]),
    tela: (f) => COMUN + RAYAS + cambia(f, ["c = vec4(mix(ban * (.86 + .55 * l),", "vec3 T = ban * 1.25; vec2 w = fwidth(vu), o = min(vu, 1.0 - vu) / w; float r = rayas(vu.x * 2.0, w.x * 2.0, clamp((.72 - l) * 1.1, 0.0, .42)); r = max(r, 1.0 - smoothstep(.9, 1.9, min(o.x, o.y))); if (liso < .5) T = mix(T, vec3(.045, .06, .11), r); c = vec4(mix(T,"]),
    piso: (f) => COMUN + RAYAS + cambia(f, ["c = vec4(mix(somb * .92, vec3(1.0), f), 1.0);", "float q = 1.0 - f, r = liso > .5 ? q * .55 : 1.0 - (1.0 - rayas(vp.y, fwidth(vp.y), q * .46)) * (1.0 - rayas(vp.x * .7 + vp.y * .7, fwidth(vp.x * .7 + vp.y * .7), q * .20)); c = vec4(mix(vec3(1.0), vec3(.30, .33, .40), r) * mix(1.0, .94, q), 1.0);"]),
    vsTirada: (f) => cambia(f, ["uniform vec3 sol;", "uniform vec3 sol; out vec2 vs;"], ["gl_Position = VP * vec4(p.xy, .02, 1.0);", "vs = p.xy; gl_Position = VP * vec4(p.xy, .02, 1.0);"]),
    tirada: (f) => COMUN + RAYAS + "in vec2 vs;\n" + cambia(f, ["c = vec4(mix(vec3(1.0), somb, ver * .9), 1.0);", "c = vec4(mix(vec3(1.0), vec3(.30, .33, .40), liso > .5 ? ver * .5 : max(ver * .22, rayas(vs.y, fwidth(vs.y), ver * .55))), 1.0);"]) },
};
// ---- el contorno de cada pieza de la nave, en línea fina (tools/plano-entrada.mjs). Solo donde hay nave: lo que tapan los árboles no se dibuja
export const vsContorno = `
layout(location=0) in vec4 a; layout(location=1) in vec3 b; uniform vec4 pant, lugar; uniform float al; uniform vec2 av; uniform sampler2D iF; out float vl, va, vw; out vec2 vs, vq; out vec3 vc;
void main(){
  vec2 A = lugar.xy + a.xy * lugar.z, d = a.zw * lugar.z, m = a.xy + a.zw * .5; float l = length(d); d = l > .01 ? d / l : vec2(1.0, 0.0); vec4 f = textureLod(iF, vec2(m.x, m.y / al), 2.0); vc = mix(f.rgb / max(f.a, .02) * .24, vec3(.075, .105, .17), .55);
  vw = mix(.50, .95, b.z) * (pant.x / pant.z < 700.0 ? .84 : 1.0); va = b.y < .01 ? 0.0 : mix(pant.x / pant.z < 700.0 ? .16 : .34, 1.0, b.z) * smoothstep(0.0, .11, av.y - b.y); vl = l; vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1) * 2.0 - 1.0); vs = vec2(mix(-1.0 / pant.z, l + 1.0 / pant.z, q.x), q.y * (vw * .5 + 1.0 / pant.z));
  vec2 p = A + d * vs.x + vec2(-d.y, d.x) * vs.y; vq = (p - lugar.xy) / lugar.z; vq.y /= al; gl_Position = va > 0.0 ? vec4(p.x / pant.x * pant.z * 2.0 - 1.0, 1.0 - p.y / pant.y * pant.z * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;
export const fsContorno = `
in float vl, va, vw; in vec2 vs, vq; in vec3 vc; uniform vec4 pant; uniform sampler2D iT; out vec4 c;
float nave(vec2 d){ return texture(iT, vq + d / vec2(textureSize(iT, 0))).b; }
void main(){ float w = max(vw * pant.z, 1.0), k = clamp(w * .5 - abs(vs.y) * pant.z + .5, 0.0, 1.0) * min(1.0, vw * pant.z) * clamp(vs.x * pant.z + 1.0, 0.0, 1.0) * clamp((vl - vs.x) * pant.z + 1.0, 0.0, 1.0), n = max(max(nave(vec2(0.0)), max(nave(vec2(3.0, 0.0)), nave(vec2(-3.0, 0.0)))), max(nave(vec2(0.0, 3.0)), nave(vec2(0.0, -3.0)))); c = vec4(vc, 1.0) * k * va * smoothstep(.2, .7, n); }`;
// ---- el contorno de lo que se mueve (tools/trazos-natural.mjs): cada arista se dibuja si es canto o si en ese momento queda en la orilla de la figura
export const vsTrazo = `
layout(location=0) in vec4 a; layout(location=1) in vec4 b; layout(location=2) in vec4 n0; layout(location=3) in vec4 n1; uniform mat4 M, H[7], V; uniform float es, ver; uniform vec3 cp; uniform vec4 pant; uniform vec2 pluma; out vec3 vs; out vec2 va;
void main(){
  mat4 m = M * H[int(a.w + .5)]; vec3 A = (m * vec4(a.xyz * es, 1.0)).xyz, B = (m * vec4(b.xyz * es, 1.0)).xyz, o = cp - A; float f0 = dot(mat3(m) * n0.xyz, o), f1 = dot(mat3(m) * n1.xyz, o); bool orilla = f0 * f1 < 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vs = vec3(0.0); va = vec2(0.0);
  if (!orilla && (n0.w < .5 || max(f0, f1) <= 0.0)) return; A += normalize(cp - A) * .07; B += normalize(cp - B) * .07; vec4 P = V * vec4(A, 1.0), Q = V * vec4(B, 1.0); vec2 p = P.xy / P.w * .5 * pant.xy, q = Q.xy / Q.w * .5 * pant.xy, d = q - p; float l = length(d); if (l < .6) return; d /= l;
  float w = max((orilla ? pluma.x : pluma.y) * pant.z, 1.0), R = w * .5 + 1.0; vec2 u = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1) * 2.0 - 1.0), z = mix(p, q, u.x) + d * (u.x * 2.0 - 1.0) + vec2(-d.y, d.x) * u.y * R; vec4 T = mix(P, Q, u.x);
  gl_Position = vec4(z / (.5 * pant.xy) * T.w, T.z, T.w); vs = vec3(u.y * R, u.x * (l + 2.0) - 1.0, l); va = vec2(ver * (orilla ? 1.0 : n1.w * .92), w);
}`;
export const fsTrazo = "in vec3 vs; in vec2 va; out vec4 c; void main(){ float k = clamp(va.y * .5 - abs(vs.x) + .5, 0.0, 1.0) * clamp(vs.y + 1.0, 0.0, 1.0) * clamp(vs.z - vs.y + 1.0, 0.0, 1.0) * va.x; c = vec4(vec3(.075, .10, .16), 1.0) * k; }";
// lee el archivo de líneas de la nave (columnas de bytes) → { n, a, b }
export function leeLineas(b) {
  const d = new Uint8Array(b), n = new DataView(b).getUint32(0, true), a = new Float32Array(n * 4), z = new Uint8Array(n * 3), q = (c, i) => { const v = d[4 + n * 2 * c + i] | d[4 + n * (2 * c + 1) + i] << 8; return v > 32767 ? v - 65536 : v; }; let x = 0, y = 0;
  for (let i = 0; i < n; i++) { x += q(0, i); y += q(1, i); a.set([x / 8192, y / 8192, q(2, i) / 8192, q(3, i) / 8192], i * 4); z.set([d[4 + n * 8 + i], d[4 + n * 9 + i], d[4 + n * 10 + i]], i * 3); } return { n, a, b: z };
}
