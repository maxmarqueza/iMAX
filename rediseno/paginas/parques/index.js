// Parques industriales. La plantilla de servicio mueve la hoja y las piezas; aquí van los cuadros de esta página, sus luces y los vehículos del plano.
import { $, $$, cuadro, acota } from "../../comun/guion/utiles.js";
import { servicio } from "../../comun/servicio/servicio.js";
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

/* Tráiler de caja y tractor: avanza por «ida» y entra de reversa por «vuelta» */
const TRAILER = `<g data-v="caja"><rect x="-15.4" y="-2.6" width="33" height="9" rx="1" class="v-sombra"/><rect x="-16.5" y="-4.2" width="33" height="8.4" rx="1" class="v-caja"/><path d="M-11-4.2v8.4M-5.5-4.2v8.4M0-4.2v8.4M5.5-4.2v8.4M11-4.2v8.4" class="v-linea"/></g><g data-v="tractor"><rect x="-4.4" y="-2.4" width="10.6" height="8.2" rx="2" class="v-sombra"/><rect x="-5" y="-3.9" width="10.4" height="7.8" rx="2" class="v-cabina"/><rect x="1.4" y="-3" width="2.4" height="6" rx=".9" class="v-vidrio"/></g>`;
function trailer(svg, ida, vuelta, k = 1) {
  svg.innerHTML = TRAILER;
  const caja = $('[data-v="caja"]', svg), tractor = $('[data-v="tractor"]', svg), a = camino(ida), b = camino(vuelta), D = 21.5 * k;
  const pon = (g, [x, y, r], gira = 0) => g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(r + gira).toFixed(1)}) scale(${k})`);
  return { ida: a.L, todo: a.L + b.L, ve(s) { if (s <= a.L) { pon(caja, a.en(s)); pon(tractor, a.en(s + D)); } else { const q = s - a.L; pon(caja, b.en(q), 180); pon(tractor, b.en(q - D), 180); } } };
}
// recorre tramos [ms, hasta, curva] uno tras otro; regresa cómo pararlo
function recorre(t, desde, tramos) {
  let s0 = desde, i = 0, t0 = performance.now(); t.ve(s0);
  return cuadro(ahora => {
    const [ms, s1, curva] = tramos[i], p = acota((ahora - t0) / ms), e = curva === "sale" ? 1 - (1 - p) ** 2.2 : curva === "entra" ? p * p : p * p * (3 - 2 * p); t.ve(s0 + (s1 - s0) * e);
    if (p >= 1) { s0 = s1; t0 = ahora; if (++i >= tramos.length) return false; }
  });
}

/* Árboles que se encienden en tres tandas: [x, y, radio] */
const COPAS = ["260 326 3.6 304 326 3.6 346 326 3.6 399 326 3.6 442 326 3.6 85 486 4.6 171 460 4.6 184 392 4.6 144 418 4.6 170 405 4.6 106 548 6.2 172 425 6.2 104 461 6.2 87 460 6.2 157 354 6.2", "275 326 3.6 318 326 3.6 361 327 3.6 414 326 3.6 456 327 3.6 142 533 4.6 115 375 4.6 174 344 4.6 86 523 4.6 79 538 6.2 99 412 6.2 109 395 6.2 154 377 6.2 116 500 6.2 122 482 6.2", "290 326 3.6 332 327 3.6 376 326 3.6 428 327 3.6 109 440 4.6 128 513 4.6 131 386 4.6 102 481 4.6 103 513 4.6 138 468 6.2 183 538 6.2 165 528 6.2 166 506 6.2 160 489 6.2"]
  .map(t => { const n = t.split(" ").map(Number), L = {}; for (let i = 0; i < n.length; i += 3) (L[n[i + 2]] ??= []).push([n[i], n[i + 1]]); return L; });
const copas = () => COPAS.map((L, i) => `<g style="--i:${i}">${Object.entries(L).map(([r, P]) => [[0, 0, 2], [-.26 * r, -.3 * r, 1.12]].map(([x, y, k]) => `<path stroke-width="${r * k}" d="${P.map(q => `M${(q[0] + x).toFixed(1)} ${(q[1] + y).toFixed(1)}h0`).join("")}"/>`).join("")).join("")}</g>`).join("");

/* ——— El plano: qué se enciende en cada cuadro ——— */
const IDA = "M64 520C74 470 84 410 90 372C95 336 108 312 134 312H186Q201.5 312 201.5 328V528Q201.5 552.5 226 552.5H282C304 552.5 320 548 338 539", IDA_PATIO = "M201.5 300V528Q201.5 552.5 226 552.5H282C304 552.5 320 548 338 539", REVERSA = "M338 539C310 550 292 536 292 512";
const VUELTA = [["acceso", 1200], ["vialidad", 2000], ["redes", 1200], ["patio", 2000], ["nave", 1200], ["verde", 2000]];        // cada pestaña dura 3.2 s y a los 1.2 enciende su segunda pieza
const PRIMERA = ["acceso", "redes", "nave"], SEGUNDA = { vialidad: "acceso", patio: "redes", verde: "nave" }, PESTANA = { acceso: 0, vialidad: 0, redes: 1, patio: 1, nave: 2, verde: 2 };
const tablero = $(".sv-tablero"), tira = $(".pq-pestanas", tablero); let T, para = [], gira = false;
const alto = () => { para.forEach(f => f()); para = []; };
// «viva»: sus luces corren. Se quedan como están mientras la tarjeta se va y empiezan de cero cuando vuelve
const enciende = p => { p.classList.add("sin-paso"); p.classList.remove("viva", "detalle"); void p.offsetWidth; p.classList.remove("sin-paso"); p.classList.add("viva"); };
const completa = p => { if (!p.classList.contains("viva")) enciende(p); p.classList.add("detalle"); };
const vehiculos = {
  acceso: () => recorre(T[0], -60, [[880, 205, "sale"], [320, 205], [1400, T[0].ida], [540, T[0].todo]]),
  redes: () => recorre(T[1], 60, [[1200, T[1].ida * .5, "entra"], [820, T[1].ida, "sale"], [1050, T[1].todo]])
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
  $(".pq-l-nave", tablero).innerHTML = Array.from({ length: 12 }, (_, i) => `<rect x="${240 + i * 18}" y="372" width="16.4" height="104" style="--i:${i}"/>`).join("") + '<path pathLength="1" d="M240 372H456V476H240Z"/>';
  $(".pq-l-copas", tablero).innerHTML = copas();
  T = [trailer($('[data-anda="acceso"]', tablero), IDA, REVERSA + "V506", 1.75), trailer($('[data-anda="patio"]', tablero), IDA_PATIO, REVERSA + "V493.5")];
  const barra = [7.5, 13.5, 85, 9.5], carta = [7.5, 26, 85, 58.5], alta = [30.5, 26.625, 39];
  servicio({
    cuadros: {
      acceso: { tira: barra, acceso: carta }, vialidad: { como: "acceso" }, redes: { tira: barra, redes: carta }, patio: { como: "redes" }, nave: { tira: barra, nave: carta }, verde: { como: "nave" },
      personas: { trailer: [7.5, ...alta], gente: [36.6875, ...alta], visita: [65.875, ...alta] },
      lote: { lote: [7.5, 21, 85, 42] }, operando: { como: "lote", historia: [7.5, 66.5, 85, 12.5] }
    },
    pasos: {
      piezas: { cuadros: ["acceso"], quieto: "vialidad", entra(E) { detente(); reloj = setTimeout(() => arranca(E)); }, avance(p, E) { arranca(E); }, sale: detente },
      personas: ["personas"], opera: ["lote", 1400, "operando"]
    },
    cuadro: alPoner
  });
}
