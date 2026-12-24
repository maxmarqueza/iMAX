// El patio de maniobras. Llegan camiones de reversa, cada uno con su palabra; al escribirla se abre el andén y descarga.
// Si llega y la cortina sigue abajo, se pierde un corazón. El récord y las iniciales se quedan en este navegador.
import { acota, mezcla } from "../../comun/guion/utiles.js";
import { cuadros } from "./letras.js";
import { NAVE, TRAILER, CAMION, MONTACARGAS, CORAZON, HUECO } from "./dibujos.js";
const PALABRAS = "LOTE NAVE RACK PISO OBRA MURO VIGA ZONA PATIO ANDÉN RAMPA CLARO GRÚA FIRME CARGA ACERO TECHO JUNTA BODEGA TARIMA CORTINA COLUMNA LÁMINA ZAPATA TRÁILER CASETA ACCESO PARQUE TERRENO BÁSCULA ENERGÍA URBANO HANGAR LINDERO CUBIERTA CONCRETO ALMACÉN MANIOBRA LADRILLO ESTRUCTURA PLATAFORMA CIMENTACIÓN MONTACARGAS NIVELADORA SUBESTACIÓN INDUSTRIA REFACCIONES FACHADA DESCARGA VIALIDAD".split(" ");
const BIEN = ["AL RAS DEL PISO", "BIEN ACOMODADO", "ANDÉN LIBRE", "A LA PRIMERA", "SIN RAYONES", "DESCARGADO", "PASE EL SIGUIENTE"], TABLA = "imax-404-tabla", AZUL = "#0065cc";
const llano = t => t.normalize("NFD").replace(/[\u0300-\u0302\u0304-\u036f]/g, "").normalize("NFC").toUpperCase(), cifra = n => String(Math.round(n)).padStart(5, "0"), entre = (a, b) => a + Math.random() * (b - a), sale = t => 1 - (1 - t) ** 3, suave = t => t * t * (3 - 2 * t);
const lee = () => { try { return JSON.parse(localStorage.getItem(TABLA)) || []; } catch { return []; } }, guarda = t => { try { localStorage.setItem(TABLA, JSON.stringify(t)); } catch { /* sin memoria, el récord dura lo que la visita */ } };

