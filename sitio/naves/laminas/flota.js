// Dibuja tráileres que dan vuelta de verdad: la hoja trae el vehículo cada pocos grados y aquí se acomoda lo que falta, para que nunca brinque de un cuadro a otro. Lo usan renta.vida.js y maniobra.vida.js
const carga = (u) => new Promise((si, no) => { const i = new Image(); i.onload = () => si(i); i.onerror = no; i.src = u; });
export function flota(V, nombre, H) {                                                                  // H: { pieza: { g: [rumbos], p: [cabeceos], medio: [largo, alto, ancho] } }
  const img = document.querySelector(`.lamina img[src*="${nombre}.webp"], .lamina img[srcset*="${nombre}"], .lamina img[src*="${nombre}-m.webp"]`), src = img.currentSrc, q = src.includes("?") ? "?" + src.split("?")[1] : "", base = src.split("?")[0].replace(/\.webp$/, ""), A = V.J.A, c = document.createElement("canvas"), x = c.getContext("2d"), s = document.createElement("canvas"), y = s.getContext("2d"), P = {}, R = {}; c.className = "lamina__vida"; c.setAttribute("aria-hidden", "true"); img.after(c); let k = 1, listo = false, cola = [];
  const mide = () => { const d = Math.min(2, devicePixelRatio || 1); k = img.clientWidth * d / V.J.w; c.width = s.width = Math.round(img.clientWidth * d); c.height = s.height = Math.round(img.clientHeight * d); }; mide(); new ResizeObserver(mide).observe(img);
  Promise.all([...Object.keys(H).map(async (n) => { P[n] = await carga(`${base}-${n}.webp${q}`); }), ...Object.entries(V.J.rutas).filter(([, r]) => r).map(async ([n]) => { R[n] = await carga(`${base}-r-${n}.webp${q}`); })]).then(() => { listo = true; });
  const ejes = (g, p, [l, z, a]) => { const e = [[-Math.sin(g) * Math.cos(p) * l, Math.cos(g) * Math.cos(p) * l, Math.sin(p) * l], [0, 0, z], [Math.cos(g) * a, Math.sin(g) * a, 0]]; return e.map(([u, v, w]) => [A[0] * u + A[1] * v + A[2] * w, A[4] * u + A[5] * v + A[6] * w]); }, VT = 2 * Math.PI, corto = (d) => d - VT * Math.round(d / VT);
  return {
    get listo() { return listo; },
    pon(n, o) { cola.push([n, o, o.hondo ?? V.J.F[0] * o.x + V.J.F[1] * o.y]); },
    pinta() {
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); if (!listo) { cola = []; return; } cola.sort((a, b) => b[2] - a[2]);
      for (const [n, o] of cola) { const h = H[n], m = V.J.moviles[n], a = o.alfa ?? 1; if (a <= 0) continue; const [X, Y] = V.lugar(o.x, o.y, o.z || 0); if (X < -260 || X > V.J.w + 260 || Y < -260 || Y > V.J.h + 260) continue; let f = 0, mejor = 1e9; h.g.forEach((g, i) => { const d = Math.abs(corto(o.g - g)) + 3 * Math.abs((o.p || 0) - (h.p?.[i] || 0)); if (d < mejor) { mejor = d; f = i; } });
        // el ajuste que mejor lleva los ejes del cuadro a los del vehículo
        const E = ejes(h.g[f], h.p?.[f] || 0, h.medio), D = ejes(o.g, o.p || 0, h.medio); let a11 = 0, a12 = 0, a22 = 0, b11 = 0, b12 = 0, b21 = 0, b22 = 0; E.forEach(([u, v], i) => { const [r, t] = D[i]; a11 += u * u; a12 += u * v; a22 += v * v; b11 += r * u; b12 += r * v; b21 += t * u; b22 += t * v; }); const d = a11 * a22 - a12 * a12, t = d > 1e-6 ? [(b11 * a22 - b12 * a12) / d, (b12 * a11 - b11 * a12) / d, (b21 * a22 - b22 * a12) / d, (b22 * a11 - b21 * a12) / d] : [1, 0, 0, 1];
        const r = o.ruta && R[o.ruta], L = r ? y : x; if (r) { y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = "source-over"; y.clearRect(0, 0, s.width, s.height); } else L.globalAlpha = a; L.setTransform(t[0] * k, t[2] * k, t[1] * k, t[3] * k, X * k, Y * k); const w = m.w * V.J.dpr, hh = m.h * V.J.dpr; L.drawImage(P[n], (f % m.cols) * w, Math.floor(f / m.cols) * hh, w, hh, -m.ax, -m.ay, m.w, m.h);
        if (r) { const e = V.J.rutas[o.ruta]; y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = "destination-out"; y.drawImage(r, e[0] * k, e[1] * k, e[2] * k, e[3] * k); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = a; x.drawImage(s, 0, 0); } }
      x.globalAlpha = 1; cola = [];
    },
  };
}
