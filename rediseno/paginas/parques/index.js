// Parques industriales. La plantilla de servicio mueve la hoja y las piezas; aquí van los cuadros de esta página, sus luces y los vehículos del plano.
import { $, $$, cuadro, acota } from "../../comun/guion/utiles.js";
import { servicio } from "../../comun/servicio/servicio.js";
import { COPAS, VERDE } from "./plano.js";
const NS = "http://www.w3.org/2000/svg";

/* ——— Caminos sobre el plano ———  un punto y su rumbo a cierta distancia; más allá de las puntas sigue derecho */
function camino(d) {
  const p = document.createElementNS(NS, "path"); p.setAttribute("d", d);
  const L = p.getTotalLength(), P = 3, n = Math.ceil(L / P), T = Array.from({ length: n + 1 }, (_, i) => { const q = p.getPointAtLength(Math.min(L, i * P)); return [q.x, q.y]; });
  return { L, en(s) {
    const k = acota(s, 0, L) / P, i = Math.min(n - 1, Math.floor(k)), a = T[i], b = T[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], r = s < 0 ? s : s > L ? s - L : 0, m = (k - i) * P + r;
    return [a[0] + u[0] * m, a[1] + u[1] * m, Math.atan2(u[1], u[0]) * 180 / Math.PI];
  } };
}

/* Tráiler a la escala del plano (1 unidad = 50 cm): caja de 2.6 × 16.15 m y su tracto. El perno de la caja sigue el camino y la caja va articulada, como de verdad.
   Avanza por «ida» y entra de reversa: esa parte se calcula saliendo del andén por «sale» y se recorre al revés. Las dos terminan en el mismo lugar del patio. */