export function crea(mesa, { alCambiar, alDecir }) {
  const { g } = mesa; let u = 4, q = 4, nx = 0, ny = 0, tabla = lee(), vidas, puntos, vista, cuenta, camiones, vuelan, escrito, centro, puerta, sacude, sigue, fase, tPierde = 0, tTabla = 0, iniciales, mia, reloj, piedras, ultima = "";
  const caja = () => ({ ancho: NAVE.ancho * q, alto: NAVE.alto * q });
  function mide() { u = Math.max(2, Math.round(mesa.W / 360)); q = Math.max(3, u); nx = Math.round(mesa.W * .06); ny = mesa.piso - caja().alto; piedras = Array.from({ length: Math.ceil(mesa.W / 26) }, (_, i) => ({ x: i * 26 + (i * 37 % 19), y: 2 + (i * 5 % 4) * 2, w: 1 + (i * 7 % 6) })); }
  const di = d => alCambiar(d), cuentalo = () => di({ puntos, vidas, camiones: camiones.map(c => c.palabra).join(" ") });

  // ——— piezas de dibujo
  const pinta1 = (l, x, y, p) => { for (const [a, b] of l) g.fillRect(x + a * p, y + b * p, p, p); };
  const letrero = (t, x, y, p) => pinta1(cuadros(t).lista, Math.round(x), Math.round(y), p);
  // letra de puntos que llega en ola, de izquierda a derecha
  function ola(t, cx, y, p, nace, ahora) { const c = cuadros(t), x = Math.round(cx - c.ancho * p / 2), d = Math.max(1, Math.round(p * .6)); for (const [a, b] of c.lista) { const e = acota((ahora - nace - a * 7) / 320); if (!e) continue; const r = (1 - e) ** 2; g.globalAlpha = Math.min(1, e * 2); g.fillRect(x + a * p, Math.round(y + b * p + r * ((a * 7 + b * 13) % 9 - 6) * 3), d, d); } g.globalAlpha = 1; }
  const cabe = (t, p) => Math.max(1, Math.min(p, Math.floor(mesa.W * .92 / Math.max(1, cuadros(t).ancho))));
  // frente al andén el piso baja, para que la caja quede al ras de la nave
  const rampa = x => { const a = nx + caja().ancho, l = 30 * q; return x >= a + l ? 0 : Math.round(4 * q * suave(acota((a + l - x) / l))); };

  function nace() {
    const usadas = new Set(camiones.map(c => llano(c.palabra)[0])), nivel = Math.min(1, cuenta / 22), tope = nivel < .15 ? 6 : nivel < .4 ? 8 : 12, lista = PALABRAS.filter(p => !usadas.has(llano(p)[0]) && p.length <= tope && p !== ultima); if (!lista.length) return; const palabra = ultima = lista[Math.floor(Math.random() * lista.length)], n = palabra.length, dib = n > 7 ? TRAILER : n > 4 ? CAMION : MONTACARGAS;
    camiones.push({ palabra, llana: llano(palabra), dib, x: mesa.W + 12, vel: (mesa.W - nx - caja().ancho) / (mesa.dedo ? mezcla(24, 12, nivel) : mezcla(21, 9.5, nivel)) * entre(.92, 1.08), salto: entre(0, 6), sube: 0 }); cuentalo();
  }
  function descarga(c) { const p = q, y = mesa.piso - c.dib.alto * p + rampa(c.x); for (const [a, b] of c.dib.lista) vuelan.push({ x: c.x + a * p, y: y + b * p, t: -a * 9 - Math.random() * 90, x1: nx + caja().ancho - 4 * p, y1: mesa.piso - 5 * p + entre(-2, 2) * p, d: 520, adentro: true }); puerta = 900; }
  function choca(c) { const p = q, y = mesa.piso - c.dib.alto * p + rampa(c.x); for (const [a, b] of c.dib.lista) vuelan.push({ x: c.x + a * p, y: y + b * p, vx: entre(20, 190), vy: entre(-330, -60), t: 0, d: 900 }); sacude = 380; vidas--; }

  // ——— lo que se escribe
  function letra(k) {
    k = llano(k); if (!/^[A-ZÑ]$/.test(k)) return; if (fase === "iniciales") { if (iniciales.length < 3) iniciales += k; return; } if (fase !== "juega") return;
    const busca = t => camiones.find(c => c.llana.startsWith(t)), c = busca(escrito + k); if (c) escrito += k; else if (busca(k)) escrito = k; else { centro.mal = 260; return; }
    const hecho = camiones.find(x => x.llana === escrito); if (!hecho) return; camiones.splice(camiones.indexOf(hecho), 1); puntos += hecho.llana.length * 10; cuenta++; escrito = ""; descarga(hecho); centro = { bien: BIEN[Math.floor(Math.random() * BIEN.length)], nace: reloj, mal: 0 }; cuentalo();
  }
  const borra = () => { if (fase === "iniciales") iniciales = iniciales.slice(0, -1); else escrito = escrito.slice(0, -1); };
  function entra(toque) { if (fase === "iniciales") { if (!iniciales && toque) return; if (iniciales) { mia = { i: iniciales, s: puntos }; tabla = [...tabla, mia].sort((a, b) => b.s - a.s).slice(0, 5); guarda(tabla); } fase = "tabla"; tTabla = reloj; } else if (fase === "tabla" && reloj - tTabla > 500) empieza(reloj); }

  function empieza(t) { reloj = t; vidas = 3; puntos = vista = cuenta = 0; camiones = []; vuelan = []; escrito = iniciales = ""; mia = null; centro = { intro: true, nace: t, mal: 0 }; puerta = sacude = 0; sigue = 700; fase = "juega"; di({ estado: "juega" }); cuentalo(); }
  function pierde() { fase = "pierde"; tPierde = reloj; escrito = ""; di({ estado: "fin" }); alDecir(`Se llenó el patio. ${puntos} puntos y ${cuenta} ${cuenta === 1 ? "camión" : "camiones"} en su andén. ${mesa.dedo ? "Toca" : "Enter"} para repetir.`); }

  function pinta(t, dt) {
    reloj = t; const { W, H, piso, blanco } = mesa, s = dt / 1000, b = caja(); g.clearRect(0, 0, W, H); g.fillStyle = blanco; vista = Math.min(puntos, vista + Math.max(1, (puntos - vista) * .08)); puerta = Math.max(0, puerta - dt); sacude = Math.max(0, sacude - dt); centro.mal = Math.max(0, centro.mal - dt);
    if (fase === "juega") {
      sigue -= dt; const nivel = Math.min(1, cuenta / 22); if (sigue <= 0 || (!camiones.length && sigue > 900)) { nace(); sigue = mezcla(4300, 1700, nivel) * entre(.85, 1.15); }
      for (const c of [...camiones]) { c.x -= c.vel * s; if (c.x <= nx + b.ancho + 1) { camiones.splice(camiones.indexOf(c), 1); if (escrito && !camiones.some(o => o.llana.startsWith(escrito))) escrito = ""; choca(c); cuentalo(); } } if (vidas <= 0) pierde();
    }
    const f = fase === "juega" ? 0 : t - tPierde, va = 1 - acota(f / 300);                                                    // al perder, el patio se apaga y la nave sube al centro
    if (va > 0) {
      g.globalAlpha = va; const a = nx + b.ancho, l = 30 * q; g.fillRect(0, piso, a, 3); for (let x = a; x < a + l; x += q) g.fillRect(x, piso + rampa(x), q, 3); g.fillRect(a + l, piso, W - a - l, 3); g.fillRect(a - q, piso, q, 4 * q + 3);
      const corre = fase === "juega" ? t * .045 : 0; for (const p of piedras) { const x = ((p.x - corre) % (piedras.length * 26) + piedras.length * 26) % (piedras.length * 26); if (x < a + l + q && x > a - 6 * q) continue; g.fillRect(Math.round(x), piso + 3 + p.y * 3, p.w * 3, 3); }
      g.globalAlpha = 1; for (const c of camiones) { g.globalAlpha = va; const y = piso - c.dib.alto * q + rampa(c.x), brinca = Math.floor(t / 130 + c.salto) % 5 === 0 ? 1 : 0; pinta1(c.dib.lista, Math.round(c.x), y - brinca, q); }
      letreros(t, dt, va); g.globalAlpha = 1;
    }
    vuelan = vuelan.filter(v => { v.t += dt; if (v.t < 0) { g.fillRect(Math.round(v.x), Math.round(v.y), q, q); return true; } const e = v.t / v.d; if (e >= 1) return false; if (v.adentro) { const k = e * e; g.fillRect(Math.round(mezcla(v.x, v.x1, k)), Math.round(mezcla(v.y, v.y1, k) - Math.sin(Math.PI * e) * 34), q, q); } else { v.vy += 1500 * s; v.x += v.vx * s; v.y = Math.min(v.y + v.vy * s, piso - q); g.globalAlpha = 1 - e * e; g.fillRect(Math.round(v.x), Math.round(v.y), q, q); g.globalAlpha = 1; } return true; });
    // la nave y su cortina
    const e = fase === "juega" ? 0 : suave(acota((f - 250) / 750)), cx = (W - b.ancho) / 2, cy = Math.round(H * .15), x = Math.round(mezcla(nx, cx, e) + (sacude ? Math.sin(sacude / 22) * 4 : 0)), y = Math.round(mezcla(ny, cy, e)), alza = fase === "juega" ? suave(acota(puerta / 160)) * suave(acota((900 - puerta) / 160) || (puerta ? 0 : 1)) : f > 1000 ? .5 - .5 * Math.cos((f - 1000) / 900) : 0; pinta1(NAVE.lista, x, y, q); const alto = 9 * (1 - alza); for (const [i, j] of NAVE.cortina) if (j - 7 < alto) g.fillRect(x + i * q, y + j * q, q, q);
    if (fase === "juega" || f < 300) { g.globalAlpha = va; marcador(); medio(t); g.globalAlpha = 1; } else if (f > 900) final(t, tPierde + 900, cy + b.alto);
  }
  // la palabra de cada camión; lo acertado va en negativo. Si dos se enciman, una sube
  function letreros(t, dt, va) {
    const l = [...camiones].sort((a, b) => a.x - b.x), puestos = []; for (const c of l) {
      const k = cuadros(c.palabra), w = k.ancho * u, x = Math.round(Math.min(Math.max(8, c.x + (c.dib.ancho * q - w) / 2), mesa.W + 40)); let n = 0; while (puestos.some(p => p.n === n && x < p.x + p.w + 3 * u && x + w + 3 * u > p.x)) n++; puestos.push({ x, w, n }); c.sube += (n - c.sube) * Math.min(1, dt / 120);
      const y = Math.round(mesa.piso - (c.dib.alto + 3) * q - 7 * u - c.sube * 12 * u + rampa(c.x)), m = escrito && c.llana.startsWith(escrito) ? escrito.length : 0; g.globalAlpha = va; if (m) g.fillRect(x - u, y - u, m * 6 * u + u, 9 * u); for (const [a, b, i] of k.lista) { g.fillStyle = i < m && b >= 0 ? AZUL : mesa.blanco; g.fillRect(x + a * u, y + b * u, u, u); } g.fillStyle = mesa.blanco;
    }
  }
  function marcador() { const rec = "RÉCORD " + cifra(tabla[0]?.s ?? 0), pts = cifra(vista), a = 3 * 9 * u, w1 = cuadros(rec).ancho * u, w2 = cuadros(pts).ancho * u, hueco = 6 * u, total = a + hueco + w1 + 3 * hueco + w2; let x = Math.round((mesa.W - total) / 2); const y = 84; for (let i = 0; i < 3; i++) pinta1((i < vidas ? CORAZON : HUECO).lista, x + i * 9 * u, y, u); x += a + hueco; letrero(rec, x, y, u); letrero(pts, x + w1 + 3 * hueco, y, u); }
  function medio(t) {
    const y = Math.round(Math.min(mesa.H * .26, mesa.W < 700 ? 170 : 1e4)), cx = mesa.W / 2, m = centro.mal ? Math.sin(centro.mal / 18) * 5 : 0;
    if (escrito) return ola(escrito, cx + m, y + 8 * u, u + 1, -1e6, t); if (centro.intro && cuenta === 0) { const p = cabe("Escribe la palabra", Math.round(u * 1.75)); ola("Escribe la palabra", cx + m, y, p, centro.nace, t); ola("y abre el andén", cx + m, y + 11 * p, p, centro.nace + 260, t); return; }
    ola("ESCRIBE", cx + m, y + 8 * u, u + 1, -1e6, t); if (centro.bien && t - centro.nace < 1500) ola(centro.bien, cx, y + 8 * u + 12 * (u + 1), cabe(centro.bien, u), centro.nace, t);
  }
  function final(t, t1, y0) {
    if (fase === "pierde") { fase = puntos > 0 && (tabla.length < 5 || puntos > tabla.at(-1).s) ? "iniciales" : "tabla"; tTabla = t; }
    const cx = mesa.W / 2, a = cabe("PATIO LLENO", u * 2), c = cabe("00000 PUNTOS", Math.round(u * 1.5)), d = u, aire = acota((mesa.H - 520) / 380), h = (x, z) => Math.round(mezcla(x, z, aire) * u); let y = y0 + h(5, 6); const fijoT = (x, p) => { const w = cuadros(x).ancho * p; letrero(x, cx - w / 2, y, p); }; fijoT("PATIO LLENO", a); y += 7 * a + h(6, 14); fijoT(cifra(puntos) + " PUNTOS", c); y += 7 * c + h(4, 6); const n = `${cuenta} ${cuenta === 1 ? "CAMIÓN" : "CAMIONES"} EN SU ANDÉN`; ola(n, cx, y, cabe(n, d), t1, t); y += 11 * d; const nuevo = puntos > 0 && (mia ? tabla[0] === mia : !tabla.length || puntos > tabla[0].s); if (nuevo) ola("¡NUEVO RÉCORD!", cx, y, d, t1 + 150, t); y += h(13, 30);
    const p = Math.round(u * 1.25); if (fase === "iniciales") { const v = [0, 1, 2].map(i => iniciales[i] ?? (Math.floor(t / 450) % 2 && i === iniciales.length ? " " : "_")).join(" "); fijoT("TUS INICIALES  " + v, cabe("TUS INICIALES  _ _ _", p)); } else tabla.forEach((r, i) => { const x = `${i + 1}  ${r.i.padEnd(3)}  ${cifra(r.s)}`, w = cuadros("1  AAA  00000").ancho * p; if (t - tTabla < 200 + i * 110) return; if (r === mia) g.fillRect(Math.round(cx - w / 2 - 4 * p), y + i * 11 * p + 2 * p, 2 * p, 3 * p); letrero(x, cx - w / 2, y + i * 11 * p, p); });
    const pie = fase === "iniciales" ? (mesa.dedo ? "TOCA PARA GUARDAR" : "ENTER PARA GUARDAR") : mesa.dedo ? "TOCA PARA REPETIR" : "ENTER PARA REPETIR"; ola(pie, cx, Math.min(mesa.H - (mesa.dedo ? 84 : 48), y + (fase === "iniciales" ? 7 * p + h(5, 26) : 11 * p * tabla.length + h(3, 16))), cabe(pie, d), (fase === "iniciales" ? t1 : tTabla) + 500, t);
  }
  mide(); return { mide, empieza, pinta, letra, borra, entra, texto: () => fase === "iniciales" ? iniciales : escrito };
}
