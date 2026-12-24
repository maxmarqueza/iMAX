// Renta de naves: la plantilla mueve la hoja y los pasos; las escenas están en escenas.js y la frase de WhatsApp en frase.js
import { $, quieto } from "../../../comun/guion/utiles.js";
import { servicio } from "../../../comun/servicio/servicio.js";
import { escenas } from "./escenas.js";
import { frase } from "./frase.js";
// en celular la cuarta tarjeta toma el lugar de la tercera, que es más alta: la columna baja despacio en vez de brincar
let alto = 0; const portada = (_, m) => { const y = m.firstElementChild.offsetTop, d = alto - y; if (alto && d && Math.abs(d) < 60 && !quieto()) m.animate({ translate: [`0 ${d}px`, "0 0"] }, { duration: 800, easing: "cubic-bezier(.16, 1, .3, 1)" }); alto = y; };
servicio({ ...escenas($(".sv-tablero")), portada });
frase($(".rt-frase"), $(".sv-tablero"));
