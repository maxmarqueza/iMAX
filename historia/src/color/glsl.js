// Dibujo de la portada a color. El fondo lo pinta la página; la nave llega con el piso transparente y solo trae su sombra
export { CAMARA, LUZ, vsPlana, vsSolo, fsNada, vsPiso, vsTela } from "../insti/glsl.js";
export const COLOR = `
uniform vec4 pasos[4], brillo[2]; uniform vec3 brilloC[2]; uniform vec2 pant; uniform float reloj;
float azar(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 fondo(vec2 u){ vec3 c = pasos[0].rgb; for (int i = 1; i < 4; i++) c = mix(c, pasos[i].rgb, clamp((u.y - pasos[i - 1].w) / max(pasos[i].w - pasos[i - 1].w, 1e-4), 0.0, 1.0)); float r = pant.x / pant.y;
  for (int i = 0; i < 2; i++) { vec2 k = brillo[i].xy + vec2(sin(reloj * .165 + float(i) * 2.4), cos(reloj * .2067 + float(i))) * vec2(.05, .03), d = (u - k) * vec2(min(r, 1.7), 1.0) / brillo[i].z; c = mix(c, brilloC[i], brillo[i].w * exp(-2.4 * dot(d, d))); } return c; }
`;
// grabado como el de un billete: líneas finas que siguen cada superficie y engruesan con la sombra. El tono promedio no cambia, así la nave conserva su luz
export const BURIL = `
uniform float dpr, trazo;
// c: coordenada de la línea · g: cuánto avanza por punto de pantalla · b: separación base · w: grueso (0 a 1) → cuánta tinta hay
float buril(float c, float g, float b, float w){ float l = log2(max(trazo * g / b, 1e-5)), n = floor(l), f = l - n, P = b * exp2(n), u = c / P, i = floor(u), im = mod(i, 2.0) < .5 ? 1.0 + f : 1.0 - f, d = abs(fract(u) - .5), k = min(w * im, .96) * .5, a = g / P / dpr; return clamp((k - d) / a + .5, 0.0, 1.0) * smoothstep(0.0, .5 * a, k); }
float luma(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
// la tinta se suma a la imagen sin cambiar su tono promedio: las orillas y el logo quedan limpios
vec3 graba(vec3 c, float t, float w, vec3 ti){ return clamp(c + (ti - c) * (t - w), 0.0, 1.0); }
// l: luz de la zona. Más sombra, línea más gruesa; sobre oscuro la línea es clara
float grueso(float l, float q){ return mix(.20 + .30 * l, clamp((1.02 - l) * .95, .15, .46), smoothstep(.36, .56, l)) * q; }
vec3 tintaDe(vec3 c, float l, vec3 osc){ return mix(mix(c, vec3(.82, .89, .98), .44), mix(c, osc, mix(.62, .50, smoothstep(.7, .95, l))), smoothstep(.36, .56, l)); }
`;
export const ROSETA = `
uniform vec4 rosa; uniform vec3 rosaC; uniform float techo;
// guilloché: anillos ondulados que se tejen y giran muy lento en sentidos contrarios
float anillos(vec2 p, float s){ float r = length(p) + 1e-3, a = atan(p.y, p.x), P = rosa.w, fa = s * (r / P * .055 + reloj * .1654), A = 2.1 * sin(r / P * .115 - reloj * .2481 + s * .6), u = r / P + A * sin(a * 18.0 + fa), gr = 1.0 / P + abs(A) * .055 / P, ga = abs(A) * 18.0 / r, g = length(vec2(gr, ga * cos(a * 18.0 + fa))), d = abs(fract(u) - .5), k = .42 * g; return clamp((k - d) / (g / dpr) + .5, 0.0, 1.0) * smoothstep(.9, .35, g); }
float roseta(vec2 px){ vec2 p = px - rosa.xy; float r = length(p) / rosa.z, m = smoothstep(1.0, .30, r) * smoothstep(.02, .16, r); if (m <= 0.0) return 0.0; return (anillos(p, 1.0) + anillos(p, -1.0)) * .5 * m * mix(.30, 1.0, smoothstep(techo - 30.0, techo + 70.0, px.y)); }
`;
export const LUCES = `
uniform vec3 solC, cieC, cabC, marC; uniform float ex, noche;
vec3 revela(vec3 L){ vec3 t = pow(max(L * ex, 0.0), vec3(1.0 / 2.2)); return mix(t, .84 + .16 * (1.0 - exp(-(t - .84) / .16)), step(.84, t)); }
`;
export const fsImagen = `
uniform sampler2D iF, iE, iM; uniform vec4 lugar; uniform vec2 alto; uniform vec2 av; uniform vec4 espejo; uniform float listo, brilla, nube; uniform vec3 planos, marcoT; uniform float rosaF; out vec4 c;
float ola(vec2 p, float t){ return sin(dot(p, vec2(3.1, 1.7)) + t * 1.3) * .5 + sin(dot(p, vec2(-2.2, 4.3)) - t * 1.7) * .32 + sin(dot(p, vec2(6.4, 3.3)) + t * 2.3) * .18; }
// coordenada de las líneas en cada cara: altura en los muros, fondo en cubierta y piso, diagonal en el cristal
float eje(int k, vec2 uv){ vec3 r = mundo(uv, 1.0) - cp; if (k == 1 || k == 2 || k == 7) { float z = k == 2 ? planos.z : 0.0, d = (z - cp.z) / min(r.z, -1e-3); vec2 p = cp.xy + r.xy * d; return k == 7 ? p.y + .10 * sin(p.x * 1.3 + reloj * .9) : p.y; } if (k == 4 && planos.x > -900.0) return cp.z + r.z * (planos.x - cp.x) / max(r.x, 1e-3); float d = (planos.y - cp.y) / max(r.y, 1e-3), z = cp.z + r.z * d, x = cp.x + r.x * d; return k == 5 ? z + x * .55 : k == 6 ? z + .16 * sin(x * 2.3) + .09 * sin(x * 5.1 + z * 2.0) : z; }
void main(){
  vec2 px = vec2(gl_FragCoord.x, alto.x - gl_FragCoord.y) / alto.y, uv = (px - lugar.xy) / lugar.z; vec4 t = vec4(0.0); float foil = 0.0; vec2 gx = vec2(1.0 / (alto.y * lugar.z), 0.0), gy = vec2(0.0, 1.0 / (alto.y * lugar.z * lente.w));
  if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < lente.w) {
    vec2 q = vec2(uv.x, uv.y / lente.w);
    if (listo > 0.0) { vec3 r = mundo(uv, 1.0) - cp; float d = (.16 - cp.z) / r.z; if (d > 0.0) { vec2 p = cp.xy + r.xy * d; vec2 b = min(p - espejo.xy, espejo.zw - p); if (min(b.x, b.y) > 0.0) q += listo * smoothstep(0.0, 1.2, b.x) * smoothstep(0.0, 4.5, b.y) * vec2(.00022, .0011) * vec2(ola(p.yx * 1.3, reloj), ola(p, reloj)); } }
    vec4 f = textureGrad(iF, q, gx, gy); float hecho = 1.0; if (av.y >= 1.3) t = f;
    else { vec4 m = textureLod(iM, q, 0.0), e = textureGrad(iE, q, gx, gy); t = mix(e * smoothstep(0.0, .13, av.x - m.r), f, smoothstep(0.0, .11, av.y - m.g)); hecho = smoothstep(.10, .42, av.y - m.g); }
    int k = int(texelFetch(iM, ivec2(vec2(uv.x, uv.y / lente.w) * vec2(textureSize(iM, 0))), 0).b * 8.5 + .5);
    if (k > 0 && hecho > 0.0) {
      float u = eje(k, uv), h = 1.0 / lugar.z, g = length(vec2(eje(k, uv + vec2(h, 0.0)) - u, eje(k, uv + vec2(0.0, h)) - u)), b = k == 1 || k == 2 ? 1.0 : k == 7 ? .8 : k == 5 ? .55 : .42;
      if (k == 1) { float w = .26 + .34 * t.a, i = buril(u, g, b, w), a = min(t.a * (1.0 + .85 * hecho * (i - w)), 1.0); t *= a / max(t.a, .004); }
      else { vec3 co = t.rgb / max(t.a, .02); vec4 z = textureLod(iF, q, nube); float l = luma(z.rgb / max(z.a, .02)), w = grueso(l, 1.0), i = buril(u, g, b, w); co = mix(co, graba(co, i, w, tintaDe(co, l, marcoT)), hecho * smoothstep(.55, .95, z.a) * (1.0 - smoothstep(.07, .24, abs(luma(co) - l)))); t.rgb = co * t.a; foil = i * t.a * (l > .46 ? .55 : 1.0); }
    }
  }
  float ro = roseta(px) * rosaF, luz = exp(-pow((px.x + px.y * .55 - brilla) / (pant.x * .075 + 40.0), 2.0)); vec3 fo = fondo(px / pant); fo = mix(fo, rosaC, ro * (1.0 + 1.5 * luz)); t.rgb = mix(dot(t.rgb, vec3(.3333)) * fo / max(dot(fo, vec3(.3333)), .05), t.rgb, smoothstep(.10, .45, t.a));
  c = vec4(fo * (1.0 - t.a) + t.rgb + foil * luz * vec3(.50, .56, .64) + (azar(gl_FragCoord.xy) - .5) * 1.1 / 255.0, 1.0);
}`;
// cada partícula lleva el color de la pieza que va a formar
export const vsPolvo = `
layout(location=0) in vec2 a; layout(location=1) in float ad; layout(location=2) in vec2 ot; uniform sampler2D iD; uniform vec3 acento;
uniform vec4 etapa; uniform vec2 hondo; uniform float T, atras, al, dpr, tam, lado, techo; uniform vec4 lugar; uniform vec2 alto; out float va; out vec3 co;
float h(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
void main(){
  float id = float(gl_VertexID), h1 = h(id + .3), h2 = h(id * 1.7 + 5.1), h3 = h(id * .61 + 9.7), o = ot.x, t = ot.y, llega = etapa.x + o * etapa.y, vuelo = etapa.z * (.82 + .36 * h1), u = (T - atras - llega + vuelo) / vuelo; va = 0.0; co = acento; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; if (u <= 0.0) return;
  float s = clamp(u, 0.0, 1.0), e = 1.0 - s, d = mix(hondo.x, hondo.y, ad); vec2 uv = vec2(a.x, a.y * lente.w); vec3 p = mundo(uv, d);
  float dir = lado > 0.0 ? (h3 < .66 ? 1.0 : -1.0) : (h3 < .86 ? sign(p.x + .01) : -sign(p.x + .01)), largo = mix(46.0, 118.0, h1), g = h(id * 2.3 + 1.9) - .5;
  float x = largo * pow(e, 1.75), baja = 1.0 - smoothstep(.36, .97, s); vec2 hilo = vec2((floor(p.y / 7.0 + h2) + .5) * 7.0, (floor(p.z / 2.4 + h2 * .9) + 1.0) * 2.4); hilo.y += .42 * sin((p.x + dir * x) * .055 + hilo.x * .9); p.x += dir * x; p.yz = mix(p.yz, hilo + g * vec2(.5, .16), baja);
  vec4 q = VP * vec4(p, 1.0); if (q.w < 6.0) return; gl_Position = q; float y = (1.0 - q.y / q.w) * .5 * alto.x / alto.y;
  vec4 k = textureLod(iD, a, 1.0); vec3 pz = mix(acento, k.rgb / max(k.a, .02), smoothstep(.25, .7, k.a)); co = mix(acento, pz, (.35 + .65 * smoothstep(.55, 1.0, s)) * (h2 < .30 ? .45 : 1.0));
  va = al * smoothstep(0.0, .26, s) * mix(.46, 1.0, s) * (1.0 - smoothstep(llega + etapa.w, llega + etapa.w + .5, T)) * smoothstep(techo - 14.0, techo + 26.0, y); gl_PointSize = dpr * tam * mix(1.0, .84, s);
}`;
export const fsPolvo = "in float va; in vec3 co; out vec4 c; void main(){ vec2 q = gl_PointCoord - .5; float r = 1.0 - smoothstep(.30, .52, length(q)); c = vec4(co, 1.0) * (va * r); }";
export const vsPieza = `
layout(location=0) in vec4 a; layout(location=1) in vec4 n; layout(location=2) in vec4 to; uniform mat4 M, H[7]; uniform float es; uniform mat4 V; out vec3 vp, vn, vl, ln; out vec3 vt;
void main(){ mat4 h = H[int(a.w + .5)], m = M * h; vec4 p = m * vec4(a.xyz * es, 1.0); vp = p.xyz; vn = mat3(m) * n.xyz; vl = a.xyz * es; ln = n.xyz; vt = vec3(to.x * to.x, to.y * 255.0, n.w); gl_Position = V * p; }`;
export const fsPieza = `
in vec3 vp, vn, vl, ln; in vec3 vt; uniform vec3 marcoT; uniform float tono, ver; uniform int propia; out vec4 c;
void main(){
  vec3 n = normalize(vn), o = normalize(cp - vp); float al = vt.x, cl = floor(vt.y + .5); vec3 b = al * mix(vec3(.36, .72, 1.9), vec3(1.0), smoothstep(0.0, .40, al));
  if (cl == 3.0) b = tono > .5 ? vec3(.92, .92, .90) : cabC; else if (cl == 5.0) b = vec3(.42, .02, .02); else if (cl == 6.0) b = vec3(.75, .28, .03); else if (cl == 7.0) b = vec3(.42, .24, .15); else if (cl == 0.0 && al < .02 && al > .013) b = marC;
  float s = max(0.0, dot(n, sol)); if (s > 0.0 && propia >= 0) s *= 1.0 - tapa(propia, vp + n * .06); s *= 1.0 - techito(vp);
  float ao = vt.z, F = pow(1.0 - max(0.0, dot(n, o)), 5.0); vec3 L = b * (solC * s + cieC * ao); if (cl == 1.0) L = (marC * .5 + .006 + cieC * (.045 + .8 * F)) * ao; else L += cieC * .035 * F * ao;
  if (noche > 0.0) { if (cl == 4.0) L += vec3(1.5, 1.25, .92); else if (cl == 5.0) L += vec3(.75, .03, .02); else if (cl == 6.0) L += vec3(.5, .2, .03); } vec3 co = revela(L); float u = abs(ln.z) > .6 ? vl.y : vl.z, g = length(vec2(dFdx(u), dFdy(u))) * dpr, l = luma(co), w = grueso(l, 1.0); if (propia >= 0 && cl != 4.0 && al != .0 && !(cl == 0.0 && al < .02 && al > .013)) co = mix(co, graba(co, buril(u, g, .28, w), w, tintaDe(co, l, marcoT)), cl == 3.0 ? .55 : .85); c = vec4(co, 1.0) * ver;
}`;
export const fsPiso = `
in vec3 vp; uniform vec4 cajas[12], som; uniform float ver3[3]; uniform vec2 ranura[8]; uniform int hoyos; uniform float plano; out vec4 c;
void main(){
  if (plano > 0.0 && vp.y > -3.2) for (int i = 0; i < hoyos; i++) if (vp.x > ranura[i].x && vp.x < ranura[i].y) discard;
  float f = 1.0; for (int i = 0; i < cuantas; i++) { float s = tapa(i, vp) * (1.0 - techito(vp)), b = 0.0; for (int k = 0; k < 2; k++) { vec4 q = cajas[i * 4 + k * 2], w = cajas[i * 4 + k * 2 + 1]; vec2 r = vp.xy - q.xy; r = abs(vec2(r.x * q.z + r.y * q.w, -r.x * q.w + r.y * q.z)) - w.xy; float d = length(max(r, 0.0)) + min(max(r.x, r.y), 0.0); b = max(b, mix(.42, .95, noche) * (1.0 - smoothstep(-.7, 1.6 + noche, d))); } f *= 1.0 - ver3[i] * (1.0 - (1.0 - s) * (1.0 - b)); }
  float k = 1.0 - f, sa = som.a * k, w = .26 + .34 * sa, g = length(vec2(dFdx(vp.y), dFdy(vp.y))) * dpr, i = buril(vp.y, g, 1.0, w), a = min(sa * (1.0 + .85 * (i - w)), 1.0); c = vec4(som.rgb / max(som.a, .01) * a, a);
}`;
// sombra de la gente acostada en el piso, a una sola profundidad para que no se encime consigo misma
export const vsTirada = "layout(location=0) in vec4 a; uniform mat4 M, H[7]; uniform float es; uniform vec3 sol; void main(){ vec3 p = (M * (H[int(a.w + .5)] * vec4(a.xyz * es, 1.0))).xyz; p -= sol * (max(p.z, 0.0) / sol.z); gl_Position = VP * vec4(p.xy, .015, 1.0); vec4 o = VP * vec4(M[3].xy - normalize(cp.xy - M[3].xy) * 1.2, 0.0, 1.0); gl_Position.z = o.z / o.w * gl_Position.w; }";
export const fsTirada = "uniform float ver; uniform vec4 som; out vec4 c; void main(){ c = som * ver; }";
export const fsTela = `
in vec2 vu; in vec3 vn; uniform sampler2D sim; uniform vec3 sol, ban; uniform float ver; out vec4 c;
void main(){ vec2 q = (vu - vec2(.5)) * vec2(3.3, 2.05) / 1.35 * vec2(700.0 / 606.0, 1.0) + .5; vec2 de = step(vec2(.004), q) * step(q, vec2(.996)); float s = texture(sim, q).a * de.x * de.y, l = abs(dot(normalize(vn), sol)); c = vec4(mix(ban * (.86 + .55 * l), vec3(.82 + .18 * l) * mix(vec3(1.0), vec3(.82, .89, 1.0), noche), s), 1.0) * ver; }`;
export const fsVelo = "uniform float velo; uniform vec2 alto; out vec4 c; void main(){ vec2 px = vec2(gl_FragCoord.x, alto.x - gl_FragCoord.y) / alto.y; c = vec4(fondo(px / pant) + (azar(gl_FragCoord.xy) - .5) / 255.0, 1.0) * velo; }";
