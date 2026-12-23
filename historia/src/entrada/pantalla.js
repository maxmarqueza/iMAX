// La pantalla de entrada: lo que se ve desde el primer instante, mientras la portada termina de cargar, y cómo se convierte en ella. Corre en un hilo aparte (obrero.js), así no se traba aunque la página esté ocupada; si el navegador no puede, corre en la página
// Empieza en un azul parejo, el de lo alto del cielo (el mismo que ya puso historia/entrada.css), y de ahí sale el paisaje, en una retícula de puntos muy finos. Los puntos toman su color de una imagen mínima (tools/ligera-entrada.mjs), así que no esperan a la portada; cuando la portada está lista, cada punto se vuelve una ventana a ella y se cierran los huecos
// azul: todo el campo a la vez, primero donde pega el sol · horizonte: una línea marca el horizonte y de ahí sale una ola de puntos de luz, con la nave ya terminada · plano: la nave trazada en líneas finas y luego el campo
const CAB = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\nuniform vec4 pant, lugar; uniform float t, ab, entra;\n";          // pant: ancho y alto (px css), dpr · lugar: dónde cae la toma: esquina, ancho y altura del horizonte (px css) · t: segundos desde que empezó · ab: segundos desde que la portada está lista (negativo: todavía no) · entra: opacidad general
const PLANA = "void main(){ gl_Position = vec4(vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0), 0.0, 1.0); }";
const fsPuntos = `
uniform sampler2D mini; uniform vec3 fase, raya; uniform float al, hay, paso, modo; out vec4 c;          // fase: cuánto ha brotado, cuánto se ha cerrado y si está esperando · raya: ancho, opacidad y resplandor de la línea del horizonte
const vec3 A0 = vec3(0.0, 95.0, 198.0) / 255.0, A1 = vec3(2.0, 100.0, 203.0) / 255.0, A2 = vec3(38.0, 120.0, 212.0) / 255.0;          // los azules de historia/src/natural/opciones.js
vec3 cielo(float h){ h = clamp(h, 0.0, 1.0); return mix(mix(A2, A1, smoothstep(-.02, .20, h)), A0, smoothstep(.25, 1.0, h)); }
float grano(vec2 p){ return fract(52.9829189 * fract(dot(floor(p), vec2(.06711056, .00583715)))); }
// el turno de cada punto: reparte parejo, para que en cualquier momento se vea una retícula ordenada
float orden(ivec2 p){ p &= 15; int x = p.x ^ p.y, r = 0; for (int i = 0; i < 4; i++) r = r << 2 | ((x >> i) & 1) << 1 | ((p.y >> i) & 1); return (float(r) + .5) / 256.0; }
void main(){
  vec2 p = vec2(gl_FragCoord.x, pant.y * pant.z - gl_FragCoord.y) / pant.z, o = vec2(floor(pant.x * .5), lugar.w), k = (p - o) / paso, id = floor(k), q = (k - id - .5) * paso, e = o + (id + .5) * paso;
  float hor = lugar.w, h = (hor - p.y) / hor, lejos = abs(p.y - hor), ax = abs(p.x - o.x), w = raya.x * pant.x * .60; vec3 b = mix(A0, cielo(h < 0.0 ? -h * 1.25 : h), smoothstep(0.0, .7, t)); b = mix(b, vec3(.66, .84, 1.0), raya.z * exp(-lejos / 34.0) * smoothstep(w, 0.0, ax));
  // el color del punto, de la imagen mínima; sin imagen, el punto solo espera a la portada
  vec2 u = vec2((e.x - lugar.x) / lugar.z, (e.y - lugar.y) / (lugar.z * al)); vec4 m = hay > .5 && u.x > 0.0 && u.x < 1.0 && u.y > 0.0 && u.y < 1.0 ? textureLod(mini, u, 0.0) : vec4(0.0);
  float hi = max(m.r, m.g), L = dot(m.rgb, vec3(.3, .6, .1)); m.rgb = min(m.rgb * (1.0 + .58 * smoothstep(.20, .52, (hi - m.b) / max(hi, .02)) * (1.0 - smoothstep(.03, .40, L))), vec3(m.a));
  float z = orden(ivec2(id)), g = modo > .5 ? .20 : .30, y = e.y > hor ? pow((e.y - hor) / (pant.y - hor), .62) : pow((hor - e.y) / hor, .80), v = modo > .5 ? .64 * y + .13 * pow(min(1.0, abs(e.x - o.x) / (pant.x * .5)), 1.6) + .23 * z : .72 * z + .20 * (1.0 - smoothstep(.02, .42, L)) + .08 * min(y, 1.0);
  float s = clamp((fase.x * (1.0 + g) - v) / g, 0.0, 1.0), f = clamp((fase.y * (1.0 + g) - v) / g, 0.0, 1.0), r = paso * (.47 * (1.0 - (1.0 - s) * (1.0 - s)) * (1.0 - .24 * fase.z * (1.0 - f) * (.5 + .5 * sin(t * 2.3 - y * 9.0 + e.x * .006))) + .27 * f * f * (3.0 - 2.0 * f));          // mientras espera, una ola suave recorre los puntos
  float on = s > 0.0 ? clamp((r - length(q)) * pant.z + .5, 0.0, 1.0) : 0.0, real = smoothstep(0.0, .5, f); vec3 col = m.rgb + b * (1.0 - m.a); if (modo > .5) col = mix(col, vec3(1.0, .985, .94), m.a * .9 * pow(1.0 - s, 1.4));
  c = vec4(b * (1.0 - on) + col * on * (1.0 - real), 1.0 - on * real);
  // la ola también se ve en el cielo: puntos blancos muy chicos que se prenden y se apagan al pasar
  if (modo > .5 && s > 0.0 && s < 1.0 && m.a < .5 && z < .30) { float n = 4.0 * s * (1.0 - s); c = mix(c, vec4(1.0), .80 * n * clamp((paso * .34 * n - length(q)) * pant.z + .5, 0.0, 1.0)); }
  c = mix(c, vec4(1.0), raya.y * smoothstep(w, w * .30, ax) * clamp((.55 - lejos) * pant.z + .5, 0.0, 1.0)); c.rgb += (grano(gl_FragCoord.xy) - .5) / 255.0 * c.a; c *= entra;
}`;
// ---- las líneas del plano (tools/plano-entrada.mjs)
const vsLinea = `
layout(location=0) in vec4 a; layout(location=1) in vec3 b; uniform float dura, av, campo, ancho; out float va, vl; out vec2 vs;
void main(){
  float n = b.x * dura, L = length(a.zw) * lugar.z, s = clamp((t - n) / (.10 + min(.34, L * .0009)), 0.0, 1.0); s = 1.0 - (1.0 - s) * (1.0 - s); vec2 A = lugar.xy + a.xy * lugar.z, B = A + a.zw * lugar.z * s, m = lugar.xy + (a.xy + a.zw * .5) * lugar.z, d = B - A; float l = length(d); d = l > .01 ? d / l : vec2(1.0, 0.0);
  // mientras espera, una luz recorre el plano; después, cada línea se borra cuando la pieza real llega a su lugar
  float bri = t > dura + .35 && ab < 0.0 ? exp(-pow((m.x - mix(-.15, 1.25, fract((t - dura - .35) / 2.3)) * pant.x) / (pant.x * .055), 2.0)) : 0.0, sale = b.y < .01 ? 1.0 - campo : 1.0 - smoothstep(b.y - .02, b.y + .085, av), cerca = b.y < .01 ? 0.0 : smoothstep(b.y - .16, b.y, av);
  va = b.z * (s > 0.0 ? 1.0 : 0.0) * sale * (1.22 + 1.1 * bri + .55 * (1.0 - s) + .25 * campo + .5 * cerca) * entra; vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1) * 2.0 - 1.0); float w = ancho * .5 + 1.0 / pant.z; vl = l; vs = vec2(mix(-1.0 / pant.z, l + 1.0 / pant.z, q.x), q.y * w);
  vec2 p = A + d * vs.x + vec2(-d.y, d.x) * vs.y; gl_Position = va > .003 ? vec4(p.x / pant.x * 2.0 - 1.0, 1.0 - p.y / pant.y * 2.0, 0.0, 1.0) : vec4(2.0, 2.0, 2.0, 1.0);
}`;
const fsLinea = "in float va, vl; in vec2 vs; uniform float ancho; out vec4 c; void main(){ float k = clamp((ancho * .5 - abs(vs.y)) * pant.z + .5, 0.0, 1.0) * clamp(vs.x * pant.z + 1.0, 0.0, 1.0) * clamp((vl - vs.x) * pant.z + 1.0, 0.0, 1.0); c = vec4(.95, .975, 1.0, 1.0) * min(1.0, k * va); }";

