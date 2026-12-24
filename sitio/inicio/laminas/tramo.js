// Los cuatro lotes, uno por uno, para el celular: el mismo terreno del panorama, visto por tramos
import * as t from "./terreno.js"; import { mat } from "../../comun/laminas/piezas.js";
export const tramo = (dibuja, { x = 26.03, metros = 58, alto = 372, v = -2.66, suelo = {}, ...o }) => ({ tam: [390, alto], densidad: 2, camara: { giro: 0, alto: 30, metros, mira: [x, 0, v / Math.cos(Math.PI / 6)] }, ajustes: { suelo: false, sol: t.SOL, calidad: .94 }, ...o, dibuja(M) { M.dentro(t.OBL, () => { t.suelo(M, -30, 90, suelo); dibuja(M, t, mat); }); } });
