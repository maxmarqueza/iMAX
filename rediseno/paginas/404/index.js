// Página no encontrada. El número está hecho de cuadros: una onda lo recorre despacio y los cuadros se apartan del cursor.
// Con una tecla (o un toque) los cuadros caen, se vuelven el piso y se abre el patio de maniobras, que vive en juego.js.
import { $, quieto, fino, cuadro, carga, acota, mezcla } from "../../comun/guion/utiles.js";
import { arma } from "../../comun/guion/cuadros.js";
import { estela } from "../../comun/guion/estela.js";
const CUATRO = [".......#.", "......##.", ".....#.#.", "....#..#.", "...#...#.", "..#....#.", ".#.....#.", "#########", ".......#.", ".......#.", ".......#.", ".......#.", ".......#."];
const CERO = ["..#####..", ".#.....#.", "#.......#", "#......##", "#.....#.#", "#....#..#", "#...#...#", "#..#....#", "#.#.....#", "##......#", "#.......#", ".#.....#.", "..#####.."];
const BLANCO = "#f3f6fb";

const escena = $(".no-esta-escena"), lienzo = $(".no-esta-lienzo", escena), g = lienzo.getContext("2d"), texto = $(".no-esta-texto", escena), campo = $(".no-esta-campo", escena), aviso = $("[role=status]", escena), dedo = !fino();
const mesa = { g, W: 0, H: 0, S: 18, piso: 0, raya: dedo ? 2 : 3, dedo, blanco: BLANCO }, piezas = [CUATRO, CERO, CUATRO].flatMap((d, n) => d.flatMap((f, y) => [...f].map((c, x) => c === "#" ? { c: n * 12 + x, f: y, x: 0, y: 0, ex: 0, ey: 0 } : null).filter(Boolean)));
let estado = "quieta", raton = null, t0 = 0, juego = null, traido = null, listo = 0, fijo = quieto();
const pon = e => { estado = e; escena.dataset.estado = e; };

function mide() {
  const v = window.visualViewport, d = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = Math.round(v && v.scale < 1.01 ? v.height : innerHeight); escena.style.height = H + "px"; escena.style.top = (v && v.scale < 1.01 ? v.offsetTop : 0) + "px"; mesa.W = W; mesa.H = H;
  lienzo.width = Math.round(W * d); lienzo.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0);
  const px = mesa.px = x => Math.round(x * d) / d, S = mesa.S = Math.max(4, px(W * .42 / 33)), alto = 13 * S + 40 + texto.offsetHeight, x0 = px((W - 33 * S) / 2), y0 = Math.max(70, px((H - alto) / 2)); texto.style.top = y0 + 13 * S + 40 + "px"; for (const p of piezas) { p.x = x0 + p.c * S; p.y = y0 + p.f * S; }
  mesa.piso = Math.round(dedo ? H - 84 : H * .78); juego?.mide(); if (fijo) pinta(0, 16);
}

// en reposo: una onda recorre el número (5 px, 3.5 s por vuelta); cerca del cursor los cuadros se hacen a un lado
function pinta(t, dt) {
  const { W, H, S } = mesa, k = 1 - Math.exp(-dt / 110), R = 9.4 * S, M = 2.55 * S; g.clearRect(0, 0, W, H); g.fillStyle = BLANCO;
  for (const p of piezas) {
    const o = fijo ? 0 : .29 * S * Math.sin(t * .00178 - p.c * .142 + 2.77); let ex = 0, ey = 0; if (raton) { const dx = p.x + S / 2 - raton.x, dy = p.y + o + S / 2 - raton.y, d = Math.hypot(dx, dy); if (d < R) { const f = M * (1 - d / R) ** 2; ex = d ? dx / d * f : 0; ey = d ? dy / d * f : f; } }
    p.ex += (ex - p.ex) * k; p.ey += (ey - p.ey) * k; p.px = mesa.px(p.x + p.ex); p.py = mesa.px(p.y + o + p.ey); g.fillRect(p.px, p.py, S, S);
  }
}
// al caer: cada cuadro sale a su tiempo, se apila en el piso y luego todos se estiran hasta volverse una línea
function cae(t) {
  const { W, H, S, piso } = mesa, s = (t - t0) / 1000; g.clearRect(0, 0, W, H); g.fillStyle = BLANCO;
  if (!listo) { let faltan = 0; for (const p of piezas) { const q = Math.max(0, s - p.espera), y = p.py + 1.5 * H * q * q; if (y < piso - S) faltan++; g.fillRect(p.px, Math.min(y, piso - S), S, S); } if (!faltan) listo = t; return; }
  const e = acota((t - listo - 150) / 600) ** 2.2, C = [...new Map(piezas.map(p => [p.c, p.px])).entries()].sort((a, b) => a[0] - b[0]), w1 = W / C.length, h = mezcla(S, mesa.raya, e), y = mezcla(piso - S, piso, e);
  C.forEach(([, x], i) => { const a = mezcla(x, i * w1, e); g.fillRect(Math.round(a), Math.round(y), Math.ceil(mezcla(S, w1 + 1, e)), Math.max(mesa.raya, Math.round(h))); });
  if (e >= 1 && juego) { pon("juega"); juego.empieza(t); }
}
function paso(t, dt) { if (estado === "quieta") pinta(t, dt); else if (estado === "cae") cae(t); else juego.pinta(t, dt); }

