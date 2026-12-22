// Textos, control de avance y avisos. Los avisos se escriben solos, encierran la pieza de la que hablan y un dato recorre la línea que los une.
import gsap from "gsap";
import { press, animate } from "motion";
import { lim } from "../util.js";

const ORDEN = ["rentar", "comprar", "construir", null], DURA = { rentar: 11, comprar: 7.5, construir: 11.5, null: 9 }, NS = "http://www.w3.org/2000/svg";
// signos de 9 × 7 puntos
const IC = {
  nave: ["....#....", "..#####..", "#########", "#.......#", "#.##.##.#", "#.##.##.#", "#.##.##.#"], camion: [".........", "######...", "######.##", "######.##", "#########", ".##...##.", ".##...##."], lote: ["###...###", "#.......#", ".........", "....#....", ".........", "#.......#", "###...###"],
  obra: ["#########", ".#..#....", ".#..#....", ".#.###...", ".#.......", ".#.......", "###......"], capas: ["#########", ".........", "#########", ".........", "#########", ".........", "#########"], acceso: ["......###", "...###...", "####.....", "###......", "#.#......", "###......", "###......"], oficina: ["#########", "#.#.#.#.#", "#########", "#.#.#.#.#", "#########", "#.#...#.#", "###...###"],
};
const signo = (k) => IC[k].map((f, y) => [...f].map((c, x) => (c === "#" ? `<circle cx="${x * 2.4 + 1.2}" cy="${y * 2.4 + 1.2}" r="1"/>` : "")).join("")).join("");
const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; p?.append(e); return e; }, sv = (t, p, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };

