// Glosario: el documento compartido y, en cada palabra, un dibujo con su pieza en azul.
import { $$, alVer } from "../../../comun/guion/utiles.js";
import { documento } from "../../../comun/documento/index.js";
documento();
alVer($$(".glosa"), g => g.classList.add("ya"), { umbral: .4 });
