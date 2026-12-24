// La maniobra completa: llega, se acomoda, entra de reversa, espera y se va. Se repite cuando el patio ya quedó libre, así que nunca brinca
import { escena } from "./transito.js"; import { vehiculos, piezasDe } from "./vehiculos.js"; import { RUMBOS_DE } from "./cerca.js"; const DE = 122, DURA = 85;
export default (V) => { const pinta = vehiculos(V, "patio", RUMBOS_DE.patio); return (t) => { const L = []; for (const v of escena(DE + ((t + 2) % DURA))) if (v.quien.startsWith("s4") && v.y < 60 && v.x > 190) L.push(...piezasDe(v, v.via)); pinta(L); }; };
