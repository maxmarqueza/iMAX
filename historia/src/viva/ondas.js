// Ondas del piso: la retícula se mueve como agua. El cursor, los tráilers y los clics la empujan; en los muros rebota.
import { WebGLRenderTarget, HalfFloatType, RGFormat, LinearFilter, ClampToEdgeWrapping, Vector2, Vector4 } from "three";
import { U } from "../comun.js";
import { pase } from "./motor.js";

export function crearOndas(r, { x0, z0, ancho, largo, celda = 0.6, vel = 11 }) {
  const nx = Math.round(ancho / celda), nz = Math.round(largo / celda), rt = () => new WebGLRenderTarget(nx, nz, { type: HalfFloatType, format: RGFormat, minFilter: LinearFilter, magFilter: LinearFilter, wrapS: ClampToEdgeWrapping, wrapT: ClampToEdgeWrapping, depthBuffer: false }), est = [rt(), rt()]; let cual = 0, resto = 0;
  const u = { tO: { value: null }, uDt: { value: 1 / 60 }, uK: { value: (vel / celda) ** 2 }, uDedo: { value: new Vector4(0, 0, 0, 2) }, uGota: { value: new Vector4(0, 0, 0, 3) }, uAuto: U.uAuto, uAutoV: { value: [0, 0, 0, 0, 0, 0] }, uPlano: U.uPlano, uPlanoR: U.uPlanoR, uR: { value: new Vector4(x0, z0, ancho, largo) }, uPx: { value: new Vector2(1 / nx, 1 / nz) } };
  const p = pase(/* glsl */`
varying vec2 vUv; uniform sampler2D tO, uPlano; uniform vec4 uPlanoR, uR, uDedo, uGota, uAuto[6]; uniform float uAutoV[6]; uniform vec2 uPx; uniform float uDt, uK;
float libre(vec2 w){ return smoothstep(0.3, 0.6, textureLod(uPlano, (w - uPlanoR.xy) / uPlanoR.zw, 0.0).a); }
void main(){
  vec2 w = uR.xy + vUv * uR.zw, c = textureLod(tO, vUv, 0.0).rg; float lap = 0.0;
  for (int i = 0; i < 4; i++) { vec2 o = i == 0 ? vec2(1, 0) : i == 1 ? vec2(-1, 0) : i == 2 ? vec2(0, 1) : vec2(0, -1), q = vUv + o * uPx; lap += (textureLod(tO, q, 0.0).r - c.r) * libre(uR.xy + q * uR.zw); }
  float v = (c.g + (lap * uK - c.r * 1.4) * uDt) * exp(-uDt * 1.15);
  vec2 d = w - uDedo.xy; v += uDedo.z * exp(-dot(d, d) / (uDedo.w * uDedo.w)) * uDt; d = w - uGota.xy; v += uGota.z * exp(-dot(d, d) / (uGota.w * uGota.w));
  for (int i = 0; i < 6; i++) { if (uAutoV[i] == 0.0) continue; vec4 a = uAuto[i]; vec2 e = w - a.xy; e = vec2(e.x * a.z + e.y * a.w, -e.x * a.w + e.y * a.z); float s = exp(-e.y * e.y / 3.2); v += uAutoV[i] * s * (exp(-pow((e.x - 11.0) / 2.2, 2.0)) * 1.1 - exp(-pow((e.x + 8.5) / 3.0, 2.0)) * 0.8) * uDt; }
  vec2 b = min(vUv, 1.0 - vUv); float orilla = smoothstep(0.0, 0.05, min(b.x, b.y)); gl_FragColor = vec4(clamp((c.r + v * uDt) * mix(0.94, 1.0, orilla), -1.5, 1.6), v * mix(0.94, 1.0, orilla), 0.0, 1.0);
}`, u);
  U.uOndasR.value.set(x0, z0, ancho, largo); U.uOndasF.value = 1;
  return {
    u, gota(x, z, f = 9, rad = 3) { u.uGota.value.set(x, z, f, rad); },
    mover(dt) {
      resto = Math.min(resto + dt, 0.05); let n = 0; while (resto > 1 / 130 && n < 5) { const h = Math.min(resto, 1 / 70); u.uDt.value = h; resto -= h; n++; u.tO.value = est[cual].texture; cual ^= 1; p.ir(r, est[cual]); u.uGota.value.z = 0; }
      r.setRenderTarget(null); U.uOndas.value = est[cual].texture;
    },
    limpiar() { for (const t of est) { r.setRenderTarget(t); r.setClearColor(0, 0); r.clear(); } r.setRenderTarget(null); r.setClearColor(0xffffff, 1); U.uOndas.value = est[cual].texture; },
  };
}
