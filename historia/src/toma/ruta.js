// Recorrido de un tráiler: curva de Bézier y caja que sigue al tractor como en la realidad. Aquí z crece hacia la calle (z = -y)
export const PERNO = 13.5, EJE = 2.3; const DIST = PERNO - EJE, D = 0.1;      // del perno a la cola, y del eje de la caja a la cola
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
