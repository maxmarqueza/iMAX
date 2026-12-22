// Piso: retícula de puntos que respira alrededor del predio; adentro, blanco con las sombras en trama fina. Árboles hechos de puntos.
import { Shape, Path, ShapeGeometry, Mesh, ShaderMaterial, Points, BufferGeometry, BufferAttribute, Vector2, Vector4 } from "three";
import { con, COMUN } from "../comun.js";
import { TINTA } from "./tinta.js";
import { Malla } from "../malla.js";

export function crearPiso(huecos, paso, radio) {
  const T = 900, f = new Shape([[-T, -T], [T, -T], [T, T], [-T, T]].map(([x, y]) => new Vector2(x, y)));
  for (const [x0, z0, x1, z1] of huecos) { const h = new Path(); h.moveTo(x0, -z0); h.lineTo(x1, -z0); h.lineTo(x1, -z1); h.lineTo(x0, -z1); h.closePath(); f.holes.push(h); }
  const g = new ShapeGeometry(f); g.rotateX(-Math.PI / 2);
  const m = new Mesh(g, new ShaderMaterial({ lights: true, uniforms: con({ uReja: { value: new Vector2(paso, radio) }, uCalle: { value: [new Vector2(9999, 0), new Vector2(9999, 0)] }, uSombraF: { value: 1 } }), vertexShader: /* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW;
void main(){ vec3 transformed = position; vec4 worldPosition = modelMatrix * vec4(position, 1.0); vec3 transformedNormal = mat3(viewMatrix) * vec3(0.0, 1.0, 0.0); vec4 mvPosition = viewMatrix * worldPosition; gl_Position = projectionMatrix * mvPosition; vW = worldPosition.xyz;
#include <shadowmap_vertex>
}`, fragmentShader: /* glsl */`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${COMUN}
${TINTA}
uniform vec4 uDedo; uniform vec2 uReja, uCalle[2]; uniform float uSombraF; varying vec3 vW;
void main(){
  float t = alTexto(), velo = smoothstep(14.0, 210.0, t); vec2 q = abs(vW.xz - uIsla.xy) - uIsla.zw; float fuera = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  vec2 id = floor(vW.xz / uReja.x + 0.5), c = id * uReja.x, z = vW.xz - c; vec2 qc = abs(c - uIsla.xy) - uIsla.zw; float dc = max(qc.x, qc.y), ca = min(abs(c.y - uCalle[0].x) - uCalle[0].y, abs(c.y - uCalle[1].x) - uCalle[1].y);
  float ola = 0.5 + 0.5 * sin(c.x * 0.055 + c.y * 0.075 - uTiempo * 1.1), de = distance(c, uDedo.xy), cu = uDedo.z * exp(-de * de / (uDedo.w * uDedo.w)), se = senal(vec3(c.x, 0.0, c.y));
  float r = uReja.y * (0.72 + 0.42 * ola + 1.1 * cu + 1.0 * se) * sqrt(velo) * step(1.4, dc) * step(0.6, ca);
  vec2 jx = dFdx(vW.xz), jy = dFdy(vW.xz); float de2 = jx.x * jy.y - jx.y * jy.x, rp = r / sqrt(length(jx) * length(jy)) * 0.92, R = max(rp, 0.55 * uPix); vec2 pz = vec2(jy.y * z.x - jy.x * z.y, jx.x * z.y - jx.y * z.x) / de2;   // redondos en la pantalla
  float k = rp > 0.12 ? clamp(R - length(pz) + 0.5, 0.0, 1.0) * min(1.0, rp * rp / (R * R)) : 0.0;
  float so = (1.0 - getShadowMask()) * uSombraF; k = max(k, codigo(punto(vW.xz, vec2(uPto), so * 0.30), vW.xz, so * 0.3, se * step(fuera, 0.0)) * smoothstep(4.0, 60.0, t));
  gl_FragColor = vec4(mix(vec3(1.0), uTin, k), 0.0);
}` })); m.receiveShadow = true; m.frustumCulled = false; return m;
}

