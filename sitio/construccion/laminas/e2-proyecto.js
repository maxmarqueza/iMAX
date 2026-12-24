// Etapa 2: la nave ya existe en el plano, dibujada en su lugar sobre las curvas del terreno
import * as o from "./obra.js"; import * as e from "./etapas-modelo.js"; const z = o.loma;
export default { tam: [820, 425], camara: e.camara, celular: e.celular, ajustes: e.ajustes, densidad: 2, dibuja(M) { e.predio(M, z); o.terreno(M, e.B, z, { solo: "lineas", g: .5, t: .34 }); e.alambre(M); e.linderos(M, () => 0, { mojon: false, g: .8 }); } };
