// La jornada de la portada: cuatro cuadros, se apaga y vuelve a empezar. Se detiene cuando no se ve.
import { quieto } from "../../../comun/guion/utiles.js";
const DURA = { 1: 2600, 2: 1700, 3: 1600, 4: 3900, 0: 700 };
export function jornada(caja) {
  let b = 0, reloj = 0, corre = false;
  const pon = n => { b = n; caja.classList.toggle("se-apaga", n === 0 && corre); caja.dataset.b = n; };
  const sigue = () => { reloj = setTimeout(() => { pon(b === 4 ? 0 : b + 1); sigue(); }, DURA[b]); };
  return {
    entra() { if (corre) return; corre = true; if (quieto()) return pon(4); if (!b) pon(1); sigue(); },
    sale() { corre = false; clearTimeout(reloj); }
  };
}
