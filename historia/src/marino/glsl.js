// Dibujo de la nave en partículas azul marino. El cielo, las nubes y el jardín son los de la portada (natural/glsl.js); la nave, el patio y lo que se mueve se dibujan con una sola tinta (tin) sobre papel (pap): partículas muy finas, cada una en su lugar (tools/particulas-marino.mjs), y contornos delgados
import { CAMARA, LUZ, COMUN, ETAPA, vsPlana, vsSolo, fsNada, vsTela, fsCielo, fsNave, LUCES, vsPieza, fsPieza } from "../natural/glsl.js"; import { vsTrazo } from "../carga/estilos.js";
export { CAMARA, LUZ, LUCES, COMUN, ETAPA, vsPlana, vsSolo, fsNada, vsTela, vsTrazo, fsCielo };
const cambia = (s, ...l) => { for (const [a, b] of l) { if (!s.includes(a)) throw new Error("marino: ya no está «" + a.slice(0, 50) + "»"); s = s.replace(a, () => b); } return s; };
const TINTA = "uniform vec3 tin, pap;\n";
// ---- el paisaje a color, tal cual (también el camino de atrás y lo que apenas se asoma entre las hojas); solo la nave queda en papel, lista para sus partículas. liso: 1 mientras se reparten los puntos blancos de la entrada, que se calculan con la nave a color · afina: de la imagen anterior (iA) a la más nítida, poco a poco
const FIN = "c = vec4(min(f.rgb * campo(cp.xy + ry.xy * dd, pasto), vec3(f.a)), f.a);";
export const fsPaisaje = cambia(TINTA + "uniform sampler2D iT, iA; uniform float liso, afina;\n" + fsNave, ["vec4 f = textureGrad(iF, q, gx, gy);", "vec4 f = textureGrad(iF, q, gx, gy); if (afina < 1.0) f = mix(textureGrad(iA, q, gx, gy), f, afina);"], [FIN, FIN + ` vec2 tn = vec2(textureSize(iT, 0)), pg = cp.xy + ry.xy * dd; bool lejos = pg.x < 9.5 && pg.y > 12.0; float nv = 0.0;
  for (int i = 0; i < 5; i++) { vec4 s = texelFetch(iT, ivec2(clamp(q * tn + 1.2 * vec2[](vec2(0.0), vec2(1.0), vec2(-1.0), vec2(1.0, -1.0), vec2(-1.0, 1.0))[i], vec2(0.0), tn - 1.0)), 0); nv += s.b * (lejos && int(s.r * 255.0 / 16.0 + .5) == 8 ? 0.0 : .2); }
  c = mix(c, vec4(pap, 1.0), smoothstep(.30, .70, nv) * (1.0 - liso));`]);
