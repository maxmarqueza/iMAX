import { tramo } from "./tramo.js"; import * as p from "../../comun/laminas/piezas.js";
export default tramo((M, t) => { M.dentro(p.mat(-t.PASO), () => t.venta(M)); t.medida(M); }, { v: -1.7, suelo: { pozos: [33] } });
