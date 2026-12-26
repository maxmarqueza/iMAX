// Motor de las escenas de los cuatro servicios.
// Cada escena es un «mundo» de 1600×1300 unidades visto por una cámara. Todo se calcula a partir del tiempo t (ms desde que empezó),
// así que se puede volver a empezar, detener o saltar al final sin que nada quede a medias.
import { acota, mezcla, bezier, curva, cuadro, quieto } from "../../../comun/guion/utiles.js";

export { acota, mezcla, curva };
export const C = { camara: bezier(.65, 0, .35, 1), cursor: bezier(.55, 0, .25, 1), abre: bezier(.3, 0, .1, 1), sale: bezier(.16, 1, .3, 1), ui: bezier(.2, 0, 0, 1), recta: x => x };
export const P = (t, desde, dura = 350, c = C.ui) => c(acota((t - desde) / dura));                   // avance de 0 a 1
export const pulso = (t, desde, dura) => { const x = (t - desde) / dura; return x <= 0 || x >= 1 ? 0 : Math.sin(x * Math.PI); };

// solo escribe cuando cambió: así el navegador no trabaja de más
export const pon = (e, k, v) => { const m = e._sv ??= {}; if (m[k] === v) return; m[k] = v; if (k[0] === "-") e.style.setProperty(k, v); else e.style[k] = v; };
export const atr = (e, k, v) => { const m = e._svA ??= {}; if (m[k] === v) return; m[k] = v; e.setAttribute(k, v); };
export const dice = (e, v) => { if (e._svT === v) return; e._svT = v; e.textContent = v; };
export const clase = (e, k, si) => { const m = e._svC ??= {}; si = !!si; if (m[k] === si) return; m[k] = si; e.classList.toggle(k, si); };
export const ver = (e, o, y = 0) => { o = Math.round(o * 1000) / 1000; pon(e, "opacity", o); pon(e, "visibility", o > 0 ? "visible" : "hidden"); if (y !== false) pon(e, "translate", y ? `0 ${y.toFixed(2)}px` : "none"); };
export const nodo = (html, donde) => { const t = document.createElement("template"); t.innerHTML = html.trim(); const n = t.content.firstElementChild; donde?.append(n); return n; };
export const miles = n => Math.round(n).toLocaleString("es-MX");

export const PALOMITA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 12.4l4 4 8-8.6" pathLength="1"/></svg>';
// texto que se escribe letra por letra: nace azul claro y se asienta en tinta
export function escrito(el, texto) {
  el.textContent = ""; const L = []; for (const w of texto.split(/(\s+)/)) { if (/^\s+$/.test(w)) { el.append(w.includes("\n") ? document.createElement("br") : " "); continue; } const p = document.createElement("span"); p.style.whiteSpace = "nowrap"; for (const c of w) { const l = document.createElement("i"); l.textContent = c; p.append(l); L.push(l); } el.append(p); }
  const A = [143, 192, 238], B = [2, 109, 204], T = [11, 18, 32]; let puesto = -1;
  return (t, desde, dura) => { const x = Math.round(t - desde); if (x === puesto || (x > dura + 900 && puesto > dura + 900) || (x < 0 && puesto < 0 && puesto !== -1)) return L; puesto = x; L.forEach((l, i) => { const u = (x - dura * i / L.length) / 620, c = u < .45 ? A.map((v, k) => mezcla(v, B[k], acota(u / .45))) : B.map((v, k) => mezcla(v, T[k], acota((u - .45) / .55))); pon(l, "opacity", acota(u * 5).toFixed(2)); pon(l, "color", `rgb(${c.map(Math.round)})`); }); return L; };
}

const FLECHA = '<svg viewBox="0 0 46 46"><path d="M9 7.5l28.5 13.2-12 3.9a3 3 0 0 0-1.9 1.9l-3.9 12z" fill="var(--acento)" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/></svg>';
export const barra = (titulo, cierra = true) => `<div class="sv-barra"><span class="sv-puntos">${cierra ? '<button class="sv-x" type="button" aria-label="Cerrar la ventana y ver cómo es hacerlo por tu cuenta"></button>' : "<i></i>"}<i></i><i></i></span><span class="sv-nombre">${titulo}</span></div>`;

