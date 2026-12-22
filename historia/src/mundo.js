// Arma el parque: dos hileras de naves a los lados del bulevar, caseta, árboles, tráilers y la retícula de puntos.
import { Group, Mesh, PlaneGeometry, InstancedMesh, InstancedBufferAttribute, Object3D, Vector2 } from "three";
import { Malla, C } from "./malla.js";
import { U } from "./comun.js";
import { material, vidrio, sombra, Piezas } from "./material.js";
import { naveA, naveB, ANCHO, FONDO, POZO, RAMPA, ANDENES, A } from "./nave.js";
import { crearKit, lote, LOTE } from "./kit.js";
import { crearInterior } from "./interior.js";
import { crearGrua } from "./grua.js";
import { caja, tractor, PERNO } from "./camion.js";
import { portico, pluma, PLUMAS } from "./caseta.js";
import { pisoDePuntos, letrasDePuntos, copas } from "./esferas.js";
import { crearSuelo, crearCielo, planoDelParque } from "./suelo.js";
import { puntosDePalabra } from "./atlas.js";
import { alturas } from "./maniobra.js";

export const X0 = 20, FILA = 96, Z = (k) => 30 - FILA * k, PUERTA = -20, LETRAS = 50;
export const FILAS = 5, RENTA = 1, MEDIDA = 2;                        // qué nave de la derecha se recorre y cuál se construye
const TIPOS = { D: ["A", "K", "K", "B", "A"], I: ["A", "A", "B", "A", "B"] };

