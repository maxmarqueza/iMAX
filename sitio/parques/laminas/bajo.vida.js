// Arriba pasan tráileres y autos por el carril de atrás; abajo, cada red lleva lo suyo: agua y drenaje despacio, energía y datos a brincos cortos y rápidos
import { REDES } from "./redes.js";
const MAR = "#0c2249", VAN = [["trailer", 8.2, 0, 14.4], ["auto", 9.4, 46, 14.4], ["autoC", 9.4, 92, 14.4]], LARGO = 170;
export default (V) => {
  const img = [...document.querySelectorAll(".lamina img")].find((i) => /\/bajo(-m)?\.webp/.test(i.currentSrc || i.src)), c = document.createElement("canvas"), x = c.getContext("2d"); c.className = "lamina__vida"; c.setAttribute("aria-hidden", "true"); img.closest("picture").after(c); let k = 1; const mide = () => { const d = Math.min(2, devicePixelRatio || 1); k = img.clientWidth * d / V.J.w; c.width = Math.round(img.clientWidth * d); c.height = Math.round(img.clientHeight * d); }; mide(); new ResizeObserver(mide).observe(img);
  // [red, altura del lomo del tubo, y de la cara que se ve, velocidad, largo del trazo, cada cuántos metros, grueso]
  const F = [["agua", .55, -.42, 2.2, 2.6, 7, 2.2], ["drenaje", 1, -.92, -1.3, 3.6, 10, 3], ["energia", .55, -.74, 13, 2.4, 19, 2.2], ["datos", .39, -.56, 21, 1.3, 11, 1.8]], borde = (u) => { const w = V.J.w, b = V.celular ? 23 : 130; return Math.min(1, Math.max(0, (Math.min(u, w - u) - b * .3) / b)); };
  return (t) => {
    x.clearRect(0, 0, c.width, c.height); x.strokeStyle = MAR; x.lineCap = "round"; const ancho = V.celular ? 24 : 58;
    for (const [n, dz, dy, v, l, paso, g] of F) { const R = REDES[n], y = R.y + dy, z = R.z + dz, m = Math.ceil(2 * ancho / paso); for (let i = 0; i <= m; i++) { const p = -ancho + ((((i * paso + t * v) % (m * paso)) + m * paso) % (m * paso)), a = V.lugar(p, y, z), b = V.lugar(p + l, y, z), f = Math.min(borde(a[0]), borde(b[0])); if (f <= 0) continue; x.globalAlpha = f * .95; x.lineWidth = g * k * (V.celular ? .47 : 1); x.beginPath(); x.moveTo(a[0] * k, a[1] * k); x.lineTo(b[0] * k, b[1] * k); x.stroke(); } } x.globalAlpha = 1;
    for (const [n, v, d, y] of VAN) { const p = ((t * v + d) % LARGO) - LARGO / 2, u = V.lugar(p, y, 0)[0]; V.pon(n, { x: p, y, z: 0, ruta: "calle", alfa: borde(u) }); }
  };
};
