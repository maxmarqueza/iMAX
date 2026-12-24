// La solicitud: cada respuesta cambia el dibujo y el mensaje. Nada se guarda ni se manda: al final solo se abre WhatsApp con el texto escrito.
import { lineas, liga, miles, numero, NUMERO } from "./mensaje.js";
const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)], lim = (v, a, b) => Math.min(b, Math.max(a, v)), poco = window.IMAX?.poco ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
const seccion = $(".pl"), hoja = $("#describe"), forma = $("#solicitud"), lienzo = $(".pl-lienzo"), f = Object.fromEntries(["superficie", "andenes", "altura", "energia", "zona", "fecha", "nombre", "empresa", "telefono", "detalles"].map((k) => [k, $("#f-" + k)])), regla = $("#r-superficie"), ayuda = $("#d-superficie");
const LEMA = { "": "Elige una y el dibujo cambia contigo.", rentar: "Terminada o en obra, en nuestros parques.", comprar: "Una nave propia, para operar o invertir.", construir: "En tu terreno o en uno de los nuestros.", parque: "De urbanizar el terreno a la última nave.", lote: "Un lote industrial para tu proyecto." };
const TIPO = { nave: { ejemplo: 5000, de: 500, a: 50000, marcas: [[500, "500"], [1000, "1 mil"], [2000, ""], [3000, ""], [5000, "5 mil"], [10000, "10 mil"], [20000, "20 mil", 1], [30000, ""], [50000, "50 mil m²"]], rotulo: "Superficie" }, parque: { ejemplo: 200000, de: 20000, a: 2000000, marcas: [[20000, "2 ha"], [50000, "5"], [100000, "10"], [200000, "20"], [500000, "50"], [1000000, "100", 1], [2000000, "200 ha"]], rotulo: "Superficie del terreno" }, lote: { ejemplo: 10000, de: 1000, a: 200000, marcas: [[1000, "1 mil"], [2000, ""], [5000, "5 mil"], [10000, "1 ha"], [20000, "2 ha", 1], [50000, "5 ha"], [100000, ""], [200000, "20 ha"]], rotulo: "Superficie del lote" } };
const elegido = (n) => $(`input[name="${n}"]:checked`)?.value ?? "", tipo = () => { const q = elegido("quiero"); return q === "parque" || q === "lote" ? q : "nave"; }, escrito = { nave: "", parque: "", lote: "" }; let actual = "nave", P = null, tocado = false;

// ———— la regla de la superficie: va por proporción, para que de 500 a 1,000 se sienta igual que de 5,000 a 10,000 ————
const aRegla = (v) => { const t = TIPO[actual]; return Math.round(1000 * Math.log(lim(v, t.de, t.a) / t.de) / Math.log(t.a / t.de)); }, deRegla = (r) => { const t = TIPO[actual], v = t.de * (t.a / t.de) ** (r / 1000), e = 10 ** Math.floor(Math.log10(v)), s = v / e < 2 ? e / 20 : v / e < 5 ? e / 10 : e / 5; return Math.round(v / s) * s; };
function marcas() { const t = TIPO[actual]; $(".pl-marcas").innerHTML = t.marcas.map(([v, n, x]) => `<i class="${n ? "es-grande" : ""}" style="left:${aRegla(v) / 10}%"></i>${n ? `<b class="${x ? "es-extra" : ""}" style="left:${aRegla(v) / 10}%">${n}</b>` : ""}`).join(""); $("#l-superficie").textContent = t.rotulo; f.superficie.placeholder = miles(t.ejemplo); }
const metros = () => { const n = numero(f.superficie.value); return n > 0 ? n : TIPO[actual].ejemplo; };
function ponRegla() { const v = metros(); regla.value = aRegla(v); regla.setAttribute("aria-valuetext", `${miles(v)} metros cuadrados`); ayuda.textContent = v >= 10000 && f.superficie.value ? `${+(v / 10000).toFixed(v < 1e5 ? 1 : 0)} ${v < 15000 && Math.round(v / 1000) === 10 ? "hectárea" : "hectáreas"}` : f.superficie.value ? "" : "Un ejemplo"; }

// ———— lo contestado ————
const datos = () => ({ quiero: elegido("quiero"), oficinas: elegido("oficinas"), terreno: elegido("terreno"), uso: elegido("uso"), ...Object.fromEntries(Object.entries(f).map(([k, e]) => [k, e.value])) });
const entero = (t, si) => { const n = numero(t); return Number.isFinite(n) ? Math.round(n) : si; };
const pedido = () => ({ quiero: elegido("quiero") || "rentar", m2: metros(), andenes: lim(entero(f.andenes.value, 6), 0, 99), oficinas: +(elegido("oficinas") || 1), altura: Number.isFinite(numero(f.altura.value)) ? numero(f.altura.value) : 0, energia: /\d/.test(f.energia.value) ? 1 : 0, uso: elegido("uso") });

