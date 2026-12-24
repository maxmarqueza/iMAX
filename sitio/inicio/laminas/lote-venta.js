import { tramo } from "./tramo.js"; import { auto, rutas } from "./camion.js"; import * as p from "../../comun/laminas/piezas.js"; const { contra } = rutas();
export default tramo((M, t) => { M.dentro(p.mat(-t.PASO), () => t.renta(M, { quieto: true })); t.venta(M); M.dentro(p.mat(t.PASO), () => t.medida(M)); }, { suelo: { pozos: [33], tomas: [[14, -4]] }, rutas: { contra }, moviles: auto(p) });
