// El parque en planta, para el inicio: el plano maestro, con su tránsito
import { parque, RUTAS } from "./parque.js"; import { flota, plumas } from "./flota.js";
// desde arriba no se ve el rótulo: basta una caja
const { cajaL, ...sinRotulo } = flota;
export default { tam: [1400, 872], densidad: 1.3, camara: { giro: 0, alto: 89.9, metros: 448, mira: [161, 118, 0] }, ajustes: { borde: 26, calidad: 0.12 }, celular: { tam: [209, 365], camara: { giro: -90, metros: 262, mira: [156, 118, 0] }, ajustes: { borde: 20, calidad: 0.03 } }, rutas: RUTAS(), moviles: sinRotulo, dibuja(M) { parque(M); } };