// ———— el mensaje, tal como llega ————
const carta = $(".so__mensaje"); let antes = new Map();
function mensaje() {
  const L = lineas(datos()), hay = new Map(L), l = L.map(([k, t]) => [k, t]); if (!hay.has("saludo")) l.unshift(["saludo", null]); if (!hay.has("interes")) l.splice(1, 0, ["interes", null]);
  carta.replaceChildren(...l.map(([k, t]) => { const p = D.createElement("p"); if (t === null) { p.append(k === "saludo" ? "Hola, soy " : "Me interesa: ", D.createElement("i"), "."); } else p.textContent = t; if (t && !antes.has(k) && antes.size) p.className = "es-nuevo"; return p; })); antes = new Map(l.map(([k, t]) => [k, t]).filter((q) => q[1])); if (!antes.size) antes.set("", 1);
}

// ———— el dibujo ————
const dice = $(".pl-dice"), escala = $(".pl-escala"); let reloj, metroVisto = 0;
function cuenta(q, m) {
  const M = `${miles(m.L)}\u00a0×\u00a0${miles(m.W)}\u00a0m`; if (q.quiero === "parque") return `Terreno de ${M}, con vialidades y lotes.`; if (q.quiero === "lote") return `Lote de ${M}${{ nave: " con el lugar de tu nave", patio: " con su patio" }[q.uso] || ""}.`;
  const n = q.andenes, a = n === 0 ? "sin andenes" : n === 1 ? "un andén" : `${n} andenes${m.atras > 0 ? ` (${m.frente} al frente y ${m.atras} en otro lado)` : ""}`, o = ["sin oficinas", "oficinas de un nivel", "oficinas de dos niveles"][q.oficinas]; return `Nave de ${M}, ${a} y ${o}.`;
}
function dibuja() {
  if (!P) return; const q = pedido(), m = P.pide(q), c = cuenta(q, m), t = tocado ? c : "Ejemplo: " + c[0].toLowerCase() + c.slice(1); clearTimeout(reloj); reloj = setTimeout(() => { if (dice.textContent !== t) dice.textContent = t; lienzo.setAttribute("aria-label", "Dibujo a escala. " + t); }, 350);
}
function ponEscala({ metro }) { if (Math.abs(metro - metroVisto) < .01) return; metroVisto = metro; const n = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((v) => v * metro >= 62) || 500; escala.style.setProperty("--largo", (n * metro).toFixed(1) + "px"); $("b", escala).textContent = `${n} m`; }
const orilla = (w, h) => (w < 700 ? { l: 26, t: 14, r: 26, b: 26 } : { l: 6, t: 60, r: 26, b: 30 });
function sinDibujo() { P = null; lienzo.hidden = true; chica.hidden = true; const i = new Image(); i.className = "pl-foto"; i.alt = lienzo.getAttribute("aria-label"); i.src = "/sitio/contacto/laminas/ejemplo.webp"; lienzo.after(i); $(".pl-cotas").hidden = true; escala.hidden = true; dice.textContent = "Una nave de ejemplo. Aquí no se puede dibujar la tuya, pero tu solicitud se arma igual."; }
// el mismo dibujo, chico, en la hoja del mensaje: se copia cuando ya quedó quieto
const chica = $(".so__dibujo"); function estampa() { const w = Math.round(chica.clientWidth * Math.min(3, Math.max(2, devicePixelRatio))), h = Math.round(w / 1.72); if (!w) return; const [a, b, c, d] = P.marco(), k = Math.min(w / (c - a), h / (d - b)), x = (chica.width = w, chica.height = h, chica.getContext("2d")); x.imageSmoothingQuality = "high"; x.drawImage(lienzo, a, b, c - a, d - b, w - (c - a) * k, (h - (d - b) * k) / 2, (c - a) * k, (d - b) * k); }
const lista = seccion.classList.contains("en-vista") ? Promise.resolve() : new Promise((s) => seccion.addEventListener("envista", s, { once: true }));
import("./plano/plano.js").then(({ plano }) => new Promise((s) => requestAnimationFrame(() => setTimeout(() => s(plano), 0)))).then((plano) => {
  P = plano(lienzo, $(".pl-cotas"), { orilla, poco, chico: matchMedia("(max-width: 860px)").matches }); if (!P) return sinDibujo(); window.IMAX && (window.IMAX.plano = P); P.alCambiar(ponEscala); let copiada = false; lienzo.addEventListener("quieto", () => { copiada = true; estampa(); }); chica.closest("section").addEventListener("envista", () => { if (!copiada && P) { P.toma(); estampa(); } }, { once: true }); dibuja(); lista.then(() => P.entra()); lienzo.addEventListener("perdido", sinDibujo, { once: true }); $$(".pl-guarda").forEach((g) => { g.hidden = false; g.addEventListener("click", guarda); });
}).catch((e) => { console.error(e); sinDibujo(); });