function empieza() {
  if (estado !== "quieta" || fijo) return; pon("cae"); t0 = performance.now(); listo = 0; raton = null; for (const p of piezas) p.espera = Math.random() * .3;
  if (dedo) { escena.classList.add("con-campo"); campo.value = ""; campo.focus({ preventScroll: true }); }              // en el mismo toque, para que el teléfono enseñe su teclado
  aviso.textContent = "Patio de maniobras: escribe la palabra de cada camión y se le abre el andén. Escape borra lo escrito; otra vez, sale.";
  traido ??= import("./juego.js"); traido.then(m => { juego ??= m.crea(mesa, { alCambiar: d => { Object.assign(escena.dataset, d); if (d.estado) estado = d.estado; }, alDecir: x => { aviso.textContent = x; } }); juego.mide(); }).catch(() => termina());
}
function termina() { pon("quieta"); escena.classList.remove("con-campo"); campo.blur(); aviso.textContent = ""; for (const p of piezas) { p.ex = p.ey = 0; } mide(); }

mide(); addEventListener("resize", mide); window.visualViewport?.addEventListener("resize", mide); window.visualViewport?.addEventListener("scroll", mide); document.fonts?.ready.then(mide);
{ // el cielo: primero en cuadros grandes, luego completo, como en el pie
  const cielo = $(".no-esta-cielo", escena), src = "/recursos/paisajes/pie.webp"; cielo.dataset.tono = "no";
  carga(src).then(img => arma(cielo, { imagen: img, paso: 75, pinta: (c, w) => { c.fillStyle = "#0065cc"; c.fillRect(0, 0, w, cielo.offsetHeight); const h = w * img.naturalHeight / img.naturalWidth; for (const [x, y, a, b, o] of [[-.12, -.142, 0, .43, 1], [.1, -.072, .71, 1, .55]]) { c.save(); c.beginPath(); c.rect(a * w, 0, (b - a) * w, h); c.clip(); c.globalAlpha = o; c.drawImage(img, x * w, y * w, w, h); c.restore(); } } })).catch(() => {});
}
if (fijo) $(".no-esta-pista", escena).remove(); else {
  $(".no-esta-pista", escena).hidden = false; const es = document.createElement("canvas"); es.className = "estela"; es.setAttribute("aria-hidden", "true"); lienzo.before(es); estela(es, { activa: () => estado === "quieta" }); cuadro(paso);
  addEventListener("pointermove", e => { if (e.pointerType === "mouse" && estado === "quieta") raton = { x: e.clientX, y: e.clientY }; }, { passive: true }); document.documentElement.addEventListener("pointerleave", () => { raton = null; });
  addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return; if (e.key === "Escape") { if (estado !== "quieta" && !juego?.limpia()) termina(); return; }          // primero borra lo escrito; si no hay nada, sale
    if (estado === "quieta") { if (e.key.length === 1 && !e.repeat && !(e.key === " " && e.target.closest?.("a, button"))) { e.preventDefault(); empieza(); } return; }
    if (!juego || estado === "cae") return; if (e.key === "Enter") { if (e.target.closest?.("a")) return; e.preventDefault(); juego.entra(); } else if (e.target !== campo) { if (e.key === "Backspace") { e.preventDefault(); juego.borra(); } else if (e.key.length === 1) { e.preventDefault(); juego.letra(e.key); } }
  });
  // en el teléfono se escribe en el campo; solo se le corrige el texto cuando hace falta, para no estorbarle a su teclado
  campo.addEventListener("input", () => { if (!juego) return; const v = campo.value; while (juego.texto().length > v.length) juego.borra(); for (const c of v.slice(juego.texto().length)) juego.letra(c); if (juego.texto().length !== campo.value.length) campo.value = juego.texto(); });
  escena.addEventListener("click", e => { if (!dedo && e.pointerType !== "touch" || e.target.closest("a, input")) return; if (estado === "quieta") empieza(); else if (juego && estado !== "cae") { campo.focus({ preventScroll: true }); juego.entra(true); campo.value = juego.texto(); } });   // en «click» y no antes: si no, el navegador le quita el foco al campo
}
