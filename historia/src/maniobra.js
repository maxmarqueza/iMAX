// Trayectoria del tráiler: entra por el bulevar, cruza el patio y entra de reversa al andén. La caja sigue al tractor como en la realidad.
import { PERNO } from "./camion.js";
import { POZO, RAMPA, HONDO } from "./nave.js";
import { mez, lim } from "./util.js";

const EJE = 2.28, DIST = PERNO - EJE, D = 0.1;                    // eje de la caja y distancia al perno
export function bezier(p0, h0, p1, h1, k0, k1) {
  const a = [p0[0] + Math.sin(h0) * k0, p0[1] + Math.cos(h0) * k0], b = [p1[0] - Math.sin(h1) * k1, p1[1] - Math.cos(h1) * k1], out = [];
  for (let i = 0; i <= 400; i++) { const t = i / 400, u = 1 - t; out.push([0, 1].map((c) => u * u * u * p0[c] + 3 * u * u * t * a[c] + 3 * u * t * t * b[c] + t * t * t * p1[c])); }
  return out;
}
// remuestrea a paso fijo y simula el ángulo de la caja
export function simular(puntos, hc) {
  const f = []; let ac = 0, [px, pz] = puntos[0], h = null;
  for (let i = 1; i < puntos.length; i++) {
    const [x, z] = puntos[i], dx = x - px, dz = z - pz, l = Math.hypot(dx, dz); if (l < 1e-6) continue;
    let nh = Math.atan2(dx, dz); if (h !== null) while (nh - h > Math.PI) nh -= 2 * Math.PI; if (h !== null) while (nh - h < -Math.PI) nh += 2 * Math.PI; h = nh;
    for (let s = D - ac; s <= l; s += D) { f.push({ x: px + dx * s / l, z: pz + dz * s / l, h, c: hc }); hc += D * Math.sin(h - hc) / DIST; }
    ac = (ac + l) % D; px = x; pz = z;
  }
  return f;
}
export function maniobra({ xd, zd, x0 = 5.2, z0 = 6 }) {
  const PI = Math.PI, dock = [xd, zd + PERNO + 0.12], cusp = [xd + 13.5, zd + 26.5], hc = 1.12;
  // salida del andén hacia adelante; de reversa es la entrada
  const sal = simular([...bezier(dock, 0, cusp, hc, 10, 9)], 0); const rev = sal.reverse();
  const ent = simular([[x0, z0], ...bezier([x0, zd + 38], PI, [xd - 26, zd + 20.5], PI / 2, 9, 11), ...bezier([xd - 26, zd + 20.5], PI / 2, cusp, hc, 14, 9)], PI);
  // empata el ángulo de la caja en el cambio de sentido
  const dif = rev[0].c - ent[ent.length - 1].c; ent.forEach((q, i) => { const t = lim((i / ent.length - 0.6) / 0.4); q.c += dif * t * t; });
  const en = (l, u) => { const k = lim(u) * (l.length - 1), i = Math.min(l.length - 2, Math.floor(k)), t = k - i, a = l[i], b = l[i + 1]; return { x: mez(a.x, b.x, t), z: mez(a.z, b.z, t), h: mez(a.h, b.h, t), c: mez(a.c, b.c, t) }; };
  return { entrada: (u) => en(ent, u), reversa: (u) => en(rev, u), largo: ent.length * D };
}
// altura del piso (rampas de andén)
export function alturas(naves) { return (x, z) => { for (const n of naves) if (x > n.x0 && x < n.x1 && z >= n.z - 0.5 && z < n.z + RAMPA) return -HONDO * (1 - Math.max(0, z - n.z) / RAMPA); return 0; }; }

// Acomoda tractor y caja con su inclinación en la rampa
export function acomodar(c, q, alto) {
  const s = Math.sin(q.h), k = Math.cos(q.h), ya = alto(q.x, q.z), yb = alto(q.x + s * 4.14, q.z + k * 4.14);
  c.tractor.rotation.order = c.caja.rotation.order = "YXZ";
  c.tractor.position.set(q.x, ya, q.z); c.tractor.rotation.set(-Math.atan2(yb - ya, 4.14), q.h, 0);
  const sc = Math.sin(q.c), kc = Math.cos(q.c), ex = q.x - sc * DIST, ez = q.z - kc * DIST, yr = alto(ex, ez), pt = Math.atan2(ya - yr, DIST);
  c.caja.position.set(q.x - sc * PERNO, yr - Math.tan(pt) * EJE, q.z - kc * PERNO); c.caja.rotation.set(-pt, q.c, 0);
  return [q.x - sc * 5.6, q.z - kc * 5.6, sc, kc];
}
