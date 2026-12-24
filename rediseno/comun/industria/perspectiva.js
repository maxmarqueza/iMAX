// Para dibujar «acostado» sobre una foto: el piso de un patio, una hoja sobre la mesa, un letrero de lado.
// Se dan cuatro esquinas en el mundo (por ejemplo, metros) y las mismas cuatro en la foto (0 a 1), y de ahí sale dónde cae todo lo demás.
function resuelve(A, b) {                                                  // sistema de 8 × 8 por eliminación
  const n = b.length; A = A.map((f, i) => [...f, b[i]]);
  for (let c = 0; c < n; c++) { let p = c; for (let i = c + 1; i < n; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i; [A[c], A[p]] = [A[p], A[c]]; for (let i = 0; i < n; i++) if (i !== c) { const k = A[i][c] / A[c][c]; for (let j = c; j <= n; j++) A[i][j] -= k * A[c][j]; } }
  return A.map((f, i) => f[n] / f[i]);
}
/** plano([[x,y]×4], [[u,v]×4]) → { a(x, y) → [u, v], css(ancho, alto) → texto para transform } */
export function plano(de, a) {
  const A = [], b = []; de.forEach(([x, y], i) => { const [u, v] = a[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(u, v); });
  const h = resuelve(A, b);
  return { a: (x, y) => { const w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; }, h };
}
/** Texto o caja de HTML que se acuesta sobre cuatro esquinas de la foto. esquinas: [arriba-izq, arriba-der, abajo-der, abajo-izq] de 0 a 1 */
export function acuesta(el, caja, esquinas) {
  const pon = () => { const W = caja.offsetWidth, H = caja.offsetHeight, w = el.offsetWidth, h = el.offsetHeight; if (!W || !w) return; const m = plano([[0, 0], [w, 0], [w, h], [0, h]], esquinas.map(([x, y]) => [x * W, y * H])).h; el.style.transformOrigin = "0 0"; el.style.transform = `matrix3d(${m[0]},${m[3]},0,${m[6]},${m[1]},${m[4]},0,${m[7]},0,0,1,0,${m[2]},${m[5]},0,1)`; };
  pon(); new ResizeObserver(pon).observe(caja); return pon;
}
/** Un recorrido por el piso, con las vueltas redondeadas, para «trazos»:  recorrido(piso, [[5, 18], [5, 6], [30, 6]], 3) → puntos de la foto de 0 a 1 */
export function recorrido(P, puntos, radio = 0) {
  const R = []; puntos.forEach((p, i) => {
    const a = puntos[i - 1], b = puntos[i + 1]; if (!radio || !a || !b) return R.push(p);
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), r = Math.min(radio, la / 2, lb / 2), de = (q, l) => [p[0] + (q[0] - p[0]) * r / l, p[1] + (q[1] - p[1]) * r / l], A = de(a, la), B = de(b, lb);
    for (let k = 0; k <= 12; k++) { const t = k / 12, u = 1 - t; R.push([0, 1].map(j => u * u * A[j] + 2 * u * t * p[j] + t * t * B[j])); }
  });
  return R.map(p => P.a(...p));
}
/** Dónde cae en la foto un punto del mundo, para una marca:  marcas: { anden: { ...lugar(piso, 42, 3), texto: "…" } } */
export const lugar = (P, x, y) => { const [u, v] = P.a(x, y); return { x: +(u * 100).toFixed(1), y: +(v * 100).toFixed(1) }; };
/** Convierte puntos del mundo en el atributo «d» de un trazo.  escala: tamaño del dibujo (viewBox) */
export const trazo = (P, puntos, [W, H], cierra = false) => puntos.map((p, i) => { const [u, v] = P.a(p[0], p[1]); return (i ? "L" : "M") + (u * W).toFixed(1) + " " + (v * H).toFixed(1); }).join("") + (cierra ? "Z" : "");
