// Una sola toma, en puntos de una tinta. A: una nave en su predio. B: el parque completo, con I, M, A y X en los techos.
// El control de abajo construye y desarma; los verbos del título meten un tráiler, marcan el terreno o levantan la nave pieza por pieza.
import { Group, Mesh, InstancedMesh, InstancedBufferAttribute, Object3D, PlaneGeometry, ShaderMaterial, BufferAttribute, Vector2 } from "three";
import { Malla, C } from "../malla.js";
import { U, con } from "../comun.js";
import { sombra, Piezas } from "../material.js";
import { persona, A, ANCHO, FONDO, POZO, RAMPA, ANDENES } from "../nave.js";
import { crearKit, armar, lote } from "../kit.js";
import { crearInterior, moverInterior } from "../interior.js";
import { crearGrua } from "../grua.js";
import { caja, tractor, PERNO } from "../camion.js";
import { acomodar, alturas, bezier, simular } from "../maniobra.js";
import { lim, mez, paso } from "../util.js";
import { crearPuntero } from "../viva/motor.js";
import { Techo } from "../viva/parque.js";
import { crearMotor } from "./motor.js";
import { material, TINTA } from "./tinta.js";
import { crearPiso, crearArboles } from "./suelo.js";
import { COMUN } from "../comun.js";

const PI = Math.PI, CALLE = 39, CARRIL = 3.6, Y_TECHO = 12.25;
const CFG = {
  a: { sitios: [[0, 0]], isla: [-24, -70, 62, 30.4], calles: [CALLE], pto: 0.40, reja: [2.6, 0.17], hojas: 1500, hoja: 0.135, dedo: 15, onda: 80, quien: { rentar: 0, comprar: 0, construir: 0 },
    cam: { a: 0.60, p: 0.52, m: [0.60, 0.60], ancho: 160, anchoM: 101, tx: 15, tz: -14, sx: 0.218, sy: 0.022, sxM: -0.02, syM: 0.235 } },
  b: { sitios: [[0, -54], [66, -54], [0, 50], [66, 50]], isla: [-25, -124, 125, 99.4], calles: [-54 + CALLE, 50 + CALLE], pto: 0.84, reja: [5.2, 0.36], hojas: 420, hoja: 0.25, dedo: 30, onda: 170, quien: { rentar: 2, comprar: 3, construir: 1 },
    cam: { a: 0.66, p: 0.60, m: [0.70, 0.74], ancho: 338, anchoM: 214, tx: 50, tz: -10, sx: 0.212, sy: 0.0, sxM: 0.0, syM: 0.200 } },
};
export const ETAPA = [[0, "Terreno"], [0.10, "Cimentación"], [0.27, "Estructura"], [0.52, "Muros"], [0.68, "Cubierta"], [0.86, "Detalles"], [0.995, "Nave terminada"]], ETAPA_B = [[0, "Terreno"], [0.12, "Primeras naves"], [0.55, "Parque en obra"], [0.995, "Parque terminado"]];

function coche(m) { const o = { c: C.blanco }; m.caja(-0.92, 0.28, -2.2, 0.92, 0.84, 2.2, o); m.perfil([[-1.75, 0.84], [-1.15, 1.42], [0.45, 1.42], [1.15, 0.84]], "zy", -0.8, 0.8, { c: C.noche }); m.caja(-0.74, 1.40, -1.12, 0.74, 1.47, 0.42, o); for (const x of [-0.9, 0.9]) for (const z of [-1.35, 1.35]) m.cil(x - 0.12, 0.33, z, 0.33, 0.24, "x", 8, { c: C.goma }); }

