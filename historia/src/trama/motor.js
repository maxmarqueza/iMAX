// Motor de la portada en puntos: dibuja la escena y le suma el trazo fino de las orillas, como un plano. Baja la nitidez si el equipo no alcanza.
import { WebGLRenderer, Scene, PerspectiveCamera, DirectionalLight, PCFShadowMap, BasicShadowMap, WebGLRenderTarget, DepthTexture, UnsignedIntType, NearestFilter, Vector2, Vector3, Vector4 } from "three";
import { U } from "../comun.js";
import { lim } from "../util.js";
import { pase, comparaSombras } from "../viva/motor.js";

const FINAL = /* glsl */`
varying vec2 vUv; uniform sampler2D tColor, tProf; uniform vec2 uCN; uniform vec3 uTin; uniform float uF, uPaso;
float inv(vec2 o){ float d = textureLod(tProf, vUv + o, 0.0).r; return (uCN.y - d * (uCN.y - uCN.x)) / (uCN.x * uCN.y); }   // 1/z: en un plano cambia parejo, así que solo las orillas saltan
void main(){
  vec2 px = uPaso / vec2(textureSize(tProf, 0)); vec4 c = textureLod(tColor, vUv, 0.0); float w = inv(vec2(0.0)), a = inv(vec2(px.x, 0.0)), b = inv(vec2(-px.x, 0.0)), e = inv(vec2(0.0, px.y)), f = inv(vec2(0.0, -px.y));
  float k = uF / (w * uPaso), lx = (2.0 * w - a - b) * k, ly = (2.0 * w - e - f) * k, cx = max(lx, ly), cc = max(-lx, -ly);
  float l = max(smoothstep(0.5, 1.1, cx) * 0.55 + smoothstep(6.0, 26.0, cx) * 0.45, smoothstep(0.6, 1.3, cc) * 0.40 * (1.0 - smoothstep(4.0, 9.0, cc)));
  gl_FragColor = vec4(mix(c.rgb, uTin, l * c.a), 1.0);
}`;
const NIVELES = [2, 1.7, 1.4, 1.15, 1, 0.8];
export function crearMotor({ lienzo, chico, sombraAMano = false, nivel = 0 }) {
  const mapa = chico ? 2048 : 4096, r = new WebGLRenderer({ canvas: lienzo, antialias: false, alpha: true, powerPreference: "high-performance", stencil: false });
  r.setClearColor(0xffffff, 1); r.shadowMap.enabled = true; const porEquipo = comparaSombras(r, sombraAMano); r.shadowMap.type = porEquipo ? PCFShadowMap : BasicShadowMap; r.info.autoReset = false;
  const escena = new Scene(), cam = new PerspectiveCamera(18, 1, 0.5, 900), sol = new DirectionalLight(0xffffff, 1); sol.castShadow = true; sol.shadow.mapSize.set(mapa, mapa); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.06; sol.shadow.radius = 1.4; escena.add(sol, sol.target);
  const d0 = new DepthTexture(8, 8, UnsignedIntType); d0.minFilter = d0.magFilter = NearestFilter; const rt = new WebGLRenderTarget(8, 8, { samples: 4, depthTexture: d0 });
  const fin = pase(FINAL, { tColor: { value: rt.texture }, tProf: { value: d0 }, uCN: { value: new Vector2() }, uTin: U.uTin, uF: { value: 1 }, uPaso: { value: 1 } });
  const v4 = new Vector4(), M = {
    r, escena, cam, sol, W: 0, H: 0, dpr: 1, vertical: 0, nivel, porEquipo,
    medir() {
      const W = M.W = lienzo.clientWidth || 1, H = M.H = lienzo.clientHeight || 1, d = M.dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), NIVELES[M.nivel], Math.sqrt((chico ? 2.4e6 : 6e6) / (W * H))); r.setPixelRatio(d); r.setSize(W, H, false); rt.setSize(lienzo.width, lienzo.height);
      U.uRes.value.set(lienzo.width, lienzo.height); U.uPix.value = d; cam.aspect = W / H; const s = lim((cam.aspect - 0.72) / 0.58); M.vertical = 1 - s * s * (3 - 2 * s);
    },
    apuntar(c) { cam.position.set(c.px, c.py, c.pz); cam.lookAt(c.tx, c.ty, c.tz); cam.fov = c.fov; cam.near = c.near; cam.far = c.far; cam.setViewOffset(M.W, M.H, -c.sx * M.W, -c.sy * M.H, M.W, M.H); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); },
    asolear(x, z, S) { const t = 2 * S / mapa, c = sol.shadow.camera; sol.target.position.set(Math.round(x / t) * t, 0, Math.round(z / t) * t); sol.position.copy(sol.target.position).addScaledVector(U.uSol.value, S * 2.1); if (c.right !== S) { c.left = c.bottom = -S; c.right = c.top = S; c.near = 5; c.far = S * 4.2; c.updateProjectionMatrix(); } },
    pintar() { r.info.reset(); r.setRenderTarget(rt); r.render(escena, cam); fin.u.uCN.value.set(cam.near, cam.far); fin.u.uF.value = cam.projectionMatrix.elements[5] * rt.height / 2; fin.u.uPaso.value = Math.max(1, Math.round(M.dpr * 0.55)); fin.ir(r, null); },
    bajar() { if (M.nivel >= NIVELES.length - 1) return false; const d = M.dpr; do M.nivel++; while (M.nivel < NIVELES.length - 1 && NIVELES[M.nivel] >= d); M.medir(); return true; },
    subir() { if (M.nivel <= 0) return false; M.nivel--; M.medir(); return true; },
    esperar() { const gl = r.getContext(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); },
    // de la escena a la pantalla (px de la página)
    ver(p, o = {}) { v4.set(p[0], p[1], p[2], 1).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix); o.x = (v4.x / v4.w * 0.5 + 0.5) * M.W; o.y = (0.5 - v4.y / v4.w * 0.5) * M.H; return o; },
  };
  return M;
}
