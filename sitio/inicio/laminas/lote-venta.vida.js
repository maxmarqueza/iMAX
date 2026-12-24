import { F, KX } from "./sesgo.js";
export default ({ pon }) => (t) => { const v = (t + 1) % 17, x = 66 - v * 8.4, y = -40.4; if (x > -12) pon("auto", { x: x + KX * (y - F), y, ruta: "contra", cuadro: 0 }); };
