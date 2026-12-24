// Guías: al señalar una tarjeta su emblema se borra y se vuelve a armar, de cuadros grandes a nítido.
import { $, $$, quieto, fino } from "../../comun/guion/utiles.js";
import { arma } from "../../comun/guion/cuadros.js";
if (fino() && !quieto()) for (const t of $$(".guias-tarjeta")) {
  const marco = $(".guias-emblema", t), imagen = $("img", marco); let anda = false;
  t.addEventListener("pointerenter", async () => { if (anda) return; anda = true; await arma(marco, { imagen, desde: 2, paso: 75 }); anda = false; });
}
