// Techo y muros por piezas. Cada una trae pegada la imagen de la placa, así que al asentarse no se nota el cambio.
// Techo: 720 láminas que giran como persianas hasta quedar de canto a la cámara. Obra: las piezas llegan volando a su lugar.
import { GLSL, SOMBRAS } from "./comun.js";
import { PLACA } from "./fondo.js";
import { lim } from "../util.js";
const MOV = /* glsl */`
uniform highp isampler2D tEsq; uniform highp usampler2D tInfo; uniform float uEsc;
vec3 esq(int k, int c){ int i = k * 8 + c; return vec3(texelFetch(tEsq, ivec2(i & 511, i >> 9), 0).xyz) * uEsc; }
uvec4 info(int k, int f){ int i = k * 2 + f; return texelFetch(tInfo, ivec2(i & 63, i >> 6), 0); }
const int IDX[36] = int[36](0,1,3,0,3,2, 4,6,7,4,7,5, 0,4,5,0,5,1, 2,3,7,2,7,6, 0,2,6,0,6,4, 1,5,7,1,7,3);
vec3 rota(vec3 p, vec3 e, float a){ float c = cos(a), s = sin(a); return p * c + cross(e, p) * s + e * dot(e, p) * (1.0 - c); }
vec3 mueve(int k, vec3 p, vec4 a, vec4 b){
  if (b.x != 0.0) {                                                       // persiana: gira sobre su eje largo hasta que la cámara la ve de canto
    int q = int(info(k, 1).y) | (int(info(k, 1).z) << 8); vec3 c0 = esq(q, 0), e = normalize(esq(q, 4) - c0), n = normalize(cross(e, esq(q, 2) - c0)), c = (c0 + esq(q, 7)) * 0.5, v = normalize(c - uC0.xyz), t = cross(e, n);
    p = rota(p - c, e, atan(-dot(n, v) / dot(t, v)) * b.x) + c + n * b.w;
  }
  if (b.y != 0.0) { vec3 c = (esq(k, 0) + esq(k, 7)) * 0.5; uint t = info(k, 0).x; vec3 e = t < 6u ? vec3(1, 0, 0) : info(k, 1).x == 1u || info(k, 1).x == 3u ? vec3(0, 1, 0) : vec3(1, 0, 0); p = rota(p - c, e, b.y) + c; }
  return p + a.xyz;
}
`;
const VS = /* glsl */`
#ifdef MALLA
layout(location = 0) in vec3 aP; layout(location = 1) in vec3 aN; layout(location = 2) in uint aK;
#endif
uniform sampler2D tEdo; vec4 edo(int k){ return texelFetch(tEdo, ivec2(k & 63, k >> 6), 0); }
${MOV}
out vec3 vP, vR; flat out ivec3 vQ; out float vA;
void main(){
  #ifdef MALLA
    int k = int(aK), cara = 9; vec3 p = aP * uEsc;
  #else
    int k = gl_InstanceID, cara = gl_VertexID / 6; if (info(k, 1).w > 0u) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } vec3 p = esq(k, IDX[gl_VertexID]);
  #endif
  vec4 a = edo(k * 2), b = edo(k * 2 + 1); uint t = info(k, 0).x; a.w *= 1.0 - smoothstep(0.74, 0.99, b.x); bool fuera = a.w < 0.01;   // la lámina del todo abierta se desvanece
  #ifdef SOMBRA
    if (a.w < 0.5 || t == 8u || t == 10u) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; } gl_Position = uVL * vec4(mueve(k, p, a, b), 1.0); return;
  #endif
  #ifndef OBRA
    fuera = fuera || b.z > 0.5;
  #endif
  if (fuera) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vR = p; vP = mueve(k, p, a, b); vQ = ivec3(int(t), cara, b.z > 0.5 ? 1 : 0); vA = a.w; gl_Position = uVP * vec4(vP, 1.0); if (b.z < 0.5) gl_Position.z -= 0.00006 * gl_Position.w;
}`;
const FS = /* glsl */`
in vec3 vP, vR; flat in ivec3 vQ; in float vA; out vec4 sale;
uniform sampler2D tCc, tCs, tCl, tOc, tOs, tMc, tMs;
vec2 aUv(vec2 s){ return vec2((s.x - uPlaca.x) / (uPlaca.z - uPlaca.x), (uPlaca.w - s.y) / (uPlaca.w - uPlaca.y)); }
vec2 en(vec4 c, vec2 uv){ return (uv - c.xy) / (c.zw - c.xy); }
void main(){
  #ifdef OBRA
    if (vQ.z == 1 && length(vR.xy - vec2(6.0, -6.0)) + ruido(vR.xy * 0.22) * 7.0 - uObra.w * 175.0 < 0.0 && uObra.w > 0.0) discard;
  #endif
  vec3 r = vR - uC0.xyz; float w = 1.0 / dot(r, uF.xyz); vec2 uv = aUv(vec2(dot(r, uX.xyz), dot(r, uY.xyz)) * w); vec3 v = normalize(vP - uC1.xyz), N = normalize(cross(dFdx(vP), dFdy(vP))), N0 = normalize(cross(dFdx(vR), dFdy(vR))); if (dot(N, v) > 0.0) { N = -N; N0 = -N0; }
  float sol = 1.0; vec3 L; bool hoja = vQ.x < 6;
  if (vQ.z == 0) sol = clamp(max(dot(N, uSol.xyz), 0.0) / max(dot(N0, uSol.xyz), 0.12), 0.0, 1.7);
  if (vQ.x == 11) { vec2 q = en(uCajaO, uv); L = dec(textureLod(tOc, q, uLod.y).rgb, KC) * uKC.rgb + dec(textureLod(tOs, q, uLod.y).rgb, KS) * uKS.rgb * sol; }
  else if (hoja && vQ.z == 0 && (vQ.y == 4 || dot(N0, r) > 0.0)) {          // cara de abajo de la lámina
    L = vec3(0.70, 0.71, 0.72) * (vec3(0.17, 0.18, 0.20) * uKC.rgb + vec3(0.42, 0.37, 0.30) * uKS.rgb * 0.8 + vec3(1.0, 0.96, 0.90) * uKL.rgb * 0.16 * prende(vP));
  } else {
    #ifdef OBRA
      vec2 q = en(uCajaM, uv); L = dec(textureLod(tMc, q, uLod.z).rgb, KC) * uKC.rgb + dec(textureLod(tMs, q, uLod.z).rgb, KS) * uKS.rgb * sol;
    #else
      vec2 q = en(uCajaC, uv); L = dec(textureLod(tCc, q, uLod.x).rgb, KC) * uKC.rgb + dec(textureLod(tCs, q, uLod.x).rgb, KS) * uKS.rgb * sol * nube(vR.xy) + dec(textureLod(tCl, q, uLod.x).rgb, KL) * uKL.rgb * prende(vR);
    #endif
  }
  vec3 c = tono(L); sale = vec4(c, vA);
}`;
export function crearPiezas(G, bloque, H, bin, defs) {
  const { gl } = G, P = H.piezas, n = P.n, i16 = (r) => new Int16Array(bin, r[0], r[1]), esq = i16(P.esquinas), inf = new Uint16Array(bin, P.info[0], P.info[1]), e4 = new Int16Array(512 * 24 * 4), i4 = new Uint8Array(64 * 48 * 4);
  for (let k = 0; k < n * 8; k++) for (let c = 0; c < 3; c++) e4[k * 4 + c] = esq[k * 3 + c];
  const I = Array.from({ length: n }, (_, k) => { const q = inf.subarray(k * 9, k * 9 + 9), o = k * 8; i4[o] = q[0]; i4[o + 1] = q[1]; i4[o + 2] = q[2]; i4[o + 3] = q[3]; i4[o + 4] = q[5]; i4[o + 5] = q[8] & 255; i4[o + 6] = q[8] >> 8; i4[o + 7] = q[7]; const c = [0, 1, 2].map((c) => (esq[k * 24 + c] + esq[k * 24 + 21 + c]) * .5 * H.escala_piezas); return { tipo: q[0], s: q[1], k: q[2], j: q[3], nivel: q[4], cara: q[5], fija: q[6], par: q[8], c }; });
  const tEsq = G.textura({ w: 512, h: 24, int: gl.RGBA16I, fmt: gl.RGBA_INTEGER, tipo: gl.SHORT, datos: e4, filtro: "cerca" }), tInfo = G.textura({ w: 64, h: 48, int: gl.RGBA8UI, fmt: gl.RGBA_INTEGER, tipo: gl.UNSIGNED_BYTE, datos: i4, filtro: "cerca" });
  const E = new Float32Array(64 * 48 * 4), tEdo = G.textura({ w: 64, h: 48, int: gl.RGBA32F, fmt: gl.RGBA, tipo: gl.FLOAT, datos: E, filtro: "cerca" }), Ap = new Uint8Array(18 * 40), tAper = G.textura({ w: 18, h: 40, int: gl.R8, fmt: gl.RED, tipo: gl.UNSIGNED_BYTE, datos: Ap });
  const nada = gl.createVertexArray(), nm = P.mid[1], mal = G.vao([[0, G.bufer(i16(P.mv)), 3, gl.SHORT], [1, G.bufer(new Int8Array(bin, P.mn[0], P.mn[1])), 3, gl.BYTE, true, 4], [2, G.bufer(new Uint16Array(bin, P.mid[0], P.mid[1])), 1, gl.UNSIGNED_SHORT, "entero"]]);
  const hace = (d) => G.programa("piezas", VS, d.SOMBRA ? "void main(){}" : FS, { ...defs, ...d }, bloque.glsl + GLSL + (d.SOMBRA ? "" : "")), pr = { cF: hace({}), mF: hace({ MALLA: 1 }), cO: hace({ OBRA: 1 }), mO: hace({ OBRA: 1, MALLA: 1 }), cS: hace({ SOMBRA: 1 }), mS: hace({ SOMBRA: 1, MALLA: 1 }) };
  const hojas = I.filter((q) => q.tipo === 0).length, Q = { n, I, tEdo, tAper, E, hojas,
    ab: new Float32Array(hojas), ve: new Float32Array(hojas), meta: new Float32Array(hojas), abiertas: 0, sucia: true,
    // resorte de cada lámina hacia su meta
    resorte(dt, k = 95, f = 13.5) { let m = 0, a = 0; const { ab, ve, meta } = Q, p = Math.max(1, Math.ceil(dt / .012)), h = dt / p; for (let i = 0; i < hojas; i++) { const q = meta[i]; if (ab[i] === 0 && ve[i] === 0 && q === 0) continue; for (let z = 0; z < p; z++) { ve[i] += ((q - ab[i]) * k - ve[i] * f) * h; ab[i] += ve[i] * h; } if (Math.abs(ab[i] - q) < .0012 && Math.abs(ve[i]) < .01) { ab[i] = q; ve[i] = 0; } if (ab[i] !== 0) a++; m++; } Q.abiertas = a; if (m) Q.sucia = true; return m; },
    // escribe el estado: obra(pieza) da { d: [x, y, z], a: transparencia, g: giro, ab: apertura } o null si ya está en su sitio
    escribe(obra) {
      if (!Q.sucia && !obra) return false; Q.sucia = !!obra;
      for (let i = 0; i < n; i++) {
        const q = I[i], o = i * 8, u = obra ? obra(q, i) : null, h = q.tipo === 0 ? i : q.tipo === 1 ? q.par : -1; let ab = h >= 0 ? Q.ab[h] : 0; if (u?.ab) ab = Math.max(ab, u.ab);
        E[o] = u ? u.d[0] : 0; E[o + 1] = u ? u.d[1] : 0; E[o + 2] = u ? u.d[2] : 0; E[o + 3] = u ? u.a : 1; E[o + 4] = ab; E[o + 5] = u ? u.g : 0; E[o + 6] = !u && ab === 0 ? 1 : 0; E[o + 7] = ab > 0 ? .30 * Math.sin(lim(ab) * Math.PI) + .05 * lim(ab) : 0;
        if (q.tipo === 0) Ap[q.j * 18 + q.s * 3 + q.k] = 255 * lim(u ? Math.max(ab, 1 - u.a + Math.min(1, Math.hypot(u.d[0], u.d[1], u.d[2]) / 6)) : ab);
      }
      // la luz del cielo que entra se reparte: promedio de las láminas de alrededor
      const B = Q.B || (Q.B = new Uint8Array(720)); for (let j = 0; j < 40; j++) for (let k = 0; k < 18; k++) { let s = 0, w = 0; for (let b = -4; b <= 4; b++) for (let a = -1; a <= 1; a++) { const x = k + a, y = j + b; if (x < 0 || x > 17 || y < 0 || y > 39) continue; const p = 1 - Math.abs(b) / 6 - Math.abs(a) * .3; s += Ap[y * 18 + x] * p; w += p; } B[j * 18 + k] = s / w; }
      tAper.sube(B); tEdo.sube(E); return true;
    },
    pinta(tex, obra) { if (!obra && !Q.abiertas) return; const t = { ...tex, tEsq, tInfo, tEdo }; for (const [p, m] of obra ? [[pr.cO, 0], [pr.mO, 1]] : [[pr.cF, 0], [pr.mF, 1]]) { p.usa(t).pon({ uEsc: H.escala_piezas }); gl.bindVertexArray(m ? mal : nada); if (m) gl.drawArrays(gl.TRIANGLES, 0, nm); else gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, n); } },
    sombra() { for (const [p, m] of [[pr.cS, 0], [pr.mS, 1]]) { p.usa({ tEsq, tInfo, tEdo }).pon({ uEsc: H.escala_piezas }); gl.bindVertexArray(m ? mal : nada); if (m) gl.drawArrays(gl.TRIANGLES, 0, nm); else gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, n); } },
  };
  return Q;
}
