// Piso blanco infinito: recibe sombras, contacto de los edificios, la sombra de cada punto de la retícula y un reflejo suave.
import { Shape, Path, ShapeGeometry, BufferGeometry, BufferAttribute, Mesh, ShaderMaterial, DataTexture, RGBAFormat, UnsignedByteType, LinearFilter, ClampToEdgeWrapping } from "three";
import { COMUN, FONDO, con, U, VIVA } from "./comun.js";
import { OLAS } from "./esferas.js";

export const LOTE_S = { value: 0 };                          // cuánto pesa la sombra de contacto del lote en obra
// huecos: rampas y lotes, [x0, z0, x1, z1]
export function crearSuelo(huecos) {
  const T = 700, f = new Shape([[-T, -T], [T, -T], [T, T], [-T, T]].map(([x, y]) => ({ x, y })));
  for (const [x0, z0, x1, z1] of huecos) { const h = new Path(); h.moveTo(x0, -z0); h.lineTo(x1, -z0); h.lineTo(x1, -z1); h.lineTo(x0, -z1); h.closePath(); f.holes.push(h); }
  const g = new ShapeGeometry(f); g.rotateX(-Math.PI / 2);
  const m = new Mesh(g, new ShaderMaterial({
    lights: true, uniforms: con({ uLoteS: LOTE_S }),
    vertexShader: /* glsl */`
#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vW;
void main(){
  vec3 transformed = position; vec4 worldPosition = modelMatrix * vec4(position, 1.0); vec3 transformedNormal = mat3(viewMatrix) * vec3(0.0, 1.0, 0.0);
  vec4 mvPosition = viewMatrix * worldPosition; gl_Position = projectionMatrix * mvPosition; vW = worldPosition.xyz;
  #include <shadowmap_vertex>
}`,
    fragmentShader: /* glsl */`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
${COMUN}
${FONDO}
${OLAS}
uniform sampler2D uReflejo; uniform vec2 uRes; uniform float uReflejoF, uLoteS;${VIVA ? " uniform vec2 uSombraP;" : ""}
varying vec3 vW;
void main(){
  float b = bruma(vW), d = distance(vW, cameraPosition);
  vec3 V = normalize(cameraPosition - vW);
  vec4 pl = texture2D(uPlano, (vW.xz - uPlanoR.xy) / uPlanoR.zw);
  float sh = getShadowMask(), ao = pl.g * mix(1.0, pl.b, uLoteS);
  // sombra y contacto de los puntos vecinos
  if (b < 0.97 && d < ${VIVA ? "uSombraP.y" : "95.0"}) {
    vec2 g = vW.xz / PASO, k0 = floor(g); float oc = 0.0, so = 0.0, a = fwidth(vW.x) + fwidth(vW.z);
    for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
      vec2 c = (k0 + vec2(float(i), float(j))) * PASO; vec3 p = puntoPiso(c); if (p.y < 0.01 || p.x < 0.0) continue;
      float dd = dot(vW.xz - c, vW.xz - c) + p.x * p.x; oc += p.y * p.y * p.x / (dd * sqrt(dd));
      vec2 s = c - uSol.xz / uSol.y * p.x - vW.xz; vec2 e = normalize(uSol.xz); vec2 q = vec2(dot(s, e) * uSol.y, dot(s, vec2(-e.y, e.x)));
      so = max(so, 1.0 - smoothstep(p.y * 0.72 - a * 0.5, p.y * (1.15 + p.x * 0.5) + a * 0.5, length(q)));
    }
    float cerca = 1.0 - smoothstep(${VIVA ? "uSombraP.x, uSombraP.y" : "55.0, 95.0"}, d);
    ao *= 1.0 - min(0.6, oc * 0.85) * cerca; sh = min(sh, 1.0 - so * 0.85 * cerca);
  }
  vec3 c = vec3(1.0) * mix(vec3(0.735, 0.800, 0.885), vec3(1.0), sh) * mix(vec3(0.50, 0.60, 0.74), vec3(1.0), ao);
  // reflejo
  float F = 0.10 + 0.75 * pow(1.0 - max(V.y, 0.0), 3.2);
${VIVA ? `  vec3 r = vec3(0.0); float fi = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;       // piso pulido: el reflejo sale un poco difuso
  for (int i = 0; i < 7; i++) { float q = sqrt((float(i) + 0.5) / 7.0), an = float(i) * 2.39996 + fi; r += texture2D(uReflejo, (gl_FragCoord.xy + vec2(cos(an) * 0.0030, sin(an) * 0.0075) * q * uRes.y) / uRes).rgb; } r /= 7.0; c *= mix(vec3(1.0), r, F * uReflejoF);
` : `  vec3 r = texture2D(uReflejo, gl_FragCoord.xy / uRes).rgb; c *= mix(vec3(1.0), r, F * uReflejoF);
`}  c = mix(c, fondo(vW), b);
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}` }));
  m.receiveShadow = true; m.frustumCulled = false;
  return m;
}

