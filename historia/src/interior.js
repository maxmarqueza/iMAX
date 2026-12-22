// Interior en operación: racks con tarimas, montacargas, gente y zona de embarque. Coordenadas locales de la nave.
import { Group, Mesh, InstancedMesh, InstancedBufferAttribute, Object3D, Matrix4 } from "three";
import { Malla, P, C } from "./malla.js";
import { montacargas, horquilla, tarima } from "./camion.js";
import { persona } from "./nave.js";

const FILAS = [14.1, 20.1, 26.1, 32.1, 38.1, 44.1], BAHIA = 2.8, N = 12, INI = -17.5, NIV = [0.02, 2.05, 3.9, 5.75, 7.6];
export function crearInterior(mat, ms) {
  const g = new Group(), o = new Object3D(); let s = 11; const az = () => (s = (s * 16807) % 2147483647) / 2147483647;
  // --- rack doble
  const r = new Malla(), po = { c: C.tinta2, p: P.RACK, g: 0.4 }, vi = { c: C.naranja, g: 0.4 };
  for (const x of [-1.15, -0.12, 0.12, 1.15]) r.caja(x - 0.05, 0, -0.05, x + 0.05, 8.9, 0.05, po);
  for (const [a, b] of [[-1.15, -0.12], [0.12, 1.15]]) for (let y = 0.4; y < 8.4; y += 1.6) { r.viga([a, y, 0], [b, y + 0.8, 0], 0.035, 0.035, { c: C.tinta2, abierta: true }); r.viga([b, y + 0.8, 0], [a, y + 1.6, 0], 0.035, 0.035, { c: C.tinta2, abierta: true }); }
  for (const y of NIV.slice(1)) { for (const x of [-1.15, -0.12, 0.12, 1.15]) r.caja(x - 0.03, y - 0.13, -BAHIA + 0.05, x + 0.03, y - 0.01, -0.05, vi); for (const [a, b] of [[-1.13, -0.14], [0.14, 1.13]]) r.caja(a, y - 0.03, -BAHIA + 0.05, b, y - 0.01, -0.05, { c: C.aceroClaro }); }
  r.caja(-1.32, 0, -0.12, -1.2, 0.5, 0.12, { c: C.amarillo }); r.caja(1.2, 0, -0.12, 1.32, 0.5, 0.12, { c: C.amarillo });
  const inst = (geo, lista) => {
    const m = new InstancedMesh(geo, mat, lista.length), a = new Float32Array(lista.length * 4);
    lista.forEach((q, i) => { o.position.set(q.x, q.y, q.z); o.rotation.y = q.r || 0; o.scale.set(q.a || 1, q.h || 1, q.f || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); a.set([...(q.t || [1, 1, 1]), az()], i * 4); });
    geo.setAttribute("aInst", new InstancedBufferAttribute(a, 4)); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = ms; m.frustumCulled = false; g.add(m); return m;
  };
  const lr = [], lt = []; const tonos = [[1, 1, 1], [1, 1, 1], [1.15, 1.15, 1.2], [0.86, 0.8, 0.75], [1.05, 0.98, 0.9]], claro = [1.12, 1.35, 1.75], azul = [0.10, 0.28, 0.75];
  for (const x of FILAS) for (let k = 0; k <= N; k++) { lr.push({ x, y: 0.02, z: INI - k * BAHIA, h: 1 }); if (k < N) for (const l of [-0.64, 0.64]) for (const y of NIV) for (const d of [0.74, 2.06]) { const v = az(); if (v < 0.07) continue; const u = az(); lt.push({ x: x + l, y, z: INI - k * BAHIA - d, h: 0.78 + az() * 0.32, a: 0.86, t: u < 0.13 ? claro : u < 0.19 ? azul : tonos[Math.floor(az() * 5)], r: az() < 0.5 ? 0 : Math.PI }); } }
  // el último marco no lleva largueros: se dibuja igual, queda contra el muro de fondo
  const rack = inst(r.geometria(), lr.filter((q) => q.z > INI - N * BAHIA + 0.1));
  const t = new Malla(); tarima(t, 0, 0, 0, { alto: 1.28 }); const tar = inst(t.geometria(), lt);

  // --- zona de embarque: tarimas, rayas y gente
  const e = new Malla(), ra = { c: C.amarillo, e: 0.4 };
  for (let i = 0; i < 7; i++) { const x = 15 + i * 4.7; for (const q of [-1.75, 1.75]) e.caja(x + q - 0.05, 0.022, -10.5, x + q + 0.05, 0.03, -1.0, ra); }
  e.caja(9, 0.022, -14.9, 47, 0.03, -14.75, ra); e.caja(9, 0.022, -11.4, 47, 0.03, -11.25, ra);
  const pil = [[15.0, -4], [15.0, -5.4], [15.0, -6.8], [19.1, -4.2], [20.3, -4.2], [19.1, -5.6], [20.3, -5.6], [33.2, -4.0], [34.4, -4.0], [33.2, -5.4], [34.4, -5.4], [33.8, -6.8], [38.5, -5], [38.5, -6.4], [43.2, -4.4], [43.2, -5.8], [27.6, -9.2]];
  pil.forEach(([x, z], i) => tarima(e, x, 0.02, z, { alto: 1.0 + (i % 3) * 0.28, c: i % 5 === 0 ? C.hueso : i % 5 === 3 ? "#9fc0ea" : C.madera }));
  persona(e, 30.9, 0.02, -7.2, -2.2); persona(e, 22.1, 0.02, -3.1, 0.6); persona(e, 36.6, 0.02, -8.4, 2.4); persona(e, 41.0, 0.02, -7.6, -0.6); persona(e, 17.2, 0.02, -8.6, 1.0);
  const em = new Mesh(e.geometria(), mat); em.castShadow = em.receiveShadow = true; em.customDepthMaterial = ms; g.add(em);

  // --- montacargas
  const a = new Malla(); montacargas(a); a.dentro({ y: 0.34, z: -0.18 }, () => persona(a, 0, 0, 0, 0, { sentada: true })); const h = new Malla(); horquilla(h); const gm = a.geometria(), gh = h.geometria();
  const mc = []; for (let i = 0; i < 3; i++) { const q = new Group(), c = new Mesh(gm, mat), f = new Mesh(gh, mat); for (const w of [c, f]) { w.castShadow = w.receiveShadow = true; w.customDepthMaterial = ms; } q.add(c, f); q.userData.horquilla = f; g.add(q); mc.push(q); }
  return { grupo: g, rack, tar, montacargas: mc };
}
// Vueltas de los montacargas: sale del pasillo, deja tarima en el andén y regresa
export function moverInterior(it, t) {
  const [a, b, c] = it.montacargas;
  const u = (t * 0.085) % 1, v = u < 0.5 ? u * 2 : 2 - u * 2, e = v * v * (3 - 2 * v);
  a.position.set(35.1, 0.02, -12.5 - 28 * e); a.rotation.y = u < 0.5 ? Math.PI : Math.PI; a.userData.horquilla.position.y = 0.05 + 0.5 * Math.sin(v * Math.PI);
  const w = (t * 0.07 + 0.35) % 1, x = w < 0.5 ? w * 2 : 2 - w * 2, f = x * x * (3 - 2 * x); b.position.set(13 + 29 * f, 0.02, -13.1); b.rotation.y = w < 0.5 ? Math.PI / 2 : -Math.PI / 2; b.userData.horquilla.position.y = 0.1;
  c.position.set(23.1, 0.02, -49.5); c.rotation.y = Math.PI / 2; c.userData.horquilla.position.y = 3.6 + 2 * Math.sin(t * 0.5);
}