export function crearEscena({ lienzo, chico, alto, sombraAMano, nivel = 0, op = "a" }) {
  const K = CFG[op], M = crearMotor({ lienzo, chico, sombraAMano, nivel }), { escena, cam } = M, [ix0, iz0, ix1, iz1] = K.isla, B = op === "b", LARGO = B ? 330 : 190; M.medir();
  U.uPto.value = K.pto * (alto ? 2.1 : 1); U.uSol.value.set(-0.62, 0.72, -0.10).normalize(); U.uIsla.value.set((ix0 + ix1) / 2, (iz0 + iz1) / 2, (ix1 - ix0) / 2, (iz1 - iz0) / 2); U.uDedo.value.w = K.dedo; U.uLejos.value.set(...(B ? [22, 120] : [26, 84])); U.uBa.value.y = B ? 26 : 9;
  const mat = material(), matA = material({ acento: 1 }), matG = material({ llena: 1 }), ms = sombra(), o3 = new Object3D(); let sem = 7; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  const poner = (g, padre = escena, m = mat, sm = ms) => { const o = new Mesh(g, m); o.receiveShadow = true; if (sm) { o.castShadow = true; o.customDepthMaterial = sm; } padre.add(o); return o; };
  const varios = (g, l, padre = escena) => { const m = new InstancedMesh(g.clone(), mat, l.length), a = new Float32Array(l.length * 4); l.forEach(([x, y, z, ry = 0, rx = 0, t = [1, 1, 1]], i) => { o3.position.set(x, y, z); o3.rotation.set(rx, ry, 0, "YXZ"); o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); a.set([...t, 0], i * 4); }); m.geometry.setAttribute("aInst", new InstancedBufferAttribute(a, 4)); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = ms; m.frustumCulled = false; padre.add(m); return m; };
  const hacer = (fn) => { const m = new Malla(); fn(m); return m.geometria(); };

  // ------------------------------------------------------------------ Naves desarmables
  const kit = crearKit(), hojas = kit.lista.filter((q) => q.g === "hoja"), gl = hacer(lote), gc = hacer(caja), blan = hacer((m) => tractor(m, { color: C.hueso })), amar = hacer((m) => tractor(m, { color: C.amarillo })), azul = hacer((m) => tractor(m, { color: C.tinta2 }));
  const naves = K.sitios.map(([X, Z], i) => {
    const eje = new Group(), g = new Group(); eje.position.set(X + 23.5, 0, Z - 21.5); g.position.set(-23.5, 0, 21.5); eje.add(g); escena.add(eje); const tabla = new Piezas(kit.lista.length), m = material({ piezas: tabla.tex }), o = poner(kit.geo, g, m, sombra(tabla.tex)); o.frustumCulled = false;
    if (B) { const L = A.techo[i]; m.uniforms.uLetra.value.set(L[0], L[1], L[2] - L[0], 1); } else m.uniforms.uLetra.value.set(0, 0, -1, 1);
    const placa = poner(gl, g); placa.visible = false; const libres = B ? [[4], [3], [3, 4], [2]][i] : [3, 5], parados = varios(gc, ANDENES.map((x, k) => [x, k]).filter(([, k]) => !libres.includes(k) && (B ? az() < 0.6 : [1, 4, 6].includes(k))).map(([x]) => [x, -1.25, 0.1, 0, 0.0745]), g);
    return { i, X, Z, eje, g, tabla, m, o, placa, parados, techo: new Techo(kit, tabla), foco: { x: 24, z: -28, r: 0 }, p: 0, puesta: -1, listo: false, abre: 0, cx: 24, cz: -28, cortina: new Float32Array(8), hoja: new Float32Array(8), alza: 0, va: 0, giro: 0, color: 0, libres };
  });
  const nA = naves[K.quien.comprar], nX = naves[K.quien.construir], nR = naves[B && alto ? 0 : K.quien.rentar], UNO = B && alto;   // en celular el parque lleva un solo aviso a la vez

  // ------------------------------------------------------------------ Predio: piso, banquetas, reja, jardines, calles
  const piso = crearPiso(naves.map(({ X, Z }) => [X + POZO[0], Z, X + POZO[1], Z + RAMPA]), ...K.reja), uc = piso.material.uniforms.uCalle.value; K.calles.forEach((z, i) => uc[i].set(z, 9.4)); escena.add(piso);
  const gt0 = new PlaneGeometry(POZO[1] - POZO[0] + 0.3, RAMPA + 0.3); gt0.rotateX(-PI / 2); gt0.translate((POZO[0] + POZO[1]) / 2, 0.012, RAMPA / 2); for (const n of naves) { n.tapa = new Mesh(gt0, piso.material); n.tapa.position.set(n.X, 0, n.Z); n.tapa.receiveShadow = true; escena.add(n.tapa); }
  const te = new Malla(), re = new Malla(), jar = { c: "#c9d3df", caras: "YzZxX" }, ban = { c: C.blanco }, ti = { c: C.tinta }, enCalle = (z) => B && K.calles.some((q) => Math.abs(q - z) < 9.2);
  const jardin = (x0, z0, x1, z1) => te.caja(x0, 0, z0, x1, 0.14, z1, jar);
  // orilla del predio y reja, con el paso libre en las calles
  const borde = (x0, z0, x1, z1) => te.caja(Math.min(x0, x1) - 0.3, 0, Math.min(z0, z1) - 0.3, Math.max(x0, x1) + 0.3, 0.35, Math.max(z0, z1) + 0.3, ban);
  const reja = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / (B ? 7 : 4.2))), g = B ? 0.16 : 0.07, h = 2.5; for (let i = 0; i <= n; i++) { const x = mez(x0, x1, i / n), z = mez(z0, z1, i / n); re.caja(x - g, 0.3, z - g, x + g, h + 0.2, z + g, ti); } for (const y of B ? [h] : [0.6, 1.5, h]) re.viga([x0, y, z0], [x1, y, z1], g * 1.1, g * 1.1, ti); };
  const lado = (x) => { let z = iz0; const c = B ? K.calles : []; for (const q of [...c, null]) { const f = q === null ? iz1 : q - 9.2; if (f - z > 2) { borde(x, z, x, f); reja(x, z, x, f); } z = q === null ? z : q + 9.2; } };
  lado(ix0); lado(ix1); borde(ix0, iz0, ix1, iz0); reja(ix0, iz0, ix1, iz0); if (B) { borde(ix0, iz1, ix1, iz1); reja(ix0, iz1, ix1, iz1); } else { borde(ix0, iz1 - 0.3, 5, iz1 - 0.3); reja(ix0, iz1 - 0.6, 5, iz1 - 0.6); }
  for (const z of K.calles) { for (const s of [-1, 1]) te.caja(-700, 0, z + s * 7.4, 700, 0.18, z + s * 8.4, { ...ban, caras: "YzZ" }); for (let x = -LARGO; x < LARGO; x += B ? 9 : 6) te.caja(x, 0.005, z - 0.12, x + (B ? 4 : 2.6), 0.03, z + 0.12, { ...ti, caras: "Y" }); }
  for (const { X, Z } of naves) for (let k = 0; k <= 7; k++) { const x = X + 12.65 + k * 4.7; te.caja(x - 0.07, 0.005, Z + RAMPA + 1, x + 0.07, 0.03, Z + RAMPA + 10, { c: C.acero, caras: "Y" }); }

  const arb = [], coches = [], gente = new Malla(), tonos = [[1, 1, 1], [1, 1, 1], [0.12, 0.2, 0.3], [0.5, 0.55, 0.6]], arbol = (x, z, k) => arb.push({ x, z, h: 5.4 + (k % 3) * 0.6, r: 2.7 + ((k * 7) % 4) * 0.25 });
  for (const { X, Z, i } of naves) {
    jardin(X - 19, Z - FONDO - 9, X - 10.5, Z + (B ? -4 : 24)); if (!B) { jardin(X - 6.5, 9, X + 3, 24); arbol(X - 1.6, 13, 1); arbol(X - 2, 20.5, 2); }
    for (let k = 0; k < (B ? 5 : 8); k++) arbol(X - 14.8, Z - FONDO - 4 + k * 11.2, k + i); for (let k = 0; k < 7; k++) if (az() < 0.8) coches.push([X - 5.4, 0, Z - 19 - k * 3.0, -PI / 2 + (az() < 0.3 ? PI : 0), 0, tonos[Math.floor(az() * 4)]]); for (let k = 0; k <= 8; k++) te.caja(X - 8.2, 0.005, Z - 17.5 - k * 3, X - 2.8, 0.03, Z - 17.4 - k * 3, { c: C.acero, caras: "Y" });
    for (let k = 0; k < 4; k++) arbol(X + 4 + k * 13.4, Z - FONDO - 7.4, k + i * 2);
    for (let k = 0; k < 3; k++) persona(gente, X + 9 + k * 13 + az() * 6, 0, Z + 17 + az() * 8, az() * 6.28); persona(gente, X - 4.4, 0, Z - 5.2, -1.4); persona(gente, X - 5.4, 0, Z - 6.2, 1.2); if (!B) { persona(gente, 7, 0, 25, 2); persona(gente, 54, 0, 8, 1); persona(gente, 55.2, 0, 8.6, 4); }
  }
  if (B) for (const z of K.calles) for (let x = -8; x < 122; x += 14.5) if (z < 50) arbol(x, z + 12.6, Math.round(x));
  const G = crearArboles(arb, chico ? Math.round(K.hojas * 0.6) : K.hojas, K.hoja * (chico ? 1.2 : 1)); escena.add(G.hojas); const troncos = poner(G.tronco, escena, mat, null), relleno = poner(G.relleno, escena, matG, ms); relleno.material = material({ llena: 1 }); relleno.material.uniforms.uTin = { value: U.uTin.value.clone().set(1, 1, 1) };
  // caseta de acceso
  const plumas = []; if (B || !B) { const z = K.calles[K.calles.length - 1], x = B ? ix0 + 6 : -9999; if (B) { for (const [a, b] of [[-3, -9], [3, -9], [-3, 9], [3, 9]]) te.caja(x + a - 0.3, 0, z + b - 0.3, x + a + 0.3, 6, z + b + 0.3, ti); te.caja(x - 5, 6, z - 10.5, x + 5, 6.9, z + 10.5, ban); te.caja(x - 3.4, 0, z - 1.1, x + 3.4, 3, z + 1.1, { c: C.tinta2 }); te.caja(x - 3.7, 3, z - 1.4, x + 3.7, 3.4, z + 1.4, ban); const gp = hacer((m) => { m.caja(-0.2, 0, -0.4, 0.2, 1.2, 0.4, ti); m.caja(-0.14, 0.95, 0, 0.14, 1.25, 6.2, { c: C.tinta }); }); for (const s of [-1, 1]) { const e = new Group(), q = poner(gp, e); q.rotation.order = "YXZ"; e.position.set(x + s * 5.6, 0, z + s * 1.2); e.rotation.y = s > 0 ? 0 : PI; escena.add(e); plumas.push({ q, s, x: x + s * 5.6, z: z + s * CARRIL, a: 0 }); } } }
  poner(te.geometria()); const cerca = poner(re.geometria(), escena, mat, ms), ge = poner(gente.geometria(), escena, matG); const gco = hacer(coche), parq = varios(gco, coches);

  // línea amarilla que recorre los límites del terreno
  const LI = B ? null : (() => { const m = new Malla(), y = 0.42, w = 0.55, q = [[ix0, iz1 - 0.3], [ix1, iz1 - 0.3], [ix1, iz0], [ix0, iz0], [ix0, iz1 - 0.3]], s = []; let ac = 0; for (let i = 0; i < 4; i++) { const [a, b] = q[i], [c, d] = q[i + 1], L = Math.hypot(c - a, d - b), v0 = m.nv; m.caja(Math.min(a, c) - w, 0, Math.min(b, d) - w, Math.max(a, c) + w, y, Math.max(b, d) + w, {}); for (let k = v0; k < m.nv; k++) { const t = ((m.p[k * 3] - a) * (c - a) + (m.p[k * 3 + 2] - b) * (d - b)) / L; s.push(ac + t); } ac += L; }
    const g = m.geometria(); g.setAttribute("aS", new BufferAttribute(new Float32Array(s.map((x) => x / ac)), 1)); const u = { uAv: { value: 0 } }, o = new Mesh(g, new ShaderMaterial({ uniforms: con(u, false), vertexShader: "attribute float aS; varying float vS; void main(){ vS = aS; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: `${COMUN}\n${TINTA}\nuniform float uAv; varying float vS; void main(){ if (vS > uAv) discard; gl_FragColor = vec4(mix(vec3(1.0), uAma, smoothstep(4.0, 34.0, alTexto())), 1.0); }` })); escena.add(o); return { u, o }; })();

  // ------------------------------------------------------------------ Interiores y grúa
  const it0 = crearInterior(mat, ms), interiores = [it0]; it0.grupo.traverse((o) => { o.frustumCulled = false; });
  for (let k = 1; k < (B ? (chico ? 2 : 3) : 1); k++) { const g = new Group(), mm = []; for (const h of it0.grupo.children) { let n; if (h.isInstancedMesh) { n = new InstancedMesh(h.geometry, h.material, h.count); n.instanceMatrix = h.instanceMatrix; n.castShadow = n.receiveShadow = true; n.customDepthMaterial = h.customDepthMaterial; n.frustumCulled = false; } else if (h.isGroup) { n = new Group(); for (const q of h.children) { const w = q.clone(); w.customDepthMaterial = q.customDepthMaterial; n.add(w); } n.userData.horquilla = n.children[1]; mm.push(n); } else { n = h.clone(); n.customDepthMaterial = h.customDepthMaterial; } g.add(n); } interiores.push({ grupo: g, montacargas: mm }); }
  for (const t of interiores) { t.grupo.visible = false; t.nave = -1; escena.add(t.grupo); }
  const grua = crearGrua(mat, ms); grua.grupo.position.set(nX.X + ANCHO + 6, 0, nX.Z - 24); escena.add(grua.grupo);

  // ------------------------------------------------------------------ Tráilers
  const suelo = alturas(naves.map(({ X, Z }) => ({ x0: X + POZO[0], x1: X + POZO[1], z: Z }))), camion = (g, a) => { const c = { tractor: poner(g, escena, a ? matA : mat), caja: poner(gc, escena, a ? matA : mat) }; c.ver = (v) => { c.tractor.visible = c.caja.visible = v; }; return c; };
  const transito = []; K.calles.forEach((ze, k) => { const n = B ? 3 : 2; for (let j = 0; j < n; j++) { const d = j % 2 ? -1 : 1, am = (j + k) % 2 === 1; transito.push({ ...camion(am ? amar : j % 3 ? azul : blan, am), d, z: ze + d * CARRIL, x: -LARGO + (j + 0.5 + az() * 0.4) * (LARGO * 2 / n), v0: 10 + az() * 2.4, v: 10 }); } });
  const mcar = varios(gco, Array.from({ length: B ? 9 : 5 }, (_, i) => [0, 0, 0, 0, 0, tonos[i % 4]])), autos = Array.from({ length: mcar.count }, (_, i) => { const d = i % 2 ? 1 : -1; return { d, z: K.calles[i % K.calles.length] + d * CARRIL, x: -LARGO + az() * LARGO * 2, v0: 13 + az() * 4, v: 13 }; });
  const ruta = (n, k) => {
    const xd = n.X + ANDENES[k], zd = n.Z, zc = zd + CALLE + CARRIL, dock = [xd, zd + PERNO + 0.12], cusp = [xd + 13.5, zd + 25], hc = 1.16, rev = simular(bezier(dock, 0, cusp, hc, 10, 9), 0).reverse(), ent = simular([[xd - 95, zc], ...bezier([xd - 44, zc], PI / 2, cusp, hc, 30, 13)], PI / 2), dif = rev[0].c - ent[ent.length - 1].c; ent.forEach((q, i) => { const t = lim((i / ent.length - 0.6) / 0.4); q.c += dif * t * t; });
    const sa = simular([...bezier(dock, 0, [xd + 34, zc], PI / 2, 20, 20), [xd + 190, zc]], 0), en = (l, u) => { const j = lim(u) * (l.length - 1), i = Math.min(l.length - 2, Math.floor(j)), t = j - i, a = l[i], b = l[i + 1]; return { x: mez(a.x, b.x, t), z: mez(a.z, b.z, t), h: mez(a.h, b.h, t), c: mez(a.c, b.c, t) }; };
    return { n, k, zc, ent: (u) => en(ent, u), rev: (u) => en(rev, u), sal: (u) => en(sa, u) };
  };
  const mani = [0, 1].map((i) => { const c = camion(i ? blan : amar, !i); c.ver(false); return { ...c, fase: "fuera", t: 0, ruta: null, rapido: 1 }; });
  const llamar = (m, n, k, rapido = 1) => { if (m.fase !== "fuera") return; m.ruta = ruta(n, k); m.fase = "entra"; m.t = 0; m.rapido = rapido; m.ver(true); };
  function maniobrar(m, dt) {
    if (m.fase === "fuera") return; m.t += dt * m.rapido; const R = m.ruta, n = R.n; let q;
    if (m.fase === "entra") { const u = lim(m.t / 5.2); q = R.ent(1 - Math.pow(1 - u, 1.7)); if (u >= 1) { m.fase = "reversa"; m.t = 0; } }
    else if (m.fase === "reversa") { const u = lim(m.t / 4.4); q = R.rev(u * u * (3 - 2 * u)); n.cortina[R.k + 1] = Math.max(n.cortina[R.k + 1], paso(0.6, 0.95, u)); if (u >= 1) { m.fase = "carga"; m.t = 0; onda([q.x, 2, q.z - 8], K.onda * 0.5, 0.9); } }
    else if (m.fase === "carga") { q = R.rev(1); n.cortina[R.k + 1] = 1; if (m.t > 7 && !(E.verbo === "rentar" && m.fijo)) { m.fase = "sale"; m.t = 0; } }
    else { const u = lim(m.t / 11); q = R.sal(u * u * (1.6 - 0.6 * u)); n.cortina[R.k + 1] = 1 - paso(0, 0.12, u); if (u >= 1) { m.fase = "fuera"; m.ver(false); return; } }
    acomodar(m, q, suelo); m.x = q.x; m.z = q.z; m.zc = R.zc; m.q = q;
  }

  // ------------------------------------------------------------------ Estado
  const P = crearPuntero(cam), E = { t: 0, verbo: null, tv: 0, nace: -1, pres: 0, giro: 0, vg: 0, arr: 0, fan: 0, obra: 0, meta: null, prox: 6, ten: 0, frentes: [], ondas: [], ba: -999, lim: 0 }, c0 = {};
  const onda = (p, r, f = 1) => { E.ondas.push({ p, t: 0, r, f }); if (E.ondas.length > 4) E.ondas.shift(); }, barrer = () => { E.ba = ix0 - U.uBa.value.y; };
  const enNave = (q) => q && naves.find((n) => q[0] > n.X && q[0] < n.X + ANCHO && q[2] < n.Z && q[2] > n.Z - FONDO);
  function encuadre(t) {
    const v = alto ? 1 : M.vertical, q = K.cam, asp = cam.aspect, bajo = asp > 1.9 ? asp / 1.9 : 1, a = mez(q.a, q.m[0], v) + Math.sin(t * 0.13) * 0.014 + P.sx * 0.045 + E.giro, p = mez(q.p, q.m[1], v) - P.sy * 0.022, fov = 18, k = 2 * Math.tan(fov * PI / 360), D = Math.max(mez(q.ancho * bajo, q.anchoM, v) / asp, alto ? q.anchoM * 2.02 : 0) / k;
    c0.fov = fov; c0.tx = q.tx; c0.ty = 3; c0.tz = q.tz; c0.px = q.tx - Math.sin(a) * Math.cos(p) * D; c0.py = 3 + Math.sin(p) * D; c0.pz = q.tz + Math.cos(a) * Math.cos(p) * D; c0.near = Math.max(20, D * 0.45); c0.far = D * 3.2; c0.sx = mez(q.sx, q.sxM, v); c0.sy = mez(q.sy, q.syM, v); return c0;
  }
  // etapa de la obra → avance de cada nave
  const avance = (n) => (B ? lim((E.obra - 0.10 - [0.30, 0.44, 0, 0.16][n.i]) / 0.44) : E.obra);

  const S = {
    M, P, E, naves, mani, etapas: B ? ETAPA_B : ETAPA,
    verbo(v) { E.verbo = v; E.tv = 0; if (v && E.obra < 1 && !(v === "construir" && !B)) E.meta = { a: 1, seg: 1.2 }; if (v === "rentar") { const m = mani[0]; m.fijo = true; if (!(m.fase !== "fuera" && m.fase !== "sale")) { m.fase = "fuera"; llamar(m, nR, 3, 1.4); } } if (v === "comprar") onda([nA.X + 24, 0, nA.Z - 28], K.onda, 1); if (v === "construir") E.fase = "abre"; if (v !== "construir" && E.fase) E.fase = "cierra"; },
    // el control de abajo: 0 terreno … 1 terminado
    llevar(x) { E.mano = 1; E.meta = null; E.quiere = x; E.fase = null; }, soltar() { E.mano = 0; },
    valor: () => (B ? E.obra : E.fase || !E.mano ? E.obra : E.quiere),
    nacer() { E.nace = 0; E.meta = { a: 1, seg: B ? 3.8 : 3.6 }; barrer(); },
    toque() { P.lanzar(); const q = P.toca(1, Y_TECHO), n = enNave(q); if (n && n.listo) { n.abre = n.abre > 0.5 ? 0 : 5.5; n.cx = q[0] - n.X; n.cz = q[2] - n.Z; } const g = n ? q : P.toca(1, 0); if (g) { onda([g[0], n ? Y_TECHO : 0, g[2]], K.onda, 1); if (!n) E.frentes.push({ x: g[0], z: g[2], r: 0, v: 74, a: 7, f: 4.5, f0: 4.5, fin: 150 }); } },
    presiona(si) { if (si) { E.pres = 1; E.x0 = P.x; E.g0 = E.giro; E.arr = 0; } else { E.pres = 0; E.suelto = 1.1; } },
    descanso() { barrer(); },
    quieta(v) { E.nace = 99; E.meta = null; E.obra = v === "construir" && !B ? 0.50 : 1; E.verbo = v; E.tv = 60; E.quieta = 1; for (let i = 0; i < 260; i++) E.fan = 0, S.cuadro(1 / 60, 40 + i / 60, i < 259); },
    // avisos: qué dicen, a qué punto de la escena señalan y qué encierran
    avisos() {
      const l = [], v = E.verbo, m = mani[0], rec = (n, z0 = 0, z1 = -FONDO, y = 13) => [[n.X, y, n.Z + z0], [n.X + ANCHO, y, n.Z + z0], [n.X + ANCHO, y, n.Z + z1], [n.X, y, n.Z + z1]].map(([x, h, z]) => [x, h + Math.max(0, n.alza) * 7.5, z]);
      if (E.nace < (B ? 3.6 : 3.7) && !E.quieta) return l; const tr = m.q && m.fase !== "fuera" ? [m.q.x - Math.sin(m.q.c) * 6, 4.2, m.q.z - Math.cos(m.q.c) * 6] : null;
      if (v === "rentar") { if (E.tv > 0.9) l.push({ id: "r1", ic: "nave", t: "Renta", s: "Nave lista para operar", lleno: 1, l: 0, arriba: !B, p: B ? [nR.X + 2, 13, nR.Z - 30] : [1, 13, -50] }); if (tr && !UNO && ["reversa", "carga"].includes(m.fase)) l.push({ id: "r2" + m.fase, ic: "camion", t: "Andén 4", s: m.fase === "carga" ? "Tráiler en posición" : "Tráiler entrando", l: 1, p: tr }); }
      else if (v === "comprar") { if (E.tv > 0.7) l.push({ id: "c1", ic: "lote", t: "Compra", s: B ? "Nave con su lote" : "Nave con su terreno", lleno: 1, l: 0, p: B ? [nA.X + 1, 13 + nA.alza * 7.5, nA.Z - 30] : [ix0, 0.4, -12], m: B ? rec(nA) : null }); if (!B && E.tv > 2.4) l.push({ id: "c2", ic: "nave", t: "Tu nave", s: "Patio, andenes y oficinas", l: 1, p: [ANCHO, 11, -20] }); }
      else if (v === "construir") { const q = nX.p, k = [...ETAPA].reverse().find(([a]) => q >= a)[1]; if (E.tv > 0.9) l.push({ id: "o1", ic: "obra", t: "Construcción", s: UNO ? k : "A la medida de tu operación", lleno: 1, l: 0, arriba: !B, p: [nX.X + 1, B ? 10 : 8, nX.Z - (B ? 30 : 50)] }); if (E.tv > 1.5 && !UNO) l.push({ id: "o2" + k, ic: "capas", t: k, s: q >= 0.995 ? "Lista para operar" : "En obra", l: 1, p: [nX.X + ANCHO, 10, nX.Z - 18] }); }
      else if (E.obra > 0.99 && !E.mano) { const u = E.tv; if (B) { if (u > 0.3 && !UNO) l.push({ id: "i1", ic: "acceso", t: "Acceso controlado", s: "Con caseta de entrada", l: 0, p: [ix0 + 2, 7, K.calles[1] - 4] }); if (u > 1.5 && !UNO) l.push({ id: "i2", ic: "camion", t: "Patios de maniobras", s: "Con andenes en cada nave", l: 1, p: [104, 0.3, -30] }); } else { if (u > 0.3) l.push({ id: "i1", ic: "oficina", t: "Oficinas", s: "Integradas a la nave", l: 0, p: [-2, 8, -4] }); if (u > 1.5) l.push({ id: "i2", ic: "camion", t: "Andenes", s: "Con rampa a nivel", l: 1, p: [43, 5, 2] }); } }
      return l;
    },
    cuadro(dt, t, mudo = false) {
      E.t = t; E.tv += dt; U.uTiempo.value = t; P.mover(dt); if (E.nace >= 0) E.nace += dt;
      for (const w of E.frentes) { w.r += w.v * dt; w.f = w.f0 * (1 - w.r / w.fin); } E.frentes = E.frentes.filter((w) => w.r < w.fin);
      for (const w of E.ondas) w.t += dt / 1.7; E.ondas = E.ondas.filter((w) => w.t < 1); for (let i = 0; i < 4; i++) { const w = E.ondas[i]; if (w) { const s = 1 - (1 - w.t) ** 2; U.uCg.value[i].set(...w.p, w.r * s); U.uCw.value[i].set(w.r * 0.11, w.f * (1 - w.t) * Math.min(1, w.t * 12)); } else U.uCw.value[i].y = 0; }
      if (E.ba < ix1 + 40) { E.ba += dt * (B ? 74 : 34); U.uBa.value.x = E.ba; U.uBa.value.z = 0.75; } else U.uBa.value.z = 0;
      // arrastrar de lado gira la maqueta; al soltar regresa sola
      const v = M.vertical; if (E.pres) { const d = P.x - E.x0; if (Math.abs(d) > 0.02) E.arr = 1; if (E.arr) { const m = lim(E.g0 - d * mez(1.0, 0.8, v), -0.55, 0.65); E.vg = (m - E.giro) / Math.max(dt, 0.004) * 0.5; E.giro += (m - E.giro) * (1 - Math.exp(-dt * 16)); } }
      else { E.suelto = Math.max(0, (E.suelto || 0) - dt); if (E.suelto > 0) { E.giro = lim(E.giro + E.vg * dt * 0.6, -0.6, 0.7); E.vg *= Math.exp(-dt * 3.2); } else { E.vg += (-E.giro * 7 - E.vg * 5.2) * dt; E.giro += E.vg * dt; } }
      E.ten = lim(E.ten + (E.pres && !E.arr ? dt / 1.3 : -dt * 2.6)); const c = encuadre(t); M.apuntar(c); P.lanzar();

      // avance de la obra
      if (E.mano) { E.obra += (E.quiere - E.obra) * (1 - Math.exp(-dt * 14)); if (Math.abs(E.obra - E.quiere) < 0.002) E.obra = E.quiere; } else if (E.meta && !E.fase) { E.obra = Math.min(E.meta.a, E.obra + dt / E.meta.seg); if (E.obra >= E.meta.a) E.meta = null; }
      if (E.fase) { let o = B ? nX.ob ?? 1 : E.obra; if (E.fase === "abre") { o -= dt / 1.2; if (o <= 0.03) { o = 0.03; E.fase = "obra"; onda([nX.X + 24, 0, nX.Z - 28], K.onda * 0.7, 1); } } else { o += dt / (E.fase === "obra" ? 8.4 : 1.4); if (o >= 1) { o = 1; E.fase = null; } } if (B) nX.ob = o; else E.obra = o; }

      const cur = P.f > 0.05 && !(E.pres && E.arr), qt = cur ? P.toca(1, Y_TECHO) : null, nc = enNave(qt), g = P.toca(1, 0); E.fan = P.dentro || E.verbo || E.mano ? 0 : E.fan + dt;
      const act = E.verbo ? { rentar: nR, comprar: nA, construir: nX }[E.verbo].i : -1;
      for (const n of naves) {
        n.p = B && n === nX && n.ob !== undefined && n.ob < 1 ? n.ob : avance(n); if (n.p < 1) n.listo = false; if (n.abre > 0) n.abre -= dt; let R = 0, x = 24, z = -28; const f = n.foco;
        if (n === nc) { R = (9 + 14 * E.ten) * P.f; x = qt[0] - n.X; z = qt[2] - n.Z; }
        if (n.abre > 0) { R = 25; x = mez(n.cx, 24, Math.min(1, (5.5 - n.abre) * 0.8)); z = mez(n.cz, -28, Math.min(1, (5.5 - n.abre) * 0.8)); }
        if (n.i === act && E.verbo === "rentar" && E.tv > 1.6) { R = 25; x = 24; z = -28; }
        if (!R && E.fan > 4 && n.listo) { const w = ((E.fan - 4) / 5.6) % (naves.length + (B ? 0 : 0.6)), k = Math.floor(w), u = w - k; if (k === (B ? [1, 2, 0, 3][n.i] : 0)) { R = 9.5 * Math.sin(Math.min(1, u * 1.15) * PI); x = 10 + 28 * u; z = -28 - 13 * Math.sin(u * 6.283); } }
        if (n.alza > 0.02 || !n.listo) R = 0; if (f.r < 0.5) { f.x = x; f.z = z; } else { const k = 1 - Math.exp(-dt * 13); f.x += (x - f.x) * k; f.z += (z - f.z) * k; } f.r += (R - f.r) * (1 - Math.exp(-dt * (R > f.r ? 6.5 : 5)));
        if (!n.listo) { if (n.p !== n.puesta) { armar(kit, n.tabla, n.p); n.puesta = n.p; } n.m.uniforms.uLetra.value.w = paso(0.70, 0.98, n.p); if (n.p >= 1) { n.listo = true; n.techo.vivo = false; n.techo.q.fill(0); n.techo.v.fill(0); n.hoja.fill(0); } }
        else { n.puesta = -1; let cambio = false; for (const h of hojas) { const k = h.n, m = n.abre > 0.6 || (n.i === act && E.verbo === "rentar" && E.tv > 1.6) ? 1 : n.cortina[k]; if (Math.abs(n.hoja[k] - m) > 0.002) { n.hoja[k] += (m - n.hoja[k]) * (1 - Math.exp(-dt * 4.5)); n.tabla.pon(h.id, h.piv, 0, 3.3 * n.hoja[k]); cambio = true; } } if (!n.techo.mover(dt, n.foco, E.frentes, n.X, n.Z) && cambio) n.tabla.lista(); }
        n.parados.visible = n.p > 0.985; n.tapa.visible = n.p < 0.135 || n.alza > 0.004; const a = n.i === act && n.listo ? 1 : 0; n.color += (a - n.color) * (1 - Math.exp(-dt * 7)); n.m.uniforms.uActiva.value = n.color;
      }
      // comprar: en el parque la nave sube con su lote; en la nave sola, una línea recorre los límites del terreno
      const s = E.verbo === "comprar" && nA.listo ? 1 : 0; if (B) { const n = nA; n.va += ((s - n.alza) * 26 - n.va * 7.4) * dt; n.alza += n.va * dt; const h = Math.max(0, n.alza); n.eje.position.y = h * 7.5; n.giro += ((s ? -0.10 + 0.10 * Math.sin(E.tv * 0.7) : 0) - n.giro) * (1 - Math.exp(-dt * 3)); n.eje.rotation.y = n.giro; n.placa.visible = h > 0.004; } else { const u = LI.u.uAv; u.value = s ? Math.min(1.01, u.value + dt / 1.9) : Math.max(0, u.value - dt / 0.7); LI.o.visible = u.value > 0.001; }
      // grúa: solo está mientras hay obra
      { const ob = nX.p < 0.93 && nX.p > 0.01 ? 1 : 0; E.gr = lim((E.gr || 0) + (ob ? dt / 0.7 : -dt / 0.7)); const e = paso(0, 1, E.gr); grua.grupo.visible = e > 0.01; grua.grupo.scale.set(e, e, e); const w = nX.p * 24; grua.poner(PI * 0.98 + Math.sin(w * 0.85) * 0.55, 25 + Math.sin(w * 1.1 + 1) * 11, 13 + Math.sin(w * 2.1) * 7); }
      G.u.uCrecen.value = B ? paso(0, 0.5, E.obra) : paso(0.55, 0.98, E.obra); const cre = G.u.uCrecen.value > 0.7; troncos.visible = relleno.visible = cre; parq.visible = ge.visible = E.obra > 0.9;

      for (const n of naves) { const ab = n.listo && (n.foco.r > 0.6 || n.techo.vivo), q = interiores.find((k) => k.nave === n.i); if (ab && !q) { const l = interiores.find((k) => k.nave < 0); if (l) { l.nave = n.i; l.grupo.visible = true; l.grupo.position.set(n.X, 0, n.Z); } } else if (!ab && q) { q.nave = -1; q.grupo.visible = false; } }
      for (const k of interiores) if (k.nave >= 0) moverInterior(k, t + k.nave * 7);

      const todos = [...transito, ...autos, ...mani.filter((m) => m.fase !== "fuera" && m.x !== undefined && Math.abs(m.z - m.zc) < 5).map((m) => ({ x: m.x, z: m.zc, d: 1, v: 6, largo: 18 }))];
      for (const q of [...transito, ...autos]) { let l = 1e9, va = 0; for (const o of todos) if (o !== q && Math.abs(o.z - q.z) < 1.5) { let d = (o.x - q.x) * q.d; if (d < 0) d += LARGO * 2; const e = d - (o.tractor || o.largo ? 18 : 5); if (e < l) { l = e; va = o.v; } } const m = l < 16 ? Math.min(q.v0, Math.max(0, va * 0.9 + (l - 5) * 1.2)) : q.v0; q.v += lim(m - q.v, -16 * dt, 5 * dt); q.x += q.v * q.d * dt; if (q.x * q.d > LARGO) q.x -= q.d * LARGO * 2; }
      for (const q of transito) acomodar(q, { x: q.x, z: q.z, h: q.d * PI / 2, c: q.d * PI / 2 }, () => 0);
      autos.forEach((q, i) => { o3.position.set(q.x, 0.03, q.z); o3.rotation.set(0, q.d * PI / 2, 0); o3.updateMatrix(); mcar.setMatrixAt(i, o3.matrix); }); mcar.instanceMatrix.needsUpdate = true;
      for (const p of plumas) { const cer = todos.some((q) => Math.abs(q.z - p.z) < 1.5 && Math.abs(q.x - p.x) < (q.tractor || q.largo ? 26 : 13)); p.a += ((cer ? 1 : 0) - p.a) * (1 - Math.exp(-dt * 4)); p.q.rotation.x = -1.35 * p.a; }
      for (const m of mani) maniobrar(m, dt); if (E.nace > 5 && !E.verbo && !E.mano) { E.prox -= dt; if (E.prox < 0) { E.prox = 10 + az() * 4; const m = mani.find((q) => q.fase === "fuera"), n = naves[Math.floor(az() * naves.length)]; if (m && n.listo) { m.fijo = false; llamar(m, n, n.libres[mani.indexOf(m) % n.libres.length], 1); } } }
      const D = U.uDedo.value; if (g && P.f > 0.005) { D.x = g[0]; D.y = g[2]; D.z = (nc ? 0 : 1) * P.f * (1 + 0.6 * E.ten); } else D.z *= Math.exp(-dt * 6);

      U.uBruma.value.set(1e5, 2e5, 0, 0); M.asolear((ix0 + ix1) / 2, (iz0 + iz1) / 2 + (B ? 0 : 8), B ? 150 : 78); if (!mudo) M.pintar();
    },
  };
  return S;
}