export function crearMundo(escena, { fino = true } = {}) {
  const mat = material(), mv = vidrio(), ms = sombra();
  const poner = (g, m = mat, padre = escena, sm = ms) => { const o = new Mesh(g, m); o.receiveShadow = true; if (sm) { o.castShadow = true; o.customDepthMaterial = sm; } padre.add(o); return o; };
  const vid = (g, m, padre) => { const o = poner(g, m, padre, null); o.renderOrder = 5; return o; };
  const geo = (fn) => { const m = new Malla(), v = new Malla(); fn(m, v); return [m.geometria(), v.nv ? v.geometria() : null]; };

  // ---------------------------------------------------------------- Naves
  const kit = crearKit(), tablas = {}, tipos = {}, naves = {};
  const tipo = (t, lado) => tipos[t + lado] || (tipos[t + lado] = geo((m, v) => {
    const f = t === "B" ? naveB : naveA, s = lado === "I" ? -1 : 1;
    m.dentro({ sx: s }, () => v.dentro({ sx: s }, () => f(m, v)));
  }));
  const LETRA = { I1: 0, D1: 1, I0: 2, D0: 3 };                       // vistas desde la entrada: I M arriba, A X abajo
  for (const lado of ["D", "I"]) TIPOS[lado].forEach((t, k) => {
    const g = new Group(); g.position.set(lado === "D" ? X0 : -X0, 0, Z(k)); escena.add(g); let a;
    if (t === "K") { const tb = new Piezas(kit.lista.length), m = material({ piezas: tb.tex }); a = poner(kit.geo, m, g, sombra(tb.tex)); vid(kit.vid, vidrio(tb.tex), g); tablas[k] = tb; a.frustumCulled = false; }
    else { const [ga, gv] = tipo(t, lado); a = poner(ga, mat, g); if (gv) vid(gv, mv, g); }
    const l = LETRA[lado + k]; if (l !== undefined && A.techo) { const r = A.techo[l]; g.userData.letra = [r[0], r[1], (r[2] - r[0]) * (lado === "I" ? -1 : 1), 0]; }
    a.onBeforeRender = () => { const q = g.userData.letra, u = a.material.uniforms.uLetra.value; if (q) u.fromArray(q); else u.set(0, 0, 0, 0); a.material.uniformsNeedUpdate = true; };
    naves[lado + k] = g;
  });

  // Lote que se levanta: gira alrededor del centro de la nave
  const zm = Z(MEDIDA), hero = new Group(), centro = [X0 + 23.5, zm - 21.5]; hero.position.set(centro[0], 0, centro[1]); escena.add(hero);
  naves["D" + MEDIDA].position.set(X0 - centro[0], 0, zm - centro[1]); hero.add(naves["D" + MEDIDA]);
  const ml = new Malla(); lote(ml); const placa = poner(ml.geometria(), mat, naves["D" + MEDIDA]);
  // ---------------------------------------------------------------- Piso y retícula
  escena.add(crearCielo());
  const huecos = [], cajas = [], cl = [], sin = [], zonas = [];
  for (const lado of ["D", "I"]) for (let k = 0; k < FILAS; k++) {
    const d = lado === "D", z = Z(k), r = (a, b, c, e) => (d ? [X0 + a, b, X0 + c, e] : [-X0 - c, b, -X0 - a, e]), obra = d && k === MEDIDA;
    huecos.push(r(POZO[0], z, POZO[1], z + RAMPA)); if (d) zonas.push({ x0: X0 + POZO[0], x1: X0 + POZO[1], z });
    (obra ? cl : cajas).push([...r(0, z - FONDO, ANCHO, z), 0.55], [...r(-1.9, z - 13.6, 11, z + 1.9), 0.6]);
    if (!obra) sin.push(r(-0.6, z - FONDO - 0.6, ANCHO + 0.6, z + 0.6), r(-3.0, z - 14, 11.6, z + 2.6), r(POZO[0] - 1, z, POZO[1] + 1, z + RAMPA + 0.6));
  }
  cajas.push([-1.6, PUERTA - 5.4, 1.6, PUERTA + 4.6, 0.5], [-19.5, PUERTA - 1.7, -18, PUERTA + 1.7, 0.55], [18, PUERTA - 1.7, 19.5, PUERTA + 1.7, 0.55]);
  sin.push([-2, PUERTA - 5.8, 2, PUERTA + 5], [-20, PUERTA - 2.2, -17.6, PUERTA + 2.2], [17.6, PUERTA - 2.2, 20, PUERTA + 2.2]);
  U.uPlano.value = planoDelParque(cajas, sin, cl);
  U.uLote.value.set(X0 + (LOTE[0] + LOTE[2]) / 2, zm + (LOTE[1] + LOTE[3]) / 2, (LOTE[2] - LOTE[0]) / 2 + 0.6, (LOTE[3] - LOTE[1]) / 2 + 0.6);
  const suelo = crearSuelo(huecos); escena.add(suelo);
  // tapa del hueco de la rampa mientras no hay obra (mismo material del piso)
  const gt0 = new PlaneGeometry(POZO[1] - POZO[0] + 0.2, RAMPA + 0.2); gt0.rotateX(-Math.PI / 2); gt0.translate(X0 + (POZO[0] + POZO[1]) / 2, 0.006, zm + RAMPA / 2); const tapa = new Mesh(gt0, suelo.material); tapa.receiveShadow = true; escena.add(tapa);
  const nx = fino ? 150 : 96, nz = fino ? 170 : 116, puntos = pisoDePuntos(nx, nz), lejanos = pisoDePuntos(84, 84, { salto: 6, hueco: [(nx / 2 - 1) * 1.2, (nz / 2 - 1) * 1.2], centro: puntos.userData.centro }); escena.add(puntos, lejanos);

  // ---------------------------------------------------------------- Letras IMAX hechas de puntos
  const filas = 22, alto = 5.9, prof = 4, dz = alto / filas, lista = [];
  for (const [x, y, s] of puntosDePalabra("IMAX", filas, { espacio: 0.045, ancho: 0.94 })) for (let c = 0; c < prof; c++) lista.push({ x: x * alto, y: y * alto + 0.55, z: LETRAS - c * dz, r: dz * 0.53 * (0.55 + 0.45 * Math.min(1, s)), tono: 0 });
  const letras = letrasDePuntos(lista); letras.u.uSale.value.x = 1; escena.add(letras.malla, letras.suave);
  // tablero de puntos en el pórtico
  const bl = puntosDePalabra("BIENVENIDO", 9, { espacio: 0.16, umbral: 0.42, peso: 800 }).map(([x, y, s]) => ({ x: x * 1.28, y: y * 1.28 + 6.32, z: PUERTA + 2.23, r: 0.078 * (0.7 + 0.3 * s), tono: 1 }));
  const aviso = letrasDePuntos(bl, { semilla: 5 }); escena.add(aviso.malla, aviso.suave);

  // señal de ubicación sobre la nave en venta: gota de puntos amarillos
  const pin = [], R = 6.4, NP = fino ? 1900 : 1000, px = X0 + 24, pz = zm - 26, py = 15.5;
  for (let i = 0; i < NP; i++) {
    const v = (i + 0.5) / NP, ang = i * 2.399963, cy = 1 - 2 * v; let y = cy * R, rr = Math.sqrt(1 - cy * cy) * R; const c = Math.cos(ang), s = Math.sin(ang);
    if (cy < -0.42) { const k = (cy + 1) / 0.58, y0 = -0.42 * R, r0 = Math.sqrt(1 - 0.42 * 0.42) * R; y = -2.25 * R + (y0 + 2.25 * R) * Math.pow(k, 0.72); rr = r0 * (y + 2.25 * R) / (y0 + 2.25 * R); }
    const frente = Math.abs(s * rr) / R > 0.55 && Math.hypot(c * rr, y) < R * 0.46;
    pin.push({ x: px + c * rr, y: py + 2.25 * R + y, z: pz + s * rr, r: 0.52, tono: frente ? 0 : 1 });
  }
  const senal = letrasDePuntos(pin, { semilla: 9, piso: (az) => { const l = az() < 0.6 ? 0 : 1, t = az(); return l ? [px - 34 - az() * 14, pz - 34 + t * 84] : [px - 40 + t * 70, pz + 48 + az() * 16]; } }); senal.u.uMueve.value.set(px, pz, 0, 0); senal.u.uSale.value.set(0, 0.1, 5, 9); escena.add(senal.malla, senal.suave);

  // ---------------------------------------------------------------- Caseta
  const [cg, cv] = geo((m, v) => portico(m, v)), caseta = new Group(); caseta.position.z = PUERTA; escena.add(caseta);
  poner(cg, mat, caseta); vid(cv, mv, caseta);
  const plumas = PLUMAS.map(([x, y, z, s]) => { const [g] = geo((m) => pluma(m, s)); const o = poner(g, mat, caseta); o.position.set(x, y, z); o.userData.s = s; return o; });

  // ---------------------------------------------------------------- Árboles en las banquetas
  const arb = [], tr = new Malla();
  for (const s of [-1, 1]) for (let k = 0; k < FILAS; k++) for (let i = 0; i < 5; i++) {
    const z = Z(k) - 19 - i * 8.4, x = s * 14.4; if (Math.abs(z - PUERTA) < 7) continue;
    arb.push({ x, z, h: 4.7 + (i % 3) * 0.35, r: 2.05 + ((i * 7 + k * 3) % 4) * 0.16 });
  }
  for (const t of arb) { tr.cil(t.x, 0, t.z, 0.13, t.h - 0.6, "y", 7, { c: C.tinta }, 0.07); tr.viga([t.x, t.h - 1.9, t.z], [t.x + 0.8, t.h - 0.3, t.z + 0.4], 0.07, 0.07, { c: C.tinta }); tr.viga([t.x, t.h - 1.6, t.z], [t.x - 0.7, t.h - 0.1, t.z - 0.5], 0.07, 0.07, { c: C.tinta }); }
  poner(tr.geometria());
  const verde = copas(arb, fino ? 170 : 90); escena.add(verde.malla);

  // ---------------------------------------------------------------- Tráilers
  const [gt] = geo((m) => tractor(m)), [gc] = geo((m) => caja(m)), [gt2] = geo((m) => tractor(m, { color: C.amarillo })), alto_ = alturas(zonas);
  const camiones = [], camion = (am = false) => { const o = { tractor: poner(am ? gt2 : gt), caja: poner(gc), i: camiones.length }; camiones.push(o); o.ver = (v) => { o.tractor.visible = o.caja.visible = v; if (!v) U.uAuto.value[o.i]?.set(0, 9999, 1, 0); }; return o; };
  // cajas estacionadas en los andenes
  const est = [], o3 = new Object3D(); let sem = 5; const az = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  for (const lado of ["D", "I"]) for (let k = 0; k < FILAS; k++) ANDENES.forEach((x, i) => { if (lado === "D" && (k === MEDIDA || (k === RENTA && (i === 2 || i === 3)))) return; if (az() < 0.45) est.push([(lado === "D" ? 1 : -1) * (X0 + x), Z(k) + 0.1]); });
  const inst = (g, l, off) => { const m = new InstancedMesh(g.clone(), mat, l.length), a = new Float32Array(l.length * 4).fill(1); l.forEach(([x, z], i) => { o3.position.set(x, 0, z); o3.rotation.set(0.0745, 0, 0); o3.position.y = -1.25; o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); a[i * 4 + 3] = 0; }); m.geometry.setAttribute("aInst", new InstancedBufferAttribute(a, 4)); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = ms; m.frustumCulled = false; escena.add(m); return m; };
  const parados = inst(gc, est);

  // ---------------------------------------------------------------- Interior de la nave en renta y grúa de la obra
  const crece = new Vector2(0, 9), mi = material({ crece }), it = crearInterior(mi, sombra(null, crece)); it.grupo.position.set(X0, 0, Z(RENTA)); escena.add(it.grupo); it.crece = crece;
  const grua = crearGrua(mat, ms); grua.grupo.position.set(X0 + ANCHO + 9, 0, zm - 26); escena.add(grua.grupo);

  return { mat, kit, tablas, naves, hero, placa, tapa, suelo, puntos, lejanos, letras, aviso, senal, caseta, plumas, verde, camion, camiones, parados, arb, interior: it, grua, alto: alto_ };
}