// ———— cada cambio ————
function acomoda(anima = true) {
  const t = tipo(), q = elegido("quiero"); if (t !== actual) { escrito[actual] = f.superficie.value; actual = t; f.superficie.value = escrito[t]; } marcas(); ponRegla(); $(".pl-lema").textContent = LEMA[q]; const que = $(".pl-que"), n = { nave: "tu nave.", parque: "tu parque.", lote: "tu lote." }[t]; if (que.textContent !== n) { que.textContent = n; $(".pl-la").textContent = t === "nave" ? "mírala" : "míralo"; que.classList.remove("es-otro"); void que.offsetWidth; if (anima) que.classList.add("es-otro"); }
  let i = 0; $$(".pl-celda", hoja).forEach((c) => { if (c.dataset.para) c.hidden = !c.dataset.para.split(" ").includes(t); if (c.dataset.crece !== undefined) c.classList.toggle("pl-ancha", t !== "nave"); if (c.hidden) return; const ancha = c.matches(".pl-quiero, .pl-sup, .pl-ancha, .pl-fin"); if (ancha) i = 0; else { c.classList.toggle("es-der", i % 2 === 1); i++; } });
}
const cambia = () => { tocado = true; dibuja(); mensaje(); };
$$('input[name="quiero"]').forEach((r) => r.addEventListener("change", () => { mal(false); acomoda(); cambia(); })); $$('input[type="radio"]:not([name="quiero"])', hoja).forEach((r) => r.addEventListener("change", cambia));
f.superficie.addEventListener("input", () => { ponRegla(); cambia(); }); f.superficie.addEventListener("blur", () => { const t = f.superficie.value.trim(); if (/^[\d,\s]+$/.test(t) && numero(t) > 0) f.superficie.value = miles(numero(t)); });
regla.addEventListener("input", () => { f.superficie.value = miles(deRegla(+regla.value)); const v = metros(); regla.setAttribute("aria-valuetext", `${miles(v)} metros cuadrados`); const r = regla.value; ponRegla(); regla.value = r; cambia(); });
regla.addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5 }[e.key]; if (!d) return; e.preventDefault(); regla.value = +regla.value + d * 15; regla.dispatchEvent(new Event("input")); });
$$("[data-paso]").forEach((b) => b.addEventListener("click", () => { f.andenes.value = lim(entero(f.andenes.value, 6) + +b.dataset.paso, 0, 99); cambia(); })); f.andenes.addEventListener("keydown", (e) => { const d = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); f.andenes.value = lim(entero(f.andenes.value, 6) + d, 0, 99); cambia(); });
for (const k of ["andenes", "altura", "energia", "zona", "fecha"]) f[k].addEventListener("input", cambia); for (const k of ["nombre", "empresa", "telefono", "detalles"]) f[k].addEventListener("input", () => { if (k === "nombre" && f.nombre.value.trim()) error(f.nombre, false); if (k === "telefono") error(f.telefono, false); mensaje(); });

// ———— revisar y abrir WhatsApp ————
const mal = (si) => { $("#e-quiero").hidden = !si; $(".pl-quiero").classList.toggle("es-mal", si); $(".pl-lema").hidden = si; $$('input[name="quiero"]').forEach((r) => (si ? (r.setAttribute("aria-invalid", "true"), r.setAttribute("aria-describedby", "e-quiero")) : (r.removeAttribute("aria-invalid"), r.removeAttribute("aria-describedby")))); }, error = (e, si) => { $("#e-" + e.id.slice(2)).hidden = !si; si ? e.setAttribute("aria-invalid", "true") : e.removeAttribute("aria-invalid"); };
const lleva = (e, foco) => { e.scrollIntoView({ behavior: poco ? "auto" : "smooth", block: "start" }); foco?.focus({ preventScroll: true }); };
hoja.addEventListener("submit", (e) => { e.preventDefault(); if (!elegido("quiero")) { mal(true); $('input[name="quiero"]').focus(); return; } lleva($("#datos .titular"), f.nombre); });
forma.addEventListener("submit", (e) => {
  e.preventDefault(); const d = datos(), sinNombre = !d.nombre.trim(), t = d.telefono.replace(/\D/g, ""), telMal = !!d.telefono.trim() && t.length < 10; error(f.nombre, sinNombre); error(f.telefono, telMal); mal(!d.quiero);
  if (!d.quiero) return lleva($(".pl-hoja"), $('input[name="quiero"]')); if (sinNombre) return f.nombre.focus(); if (telMal) return f.telefono.focus();
  const u = liga(d); window.open(u, "_blank", "noopener"); const s = $(".so__estado"), a = D.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Ábrelo aquí"; s.replaceChildren("Listo: tu mensaje ya está escrito en WhatsApp, solo falta que lo mandes. ¿No se abrió? ", a, ".");
});

