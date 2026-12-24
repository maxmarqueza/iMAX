// El paso 4, en chico: la misma lámina del proceso
import e from "./e4b-estructura.js"; import * as m from "./etapas-modelo.js"; export default { ...e, tam: [320, 172], camara: { ...m.camara, metros: 138 }, celular: { tam: [170, 92], camara: { metros: 138 } }, densidad: 2, moviles: {}, rutas: {}, ajustes: { ...m.ajustes, calidad: .55 } };
