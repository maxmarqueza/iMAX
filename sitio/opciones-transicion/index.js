// De la portada a «Qué hacemos»: una historia muy corta que avanza con el scroll. La portada (historia/marino.js) no se toca: aquí solo se mueve su cámara y se decide qué se dibuja
//   1 · la cámara entra a la nave por su logotipo y sale en la sección   2 · el paisaje se va en puntos, queda el dibujo y la nave baja a su terreno   3 · la portada se abre en cuatro columnas que terminan siendo los cuatro linderos
// El avance (p, de 0 a 1) es uno solo y todo sale de él en el mismo cuadro: imagen y texto nunca se desfasan
const D = document, E = D.documentElement, paso = D.querySelector(".paso"), portada = D.getElementById("inicio"), sec = D.querySelector(".paso__sec"), sv = D.getElementById("servicios"), top_ = D.getElementById("top"), texto = portada.querySelector(".pr__texto"), papel = portada.querySelector(".paso__papel"), svg = portada.querySelector(".paso__logo"), [fondo, trazo] = svg.children, lienzo = portada.querySelector(".pr__lienzo"), tono = D.querySelector('meta[name="theme-color"]');
const lim = (v) => Math.min(1, Math.max(0, v)), tramo = (p, a, b) => lim((p - a) / (b - a)), suave = (u) => u * u * (3 - 2 * u), sale = (u) => 1 - (1 - u) ** 3, mezcla = (a, b, u) => a + (b - a) * u;
// el logotipo de la fachada en trazo, tal como se ve en cada toma (unidades de la imagen: w de historia/marino/linea-*.bin). hueco: el claro por donde pasa la cámara (centro y medio tamaño)
const LOGO = {
  ancha: { w: 3024, orilla: "M1654.13,395.56 1696.30,429.80 1696.30,496.00 1657.14,529.44 1651.11,529.85 1609.30,499.91 1609.30,429.53Z", hueco: [1629, 461, 12.9, 36], d: "M1654.13,395.56 1609.30,429.53 1609.30,499.91 1651.11,529.85 1651.11,456.94 1642.42,450.27 1642.42,514.09 1615.68,494.77 1615.68,434.40 1654.13,405.01ZM1654.13,395.56 1696.30,429.80 1696.30,496.00 1657.14,529.44 1657.14,456.84 1665.65,450.01 1665.65,512.80 1690.61,491.65 1690.61,434.39 1654.13,405.01ZM1643.91,435.32A10.17,13.83 0 1 0 1664.24,435.32A10.17,13.83 0 1 0 1643.91,435.32Z" },
  alta: { w: 1293, orilla: "M826.79,374.01 848.99,391.53 848.99,428.89 828.38,449.69 825.20,450.22 803.03,435.27 803.03,395.26Z", hueco: [813.5, 412, 6.8, 21], d: "M826.79,374.01 803.03,395.26 803.03,435.27 825.20,450.22 825.20,408.91 820.60,405.53 820.60,441.72 806.42,432.04 806.42,397.74 826.79,379.36ZM826.79,374.01 848.99,391.53 848.99,428.89 828.38,449.69 828.38,408.58 832.87,404.32 832.87,439.85 846.00,426.70 846.00,394.37 826.79,379.36ZM821.39,396.52A5.37,7.84 0 1 0 832.13,396.52A5.37,7.84 0 1 0 821.39,396.52Z" },
};
// la nave dentro de su imagen (centro y ancho, contra el ancho de la imagen)
const NAVE = { ancha: [.468, .205, .80], alta: [.50, .465, .92] };
let op = "1", p = 0, meta = 0, visto = -1, X = null, gris, orilla, vio = false, listo = false, solido = false;

