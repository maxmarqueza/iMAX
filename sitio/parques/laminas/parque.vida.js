// El parque trabajando: tráileres y autos entran, se detienen en la caseta, dan vuelta, atracan y salen. El reloj es el mismo para todas las vistas del parque
import { escena, plumas, PLUMAS } from "./transito.js"; import { vehiculos, piezasDe } from "./vehiculos.js";
export const DESDE = 20; const T0 = (window.__parque ||= performance.now());
export const vive = (nombre, conPlumas = true) => (V) => { const pinta = vehiculos(V, nombre); return () => { const t = (performance.now() - T0) / 1000 + DESDE, L = []; for (const v of escena(t)) L.push(...piezasDe(v, v.via)); if (conPlumas) plumas(t).forEach((u, i) => L.push({ n: i % 3 ? "plumaB" : "plumaA", x: PLUMAS[i][0], y: PLUMAS[i][1], cuadro: u, ruta: "plumas" })); pinta(L); }; };
export default vive("parque");
