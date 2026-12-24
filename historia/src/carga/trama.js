// La trama con que sale la portada: el azul parejo se abre en cuadritos de 2 px o poco más (en celular, un poco más chicos), toda la pantalla a la vez y en el orden de una matriz de 8×8, así que en cualquier momento se ve una retícula pareja y muy fina. Es la misma del video de referencia de Max, medida cuadro por cuadro
// Va en un lienzo aparte, encima de la portada, con un punto por cuadrito: no le cuesta nada al equipo
const FINO = +new URLSearchParams(location.search).get("fino") || 2.5;
const ORDEN = Array.from({ length: 64 }, (_, i) => { const y = i >> 3, x = (i & 7) ^ y; let r = 0; for (let b = 0; b < 3; b++) r = r << 2 | ((x >> b) & 1) << 1 | ((y >> b) & 1); return r; });
export function crearTrama(raiz, azul) {
  const c = document.createElement("canvas"), x = c.getContext("2d"), t = document.createElement("canvas"), tx = t.getContext("2d"); t.width = t.height = 8; c.className = "cg__trama"; c.setAttribute("aria-hidden", "true"); raiz.querySelector(".pr__lienzo").after(c); let n = 0;
  return {
    // todo azul (o todo abierto)
    cubre(todo = true) { const d = devicePixelRatio || 1, m = Math.max(2, Math.round((raiz.clientWidth < 700 ? 1.67 : FINO) * d)) / d; c.width = Math.ceil(raiz.clientWidth / m); c.height = Math.ceil(raiz.clientHeight / m); c.style.width = c.width * m + "px"; c.style.height = c.height * m + "px"; c.hidden = false; n = todo ? 0 : 64; if (todo) { x.fillStyle = azul; x.fillRect(0, 0, c.width, c.height); } },
    // cuántos de cada 64 cuadritos ya se ven
    pon(k) { if (k === n) return; tx.clearRect(0, 0, 8, 8); tx.fillStyle = azul; for (let i = 0; i < 64; i++) if (ORDEN[i] >= Math.min(k, n) && ORDEN[i] < Math.max(k, n)) tx.fillRect(i & 7, i >> 3, 1, 1); x.globalCompositeOperation = k > n ? "destination-out" : "source-over"; x.fillStyle = x.createPattern(t, "repeat"); x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = "source-over"; n = k; },
    quita() { c.hidden = true; },
  };
}
