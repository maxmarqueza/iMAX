// Título, verbos, cursor y avisos. Los avisos nombran lo que se ve: una tarjeta, una línea y un ancla en la pieza
import { lim, mez, paso } from "../util.js";
const NS = "http://www.w3.org/2000/svg", el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; p?.append(e); return e; }, sv = (t, p, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
// p: pieza (m) · pm: la pieza que se señala en celular · c: esquina de la tarjeta en px de diseño · cm: en celular, fracción de la pantalla · al: la tarjeta va a la altura de su pieza · cel: sale en celular
// opción B: solo texto y una línea fina; los nombres van en columna a la derecha y suben y bajan con su capa
const CAPAS = {
  nada: [{ t: "Cubierta", s: "Con tragaluces", capa: 3, p: [71.6, 14.2, 11.9], c: [1322, 0], al: 1, cm: [.04, .5] }, { t: "Estructura", s: "Marcos de acero", capa: 2, p: [72, 13.8, 7], c: [1322, 0], al: 1, cm: [.04, .5] }, { t: "Nave", s: "Muros y oficinas", capa: 1, p: [72, 13.8, 7], c: [1322, 0], al: 1, cm: [.04, .5] }, { t: "Terreno", s: "Con andenes", capa: 0, p: [42, -8.5, 0], c: [1252, 806], cm: [.62, .93], cel: 1 }],
  rentar: [{ t: "Renta", s: "Nave lista para operar", capa: 0, p: [42, -8.5, 0], c: [1252, 806], cm: [.5, .93], cel: 1 }],
  comprar: [{ t: "Compra", s: "Terreno y nave", capa: 0, p: [42, -8.5, 0], c: [1252, 806], cm: [.6, .93], cel: 1 }],
  construir: [{ t: "Construcción", s: "Del terreno a la nave terminada", capa: 0, p: [42, -8.5, 0], c: [1206, 806], cm: [.4, .93], cel: 1 }, { t: "Estructura", s: "Marcos de acero", capa: 2, p: [72, 13.8, 7], c: [1322, 0], al: 1, cm: [.04, .5] }],
};
const AVISOS = __CAPAS__ ? CAPAS : {
  nada: [{ t: "Oficinas", s: "Integradas a la nave", p: [-1.6, 6, 6], c: [596, 566], cm: [.04, .74], cel: 1 }, { t: "Andenes", s: "Con rampa a nivel", p: [63.1, 13.5, 2.6], pm: [51, 0, 3], c: [1240, 486], cm: [.60, .738], cel: 1 }],
  rentar: [{ t: "Renta", s: "Nave lista para operar", p: [63.1, 13.5, 2.6], pm: [51, 0, 3], c: [1222, 486], cm: [.55, .738], cel: 1 }, { t: "Almacén", s: "Racks y pasillos de montacargas", p: [15.5, 40, 7.9], c: [664, 108], cm: [.04, .36] }],
  comprar: [{ t: "Compra", s: "Nave, patio y estacionamiento", p: [-14, -39.4, .4], pm: [15, -38.6, .4], c: [1172, 786], cm: [.44, .738], cel: 1 }],
  construir: [{ t: "Construcción", s: "Del terreno a la nave terminada", p: [10, 48, 12.6], pm: [48, 13.8, 12.2], c: [640, 112], cm: [.44, .738], cel: 1 }, { t: "Estructura", s: "Marcos de acero", p: [48, 13.8, 12.2], c: [1226, 486], cm: [.5, .8] }],
};
export function crearInterfaz(raiz, s, { poco = false, fijo = false } = {}) {
  const texto = raiz.querySelector(".pq__texto"), verbos = [...raiz.querySelectorAll("[data-verbo]")], est = { verbo: null, resta: 0, listo: false, t: 0, W: 0, H: 0, manda: 0 }, svg = sv("svg", raiz, { class: "pq__lineas", "aria-hidden": "true" }), fichas = [];
  for (const [verbo, l] of Object.entries(AVISOS)) l.forEach((a, i) => { const f = el("div", "pq__aviso", raiz); f.setAttribute("aria-hidden", "true"); el("b", "", f).textContent = a.t; el("span", "", f).textContent = a.s; const g = sv("g", svg); fichas.push({ verbo, a, i, f, g, halo: sv("path", g, { class: "halo" }), hilo: sv("path", g, { class: "hilo" }), aro: sv("circle", g, { class: "aro", r: 5 }), fin: sv("circle", g, { class: "fin", r: 3 }), v: 0, w: 0, h: 0, x: 0, y: 0 }); });
  function poner(v, seg = 12) { est.resta = seg; if (v === est.verbo) return; est.verbo = v; for (const b of verbos) { const a = b.dataset.verbo === v; b.classList.toggle("activo", a); b.setAttribute("aria-pressed", a); } s.con((e) => { e.verbo(v); if (poco) { for (let i = 0; i < 60; i++) e.cuadro(1 / 20, false); e.cuadro(1 / 60); pinta(1); } }); }
  let sobre = null; for (const b of verbos) { b.setAttribute("aria-pressed", "false"); b.addEventListener("click", () => { clearTimeout(b._t); poner(est.verbo === b.dataset.verbo && b._ya ? null : b.dataset.verbo, 16); b._ya = est.verbo === b.dataset.verbo; }); b.addEventListener("pointerenter", (e) => { if (e.pointerType !== "mouse") return; sobre = b; b._ya = est.verbo === b.dataset.verbo; b._t = setTimeout(() => { if (sobre === b) { poner(b.dataset.verbo, 1e9); b._ya = false; } }, 90); }); b.addEventListener("pointerleave", (e) => { clearTimeout(b._t); if (sobre === b) sobre = null; if (e.pointerType === "mouse" && est.verbo === b.dataset.verbo) est.resta = 3.2; }); b.addEventListener("focus", () => { if (b.matches(":focus-visible")) poner(b.dataset.verbo, 12); }); }

  // ---- cursor y dedo sobre la toma
  const L = s.lienzo, pos = (e) => { const r = L.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }; let ant = 0, baja = null;
  if (!poco) {
    raiz.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" && !baja) return; const dentro = !e.target.closest?.("a, button"), [x, y] = pos(e); s.con((q) => { if (dentro) { q.apunta(x, y, e.timeStamp - ant); L.style.cursor = q.E.sobre ? "pointer" : ""; } else q.suelta(); }); ant = e.timeStamp; }, { passive: true });
    raiz.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") s.con((q) => q.suelta()); });
    L.addEventListener("pointerdown", (e) => { baja = { x: e.clientX, y: e.clientY, t: e.timeStamp }; ant = e.timeStamp; const [x, y] = pos(e); if (e.pointerType !== "mouse") s.con((q) => { q.suelta(); q.apunta(x, y); }); });
    addEventListener("pointerup", (e) => { if (!baja) return; const b = baja; baja = null; const corto = Math.hypot(e.clientX - b.x, e.clientY - b.y) < 10 && e.timeStamp - b.t < 500; if (corto) { const [x, y] = pos(e); s.con((q) => { const p = q.onda(x, y); if (e.pointerType !== "mouse") q.suelta(3.2); if (q.clic) { if (!q.clic()) poner(null); } else if (q.E.sobre === "nave") poner(est.verbo === "rentar" ? null : "rentar", 16); else if (p[1] < 12 && p[1] > -36 && p[0] > -10 && p[0] < 84) q.trafico.llama(); }); } else if (e.pointerType !== "mouse") s.con((q) => q.suelta(1.2)); });
    addEventListener("pointercancel", () => { baja = null; s.con((q) => q.suelta(.6)); });
  }

  // ---- avisos
  const o = {}, cel = () => s.esc.V.alto;
  function mide() { const e = s.esc; if (!e) return; est.W = e.medir.W; est.H = e.medir.H; for (const k of fichas) { k.w = k.f.offsetWidth; k.h = k.f.offsetHeight; } }
  function pinta(dt) {
    if (!est.listo || !s.esc) return; const V = s.esc.V, { W, H } = est, c = cel(), va = est.verbo || "nada";
    for (const k of fichas) {
      const ver = k.verbo === va && !s.esc.junta?.() && !(!c && k.a.al && V.x0 + W / V.s < k.a.c[0] + 116 / V.s) && (!c || k.a.cel) && (poco || est.t > (k.verbo === "nada" ? 1.9 : 0) + k.i * .14) && !(c && H < 620 && k.i); const se = s.esc.senala ? s.esc.senala() : -1; k.o = (k.o ?? 1) + ((se < 0 || se === k.a.capa ? 1 : .3) - (k.o ?? 1)) * Math.min(1, dt * 9); k.v = poco ? +ver : lim(k.v + (ver ? dt / .55 : -dt / .22)); const op = paso(.45, 1, k.v); if (k.v <= 0) { if (k.on) { k.on = 0; k.f.style.opacity = 0; k.g.style.opacity = 0; } continue; } k.on = 1;
      const a = V.ver(s.esc.ancla?.(k.a) || (c && k.a.pm) || k.a.p, o), ax = a.x, ay = a.y; let x, y; if (c) { x = lim(k.a.cm[0] * W, 14, W - k.w - 14); y = lim(k.a.al ? ay - k.h * .5 : k.a.cm[1] * H, 0, H - k.h - 14); } else { x = lim((k.a.c[0] - V.x0) * V.s, 20, W - k.w - (__CAPAS__ ? 8 : 24)); y = lim(k.a.al ? ay - k.h * .5 : (k.a.c[1] - V.y0) * V.s, 92, H - k.h - 22); }
      if (__CAPAS__ && !k.a.al) x = lim(ax, 14, W - k.w - 8);
      if (x !== k.x || y !== k.y || ax !== k.ax || ay !== k.ay) { k.x = x; k.y = y; k.ax = ax; k.ay = ay; k.f.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; const lado = ay > y - 40 && ay < y + k.h + 40 && (ax > x + k.w || ax < x), arriba = ay < y, by = lado ? lim(ay, y + 14, y + k.h - 14) : arriba ? y : y + k.h, bx = lado ? (ax < x ? x : x + k.w) : lim(ax, x + (__CAPAS__ ? .5 : 18), x + k.w - 18), q = lado ? Math.min(Math.abs(by - ay), Math.abs(bx - ax)) * Math.sign(bx - ax) : 0, d = `M${ax.toFixed(1)} ${ay.toFixed(1)}L${lado ? `${(ax + q).toFixed(1)} ${by.toFixed(1)}` : `${bx.toFixed(1)} ${(arriba ? Math.min(by, ay + Math.abs(bx - ax)) : Math.max(by, ay - Math.abs(bx - ax))).toFixed(1)}`}L${bx.toFixed(1)} ${by.toFixed(1)}`; k.halo.setAttribute("d", d); k.hilo.setAttribute("d", d); for (const q of [k.aro, k.fin]) { q.setAttribute("cx", ax); q.setAttribute("cy", ay); } k.l = k.hilo.getTotalLength(); }
      k.f.style.opacity = op * k.o; k.g.style.opacity = lim(k.v * 3) * k.o; const v = lim(k.v * 1.7) * k.l; k.halo.style.strokeDasharray = `${v} ${k.l + 9}`; k.hilo.style.strokeDasharray = `${v} ${k.l + 9}`; const u = (est.t * .55 + k.i * .4) % 1; k.aro.setAttribute("r", 4 + 8 * u); k.aro.style.opacity = (1 - u) * .7;
    }
  }
  return { est, poner, mide, pinta, textos() { const r = raiz.getBoundingClientRect(), l = []; for (const q of texto.children) { const g = document.createRange(); g.selectNodeContents(q); for (const c of g.getClientRects()) if (c.width > 4) l.push([c.left - r.left, c.top - r.top, c.right - r.left, c.bottom - r.top]); } return l; }, lista() { est.listo = true; mide(); }, reloj(dt) { if (!est.listo) return; est.t += dt; if (est.verbo && !sobre) { est.resta -= dt; if (est.resta <= 0) poner(null); } } };
}
