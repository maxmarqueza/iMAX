// Grúa torre amarilla. La pluma gira y el gancho sube con el avance de la obra.
import { Group, Mesh } from "three";
import { Malla, C } from "./malla.js";
export function crearGrua(mat, ms) {
  const g = new Group(), H = 34, w = 0.85, o = { c: C.amarillo, g: 0.4, abierta: true };
  const m = new Malla(); m.caja(-2, 0, -2, 2, 0.7, 2, { c: C.concreto });
  for (const x of [-w, w]) for (const z of [-w, w]) m.caja(x - 0.09, 0.7, z - 0.09, x + 0.09, H, z + 0.09, { c: C.amarillo, g: 0.4 });
  for (let y = 0.7; y < H - 1; y += 2.2) for (const s of [-1, 1]) { const u = y + 2.2; m.viga([-w, y, s * w], [w, u, s * w], 0.09, 0.09, o); m.viga([s * w, y, w], [s * w, u, -w], 0.09, 0.09, o); m.viga([-w, u, s * w], [w, u, s * w], 0.08, 0.08, o); m.viga([s * w, u, -w], [s * w, u, w], 0.08, 0.08, o); }
  const b = new Malla(); // pluma hacia +x
  b.caja(-1.1, 0, -1.1, 1.1, 0.5, 1.1, { c: C.tinta }); b.caja(0.4, 0.5, 1.0, 2.2, 2.5, 2.4, { c: C.blanco }); b.caja(0.5, 1.1, 2.4, 2.1, 2.3, 2.44, { c: C.noche, g: 1 }); b.caja(2.2, 1.1, 1.1, 2.24, 2.3, 2.3, { c: C.noche, g: 1 });
  b.viga([0, 0.5, 0], [0, 6.6, 0], 0.3, 0.3, { c: C.amarillo });
  const L = 46; for (const z of [-0.6, 0.6]) b.viga([-13, 0.8, z], [L, 0.8, z], 0.16, 0.16, { c: C.amarillo }); b.viga([-1, 2.2, 0], [L - 1, 2.2, 0], 0.16, 0.16, { c: C.amarillo });
  for (let x = 0; x < L - 2; x += 2) for (const z of [-0.6, 0.6]) { b.viga([x, 0.8, z], [x + 1, 2.2, 0], 0.07, 0.07, o); b.viga([x + 1, 2.2, 0], [x + 2, 0.8, z], 0.07, 0.07, o); }
  b.viga([0, 6.5, 0], [L * 0.66, 2.2, 0], 0.05, 0.05, { c: C.tinta }); b.viga([0, 6.5, 0], [-12, 0.9, 0], 0.05, 0.05, { c: C.tinta });
  b.caja(-13, -1.4, -0.9, -10.4, 0.9, 0.9, { c: C.tinta2 });
  const k = new Malla(); k.caja(-0.7, 0.35, -0.75, 0.7, 0.75, 0.75, { c: C.tinta });
  const c = new Malla(); c.caja(-0.03, -1, -0.03, 0.03, 0, 0.03, { c: C.tinta });
  const h = new Malla(); h.caja(-0.3, 0, -0.2, 0.3, 0.8, 0.2, { c: C.amarillo }); h.caja(-0.1, -0.5, -0.06, 0.1, 0, 0.06, { c: C.tinta });
  const mk = (q, padre) => { const x = new Mesh(q.geometria(), mat); x.castShadow = x.receiveShadow = true; x.customDepthMaterial = ms; padre.add(x); return x; };
  mk(m, g); const p = new Group(); p.position.y = H; g.add(p); mk(b, p); const carro = new Group(); p.add(carro); mk(k, carro); const cable = mk(c, carro), gancho = mk(h, carro);
  return { grupo: g, H, poner(giro, radio, baja) { p.rotation.y = giro; carro.position.x = radio; cable.position.y = 0.35; cable.scale.y = baja; gancho.position.y = 0.35 - baja - 0.8; } };
}
