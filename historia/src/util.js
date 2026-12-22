// Curvas y utilerías de tiempo
export const lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const paso = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lin = (a, b, x) => lim((x - a) / (b - a));
export const mez = (a, b, t) => a + (b - a) * t;
export const sale = (t, n = 3) => 1 - Math.pow(1 - lim(t), n);
export const entra = (t, n = 3) => Math.pow(lim(t), n);
export const suave = (t) => { t = lim(t); return t * t * t * (t * (t * 6 - 15) + 10); };
export const resorte = (t) => { t = lim(t); return t <= 0 ? 0 : 1 + 2.1 * Math.pow(t - 1, 3) + 1.1 * Math.pow(t - 1, 2); };
// Cae, toca y rebota poquito: devuelve la altura restante (1 arriba, 0 asentada)
export const caida = (x) => { x = lim(x); if (x < 0.7) { const q = x / 0.7; return 1 - q * q; } const t = (x - 0.7) / 0.3; return 0.075 * 4 * t * (1 - t); };

// Interpolación cúbica monótona por canal (sin rebotes entre cuadros clave). claves: [[t, {canal: valor}], …]
export function pista(claves) {
  const canales = {}; for (const [t, o] of claves) for (const k in o) (canales[k] = canales[k] || []).push([t, o[k]]);
  const f = {};
  for (const k in canales) {
    const p = canales[k], n = p.length, d = [], m = new Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) d[i] = (p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]);
    for (let i = 1; i < n - 1; i++) { if (d[i - 1] * d[i] <= 0) m[i] = 0; else { const h0 = p[i][0] - p[i - 1][0], h1 = p[i + 1][0] - p[i][0], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); } }
    f[k] = (t) => {
      if (t <= p[0][0]) return p[0][1]; if (t >= p[n - 1][0]) return p[n - 1][1];
      let i = 0; while (t > p[i + 1][0]) i++; const h = p[i + 1][0] - p[i][0], s = (t - p[i][0]) / h, s2 = s * s, s3 = s2 * s;
      return (2 * s3 - 3 * s2 + 1) * p[i][1] + (s3 - 2 * s2 + s) * h * m[i] + (-2 * s3 + 3 * s2) * p[i + 1][1] + (s3 - s2) * h * m[i + 1];
    };
  }
  return (t, o = {}) => { for (const k in f) o[k] = f[k](t); return o; };
}
