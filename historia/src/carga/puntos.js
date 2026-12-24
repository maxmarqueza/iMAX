// Los puntos con que sale la portada: miles de partículas blancas muy finas, en retícula, que la dibujan completa sobre el azul y luego toman su color. Todo se calcula en la tarjeta de video, en una sola pasada muy ligera, para que corra parejo aunque la computadora esté ocupada
// Cada punto tiene su turno (según la luz de la portada en ese lugar) y aparece poco a poco: nada se prende de golpe. El color hace lo mismo en los huecos, entre los puntos blancos, y al final los blancos se vuelven parte del dibujo
import { vsPlana } from "../natural/glsl.js";
// FILO y RADIO: cuánto se marcan las orillas y a qué distancia (px css) · CALOR: cuánto cuenta lo dorado del campo, para que se vean las lomas
const FILO = 1.05, RADIO = 9, CALOR = .55, TOPE = 1.65;
// luz → qué parte de los cuadritos lleva punto. Los tramos planos son retículas parejas: 1/16 el cielo, 1/4 el patio, 1/2 la fachada; de ahí para arriba, las orillas y las columnas, que quedan en línea blanca
const CURVA = [[.20, 0], [.285, .0645], [.365, .0665], [.44, .115], [.56, .19], [.62, .252], [.75, .262], [.86, .496], [1.05, .51], [1.15, .78], [1.25, 1]];
const COMUN = `
int orden(ivec2 p){ int x = p.x ^ p.y, y = p.y, r = 0; for (int b = 0; b < 4; b++) r = r << 2 | ((x >> b) & 1) << 1 | ((y >> b) & 1); return r; }
float azar(ivec2 p, uint s){ uint h = uint(p.x) * 1597334677u ^ uint(p.y) * 3812015801u ^ s; h = (h ^ h >> 15) * 2654435769u; h ^= h >> 13; return float(h >> 8) / 16777216.0; }
`;
// la luz de cada cuadrito: el promedio exacto de los puntos de pantalla que tapa
const fsLuz = `uniform sampler2D tE; uniform vec4 m; out vec4 o;
void main(){ ivec2 p = ivec2(gl_FragCoord.xy), M = ivec2(m.xy); int c = int(m.z); vec3 s = vec3(0.0); for (int j = 0; j < c; j++) for (int i = 0; i < c; i++) s += texelFetch(tE, clamp(ivec2(p.x * c + i, M.y - 1 - p.y * c - j), ivec2(0), M - 1), 0).rgb; s /= float(c * c); o = vec4((s.r * .45 + s.g * .5 + s.b * .15 + max(0.0, s.r - s.b) * ${CALOR}) / ${TOPE}, 0.0, 0.0, 1.0); }`;
const fsDifumina = `uniform sampler2D tL; uniform vec4 m; out vec4 o;
void main(){ ivec2 p = ivec2(gl_FragCoord.xy), M = ivec2(m.xy) - 1, d = ivec2(m.w, 1.0 - m.w); int n = int(m.z); float s = 0.0, k = 0.0; for (int i = -n; i <= n; i++) { float g = exp(-2.2 * float(i * i) / float(n * n)); s += g * texelFetch(tL, clamp(p + d * i, ivec2(0), M), 0).r; k += g; } o = vec4(s / k, 0.0, 0.0, 1.0); }`;
// cuántos puntos le tocan: lo claro junto a lo oscuro se marca más, y las orillas de la nave salen en línea. Se guarda la raíz, para no perder precisión en lo más ralo
const fsReparte = `uniform sampler2D tL, tB; out vec4 o; const vec2 K[${CURVA.length}] = vec2[](${CURVA.map(([a, b]) => `vec2(${a.toFixed(4)}, ${b.toFixed(4)})`)});
void main(){ ivec2 p = ivec2(gl_FragCoord.xy); float L = texelFetch(tL, p, 0).r, b = texelFetch(tB, p, 0).r, d = K[0].y; L = (L + (L - b) * ${FILO}) * ${TOPE}; for (int i = 1; i < ${CURVA.length}; i++) if (L > K[i - 1].x) d = mix(K[i - 1].y, K[i].y, clamp((L - K[i - 1].x) / (K[i].x - K[i - 1].x), 0.0, 1.0)); o = vec4(sqrt(d), 0.0, 0.0, 1.0); }`;
// m: alto de la pantalla y lado del cuadrito (px reales) · av: avance de los puntos, del color, mezcla entre el reparto anterior y el nuevo, y la retícula de la espera · v: cuánto tarda cada punto en aparecer y cuánto se desfasa del de junto (primero los blancos, luego el color)
const fsPuntos = (redondos) => COMUN + `uniform sampler2D tE, tA, tD; uniform vec4 m, av, v; uniform vec3 azul; ${redondos ? "uniform sampler2D iT; uniform vec4 lugar; uniform vec3 np; " : ""}out vec4 o;
void main(){
  ivec2 f = ivec2(gl_FragCoord.xy), q = ivec2(f.x, int(m.x) - 1 - f.y); int c = int(m.y); ivec2 p = q / c; vec2 r = vec2(q - p * c) + .5 - .5 * float(c); float z = azar(p, 7u), z2 = azar(p, 91u);
  float d = mix(texelFetch(tA, p, 0).r, texelFetch(tD, p, 0).r, av.z), t = (float(orden(p)) + .5) / 256.0; d *= d; float va = clamp((d - t) * 512.0 + .5, 0.0, 1.0), b = min(t / max(d, 1e-4), 1.0), w = va * smoothstep(0.0, v.x, av.x * (1.0 + v.x + v.y) - b - v.y * z);
  if (orden(p) < 1) w = max(w, av.w * mix(1.0 - smoothstep(.15, .6, av.x), 1.0, va));
  float R = float(c) * .5, s = c > 2 ? clamp(mix(R, R * 1.5, smoothstep(.2, .6, d)) * (.55 + .45 * w) - length(r) + .5, 0.0, 1.0) : 1.0; vec3 a = mix(azul, vec3(1.0), w * s);
  float e = (float(orden(p + ivec2(13, 11))) + .5) / 256.0, k = av.y * (1.0 + v.z + v.w), n = smoothstep(0.0, v.z, k - mix(e, .30 + .70 * e, w) - v.w * z2);
${redondos ? REDONDOS : ""}  o = vec4(mix(a, texelFetch(tE, f, 0).rgb, n), 1.0);
}`;
// cuando la nave se queda en puntos (estilos.js), los blancos que la dibujan son esos mismos: en su lugar exacto, más grandes donde hay más luz; aparecen uno por uno y luego cada uno toma su color, sin cambiar de lugar. np: alto de la imagen, puntos de pantalla por px css y separación
const REDONDOS = `
  vec2 g = vec2(q) + .5, u = (g / np.y - lugar.xy) / lugar.z; u.y /= np.x; float nv = u.x > 0.0 && u.x < 1.0 && u.y > 0.0 && u.y < 1.0 ? smoothstep(.25, .75, texture(iT, u).b) : 0.0;
  if (nv > 0.0) {
    ivec2 l = ivec2(floor(g / np.z)); vec2 ce = (vec2(l) + .5) * np.z; float D = 0.0; for (int i = 0; i < 4; i++) { ivec2 h = ivec2(ce + (vec2(i & 1, i >> 1) - .5) * np.z * .5) / c; D += mix(texelFetch(tA, h, 0).r, texelFetch(tD, h, 0).r, av.z) * .25; } D *= D;
    float t1 = (float(orden(l)) + .5) / 256.0, y1 = azar(l, 7u), y2 = azar(l, 91u), w1 = smoothstep(0.0, v.x * 1.5, av.x * (1.0 + v.x * 1.5 + v.y) - t1 - v.y * y1), R1 = np.z * (D < .6 ? .564 * sqrt(D) : mix(.437, .74, (D - .6) / .4)), s1 = clamp(R1 * (.35 + .65 * w1) - length(g - ce) + .5, 0.0, 1.0) * min(1.0, R1 * 1.4);
    float e1 = (float(orden(l + ivec2(5, 11))) + .5) / 256.0; a = mix(a, mix(azul, vec3(1.0), w1 * s1), nv); n = mix(n, smoothstep(0.0, v.z, k - .12 - .88 * e1 - v.w * y2), nv);
  }
`;
export function crearPuntos(G, azul, redondos) {          // redondos: () => { iT, lugar, np } si la nave se queda en puntos
  const { gl } = G, P = { luz: G.programa("luz", vsPlana, fsLuz), difumina: G.programa("difumina", vsPlana, fsDifumina), reparte: G.programa("reparte", vsPlana, fsReparte), puntos: G.programa("puntos", vsPlana, fsPuntos(!!redondos)) }, nada = gl.createVertexArray(), fb = gl.createFramebuffer(), rgb = [1, 3, 5].map((i) => parseInt(azul.slice(i, i + 2), 16) / 255), T = {}; let W = 0, H = 0, c = 0, w = 0, h = 0, r = 0;
  const textura = (k, w, h, f) => { if (T[k]) gl.deleteTexture(T[k]); const t = T[k] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, f, w, h); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.NEAREST); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); };
  const pasa = (p, a, ancho, alto, tex, val) => { gl.bindFramebuffer(gl.FRAMEBUFFER, a ? fb : null); p.usa(tex).pon(val); if (a) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, a, 0); gl.viewport(0, 0, ancho, alto); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.SCISSOR_TEST); gl.bindVertexArray(nada); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); };
  const S = { P,
    // el tamaño de la pantalla y de cada cuadrito (px css)
    talla(lado, dpr) { const n = Math.max(1, Math.round(lado * dpr)), a = gl.drawingBufferWidth, b = gl.drawingBufferHeight; if (a === W && b === H && n === c) return; W = a; H = b; c = n; w = Math.ceil(W / c); h = Math.ceil(H / c); r = Math.max(2, Math.round(RADIO * dpr / c)); textura("escena", W, H, gl.RGBA8); for (const k of ["luz", "x", "y", "ayer", "hoy"]) textura(k, w, h, gl.R8); },
    // se queda con una copia de lo que se acaba de pintar: es la portada que va a salir
    copia() { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.escena); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, W, H); },
    // reparte los puntos según la luz de esa copia
    mira() { [T.ayer, T.hoy] = [T.hoy, T.ayer]; pasa(P.luz, T.luz, w, h, { tE: T.escena }, { m: [W, H, c, 0] }); pasa(P.difumina, T.x, w, h, { tL: T.luz }, { m: [w, h, r, 1] }); pasa(P.difumina, T.y, w, h, { tL: T.x }, { m: [w, h, r, 0] }); pasa(P.reparte, T.hoy, w, h, { tL: T.luz, tB: T.y }, {}); gl.bindFramebuffer(gl.FRAMEBUFFER, null); },
    // blanco y color: de 0 a 1 · mezcla: del reparto anterior al nuevo · reticula: qué tanto se ve ya la de la espera
    pon({ blanco, color = 0, mezcla = 1, reticula = 0 }) { const { iT, ...mas } = redondos?.() || {}; pasa(P.puntos, null, W, H, { tE: T.escena, tA: T.ayer, tD: T.hoy, iT }, { m: [H, c, 0, 0], av: [blanco, color, mezcla, reticula], v: S.v, azul: rgb, ...mas }); },
    // deja listos sus programas con dibujos que no se ven (ver calienta en motor.js)
    calienta: [(usa, nada) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, 1, 1); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.viewport(0, 0, 1, 1); gl.disable(gl.DEPTH_TEST); for (const p of [P.luz, P.difumina, P.reparte]) { usa(p); gl.bindVertexArray(nada); gl.drawArrays(gl.TRIANGLES, 0, 3); } gl.bindFramebuffer(gl.FRAMEBUFFER, null); usa(P.puntos); gl.bindVertexArray(nada); gl.drawArrays(gl.TRIANGLES, 0, 3); }],
    v: [.24, .16, .34, .14], suelta() { for (const k in T) { gl.deleteTexture(T[k]); delete T[k]; } W = 0; },
  };
  return S;
}
