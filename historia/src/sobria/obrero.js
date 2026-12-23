// El obrero: arma su propia copia de la escena y reparte los puntos fuera de la página
import { OPS } from "./opciones.js"; import { piezas } from "./piezas.js"; import { reparte } from "./reparte.js";
let C = null; onmessage = ({ data }) => { if (data.luz) { const O = OPS[data.op], { M } = O.escena(), mv = []; let nm = 0; for (const [, p, v] of piezas(O)) { mv.push([p.c[0], nm, v]); nm += v; } C = { M, mv, O, luz: data.luz }; return; } const R = reparte(C, data.p); R.donde = "aparte"; postMessage({ turno: data.turno, R }, [R.f.buffer, R.d.buffer]); };
