// Portada con recorrido: un parque industrial en 3D que avanza con el scroll.
import { WebGLRenderer, Scene, PerspectiveCamera, DirectionalLight, PCFShadowMap, BasicShadowMap, WebGLRenderTarget, HalfFloatType, DepthTexture, UnsignedIntType, LessEqualCompare, LinearFilter, Mesh, PlaneGeometry, ShaderMaterial, Vector3, Matrix4 } from "three";
import { U } from "./comun.js";
import { crearAtlas } from "./atlas.js";
import { crearMundo, LETRAS, Z, X0 } from "./mundo.js";
import { crearGuion, FIN } from "./guion.js";
import { crearInterfaz } from "./interfaz.js";
import { crearEtiquetas } from "./etiquetas.js";
import { lim, paso, mez } from "./util.js";

const raiz = document.querySelector(".hist"), lienzo = raiz.querySelector(".hist__lienzo"), base = raiz.dataset.base || "", q = new URLSearchParams(location.search);
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches && !q.has("fijo"), chico = matchMedia("(max-width: 860px), (pointer: coarse)").matches;

const conGL = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };
if (quieto || !conGL()) raiz.classList.add("hist--simple"); if (!conGL()) sin3d();
let ui = null;

// equipos sin 3D: el mismo recorrido, pero grabado en video (con «reducir movimiento» queda solo la foto, que pone el CSS)
function sin3d() {
  raiz.classList.add("hist--simple", "hist--sin3d"); if (matchMedia("(prefers-reduced-motion: reduce)").matches || raiz.querySelector(".hist__video")) return;
  const v = document.createElement("video"); v.className = "hist__video"; v.muted = v.loop = v.autoplay = v.playsInline = true; v.setAttribute("aria-hidden", "true"); v.src = base + "historia/recorrido.mp4";
  v.addEventListener("playing", () => raiz.classList.add("hist--video"), { once: true }); raiz.querySelector(".hist__foto")?.append(v); v.play().catch(() => {});
}

// ¿El equipo compara bien la profundidad de las sombras? Con el fondo a 0.5, 0.3 debe dar luz y 0.8 sombra
function comparaSombras(r) {
  if (q.get("sombra") === "mano") return false;
  const d = new DepthTexture(4, 4, UnsignedIntType); d.compareFunction = LessEqualCompare; d.minFilter = d.magFilter = LinearFilter;
  const a = new WebGLRenderTarget(4, 4, { depthTexture: d }), b = new WebGLRenderTarget(1, 1), px = new Uint8Array(4), gl = r.getContext(), e = new Scene();
  const m = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: { s: { value: d } }, depthTest: false, vertexShader: "void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: "uniform sampler2DShadow s; void main(){ gl_FragColor = vec4(texture(s, vec3(0.5, 0.5, 0.3)), texture(s, vec3(0.5, 0.5, 0.8)), textureLod(s, vec3(0.5, 0.5, 0.3), 0.0), 1.0); }" }));
  m.frustumCulled = false; e.add(m);
  r.setRenderTarget(a); gl.clearDepth(0.5); r.clear(); gl.clearDepth(1); r.setRenderTarget(b); r.render(e, new PerspectiveCamera()); r.readRenderTargetPixels(b, 0, 0, 1, 1, px); r.setRenderTarget(null);
  a.dispose(); b.dispose(); d.dispose(); m.geometry.dispose(); m.material.dispose();
  return px[0] > 200 && px[1] < 60 && px[2] > 200;
}

