// Opción A, «Parque vivo»: maqueta de un parque industrial con I, M, A y X en los techos. Una sola toma aérea.
// Los techos se abren como flor bajo el cursor y dejan ver la operación; los verbos del título meten un tráiler, levantan una nave o la construyen.
import { Group, Mesh, InstancedMesh, InstancedBufferAttribute, Object3D, PlaneGeometry, Vector3 } from "three";
import { Malla, C, P as PAT } from "../malla.js";
import { U } from "../comun.js";
import { material, vidrio, sombra, Piezas } from "../material.js";
import { naveB, persona, A, ANCHO, FONDO, POZO, RAMPA, ANDENES, LAMINAS } from "../nave.js";
import { crearKit, armar, lote, LOTE } from "../kit.js";
import { crearInterior, moverInterior } from "../interior.js";
import { crearGrua } from "../grua.js";
import { caja, tractor, PERNO } from "../camion.js";
import { pisoDePuntos, copas, letrasDePuntos, malla } from "../esferas.js";
import { crearSuelo, planoDelParque } from "../suelo.js";
import { acomodar, alturas, bezier, simular } from "../maniobra.js";
import { lim, mez, paso, sale, suave } from "../util.js";
import { crearMotor, crearPuntero } from "./motor.js";
import { crearOndas } from "./ondas.js";

const PI = Math.PI, CALLE = 39, CARRIL = 3.6, [NX, NZ] = LAMINAS, Y_TECHO = 12.25;
const AMBAR = [1.0, 0.50, 0.004], TINTA = [0.0085, 0.030, 0.078];

// Coche sencillo, frente a +z
function coche(m) {
  const o = { c: C.blanco, g: 0.55 };
  m.caja(-0.92, 0.28, -2.2, 0.92, 0.84, 2.2, o); m.perfil([[-1.75, 0.84], [-1.15, 1.42], [0.45, 1.42], [1.15, 0.84]], "zy", -0.8, 0.8, { c: C.noche, g: 0.9 }); m.caja(-0.74, 1.40, -1.12, 0.74, 1.47, 0.42, o);
  for (const x of [-0.9, 0.9]) for (const z of [-1.35, 1.35]) m.cil(x - 0.12, 0.33, z, 0.33, 0.24, "x", 10, { c: C.goma, g: 0.1 });
  m.caja(-0.8, 0.52, 2.2, -0.45, 0.68, 2.22, { c: C.luz, e: 1 }); m.caja(0.45, 0.52, 2.2, 0.8, 0.68, 2.22, { c: C.luz, e: 1 }); m.caja(-0.8, 0.55, -2.22, -0.5, 0.68, -2.2, { c: "#ff3b2e", e: 0.6 }); m.caja(0.5, 0.55, -2.22, 0.8, 0.68, -2.2, { c: "#ff3b2e", e: 0.6 });
}

// Hojas del techo: cada una tiene su resorte. Se apartan del cursor, se levantan de la orilla de afuera y se quedan paradas como pétalos
export class Techo {
  constructor(kit, tabla) {
    this.t = tabla; this.h = kit.lista.filter((q) => q.g === "cubierta"); const n = this.n = this.h.length; this.q = new Float32Array(n * 2); this.v = new Float32Array(n * 2); this.vivo = false;
    this.az = this.h.map((_, i) => { const s = Math.sin(i * 91.7) * 43758.5; return s - Math.floor(s); });
    // los equipos van montados en la hoja que tienen debajo
    this.e = kit.lista.filter((q) => q.g === "equipo").map((q) => { let k = 0, m = 1e9; this.h.forEach((h, i) => { const d = Math.hypot(h.piv[0] - q.piv[0], h.piv[2] - q.piv[2]); if (d < m) { m = d; k = i; } }); return [q.id, k]; });
  }
  // f: { x, z, r } foco en metros de la nave; r = 0 cierra
  // frentes: ondas que cruzan los techos y van levantando hojas a su paso; X, Z es el lugar de la nave
  mover(dt, f, frentes, X, Z) {
    const { q, v, h, n, az } = this, R = f.r; let mov = 0; const pasos = Math.max(1, Math.ceil(dt / 0.012)), d1 = dt / pasos;
    for (let i = 0; i < n; i++) {
      const p = h[i].piv, a = i * 2; let ex = p[0] - f.x, ez = p[2] - f.z, d = Math.hypot(ex, ez), tx = 0, tz = 0;
      if (R > 0.4 && d < R + 5) { if (d < 1.2) { const g = az[i] * 6.283; ex = ex * 0.5 + Math.cos(g); ez = ez * 0.5 + Math.sin(g); } const l = Math.hypot(ex, ez), w = 1 - paso(R - 1.5, R + 5, d), m = w * Math.max(1.5, R + 1.2 - d + az[i] * 1.6); tx = ex / l * m; tz = ez / l * m; }
      for (const w of frentes) { const wx = X + p[0] - w.x, wz = Z + p[2] - w.z, l = Math.hypot(wx, wz) || 1, u = (l - w.r) / w.a, g = u * u < 5 ? Math.exp(-u * u) * w.f : 0; if (g > 0.03) { tx += wx / l * g; tz += wz / l * g; } }
      const k = 62 + az[i] * 46, c = 11 + az[i] * 4; let x = q[a], z = q[a + 1], vx = v[a], vz = v[a + 1];
      for (let s = 0; s < pasos; s++) { vx += ((tx - x) * k - vx * c) * d1; vz += ((tz - z) * k - vz * c) * d1; x += vx * d1; z += vz * d1; }
      q[a] = x; q[a + 1] = z; v[a] = vx; v[a + 1] = vz; mov = Math.max(mov, Math.abs(x), Math.abs(z), Math.abs(vx) * 0.1);
    }
    if (mov < 0.004 && !this.vivo) return false; this.vivo = mov >= 0.004;
    for (let i = 0; i < n; i++) this.poner(h[i].id, i); for (const [id, i] of this.e) this.poner(id, i); this.t.lista(); return true;
  }
  poner(id, i) {
    const p = this.h[i].piv, x = this.q[i * 2], z = this.q[i * 2 + 1], m = Math.hypot(x, z), o = id * 16, d = this.t.d; let ux = 1, uz = 0; if (m > 1e-4) { ux = x / m; uz = z / m; }
    const a = Math.min(1, m / 3.4), th = 1.42 * a * a * (3 - 2 * a) + Math.max(0, m - 3.4) * 0.012, c = Math.cos(th), s = Math.sin(th), k = 1 - c, ax = uz, az = -ux, hs = 1.95, dx = x + ux * hs * (1 - c), dz = z + uz * hs * (1 - c), dy = hs * s + a * 0.12;
    const r0 = c + ax * ax * k, r1 = -az * s, r2 = ax * az * k, r3 = az * s, r5 = -ax * s, r7 = ax * s, r8 = c + az * az * k;
    d[o] = r0; d[o + 1] = r1; d[o + 2] = r2; d[o + 3] = p[0] + dx - (r0 * p[0] + r1 * p[1] + r2 * p[2]);
    d[o + 4] = r3; d[o + 5] = c; d[o + 6] = r5; d[o + 7] = p[1] + dy - (r3 * p[0] + c * p[1] + r5 * p[2]);
    d[o + 8] = r2; d[o + 9] = r7; d[o + 10] = r8; d[o + 11] = p[2] + dz - (r2 * p[0] + r7 * p[1] + r8 * p[2]); d[o + 12] = 1; d[o + 13] = 0;
  }
}

