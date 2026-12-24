// Obra real: tres renglones durante 3 s, lo que quedó hecho durante 3.7 s, y otra vez. Solo corre mientras se ve y siempre empieza por la lista.
import { $, alVer, quieto } from "../../comun/guion/utiles.js";
const escena = $(".obra-escena");
if (escena) {
  const CICLO = [["lista", 3000], ["hecho", 3700], ["sale", 300]]; let reloj = 0;
  const pon = i => { const [estado, dura] = CICLO[i]; escena.dataset.estado = estado; reloj = setTimeout(pon, dura, (i + 1) % CICLO.length); };
  if (quieto()) escena.dataset.estado = "hecho";
  else alVer(escena, (_, ve) => { clearTimeout(reloj); if (ve) pon(0); else escena.dataset.estado = "reposo"; }, { una: false, umbral: .1 });
}
