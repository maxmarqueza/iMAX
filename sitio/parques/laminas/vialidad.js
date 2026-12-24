// De cerca: el bulevar a lo largo, con sus dos sentidos, camellón, banquetas y alumbrado
import { parque } from "./parque.js"; import { flotaDe } from "./flota.js"; import { RUMBOS_DE, carriles } from "./cerca.js";
export default { tam: [760, 1000], densidad: 1.1, camara: { giro: 80, alto: 34, metros: 50, mira: [98, 126.5, 0] }, ajustes: { borde: 80, calidad: 0.12 }, celular: { tam: [226, 242], camara: { metros: 42 }, ajustes: { borde: 19, calidad: 0.08 } }, rutas: carriles(30, 160), moviles: flotaDe(RUMBOS_DE.vialidad), dibuja(M) { parque(M); } };
