// Dibujo de la portada con colores reales. La imagen llega de Blender con su luz y su pasto; aquí van el cielo, las nubes grabadas (a la resolución de cada pantalla), los tráileres y la gente
import { CAMARA, LUZ as LUZ0, vsPlana, vsSolo, fsNada, vsPiso, vsTela } from "../insti/glsl.js"; import { vsPolvo, fsPolvo } from "../color/glsl.js";
export { CAMARA, vsPlana, vsSolo, fsNada, vsPiso, vsTela, fsPolvo };
// además de la marquesina de los andenes, aquí da sombra la cubierta de la caseta
export const LUZ = LUZ0.replace("uniform vec4 alero;", "uniform vec4 alero, acceso;").replace("return step(alero.x, q.x)", "return step(acceso.x, q.x) * step(q.x, acceso.y) * step(acceso.z, q.y) * step(q.y, acceso.w) + step(alero.x, q.x)");
// el mismo revelado de historia/blender/natural_luz.py
export const LUCES = `
uniform vec3 solC, cieC, cabC, marC; uniform float ex;
vec3 revela(vec3 L){ vec3 x = max(L * ex, 0.0) * .72, t = clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0.0, 1.0); return mix(t * 12.92, 1.055 * pow(max(t, 1e-6), vec3(1.0 / 2.4)) - .055, step(.0031308, t)); }
`;
export const COMUN = `
uniform vec4 pant; uniform vec4 lugar; uniform float reloj;   // pant: ancho y alto reales, dpr, separación de las líneas · lugar: dónde cae la toma (px css) y su ancho
float grano(vec2 p){ return fract(52.9829189 * fract(dot(floor(p), vec2(.06711056, .00583715)))); }
vec4 azar4(vec2 p){ vec4 q = fract(vec4(p.xyxy) * vec4(.1031, .1030, .0973, .1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
float ruido2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = azar4(i).x, b = azar4(i + vec2(1.0, 0.0)).x, c = azar4(i + vec2(0.0, 1.0)).x, d = azar4(i + vec2(1.0, 1.0)).x; return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
vec2 enToma(float al){ vec2 px = vec2(gl_FragCoord.x, pant.y - gl_FragCoord.y) / pant.z, u = (px - lugar.xy) / lugar.z; return vec2(u.x, u.y / al); }
`;
// ---- cielo limpio y nubes grabadas: el cielo es un azul intenso y parejo; las nubes son solo trazos muy finos que siguen su volumen, blancos en la orilla donde pega el sol y cada vez más azules hasta perderse
export const fsCielo = `
uniform sampler2D nubes; uniform vec4 hor, lib, nav, lin[8]; uniform vec3 cie[3], nubS, nubT; uniform float vuelta, buril; out vec4 sale;
vec3 cielo(float h){ h = clamp(h, 0.0, 1.0); return mix(mix(cie[2], cie[1], smoothstep(-.02, .20, h)), cie[0], smoothstep(.25, 1.0, h)); }
vec2 lee(vec2 u, float l){ float ar = smoothstep(1.0, .93, u.y); u.x = clamp(u.x, .001, .999); float y = 1.0 - clamp(u.y, .002, .998); return vec2(textureLod(nubes, vec2(u.x, y * .5), l).r, textureLod(nubes, vec2(u.x, .5 + y * .5), l).r * ar); }
// las nubes avanzan despacio: dos copias que se relevan sin que se note
vec2 nube(vec2 u, float l){ float a = fract(vuelta), b = fract(vuelta + .5), w = 1.0 - abs(2.0 * a - 1.0); w = w * w * (3.0 - 2.0 * w); vec2 A = lee(u - vec2((a - .5) * nav.x, 0.0), l), B = lee(u - vec2((b - .5) * nav.x, 0.0), l); return vec2(mix(B.x * B.y, A.x * A.y, w), mix(B.y, A.y, w)); }
// el grabado, hecho de partículas: renglones ondulados de puntitos casi pegados, que se leen como trazos muy finos. den: qué tan llena está la nube ahí (hacia la orilla se van soltando trazos completos), luz: cuánto le pega el sol (más luz, punto más grande)
float puntos(vec2 s, float cu, float g, float den, float luz, float p){
  float id = floor(cu), az = azar4(vec2(id, 3.0)).x, paso = p * .46, x = s.x / paso + az * 37.0; vec4 r = azar4(vec2(floor(x), id + 5.0));
  float q = clamp((ruido2(vec2(x * .115, id * 7.0)) - .5) * 1.45 + .5, 0.0, 1.0) * .84 + .16 * r.y, t = smoothstep(q - .05, q + .09, den), rad = pant.z * p * mix(.115, .212, luz * luz) * mix(.80, 1.14, r.z) * mix(.62, 1.0, t);
  vec2 d = vec2((fract(x) - .5 - (r.x - .5) * .34) * paso * pant.z, (fract(cu) - .5 - (r.w - .5) * .16) / g); return clamp(rad - length(d) + .5, 0.0, 1.0) * min(1.0, rad * 1.25) * t;
}
void main(){
  vec2 f = gl_FragCoord.xy, s = f / pant.z; float y = f.y - hor.x, H = y / (pant.y - hor.x), h = y / hor.y; vec3 c = cielo(H); vec2 u = vec2(f.x / pant.x, max(h, 0.0)), n = nube(u, 1.0), m = nube(u, 3.4), G = nube(u, 4.6), GG = nube(u, 6.0), q = (f / pant.xy - lib.xy) / lib.zw;
  float x = f.x / pant.x, p = hor.w / pant.z, li = smoothstep(.84, 1.20, pow(dot(q * q, q * q), .25) + .34 * (ruido2(s * .010) - .5) + .12 * (ruido2(s * .04) - .5)), va = smoothstep(0.0, .34, buril * 1.5 - x * .9 - .16 * (1.0 - h)), vis;
  // en celular el texto ocupa casi todo el ancho: las nubes rodean cada renglón (lin: centro y medio tamaño, px css desde abajo) y nunca pasan por encima de las letras
  if (nav.y > .5) { li = 1.0; float az = ruido2(s * .035) - .5; for (int i = 0; i < 8; i++) if (lin[i].z > 0.0) { float dr = length(max(abs(s - lin[i].xy) - lin[i].zw, 0.0)); li = min(li, smoothstep(5.0, 30.0, dr + 14.0 * az * smoothstep(4.0, 16.0, dr))); } } vis = li * va * (1.0 - smoothstep(hor.z, hor.z + .10, H));          // hor.z: hasta dónde suben las nubes, para dejar limpio el menú
 
  float lu = mix(n.x / max(n.y, .02), m.x / max(m.y, .02), .30), borde = nube(u, 4.0).y - nube(u + vec2(.012, .10), 4.6).y;          // borde: positivo en la orilla alta, donde pega el sol; negativo en la panza
  float ori = smoothstep(.12, .92, G.y + .55 * max(borde, 0.0)), luz = clamp(smoothstep(.36, .98, lu) * .78 + .44 * borde, 0.0, 1.0) * smoothstep(.05, .7, m.y), pan = smoothstep(-.80, .22, borde), den = pow(clamp(mix(n.y, m.y, .6), 0.0, 1.0), 1.2) * mix(.06, 1.0, pan) * mix(.22, .96, smoothstep(.12, .82, lu)) * mix(.18, 1.0, ori) * mix(.62, 1.0, smoothstep(.10, .36, h)) * vis;
  // el degradado: un velo suave que da el cuerpo de la nube y se pierde en el azul; más claro solo en las cimas que agarran sol
  float cu = G.y * m.y * vis * pan * mix(.5, 1.0, smoothstep(.08, .34, h)), ci = smoothstep(.42, 1.0, m.x / max(m.y, .02)) * smoothstep(.35, 1.0, m.y) * smoothstep(-.2, .5, borde) * vis; c = mix(c, nubS, .40 * cu * smoothstep(.10, .85, G.x / max(G.y, .02))); c = mix(c, vec3(.90, .95, 1.0), .40 * ci * ci);
  float on = .34 * sin(s.x / p * .40 + 6.0 * ruido2(s / p * .030)) + 1.7 * (ruido2(s / p * vec2(.022, .034)) - .5) + .8 * (ruido2(s / p * vec2(.07, .08) + 9.0) - .5), R = f.y / hor.w - 5.5 * GG.y - 3.0 * G.y - 2.2 * m.x * m.y + on, g = clamp(length(vec2(dFdx(R), dFdy(R))), 1e-4, .95);
  float z = puntos(s, R, g, den, luz, p) * smoothstep(.40, .70, g * hor.w) * (1.0 - smoothstep(1.7, 2.6, g * hor.w)); c = mix(c, mix(nubT, vec3(1.0, .995, .985), smoothstep(.18, .86, luz)), z * mix(.58, 1.0, smoothstep(0.0, .7, luz)));
  sale = vec4(c + (grano(f) - .5) / 255.0, 1.0);
}`;
export const ETAPA = `
uniform sampler2D iV, iE, iF, iM; uniform vec2 av;
vec2 etapa(vec2 q){ vec2 m = textureLod(iM, q, 0.0).rg; return vec2(m.r < .008 ? 0.0 : smoothstep(0.0, .13, av.x - m.r), m.g < .008 ? 1.0 : smoothstep(0.0, .11, av.y - m.g)); }
`;
// ---- la imagen: terreno vacío, luego piso y estructura, luego todo terminado; cada punto cambia cuando le toca
export const fsNave = `
uniform vec4 espejo; uniform vec2 viento; uniform float listo, vuelta, deriva, verde; out vec4 c;
// la luz del campo: sombras de nube que cruzan las lomas y rachas de viento que peinan el pasto. Dos copias se relevan para que nunca se note el corte
float nublado(vec2 p){ return ruido2(p * .0125) * .66 + ruido2(p * .031 + 7.0) * .34; }
float racha(vec2 p){ vec2 q = vec2(dot(p, viento), dot(p, vec2(-viento.y, viento.x))); return ruido2(q * vec2(.105, .034)) * .62 + ruido2(q * vec2(.27, .085) + 5.0) * .38; }
// a lo lejos el campo se mide en abanico, igual que en la escena: las sombras y las rachas se ven del mismo tamaño atrás de la nave que enfrente
vec2 abanico(vec2 p){ vec2 v = p - cp.xy; float f = dot(v, cf.xy), l = dot(v, cr.xy); return cp.xy + cf.xy * (f < 70.0 ? f : 140.0 - 4900.0 / f) + cr.xy * (l * 70.0 / max(f, 70.0)); }
float campo(vec2 p, float pasto){ p = abanico(p);
  float a = fract(vuelta), b = fract(vuelta + .5), w = 1.0 - abs(2.0 * a - 1.0); w = w * w * (3.0 - 2.0 * w); vec2 A = p - viento * (a - .5) * 470.0 * deriva, B = p - viento * (b - .5) * 470.0 * deriva; float s = smoothstep(.30, .70, mix(nublado(B), nublado(A), w));
  A = p - viento * (a - .5) * 900.0 * deriva; B = p - viento * (b - .5) * 900.0 * deriva; float r = smoothstep(.34, .78, mix(racha(B), racha(A), w)); return mix(1.0, mix(.90, 1.16, s) * (1.0 + .24 * (r - .35)), pasto);
}
float ola(vec2 p, float t){ return sin(dot(p, vec2(3.1, 1.7)) + t * 1.3) * .5 + sin(dot(p, vec2(-2.2, 4.3)) - t * 1.7) * .32 + sin(dot(p, vec2(6.4, 3.3)) + t * 2.3) * .18; }
void main(){
  vec2 q = enToma(lente.w); if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) { c = vec4(0.0); return; } vec2 gx = vec2(1.0 / (pant.z * lugar.z), 0.0), gy = vec2(0.0, 1.0 / (pant.z * lugar.z * lente.w));
  if (listo > 0.0) { vec3 r = mundo(vec2(q.x, q.y * lente.w), 1.0) - cp; float d = (.16 - cp.z) / r.z; if (d > 0.0) { vec2 p = cp.xy + r.xy * d, b = min(p - espejo.xy, espejo.zw - p); if (min(b.x, b.y) > 0.0) q += listo * smoothstep(0.0, .8, b.x) * smoothstep(0.0, 1.8, b.y) * vec2(.00025, .0011) * vec2(ola(p.yx * 1.3, reloj), ola(p, reloj)); } }
  vec3 ry = mundo(vec2(q.x, q.y * lente.w), 1.0) - cp; float dd = ry.z < -.004 ? min(-cp.z / ry.z, 1500.0) : 1500.0;
  vec4 f = textureGrad(iF, q, gx, gy); if (av.y < 1.3) { vec2 e = etapa(q); f = mix(mix(textureGrad(iV, q, gx, gy), textureGrad(iE, q, gx, gy), e.x), f, e.y); } float hi = max(f.r, f.g), pasto = smoothstep(.20, .52, (hi - f.b) / max(hi, .02));          // solo lo verde y lo dorado: los muros y el piso se quedan como están
  f.rgb *= 1.0 + verde * pasto * (1.0 - smoothstep(.03, .40, dot(f.rgb, vec3(.3, .6, .1))));          // abre un poco los verdes hondos
  c = vec4(min(f.rgb * campo(cp.xy + ry.xy * dd, pasto), vec3(f.a)), f.a);
}`;
export const vsPolvoN = vsPolvo.replace("co = mix(acento, pz,", "co = mix(mix(acento, vec3(1.0), step(.80, h1)), pz,");
export const vsPieza = `
layout(location=0) in vec4 a; layout(location=1) in vec4 n; layout(location=2) in vec4 to; uniform mat4 M, H[7]; uniform float es; uniform mat4 V; out vec3 vp, vn, vl; out vec3 vt;
void main(){ mat4 m = M * H[int(a.w + .5)]; vl = a.xyz * es; vec4 p = m * vec4(vl, 1.0); vp = p.xyz; vn = mat3(m) * n.xyz; vt = vec3(to.x * to.x, to.y * 255.0, n.w); gl_Position = V * p; }`;
export const fsPieza = `
in vec3 vp, vn, vl; in vec3 vt; uniform float tono, ver; uniform int propia; uniform vec3 ejes; uniform vec2 gira; out vec4 c;
// el rin de aluminio: labio pulido, plato hundido, diez ventanas y los birlos; gira lo que avanza el tráiler y, si va rápido, las ventanas se barren como en una foto
float rin(vec3 p){
  vec2 q = p.yz - vec2(ejes.x, .51), z = p.yz - vec2(ejes.y, .51), k = p.yz - vec2(ejes.z, .51); q = dot(q, q) < dot(z, z) ? q : z; q = dot(q, q) < dot(k, k) ? q : k; float r = length(q), w = fwidth(r); if (r > .36) return 1.0;
  float a = atan(q.y, q.x) + gira.x, o = cos(a * 10.0), v = mix(smoothstep(.15, .75, o), .42, gira.y) * smoothstep(.205 - w, .22 + w, r) * smoothstep(.275 + w, .26 - w, r), b = mix(smoothstep(.2, .8, o), .4, gira.y) * smoothstep(.128 - w, .138, r) * smoothstep(.166 + w, .156, r);
  return mix(.62, 1.0, smoothstep(.10, .29, r)) * (r < .105 ? 1.45 : 1.0) * (1.0 - .88 * v) * (1.0 - .35 * b);
}
// cuánto de un punto de pantalla (w metros) tapa una raya de ancho 2a: se ve pareja a cualquier distancia
float raya(float d, float a, float w){ return max(0.0, min(d + .5 * w, a) - max(d - .5 * w, -a)) / w; }
void main(){
  vec3 n = normalize(vn), o = normalize(cp - vp); float al = vt.x, cl = floor(vt.y + .5); vec3 b = al * mix(vec3(.86, .95, 1.12), vec3(.90, .895, .875), smoothstep(0.0, .40, al));
  if (cl == 3.0) b = tono > .5 ? vec3(.80, .80, .78) : cabC; else if (cl == 5.0) b = vec3(.42, .02, .02); else if (cl == 6.0) b = vec3(.75, .28, .03); else if (cl == 7.0) b = vec3(.42, .24, .15); else if (cl == 0.0 && al < .02 && al > .013) b = marC; else if (cl == 2.0 && abs(vl.x) > .7 && vl.z < .9 && ejes.x > -90.0) b *= rin(vl);
  if (ejes.x > 1.0 && ejes.x < 2.0 && cl == 0.0 && al > .5 && abs(vl.x) > 1.285 && vl.z > 1.18 && vl.z < 4.02) { float y = vl.y - .375, w = fwidth(y) * 1.3 + 1e-4, d = y - .6 * floor(y / .6 + .5); b *= 1.0 - .30 * raya(d - .027, .013, w) + .10 * raya(d + .006, .020, w); }          // costillas de lámina: canto en sombra y lomo con luz
  float s = max(0.0, dot(n, sol)); if (s > 0.0 && propia >= 0) s *= 1.0 - tapa(propia, vp + n * .06); s *= 1.0 - techito(vp);
  float ao = cl == 3.0 ? mix(.60, 1.0, vt.z) : vt.z, F = pow(1.0 - max(0.0, dot(n, o)), 5.0), hz = vp.z, lim = mix(.74, 1.0, smoothstep(.35, 2.1, hz)), hemi = mix(.50, 1.12, n.z * .5 + .5) * mix(.62, 1.0, smoothstep(.0, 2.4, hz)); b *= lim * (.985 + .03 * sin(hz * 5.3)); vec3 re = reflect(-o, n), cl2 = cieC * mix(1.5, .75, smoothstep(0.0, .7, re.z)), L = b * (solC * s + (cieC * hemi + solC * vec3(.075, .068, .058) * (1.0 - n.z)) * ao); if (cl == 1.0) L = (vec3(.012, .015, .021) + cl2 * (.13 + .8 * F)) * ao; else { L += cl2 * (.035 + .42 * F) * ao * (cl == 3.0 ? 1.4 : .6) + solC * s * (cl == 3.0 ? .55 : .10) * pow(max(dot(re, sol), 0.0), 48.0); } c = vec4(revela(L), 1.0) * ver;
}`;
// sombra de lo que se mueve: oscurece el terreno que ya está dibujado
export const fsPiso = `
in vec3 vp; uniform vec4 cajas[12]; uniform vec3 somb; uniform float ver3[3]; uniform vec2 ranura[8]; uniform int hoyos; uniform float plano; out vec4 c;
void main(){
  if (plano > 0.0 && vp.y > -3.2) for (int i = 0; i < hoyos; i++) if (vp.x > ranura[i].x && vp.x < ranura[i].y) discard;
  float f = 1.0; for (int i = 0; i < cuantas; i++) { float s = tapa(i, vp) * (1.0 - techito(vp)), b = 0.0; for (int k = 0; k < 2; k++) { vec4 q = cajas[i * 4 + k * 2], w = cajas[i * 4 + k * 2 + 1]; vec2 r = vp.xy - q.xy; r = abs(vec2(r.x * q.z + r.y * q.w, -r.x * q.w + r.y * q.z)) - w.xy; float d = length(max(r, 0.0)) + min(max(r.x, r.y), 0.0); b = max(b, .50 * (1.0 - smoothstep(-.7, 1.6, d))); } f *= 1.0 - ver3[i] * (1.0 - (1.0 - s) * (1.0 - b)); }
  c = vec4(mix(somb * .92, vec3(1.0), f), 1.0);
}`;
export const vsTirada = "layout(location=0) in vec4 a; uniform mat4 M, H[7]; uniform float es; uniform vec3 sol; void main(){ vec3 p = (M * (H[int(a.w + .5)] * vec4(a.xyz * es, 1.0))).xyz; p -= sol * (max(p.z - .02, 0.0) / sol.z); gl_Position = VP * vec4(p.xy, .02, 1.0); vec4 o = VP * vec4(M[3].xy - normalize(cp.xy - M[3].xy) * 1.2, 0.0, 1.0); gl_Position.z = o.z / o.w * gl_Position.w; }";
export const fsTirada = "uniform float ver; uniform vec3 somb; out vec4 c; void main(){ c = vec4(mix(vec3(1.0), somb, ver * .9), 1.0); }";
export const fsTela = `
in vec2 vu; in vec3 vn; uniform sampler2D sim; uniform vec3 sol, ban; uniform float ver; out vec4 c;
void main(){ vec2 q = (vu - vec2(.5)) * vec2(3.3, 2.05) / 1.35 * vec2(700.0 / 606.0, 1.0) + .5; vec2 de = step(vec2(.004), q) * step(q, vec2(.996)); float s = texture(sim, q).a * de.x * de.y, l = abs(dot(normalize(vn), sol)); c = vec4(mix(ban * (.86 + .55 * l), vec3(.82 + .18 * l), s), 1.0) * ver; }`;