// ---- las partículas
const GRANO = TINTA + `
uniform vec4 pant, lugar; out vec2 vg;
float az(uint n){ n = (n ^ 61u) ^ (n >> 16); n *= 9u; n ^= n >> 4; n *= 0x27d4eb2du; n ^= n >> 15; return float(n >> 8) / 16777216.0; }
void pinta(vec2 p, float R){ if (R < .06) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; vg = vec2(0.0); return; } gl_Position = vec4(p / pant.xy * pant.z * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0); gl_PointSize = 2.0 * max(R, .5) + 2.0; vg = vec2(max(R, .5), min(1.0, R * R * 4.0)); }
`;
export const fsGrano = TINTA + "in vec2 vg; out vec4 c; void main(){ float r = length(gl_PointCoord - .5) * (2.0 * vg.x + 2.0); c = vec4(tin, 1.0) * (clamp(vg.x - r + .5, 0.0, 1.0) * vg.y); }";
const OLA = fsNave.slice(fsNave.indexOf("float ola(vec2 p"), fsNave.indexOf("void main(){"));
// las quietas. juego: ancho del dibujo para el que se repartieron (px) · en el espejo de agua se mueven un poco con el oleaje
export const vsGrano = GRANO + "layout(location=0) in vec2 a; layout(location=1) in float ra; uniform vec4 juego, espejo; uniform float reloj;\n" + OLA + `
void main(){
  vec2 uv = a / juego.x, p = lugar.xy + uv * lugar.z; float R = ra * 2.55 * lugar.z * pant.z / juego.x; vec3 ry = mundo(uv, 1.0) - cp;
  if (ry.z < -.004) { vec2 w = cp.xy + ry.xy * ((.16 - cp.z) / ry.z), b = min(w - espejo.xy, espejo.zw - w); if (min(b.x, b.y) > 0.0) R *= 1.0 + .34 * smoothstep(0.0, .8, b.x) * smoothstep(0.0, 1.2, b.y) * ola(w * vec2(1.4, .8), reloj * 1.2); }
  pinta(p, R);
}`;
// las de reserva, en el patio: solo se ven donde cae la sombra de un tráiler. juego.y: qué tan gruesas
export const vsSombra = GRANO + LUZ + "layout(location=0) in vec2 a; layout(location=1) in float ra; uniform vec4 juego, cajas[12]; uniform float ver3[3];\n" + `
void main(){
  vec2 uv = a / juego.x; vec3 ry = mundo(uv, 1.0) - cp, w = cp - ry * (cp.z / ry.z); float f = 1.0, h1 = az(uint(gl_VertexID) + 31u);
  for (int i = 0; i < cuantas; i++) { float s = tapa(i, w + vec3(0.0, 0.0, .01)) * (1.0 - techito(w)), b = 0.0; for (int k = 0; k < 2; k++) { vec4 q = cajas[i * 4 + k * 2], z = cajas[i * 4 + k * 2 + 1]; vec2 r = w.xy - q.xy; r = abs(vec2(r.x * q.z + r.y * q.w, -r.x * q.w + r.y * q.z)) - z.xy; float d = length(max(r, 0.0)) + min(max(r.x, r.y), 0.0); b = max(b, .62 * (1.0 - smoothstep(-.7, 1.6, d))); } f *= 1.0 - ver3[i] * (1.0 - (1.0 - s) * (1.0 - b)); }
  pinta(lugar.xy + uv * lugar.z, ra * 2.55 * lugar.z * pant.z / juego.x * juego.y * smoothstep(h1 * .72, h1 * .72 + .28, 1.0 - f));
}`;
// ---- los contornos de la nave, en línea muy fina
export const vsLinea = TINTA + `
layout(location=0) in vec4 a; layout(location=1) in float fu; uniform vec4 pant, lugar, juego, pluma; out vec4 vs; out float va;
void main(){
  float e = lugar.z / (8.0 * juego.x); vec2 A = lugar.xy + a.xy * e, d = a.zw * e; float l = length(d); d = l > .01 ? d / l : vec2(1.0, 0.0); float w = max(mix(pluma.x, pluma.y, fu) * pant.z, .8); va = mix(pluma.z, pluma.w, fu); vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1) * 2.0 - 1.0); vs = vec4(mix(-1.0 / pant.z, l + 1.0 / pant.z, q.x), q.y * (w * .5 / pant.z + 1.0 / pant.z), l, w);
  vec2 p = A + d * vs.x + vec2(-d.y, d.x) * vs.y; gl_Position = vec4(p / pant.xy * pant.z * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`;
