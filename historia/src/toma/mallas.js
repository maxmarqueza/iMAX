// Lo que se dibuja en vivo encima de la toma: estructura que se arma, camiones, montacargas, gente, robots, cajas y extractores. Misma luz que las placas.
import { GLSL, SOMBRAS } from "./comun.js";
const VS = /* glsl */`
layout(location = 0) in vec4 aP; layout(location = 1) in vec4 aN; layout(location = 2) in vec4 aC;
layout(location = 3) in vec4 m0; layout(location = 4) in vec4 m1; layout(location = 5) in vec4 m2; layout(location = 6) in vec4 aT; layout(location = 7) in vec4 aA;
uniform float uEsc; uniform int uModo; uniform vec2 uArma;
out vec3 vP, vN; out vec4 vC; flat out vec4 vT; out float vO; flat out float vF;
void giraX(inout vec3 p, inout vec3 n, float z, float a){ float c = cos(a), s = sin(a); p.z -= z; p.yz = vec2(p.y * c - p.z * s, p.y * s + p.z * c); p.z += z; n.yz = vec2(n.y * c - n.z * s, n.y * s + n.z * c); }
float sale3(float t){ t = clamp(t, 0.0, 1.0); return 1.0 - pow(1.0 - t, 3.0); }
void main(){
  vec3 p = aP.xyz * uEsc, n = aN.xyz; int q = int(aP.w + 0.5); vT = aT; vF = aA.w;
  if (uModo == 1) {                                                       // gente caminando: cadera, rodilla y hombro
    float f = aA.x, k = aA.y; p.z += abs(cos(f)) * 0.025 * k;
    if (q >= 1 && q <= 4) { float g = f + (q > 2 ? 3.14159 : 0.0); if (q == 2 || q == 4) giraX(p, n, 0.458, -(0.12 + 0.95 * pow(max(cos(g), 0.0), 1.4)) * k); giraX(p, n, 0.88, sin(g) * 0.46 * k); }
    else if (q >= 5) giraX(p, n, 1.38, sin(f + (q == 5 ? 3.14159 : 0.0)) * 0.55 * k);
  } else if (uModo == 2) { float c = cos(aA.x), s = sin(aA.x); if (p.z > aA.y) { p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c); n.xy = vec2(n.x * c - n.y * s, n.x * s + n.y * c); } }   // giro sobre su eje
  else if (uModo == 3 && q == 1) p.z += aA.x;                               // horquillas
  vec3 P = vec3(dot(m0, vec4(p, 1.0)), dot(m1, vec4(p, 1.0)), dot(m2, vec4(p, 1.0))), N = vec3(dot(m0.xyz, n), dot(m1.xyz, n), dot(m2.xyz, n)); float al = aT.a;
  if (uModo == 4) {                                                       // la estructura llega con grúa: baja, frena y se asienta
    float t = (uArma.x * (1.0 + aA.y) - aA.x) / aA.y; if (t <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } float e = 1.0 - sale3(t); vec3 o = vec3(m0.w, m1.w, m2.w); al = smoothstep(0.0, 0.30, t);
    if (e > 0.0005) { float g = aA.z * e; vec3 r = P - o; if (abs(aA.z) > 0.0) { float c = cos(g), s = sin(g); r = vec3(r.x * c - r.y * s, r.x * s + r.y * c, r.z); N = vec3(N.x * c - N.y * s, N.x * s + N.y * c, N.z); } P = o + r + vec3(0.0, 0.0, 1.0) * e * aA.w + vec3(2.0, -1.5, 0.0) * e; }
  }
  vP = P; vN = N; vC = vec4(aC.rgb, floor(aC.a * 255.0 + 0.5)); vO = max(aN.w, 0.0); vT.a = al;
  #ifdef SOMBRA
    gl_Position = al < 0.5 ? vec4(2.0, 2.0, 2.0, 1.0) : uVL * vec4(P, 1.0);
  #else
    gl_Position = uVP * vec4(P, 1.0); gl_Position.z -= 0.00012 * gl_Position.w;
  #endif
}`;
const FS = /* glsl */`
in vec3 vP, vN; in vec4 vC; flat in vec4 vT; in float vO; flat in float vF; out vec4 sale;
uniform sampler2D tCc, tCl, tOc, tOl, tAper, tLogos; uniform int uModo; ${SOMBRAS}
vec2 aUv(vec2 s){ return vec2((s.x - uPlaca.x) / (uPlaca.z - uPlaca.x), (uPlaca.w - s.y) / (uPlaca.w - uPlaca.y)); }
vec2 en(vec4 c, vec2 uv){ return (uv - c.xy) / (c.zw - c.xy); }
vec2 enPlaca(vec3 P){ vec3 r = P - uC0.xyz; return aUv(vec2(dot(r, uX.xyz), dot(r, uY.xyz)) / dot(r, uF.xyz)); }
vec3 cielo(vec3 d){ return mix(vec3(0.405, 0.418, 0.44), vec3(0.27, 0.34, 0.44), smoothstep(0.0, 0.75, d.z)); }
// lo que se refleja en la pintura y el cromo: cielo claro, franja oscura de naves en el horizonte y el piso
vec3 entorno(vec3 d){ vec3 a = mix(vec3(0.72, 0.75, 0.79), vec3(0.22, 0.33, 0.52), smoothstep(0.06, 0.80, d.z)); return mix(vec3(0.085, 0.090, 0.10), a, smoothstep(0.015, 0.085, d.z + 0.02 * sin(d.x * 9.0))); }
void main(){
  #ifdef OBRA
    if (uModo == 4 && uObra.z > 0.0 && vP.x + ruido(vP.xy * 0.5) * 2.0 - uObra.z * 80.0 + 2.0 < 0.0) discard;                      // ya viene en la toma
  #endif
  vec3 N = normalize(vN), V = normalize(vP - uC1.xyz); if (dot(N, V) > 0.0) N = -N; int c = int(vC.a + 0.5); vec3 al = vC.rgb * vC.rgb; float br = 0.0, me = 0.0; vec3 em = vec3(0.0);
  if (c == 1) { al *= vT.rgb; br = 0.05; } else if (c == 2) { me = 0.85; br = 0.6; } else if (c == 3) { br = 0.025; } else if (c == 4) { br = 0.09; al = vec3(0.012, 0.015, 0.02); }
  else if (c == 5) em = vec3(1.0, 0.95, 0.86) * vF * (0.35 + 7.0 * uSol.w); else if (c == 6) em = vec3(1.0, 0.05, 0.03) * vF * (0.10 + 1.6 * uSol.w); else if (c == 7) em = vec3(1.0, 0.42, 0.05) * vF * (0.10 + 1.4 * uSol.w);
  else if (c == 8) { al = texture(tLogos, vec2(vC.r, 1.0 - vC.g)).rgb; al = pow(al, vec3(2.2)) * 0.80; br = 0.03; } else if (c == 10) em = vec3(0.35, 0.65, 1.0) * 0.9; else if (c == 11) em = vec3(1.0, 0.96, 0.9) * (0.6 + 3.0 * uKL.r);
  bool in_ = dentro(vP), co = !in_ && vP.y > 0.0 && vP.y < 13.8 && vP.x > 12.0 && vP.x < 72.0; float ab = in_ ? mix(0.30, 1.0, textureLod(tAper, vec2(vP.x / 72.0, (vP.y + 3.2) / 46.1), 0.0).r) : co ? mix(0.75, 0.22, smoothstep(0.0, 6.0, vP.y)) : 1.0;
  float ao = vO * ab, nl = max(dot(N, uSol.xyz), 0.0); vec3 amb = mix(vec3(0.165, 0.172, 0.18), vec3(0.32, 0.37, 0.44), 0.5 + 0.5 * N.z) * uKC.rgb * ao, s = vec3(0.0), R = reflect(V, N); float som_ = 1.0;
  if (uKS.a > 0.0) { vec3 q = aSol(vP + N * 0.10 + uSol.xyz * 0.12); som_ = som(tSomA, q, 1.3) * som(tSomB, q, 1.5) * (in_ ? 1.0 : nube(vP.xy)); s = (vec3(1.97, 1.77, 1.50) * nl * som_ + vec3(0.40, 0.355, 0.29) * (0.55 - 0.45 * N.z) * ao) * uKS.rgb; }
  // lámparas: la luz que ya cae en el piso debajo de cada cosa
  vec2 g = enPlaca(vec3(vP.xy, in_ ? 0.05 : 0.0)); vec3 lu;
  if (in_) { vec2 q = en(uCajaO, g); lu = dec(textureLod(tOl, q, 5.0).rgb, KL) / max(dec(textureLod(tOc, q, 5.0).rgb, KC), vec3(0.05)) * 0.36 * mix(0.62, 1.0, uSol.w); } else { vec2 q = en(uCajaC, g); lu = dec(textureLod(tCl, q, 5.0).rgb, KL) / max(dec(textureLod(tCc, q, 5.0).rgb, KC), vec3(0.05)) * 0.36 * (uKL.a > 0.0 ? prende(vP) : 0.0); }
  lu = min(lu, vec3(3.0)) * (vP.z > 8.6 ? 0.0 : 1.0) * uKL.rgb * (0.55 + 0.45 * N.z) * mix(vO, 1.0, 0.25);
  float fr = pow(1.0 - max(dot(-V, N), 0.0), 5.0); vec3 F = mix(vec3(max(br, 0.02)) + fr * (c == 0 || c == 3 ? 0.10 : 0.75), al, me), L = al * (1.0 - me) * (amb + s + lu) + F * ((c == 1 || c == 2 || c == 4 ? entorno(R) : cielo(R)) * uKC.rgb * ao * 1.05 + vec3(0.42, 0.37, 0.31) * uKS.rgb * smoothstep(0.15, -0.5, R.z) * ao + lu * 0.6) + em;
  if (c == 1 || c == 2 || c == 4) L += vec3(9.0, 8.1, 6.8) * uKS.rgb * pow(max(dot(R, uSol.xyz), 0.0), c == 4 ? 500.0 : 160.0) * som_ * (c == 1 ? 0.35 : 0.8);
  vec3 col = tono(L); sale = vec4(col, vT.a);
}`;
// mancha de sombra de contacto debajo de cada cosa que se mueve
const VM = /* glsl */`layout(location = 3) in vec4 m0; layout(location = 4) in vec4 m1; layout(location = 5) in vec4 m2; layout(location = 6) in vec4 aT; out vec2 vU; flat out vec2 vH; out vec3 vP; flat out float vK;
void main(){ vec2 u = vec2(gl_VertexID & 1, (gl_VertexID >> 1) & 1) * 2.0 - 1.0; if (gl_VertexID > 2) u = vec2(gl_VertexID == 4 ? 1.0 : gl_VertexID == 3 ? 1.0 : -1.0, gl_VertexID == 3 ? -1.0 : 1.0); vH = aT.xy; vU = u * (aT.xy + 1.0); vec3 p = vec3(vU.x, vU.y + aT.z, 0.03); vP = vec3(dot(m0, vec4(p, 1.0)), dot(m1, vec4(p, 1.0)), dot(m2, vec4(p, 1.0))); vK = aT.w; gl_Position = uVP * vec4(vP, 1.0); gl_Position.z -= 0.0006 * gl_Position.w; }`;
const FM = /* glsl */`in vec2 vU; flat in vec2 vH; in vec3 vP; flat in float vK; out vec4 sale; void main(){ vec2 q = abs(vU) - vH + 0.25; float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0), a = (1.0 - smoothstep(-0.9, 1.15, d)) * vK; sale = vec4(mix(vec3(1.0), vec3(0.42, 0.44, 0.50), a), 1.0); }`;

