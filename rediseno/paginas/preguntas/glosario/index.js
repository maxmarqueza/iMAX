// Glosario: el documento compartido y, en cada palabra, un dibujo con su pieza en azul.
import { $, $$, alVer } from "../../../comun/guion/utiles.js";
import { documento } from "../../../comun/documento/index.js";
documento();
const cuantas = $("[data-cuantas]"); if (cuantas) cuantas.textContent = $$(".documento-tema section[id]").length;   // el número se cuenta solo
alVer($$(".glosa"), g => g.classList.add("ya"), { umbral: .4 });