export function crearInterfaz(raiz, s, { poco = false, fijo = false } = {}) {
  const texto = raiz.querySelector(".trama__texto"), h = texto.querySelector("h1, h2"), p = texto.querySelector("p"), verbos = [...raiz.querySelectorAll("[data-verbo]")], barra = raiz.querySelector(".trama__obra"), ran = barra.querySelector("input"), sal = barra.querySelector("output");
  const est = { verbo: null, i: -1, resta: 9, listo: false, sobre: null, mano: 0 };
  if (!poco && !fijo && performance.now() < 2500) gsap.fromTo([h, p], { "--r": 0.05 }, { "--r": 1.5, duration: 1.0, stagger: 0.16, ease: "power1.inOut", onComplete: () => { h.classList.add("llena"); p.classList.add("llena"); } }); else { h.classList.add("llena"); p.classList.add("llena"); }

  function poner(v) { if (v === est.verbo) return; est.verbo = v; for (const b of verbos) { const a = b.dataset.verbo === v; b.classList.toggle("activo", a); b.setAttribute("aria-pressed", a); } s.con((e) => (poco ? e.quieta(v) : e.verbo(v))); if (poco) pinta(0); }
  const mandar = (v, seg) => { est.i = ORDEN.indexOf(v); est.resta = seg; if (est.mano) { est.mano = 0; s.con((e) => e.soltar()); } poner(v); };
  for (const b of verbos) {
    b.addEventListener("click", () => mandar(b.dataset.verbo, 13)); b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { est.sobre = b; clearTimeout(b._t); b._t = setTimeout(() => est.sobre === b && mandar(b.dataset.verbo, 11), 110); } }); b.addEventListener("pointerleave", () => { if (est.sobre === b) est.sobre = null; });
    if (!poco) press(b, () => { animate(b, { scale: 0.97 }, { type: "spring", stiffness: 700, damping: 30 }); return () => animate(b, { scale: 1 }, { type: "spring", stiffness: 420, damping: 18 }); });
  }

  // --- control: del terreno a la obra terminada
  const etapa = (x) => { const l = s.esc?.etapas; if (!l) return ""; let r = l[0][1]; for (const [a, n] of l) if (x >= a) r = n; return r; };
  const pintaBarra = (x) => { barra.style.setProperty("--h", x); const t = etapa(x); if (sal.textContent !== t) { sal.textContent = t; ran.setAttribute("aria-valuetext", t); } };
  ran.addEventListener("input", () => { const x = +ran.value; if (poco) { s.con((e) => { e.E.obra = x; e.cuadro(0.016, 44); }); pintaBarra(x); return; } if (est.verbo) { est.i = -1; poner(null); } est.mano = 1; est.resta = 7; s.con((e) => e.llevar(x)); });
  ran.addEventListener("pointerdown", () => { est.agarre = 1; }); addEventListener("pointerup", () => { est.agarre = 0; });

  // --- avisos
  const svg = sv("svg", raiz, { class: "trama__lineas", "aria-hidden": "true" }), fichas = [0, 1].map((l) => {
    const f = el("div", "trama__aviso", raiz); f.setAttribute("aria-hidden", "true"); const i = sv("svg", f, { viewBox: "0 0 21.6 16.8" }), q = el("p", "", f), g = sv("g", svg);
    return { l, f, i, b: el("b", "", q), t: el("span", "", q), g, halo: sv("path", g, { class: "halo" }), esq: sv("path", g, { class: "esq" }), hilo: sv("path", g, { class: "hilo" }), fin: sv("circle", g, { r: 4 }), dato: sv("circle", g, { r: 3.2, class: "dato" }), id: null, v: 0, tt: 0, w: 0, h: 0 };
  }), o = {};
  function pinta(dt) {
    const lista = s.esc.avisos(), M = s.esc.M, W = M.W, H = M.H, alto = W < 861 && H > W;
    for (const k of fichas) {
      const a = lista.find((q) => q.l === k.l && !(alto && q.l === 1 && lista.length > 1 && H < 700)), sigue = a && a.id === k.id; k.v = poco ? (a ? 1 : 0) : lim(k.v + (sigue ? dt / 0.4 : -dt / 0.18)); if (!sigue && (k.v <= 0 || poco)) { k.id = a ? a.id : null; if (a) { k.a = a; k.tt = 0; k.i.innerHTML = signo(a.ic); k.f.classList.toggle("lleno", !!a.lleno); k.b.textContent = a.t; k.t.textContent = a.s; k.w = k.f.offsetWidth; k.h = k.f.offsetHeight; k.f.style.width = k.w + "px"; k.f.style.width = ""; } }
      if (sigue) k.a = a; const vis = k.v > 0 && k.a && k.id; k.f.style.opacity = vis ? k.v : 0; k.g.style.opacity = vis ? k.v : 0; if (!vis) continue; k.tt += dt;
      // el aviso queda fijo de un lado de la escena y la línea sigue a la pieza
      const t = texto.getBoundingClientRect(), r = raiz.getBoundingClientRect(), pt = M.ver(k.a.p, o), ax = pt.x, ay = pt.y; let x, y;
      if (alto) { x = k.l ? W - k.w - 14 : 14; y = k.l ? H - k.h - 118 : Math.max(t.bottom - r.top + 16, H * 0.475); } else if (k.l) { x = Math.min(W - k.w - W * 0.028, ax + W * 0.05); y = lim(ay - H * 0.10, 96, H - 150); } else { x = Math.max(W * 0.415 - k.w * 0.3, ax - k.w - W * (k.a.arriba ? 0.03 : 0.075)); y = lim(ay - H * (k.a.arriba ? 0.15 : 0.05), 96, H - 150); const c = t.right - r.left + 18; if (y < t.bottom - r.top + 8 && y + k.h > t.top - r.top) x = Math.max(x, c); }
      if (k.x === undefined || k.tt < dt * 1.5) { k.x = x; k.y = y; } else { const e = 1 - Math.exp(-dt * 5); k.x += (x - k.x) * e; k.y += (y - k.y) * e; } x = k.x; y = k.y; k.f.style.transform = `translate3d(${x.toFixed(1)}px,${(y + (1 - k.v) * 8).toFixed(1)}px,0)`;
      const cx = x + k.w / 2, cy = y + k.h / 2, porLado = ax < x - 12 || ax > x + k.w + 12, x0 = porLado ? (ax > cx ? x + k.w : x) : lim(ax, x + 14, x + k.w - 14), y0 = porLado ? cy : ay > cy ? y + k.h : y, xm = (x0 + ax) / 2, d = porLado ? [[x0, y0], [xm, y0], [xm, ay], [ax, ay]] : [[x0, y0], [x0, ay], [ax, ay]], P = "M" + d.map((q) => q.map((n) => n.toFixed(1)).join(" ")).join("L");
      k.halo.setAttribute("d", P); k.hilo.setAttribute("d", P); k.fin.setAttribute("cx", ax); k.fin.setAttribute("cy", ay); let L = 0; const tr = d.slice(1).map((q, i) => { const l = Math.hypot(q[0] - d[i][0], q[1] - d[i][1]); L += l; return l; }); let u = ((k.tt * 0.55) % 1) * L, i = 0; while (i < tr.length - 1 && u > tr[i]) u -= tr[i++]; const w = tr[i] ? u / tr[i] : 0; k.dato.setAttribute("cx", d[i][0] + (d[i + 1][0] - d[i][0]) * w); k.dato.setAttribute("cy", d[i][1] + (d[i + 1][1] - d[i][1]) * w);
      if (k.a.m) { const c = k.a.m.map((q) => { const z = M.ver(q); return [z.x, z.y]; }), e = 0.16; k.esq.setAttribute("d", c.map((q, i) => { const n = c[(i + 1) % 4], b = c[(i + 3) % 4], m = (z) => [q[0] + (z[0] - q[0]) * e, q[1] + (z[1] - q[1]) * e].map((v) => v.toFixed(1)).join(" "); return `M${m(b)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}L${m(n)}`; }).join("")); } else k.esq.setAttribute("d", "");
      const n = poco ? 99 : Math.floor(k.tt * 34); if (k.n !== n || k.tt < 0.05) { k.n = n; const c = (e, tx, m) => { const v = tx.slice(0, Math.max(0, m)); if (e.firstChild?.data !== v) { e.innerHTML = ""; e.append(v); const r = el("i", "", e); r.textContent = tx.slice(v.length); } }; c(k.b, k.a.t, n); c(k.t, k.a.s, n - 5); }
    }
  }

  // --- toques sobre la escena
  const enlace = (e) => e.target.closest?.("a, button, .trama__obra"); let abajo = null; const lugar = (e) => { const r = raiz.getBoundingClientRect(); return [lim((e.clientX - r.left) / r.width) * 2 - 1, 1 - lim((e.clientY - r.top) / r.height) * 2]; }, mover = (e, dentro = 1) => { const [x, y] = lugar(e); if (s.esc) { const P = s.esc.P; P.x = x; P.y = y; P.dentro = dentro; } };
  if (!poco) {
    raiz.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || abajo) mover(e, enlace(e) ? 0 : 1); }, { passive: true }); raiz.addEventListener("pointerdown", (e) => { if (enlace(e) || (e.pointerType === "mouse" && e.button)) return; abajo = { t: performance.now(), x: e.clientX, y: e.clientY }; mover(e); s.con((q) => q.presiona(true)); });
    const soltar = (e, cancela) => { if (!abajo) return; const corto = performance.now() - abajo.t < 260 && Math.hypot(e.clientX - abajo.x, e.clientY - abajo.y) < 14; abajo = null; if (!cancela) mover(e); s.con((q) => { q.presiona(false); if (corto && !cancela) q.toque(); }); if (e.pointerType !== "mouse" && s.esc) setTimeout(() => { if (!abajo) s.esc.P.dentro = 0; }, 60); };
    addEventListener("pointerup", (e) => soltar(e, false)); addEventListener("pointercancel", (e) => soltar(e, true)); raiz.addEventListener("pointerleave", () => { if (s.esc && !abajo) s.esc.P.dentro = 0; }); raiz.addEventListener("contextmenu", (e) => { if (abajo && !enlace(e)) e.preventDefault(); });
  }

  return {
    est, poner, mandar, pinta: (dt) => { pinta(dt); const x = s.esc.valor(); if (!est.agarre && !(poco && est.mano)) { ran.value = x; } pintaBarra(x); },
    // la trama se retira de los textos: aquí se mide dónde están
    limite() { const r = raiz.getBoundingClientRect(), c = (e, a = 0) => { const b = e.getBoundingClientRect(); return [(b.left + b.right) / 2 - r.left, (b.top + b.bottom) / 2 - r.top, b.width / 2 + a, b.height / 2 + a]; }, rg = document.createRange(); rg.selectNodeContents(h); const l = [c(rg), c(p), c(barra)]; s.con((e) => e.textos?.(l)); return l; },
    lista() { est.listo = true; est.resta = 10; },
    reloj(dt) { if (!est.listo || fijo || est.sobre || abajo || est.agarre) return; est.resta -= dt; if (est.resta > 0) return; if (est.mano) { est.mano = 0; s.con((e) => { e.soltar(); if (e.E.obra < 1) e.E.meta = { a: 1, seg: 3 }; }); est.resta = 6; return; } est.i = (est.i + 1) % ORDEN.length; const v = ORDEN[est.i]; est.resta = DURA[v]; poner(v); if (v === null) s.con((e) => e.descanso()); },
  };
}