export const fsLinea = TINTA + "in vec4 vs; in float va; uniform vec4 pant; out vec4 c; void main(){ c = vec4(tin, 1.0) * (clamp(vs.w * .5 - abs(vs.y) * pant.z + .5, 0.0, 1.0) * clamp(vs.x * pant.z + 1.0, 0.0, 1.0) * clamp((vs.z - vs.x) * pant.z + 1.0, 0.0, 1.0) * va); }";
// el logotipo de la fachada: entero, en su color. marco: dónde va (px css)
export const vsLogo = "uniform vec4 marco, pant; out vec2 vu; void main(){ vu = vec2(gl_VertexID & 1, gl_VertexID >> 1); vec2 p = marco.xy + vu * marco.zw; gl_Position = vec4(p / pant.xy * pant.z * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0); }";
export const fsLogo = TINTA + "in vec2 vu; uniform sampler2D iL; out vec4 c; void main(){ c = vec4(tin, 1.0) * texture(iL, vu).r; }";
// ---- los tráileres: la misma lámina, luz y sombra de la portada (natural/glsl.js), pero lo que saldría a color sale en partículas sobre papel, pegadas a la lámina. El logotipo va entero
// iP: la trama (tools/particulas-marino.mjs): una partícula por celda cuando mucho; en qué parte de la celda cae y su turno para verse · trama: celdas por metro, celdas por lado, partículas por celda y qué tan gruesas (puntos de pantalla) · curva: de luz a tinta · marca: cuánto se oscurecen cristales, llantas y herrajes para que se distingan de la lámina, y cuánta tinta lleva todo
export const vsTrailer = cambia(vsPieza, ["out vec3 vt;", "out vec3 vt; out vec3 vq;"], ["vl = a.xyz * es;", "vl = a.xyz * es; vq = n.xyz;"]);
const ESTAMPA = `
uniform sampler2D iP; uniform vec4 trama, curva; uniform vec2 marca; in vec3 vq;
float estampa(float D, vec3 lx, vec3 ly){
  vec3 a = abs(vq); vec2 u, gx, gy; if (a.x >= a.y && a.x >= a.z) { u = vl.yz; gx = lx.yz; gy = ly.yz; } else if (a.y >= a.z) { u = vl.xz; gx = lx.xz; gy = ly.xz; } else { u = vl.xy; gx = lx.xy; gy = ly.xy; }
  u *= trama.x; gx *= trama.x; gy *= trama.x; float de = gx.x * gy.y - gy.x * gx.y, R = (.94 + .54 * D) * trama.w, f = D * marca.y / (3.1416 * R * R * max(abs(de) * trama.z, 1e-6)), t = 0.0; if (f > 1.0) R *= min(sqrt(f), 1.7); de = abs(de) < 1e-9 ? 1e-9 : de;
  vec2 e = min((R + .6) * vec2(length(vec2(gx.x, gy.x)), length(vec2(gx.y, gy.y))), 4.0); ivec2 A = ivec2(floor(u - e)), B = ivec2(floor(u + e)); int G = int(trama.y);
  for (int j = A.y; j <= B.y; j++) for (int i = A.x; i <= B.x; i++) {
    vec4 q = texelFetch(iP, ivec2((i % G + G) % G, (j % G + G) % G), 0) * 255.0; float k = (q.z * 256.0 + q.w) / 65535.0; if (k >= f) continue;
    vec2 d = vec2(i, j) + (q.xy + .5) / 256.0 - u; float r = R * smoothstep(0.0, .16, 1.0 - k / f); t = max(t, clamp(max(r, .5) - length(vec2(gy.y * d.x - gy.x * d.y, gx.x * d.y - gx.y * d.x) / de) + .5, 0.0, 1.0) * min(1.0, r * r * 4.0));
  } return t;
}
`;
export const fsTrailer = TINTA + cambia(fsPieza, ["void main(){", ESTAMPA + "void main(){ vec3 lx = dFdx(vl), ly = dFdy(vl);"], ["c = vec4(revela(L), 1.0) * ver;", "float l0 = dot(revela(L), vec3(.30, .59, .11)); if (cl != 3.0 && al < .5) l0 -= marca.x * max(0.0, dot(revela(vec3(.8) * lim * (solC * s + (cieC * hemi + solC * .068 * (1.0 - n.z)) * vt.z)), vec3(.30, .59, .11)) - l0); float D = curva.w * pow(clamp(1.0 - pow(max(l0, 0.0) / curva.x, curva.y), 0.0, 1.0), curva.z); D = clamp((D - .03) / .97, 0.0, 1.0); c = vec4(mix(pap, tin, cl == 0.0 && al < .02 && al > .013 ? 1.0 : D < .012 ? 0.0 : estampa(D, lx, ly)), 1.0) * ver;"]);
// la gente, de un solo color
export const vsCuerpo = "layout(location=0) in vec4 a; uniform mat4 M, H[7], V; uniform float es; void main(){ gl_Position = V * (M * (H[int(a.w + .5)] * vec4(a.xyz * es, 1.0))); }";
export const fsCuerpo = TINTA + "uniform float ver; out vec4 c; void main(){ c = vec4(tin, 1.0) * ver; }";
export const fsTrazo = TINTA + "in vec3 vs; in vec2 va; out vec4 c; void main(){ c = vec4(tin, 1.0) * (clamp(va.y * .5 - abs(vs.x) + .5, 0.0, 1.0) * clamp(vs.y + 1.0, 0.0, 1.0) * clamp(vs.z - vs.y + 1.0, 0.0, 1.0) * va.x); }";
// la sombra de la gente en el piso: puntitos en retícula
export const vsTirada = "layout(location=0) in vec4 a; uniform mat4 M, H[7]; uniform float es; uniform vec3 sol; void main(){ vec3 p = (M * (H[int(a.w + .5)] * vec4(a.xyz * es, 1.0))).xyz; p -= sol * (max(p.z - .02, 0.0) / sol.z); gl_Position = VP * vec4(p.xy, .02, 1.0); vec4 o = VP * vec4(M[3].xy - normalize(cp.xy - M[3].xy) * 1.2, 0.0, 1.0); gl_Position.z = o.z / o.w * gl_Position.w; }";
export const fsTirada = TINTA + "uniform vec4 pant; uniform float ver; out vec4 c; void main(){ float e = max(2.6, 1.75 * pant.z); vec2 g = mod(gl_FragCoord.xy + vec2(floor(mod(gl_FragCoord.y / e, 2.0)) * e * .5, 0.0), e) - e * .5; c = vec4(tin, 1.0) * (clamp(e * .33 - length(g) + .5, 0.0, 1.0) * ver); }";
export const fsTela = TINTA + `
in vec2 vu; in vec3 vn; uniform sampler2D sim; uniform vec3 sol; uniform float ver; out vec4 c;
void main(){ vec2 q = (vu - vec2(.5)) * vec2(3.3, 2.05) / 1.35 * vec2(700.0 / 606.0, 1.0) + .5, de = step(vec2(.004), q) * step(q, vec2(.996)); float s = texture(sim, q).a * de.x * de.y, l = abs(dot(normalize(vn), sol)); c = vec4(mix(mix(tin, pap, .22 * smoothstep(.35, 1.0, l)), pap, s), 1.0) * ver; }`;