// Copas: varias bolas de hojas por árbol; cada hoja es un punto y su tamaño lo da la luz. a: [{x, z, h, r}]
export function crearArboles(a, n, tam) {
  let s = 5; const az = () => (s = (s * 16807) % 2147483647) / 2147483647, P = [], N = [], B = [], tr = new Malla(), re = new Malla();
  for (const t of a) {
    tr.cil(t.x, 0, t.z, 0.17, t.h * 0.62, "y", 6, { c: "#12243b" }, 0.09); const bolas = [[0, t.h, 0, t.r * 0.72]], m = 6, g0 = az() * 6.28;
    for (let i = 0; i < m; i++) { const g = g0 + i / m * 6.283 + az() * 0.5, d = t.r * (0.62 + az() * 0.2); bolas.push([Math.cos(g) * d, t.h - t.r * (0.12 + az() * 0.32), Math.sin(g) * d, t.r * (0.42 + az() * 0.16)]); tr.viga([t.x, t.h * 0.5, t.z], [t.x + Math.cos(g) * d * 0.8, t.h - t.r * 0.3, t.z + Math.sin(g) * d * 0.8], 0.12, 0.12, { c: "#12243b", abierta: true }); }
    const area = bolas.reduce((q, b) => q + b[3] * b[3], 0);
    for (const [x, y, z, r] of bolas) { re.esfera(t.x + x, y, t.z + z, r * 0.86, { c: "#ffffff" }, 10, 7); const k = Math.round(n * r * r / area); for (let i = 0; i < k; i++) { const v = 1 - 2 * (i + 0.5) / k, w = i * 2.399963 + az(), u = Math.sqrt(1 - v * v), nx = u * Math.cos(w), nz = u * Math.sin(w); if (bolas.some((b) => b[3] !== r && Math.hypot(x + nx * r - b[0], y + v * r - b[1], z + nz * r - b[2]) < b[3] * 0.82)) continue; const e = r * (0.95 + az() * 0.12); P.push(t.x + x + nx * e, y + v * e, t.z + z + nz * e); N.push(nx, v, nz); B.push(t.x, t.z, az(), (y + v * r - t.h + t.r) / (2 * t.r)); } }
  }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(P), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(N), 3)); g.setAttribute("aB", new BufferAttribute(new Float32Array(B), 4));
  const u = { uTam: { value: tam }, uCrecen: { value: 1 } }, m = new Points(g, new ShaderMaterial({ uniforms: con(u, false), vertexShader: /* glsl */`
${COMUN}
uniform float uTam, uCrecen, uPix; uniform vec2 uRes; uniform vec4 uDedo; attribute vec4 aB; varying float vR; varying vec3 vP;
void main(){
  vec3 p = position; float v = p.y * 0.05; p.x += sin(uTiempo * 1.3 + aB.x * 0.3 + p.y) * v * 0.35; p.z += cos(uTiempo * 1.1 + aB.y * 0.2) * v * 0.2;
  float e = uDedo.z * exp(-dot(aB.xy - uDedo.xy, aB.xy - uDedo.xy) / (uDedo.w * uDedo.w * 0.5)); p += normal * e * (0.5 + 1.9 * aB.z) + vec3(0.0, e * 1.6 * aB.z, 0.0);
  float g = clamp(uCrecen * 1.5 - aB.z * 0.5, 0.0, 1.0); p = mix(vec3(aB.x, 0.0, aB.y), p, g);
  float l = max(dot(normal, uSol), 0.0) * 0.75 + 0.25 * normal.y + 0.25 * aB.w, s = mix(1.30, 0.42, clamp(l, 0.0, 1.0)); vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; vP = p;
  vR = max(uTam * s * g * projectionMatrix[1][1] * uRes.y * 0.5 / -mv.z, 0.45 * uPix); gl_PointSize = vR * 2.0 + 1.5; if (g < 0.02) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`, fragmentShader: /* glsl */`
${COMUN}
${TINTA}
varying float vR; varying vec3 vP;
void main(){ float d = length(gl_PointCoord - 0.5) * (vR * 2.0 + 1.5), a = clamp(vR - d + 0.5, 0.0, 1.0) * smoothstep(4.0, 34.0, alTexto()); if (a < 0.35) discard; gl_FragColor = vec4(mix(vec3(1.0), uTin, a), 0.0); }` })); m.frustumCulled = false;
  return { hojas: m, u, tronco: tr.geometria(), relleno: re.geometria() };
}