// de una lista de encuadres [t, acercamiento, x, y, dura, curva] a la posición en cualquier momento
function recorrido(L, W, H, base) {
  const en = ([, z, x, y]) => { const k = W / base * z; return [k, W / 2 - x * k, H / 2 - y * k]; }, S = []; const valor = t => { let v = en(L[0]); for (const s of S) { if (t < s.t) break; const p = s.c(acota((t - s.t) / s.d)); v = p >= 1 ? s.b : s.a.map((q, i) => mezcla(q, s.b[i], p)); } return v; };
  for (const q of L.slice(1)) S.push({ t: q[0], d: q[4] ?? 1300, c: q[5] ?? C.camara, a: valor(q[0]), b: en(q) });
  return valor;
}

/* pelicula(escena, guion)
   guion = { fin, otra, cubre (cuánto puede acercarse de más si la tarjeta es más alta que 16:9), camara: [[t, z, x, y, dura]…], cursor: [[t, x, y, dura]…], cursorVe: [[entra, sale]…], cursorTam: tamaño o [[desde, tamaño]…], toques: [t…], alta: { …lo mismo para 4:5 }, arma(mundo, alta) → pinta(t, vida) } */
export function pelicula(escena, guion) {
  const peli = nodo('<div class="sv-peli"><div class="sv-mundo"></div><button class="sv-otra" type="button" aria-label="Ver la escena de nuevo" tabindex="-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 9.2A8 8 0 1 1 4 12"/><path d="M4.2 4.6v4.8H9"/></svg></button></div>', escena), mundo = peli.firstElementChild, otra = peli.lastElementChild;
  let W = 0, H = 0, alta = null, g = guion, cam, pinta, cur, t = 0, corre = false, suelta, ido = 0, puesta = false;
  const mide = () => {
    const w = escena.offsetWidth, h = escena.offsetHeight; if (!w || !h) return false; const a = h > w; if (w === W && h === H && a === alta) return true; W = w; H = h;
    if (a !== alta) { alta = a; g = a && guion.alta ? { ...guion, ...guion.alta } : guion; mundo.replaceChildren(); pinta = guion.arma(mundo, a); cur = nodo(`<i class="sv-cur" aria-hidden="true">${FLECHA}</i>`, mundo); }
    cam = recorrido(g.camara, W, H, alta ? 560 : 1280 / Math.min(g.cubre || 1, Math.max(1, H / W / .5625))); return true;
  };
  const cuadroEn = x => {
    const v = cam(Math.min(x, g.fin + 1500)); pon(mundo, "transform", `translate(${v[1].toFixed(2)}px,${v[2].toFixed(2)}px) scale(${v[0].toFixed(4)})`);
    pinta(Math.min(x, g.fin), Math.max(0, x - g.fin));
    if (g.cursor) { const L = g.cursor; let a = L[0].slice(1, 3); for (const q of L.slice(1)) { if (x < q[0]) break; const p = P(x, q[0], q[3] ?? 420, C.cursor); a = [mezcla(a[0], q[1], p), mezcla(a[1], q[2], p)]; } ver(cur, g.cursorVe.reduce((m, [e, s]) => Math.max(m, P(x, e, 250) * (1 - P(x, s, 250))), 0), false); pon(cur, "left", a[0].toFixed(1) + "px"); pon(cur, "top", a[1].toFixed(1) + "px"); const tam = Array.isArray(g.cursorTam) ? g.cursorTam.reduce((m, [q, s]) => x >= q ? s : m, 1) : g.cursorTam || 1; pon(cur, "scale", (tam * (1 - .16 * (g.toques || []).reduce((m, q) => Math.max(m, pulso(x, q - 90, 260)), 0))).toFixed(3)); }
    const fin = x >= (g.otra ?? g.fin); clase(peli, "fin", fin); if (otra.tabIndex !== (fin ? 0 : -1)) otra.tabIndex = fin ? 0 : -1;
  };
  // la etiqueta «Imagen ilustrativa» se apaga mientras una ventana la pisa, para que no se vea cortada
  const sello = escena.querySelector(".ilustrativa"), pisa = () => { if (!sello) return; const a = sello.getBoundingClientRect(); clase(escena, "pisada", [...escena.querySelectorAll(".sv-peli.va .sv-ventana, .sv-solo.va .so-v")].some(v => { const b = v.getBoundingClientRect(); return b.left < a.right + 2 && b.right > a.left - 2 && b.top < a.bottom + 2 && b.bottom > a.top - 2; })); };
  let turno = 0; const anda = (_, dt) => { if (!corre) return false; if (++turno % 6 === 0) pisa(); t += Math.max(0, dt); cuadroEn(t); if (!g.vive && t > g.fin + 1500) { corre = false; return false; } };
  let suelto; peli.addEventListener("click", e => { if (!e.target.closest(".sv-x")) return; api.para(); peli.classList.remove("va"); import("./solo.js").then(m => { suelto ??= m.solo(escena, escena.dataset.escena, () => { api.empieza(); mundo.querySelector(".sv-x")?.focus({ preventScroll: true }); }); api.suelto = suelto; suelto.abre(); pisa(); }); });
  const api = {
    peli, mundo, get t() { return t; }, get corre() { return corre; }, get guion() { return g; },
    salta(x) { if (mide()) { t = x; cuadroEn(x); pisa(); } },                                                                // para revisar un momento exacto
    muestra() { if (!mide()) return; api.para(); suelto?.cierra(); if (quieto()) return api.termina(); t = 0; cuadroEn(0); peli.classList.add("seca", "ya", "va"); void peli.offsetWidth; peli.classList.remove("seca"); pisa(); puesta = true; },   // la ventana ya está, sin correr
    empieza() { if (!mide()) return; if (puesta && t === 0) { puesta = false; return api.sigue(); } api.para(); suelto?.cierra(); if (quieto()) return api.termina(); const n = ++ido; t = 0; cuadroEn(0); peli.classList.add("ya", "seca"); peli.classList.remove("va"); void peli.offsetWidth; peli.classList.remove("seca"); requestAnimationFrame(() => { if (n !== ido) return; peli.classList.add("va"); api.sigue(); }); },
    sigue() { if (corre || quieto() || !pinta) return; corre = true; suelta = cuadro(anda); },
    para() { ido++; puesta = corre = false; suelta?.(); },
    termina() { if (!mide()) return; api.para(); t = g.fin + 1500; cuadroEn(t); peli.classList.add("ya", "va"); pisa(); },
    esconde() { api.para(); suelto?.cierra(); peli.classList.remove("va"); },
    mide() { const antes = alta; suelto?.mide(); if (!mide()) return; if (antes !== null) { cuadroEn(t); pisa(); } },
    alRepetir(fn) { otra.addEventListener("click", fn); },
  };
  return api;
}

