// La malla del piso: una membrana que ondula. El cursor deja estela, el clic manda una onda y las plumas del acceso, una chiquita
export const MX = 148, MY = 132, PASO = 3, OX = -134, OY = -92;
export function crearCampo() {
  let a = new Float32Array(MX * MY), b = new Float32Array(MX * MY), sobra = 0, vivo = 0; const orilla = new Float32Array(MX * MY);
  for (let j = 0; j < MY; j++) for (let i = 0; i < MX; i++) { const d = Math.min(i, j, MX - 1 - i, MY - 1 - j); orilla[j * MX + i] = d < 1 ? 0 : .988 * Math.min(1, .86 + d * .02); }
  const C = { get d() { return a; }, get vivo() { return vivo > 0; },
    golpe(x, y, fuerza, radio = 5) { const r = radio / PASO, u = (x - OX) / PASO, v = (y - OY) / PASO, n = Math.ceil(r * 2.4); for (let j = Math.max(1, Math.round(v) - n); j <= Math.min(MY - 2, Math.round(v) + n); j++) for (let i = Math.max(1, Math.round(u) - n); i <= Math.min(MX - 2, Math.round(u) + n); i++) { const q = ((i - u) ** 2 + (j - v) ** 2) / (r * r), g = fuerza * Math.exp(-q * 1.6) * (1 - q * .5); a[j * MX + i] += g; b[j * MX + i] += g * .55; } vivo = 300; },
    paso(dt) {
      if (vivo <= 0) return false; sobra = Math.min(sobra + dt * 60, 3); let hubo = false;
      while (sobra >= 1) { sobra--; vivo--; hubo = true; for (let j = 1; j < MY - 1; j++) for (let i = 1, q = j * MX + 1; i < MX - 1; i++, q++) b[q] = (2 * a[q] - b[q] + .10 * (a[q - 1] + a[q + 1] + a[q - MX] + a[q + MX] - 4 * a[q])) * orilla[q]; [a, b] = [b, a]; }
      if (vivo <= 0) { a.fill(0); b.fill(0); hubo = true; } return hubo;
    },
  }; return C;
}
