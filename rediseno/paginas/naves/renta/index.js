import { jornada } from "./jornada.js"; import { tablero } from "./escenas.js";
const j = jornada(document.querySelector(".rt-jornada")), t = tablero(document.querySelector(".rt-tablero")); window.__t = t; window.__j = j; j.entra(); t.ve(new URLSearchParams(location.search).get("p") || "mueves");
import { frase } from "./frase.js"; frase(document.querySelector(".rt-frase"), document.querySelector(".rt-tablero"));
