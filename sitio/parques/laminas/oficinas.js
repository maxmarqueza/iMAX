// De cerca: las oficinas de una nave, con su acceso y su estacionamiento aparte del patio
import { parque } from "./parque.js";
export default { tam: [900, 640], densidad: 1.4, camara: { giro: 24, alto: 25, metros: 60, mira: [33, 184, 3] }, ajustes: { borde: 80, calidad: 0.14 }, celular: { tam: [226, 192], camara: { metros: 48, mira: [30, 180, 3] }, ajustes: { borde: 21, calidad: 0.12 } }, dibuja(M) { parque(M); } };
