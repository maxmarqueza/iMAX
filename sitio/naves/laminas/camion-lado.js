// El tráiler de perfil que recorre los cuatro pasos de Renta
import * as p from "./piezas.js"; export default { tam: [330, 84], densidad: 3, camara: { giro: 0, alto: 6, metros: 22, mira: [0, 0, 2.1] }, ajustes: { suelo: false, calidad: .7, linea: 1.4 }, celular: { tam: [220, 56] }, dibuja(M) { p.trailer(M, -9.9, 0, -90, { tinta: .82 }); } };