// ———— llegar con algo ya contestado: ?quiero=rentar, o con # (#m2=5000&zona=…), que no sale del navegador ————
{ const u = new URLSearchParams(location.search); if (location.hash.includes("=")) for (const [k, v] of new URLSearchParams(location.hash.slice(1))) u.set(k, v); const q = u.get("quiero"), r = q && $$('input[name="quiero"]').find((x) => x.value === q); if (r) r.checked = true; actual = tipo(); const m = numero(u.get("m2") || ""); if (m > 0) { f.superficie.value = miles(m); tocado = true; } const z = (u.get("zona") || "").slice(0, 80); if (z) f.zona.value = z; acomoda(false); mensaje(); }

// ———— guardar el dibujo como una lámina, para mandarla junto con el mensaje ————
async function guarda() {
  const e = 2, c = P.toma(), W = 1500 * e, H = 1000 * e, o = D.createElement("canvas"), x = o.getContext("2d"), q = pedido(), m = P.pide(q), tinta = "#0c2249"; o.width = W; o.height = H; x.fillStyle = "#f0f3f4"; x.fillRect(0, 0, W, H); const [a, b, c2, d] = P.marco(), k = Math.min((W - 190 * e) / (c2 - a), (H - 262 * e) / (d - b)), w = c.width * k, X = (W - (c2 - a) * k) / 2 - a * k, Y = 24 * e + (H - 174 * e - (d - b) * k) / 2 - b * k; x.imageSmoothingQuality = "high"; x.save(); x.beginPath(); x.rect(24 * e, 24 * e, W - 48 * e, H - 174 * e); x.clip(); x.drawImage(c, X, Y, w, c.height * k); x.restore();
  x.fillStyle = tinta; const kk = w / lienzo.clientWidth; x.font = `420 ${15 * e}px Geist, sans-serif`; x.textBaseline = "middle"; for (const [t, a, b, eje] of P.medidas()) { x.textAlign = eje === "y" ? "left" : "right"; const q = [t, X + a * kk + (eje === "y" ? 14 : eje === "z" ? -12 : 0) * e, Y + b * kk + (eje === "z" ? 0 : 16) * e]; x.strokeStyle = "#f0f3f4"; x.lineWidth = 6 * e; x.lineJoin = "round"; x.strokeText(...q); x.fillText(...q); }
  const y = H - 150 * e, M = 48 * e; x.strokeStyle = tinta; x.lineWidth = e; x.strokeRect(24 * e, 24 * e, W - 48 * e, H - 48 * e); x.beginPath(); x.moveTo(24 * e, y); x.lineTo(W - 24 * e, y); x.stroke(); const s = new Image(); s.src = "/img/simbolo.svg"; await s.decode().catch(() => {}); x.drawImage(s, M, y + 27 * e, 62 * e, 72 * e); x.textAlign = "left"; x.textBaseline = "alphabetic"; x.font = `200 ${30 * e}px Geist, sans-serif`; x.fillText(cuenta(q, m).split(/(?<=\.) /)[0], M + 92 * e, y + 62 * e, W - M * 2 - 92 * e); x.font = `400 ${15 * e}px Geist, sans-serif`; x.globalAlpha = .75; x.fillText(`Superficie aproximada: ${miles(q.m2)} m². Imagen ilustrativa. IMAX, grupoimax.mx, WhatsApp 33 1467 1188`, M + 92 * e, y + 92 * e); x.globalAlpha = 1;
  o.toBlob((b) => { const a = D.createElement("a"); a.href = URL.createObjectURL(b); a.download = { parque: "mi-parque-imax.png", lote: "mi-lote-imax.png" }[q.quiero] || "mi-nave-imax.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }, "image/png");
}