async function iniciar() {
  // Safari puede correr esto antes de tener los estilos: sin ellos las medidas salen mal
  const hoja = document.querySelector('link[rel="stylesheet"][href*="historia.css"]'); if (hoja && !hoja.sheet) await new Promise((s) => { hoja.addEventListener("load", s); hoja.addEventListener("error", s); setTimeout(s, 4000); });
  const simple = raiz.classList.contains("hist--simple"); ui = simple ? null : crearInterfaz(raiz);
  if (!conGL()) return;
  await new Promise((s) => setTimeout(s, 0));                     // deja pintar el título antes de armar la escena
  const { atlas, mascara } = await crearAtlas(base);
  U.uAtlas.value = atlas; U.uMascara.value = mascara;
  const r = new WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: "high-performance" });
  r.setClearColor(0xffffff, 1); r.shadowMap.enabled = true; const porEquipo = comparaSombras(r); r.shadowMap.type = porEquipo ? PCFShadowMap : BasicShadowMap; r.info.autoReset = false;
  const MAPA = chico ? 2048 : 4096, escena = new Scene(), cam = new PerspectiveCamera(36, 1, 0.3, 1200);
  const sol = new DirectionalLight(0xffffff, 1); sol.castShadow = true; sol.shadow.mapSize.set(MAPA, MAPA); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.06; sol.shadow.radius = chico ? 1.6 : 2.2; escena.add(sol, sol.target);
  const t0 = performance.now(), mundo = crearMundo(escena, { fino: !chico }), guion = crearGuion(mundo), etiquetas = simple ? null : crearEtiquetas(raiz, mundo, ui), tMundo = performance.now() - t0;
  const reflejo = new WebGLRenderTarget(8, 8, { type: HalfFloatType, samples: 0 }); U.uReflejo.value = reflejo.texture; U.uReflejoF.value = 1;

  // --- tamaño: en celular el lienzo mide la pantalla grande (lvh), así la barra del navegador no lo mueve
  let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), fijo = q.has("fijo"), sobre = simple ? { sy: 0.02 } : null, Tf = simple ? 97 : +(q.get("T") || 0), vertical = 0;
  const TOPE = 2560 * 1600, tamano = () => {
    W = lienzo.clientWidth; H = lienzo.clientHeight; const d = Math.min(dpr, Math.sqrt(TOPE / (W * H)));
    r.setPixelRatio(d); r.setSize(W, H, false); const w = lienzo.width, h = lienzo.height; U.uRes.value.set(w, h); reflejo.setSize(w >> 1, h >> 1);
    cam.aspect = W / H; vertical = 1 - paso(0.72, 1.3, cam.aspect); U.uPix.value = d; U.uReticula.value.z = 24 * d;
  };
  tamano(); new ResizeObserver(() => { if (lienzo.clientWidth !== W || lienzo.clientHeight !== H) { tamano(); if (simple) dibujar(2000); } }).observe(lienzo);

  // --- reflejo del piso: la misma escena vista desde abajo, a media resolución
  const cr = cam.clone(), v = new Vector3(), X = new Vector3(), Y = new Vector3(), Zv = new Vector3(), m4 = new Matrix4();
  function reflejar() {
    cr.position.set(cam.position.x, -cam.position.y, cam.position.z);
    cam.matrixWorld.extractBasis(X, Y, Zv); X.y *= -1; Y.set(-Y.x, Y.y, -Y.z); Zv.y *= -1;
    m4.makeBasis(X, Y, Zv); cr.quaternion.setFromRotationMatrix(m4); cr.updateMatrixWorld();
    cr.projectionMatrix.copy(cam.projectionMatrix); cr.projectionMatrix.elements[9] *= -1; cr.projectionMatrixInverse.copy(cr.projectionMatrix).invert();
    const f = U.uReticula.value.w; U.uReticula.value.w = 0; U.uEspejo.value = 1; const tv = mundo.tapa.visible; mundo.suelo.visible = mundo.puntos.visible = mundo.tapa.visible = mundo.lejanos.visible = false; r.shadowMap.autoUpdate = false;
    r.setRenderTarget(reflejo); r.clear(); r.render(escena, cr); r.setRenderTarget(null);
    U.uReticula.value.w = f; U.uEspejo.value = 0; mundo.suelo.visible = mundo.puntos.visible = true; mundo.tapa.visible = tv; r.shadowMap.autoUpdate = true;
  }

  // --- puntero: mueve un poco la cámara, levanta los puntos del piso y abre las letras
  const mov = { x: 0, y: 0, f: 0, lx: 0, ly: 0, lf: 0 }, rayo = new Vector3(), der = new Vector3(), arr = new Vector3();
  function puntero(c, dt) {
    if (!ui || fijo) return; const [sx, sy] = ui.suave(), D = Math.hypot(c.px - c.tx, c.py - c.ty, c.pz - c.tz);
    cam.matrixWorld.extractBasis(der, arr, Zv); cam.position.addScaledVector(der, sx * D * 0.011).addScaledVector(arr, sy * D * 0.007); cam.position.y = Math.max(cam.position.y, 0.6); cam.lookAt(c.tx, c.ty, c.tz); cam.updateMatrixWorld();
    const p = ui.punto; rayo.set(p.x, p.y, 0.5).unproject(cam).sub(cam.position).normalize(); const s = 1 - Math.exp(-dt * 9); let f = 0, lf = 0;
    if (p.dentro && rayo.y < -0.03) { const k = -cam.position.y / rayo.y, x = cam.position.x + rayo.x * k, z = cam.position.z + rayo.z * k; if (k < 170) { if (mov.f < 0.02) { mov.x = x; mov.y = z; } mov.x += (x - mov.x) * s; mov.y += (z - mov.y) * s; f = 1; } }
    mov.f += (f - mov.f) * s; U.uPuntero.value.set(mov.x, mov.y, mov.f, 2.3 + cam.position.y * 0.045);
    if (p.dentro && mundo.letras.malla.visible && rayo.z < -0.1) { const k = (LETRAS - 0.4 - cam.position.z) / rayo.z, x = cam.position.x + rayo.x * k, y = cam.position.y + rayo.y * k; if (k > 0 && y > 0 && y < 8 && Math.abs(x) < 16) { if (mov.lf < 0.02) { mov.lx = x; mov.ly = y; } mov.lx += (x - mov.lx) * s; mov.ly += (y - mov.ly) * s; lf = 1; } }
    mov.lf += (lf - mov.lf) * s; mundo.letras.u.uRaton.value.set(mov.lx, mov.ly, mov.lf, 0);
  }

  let inicio = performance.now(), antes = 0, forma = fijo || simple ? 1 : 0;
  function dibujar(ms, prueba = null) {
    const T = prueba ?? (ui && !fijo ? ui.est.T : Tf), t = ms / 1000, dt = lim(t - antes, 0, 0.1); antes = t;
    const { c, a } = guion.aplicar(T, t, vertical); if (sobre) { Object.assign(c, sobre); Object.assign(a, sobre); if (sobre.b0) U.uBruma.value.set(a.b0, a.b1, 0, 0); if (sobre.fw) { U.uFoco.value.set(a.fx, a.fz, a.fw, a.fl); U.uFocoF.value.set(a.ff, a.fs); } }
    if (forma < 1 && prueba === null) forma = lim((ms - inicio - 150) / 2300); mundo.letras.u.uForma.value = forma;
    if (vertical && H < 720) c.sy += 0.045 * vertical;
    cam.position.set(c.px, c.py, c.pz); cam.lookAt(c.tx, c.ty, c.tz); cam.fov = c.fov;
    if (c.sx || c.sy) cam.setViewOffset(W, H, -c.sx * W, -c.sy * H, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); puntero(c, dt);
    // la retícula del cielo se corre con la cámara: queda lejos, pero no pegada al vidrio
    cam.getWorldDirection(v); const h = Math.hypot(v.x, v.z) || 1, px = U.uReticula.value; px.x = Math.round(-Math.atan2(v.x, -v.z) * lienzo.height * 0.9) + lienzo.width / 2; px.y = Math.round(-v.y * lienzo.height * 0.9) + lienzo.height / 2;
    const D = mez(chico ? 50 : 76, Math.hypot(c.tx - c.px, c.tz - c.pz), U.uAltura.value); mundo.puntos.userData.centro.set(cam.position.x + v.x / h * D, cam.position.z + v.z / h * D); mundo.lejanos.visible = U.uAltura.value > 0.56;
    // sombra: el mapa brinca de texel en texel para que no tiemble
    const S = a.os, tx = 2 * S / MAPA; sol.target.position.set(Math.round(a.ox / tx) * tx, 0, Math.round(a.oz / tx) * tx); sol.position.copy(sol.target.position).addScaledVector(U.uSol.value, S * 2.1);
    const sc = sol.shadow.camera; if (sc.right !== S) { sc.left = sc.bottom = -S; sc.right = sc.top = S; sc.near = 5; sc.far = S * 4.2; sc.updateProjectionMatrix(); }
    r.info.reset(); if (chico) U.uReflejoF.value = 0; else if (U.uReflejoF.value > 0.01) reflejar(); r.render(escena, cam); etiquetas?.mover(T, t, cam, W, H, dt);
  }

  // --- se adapta al equipo: si no alcanza la velocidad, baja un poco la resolución
  // (si ni con la mínima mejora, el tope lo pone el sistema, como el ahorro de batería: se regresa a la nítida y ya no se mueve)
  // si la lentitud fue pasajera (la compu ocupada, la pestaña atrás), vuelve a subir; a la tercera se queda como está
  let media = 14, cuenta = -90, ant = 0, visible = true, primera = 0, adaptar = true, subidas = 0; const PISO = Math.min(dpr, chico ? 1.2 : 1), NITIDA = dpr, tope30 = (x) => x > 30 && x < 37;
  const cuadro = (ms) => {
    if (!visible) { ant = 0; return; }
    if (ant) { const d = ms - ant; if (d < 120 && ++cuenta > 0) { media += (d - media) * 0.05; if (adaptar && cuenta > 60 && media > 21.5) {
      if (dpr > PISO) { primera ||= media; dpr = Math.max(PISO, dpr * 0.86); } else { adaptar = false; if (tope30(media) && tope30(primera)) dpr = NITIDA; else return void (ant = ms, dibujar(ms)); }
      cuenta = -30; media = 15; tamano();
    } else if (adaptar && dpr < NITIDA && subidas < 3 && cuenta > 200 && media < 17.6) { subidas++; dpr = Math.min(NITIDA, dpr / 0.86); cuenta = -30; media = 15; tamano(); } } } ant = ms; dibujar(ms);
  };
  lienzo.addEventListener("webglcontextlost", (e) => e.preventDefault()); lienzo.addEventListener("webglcontextrestored", () => { tamano(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "80px" }).observe(raiz.querySelector(".hist__escena"));

  window.__hist = { U, mundo, guion, r, cam, ui, FIN, etiquetas, dibujar, ir(nT, ms = 2000, o = null) { fijo = true; forma = 1; Tf = nT; sobre = o; r.setAnimationLoop(null); raiz.classList.add("lista", "fija"); ui?.fijar(nT); etiquetas?.fijar(nT); dibujar(ms - 16); dibujar(ms); return r.info.render.triangles; }, info: () => ({ tri: r.info.render.triangles, llamadas: r.info.render.calls, mundo: Math.round(tMundo), dpr: +dpr.toFixed(2), sombra: porEquipo ? "equipo" : "mano", ms: +media.toFixed(1), W, H }), listo: false };
  // primera pasada con todo a la vista: compila y sube a la tarjeta para que no se trabe al bajar
  for (const p of [36, 50, 62, 73, 16, 97, 0]) dibujar(0, p);
  inicio = performance.now(); antes = 0; window.__hist.listo = true;
  if (fijo || simple) { if (fijo) window.__hist.ir(Tf, +q.get("fijo") || 2000); else { dibujar(2000); raiz.classList.add("lista"); } } else { ui.presentar(); r.setAnimationLoop(cuadro); }
}
iniciar().catch((e) => {                                           // si algo falla, queda la versión quieta con todos los textos
  console.error(e); window.__error = String(e.stack || e); ui?.quitar(); sin3d();
});
