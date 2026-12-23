// El dibujo que eligió Max («Trazo fino»), a color. Misma nave, misma toma y mismo fondo en las tres: A blanco y marino · B azul acero · C piedra y grafito · D como la A, grabada con líneas (solo esa, para comparar)
import { NC, CL, GR } from "../reticula/modelo.js"; import { escena } from "../reticula/nave.js"; import { OPS as SO, base, corta } from "../sobria/opciones.js"; import { deEscena, ID } from "./colores.js";
// tinta: qué tan cerrados van los puntos en cada pieza (0 a 1)
const armar = (tinta) => () => { const M0 = corta(escena({ ...base, verde: false }), -31).M, ids = M0.c.map((c) => { const o = new Uint8Array(c.length / NC); for (let i = 0; i < o.length; i++) o[i] = deEscena(c, i * NC); return o; }), e = SO.c.escena(); if (e.M.c[0].length !== M0.c[0].length) throw new Error("la escena no coincide");
  e.ids = ids; e.ejes = e.M.c.map((c) => { const o = new Uint8Array(c.length / NC); for (let i = 0; i < o.length; i++) { const k = i * NC, x = Math.abs(c[k + 4] * c[k + 8] - c[k + 5] * c[k + 7]), y = Math.abs(c[k + 5] * c[k + 6] - c[k + 3] * c[k + 8]), z = Math.abs(c[k + 3] * c[k + 7] - c[k + 4] * c[k + 6]); o[i] = z > x && z > y ? 0 : x > y ? 1 : 2; } return o; }); e.tinta = (l, i) => tinta[ids[l][i]]; return e; };
const T = (o) => { const a = new Array(22).fill(0); for (const k in o) a[ID[k]] = o[k]; return a; }, PAG = "#f0f3f4";
const A = { hoja: "#ffffff", muro: "#fbfcfd", franja: "#1d3a6b", techo: "#eef2f5", blanco: "#ffffff", tragaluz: "#7ea3cb", vidrio: "#5d8cbf", oscuro: "#26303d", cortina: "#e4eaf0", interior: "#f1e3c8", marino: "#1c3c74", acero: "#5f86b0", claro: "#eef1f4", piso: PAG, pano: "#fbfcfd", mueble: "#6b5a49", llanta: "#272d36", raya: "#9db1c9", puerta: "#dfe7ef", madera: "#b88a58", cabina: "#24508f", cristal: "#22324a" };
const B = { ...A, muro: "#6a8fb7", cabina: "#f4f6f8", franja: "#e9eef3", pano: "#14305f", techo: "#e6ecf1", tragaluz: "#9cc0e2", vidrio: "#7fa9d2", puerta: "#24457c", cortina: "#c9d6e3", acero: "#44688f" };
const C = { ...A, muro: "#d8d1c6", pano: "#39434f", franja: "#39434f", blanco: "#fbfaf7", claro: "#eceded", techo: "#edecea", puerta: "#f4f1eb", cabina: "#39434f", acero: "#8a8f96", cortina: "#e6e1d7", tragaluz: "#8fa9c2", vidrio: "#6f93b8" };
// en celular la nave baja un poco para llenar mejor la pantalla
const toma = { ...SO.c.toma, marco(W, H, t) { const m = SO.c.toma.marco(W, H, t); if (W / H < 1.02) m.arr += (H - t[3]) * .055; return m; } };
const com = { ...SO.c, toma, luz: "c", radio: [.38, .42], cuerpo: 1, linea: 1.02, pag: PAG };
export const OPS = {
  a: { ...com, escena: armar(T({ muro: .07, franja: .42, tragaluz: .4, vidrio: .1, oscuro: .5, marino: .45, acero: .3, cortina: .05, puerta: .1, techo: .015, mueble: .4, madera: .15 })), pal: A, logo: "tinta" },
  b: { ...com, escena: armar(T({ muro: .22, franja: .05, pano: .3, tragaluz: .35, vidrio: .1, oscuro: .5, marino: .45, acero: .35, cortina: .1, puerta: .4, techo: .015, mueble: .4, madera: .15 })), pal: B, logo: "hoja" },
  c: { ...com, escena: armar(T({ muro: .12, pano: .25, franja: .4, tragaluz: .4, vidrio: .1, oscuro: .5, marino: .45, acero: .3, cortina: .05, puerta: .08, techo: .015, mueble: .4, madera: .15 })), pal: C, logo: "hoja", neutra: 1 },
  d: { ...com, escena: armar(T({ muro: .30, pano: .16, blanco: .3, claro: .2, franja: .42, tragaluz: .4, vidrio: .12, oscuro: .5, marino: .45, acero: .3, cortina: .08, puerta: .12, techo: .16, mueble: .4, madera: .2 })), pal: A, logo: "tinta", grabado: 1 },
};