export function crearMallas(G, bloque, H, bin, defs) {
  const { gl } = G, com = bloque.glsl + GLSL, pN = G.programa("mallas", VS, FS, defs, com), pO = G.programa("mallas-obra", VS, FS, { ...defs, OBRA: 1 }, com), pS = G.programa("mallas-sombra", VS, "void main(){}", { ...defs, SOMBRA: 1 }, com), pM = G.programa("manchas", VM, FM, {}, com), M = {};
  for (const k in H.mallas) { const m = H.mallas[k], g32 = m.n > 65535; M[k] = { e: m.e, n: m.ind[1], pos: G.bufer(new Int16Array(bin, m.pos[0], m.pos[1])), nor: G.bufer(new Int8Array(bin, m.nor[0], m.nor[1])), col: G.bufer(new Uint8Array(bin, m.col[0], m.col[1])), ind: G.bufer(new (g32 ? Uint32Array : Uint16Array)(bin, m.ind[0], m.ind[1]), gl.ELEMENT_ARRAY_BUFFER), t: g32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT }; }
  { const p = [], n = [], c = [], ix = []; for (let e = 0; e < 3; e++) for (const g of [-1, 1]) { const b = p.length / 4; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const q = [0, 0, 0]; q[e] = g; q[(e + 1) % 3] = u; q[(e + 2) % 3] = v; p.push(q[0], q[1], q[2], 0); n.push(...[0, 1, 2].map((i) => (i === e ? 127 * g : 0)), q[2] > 0 ? 127 : 76); c.push(255, 255, 255, 1); } ix.push(...(g > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]).map((i) => b + i)); } M.cubo = { e: .5, n: 36, pos: G.bufer(new Int16Array(p)), nor: G.bufer(new Int8Array(n)), col: G.bufer(new Uint8Array(c)), ind: G.bufer(new Uint16Array(ix), gl.ELEMENT_ARRAY_BUFFER), t: gl.UNSIGNED_SHORT }; }      // caja de mercancía
  const PASO = 80;                                                          // 3 renglones de matriz, tinte y animación
  function lote(malla, max, modo = 0) {
    const m = M[malla], d = new Float32Array(max * 20), b = G.bufer(d, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), v = G.vao([[0, m.pos, 4, gl.SHORT], [1, m.nor, 4, gl.BYTE, true], [2, m.col, 4, gl.UNSIGNED_BYTE, true], ...[0, 1, 2, 3, 4].map((i) => [3 + i, b, 4, gl.FLOAT, false, PASO, i * 16, 1])], m.ind);
    const L = { n: 0, d, modo, sucio: true,
      pon(i, mat, t = [1, 1, 1, 1], a = [0, 0, 0, 0]) { d.set(mat, i * 20); d.set(t, i * 20 + 12); d.set(a, i * 20 + 16); L.sucio = true; if (i >= L.n) L.n = i + 1; }, anim(i, k, x) { d[i * 20 + 16 + k] = x; L.sucio = true; },
      sube() { if (!L.sucio) return; L.sucio = false; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, L.n * 20); },
      dibuja(p, ar) { if (!L.n) return; L.sube(); p.pon({ uEsc: m.e, uModo: modo, uArma: ar || [1, 0] }); gl.bindVertexArray(v); gl.drawElementsInstanced(gl.TRIANGLES, m.n, m.t, 0, L.n); },
    }; return L;
  }
  function manchas(max) {
    const d = new Float32Array(max * 16), b = G.bufer(d, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), v = G.vao([0, 1, 2, 3].map((i) => [3 + i, b, 4, gl.FLOAT, false, 64, i * 16, 1])), L = { n: 0, pon(mat, t) { if (L.n >= max) return; d.set(mat, L.n * 16); d.set(t, L.n * 16 + 12); L.n++; }, dibuja() { if (!L.n) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, L.n * 16); pM.usa(); gl.bindVertexArray(v); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, L.n); } }; return L;
  }
  // estructura: cada pieza con su turno para llegar
  const ORD = { columna: [0, .30, 13, 0], armadura: [.26, .30, 15, .5], trabe: [.34, .24, 12, .3], larguero: [.52, .34, 9, 0], tirante: [.70, .15, 6, 0], campana: [.80, .16, 5, 0] };
  const est = H.estructura.map((e) => { const L = lote(e.malla, e.n, 4), m = new Float32Array(bin, e.m[0], e.m[1]), o = ORD[e.tipo]; for (let i = 0; i < e.n; i++) { const q = m.subarray(i * 12, i * 12 + 12), x = q[3] / 72, y = q[7] / 42; L.pon(i, q, [1, 1, 1, 1], [o[0] + (x * .72 + y * .28) * o[1], .16, o[3] * (i % 2 ? 1 : -1), o[2]]); } L.largo = e.sube; return L; });
  const T = { M, lote, manchas, pN, pO, pS, est, mats: { mat(x, y, z, rz = 0, rx = 0, s = 1) { const c = Math.cos(rz) * s, n = Math.sin(rz) * s, cx = Math.cos(rx), sx = Math.sin(rx); return [c, -n * cx, n * sx, x, n, c * cx, -c * sx, y, 0, sx * s, cx * s, z]; } } };
  return T;
}
