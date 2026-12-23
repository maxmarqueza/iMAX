// Las partículas del parque. Cada una sabe su lugar en metros, así que las ondas, el viento y la apertura del techo pasan en el espacio y no en la pantalla
import { COMUN, VSUELTA, FS } from "./comun.js";
import { IW0, IW1, PX0, PY0 } from "./datos.js";
const VS = `
layout(location = 0) in uvec4 a; uniform sampler2D tCampo, tSombra, tMascara; ${VSUELTA}
const vec2 GATE = vec2(7., -34.);
void main() {
  vec2 d = vec2(a.xy) * .0625 + vec2(${PX0.toFixed(1)}, ${PY0.toFixed(1)}); float w = 1. / (${IW0.toFixed(8)} + ${(IW1 - IW0).toFixed(8)} * float(a.z) / 4095.), r = float(a.w & 255u) / 128., al = 1.; uint s = a.w >> 8, g = s & 7u, k = s >> 3; vec3 h = azar(a.x * 1597334677u ^ a.y * 3812015801u ^ g);
  vec3 P = C.xyz + rayo(d) * w; float piso = step(P.z, .45);
  // 1 y 2: techo que se abre · 3 y 4: nave en obra · 5: se quita en los dos casos. Lo que se quita se levanta y se deshace; lo que aparece, se junta
  if (g > 0u) {
    // el techo son 24 módulos: cada uno sube entero cuando le toca. Lo de adentro se ve por el hueco de su módulo
    vec3 ry = rayo(d); vec2 mm = vec2(12., 11.55), X = P.z > 11.5 && g == 1u ? P.xy : C.xy + ry.xy * ((12.2 - C.z) / ry.z), ce = floor((X - vec2(0., 13.8)) / mm), cc = (ce + .5) * mm + vec2(0., 13.8); bool md = (g < 3u || g == 5u) && ce.x > -1. && ce.x < 6. && ce.y > -1. && ce.y < 4.;
    float u = md ? (ce.x + (3. - ce.y) * .8) * .09 : clamp(P.x / 72., 0., 1.) * .5 + h.x * .25, ka = smoothstep(0., 1., est.x * 1.75 - u), kb = smoothstep(0., 1., est.y * 1.75 - u), kk = g == 5u ? max(ka, kb) : g > 2u ? kb : ka, l = md ? 1. - smoothstep(tap.z * .62, tap.z + .01, distance(cc, tap.xy)) : 0.; kk = max(kk, l);
    if (g == 1u && md && kk < .5 && P.z > 11.5 && tap.z > 1.) { vec2 q = (X - cc) / mm, e = abs(q); bool ex = (.5 - e.x) * mm.x < (.5 - e.y) * mm.y; vec2 ve = cc + (ex ? vec2(sign(q.x) * mm.x, 0.) : vec2(0., sign(q.y) * mm.y)); float o = min((.5 - e.x) * mm.x, (.5 - e.y) * mm.y); if (o < .16) r = max(r, .56 * dens.y * smoothstep(.5, .9, 1. - smoothstep(tap.z * .62, tap.z, distance(ve, tap.xy)))); }
    if (md && kb < .01) { if (g == 2u) r *= smoothstep(.35, .9, kk); else { r *= 1. - smoothstep(.25, .9, kk); P.z += 6. * kk; } }
    else if (g == 1u || g == 3u || g == 5u) { r *= 1. - smoothstep(.12, .85, kk); P.z += 11. * kk * kk * (.3 + .7 * h.x); P.xy += (h.yz - .5) * 4. * kk * kk; } else { r *= smoothstep(.2, .95, kk); P.z += (1. - kk) * (g == 4u ? 12. * h.x + 2. : 3. * h.x); P.xy += (h.yz - .5) * 3. * (1. - kk); }
    if (r < .05) { punto(vec2(0.), 0., vec3(0.), 0.); return; }
  }
  // sombra de lo que se mueve: los puntos del piso crecen
  if (piso > .5 && k != 3u) { float so = texture(tSombra, (P.xy - som.xy) * som.zw).r; r = mix(r, max(r, k == 0u ? dens.x : r * 1.35), so); }
  // membrana: sube el punto y lo engorda, sin llegar a empastarse
  float hh = texture(tCampo, (P.xy - mar.xy) * mar.zw).r, cr = max(0., hh); P.z += hh * (k == 3u || piso > .5 ? 1. : .30); r = max(r * (1. + clamp(hh * .5, -.35, .25)), min(r + cr * .66 * dens.y, .84 * dens.y));
  // sombra de nubes que pasan despacio
  if (k != 3u) r *= 1. + .24 * smoothstep(.30, .85, sin(P.x * .019 + L.w * .13 + sin(P.y * .013) * 1.7) * sin(P.y * .021 - L.w * .08 + sin(P.x * .011 + 1.) * 1.9));
  if (k == 1u) { float b = L.w * 1.5 - P.x * .09 + P.y * .05; P.x += (sin(b) * .5 + sin(b * 2.3 + h.x * 6.) * .5) * .11 * min(1., P.z * .3); P.z += sin(b * 1.7 + h.y * 6.) * .05 * est2.z; }
  // lote delimitado: lo demás se aclara
  if (est.z > 0.) { float f = ajeno(P.xy); r *= 1. - .22 * f; al *= 1. - .60 * f; }
  // entrada: de la retícula del terreno a su lugar, en una onda que sale del acceso
  if (est.w < 2.9) {
    float D = distance(P.xy, GATE), t = clamp((est.w - .10 - D / 260.) / (.70 + .25 * h.y), 0., 1.), e = 1. - pow(1. - t, 3.); vec3 N = vec3(floor(P.xy / 8. + .5) * 8., 0.), Q = mix(N, P, e); float z = sin(e * PI); Q.z += z * (3. + 11. * h.x); Q.xy += (h.yz - .5) * 7. * z; P = Q; r = mix(h.x < .05 ? .55 * dens.y : 0., r, smoothstep(.02, .6, e));
  }
  vec3 p = aDis(P); vec2 px = (p.xy - enc.xy) * enc.z; vec4 m = texture(tMascara, px * pant.zw);
  // hacia el texto las partículas se sueltan: cada vez hay menos, más chicas y flotando
  if (k == 3u) { r *= sqrt(m.g); al *= (1. - smoothstep(420., 800., p.z) * .8) * smoothstep(0., .35, m.g); } else if (m.r < .996) { float s = 1. - m.r, c = h.z * .86; r *= smoothstep(c, c + .14, m.r) * (1. - .35 * s); s *= s; p.xy += (vec2(h.x, h.y) - vec2(.62, .60)) * vec2(26., 16.) * s + vec2(sin(L.w * .7 + h.x * 40.), cos(L.w * .6 + h.y * 40.)) * 2.5 * s; }
  punto(p.xy, k == 5u ? r * 1.22 : r, mix(k == 5u ? OSCURO : tinta(r), VIVO, min(.80, cr * 2.6)), al);
}`;
export function crearQuietas(G, B, P) {
  const { gl } = G, prog = G.programa("quietas", VS, FS, {}, B.glsl + COMUN), vao = G.vao([[0, G.bufer(P.d), 4, gl.UNSIGNED_SHORT, "entero", 8, 0]]);
  return { prog, pinta(tex) { prog.usa(tex); gl.bindVertexArray(vao); gl.drawArrays(gl.POINTS, 0, P.n); } };
}
