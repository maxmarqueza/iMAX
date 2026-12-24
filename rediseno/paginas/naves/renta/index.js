// Renta de naves: la plantilla mueve la hoja y los pasos; las escenas están en escenas.js y la frase de WhatsApp en frase.js
import { $ } from "../../../comun/guion/utiles.js";
import { servicio } from "../../../comun/servicio/servicio.js";
import { escenas } from "./escenas.js";
import { frase } from "./frase.js";
servicio(escenas($(".sv-tablero")));
frase($(".rt-frase"), $(".sv-tablero"));