// ———— la cámara: acercarse o alejarse alrededor de un punto de la pantalla (px css) ————
function camara(z, cx, cy, f) {
  const L = X.lugar, V = X.VP, h = X.hor; if (z === 1 && !cx) return f(); const m = V.slice(), kx = (1 - z) * (2 * cx / X.W - 1), ky = (1 - z) * (1 - 2 * cy / X.H);
  for (let c = 0; c < 4; c++) { m[c * 4] = z * V[c * 4] + kx * V[c * 4 + 3]; m[c * 4 + 1] = z * V[c * 4 + 1] + ky * V[c * 4 + 3]; }
  X.VP = m; X.lugar = [cx + (L[0] - cx) * z, cy + (L[1] - cy) * z, L[2] * z, L[3]]; X.hor = cy + (h - cy) * z; try { f(X.lugar); } finally { X.lugar = L; X.VP = V; X.hor = h; }
}
const toma = () => (X.cual.endsWith("alta") ? "alta" : "ancha");
// opción 1: a dónde se acerca y cuánto
function rumbo(p) { const Q = LOGO[toma()], [x, y, a, b] = Q.hueco, [x0, y0, s] = X.lugar, e = s / Q.w, W = X.W, H = X.H, Z = 1.12 * Math.max(W / 2 / (a * e), H / 2 / (b * e)), lx = x0 + x * e, ly = y0 + y * e, u = tramo(p, 0, .9), z = Z ** (u ** 1.22); return { z, e, Q, cx: (W / 2 - Z * lx) / (1 - Z), cy: (H / 2 - Z * ly) / (1 - Z) }; }
// opción 2: la nave se encoge hasta el primer lote de la sección
function baja(p) {
  const f = [...sv.querySelectorAll(".sv__pano, .sv__tramo--renta")].find((n) => n.offsetWidth), r = f.getBoundingClientRect(), q = sec.getBoundingClientRect(), pano = f.matches(".sv__pano"), [nx, ny, na] = NAVE[toma()], [x0, y0, s] = X.lugar, u = suave(tramo(p, .42, .86)), y = r.top - q.top;
  const A = [x0 + nx * s, y0 + ny * s], B = pano ? [r.left + r.width * .222, y + r.height * .49] : [r.left + r.width * .60, y + r.height * .36], fin = (pano ? .27 : .74) * r.width / (na * s), z = fin ** u, C = [mezcla(A[0], B[0], (1 - z) / (1 - fin)), mezcla(A[1], B[1], (1 - z) / (1 - fin))]; return { z, cx: (C[0] - z * A[0]) / (1 - z || 1), cy: (C[1] - z * A[1]) / (1 - z || 1) };
}