// Plano del parque visto desde arriba. R: dónde hay puntos · G: sombra de contacto de los edificios · B: la del lote en obra
// cajas: [x0, z0, x1, z1, fuerza] que oscurecen a su alrededor; sinPuntos: [x0, z0, x1, z1] donde no hay retícula
export function planoDelParque(cajas, sinPuntos, cajasLote = [], paso = 0.6, muros = sinPuntos) {
  const [x0, z0, w, l] = U.uPlanoR.value.toArray(), nx = Math.round(w / paso), nz = Math.round(l / paso), n = nx * nz;
  const ao = new Float32Array(n).fill(1), pu = new Float32Array(n).fill(1), al = new Float32Array(n).fill(1);
  const zona = (r, m, f) => {
    const a = Math.max(0, Math.floor((r[0] - m - x0) / paso)), b = Math.min(nx - 1, Math.ceil((r[2] + m - x0) / paso)), c = Math.max(0, Math.floor((r[1] - m - z0) / paso)), e = Math.min(nz - 1, Math.ceil((r[3] + m - z0) / paso));
    for (let j = c; j <= e; j++) { const z = z0 + (j + 0.5) * paso, dz = Math.max(r[1] - z, z - r[3]); for (let i = a; i <= b; i++) { const x = x0 + (i + 0.5) * paso, dx = Math.max(r[0] - x, x - r[2]); f(j * nx + i, dx > 0 && dz > 0 ? Math.sqrt(dx * dx + dz * dz) : Math.max(dx, dz)); } }
  };
  const cae = (q, f) => 1 - (q <= 0 ? f : f * (0.62 * Math.exp(-q / 0.9) + 0.38 * Math.exp(-q / 4.6)));
  for (const r of cajas) zona(r, 14, (k, q) => { ao[k] *= cae(q, r[4]); });
  for (const r of cajasLote) zona(r, 14, (k, q) => { al[k] *= cae(q, r[4]); });
  for (const r of sinPuntos) zona(r, 1.2, (k, q) => { pu[k] = Math.min(pu[k], Math.min(1, Math.max(0, q / 1.1 + 0.5))); });
  const mu = new Uint8Array(n).fill(255); for (const r of muros) zona(r, 0, (k, q) => { if (q <= 0) mu[k] = 0; });
  const d = new Uint8Array(n * 4); for (let k = 0; k < n; k++) { d[k * 4] = pu[k] * 255; d[k * 4 + 1] = ao[k] * 255; d[k * 4 + 2] = al[k] * 255; d[k * 4 + 3] = VIVA ? mu[k] : 255; }
  const t = new DataTexture(d, nx, nz, RGBAFormat, UnsignedByteType); t.minFilter = t.magFilter = LinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.needsUpdate = true;
  return t;
}

// Cielo: triángulo a pantalla completa con la retícula fina
export function crearCielo() {
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const m = new Mesh(g, new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: con({}, false),
    vertexShader: `varying vec3 vD; void main(){ vec4 a = inverse(projectionMatrix) * vec4(position.xy, 1.0, 1.0); vD = transpose(mat3(viewMatrix)) * (a.xyz / a.w); gl_Position = vec4(position.xy, 1.0, 1.0); }`,
    fragmentShader: `#include <common>\n${COMUN}\n${FONDO}\nvarying vec3 vD; void main(){ gl_FragColor = vec4(fondo(cameraPosition + vD), 1.0);\n#include <colorspace_fragment>\n}` }));
  m.frustumCulled = false; m.renderOrder = -100; return m;
}
