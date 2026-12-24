// La nave de la portada de Construcción: aquí sale armada, y cada capa aparte. La página las separa (capas-arma.mjs escribe dónde va cada una)
import * as o from "./obra.js"; import { CAPAS, ORDEN, JUNTA, camara } from "./capas-modelo.js";
export default { tam: [980, 850], camara, celular: { tam: [390, 350], camara: { metros: 89, mira: [26.6, 4.9, 14.6] } }, ajustes: { suelo: false, calidad: .5 }, densidad: 1.8, moviles: Object.fromEntries(ORDEN.map((k) => [k, { dibuja: (M) => CAPAS[k](M) }])), dibuja(M) { for (const k of ORDEN) M.dentro(o.mat(...JUNTA[k]), () => CAPAS[k](M)); } };
