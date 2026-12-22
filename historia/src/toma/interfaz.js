// Título, línea de obra, avisos sobre la nave y manejo del cursor o el dedo
import { ETAPAS } from "./escena.js";
import { lim, paso } from "../util.js";

const NS = "http://www.w3.org/2000/svg", el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; p?.append(e); return e; }, sv = (t, p, a = {}) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
// textos que ya usa el sitio
const FRASE = {
  rentar: ["Naves terminadas dentro de nuestros parques, listas para operar.", "Cotizar una renta", "Rentar una nave"], comprar: ["Naves y lotes industriales para patrimonio propio o inversión.", "Cotizar una compra", "Comprar una nave"], construir: ["Proyecto y obra de tu nave, en tu terreno o en el nuestro.", "Cotizar una obra", "Construir una nave a la medida"],
};
const DICE = ["El proyecto de la nave, dibujado sobre el lote.", "Despalme, cortes y rellenos compactados por capas.", "Se cuelan las zapatas, la losa y el patio de maniobras.", "Las columnas de acero reciben las armaduras.", "Se montan los muros, los largueros y la lámina.", "La nave lista para trabajar."];
// zonas de la nave: caja en el piso, punto que señala el aviso y altura a la que flota
const ZONAS = {
  manufactura: { t: "Manufactura", s: "Líneas y celdas de producción", caja: [.6, 17.9, 24.2, 41.6], p: [12, 31, 1.2], pc: [18, 22, 1.2], alto: 14, dentro: 1 }, almacen: { t: "Almacén", s: "Racks y pasillos de montacargas", caja: [25.2, 17.9, 48.4, 41.6], p: [36.5, 27, 6.6], pc: [40.5, 27, 6.6], alto: 15, dentro: 1 }, embarques: { t: "Embarques", s: "Surtido, empaque y andenes", caja: [49.4, 17.9, 71.4, 41.6], p: [60, 24, 1.6], pc: [54, 20, 1.6], alto: 14, dentro: 1 },
  oficinas: { t: "Oficinas", s: "Recepción y área de trabajo", caja: [.3, -2.0, 11.8, 13.4], p: [4.5, -2.2, 7.6], alto: 9 }, andenes: { t: "Andenes con rampa", s: "La caja queda al ras del piso", clic: "Clic para mover un tráiler", caja: [12.3, -3.2, 71.8, 13.2], p: [40.5, -.2, 5.6], pc: [27.1, -.2, 5.6], alto: 9.5 }, patio: { t: "Patio de maniobras", s: "Espacio para girar y acomodar", caja: [12.6, -33, 71, -4.2], p: [30, -14, 0], pc: [17, -13, 0], alto: 7 }, estacionamiento: { t: "Estacionamiento", s: "Acceso separado de los tráileres", caja: [-31.6, -7, -10.6, 41], p: [-20, 14, 1.4], alto: 8 },
};
const LISTA = { rentar: ["oficinas", "manufactura", "almacen", "embarques"], comprar: ["estacionamiento", "oficinas", "andenes", "patio"], construir: [], null: [] };
const SOL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.6"/><path d="M12 2.4v2.8M12 18.8v2.8M2.4 12h2.8M18.8 12h2.8M5.2 5.2l2 2M16.8 16.8l2 2M18.8 5.2l-2 2M7.2 16.8l-2 2"/></svg>', LUNA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 14.6A8.2 8.2 0 0 1 9.4 4.4a8.2 8.2 0 1 0 10.2 10.2Z"/></svg>';