const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), suave = (v) => { v = lim(v); return v * v * (3 - 2 * v); };
// en segundos. campo: cuándo empiezan los puntos · brota: cuánto tardan · min: lo más pronto que se cierran (si la portada ya está) · cierra: cuánto tardan en cerrarse · texto: cuándo entran el menú y el título · obra: cuánto después de cerrarse empieza la construcción · en: en qué momento de la portada entra (sin él, se construye desde el principio) · traza: cuánto tarda el plano
export const TIEMPO = { azul: { campo: .30, brota: .90, min: .85, cierra: .75, texto: 1.05, obra: .25 }, horizonte: { campo: .55, brota: 1.15, min: 1.0, cierra: 1.10, texto: 1.45, obra: 0, en: 6.6 }, plano: { campo: 1.15, brota: .85, min: 1.70, cierra: .75, texto: .20, obra: .25, traza: 1.10 } };

export function crearPantalla(lienzo, tipo) {
  const gl = lienzo.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "high-performance" }); if (!gl) throw new Error("sin WebGL2");
  const T = TIEMPO[tipo], E = { W: 0, H: 0, d: 1, al: 1, lugar: [0, 0, 1, 1] }, prog = (vs, fs) => {
    const p = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(k); gl.shaderSource(o, CAB + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(tipo + ": " + gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(tipo + ": " + gl.getProgramInfoLog(p)); const u = {};
    return (o) => { gl.useProgram(p); const v = { pant: [E.W, E.H, E.d, 0], lugar: E.lugar, ...o }; for (const k in v) { const l = (u[k] ??= gl.getUniformLocation(p, k) || false), x = v[k]; if (l) x.length ? gl[`uniform${x.length}fv`](l, x) : gl.uniform1f(l, x); } };
  };
  const bufer = (lugar, d, n, tipoD, norma) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); gl.enableVertexAttribArray(lugar); gl.vertexAttribPointer(lugar, n, tipoD, norma, 0, 0); gl.vertexAttribDivisor(lugar, 1); };
  const puntos = prog(PLANA, fsPuntos), lineas = tipo === "plano" ? prog(vsLinea, fsLinea) : null, nada = gl.createVertexArray(), va = gl.createVertexArray(), tx = gl.createTexture(); let n = 0, hay = 0;
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindTexture(gl.TEXTURE_2D, tx); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  return { E, T,
    mide(o) { Object.assign(E, o); lienzo.width = Math.round(E.W * E.d); lienzo.height = Math.round(E.H * E.d); },
    mini(img) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); hay = 1; },
    datos(b) {
      const d = new Uint8Array(b), m = new DataView(b).getUint32(0, true), a = new Float32Array(m * 4), z = new Uint8Array(m * 3), q = (c, i) => { const v = d[4 + m * 2 * c + i] | d[4 + m * (2 * c + 1) + i] << 8; return v > 32767 ? v - 65536 : v; }; let x = 0, y = 0;
      for (let i = 0; i < m; i++) { x += q(0, i); y += q(1, i); a.set([x / 8192, y / 8192, q(2, i) / 8192, q(3, i) / 8192], i * 4); z.set([d[4 + m * 8 + i], d[4 + m * 9 + i], d[4 + m * 10 + i]], i * 3); } gl.bindVertexArray(va); bufer(0, a, 4, gl.FLOAT, false); bufer(1, z, 3, gl.UNSIGNED_BYTE, true); gl.bindVertexArray(null); n = m;
    },
    // t: desde que empezó · tp: desde que pueden brotar los puntos · ab: desde que pueden cerrarse · av: avance de la obra (0 a 1.3), para borrar cada línea a su tiempo · entra: opacidad. Regresa si ya no hace falta
    pinta(t, tp, ab, av, entra = 1, tl = t) {
      const { W, H, d } = E; if (!W) return false; gl.viewport(0, 0, lienzo.width, lienzo.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.bindVertexArray(nada); const ola = tipo === "horizonte", x = lim(tp / T.brota), y = lim(ab / T.cierra), cerrado = y >= 1;
      if (!cerrado) { puntos({ t, ab, entra, al: E.al, hay, modo: ola ? 1 : 0, paso: Math.max(2, Math.round((W < 700 ? 2.35 : 2.5) * d)) / d, fase: [ola ? x * .35 + suave(x) * .65 : x * .5 + suave(x) * .5, ola ? y * .35 + suave(y) * .65 : suave(y), suave((tp - T.brota - .1) / .7) * (1 - suave(ab / .3))], raya: ola ? [1 - (1 - lim(t / .62)) ** 3, .95 * suave(t / .2) * (1 - suave((tp - .12) / .55)), .55 * suave(t / .5) * (1 - suave((tp - .1) / .8))] : [0, 0, 0] }); gl.drawArrays(gl.TRIANGLES, 0, 3); }
      if (lineas && n) { gl.bindVertexArray(va); lineas({ t: tl, ab, entra, dura: T.traza, av, campo: suave((tp - .1) / .8), ancho: Math.max(W < 700 ? .62 : .80, 1 / d) }); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); }
      gl.bindVertexArray(null); return ab > T.cierra + .1 && (!lineas || av > 1.2);
    } };
}