// ——— Trayectorias de un tráiler visto desde arriba ———
// Regresa n posiciones del perno rey con el rumbo de la caja y del tractor. Al frente la caja sigue al tractor; de reversa manda la caja
// y el último tramo (recta) va derecho, para que caja y tractor acaben alineados con su rampa.
export const L = 85;                                                                                                   // del perno a los ejes de la caja
const bez = (a, b, c, d) => t => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
const parejo = (f, n) => { const Q = [f(0)], S = [0]; for (let i = 1; i <= 400; i++) { const q = f(i / 400); S.push(S.at(-1) + Math.hypot(q[0] - Q.at(-1)[0], q[1] - Q.at(-1)[1])); Q.push(q); } const s = S.at(-1), R = []; for (let i = 0, k = 0; i <= n; i++) { const m = s * i / n; while (k < 399 && S[k + 1] < m) k++; const p = (m - S[k]) / (S[k + 1] - S[k] || 1); R.push([mezcla(Q[k][0], Q[k + 1][0], p), mezcla(Q[k][1], Q[k + 1][1], p)]); } return R; };
const lima = (A, r) => A.map((_, i) => { let x = 0, y = 0; for (let k = -r; k <= r; k++) { const a = A[acota(i + k, 0, A.length - 1)], w = 1 + Math.cos(k / (r + 1) * Math.PI); x += Math.cos(a) * w; y += Math.sin(a) * w; } return Math.atan2(y, x); });
export function alFrente(tramos, rumbo0, n = 90) {
  const K = []; for (const s of tramos) { const f = s.length === 2 ? t => [mezcla(s[0][0], s[1][0], t), mezcla(s[0][1], s[1][1], t)] : bez(...s), largo = s.length === 2 ? Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]) : 0; K.push(...parejo(f, Math.max(12, Math.round(n * (largo ? largo / 300 : .7)))).slice(K.length ? 1 : 0)); }
  let th = rumbo0; const R = []; for (let i = 0; i < K.length; i++) { const a = K[Math.max(0, i - 1)], b = K[Math.min(K.length - 1, i + 1)], f = Math.atan2(b[1] - a[1], b[0] - a[0]); if (i) { const d = Math.hypot(K[i][0] - K[i - 1][0], K[i][1] - K[i - 1][1]); for (let k = 0; k < 4; k++) th += Math.sin(f - th) * d / 4 / L; } R.push([K[i][0], K[i][1], th, f]); } return R;
}
export function deReversa(pose, puerta, n = 90, a = 74, b = 92, recta = 45) {
  const [kx, ky, th] = pose, r = [kx - L * Math.cos(th), ky - L * Math.sin(th)], fin = [puerta[0], puerta[1] + 21], alto = [fin[0], fin[1] + recta], vuelta = bez(r, [r[0] - a * Math.cos(th), r[1] - a * Math.sin(th)], [fin[0], fin[1] + b], alto), E = parejo(t => t < .8 ? vuelta(t / .8) : [fin[0], mezcla(alto[1], fin[1], (t - .8) / .2)], n), T = E.map((_, i) => { const p = E[Math.max(0, i - 1)], q = E[Math.min(n, i + 1)]; return Math.atan2(p[1] - q[1], p[0] - q[0]); }); T[0] = th;
  const K = E.map((e, i) => [e[0] + L * Math.cos(T[i]), e[1] + L * Math.sin(T[i])]), F = K.map((_, i) => { const p = K[Math.max(0, i - 1)], q = K[Math.min(n, i + 1)]; return Math.atan2(p[1] - q[1], p[0] - q[0]); }); return K.map((k, i) => [k[0], k[1], T[i], F[i]]);
}
export function une(A, B) { const n = A.length, R = [...A, ...B], F = lima(R.map(q => q[3]), 9); return { P: R.map((q, i) => [q[0], q[1], q[2], F[i]]), corte: n - 1, total: R.length - 1 }; }
export const enRuta = (M, x) => { const i = Math.min(M.length - 2, Math.max(0, Math.floor(x))), p = acota(x - i), a = M[i], b = M[i + 1], g = (u, v) => u + Math.atan2(Math.sin(v - u), Math.cos(v - u)) * p; return [mezcla(a[0], b[0], p), mezcla(a[1], b[1], p), g(a[2], b[2]), g(a[3], b[3])]; };
const gr = r => (r * 180 / Math.PI).toFixed(2);
// Tráiler: caja de 113×18 y tractor de 46×17, con el origen en el perno rey. Punta hacia +x
export const TRAILER = (n = "") => `<g class="sv-tr ${n}"><g class="sv-tr-caja"><rect x="-106" y="-9" width="112" height="18" rx="1.6"/><path d="M-106-9v18M-100-9v18M-78-9v18M-56-9v18M-34-9v18M-12-9v18"/></g><g class="sv-tr-cab"><path class="sv-tr-ch" d="M-9-5h22v10h-22z"/><path class="sv-tr-c" d="M8-8.4h15.5q9.5 1.4 11.5 5v6.8q-2 3.6-11.5 5H8z"/><path class="sv-tr-v" d="M23.6-6.6q3.4.7 5.2 2v9.2q-1.8 1.3-5.2 2z"/><path class="sv-tr-e" d="M18-8.6v-2.6M18 8.6v2.6"/></g></g>`;
export const llevaTrailer = (g, [x, y, th, f]) => { atr(g, "transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`); atr(g.children[0], "transform", `rotate(${gr(th)})`); atr(g.children[1], "transform", `rotate(${gr(f)})`); };