// ———— el dibujo de la portada, con su cámara ————
const VS = "void main(){ vec2 q = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0); gl_Position = vec4(q, 0.0, 1.0); }";
// el color se va en puntos muy finos: nacen en retícula, de arriba hacia abajo, y crecen hasta cerrar el gris
const GRIS = "uniform vec4 pant, va; out vec4 c; float az(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float ru(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y); }\nvoid main(){ float e = va.y * pant.z; vec2 f = gl_FragCoord.xy / e, id = floor(f); float y = 1.0 - (id.y + .5) * e / pant.y, t = clamp((va.x * (1.0 + va.z) - y * .93 - .07 * ru(id * .035)) / va.z, 0.0, 1.0), r = .76 * t; c = vec4(vec3(240, 243, 244) / 255.0, 1.0) * (clamp((r - length(fract(f) - .5)) * e + .5, 0.0, 1.0) * step(.004, t)); }";
// las orillas de la imagen, para que al alejarse la nave no se vea cortada
const ORILLA = "uniform vec4 pant, lugar; uniform float ver; out vec4 c; void main(){ float x = (gl_FragCoord.x / pant.z - lugar.x) / lugar.z, a = max(1.0 - smoothstep(.0, .05, x), smoothstep(.80, .97, x)); c = vec4(vec3(240, 243, 244) / 255.0, 1.0) * (a * ver); }";
function engancha() {
  X = window.__cg?.X; if (!X?.vista || !X.fondo) { X = null; return; } const dib = X.dibuja, gl = X.G.gl, va = gl.createVertexArray();
  gris = X.G.programa("gris", VS, GRIS); orilla = X.G.programa("orilla", VS, ORILLA);
  const tapa = (P, u) => { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); P.usa().pon({ pant: [gl.drawingBufferWidth, gl.drawingBufferHeight, X.E.dpr, 0], ...u }); gl.bindVertexArray(va); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null); };
  X.dibuja = (F) => {
    avanza(performance.now()); if (p <= 0 || !X.juego) return dib(F); if (p >= 1) return;
    if (op === "1") { const r = rumbo(p); if (r.z > 14.5) return; const J = X.juego, l = J.logo; J.logo = [l[0], l[1], 0, 0]; try { camara(r.z, r.cx, r.cy, () => dib(F)); } finally { J.logo = l; } }
    else if (op === "2") { const g = tramo(p, .01, .43), r = baja(p); if (g < 1) X.fondo(F, 0); else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(240 / 255, 243 / 255, 244 / 255, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.clearColor(0, 0, 0, 0); } if (g < 1) tapa(gris, { va: [g, X.W < 700 ? 4.5 : 5.5, .62, 0] }); camara(r.z, r.cx, r.cy, () => { X.tinta(F); if (r.z < 1) tapa(orilla, { lugar: X.lugar, ver: lim((1 - r.z) * 14) }); }); }
    else camara(1 + .10 * p, X.W * .5, X.H * .62, () => dib(F));
  };
}

// ———— lo que no es dibujo: el título, el menú, los recortes y la sección que espera ————
function acomoda() {
  const W = portada.clientWidth, H = portada.clientHeight, corre = p > 0; paso.classList.toggle("paso--corre", corre); paso.classList.toggle("paso--fuera", p >= 1);
  const t = tramo(p, 0, op === "1" ? .17 : .15); texto.style.opacity = corre ? 1 - suave(t) : ""; texto.style.translate = corre ? `0 ${(-t * H * .05).toFixed(1)}px` : "";
  let ver = 1, claro = false, recorte = "", empieza = .1;
  if (op === "1") {
    const r = X && corre ? rumbo(p) : { z: 1 }, a = tramo(r.z, 9, 13.5); claro = r.z > 2.6 || p > .5; const abre = suave(tramo(p, .60, .80)); papel.style.opacity = a * (1 - abre); fondo.style.opacity = tramo(r.z, 1.3, 2.6) * (1 - tramo(a, .9, 1)); lienzo.style.visibility = a >= 1 ? "hidden" : ""; portada.style.background = a >= 1 ? "none" : ""; papel.style.background = `rgb(${[247, 249, 251].map((v, i) => mezcla(v, [240, 243, 244][i], tramo(p, .48, .62)).toFixed(1)).join()})`; svg.style.opacity = corre && X ? 1 : 0;
    if (X && corre) { const [x0, y0] = X.lugar, k = r.e * r.z; if (trazo.__q !== r.Q) { trazo.__q = r.Q; trazo.setAttribute("d", r.Q.d); fondo.setAttribute("d", r.Q.orilla); fondo.setAttribute("stroke-width", r.Q.w * .0022); } const m = `matrix(${k} 0 0 ${k} ${r.cx + (x0 - r.cx) * r.z} ${r.cy + (y0 - r.cy) * r.z})`; trazo.setAttribute("transform", m); fondo.setAttribute("transform", m); }
    empieza = .58;
  } else { papel.style.opacity = svg.style.opacity = 0; lienzo.style.visibility = portada.style.background = ""; }
  if (op === "2") { claro = p > .085; ver = 1 - suave(tramo(p, .60, .90)); empieza = .56; }
  if (op === "3" && corre) {
    // cada columna se cierra hacia su lindero, una tras otra
    const l = [...sv.querySelectorAll(".sv__lote")], q = sec.getBoundingClientRect(), ancho = W > 860, y1 = l[0].getBoundingClientRect().top - q.top + (ancho ? -.051 * W : .884 * W), P = [];
    for (let k = 0; k < 4; k++) { const u = tramo(p, .03 + k * .075, .72 + k * .075), a = suave(lim(u * 1.05)), x1 = ancho ? l[k].getBoundingClientRect().left : k * W / 4 + (k ? 0 : l[0].querySelector("a") ? parseFloat(getComputedStyle(sv).getPropertyValue("--margen")) || 20 : 0), x = mezcla(k * W / 4, x1, a), w = mezcla(W / 4 + .5, 1.2, a) * (u >= 1 ? 0 : 1), y = mezcla(0, y1, suave(tramo(u, .10, 1))); P.push(`M${x.toFixed(2)} ${y.toFixed(2)}h${w.toFixed(2)}V${H}H${x.toFixed(2)}Z`); }
    recorte = `path("${P.join("")}")`; claro = p > .10; empieza = .16;
  }
  portada.style.clipPath = recorte; portada.style.opacity = ver < 1 ? ver : "";
  solido = claro || p >= 1; top_.classList.toggle("is-solid", solido); tono.content = solido ? "#f0f3f4" : "#005fc6";
  // la sección espera fuera de la pantalla y arranca sola en su momento; en la vista previa, cada vez que se vuelve hasta arriba
  if (p <= 0 && vio) { vio = false; listo = true; } if (p >= empieza && !vio) { vio = true; if (listo) otraVez(); } sec.style.transform = vio || p >= empieza ? "" : "translateY(130vh)";
}
function otraVez() { sv.classList.remove("en-vista"); void sv.offsetWidth; sv.classList.add("en-vista"); for (const f of sv.querySelectorAll(".lamina")) if (f.offsetWidth && f.__lamina) { const r = f.getBoundingClientRect(); if (r.top > innerHeight * 1.2) continue; f.__lamina = null; f.classList.remove("lamina--lista", "lamina--viva"); f.querySelectorAll("canvas").forEach((c) => c.remove()); window.IMAX.lamina(f).arma(); } }

