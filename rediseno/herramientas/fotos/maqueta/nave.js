// Nave tipo a escala, en metros, dibujada desde cero para que las fotos salgan con andenes, puertas y techo correctos.
// x: a lo largo de la hilera · y: hacia arriba · z: hacia la calle (fachada en z = 0, fondo en z = -45)
import * as T from "./node_modules/three/build/three.module.js";
export { T };
export const W = 15, L = 45, ALTA = 10.2, BAJA = 7.4, ZOC = 1.2, MARCO = 9, BAJO = 1.2;           // módulo, fondo, alto y bajo del diente, rodapié, separación de marcos, lo que baja la rampa
const lienzo = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 16; t.colorSpace = T.SRGBColorSpace; return t; };
const tCost = lienzo(64, 8, (g, w, h) => { g.fillStyle = "#eef0ef"; g.fillRect(0, 0, w, h); g.fillStyle = "#c3c9cb"; g.fillRect(4, 0, 7, h); g.fillStyle = "#ffffff"; g.fillRect(11, 0, 10, h); g.fillStyle = "#d3d8d9"; g.fillRect(21, 0, 5, h); }); tCost.repeat.set(4, 1);
const tCort = lienzo(8, 64, (g, w, h) => { g.fillStyle = "#f3f4f4"; g.fillRect(0, 0, w, h); g.fillStyle = "#b9bfc2"; g.fillRect(0, 0, w, 10); g.fillStyle = "#fff"; g.fillRect(0, 10, w, 14); }); tCort.repeat.set(1, 8);
const tTab = lienzo(128, 64, (g, w, h) => { g.fillStyle = "#cbb8a8"; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = -1; c < 3; c++) { g.fillStyle = ["#b0583c", "#a9523a", "#b96347", "#a34c36"][(r * 3 + c + 4) % 4]; g.fillRect(c * 64 + (r % 2) * 32 + 2, r * 16 + 2, 60, 12); } }); tTab.repeat.set(2, 4);
const tLosa = lienzo(512, 512, (g, w, h) => { g.fillStyle = "#bcb8af"; g.fillRect(0, 0, w, h); g.fillStyle = "#8f8b83"; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); }); tLosa.repeat.set(.2, .2);
const tTierra = lienzo(256, 256, (g, w, h) => { g.fillStyle = "#b79a76"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = i % 2 ? "#a98b67" : "#c4a883"; g.fillRect(Math.sin(i * 91.7) * .5 * w + w / 2, Math.sin(i * 47.3) * .5 * h + h / 2, 3, 2); } }); tTierra.repeat.set(.1, .1);
const M = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .85, metalness: 0, side: T.DoubleSide, ...o });
export const mat = { lamina: M("#ffffff", { map: tCost }), acero: M("#f6f7f7"), cortina: M("#ffffff", { map: tCort }), tabique: M("#ffffff", { map: tTab }), concreto: M("#c4c0b6"), losa: M("#ffffff", { map: tLosa }), rampa: M("#a5a199"), tierra: M("#ffffff", { map: tTierra }), vidrio: M("#4f6675", { roughness: .3 }), negro: M("#23262a"), amarillo: M("#f2b61c"), gris: M("#8b9094"), blanco: M("#ffffff"), pasto: M("#7f9a52"), hoja: M("#4d7038"), madera: M("#c49a62"), naranja: M("#f07018"), mezclilla: M("#3d506b"), piel: M("#a8714c"), malla: M("#8a5a3c"), monte: M("#8d9a6a"), grua: M("#e8ab17"), rojo: M("#b8321f") };
export const mojado = M("#a9a59c", { roughness: .25 }), sombra = M("#25282a"), varilla = M("#7a4a30"), corte = M("#8f7352"), fresco = M("#9b9a95"), relleno = M("#a68862"), pulido = M("#c9c7c1", { roughness: .3 });
export const caja = (g, w, h, d, m, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
export const barra = (g, a, b, s, m, s2 = s) => { const p = new T.Vector3(...a), q = new T.Vector3(...b), l = p.distanceTo(q), o = new T.Mesh(new T.BoxGeometry(s, s2, l), m); o.position.copy(p).add(q).multiplyScalar(.5); o.lookAt(q); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
export const tubo = (g, a, b, r, m) => { const p = new T.Vector3(...a), q = new T.Vector3(...b), o = new T.Mesh(new T.CylinderGeometry(r, r, p.distanceTo(q), 14), m); o.position.copy(p).add(q).multiplyScalar(.5); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), q.clone().sub(p).normalize()); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
// plano de cuatro esquinas con medidas en metros: u corre de a hacia b, v de a hacia d
export const plano = (g, a, b, c, d, m) => { const [A, B, C, D] = [a, b, c, d].map(p => new T.Vector3(...p)), u = A.distanceTo(B), v = A.distanceTo(D), geo = new T.BufferGeometry().setFromPoints([A, B, C, A, C, D]); geo.setAttribute("uv", new T.Float32BufferAttribute([0, 0, u, 0, u, v, 0, 0, u, v, 0, v], 2)); geo.computeVertexNormals(); const o = new T.Mesh(geo, m); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
export const muro = (g, pts, huecos, m, z, al = 0) => { const s = new T.Shape(pts.map(p => new T.Vector2(...p))); for (const [x, y, w, h] of huecos) { const r = new T.Path(); r.moveTo(x, y); r.lineTo(x + w, y); r.lineTo(x + w, y + h); r.lineTo(x, y + h); r.closePath(); s.holes.push(r); } const o = new T.Mesh(new T.ShapeGeometry(s), m); o.position.z = z; o.rotation.y = al; o.castShadow = o.receiveShadow = true; g.add(o); return o; };
export const persona = (g, x, y, z, giro = 0, hincado = 0) => { const p = new T.Group(), a = new T.Group(), q = hincado ? .34 : .82; if (hincado) { caja(p, .4, .2, .75, mat.mezclilla, 0, .12, -.2); caja(p, .38, .36, .42, mat.mezclilla, 0, .32, -.18); } else { caja(p, .15, .82, .2, mat.mezclilla, -.1, .41, 0); caja(p, .15, .82, .2, mat.mezclilla, .1, .41, .06); }
  caja(a, .44, .6, .26, mat.naranja, 0, .3, 0); caja(a, .45, .06, .27, mat.blanco, 0, .24, 0); for (const i of [-.27, .27]) { if (hincado) caja(a, .11, .11, .6, mat.gris, i * .8, .42, .3); else caja(a, .1, .56, .12, mat.gris, i, .3, .03); } const c = new T.Mesh(new T.SphereGeometry(.12, 14, 10), mat.piel); c.position.set(0, .74, .03); a.add(c); const k = new T.Mesh(new T.SphereGeometry(.155, 16, 8, 0, 7, 0, 1.6), mat.blanco); k.position.set(0, .78, .03); a.add(k); const ala = new T.Mesh(new T.CylinderGeometry(.19, .19, .02, 16), mat.blanco); ala.position.set(0, .78, .06); a.add(ala);
  a.position.set(0, q, hincado ? -.12 : 0); if (hincado) a.rotation.x = .62; p.add(a); p.position.set(x, y, z); p.rotation.y = giro; p.traverse(o => { o.castShadow = true; }); g.add(p); return p; };
export const arbol = (g, x, z, h = 4.2) => { tubo(g, [x, 0, z], [x, h * .5, z], .06, mat.madera); for (const [a, b, c, r] of [[0, .62, 0, .27], [.14, .78, .1, .22], [-.13, .76, -.08, .22], [0, .93, 0, .17]]) { const o = new T.Mesh(new T.IcosahedronGeometry(h * r, 1), mat.hoja); o.position.set(x + a * h, h * b, z + c * h); o.castShadow = true; g.add(o); } };
export const auto = (g, x, z, giro = 0, color = "#e9ebec") => { const a = new T.Group(), m = M(color); caja(a, 1.78, .62, 4.3, m, 0, .62, 0); caja(a, 1.6, .55, 2.2, mat.vidrio, 0, 1.18, -.2); caja(a, 1.5, .08, 1.8, m, 0, 1.47, -.2); for (const i of [-1, 1]) for (const j of [-1.35, 1.35]) { const r = tubo(a, [i * .7, .33, j], [i * .92, .33, j], .33, mat.negro); r.castShadow = true; } a.position.set(x, 0, z); a.rotation.y = giro; g.add(a); return a; };
// Caja seca de 53 pies con su tracto. El origen es la orilla trasera de la caja, a nivel de su piso; mira hacia +z
export const trailer = (g, x, y, z, baja = 0, tracto = true) => {
  const t = new T.Group(); caja(t, 2.6, 2.8, 16.15, mat.blanco, 0, 1.42, 8.08); caja(t, 2.5, .16, 16, mat.gris, 0, -.08, 8.05); caja(t, 2.3, .1, .1, mat.negro, 0, -.62, .2); for (const i of [-.9, .9]) caja(t, .1, .5, .1, mat.negro, i, -.38, .2);
  const eje = zz => { for (const i of [-1, 1]) tubo(t, [i * .72, -.68, zz], [i * 1.28, -.68, zz], .51, mat.negro); }; eje(2.4); eje(3.65); for (const i of [-.8, .8]) caja(t, .14, .95, .14, mat.gris, i, -.62, 12.2);
  t.position.set(x, y, z); t.rotation.x = -baja; g.add(t);
  if (tracto) { const c = new T.Group(); caja(c, 2.1, .3, 6.6, mat.negro, 0, .8, 3.3); caja(c, 2.45, 2.5, 2.1, mat.blanco, 0, 2.2, 4.0); caja(c, 2.3, .8, .1, mat.vidrio, 0, 2.75, 5.06); caja(c, 2.1, 1.15, 1.7, mat.blanco, 0, 1.5, 5.85); caja(c, 1.5, .8, .08, mat.gris, 0, 1.45, 6.72); caja(c, 2.4, .35, .25, mat.gris, 0, .62, 6.8); for (const [zz] of [[.7], [1.95], [5.9]]) for (const i of [-1, 1]) tubo(c, [i * .7, .51, zz], [i * 1.22, .51, zz], .51, mat.negro); const f = 16.15 * Math.cos(baja); c.position.set(x, 0, z + f - 2.6); g.add(c); }
  return t;
};
const alto = (x0, x) => ALTA + (BAJA - ALTA) * (x - x0) / W;
// Armadura del diente: triángulo rectángulo, su lado vertical al principio (donde va la ventana alta) y la cuerda de arriba bajando hacia el canalón
export function armadura(g, x0, z, dy = 0, m = mat.acero) {
  const b = 6.75 + dy, y = x => alto(x0, x) - .22 + dy; barra(g, [x0, b, z], [x0 + W, b, z], .16, m); barra(g, [x0, y(x0), z], [x0 + W, y(x0 + W), z], .18, m); const n = 6, p = W / n;
  for (let i = 0; i <= n; i++) barra(g, [x0 + i * p, b, z], [x0 + i * p, y(x0 + i * p), z], .1, m); for (let i = 0; i < n; i++) barra(g, [x0 + i * p, y(x0 + i * p), z], [x0 + (i + 1) * p, b, z], .085, m);
}
export const columna = (g, x, z, h = 6.65, m = mat.acero) => { caja(g, .34, h, .34, m, x, h / 2, z); caja(g, .62, .04, .62, m, x, .02, z); for (const i of [-.23, .23]) for (const j of [-.23, .23]) tubo(g, [x + i, .02, z + j], [x + i, .14, z + j], .022, mat.gris); };
// ventana alta: postes, cuerdas y cruces a lo largo de z; con vidrio si se pide
export function ventanaAlta(g, x, z0, z1, vidrio, dy = 0) {
  barra(g, [x, 6.75 + dy, z0], [x, 6.75 + dy, z1], .16, mat.acero); barra(g, [x, 7.62 + dy, z0], [x, 7.62 + dy, z1], .12, mat.acero); barra(g, [x, ALTA - .22 + dy, z0], [x, ALTA - .22 + dy, z1], .16, mat.acero);
  const paso = vidrio ? 1.5 : 3; for (let z = z0; z >= z1 - .01; z -= paso) barra(g, [x - (vidrio ? .06 : 0), 7.62 + dy, z], [x - (vidrio ? .06 : 0), ALTA - .22 + dy, z], vidrio ? .07 : .1, mat.acero);
  if (vidrio) { plano(g, [x - .03, 7.7, z0], [x - .03, 7.7, z1], [x - .03, ALTA - .3, z1], [x - .03, ALTA - .3, z0], mat.vidrio); plano(g, [x - .06, 7.3, z0], [x - .06, 7.3, z1], [x - .06, 7.72, z1], [x - .06, 7.72, z0], mat.blanco); } else for (let z = z0; z > z1 + .01; z -= 3) barra(g, [x, 7.62 + dy, z], [x, ALTA - .22 + dy, z - 3], .06, mat.acero);
}
// polines a lo largo de z, encima de las armaduras, cada 1.5 m; canalón al pie de la siguiente ventana alta
export const polines = (g, x0, z0, z1, de = 0, a = W) => { for (let x = de; x <= a + .01; x += 1.5) caja(g, .08, .2, Math.abs(z1 - z0), mat.acero, x0 + Math.min(x, W - .25), alto(x0, x0 + Math.min(x, W - .25)) - .06, (z0 + z1) / 2); };
// techo: las costillas bajan de la parte alta hacia el canalón (corren a lo largo de x)
export function techo(g, x0, z0, z1, { remate = true, canal = true } = {}) {
  const e = .1; plano(g, [x0 - .15, ALTA + e, z0], [x0 - .15, ALTA + e, z1], [x0 + W - .55, alto(x0, x0 + W - .55) + e, z1], [x0 + W - .55, alto(x0, x0 + W - .55) + e, z0], mat.lamina);
  if (remate) caja(g, .3, .28, Math.abs(z1 - z0), mat.blanco, x0 - .12, ALTA + .02, (z0 + z1) / 2);
  if (canal) canalon(g, x0 + W, z0, z1);
}
export const canalon = (g, x, z0, z1) => { const l = Math.abs(z1 - z0), z = (z0 + z1) / 2; caja(g, .5, .03, l, mat.gris, x - .3, BAJA - .22, z); caja(g, .03, .3, l, mat.blanco, x - .55, BAJA - .1, z); };
// Fachada de un módulo: cochera techada con rampa que baja, puerta de personal a nivel de calle, oficinas en dos niveles
export const HONDO = -3.6, COCHERA = [1.4, 5.0, 5.2], HUECOS = { puerta: [8.0, 0, 1.0, 2.2], abajo: [10, 1.35, 3.8, 1.35], arriba: [8.0, 4.15, 5.8, 1.35] };
export function fachada(g, x0, { cortina = true, puertas = true, vidrios = true, muros = true } = {}) {
  const [cx, cw, ch] = COCHERA, q = (h, dx = 0) => [x0 + h[0] + dx, h[1], h[2], h[3]], hondo = HONDO;
  if (muros) {
    muro(g, [[x0, ZOC], [x0 + cx, ZOC], [x0 + cx, ch], [x0 + cx + cw, ch], [x0 + cx + cw, ZOC], [x0 + HUECOS.puerta[0], ZOC], [x0 + HUECOS.puerta[0], 2.2], [x0 + 9, 2.2], [x0 + 9, ZOC], [x0 + W, ZOC], [x0 + W, BAJA], [x0, ALTA]], [q(HUECOS.abajo), q(HUECOS.arriba)], mat.lamina, 0);
    barra(g, [x0, ALTA + .05, .06], [x0 + W, BAJA + .05, .06], .16, mat.blanco, .3);                                                                                                                                                                         // remate de la orilla
    for (const x of [cx, cx + cw]) caja(g, .16, ch, .2, mat.blanco, x0 + x, ch / 2, .02); caja(g, cw + .3, .2, .24, mat.blanco, x0 + cx + cw / 2, ch + .05, .02);                                                                                                // marco de la cochera
    plano(g, [x0 + cx, ch, 0], [x0 + cx + cw, ch, 0], [x0 + cx + cw, ch, hondo], [x0 + cx, ch, hondo], mat.blanco); for (const x of [cx, cx + cw]) { plano(g, [x0 + x, ZOC, 0], [x0 + x, ZOC, hondo], [x0 + x, ch, hondo], [x0 + x, ch, 0], mat.lamina); }
  }
  // rodapié de tabique con castillos y dala
  const tramos = [[0, cx], [cx + cw, HUECOS.puerta[0]], [9, W]]; for (const [a, b] of tramos) { muro(g, [[x0 + a, 0], [x0 + b, 0], [x0 + b, ZOC], [x0 + a, ZOC]], [], mat.tabique, .05); caja(g, b - a, .12, .22, mat.concreto, x0 + (a + b) / 2, ZOC, .02); }
  for (const x of [cx, cx + cw]) plano(g, [x0 + x, 0, 0], [x0 + x, 0, hondo], [x0 + x, ZOC, hondo], [x0 + x, ZOC, 0], mat.tabique);
  // fondo de la cochera: frente de concreto del andén, cortina de 3 × 3.2 con su umbral al nivel del piso de la nave, topes de hule
  if (muros) muro(g, [[x0 + cx, 0], [x0 + cx + cw, 0], [x0 + cx + cw, ch], [x0 + cx, ch]], [[x0 + cx + 1, .001, 3, 3.2]], mat.lamina, hondo); caja(g, cw, BAJO, .3, mat.concreto, x0 + cx + cw / 2, -BAJO / 2, hondo - .15);
  if (cortina) { muro(g, [[x0 + cx + 1, 0], [x0 + cx + 4, 0], [x0 + cx + 4, 3.2], [x0 + cx + 1, 3.2]], [], mat.cortina, hondo - .08); } else if (muros) caja(g, 3, 3.2, .05, mat.negro, x0 + cx + 2.5, 1.6, hondo - .6);
  if (cortina) { for (const x of [1.35, 3.65]) caja(g, .28, .5, .14, mat.negro, x0 + cx + x, -.32, hondo + .08); caja(g, 2, .06, .3, mat.amarillo, x0 + cx + 2.5, .0, hondo + .05); }
  // puerta de personal, ventanas
  const [px, , pw, ph] = HUECOS.puerta; if (puertas) { caja(g, pw, ph, .06, mat.gris, x0 + px + .5, ph / 2, .02); caja(g, .32, .6, .08, mat.vidrio, x0 + px + .5, 1.6, .03); caja(g, .05, .16, .1, mat.negro, x0 + px + .88, 1.02, .06); caja(g, 1.7, .09, 1.0, mat.blanco, x0 + px + .5, 2.62, .5); } caja(g, 1.6, .06, 1.1, mat.concreto, x0 + px + .5, .03, .6);
  if (muros) for (const h of [HUECOS.abajo, HUECOS.arriba]) { const [a, b, w, k] = h; if (vidrios) caja(g, w, k, .05, mat.vidrio, x0 + a + w / 2, b + k / 2, -.05); for (let i = 0; i <= Math.round(w / 1.25); i++) caja(g, .07, k, .1, mat.negro, x0 + a + i * w / Math.round(w / 1.25), b + k / 2, 0); caja(g, w, .07, .1, mat.negro, x0 + a + w / 2, b, 0); caja(g, w, .07, .1, mat.negro, x0 + a + w / 2, b + k, 0); }
  caja(g, .36, BAJA - .1, .3, mat.blanco, x0 + W, (BAJA - .1) / 2, .08); tubo(g, [x0 + W - .32, 0, .16], [x0 + W - .32, BAJA - .3, .16], .075, mat.blanco); caja(g, .34, .34, .3, mat.blanco, x0 + W - .02, BAJA - .1, .2);                                                                                                                 // bajante con su caja
}
// Rampa: 16 m de largo, baja 1.20 m hacia el fondo de la cochera; muretes con la orilla de arriba a nivel, pintada de amarillo
export const RAMPA = [12.4, HONDO];
export function rampa(g, x0, { terminada = true } = {}) {
  const [cx, cw] = COCHERA, [z0, z1] = RAMPA, a = x0 + cx + .25, b = x0 + cx + cw - .25; plano(g, [a - .14, 0, z0], [b + .14, 0, z0], [b + .14, -BAJO, z1], [a - .14, -BAJO, z1], terminada ? mat.rampa : mat.tierra);
  for (const x of [a - .12, b + .12]) { caja(g, .24, BAJO + .25, 11.9, mat.concreto, x, -BAJO / 2 + .125, 5.95); if (terminada) caja(g, .26, .06, 11.9, mat.amarillo, x, .28, 5.95); caja(g, .24, BAJO + .02, 5, mat.concreto, x, -BAJO / 2, -2.5 + 0); if (terminada) tubo(g, [x + (x < x0 + cx + 2 ? -.35 : .35), 0, .7], [x + (x < x0 + cx + 2 ? -.35 : .35), 1.1, .7], .09, mat.amarillo); }
  if (terminada) caja(g, b - a, .03, .3, mat.negro, (a + b) / 2, -BAJO + .06, z1 + .5);                                                                                                                                                                   // rejilla del desagüe
}
// piso exterior con los huecos de las rampas; en obra, tierra
export function patio(g, x0, n, fondo, { obra = false, orilla = 14 } = {}) {
  const [cx, cw] = COCHERA, [z0] = RAMPA, m = obra ? mat.tierra : mat.losa, piso = (a, b, p, q) => plano(g, [a, 0, p], [b, 0, p], [b, 0, q], [a, 0, q], m);
  piso(x0 - orilla, x0 + n * W + orilla, fondo, z0); piso(x0 - orilla, x0 + cx + .13, z0, 0); for (let i = 0; i < n; i++) { const a = x0 + i * W + cx + cw - .13, b = i < n - 1 ? x0 + (i + 1) * W + cx + .13 : x0 + n * W + orilla; piso(a, b, z0, 0); }
}
export function lateral(g, x, z0, z1, { muros = true, vidrio = true, lado = -1 } = {}) { plano(g, [x + lado * .05, 0, z0], [x + lado * .05, 0, z1], [x + lado * .05, ZOC, z1], [x + lado * .05, ZOC, z0], mat.tabique); caja(g, .22, .12, Math.abs(z1 - z0), mat.concreto, x, ZOC, (z0 + z1) / 2); if (muros) plano(g, [x, ZOC, z0], [x, ZOC, z1], [x, 7.5, z1], [x, 7.5, z0], mat.lamina); }
// Todo un módulo por dentro: columnas, armaduras, polines
export function esqueleto(g, x0, { z0 = -.2, z1 = -L, col0 = true, conPolines = true, vidrio = false } = {}) { const zs = []; for (let z = z0; z >= z1 - .3; z -= MARCO) zs.push(z); for (const z of zs) { if (col0) columna(g, x0, z); armadura(g, x0, z); } ventanaAlta(g, x0, zs[0], zs.at(-1), vidrio); if (conPolines) polines(g, x0, zs[0] + .3, zs.at(-1)); return zs; }
export function escena(ancho, altoPx, cam, mira, fov, sol = [-40, 46, 50], cielo = "#7fb0de", corre = null, k = 62) {
  const s = new T.Scene(); s.background = new T.Color(cielo); const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(ancho, altoPx); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.NoToneMapping; document.body.append(r.domElement);
  const c = new T.PerspectiveCamera(fov, ancho / altoPx, .1, 900); c.position.set(...cam); if (corre === null) c.lookAt(...mira); else { c.lookAt(mira[0], cam[1], mira[2]); c.setViewOffset(ancho, altoPx, 0, -corre * altoPx, ancho, altoPx); } s.add(new T.HemisphereLight("#dfeaf5", "#b5a68c", 1.75)); const d = new T.DirectionalLight("#fff3dc", 2.5); d.position.set(...sol).add(new T.Vector3(...mira)); d.target.position.set(...mira); d.castShadow = true; d.shadow.mapSize.set(4096, 4096); Object.assign(d.shadow.camera, { left: -k, right: k, top: k, bottom: -k, near: 1, far: 260 }); d.shadow.bias = -.0006; d.shadow.normalBias = .03; s.add(d, d.target);
  return { s, r, c, d, pinta: () => { r.render(s, c); window.lista = true; } };
}
export const montes = (g, z = -230, y = 0) => { for (const [x, w, h, dz] of [[-190, 210, 24, 0], [-20, 260, 34, -60], [170, 230, 28, -20], [330, 240, 40, -70]]) { const o = new T.Mesh(new T.SphereGeometry(1, 40, 16), mat.monte); o.scale.set(w / 2, h, 40); o.position.set(x, y - 2, z + dz); g.add(o); } };
