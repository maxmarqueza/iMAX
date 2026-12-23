// Lo que comparten todos los programas: valores del cuadro, proyección de la toma y cómo se pinta una partícula
export const CAMPOS = [["C", "vec4"], ["F", "vec4"], ["R", "vec4"], ["U", "vec4"], ["L", "vec4"], ["enc", "vec4"], ["pant", "vec4"], ["cur", "vec4"], ["est", "vec4"], ["est2", "vec4"], ["mar", "vec4"], ["som", "vec4"], ["dens", "vec4"], ["map", "vec4"], ["tap", "vec4"], ["alt", "vec4"], ["res", "vec4"], ["bar", "vec4"]];
// tap: centro (m) y radio de los módulos abiertos del techo · alt, res, bar (nave por capas): altura de cada capa, cuál se señala y barrido de luz
// C: cámara y foco · F, R, U: ejes (F.w y R.w: corrimientos) · L: sol y reloj · enc: esquina, escala y densidad de pantalla · pant: 2/W 2/H 1/W 1/H
// cur: cursor en px de diseño, radio y fuerza · est: nave abierta, obra terminada, lote, reloj de entrada · est2: lente en la nave, lente en la obra, lento, —
// mar, som: esquina y escala de la membrana y de las sombras · dens: radio en sombra, separación/2.1 · map: esquina del mapa de distancias
export const COMUN = `
const float PI = 3.14159265; const vec3 CLARO = vec3(.13, .33, .74), OSCURO = vec3(.055, .17, .43), VIVO = vec3(.09, .36, .95);
vec3 aDis(vec3 P) { vec3 v = P - C.xyz; float w = dot(v, F.xyz); return vec3((dot(v, R.xyz) / w * C.w - F.w + .5) * 1440., (.3125 - dot(v, U.xyz) / w * C.w + R.w) * 1440., w); }
vec3 rayo(vec2 d) { return F.xyz + R.xyz * ((d.x / 1440. - .5 + F.w) / C.w) + U.xyz * ((.3125 + R.w - d.y / 1440.) / C.w); }
uint mezcla(uint h) { h ^= h >> 15; h *= 2246822519u; h ^= h >> 13; h *= 3266489917u; return h ^ (h >> 16); }
vec3 azar(uint h) { h = mezcla(h); return vec3(h & 1023u, (h >> 10) & 1023u, (h >> 20) & 1023u) / 1023.; }
vec4 fuera() { return vec4(2., 2., 2., 1.); }
float ajeno(vec2 p) { vec2 q = abs(p - vec2(25., 13.25)) - vec2(61., 52.75); return est.z * smoothstep(-.2, .5, max(q.x, q.y)); }`;
export const VSUELTA = `
out vec4 vc; out vec2 vr;
// punto redondo con orilla suave; los que miden menos de un pixel se aclaran en proporción
void punto(vec2 d, float r, vec3 c, float al) {
  vec2 px = (d - enc.xy) * enc.z; float rp = r * enc.z * enc.w; if (rp < .1 || al < .01) { gl_Position = fuera(); gl_PointSize = 1.; vc = vec4(0.); vr = vec2(0.); return; }
  al *= rp < .5 ? 3. * rp * rp / ((rp + .5) * (rp + .5) * (rp + .5)) : rp * rp / (rp * rp + .0833); gl_Position = vec4(px.x * pant.x - 1., 1. - px.y * pant.y, 0., 1.); float t = ceil(2. * rp + 1.5); gl_PointSize = t; vr = vec2(rp, t); vc = vec4(c, al);
}
vec3 tinta(float r) { return mix(CLARO, OSCURO, smoothstep(.22, .85, r / dens.y)); }`;
export const FS = `in vec4 vc; in vec2 vr; out vec4 o; void main() { float a = clamp(vr.x + .5 - length(gl_PointCoord - .5) * vr.y, 0., 1.) * vc.a; o = vec4(vc.rgb * a, a); }`;
