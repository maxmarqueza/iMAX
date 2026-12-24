// «Qué hacemos» en computadora: las cuatro maneras, una junto a otra, sobre el mismo suelo
import * as t from "./terreno.js"; import { camion, rutas, auto, rutaAuto } from "./camion.js"; import * as p from "../../comun/laminas/piezas.js"; const { PASO } = t, { mat } = p;
export default {
  tam: [1600, 680], densidad: 1.6, camara: { giro: 0, alto: 30, metros: 192, mira: [86.4, 0, 8.1] }, ajustes: { suelo: false, sol: t.SOL, calidad: .94 }, rutas: { ...rutas(), ...rutaAuto(3 * PASO) }, moviles: { ...camion(p, { pasos: 36 }), ...auto(p) },
  dibuja(M) {
    M.dentro(t.OBL, () => { t.suelo(M, -40, 230, { pozos: [33, 77, 121, 146, 168], tomas: [[20, -4], [58, -4], [150, -4]], redes: [[132, 230, -2.5, .22], [132, 230, -3.1, .22], [132, 230, -6.3, .4]] });
      t.renta(M); M.dentro(mat(PASO), () => t.venta(M)); M.dentro(mat(2 * PASO), () => t.medida(M)); M.dentro(mat(3 * PASO), () => t.parque(M)); });
  },
};