const AL_PERNO = 25, TRAILER = `<g data-v="s1" class="v-sombra"><rect x="-30.3" y="-2.6" width="32.3" height="5.2" rx=".7"/></g><g data-v="s2" class="v-sombra"><rect x="4.2" y="-2.5" width="8.8" height="5" rx="1.3"/></g><g data-v="tracto"><rect x="-2.5" y="-1.6" width="8" height="3.2" class="v-chasis"/><rect x="4.2" y="-2.5" width="8.8" height="5" rx="1.3" class="v-cabina"/><rect x="9" y="-2" width="1.8" height="4" rx=".5" class="v-vidrio"/></g><g data-v="caja"><rect x="-30.3" y="-2.6" width="32.3" height="5.2" rx=".7" class="v-caja"/><path d="M-24-2.6v5.2M-18-2.6v5.2M-12-2.6v5.2M-6-2.6v5.2" class="v-linea"/></g>`;
function articula(d, caja0) {
  const c = camino(d), P = 1.5, n = Math.ceil(c.L / P), rad = Math.PI / 180, T = []; let g = caja0;
  for (let i = 0; i <= n; i++) { const [x, y, t] = c.en(Math.min(c.L, i * P)); g ??= t * rad; if (i) g += Math.sin(t * rad - g) * P / AL_PERNO; T.push(g / rad); }
  return { L: c.L, en(s) { const k = acota(s, 0, c.L) / P, i = Math.min(n - 1, Math.floor(k)); return [...c.en(s), T[i] + (T[i + 1] - T[i]) * (k - i)]; }, hastaX(x) { let s = 0; while (s < c.L && c.en(s)[0] < x) s += P; return s; } };
}
// lo que va bajo el techo de la nave no se ve; al pasar por la caseta, su techo queda encima
function trailer(svg, ida, sale) {
  const id = "pq-techo-" + svg.dataset.anda; svg.innerHTML = `<clipPath id="${id}"><path d="M-60-60H238V461H1054V700H-60Z"/></clipPath><g clip-path="url(#${id})">${TRAILER}</g><rect x="136" y="264" width="20" height="60" rx="3" class="v-techo"/><rect x="139" y="290.4" width="14" height="7.2" rx="1.4" class="v-caseta"/>`; const v = Object.fromEntries($$("[data-v]", svg).map(g => [g.dataset.v, g])), a = articula(ida), b = articula(sale, Math.PI / 2);
  const pon = (g, x, y, r) => g.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)})`);
  return { ida: a.L, todo: a.L + b.L, hastaX: a.hastaX, ve(s) { const [x, y, t, g] = s <= a.L ? a.en(s) : b.en(b.L - (s - a.L)); pon(v.caja, x, y, g); pon(v.tracto, x, y, t); pon(v.s1, x + 1, y + 1.4, g); pon(v.s2, x + 1, y + 1.4, t); } };
}
// recorre tramos [ms, hasta, curva] uno tras otro; regresa cómo pararlo
function recorre(t, desde, tramos) {
  let s0 = desde, i = 0, t0 = performance.now(); t.ve(s0);
  return cuadro(ahora => {
    const [ms, s1, curva] = tramos[i], p = acota((ahora - t0) / ms), e = curva === "sale" ? 1 - (1 - p) ** 2.2 : curva === "entra" ? p * p : p * p * (3 - 2 * p); t.ve(s0 + (s1 - s0) * e);
    if (p >= 1) { s0 = s1; t0 = ahora; if (++i >= tramos.length) return false; }
  });
}

/* Árboles que se encienden en tres tandas; dónde está cada uno lo dice plano.js */
const copas = () => COPAS.map((L, i) => `<g style="--i:${i}">${Object.entries(L).map(([r, P]) => [[0, 0, 2], [-.26 * r, -.3 * r, 1.12]].map(([x, y, k]) => `<path stroke-width="${r * k}" d="${P.map(q => `M${(q[0] + x).toFixed(1)} ${(q[1] + y).toFixed(1)}h0`).join("")}"/>`).join("")).join("")}</g>`).join("");

/* ——— El plano: qué se enciende en cada cuadro ——— */
// de la carretera a la caseta, por el circuito de carga, hasta quedar en el patio con el andén a su izquierda; y del andén 2 del Lote 4 a ese mismo lugar
const EN_PATIO = "V517A41.5 41.5 0 0 0 246.5 558.5H252.5C278 558.5 274 513 303 513C330 513 342 522 366 522H380", IDA = "M20 600L36 540C52 480 64 432 74 388C83 342 96 312.2 126 312.2H162A43 43 0 0 1 205 355.2" + EN_PATIO, SALE = "M280.8 484.1V498A24 24 0 0 0 304.8 522H380";
const VUELTA = [["acceso", 1200], ["vialidad", 2000], ["redes", 1200], ["patio", 2000], ["nave", 1200], ["verde", 2000]];        // cada pestaña dura 3.2 s y a los 1.2 enciende su segunda pieza
const PRIMERA = ["acceso", "redes", "nave"], SEGUNDA = { vialidad: "acceso", patio: "redes", verde: "nave" }, PESTANA = { acceso: 0, vialidad: 0, redes: 1, patio: 1, nave: 2, verde: 2 };
const tablero = $(".sv-tablero"), tira = $(".pq-pestanas", tablero); let T, para = [], gira = false;
const alto = () => { para.forEach(f => f()); para = []; };
// «viva»: sus luces corren. Se quedan como están mientras la tarjeta se va y empiezan de cero cuando vuelve
const enciende = p => { p.classList.add("sin-paso"); p.classList.remove("viva", "detalle"); void p.offsetWidth; p.classList.remove("sin-paso"); p.classList.add("viva"); };
const completa = p => { if (!p.classList.contains("viva")) enciende(p); p.classList.add("detalle"); };
const vehiculos = {
  acceso: () => { const caseta = T[0].hastaX(122); return recorre(T[0], 0, [[820, caseta, "sale"], [300, caseta], [1180, T[0].ida], [860, T[0].todo]]); },
  redes: () => recorre(T[1], 0, [[900, T[1].ida * .4, "entra"], [1000, T[1].ida, "sale"], [1250, T[1].todo]])
};
// un punto recorre cada ruta, una y otra vez, mientras la escena está a la vista
const rutas = () => $$(".pq-ruta", tablero).forEach((svg, i) => {
  const p = $(".pq-ruta-p", svg), c = camino($(".pq-ruta-a", svg).getAttribute("d")), t0 = performance.now() + 1500 + i * 180; p.style.opacity = 0;
  para.push(cuadro(t => { const q = t - t0; if (q < 0) return; const w = (q % 3600) / 2600, k = acota(w), [x, y] = c.en(c.L * k * k * (3 - 2 * k)); p.setAttribute("cx", x.toFixed(1)); p.setAttribute("cy", y.toFixed(1)); p.style.opacity = w > 1 ? 0 : Math.min(1, k * 12, (1 - k) * 12); }));
});
function alPoner(n, E) {
  if (n in PESTANA) tira.dataset.va = PESTANA[n]; else tira.classList.remove("corre");
  if (SEGUNDA[n]) { completa(E.pieza(SEGUNDA[n])); if (E.quieto) T.forEach(t => t.ve(t.todo)); return; }
  alto();
  if (PRIMERA.includes(n)) { enciende(E.pieza(n)); if (E.quieto) return; tira.classList.remove("corre"); void tira.offsetWidth; tira.classList.add("corre"); if (vehiculos[n]) para.push(vehiculos[n]()); }
  else if (n === "personas") { ["trailer", "gente", "visita"].forEach(k => enciende(E.pieza(k))); if (!E.quieto) rutas(); }
  else if (n === "lote") enciende(E.pieza("lote"));
  else if (n === "operando") completa(E.pieza("lote"));
}
// la vuelta por las seis piezas empieza cuando la escena se ve, siempre desde la caseta
const seVe = E => E.cel ? E.S.classList.contains("enciende") : +E.S.style.getPropertyValue("--t") > .2;
let reloj = 0; const detente = () => { clearTimeout(reloj); gira = false; };
const vuelta = (E, i = 0) => { const sigue = document.hidden ? i : (i + 1) % VUELTA.length; if (!document.hidden) E.pon(VUELTA[i][0]); reloj = setTimeout(() => vuelta(E, sigue), VUELTA[i][1]); };
const arranca = E => {
  if (E.quieto || gira === seVe(E)) return;
  if (gira) { detente(); E.pon("acceso"); alto(); tira.classList.remove("corre"); }                                                 // de regreso en la portada: quieta y lista en la caseta
  else { gira = true; alto(); E.cuadro = null; vuelta(E); }
};

if (tablero) {
  $(".pq-l-nave", tablero).innerHTML = Array.from({ length: 7 }, (_, i) => `<rect x="${243 + i * 30}" y="371" width="28.4" height="90" style="--i:${i * 1.7}"/>`).join("") + '<path pathLength="1" d="M243 371H453V461H243Z"/>';
  $(".pq-l-copas", tablero).innerHTML = copas(); $(".pq-l-verde", tablero).setAttribute("d", VERDE);
  T = [trailer($('[data-anda="acceso"]', tablero), IDA, SALE), trailer($('[data-anda="patio"]', tablero), "M205 340" + EN_PATIO, SALE)];
  const barra = [7.5, 13.5, 85, 9.5], carta = [7.5, 26, 85, 58.5], alta = [30.5, 26.625, 39];
  servicio({
    cuadros: {
      acceso: { tira: barra, acceso: carta }, vialidad: { como: "acceso" }, redes: { tira: barra, redes: carta }, patio: { como: "redes" }, nave: { tira: barra, nave: carta }, verde: { como: "nave" },
      personas: { trailer: [7.5, ...alta], gente: [36.6875, ...alta], visita: [65.875, ...alta], aviso: [7.5, 71.5, 85, 6] },
      lote: { lote: [7.5, 21, 85, 42] }, operando: { como: "lote", historia: [7.5, 66.5, 85, 12.5] }
    },
    pasos: {
      piezas: { cuadros: ["acceso"], quieto: "vialidad", entra(E) { detente(); reloj = setTimeout(() => arranca(E)); }, avance(p, E) { arranca(E); }, sale: detente },
      personas: ["personas"], opera: ["lote", 1400, "operando"]
    },
    cuadro: alPoner
  });
}