// ———— el avance ————
let ant = 0; const largo = () => parseFloat(getComputedStyle(paso, "::after").height) || 1, mide = () => { L = largo(); meta = lim(scrollY / L); }; let L = largo();
function avanza(ms) { const d = Math.min(64, ms - ant); if (d < 3) return; ant = ms; if (meta === p) return; const f = meta - p; p = Math.abs(f) < .0006 ? meta : p + f * (1 - Math.exp(-d / 85)); acomoda(); visto = p; }
function cuadro(ms) { requestAnimationFrame(cuadro); if (!X && window.__cg?.info().estado === "viva") engancha(); avanza(performance.now()); }
if (window.IMAX?.poco || innerHeight < 481) { paso.classList.add("paso--quieto"); }
else { addEventListener("scroll", () => { meta = lim(scrollY / L); top_.classList.toggle("is-solid", solido); tono.content = solido ? "#f0f3f4" : "#005fc6"; }, { passive: true }); addEventListener("resize", () => { mide(); acomoda(); }); mide(); acomoda(); requestAnimationFrame(cuadro); }
// ———— el selector ————
const botones = [...D.querySelectorAll("[data-va]")], elige = (n, sube) => { op = n; paso.dataset.paso = n; botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.va === n))); if (sube) { scrollTo({ top: 0, behavior: "instant" }); try { history.replaceState(null, "", "#" + n); } catch {} } mide(); if (sube) { p = 0; meta = 0; } acomoda(); };
botones.forEach((b) => b.addEventListener("click", () => elige(b.dataset.va, true))); elige(/^#[123]$/.test(location.hash) ? location.hash.slice(1) : "1"); window.__paso = { ve: (n, v) => { op = n; scrollTo(0, 0); mide(); p = meta = v; acomoda(); }, get p() { return p; }, get X() { return X; } };