export function crearInterfaz(raiz, s, { poco = false, fijo = false, chico = false } = {}) {
  const texto = raiz.querySelector(".toma__texto"), p = texto.querySelector("p"), frase0 = p.textContent, verbos = [...raiz.querySelectorAll("[data-verbo]")], obra = raiz.querySelector(".toma__obra"), ran = obra.querySelector("input"), lista = obra.querySelector("ol"), dice = obra.querySelector("output"), noche = raiz.querySelector(".toma__luz"), capa = raiz.querySelector(".toma__avisos"), svg = sv("svg", capa, { "aria-hidden": "true" });
  const est = { verbo: null, etapa: -1, agarre: 0, resta: 0, listo: false, noche: false, sobre: null, uso: 0, techo: 0 }, cot = texto.querySelector(".toma__cotiza"), E = () => s.esc.E;

  // ---- etapas en la línea de obra
  const pasos = ETAPAS.map(([u, n], i) => { const li = el("li", "", lista), b = el("button", "", li); b.type = "button"; b.textContent = n; li.style.setProperty("--x", u); b.addEventListener("click", () => ir(i)); return li; });
  function ir(i) { if (!s.esc) return; toco(); marca("construir", true); s.esc.abre(false); E().loteMeta = 0; if (poco) { s.esc.pon(ETAPAS[i][0]); s.esc.cuadro(.016); s.esc.cuadro(.016); pinta(0); return; } s.esc.viaja(ETAPAS[i][0], 5.2); est.resta = i < 5 ? 9 : 0; }

  // ---- verbos: cada servicio mueve la nave a lo que ofrece
  function marca(v, quieto) {
    if (quieto && s.esc) E().correMeta = 0; if (v === est.verbo) return; est.verbo = v; raiz.dataset.verbo = v || ""; for (const b of verbos) { const a = b.dataset.verbo === v; b.classList.toggle("activo", a); b.setAttribute("aria-pressed", a); }
    const f = FRASE[v], pon = () => { p.textContent = f ? f[0] : frase0; if (f) { cot.textContent = f[1]; cot.dataset.interes = f[2]; } cot.hidden = !f; texto.classList.remove("cambia"); limite(); }; clearTimeout(est.cam); if (poco || fijo) pon(); else { texto.classList.add("cambia"); est.cam = setTimeout(pon, 190); }
    if (!quieto) for (const k of avisos) k.quiere = LISTA[v].includes(k.id) && !(chico && k.id === "estacionamiento"); if (s.esc) E().correMeta = chico && v === "comprar" ? .085 : 0;
  }
  function poner(v) { est.pista = false;
    if (!s.esc) return marca(v === est.verbo ? null : v);          // sin 3D: solo cambian el texto y el enlace
    const e = s.esc, q = E(); est.resta = 0; if (v === est.verbo && v !== "construir") v = null; marca(v); q.zona = null; q.loteMeta = v === "comprar" ? 1 : 0; q.acercaMeta = v === "rentar" ? .05 : 0;
    if (poco) { const f = v === "rentar"; e.pon(1); q.lote = q.loteMeta; q.abreMeta = q.abre = f ? 1 : 0; for (let i = 0; i < 90; i++) e.cuadro(.033, i === 89); pinta(0); return; }
    if (v === "construir") { e.abre(false); e.viaja(0, 1.5, { f: (x) => x * x * (3 - 2 * x), fin: () => { q.traza = .12; e.viaja(1, 8.6, { espera: .35 }); } }); } else { if (q.u < 1) e.viaja(1, 3.4); e.abre(v === "rentar", [4, -3]); }
  }
  const toco = () => { est.uso = 1; raiz.classList.add("toma--usada"); };
  for (const b of verbos) b.addEventListener("click", () => { toco(); poner(b.dataset.verbo); });

  // ---- control a mano
  ran.addEventListener("input", () => { if (!s.esc) return; toco(); const x = +ran.value; marca("construir", true); s.esc.abre(false); E().loteMeta = 0; if (poco) { s.esc.pon(x); s.esc.cuadro(.016); s.esc.cuadro(.016); pinta(0); return; } s.esc.lleva(x); est.resta = 8; });
  ran.addEventListener("pointerdown", () => { est.agarre = 1; obra.classList.add("agarrada"); }); addEventListener("pointerup", () => { est.agarre = 0; obra.classList.remove("agarrada"); });

  // ---- día y noche
  noche.innerHTML = `<i>${SOL}${LUNA}</i><span></span>`; const dia = noche.querySelector("span"), ponNoche = (n) => { est.noche = n; raiz.classList.toggle("toma--noche", n); noche.setAttribute("aria-pressed", n); const tc = document.querySelector('meta[name="theme-color"]'); if (tc) setTimeout(() => (tc.content = est.noche ? "#0b1526" : "#ffffff"), poco ? 0 : 1100); dia.textContent = n ? "Ver de día" : "Ver de noche"; if (s.esc) { E().nocheMeta = n ? 1 : 0; if (poco) { E().noche = n ? 1 : 0; s.esc.cuadro(.016); } } };
  noche.addEventListener("click", () => { toco(); ponNoche(!est.noche); }); ponNoche(false);

  // ---- avisos: una línea vertical sale del punto señalado y arriba va el texto
  const avisos = Object.entries(ZONAS).map(([id, z]) => nuevo(id, z)); avisos.push(nuevo("techo", { t: chico ? "Desliza el dedo sobre el techo" : "Pasa el cursor sobre el techo", s: "y mira cómo trabaja por dentro", p: [30, 14, 10.9], alto: 6, pista: 1 }));
  function nuevo(id, z) { const f = el("div", "toma__aviso", capa), b = el("b", "", f), t = el("span", "", f), g = sv("g", svg); b.textContent = z.t; t.textContent = z.s; if (z.pista) f.classList.add("pista"); g.style.visibility = "hidden"; return { id, z, f, g, halo: sv("path", g, { class: "halo" }), hilo: sv("path", g), aro: sv("circle", g, { r: 7, class: "aro" }), fin: sv("circle", g, { r: 3.2 }), v: 0, quiere: false, w: 0, h: 0, o: {}, a: {}, orden: 0 }; }
  function pinta(dt) {
    const e = s.esc, q = E(), W = e.medir.W, H = e.medir.H, u = q.u;
    // línea de obra
    if (!est.agarre) ran.value = u; obra.style.setProperty("--h", u.toFixed(4)); let i = 0; ETAPAS.forEach(([a], k) => { if (u >= a - .012) i = k; }); const m = i < 5 && u > ETAPAS[i][0] + .012 ? i + 1 : i; if (m !== est.etapa) { est.etapa = m; pasos.forEach((l, k) => { l.classList.toggle("hecha", k <= i); l.classList.toggle("actual", k === m); }); dice.innerHTML = ""; el("b", "", dice).textContent = ETAPAS[m][1]; el("span", "", dice).textContent = DICE[m]; ran.setAttribute("aria-valuetext", ETAPAS[m][1]); } else pasos.forEach((l, k) => l.classList.toggle("hecha", k <= i));
    raiz.classList.toggle("toma--obra", u < .999);
    // avisos
    const una = est.zona && !est.verbo ? est.zona : null, fin = u > .985, vistos = [];
    for (const k of avisos) {
      const si = fin && (k.quiere || k.id === una || (k.id === "techo" && est.pista && !est.verbo)); if (si && !k.va) k.v = Math.min(k.v, k.quiere ? -.28 * k.orden : 0); k.va = si; k.v = poco || fijo && dt === 0 ? (si ? 1 : 0) : si ? Math.min(1, k.v + dt / .55) : Math.max(0, Math.min(k.v, 1) - dt / .22); const vis = k.v > 0; if (k.vis !== vis) { k.vis = vis; k.f.style.visibility = k.g.style.visibility = vis ? "visible" : "hidden"; k.dx = null; if (vis) { k.w = k.f.offsetWidth; k.h = k.f.offsetHeight; } } if (!vis) continue;
      e.V.ver(chico && k.z.pc || k.z.p, k.a); vistos.push(k);
    }
    // acomodo: cada aviso sobre su punto; si dos chocan se abren a los lados y, si no cabe, el de la derecha sube
    vistos.sort((p, q) => p.a.x - q.a.x); const tope = chico ? 66 : 84;
    for (const k of vistos) {
      k.x1 = lim(k.a.x - 22, 12, W - k.w - 12); k.y1 = Math.max(tope, k.a.y - Math.max(34, H * (k.z.alto / 100) * (chico ? .8 : 1)) - k.h);
      for (const c of est.cajas || []) { if (k.x1 > c[2] + 10 || k.x1 + k.w < c[0] - 10 || k.y1 > c[3] + 8 || k.y1 + k.h < c[1] - 4) continue; const lado = c[2] + 12 - k.x1, baja = c[3] + 9; if ((lado < 44 || k.a.y - baja - k.h < 14) && c[2] + 12 + k.w < W - 10) k.x1 = c[2] + 12; else k.y1 = baja; }          // no tapa el texto
    }
    for (let j = 1; j < vistos.length; j++) { const k = vistos[j]; for (let i = j - 1; i >= 0; i--) { const o = vistos[i]; if (k.y1 > o.y1 + o.h + 8 || k.y1 + k.h + 8 < o.y1) continue; let f = o.x1 + o.w + 12 - k.x1; if (f <= 0) continue; const iz = Math.min(f, Math.max(0, o.x1 - Math.max(12, o.a.x - o.w + 24))); o.x1 -= iz; f -= iz; if (f > 0) k.y1 = Math.max(tope, o.y1 - 12 - k.h); } }
    for (const k of vistos) {
      const a = k.a, l = paso(0, .6, k.v), c = paso(.45, 1, k.v), dx = k.x1 - a.x, dy = k.y1 - a.y, f = k.dx == null || fijo ? 1 : 1 - Math.exp(-dt * 9); k.dx = f === 1 ? dx : k.dx + (dx - k.dx) * f; k.dy = f === 1 ? dy : k.dy + (dy - k.dy) * f;
      const x = a.x + k.dx, y = a.y + k.dy, y1 = y + k.h, ax = lim(a.x, x + 10, x + k.w - 10); k.f.style.transform = `translate3d(${x.toFixed(1)}px,${(y + (1 - c) * 10).toFixed(1)}px,0)`; k.f.style.opacity = c; const d = `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${(a.x + (ax - a.x) * l).toFixed(1)} ${(a.y + (y1 - a.y) * l).toFixed(1)}`; k.halo.setAttribute("d", d); k.hilo.setAttribute("d", d); for (const o of [k.fin, k.aro]) { o.setAttribute("cx", a.x.toFixed(1)); o.setAttribute("cy", a.y.toFixed(1)); } k.g.style.opacity = Math.min(1, k.v * 4);
      k.f.classList.toggle("vivo", est.zona === k.id);
    }
  }

  // ---- cursor y dedo sobre la escena
  const enlace = (e) => e.target.closest?.("a, button, input, .toma__obra"), lugar = (e) => { const r = s.lienzo.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2, e.clientX - r.left, e.clientY - r.top]; }; let abajo = null;
  const enCaja = (c, q) => q[0] > c[0] && q[0] < c[2] && q[1] > c[1] && q[1] < c[3];
  function zonaDe(x, y) { const e = s.esc, q = E(); if (q.u < .985) return null; const t = e.enTecho(x, y); if (e.esTecho(t)) { const h = e.V.piso(x, y, t[1] < 13.6 && t[0] < 12 ? 4 : 1); for (const k of ["oficinas", "manufactura", "almacen", "embarques"]) if (enCaja(ZONAS[k].caja, h)) return k; return "techo"; } const g = e.V.piso(x, y, 0), f = e.V.piso(x, y, 4); if (enCaja(ZONAS.oficinas.caja, f) || enCaja([-1, -4, 12, 2], g)) return "oficinas"; for (const k of ["andenes", "patio", "estacionamiento"]) if (enCaja(ZONAS[k].caja, g)) return k; return null; }
  function mover(e, dentro) { const [x, y, px, py] = lugar(e); if (!s.esc) return; const P = s.esc.P; P.x = lim(x, -1, 1); P.y = lim(y, -1, 1); P.nuevo = 1; P.dentro = dentro && Math.abs(y) <= 1 ? 1 : 0; const z = P.dentro ? zonaDe(px, py) : null; if (z !== est.zona) { est.zona = z; const c = ZONAS[z]?.caja; E().zona = c && (ZONAS[z].dentro ? true : z !== "patio") ? c : null; raiz.classList.toggle("toma--mano", z === "andenes" || (!!z && !!ZONAS[z]?.dentro)); } if (z && (ZONAS[z]?.dentro || z === "techo") && !est.techo) { est.techo = 1; setTimeout(() => { est.pista = false; }, 500); } }
  if (!poco) {
    raiz.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || abajo) mover(e, !enlace(e)); }, { passive: true });
    raiz.addEventListener("pointerdown", (e) => { if (enlace(e) || (e.pointerType === "mouse" && e.button)) return; abajo = { t: performance.now(), x: e.clientX, y: e.clientY }; mover(e, true); });
    const soltar = (e, no) => { if (!abajo) return; const corto = performance.now() - abajo.t < 300 && Math.hypot(e.clientX - abajo.x, e.clientY - abajo.y) < 12; abajo = null; if (corto && !no) { toco(); clic(); } if (e.pointerType !== "mouse" && s.esc) setTimeout(() => { if (!abajo) { s.esc.P.dentro = 0; est.zona = null; E().zona = null; } }, corto ? 900 : 260); };
    addEventListener("pointerup", (e) => soltar(e, false)); addEventListener("pointercancel", (e) => soltar(e, true)); raiz.addEventListener("pointerleave", () => { if (s.esc && !abajo) { s.esc.P.dentro = 0; s.esc.P.nuevo = 0; est.zona = null; E().zona = null; } });
  }
  // clic en el techo: se abre completo desde ahí (otro clic lo cierra) · clic en un andén: entra o sale un tráiler
  function clic() {
    const e = s.esc, q = E(); if (!e || q.u < .985) return; const px = (e.P.x + 1) / 2 * e.medir.W, py = (1 - e.P.y) / 2 * e.medir.H, t = e.enTecho(px, py);
    if (e.esTecho(t)) { const ab = !q.abreMeta; e.abre(ab, [t[0], t[1]]); if (!ab && est.verbo === "rentar") marca(null); return; } if (est.zona === "andenes" || est.zona === "patio") { const g = e.V.piso(px, py, 0); e.A.llama(g[0]); }
  }

  // el fondo se aclara detrás del título: aquí se mide dónde está
  const renglones = (n) => { const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), g = document.createRange(), l = []; while (w.nextNode()) if (w.currentNode.data.trim()) { g.selectNodeContents(w.currentNode); l.push(...g.getClientRects()); } return l; }, arriba = (n) => { let y = 0; for (; n && n !== raiz; n = n.offsetParent) y += n.offsetTop; return y; };          // el lugar real, aunque todavía vaya entrando
  function limite(todo) { if (!s.esc) return; const r = s.lienzo.getBoundingClientRect(), de = (n) => { const y = arriba(n) - n.getBoundingClientRect().top; return (q) => [q.left - r.left, q.top + y, q.right - r.left, q.bottom + y]; }, ph = renglones(p).map(de(p)), pf = ph[ph.length - 1] || [0, 0, 0, 0], h = [...texto.querySelectorAll("h1 > span")].map((q) => { const l = renglones(q), y = arriba(q); return [Math.min(...l.map((k) => k.left)) - r.left, y, Math.max(...l.map((k) => k.right)) - r.left, y + q.offsetHeight]; }); est.cajas = [...h, ...ph, ...(cot.hidden ? [] : [de(cot)(cot.getBoundingClientRect())])];
    if (todo) s.esc.texto([...h, ...ph, [pf[0], pf[3], pf[0] + (chico ? 225 : 176), pf[3] + 40]]);          // se aparta también el lugar del enlace para que la toma no brinque
    const a = texto.getBoundingClientRect(), W = r.width, H = r.height, mx = chico ? 60 : W * .10, my = H * .12, x0 = a.left - r.left - mx * .5, x1 = a.right - r.left + mx, y0 = a.top - r.top - my, y1 = a.bottom - r.top + my; s.esc.velo([(x0 + x1) / 2 / W, 1 - (y0 + y1) / 2 / H, (x1 - x0) / 2 / W * 1.18, (y1 - y0) / 2 / H * 1.22]); }
  avisos.forEach((k) => { k.orden = Math.max(0, LISTA.rentar.indexOf(k.id), LISTA.comprar.indexOf(k.id)); });
  return {
    est, poner, pinta, limite, marca, clic, noche: ponNoche,
    // al cargar: la nave se construye sola una vez y queda operando
    lista() { est.listo = true; if (est.noche) E().nocheMeta = 1; if (poco) return; E().traza = 0; s.esc.viaja(1, 6.4, { espera: 1.0, fin: () => { setTimeout(() => { if (!est.techo && !est.verbo) est.pista = true; }, fijo ? 0 : 900); } }); },
    reloj(dt) { if (est.agarre || !est.resta) return; est.resta -= dt; if (est.resta <= 0) { est.resta = 0; if (E().u < 1) s.esc.viaja(1, 8.6); } },
  };
}
