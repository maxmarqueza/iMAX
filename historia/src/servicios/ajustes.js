// Los ajustes de «Qué hacemos» en un solo lugar
import { desde } from "../reticula/vista.js"; import { PLACA } from "./lotes.js";
const [a, b, c, d] = PLACA, PTS = [[a, b, -1.1], [c, b, -1.1], [a, d, 0], [c, d, 0]], lim = (v) => Math.min(1, Math.max(0, v));
// los cuatro lotes se ven con la misma cámara: así, al transformarse uno en otro, el terreno no se mueve
export const TOMA = { ...desde({ giro: 43, alto: 29, dist: 230, mira: [28, -4, 3] }), cerca: 60, lejos: 420, marco: (W, H) => ({ puntos: PTS, trato: 230, cerca: 60, lejos: 420, k: (w) => W * .955 / w, cen: W * .5, aba: H - 3 }) };
export const Q = { radio: [.36, .46], fuerza: 1, aire: 1.25, cuerpo: .75, orilla: 1, onda: 1, cada: 7.2 };
export const radioDe = (w) => Q.radio[0] + (Q.radio[1] - Q.radio[0]) * lim((w - 180) / 560);          // en dibujos chicos la partícula es más fina
// a: los cuatro a la vez; por turnos uno se deshace y se vuelve a armar · b: uno solo que se transforma en el siguiente
export const FORMA = 3.4, RITMO = { a: { entra: .42, vel: 1.3, pausa: 8.5, va: 1.7 }, b: { vel: 1.25, queda: 6.4, cambia: 3.1 } };
// corriente: hilos por fila de dibujos, partículas por hilo, metros… todo en px de pantalla
export const HILOS = { n: 46, por: 2300, vel: .05, tinta: .6 };
