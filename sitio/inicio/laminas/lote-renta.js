import { tramo } from "./tramo.js"; import { camion, rutas } from "./camion.js"; import * as p from "../../comun/laminas/piezas.js";
export default tramo((M, t) => { t.renta(M); M.dentro(p.mat(t.PASO), () => t.venta(M)); }, { suelo: { pozos: [33], tomas: [[20, -4]] }, rutas: rutas(), moviles: camion(p, { pasos: 22 }) });