export function crearParque({ lienzo, chico, alto, sombraAMano, nivel = 0 }) {
  const M = crearMotor({ lienzo, chico, sombraAMano, nivel, reflejo: false, mapa: chico ? 2048 : 4096 }), { escena, cam, r } = M;
  M.medir(); M.fondoEntero.value = 1; U.uPaso.value = 2.4; U.uSombraP.value.set(9000, 9999); U.uSol.value.set(-0.60, 0.70, -0.16).normalize();
  // ------------------------------------------------------------------ Lugares: en computadora una hilera, en celular dos por dos
  const SITIOS = alto ? [[-38, -54], [26, -54], [-74, 50], [-10, 50]] : [[-120, 0], [-56, 0], [8, 0], [72, 0]], EJES = alto ? [-54 + CALLE, 50 + CALLE] : [CALLE], LARGO = alto ? 130 : 230, QUIEN = { rentar: 1, comprar: 2, construir: 3 };
  const mat = material(), mv = vidrio(), ms = sombra(), o3 = new Object3D(); let sem = 7; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  const poner = (g, padre = escena, m = mat, sm = ms) => { const o = new Mesh(g, m); o.receiveShadow = true; if (sm) { o.castShadow = true; o.customDepthMaterial = sm; } padre.add(o); return o; };
  const varios = (g, l, padre = escena) => {                                  // l: [x, y, z, giro, inclinación, [tono]]
    const m = new InstancedMesh(g.clone(), mat, l.length), a = new Float32Array(l.length * 4); l.forEach(([x, y, z, ry = 0, rx = 0, t = [1, 1, 1]], i) => { o3.position.set(x, y, z); o3.rotation.set(rx, ry, 0, "YXZ"); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); a.set([...t, 0], i * 4); });
    m.geometry.setAttribute("aInst", new InstancedBufferAttribute(a, 4)); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = ms; m.frustumCulled = false; padre.add(m); return m;
  };

  // ------------------------------------------------------------------ Naves desarmables, cada una con su tabla de piezas y su terreno
  const kit = crearKit(), hojas = kit.lista.filter((q) => q.g === "hoja"), gl = (() => { const m = new Malla(); lote(m); return m.geometria(); })(), gc = (() => { const m = new Malla(); caja(m); return m.geometria(); })();
  const gt = (c) => { const m = new Malla(); tractor(m, { color: c }); return m.geometria(); }, azul = gt(C.tinta2), amar = gt(C.amarillo), blan = gt(C.blanco);
  const naves = SITIOS.map(([X, Z], i) => {
    const eje = new Group(), g = new Group(); eje.position.set(X + 23.5, 0, Z - 21.5); g.position.set(-23.5, 0, 21.5); eje.add(g); escena.add(eje);
    const tabla = new Piezas(kit.lista.length), m = material({ piezas: tabla.tex }), o = poner(kit.geo, g, m, sombra(tabla.tex)); o.frustumCulled = false; const v = poner(kit.vid, g, vidrio(tabla.tex), null); v.renderOrder = 5; v.frustumCulled = false;
    const L = A.techo[i]; if (L) m.uniforms.uLetra.value.set(L[0], L[1], L[2] - L[0], 1);
    const placa = poner(gl, g); placa.visible = false;
    // cajas estacionadas en los andenes, siempre las mismas
    const libres = { 0: [4], 1: [3, 4], 2: [2], 3: [3] }[i], est = ANDENES.map((x, k) => [x, k]).filter(([, k]) => !libres.includes(k) && az() < 0.62).map(([x]) => [x, -1.25, 0.1, 0, 0.0745]), parados = varios(gc, est, g);
    return { i, X, Z, eje, g, tabla, m, o, v, placa, parados, techo: new Techo(kit, tabla), foco: { x: 24, z: -28, r: 0 }, vr: 0, p: 0, listo: false, abre: 0, cx: 24, cz: -28, cortina: new Float32Array(8), alza: 0, va: 0, giro: 0, color: 0, libres };
  });

  // ------------------------------------------------------------------ Terreno
  const cajas = [], sin = [], muros = [], huecos = [], zonas = [];
  for (const { X, Z } of naves) {
    cajas.push([X, Z - FONDO, X + ANCHO, Z, 0.5], [X - 1.9, Z - 13.6, X + 11, Z + 1.9, 0.5]); muros.push([X, Z - FONDO, X + ANCHO, Z], [X - 1.9, Z - 13.6, X + 11, Z + 1.9]);
    sin.push([X - 3, Z - FONDO - 1, X + ANCHO + 1, Z + 1], [X - 4, Z - 15, X + 12, Z + 4], [X + POZO[0] - 1, Z, X + POZO[1] + 1, Z + RAMPA + 1]); huecos.push([X + POZO[0], Z, X + POZO[1], Z + RAMPA]); zonas.push({ x0: X + POZO[0], x1: X + POZO[1], z: Z });
  }
  for (const z of EJES) sin.push([-700, z - 8.6, 700, z + 8.6]);
  U.uPlanoR.value.set(-LARGO, -170, LARGO * 2, 340); U.uPlano.value = planoDelParque(cajas, sin, [], 0.8, muros); escena.add(crearSuelo(huecos));
  const gt0 = new PlaneGeometry(POZO[1] - POZO[0] + 0.3, RAMPA + 0.3); gt0.rotateX(-PI / 2); gt0.translate((POZO[0] + POZO[1]) / 2, 0.012, RAMPA / 2); const mp = escena.children[escena.children.length - 1].material;
  for (const n of naves) { n.tapa = new Mesh(gt0, mp); n.tapa.position.set(n.X, 0, n.Z); n.tapa.receiveShadow = true; n.tapa.visible = false; escena.add(n.tapa); }
  const puntos = pisoDePuntos(alto ? 84 : 176, alto ? 130 : 104); escena.add(puntos); puntos.userData.centro.set(0, alto ? 6 : -6);

  // calles: carpeta clara, banqueta y raya central hecha de puntos amarillos
  const ca = new Malla(), rayas = [];
  for (const z of EJES) {
    ca.caja(-600, 0.005, z - 7.4, 600, 0.03, z + 7.4, { c: "#dfe6ee", g: 0.12, caras: "Y" }); for (const s of [-1, 1]) { ca.caja(-600, 0, z + s * 7.4, 600, 0.16, z + s * 8.6, { c: "#f3f6f9", g: 0.2, caras: "YzZ" }); ca.caja(-600, 0.03, z + s * 7.0 - 0.09, 600, 0.05, z + s * 7.0 + 0.09, { c: C.blanco, e: 0.35, caras: "Y" }); }
    for (let x = -LARGO; x <= LARGO; x += 2.4) rayas.push(x, z, 0.34, 1);
  }
  // patio: rayas de los cajones de maniobra
  for (const { X, Z } of naves) for (let k = 0; k <= 7; k++) { const x = X + 12.65 + k * 4.7; ca.caja(x - 0.08, 0.005, Z + RAMPA + 1, x + 0.08, 0.03, Z + RAMPA + 11, { c: C.amarillo, e: 0.25, caras: "Y" }); }
  const mc = poner(ca.geometria(), escena, mat, null);
  const gR = pisoDePuntos(1, 1).geometry.clone(); gR.deleteAttribute("aIJ"); gR.setAttribute("aP", new InstancedBufferAttribute(new Float32Array(rayas), 4)); gR.instanceCount = rayas.length / 4;
  escena.add(malla(gR, "attribute vec4 aP; void main(){ float o = sin(aP.x * 0.10 - uTiempo * 2.2) * 0.5 + 0.5; vec3 w = vec3(aP.x, aP.z + o * o * 0.5, aP.y); vCol = vec3(1.0, 0.54, 0.006); vS = sombraEn(w); poner(w, bruma(w) > 0.985 ? 0.0 : aP.z); }", {}));

  // ------------------------------------------------------------------ Árboles, coches y gente
  const arb = [], tr = new Malla(), coches = [], tonos = [[1, 1, 1], [1, 1, 1], [0.10, 0.22, 0.46], [1.05, 0.62, 0.02], [0.62, 0.70, 0.80], [0.06, 0.12, 0.24]], gente = new Malla();
  const arbol = (x, z, k) => arb.push({ x, z, h: 5.0 + (k % 3) * 0.5, r: 2.5 + ((k * 7) % 4) * 0.22 });
  for (const { X, Z, i } of naves) {
    for (let k = 0; k < 5; k++) if (k !== 2 || i % 2) arbol(X - 12.2, Z - 8 - k * 10.6, k + i);
    for (let k = 0; k < 6; k++) { if (az() < 0.72) coches.push([X - 5.4, 0, Z - 19 - k * 3.0, -PI / 2 + (az() < 0.3 ? PI : 0), 0, tonos[Math.floor(az() * 6)]]); }
    for (let k = 0; k < 4; k++) arbol(X + 2 + k * 14.6, Z - FONDO - 8, k + i * 2);
    for (let k = 0; k < 3; k++) persona(gente, X + 9 + k * 13 + az() * 6, 0, Z + 17 + az() * 8, az() * 6.28);
    persona(gente, X - 4.4, 0, Z - 5.2, -1.4, { casco: false, chaleco: false }); persona(gente, X - 5.2, 0, Z - 6.4, 1.2, { casco: false });
  }
  for (const z of EJES) for (let k = 0, x = -LARGO + 14; x < LARGO - 10; x += 12.8, k++) arbol(x, z + 12.2, k);
  for (const t of arb) { tr.cil(t.x, 0, t.z, 0.2, t.h - 0.6, "y", 6, { c: C.tinta }, 0.1); } poner(tr.geometria()); poner(gente.geometria());
  const verde = copas(arb, chico ? 60 : 130); escena.add(verde.malla); verde.u.uFlor.value = 1;
  const gco = (() => { const m = new Malla(); coche(m); return m.geometria(); })(); varios(gco, coches);

  // segunda hilera, ya perdida en la niebla: naves de dientes de sierra
  if (!alto) { const m = new Malla(), v = new Malla(); naveB(m, v); const a = m.geometria(), b = v.geometria(); for (const x of [100, 164, 228]) { const g = new Group(); g.position.set(x, 0, -102); poner(a, g); const w = poner(b, g, mv, null); w.renderOrder = 5; escena.add(g); } }

  // ------------------------------------------------------------------ Interiores (se prestan a la nave que esté abierta), grúa y señal de ubicación
  const it0 = crearInterior(material(), sombra()), interiores = [it0]; it0.grupo.traverse((o) => { o.frustumCulled = false; });
  for (let k = 1; k < (chico ? 3 : 4); k++) { const g = new Group(), mm = []; for (const h of it0.grupo.children) { let n; if (h.isInstancedMesh) { n = new InstancedMesh(h.geometry, h.material, h.count); n.instanceMatrix = h.instanceMatrix; n.castShadow = n.receiveShadow = true; n.customDepthMaterial = h.customDepthMaterial; n.frustumCulled = false; } else if (h.isGroup) { n = new Group(); for (const q of h.children) { const w = q.clone(); w.customDepthMaterial = q.customDepthMaterial; n.add(w); } n.userData.horquilla = n.children[1]; mm.push(n); } else { n = h.clone(); n.customDepthMaterial = h.customDepthMaterial; } g.add(n); } interiores.push({ grupo: g, montacargas: mm }); }
  for (const t of interiores) { t.grupo.visible = false; t.nave = -1; escena.add(t.grupo); }
  const grua = crearGrua(mat, ms), nX = naves[3]; grua.grupo.position.set(nX.X + (alto ? ANCHO + 6 : 24), 0, nX.Z - (alto ? 22 : 66)); escena.add(grua.grupo);
  // señal de ubicación: el círculo del centro va hundido y mira hacia la cámara, que ve desde arriba
  const pin = [], Rp = 6.6, NP = chico ? 900 : 1900, rp = chico ? 0.66 : 0.5, el = alto ? 0.72 : 0.60, ab = 0.47, ce = Math.cos(el), se = Math.sin(el); for (let i = 0; i < NP; i++) {
    const v = (i + 0.5) / NP, ang = i * 2.399963, cy = 1 - 2 * v; let y = cy * Rp, rr = Math.sqrt(1 - cy * cy) * Rp; const c = Math.cos(ang), s = Math.sin(ang);
    if (cy < -0.42) { const k = (cy + 1) / 0.58, y0 = -0.42 * Rp, r0 = Math.sqrt(1 - 0.42 * 0.42) * Rp; y = -2.25 * Rp + (y0 + 2.25 * Rp) * Math.pow(k, 0.72); rr = r0 * (y + 2.25 * Rp) / (y0 + 2.25 * Rp); }
    if (cy >= -0.42 && (y * se + s * rr * ce) / Rp > Math.cos(ab + 0.05)) continue; pin.push({ x: c * rr, y: 2.25 * Rp + y, z: s * rr, r: rp, tono: 1 });
  }
  const enPin = (a, b, d, tono) => pin.push({ x: a, y: 2.25 * Rp + d * se + b * ce, z: d * ce - b * se, r: rp, tono }), ro = Rp * Math.sin(ab), nO = Math.round(6.2832 * ro / (rp * 1.1)), nD = Math.round(2.6 * (ro / rp) ** 2);
  for (let i = 0; i < nO; i++) enPin(ro * Math.cos(i / nO * 6.2832), ro * Math.sin(i / nO * 6.2832), Rp * Math.cos(ab), 1); for (let i = 0; i < nD; i++) { const q = Math.sqrt((i + 0.5) / nD) * (ro - rp * 0.5), g = i * 2.399963; enPin(q * Math.cos(g), q * Math.sin(g), Rp * Math.cos(ab) - rp * 1.3, 0); }
  const nA = naves[2], pX = nA.X + 23.5, pZ = nA.Z - 21.5, senal = letrasDePuntos(pin.map((q) => ({ ...q, x: q.x + pX, z: q.z + pZ, y: q.y + 14.2 })), { semilla: 9, piso: (a) => [pX - 34 + a() * 68, pZ + 34 + a() * 22] }); senal.u.uMueve.value.set(pX, pZ, 0, 0); senal.u.uSale.value.set(0, 0.1, 5, 9); escena.add(senal.malla);

  // ------------------------------------------------------------------ Tráilers: unos pasan por la calle y otros entran de reversa a los andenes
  const suelo = alturas(zonas), camion = (g) => { const c = { tractor: poner(g), caja: poner(gc) }; c.ver = (v) => { c.tractor.visible = c.caja.visible = v; }; return c; };
  const transito = []; EJES.forEach((ze, k) => { for (let j = 0; j < (alto ? 2 : 4); j++) { const d = j % 2 ? -1 : 1, c = camion([amar, blan, azul, amar][(j + k) % 4]); transito.push({ ...c, d, z: ze + d * CARRIL, x: -LARGO + (j + 0.5 + az() * 0.4) * (LARGO * 2 / (alto ? 2 : 4)), v0: 11 + az() * 2.4, v: 11 }); } });
  const mcar = varios(gco, Array.from({ length: alto ? 6 : 9 }, (_, i) => [0, 0, 0, 0, 0, tonos[i % 6]])), autos = Array.from({ length: mcar.count }, (_, i) => { const d = i % 2 ? 1 : -1; return { d, z: EJES[i % EJES.length] + d * CARRIL, x: -LARGO + az() * LARGO * 2, v0: 14 + az() * 4, v: 14 }; });
  const ruta = (n, k) => {
    const xd = n.X + ANDENES[k], zd = n.Z, zc = zd + CALLE + CARRIL, dock = [xd, zd + PERNO + 0.12], cusp = [xd + 13.5, zd + 25], hc = 1.16;
    const rev = simular(bezier(dock, 0, cusp, hc, 10, 9), 0).reverse(), ent = simular([[xd - 95, zc], ...bezier([xd - 44, zc], PI / 2, cusp, hc, 30, 13)], PI / 2), dif = rev[0].c - ent[ent.length - 1].c; ent.forEach((q, i) => { const t = lim((i / ent.length - 0.6) / 0.4); q.c += dif * t * t; });
    const sa = simular([...bezier(dock, 0, [xd + 34, zc], PI / 2, 20, 20), [xd + 190, zc]], 0), en = (l, u) => { const j = lim(u) * (l.length - 1), i = Math.min(l.length - 2, Math.floor(j)), t = j - i, a = l[i], b = l[i + 1]; return { x: mez(a.x, b.x, t), z: mez(a.z, b.z, t), h: mez(a.h, b.h, t), c: mez(a.c, b.c, t) }; };
    return { n, k, zc, ent: (u) => en(ent, u), rev: (u) => en(rev, u), sal: (u) => en(sa, u) };
  };
  const mani = [0, 1].map((i) => { const c = camion(i ? blan : amar); c.ver(false); return { ...c, slot: i, fase: "fuera", t: 0, ruta: null, rapido: 1 }; });
  const llamar = (m, i, k, rapido = 1) => { if (m.fase !== "fuera") return false; m.ruta = ruta(naves[i], k); m.fase = "entra"; m.t = 0; m.rapido = rapido; m.ver(true); return true; };
  function maniobrar(m, dt) {
    if (m.fase === "fuera") return; m.t += dt * m.rapido; const R = m.ruta, n = R.n; let q;
    if (m.fase === "entra") { const u = lim(m.t / 5.2); q = R.ent(1 - Math.pow(1 - u, 1.7)); if (u >= 1) { m.fase = "reversa"; m.t = 0; } }
    else if (m.fase === "reversa") { const u = lim(m.t / 4.4); q = R.rev(u * u * (3 - 2 * u)); n.cortina[R.k + 1] = Math.max(n.cortina[R.k + 1], paso(0.6, 0.95, u)); if (u >= 1) { m.fase = "carga"; m.t = 0; O.gota(q.x, q.z, 10, 4); } }
    else if (m.fase === "carga") { q = R.rev(1); n.cortina[R.k + 1] = 1; if (m.t > 7 && !(E.verbo === "rentar" && m.fijo) && n.alza < 0.05 && n.listo) { m.fase = "sale"; m.t = 0; } }
    else { const u = lim(m.t / 11); q = R.sal(u * u * (1.6 - 0.6 * u)); n.cortina[R.k + 1] = 1 - paso(0, 0.12, u); if (u >= 1) { m.fase = "fuera"; m.ver(false); U.uAuto.value[m.slot].set(0, 9999, 1, 0); return; } }
    const a = acomodar(m, q, suelo); U.uAuto.value[m.slot].set(...a); m.x = q.x; m.z = q.z; m.zc = R.zc;
  }

  // ------------------------------------------------------------------ Ondas del piso, puntero y estado
  const O = crearOndas(r, { x0: -LARGO + 20, z0: alto ? -140 : -96, ancho: (LARGO - 20) * 2, largo: alto ? 290 : 176, celda: chico ? 2.2 : 1.6, vel: 30 }); U.uOndasF.value = 1.9;
  const P = crearPuntero(cam), E = { t: 0, verbo: null, tv: 0, nace: -1, pres: 0, giro: 0, vg: 0, desde: 0, arr: 0, flor: 0, fx: 0, fz: 0, fan: 0, obra: 1, prox: 9, ten: 0, frentes: [] }, c0 = {}, v3 = new Vector3();
  const barrido = () => E.frentes.push({ x: -1000, z: 90, r: 1000 - (alto ? 120 : 175), v: alto ? 80 : 105, a: 8.5, f: 4.6, f0: 4.6, fin: 1190, plano: true });     // una ola que recorre todos los techos, de la I a la X
  const enNave = (q) => q && naves.find((n) => q[0] > n.X && q[0] < n.X + ANCHO && q[2] < n.Z && q[2] > n.Z - FONDO);

  function encuadre(t) {
    const v = alto ? 1 : M.vertical, asp = cam.aspect, echado = alto && asp > 1, a = mez(0.50, 0.34, v) + Math.sin(t * 0.13) * 0.018 + P.sx * 0.05 + E.giro, p = mez(0.60, 0.72, v) + Math.sin(t * 0.17) * 0.008 - P.sy * 0.025, fov = 18, k = 2 * Math.tan(fov * PI / 360), D = (echado ? 172 : Math.max(mez(238, 131, v) / asp, mez(142, 200, v))) / k;
    const z = mez(-10, 6, v); c0.fov = fov; c0.tx = 0; c0.ty = 4; c0.tz = z; c0.px = -Math.sin(a) * Math.cos(p) * D; c0.py = 4 + Math.sin(p) * D; c0.pz = z + Math.cos(a) * Math.cos(p) * D; c0.a = a; c0.near = D - 260; c0.far = D + 700; c0.sx = echado ? 0.24 : mez(0.046, 0.022, v); c0.sy = echado ? 0.03 : mez(0.155, 0.262, v); c0.D = D; return c0;
  }

  const S = {
    M, O, P, E, naves, llamar, mani, transito,
    verbo(v) {
      const antes = E.verbo; E.verbo = v; E.tv = 0; if (antes === "construir" && v !== "construir") E.obra = Math.max(E.obra, 0.001);
      if (v === "rentar") { const m = mani[0]; m.fijo = true; if (!(m.fase !== "fuera" && m.ruta.n === naves[1])) { if (m.fase !== "fuera") { m.fase = "fuera"; } llamar(m, QUIEN.rentar, 3, 1.35); } }
      if (v === "construir") { E.obra = 1; E.fase = "abre"; }
    },
    nacer() { E.nace = 0; O.gota(0, EJES[0] - 16, 16, 9); },
    toque() { P.lanzar(); const n = enNave(P.toca(1, Y_TECHO)); if (n && n.listo) { const q = P.toca(1, Y_TECHO); n.abre = n.abre > 0.5 ? 0 : 5.5; n.cx = q[0] - n.X; n.cz = q[2] - n.Z; } const g = P.toca(1, 0); if (g) { O.gota(g[0], g[2], n ? 10 : 62, 8); E.brote = { x: g[0], z: g[2], r: 0 }; if (!n) E.frentes.push({ x: g[0], z: g[2], r: 0, v: 74, a: 7, f: 5, f0: 5, fin: 190 }); } },
    presiona(si) { if (si) { E.pres = 1; E.x0 = P.x; E.g0 = E.giro; E.arr = 0; } else { E.pres = 0; E.suelto = 1.1; } },
    descanso() { E.prox = 1.5; barrido(); },
    limite() {},
    quieta(v) { for (const n of naves) { n.p = 1; } E.nace = 99; E.verbo = v; E.tv = 60; for (let i = 0; i < 260; i++) S.cuadro(1 / 60, 40 + i / 60, i < 259); },
    cuadro(dt, t, mudo = false) {
      E.t = t; E.tv += dt; U.uTiempo.value = t; const v = M.vertical; P.mover(dt); if (E.nace >= 0) { const a = E.nace; E.nace += dt; if (a < 2.75 && E.nace >= 2.75 && a > 0) barrido(); }
      for (const w of E.frentes) { w.r += w.v * dt; w.f = w.plano ? w.f0 : w.f0 * (1 - w.r / w.fin); } E.frentes = E.frentes.filter((w) => w.r < w.fin);
      // arrastrar de lado gira la maqueta; al soltar regresa sola
      if (E.pres) { const d = P.x - E.x0; if (Math.abs(d) > 0.02) E.arr = 1; if (E.arr) { const m = lim(E.g0 - d * mez(1.0, 0.8, v), -0.85, 0.75); E.vg = (m - E.giro) / Math.max(dt, 0.004) * 0.5; E.giro += (m - E.giro) * (1 - Math.exp(-dt * 16)); } }
      else { E.suelto = Math.max(0, (E.suelto || 0) - dt); if (E.suelto > 0) { E.giro += E.vg * dt * 0.6; E.vg *= Math.exp(-dt * 3.2); E.giro = lim(E.giro, -0.95, 0.85); } else { E.vg += (-E.giro * 7 - E.vg * 5.2) * dt; E.giro += E.vg * dt; } }
      E.ten = lim(E.ten + (E.pres && !E.arr ? dt / 1.3 : -dt * 2.6)); const c = encuadre(t); M.apuntar(c); P.lanzar();

      // foco: el cursor manda; si nadie toca, uno imaginario se pasea por los techos
      const cur = P.f > 0.05 && !(E.pres && E.arr), qt = cur ? P.toca(1, Y_TECHO) : null, nc = enNave(qt), g = P.toca(1, 0); E.fan = P.dentro || E.verbo ? 0 : E.fan + dt;
      const activa = E.verbo ? QUIEN[E.verbo] : -1;
      for (const n of naves) {
        n.p = E.nace < 0 ? 0 : n.p; if (E.nace >= 0 && n.p < 1 && !(n.i === 3 && E.fase)) n.p = lim((E.nace - 0.1 - n.i * 0.16) / 2.3);
        if (n.abre > 0) n.abre -= dt; let R = 0, x = 24, z = -28; const f = n.foco;
        if (n === nc) { R = (9.5 + 14 * E.ten) * P.f; x = qt[0] - n.X; z = qt[2] - n.Z; }
        if (n.abre > 0) { R = 25; x = n.cx + (24 - n.cx) * Math.min(1, (5.5 - n.abre) * 0.8); z = n.cz + (-28 - n.cz) * Math.min(1, (5.5 - n.abre) * 0.8); }
        if (n.i === activa && E.verbo === "rentar" && E.tv > 0.35) { R = 25; x = 24; z = -28; }
        if (!R && E.fan > 2.6 && n.listo) { const w = ((E.fan - 2.6) / 5.2) % 4, k = Math.floor(w), u = w - k; if (k === [0, 1, 2, 3][n.i]) { R = 9.5 * Math.sin(Math.min(1, u * 1.15) * PI); x = 10 + 28 * u; z = -28 - 13 * Math.sin(u * 6.283); } }
        if (n.i === 2 && n.alza > 0.02) R = 0; if (!n.listo) R = 0;
        if (f.r < 0.5) { f.x = x; f.z = z; } else { const k = 1 - Math.exp(-dt * 13); f.x += (x - f.x) * k; f.z += (z - f.z) * k; } if (!R && f.r > 0.5) { f.x += 0; }
        f.r += (R - f.r) * (1 - Math.exp(-dt * (R > f.r ? 6.5 : 5)));
      }

      // comprar: la nave A sube con todo y terreno, gira despacio y encima se arma la señal de ubicación
      { const n = nA, s = E.verbo === "comprar" ? 1 : 0; n.va += ((s - n.alza) * 26 - n.va * 7.4) * dt; n.alza += n.va * dt; const h = Math.max(0, n.alza); n.eje.position.y = h * 7.5; n.giro += ((s ? -0.20 + 0.16 * Math.sin(E.tv * 0.7) : 0) - n.giro) * (1 - Math.exp(-dt * 3)); n.eje.rotation.y = n.giro; n.placa.visible = n.tapa.visible = h > 0.004;
        const u = senal.u; u.uForma.value = s ? Math.min(1.36, u.uForma.value + dt / 1.15) : Math.max(0, u.uForma.value - dt / 0.6);     // pasa de 1 porque la señal está en alto y las de arriba llegan al final
         senal.malla.visible = u.uForma.value > 0.001; u.uMueve.value.z = -c.a + 0.3 * Math.sin(t * 1.15); u.uMueve.value.w = h * 7.5 + Math.sin(t * 1.7) * 0.5; }
      // construir: la nave X se desarma y se vuelve a levantar pieza por pieza con la grúa
      { const n = nX; if (E.fase === "abre") { E.obra -= dt / 1.15; if (E.obra <= 0.02) { E.obra = 0.02; E.fase = E.verbo === "construir" ? "obra" : "cierra"; } if (E.verbo !== "construir") E.fase = "cierra"; }
        else if (E.fase === "obra") { E.obra += dt / 8.2; if (E.verbo !== "construir") E.fase = "cierra"; } else if (E.fase === "cierra") E.obra += dt / 1.4;
        if (E.fase) { if (E.obra >= 1) { E.obra = 1; E.fase = null; } n.p = E.obra; n.listo = false; } n.tapa.visible = n.p < 0.135; n.parados.visible = n.p > 0.985 && E.nace > 2;
        const w = E.fase === "obra" ? 1 : 0; E.gr = mez(w, E.gr || 0, Math.exp(-dt * 2)); const gi = alto ? 2.4 : -1.9; grua.poner(gi + Math.sin(t * mez(0.16, 0.85, E.gr)) * mez(0.35, 0.62, E.gr), mez(24, 27, E.gr) + Math.sin(t * mez(0.2, 1.1, E.gr) + 1) * mez(5, 11, E.gr), mez(11, 13, E.gr) + Math.sin(t * mez(0.24, 2.1, E.gr)) * mez(2, 7, E.gr)); }

      for (const n of naves) {
        if (!n.listo) { armar(kit, n.tabla, n.p); n.m.uniforms.uLetra.value.w = paso(0.70, 0.98, n.p); if (n.p >= 1) { n.listo = true; n.techo.vivo = false; n.techo.q.fill(0); n.techo.v.fill(0); } n.parados.visible = n.p > 0.985; }
        else {
          let cambio = false; for (const h of hojas) { const k = h.n, abierta = n.cortina[k], m = n.abre > 0.6 || (n.i === activa && E.verbo === "rentar" && E.tv > 0.5) ? 1 : abierta; n.hoja ||= new Float32Array(8); if (Math.abs(n.hoja[k] - m) > 0.002) { n.hoja[k] += (m - n.hoja[k]) * (1 - Math.exp(-dt * 4.5)); n.tabla.pon(h.id, h.piv, 0, 3.3 * n.hoja[k]); cambio = true; } }
          if (!n.techo.mover(dt, n.foco, E.frentes, n.X, n.Z) && cambio) n.tabla.lista();
        }
        // color de la letra: ámbar mientras su verbo está activo
        const act = n.i === activa ? 1 : 0; n.color += (act - n.color) * (1 - Math.exp(-dt * 7)); n.m.uniforms.uLetraC.value.set(...TINTA.map((a, i) => mez(a, AMBAR[i], n.color)));
      }
      // interiores: solo se dibujan los de las naves abiertas
      for (const n of naves) { const ab = n.listo && (n.foco.r > 0.6 || n.techo.vivo), q = interiores.find((k) => k.nave === n.i); if (ab && !q) { const l = interiores.find((k) => k.nave < 0); if (l) { l.nave = n.i; l.grupo.visible = true; l.grupo.position.set(n.X, 0, n.Z); } } else if (!ab && q) { q.nave = -1; q.grupo.visible = false; } }
      for (const k of interiores) if (k.nave >= 0) moverInterior(k, t + k.nave * 7);

      // tránsito: cada uno guarda su distancia con el de adelante
      const todos = [...transito, ...autos, ...mani.filter((m) => m.fase !== "fuera" && m.x !== undefined && Math.abs(m.z - m.zc) < 5).map((m) => ({ x: m.x, z: m.zc, d: 1, v: 6, largo: 18 }))];
      for (const q of [...transito, ...autos]) { let l = 1e9, va = 0; for (const o of todos) if (o !== q && Math.abs(o.z - q.z) < 1.5) { let d = (o.x - q.x) * q.d; if (d < 0) d += LARGO * 2; const e = d - (o.tractor || o.largo ? 18 : 5); if (e < l) { l = e; va = o.v; } } const m = l < 16 ? Math.min(q.v0, Math.max(0, va * 0.9 + (l - 5) * 1.2)) : q.v0; q.v += lim(m - q.v, -16 * dt, 5 * dt); q.x += q.v * q.d * dt; if (q.x * q.d > LARGO) q.x -= q.d * LARGO * 2; }
      for (const q of transito) acomodar(q, { x: q.x, z: q.z, h: q.d * PI / 2, c: q.d * PI / 2 }, () => 0);
      autos.forEach((q, i) => { o3.position.set(q.x, 0.03, q.z); o3.rotation.set(0, q.d * PI / 2, 0); o3.updateMatrix(); mcar.setMatrixAt(i, o3.matrix); }); mcar.instanceMatrix.needsUpdate = true;
      for (const m of mani) maniobrar(m, dt); if (E.nace > 3 && !E.verbo) { E.prox -= dt; if (E.prox < 0) { E.prox = 9 + az() * 4; const m = mani.find((q) => q.fase === "fuera"), i = Math.floor(az() * 4), n = naves[i]; if (m && n.listo) { m.fijo = false; llamar(m, i, n.libres[0], 1); } } }
      for (let i = 0; i < 6; i++) O.u.uAutoV.value[i] = i < 2 && mani[i].fase !== "fuera" && mani[i].fase !== "carga" ? 14 : 0;

      // el cursor empuja la retícula y hace florecer los árboles
      const D = O.u.uDedo.value; if (g && P.f > 0.05) { v3.set(g[0], 0, g[2]); D.set(g[0], g[2], nc ? 0 : (30 + 46 * E.ten) * P.f, 7.5 + 7 * E.ten); E.flx = g[0]; E.flz = g[2]; } else D.z = 0; E.flor = mez(P.f > 0.3 && !nc ? 30 : 0, E.flor, Math.exp(-dt * 5)); const F = verde.u.uFlorC.value;
      if (E.brote) { E.brote.r += dt * 95; F.set(E.brote.x, E.brote.z, E.brote.r, 0); verde.u.uFlor.value = 1 - paso(150, 330, E.brote.r); if (E.brote.r > 330) { E.brote = null; E.flor = 0; } } else { verde.u.uFlor.value = 1; F.set(E.flx || 0, E.flz || 0, E.flor, 0); }
      O.mover(dt);

      U.uAltura.value = 0; U.uReflejoF.value = 0; U.uMar.value = 0.12; U.uBruma.value.set(c.D + 120, c.D + 420, 0, 0); U.uFoco.value.set(alto ? 0 : 14, alto ? 2 : -10, alto ? 74 : 150, alto ? 118 : 62); U.uFocoF.value.set(1, alto ? 46 : 60);
      M.asolear(0, alto ? 0 : -6, alto ? 122 : 150); M.lente.cerca = [c.D - 120, c.D - 62]; M.lente.lejos = [c.D + 84, c.D + 260]; M.lente.disco = 0.010; M.contacto.radio = 5; M.contacto.px = 44; M.contacto.fuerza = 1.35; if (!mudo) M.pintar();
    },
  };
  return S;
}
