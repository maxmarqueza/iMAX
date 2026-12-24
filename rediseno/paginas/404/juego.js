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
  const { g } = mesa; let u = 4, q = 4, nx = 0, ny = 0, tabla = lee(), vidas, puntos, vista, cuenta, camiones, vuelan, escrito, centro, puerta, sacude, sigue, fase, inicio = 0, vacio = 0, gano = "", tPierde = 0, tTabla = 0, iniciales, mia, reloj, piedras, ultima = "";
  const caja = () => ({ ancho: NAVE.ancho * q, alto: NAVE.alto * q });
  function mide() { u = Math.max(2, Math.round(mesa.W / 360)); q = Math.max(3, u); nx = Math.round(mesa.W * .06); ny = mesa.piso - caja().alto; piedras = Array.from({ length: Math.ceil(mesa.W / (mesa.dedo ? 13 : 26)) + 1 }, (_, i) => ({ x: i * 26 + (i * 37 % 19), y: 2 + (i * 5 % 4) * 2, w: 1 + (i * 7 % 6) })); }
  const di = d => alCambiar(d), cuentalo = () => di({ puntos, vidas, camiones: camiones.map(c => c.palabra).join(" ") });

  // ——— piezas de dibujo
  const pinta1 = (l, x, y, p) => { for (const [a, b] of l) g.fillRect(x + a * p, y + b * p, p, p); };
  // letra de puntos: cada punto cae a su lugar desde cuatro pasos arriba, y el renglón se arma de izquierda a derecha en .2 s
  function ola(t, cx, y, p, nace, ahora, lleno) { const c = cuadros(t), d = lleno ? p : Math.floor(p * .65 + .41), x = Math.round(cx - ((c.ancho - 1) * p + d) / 2); for (const [a, b] of c.lista) { const e = (ahora - nace - a / c.ancho * 200 - (a * 37 + b * 61 + 1700) % 17 * 4.8) / 190; if (e >= 0) g.fillRect(x + a * p, Math.round(y + b * p - 4 * p * (1 - Math.min(1, e)) ** 2.5), d, d); } }
  const cabe = (t, p) => Math.max(1, Math.min(p, Math.floor(mesa.W * .92 / Math.max(1, cuadros(t).ancho))));
  // frente al andén el piso baja, para que la caja quede al ras de la nave
  const rampa = x => { const a = nx + caja().ancho, l = 30 * q; return x >= a + l ? 0 : Math.round(4 * q * suave(acota((a + l - x) / l))); };

  function nace() {
    const usadas = new Set(camiones.map(c => llano(c.palabra)[0])), nivel = Math.min(1, cuenta / 22), tope = nivel < .15 ? 6 : nivel < .4 ? 8 : 12, lista = PALABRAS.filter(p => !usadas.has(llano(p)[0]) && p.length <= tope && p !== ultima); if (!lista.length) return; const palabra = ultima = lista[Math.floor(Math.random() * lista.length)], n = palabra.length, dib = n > 7 ? TRAILER : n > 4 ? CAMION : MONTACARGAS;
    camiones.push({ palabra, llana: llano(palabra), dib, x: mesa.W + 12, vel: (mesa.dedo ? mezcla(38, 60, nivel) : mezcla(45, 130, nivel)) * entre(.92, 1.08), salto: entre(0, 6), sube: 0 }); cuentalo();
  }
  function descarga(c) { const p = q, y = mesa.piso - c.dib.alto * p + rampa(c.x); for (const [a, b] of c.dib.lista) vuelan.push({ x: c.x + a * p, y: y + b * p, t: -a * 9 - Math.random() * 90, x1: nx + caja().ancho - 4 * p, y1: mesa.piso - 5 * p + entre(-2, 2) * p, d: 520, adentro: true }); puerta = 900; }
  function choca(c) { const p = q, y = mesa.piso - c.dib.alto * p + rampa(c.x); for (const [a, b] of c.dib.lista) vuelan.push({ x: c.x + a * p, y: y + b * p, vx: entre(20, 190), vy: entre(-330, -60), t: 0, d: 900 }); sacude = 380; gano = c.palabra; vidas--; }

  // ——— lo que se escribe
  function letra(k) {
    k = llano(k); if (!/^[A-ZÑ]$/.test(k)) return; if (fase === "iniciales") { if (iniciales.length < 3) iniciales += k; return; } if (fase !== "juega" || escrito.length > 23) return;
    escrito += k; centro.intro = false; const hecho = camiones.find(x => x.llana === escrito); if (!hecho) return; camiones.splice(camiones.indexOf(hecho), 1); puntos += hecho.llana.length * 10; cuenta++; escrito = ""; vacio = reloj; descarga(hecho); centro = { bien: BIEN[Math.floor(Math.random() * BIEN.length)], nace: reloj }; cuentalo();
  }
  const borra = () => { if (fase === "iniciales") iniciales = iniciales.slice(0, -1); else if (escrito) { escrito = escrito.slice(0, -1); if (!escrito) vacio = reloj; } };
  const limpia = () => { const habia = escrito; escrito = ""; if (habia) vacio = reloj; return !!habia; };                                              // dice si había algo que borrar
  function entra(toque) { if (fase === "iniciales") { if (!iniciales && toque) return; if (iniciales) { mia = { i: iniciales, s: puntos }; tabla = [...tabla, mia].sort((a, b) => b.s - a.s).slice(0, 5); guarda(tabla); } fase = "tabla"; tTabla = reloj; } else if (fase === "tabla" && reloj - tTabla > 500) empieza(reloj); }

  function empieza(t) { reloj = inicio = vacio = t; vidas = 3; puntos = vista = cuenta = 0; camiones = []; vuelan = []; escrito = iniciales = ""; mia = null; centro = { intro: true, nace: t }; puerta = sacude = 0; sigue = 250; fase = "juega"; di({ estado: "juega" }); cuentalo(); }
  function pierde() { fase = "pierde"; tPierde = reloj; escrito = ""; vuelan = []; di({ estado: "fin" }); alDecir(`Se llenó el patio. ${puntos} puntos y ${cuenta} ${cuenta === 1 ? "camión" : "camiones"} en su andén. ${mesa.dedo ? "Toca" : "Enter"} para repetir.`); }

  function pinta(t, dt) {
    reloj = t; const { W, H, piso, blanco } = mesa, s = dt / 1000, b = caja(); g.clearRect(0, 0, W, H); g.fillStyle = blanco; vista = Math.min(puntos, vista + Math.max(1, (puntos - vista) * .08)); puerta = Math.max(0, puerta - dt); sacude = Math.max(0, sacude - dt);
    if (fase === "juega") {
      sigue -= dt; const nivel = Math.min(1, cuenta / 22); const z = camiones.at(-1); if ((sigue <= 0 || !camiones.length && sigue > 900) && camiones.length < mezcla(4, 6, nivel) && !(z && z.x + z.dib.ancho * q + 8 * q > W)) { nace(); sigue = (mesa.dedo ? mezcla(3000, 2000, nivel) : mezcla(2100, 1600, nivel)) * entre(.85, 1.15); }
      let fila = -1e9; for (const c of [...camiones]) { c.x = Math.max(c.x - c.vel * s, fila); fila = c.x + (c.dib.ancho + 6) * q; if (c.x <= nx + b.ancho + 1) { camiones.splice(camiones.indexOf(c), 1); if (escrito && c.llana.startsWith(escrito) && !camiones.some(o => o.llana.startsWith(escrito))) { escrito = ""; vacio = t; } choca(c); cuentalo(); } } if (vidas <= 0) pierde();
    }
    const juega = fase === "juega", f = juega ? 0 : t - tPierde;
    if (juega) {
      const a = nx + b.ancho, l = 30 * q, r = mesa.raya, m = mesa.dedo ? .5 : 1, vuelta = piedras.length * 26 * m, corre = t * .045; g.fillRect(0, piso, a, r); for (let x = a; x < a + l; x += q) g.fillRect(x, piso + rampa(x), q, r); g.fillRect(a + l, piso, W - a - l, r); g.fillRect(a - q, piso, q, 4 * q + r);
      for (const p of piedras) { const x = ((p.x * m - corre) % vuelta + vuelta) % vuelta; if (x < a + l + q && x > a - 6 * q) continue; g.fillRect(Math.round(x), piso + p.y * 3 * m, Math.ceil(p.w * 3 * m), mesa.dedo ? 1 : 3); }
      for (const c of camiones) pinta1(c.dib.lista, Math.round(c.x), piso - c.dib.alto * q + rampa(c.x) - (Math.floor(t / 130 + c.salto) % 5 === 0 ? 1 : 0), q);
      letreros(dt); marcador(t); medio(t);
    }
    vuelan = vuelan.filter(v => { v.t += dt; if (v.t < 0) { g.fillRect(Math.round(v.x), Math.round(v.y), q, q); return true; } const e = v.t / v.d; if (e >= 1) return false; if (v.adentro) { const k = e * e; g.fillRect(Math.round(mezcla(v.x, v.x1, k)), Math.round(mezcla(v.y, v.y1, k) - Math.sin(Math.PI * e) * 34), q, q); } else { v.vy += 1500 * s; v.x += v.vx * s; v.y = Math.min(v.y + v.vy * s, piso - q); g.globalAlpha = 1 - e * e; g.fillRect(Math.round(v.x), Math.round(v.y), q, q); g.globalAlpha = 1; } return true; });
    // la nave y su cortina; al perder espera un momento y viaja al centro
    const s1 = acota((f - 300) / 1300), e = s1 < .5 ? 4 * s1 ** 3 : 1 - (2 - 2 * s1) ** 3 / 2, x = Math.round(mezcla(nx, (W - b.ancho) / 2, e) + (sacude ? Math.sin(sacude / 22) * 4 : 0)), y = Math.round(mezcla(ny, alFinal().y - b.alto, e));
    const alza = juega ? suave(acota(puerta / 160)) * suave(acota((900 - puerta) / 160) || (puerta ? 0 : 1)) : f > 1600 ? .5 - .5 * Math.cos((f - 1600) / 900) : 0, alto = 9 * (1 - alza); pinta1(NAVE.lista, x, y, q); for (const [i, j] of NAVE.cortina) if (j - 7 < alto) g.fillRect(x + i * q, y + j * q, q, q);
    if (f > 1850) final(t);
  }
  // la palabra de cada camión; lo acertado va en negativo. Si dos se enciman, una sube
  function letreros(dt) {
    const l = [...camiones].sort((a, b) => a.x - b.x), puestos = []; for (const c of l) {
      const k = cuadros(c.palabra), w = k.ancho * u, x = Math.round(Math.min(Math.max(8, c.x + (c.dib.ancho * q - w) / 2), mesa.W + 40)); let n = 0; while (puestos.some(p => p.n === n && x < p.x + p.w + 3 * u && x + w + 3 * u > p.x)) n++; puestos.push({ x, w, n }); c.sube += (n - c.sube) * Math.min(1, dt / 120);
      const y = Math.round(mesa.piso - (c.dib.alto + 3) * q - 7 * u - c.sube * 12 * u + rampa(c.x)), m = escrito && c.llana.startsWith(escrito) ? escrito.length : 0; if (m) g.fillRect(x - u, y - u, m * 6 * u + u, 9 * u); for (const [a, b, i] of k.lista) { g.fillStyle = i < m && b >= 0 ? AZUL : mesa.blanco; g.fillRect(x + a * u, y + b * u, u, u); } g.fillStyle = mesa.blanco;
    }
  }
  function marcador(t) { const rec = "RÉCORD " + cifra(tabla[0]?.s ?? 0), pts = cifra(vista), a = 3 * 9 * u, w1 = cuadros(rec).ancho * u, w2 = cuadros(pts).ancho * u, hueco = 6 * u, aire = 3 * hueco + u, total = a + hueco + w1 + aire + w2; let x = Math.round((mesa.W - total) / 2); const y = 84; for (let i = 0; i < 3; i++) pinta1((i < vidas ? CORAZON : HUECO).lista, x + i * 9 * u, y + u / 2, u); x += a + hueco; ola(rec, x + w1 / 2, y, u, inicio, t, true); ola(pts, x + w1 + aire + w2 / 2, y, u, inicio + 130, t, true); }
  function medio(t) {
    const y = Math.round(mesa.dedo ? Math.max(110, mesa.piso - 166) : mesa.H * .26), cx = mesa.W / 2, y1 = y + 9 * u + 1;
    if (escrito) return ola(escrito + " ", cx, y1, cabe(escrito + " ", u + 1), -1e6, t); if (centro.intro && cuenta === 0) { const p = cabe("Escribe la palabra", mesa.dedo ? 3 : Math.round(u * 1.75)); ola("Escribe la palabra", cx, y, p, centro.nace, t); ola("y abre el andén", cx, y + 11 * p, p, centro.nace + 120, t); return; }
    ola("ESCRIBE", cx, y1, u + 1, vacio, t); if (centro.bien && t - centro.nace < 1200) ola(centro.bien, cx, y1 + 14 * (u + 1), cabe(centro.bien, u), centro.nace, t);
  }
  // Lo que sale al perder, centrado a lo alto. El lugar de la tabla siempre está guardado, así que nada se recorre. «y» es la base de la nave
  function alFinal() { const v = Math.max(2, Math.min(u, Math.floor((mesa.H - 24) / 163))), k = Math.floor(v * 1.25); return { v, k, y: Math.round((mesa.H - 122 * v - 33 * k) / 2 + 22.6 * v) }; }
  function final(t) {
    if (fase === "pierde") { fase = puntos > 0 && (tabla.length < 5 || puntos > tabla.at(-1).s) ? "iniciales" : "tabla"; tTabla = tPierde + 2750; }
    const { v, k, y } = alFinal(), cx = mesa.W / 2, pon = (x, y, p, ms, lleno) => ola(x, cx, y, cabe(x, p), tPierde + ms, t, lleno), y2 = y + 33.5 * v, y3 = y2 + 7 * Math.floor(1.5 * v) + 5 * v + 2, y4 = y3 + 11 * v - 1, y5 = y4 + 20.25 * v;
    const nuevo = puntos > 0 && (mia ? tabla[0] === mia : !tabla.length || puntos > tabla[0].s), pide = fase === "iniciales", que = pide ? "GUARDAR" : "REPETIR";
    pon("PATIO LLENO", y + 6 * v, 2 * v, 1850, true); pon(cifra(puntos) + " PUNTOS", y2, Math.floor(1.5 * v), 2150, true); pon(`${cuenta} ${cuenta === 1 ? "CAMIÓN" : "CAMIONES"} EN SU ANDÉN`, y3, v, 2300); pon(nuevo ? "¡NUEVO RÉCORD!" : "FALTÓ ESCRIBIR " + gano, y4, v, 2450);
    if (pide) pon("TUS INICIALES  " + [0, 1, 2].map(i => iniciales[i] ?? (Math.floor(t / 450) % 2 && i === iniciales.length ? " " : "_")).join(" "), y5 + 13 * k, k, 2750, true);
    else tabla.forEach((r, i) => { const x = `${i + 1}  ${r.i.padEnd(3)}  ${cifra(r.s)}`, a = tTabla + i * 110; ola(x, cx, y5 + i * 8 * k, k, a, t, true); if (r === mia && t > a) g.fillRect(Math.round(cx - 44.5 * k), Math.round(y5 + 2 * k), 2 * k, 3 * k); });
    pon(mesa.dedo ? "TOCA PARA " + que : "ENTER PARA " + que, y4 + 33 * k + 31 * v, v, Math.max(3100, pide ? 0 : tTabla - tPierde + 500));
  }
  mide(); return { mide, empieza, pinta, letra, borra, limpia, entra, texto: () => fase === "iniciales" ? iniciales : escrito };
}
