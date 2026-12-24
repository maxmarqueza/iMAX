// Acompañamiento: las tarjetas entran una tras otra y su ícono se dibuja unos 350 ms después.
import { $, $$, alVer, quieto } from "../../comun/guion/utiles.js";
import { traza } from "./pasos.trazo.js";
const lista = $(".pasos-lista");
if (lista) {
  const iconos = $$("[data-trazo]", lista).map((c, i) => traza(c, c.dataset.trazo, { espera: 320 + i * 125 }));
  const entra = () => { lista.classList.add("ya"); iconos.forEach(i => i.arranca?.()); };
  quieto() ? entra() : alVer(lista.firstElementChild, entra, { umbral: 0, margen: "0px 0px -28% 0px" });   // cuenta con la tarjeta todavía abajo, antes de subir
}
