// Nave desarmable: misma geometría para la nave que se recorre por dentro y la que se construye pieza por pieza.
import { Malla, P, C } from "./malla.js";
import { naveA, ANCHO, FONDO, POZO, RAMPA, HONDO, MARCOS, EJES } from "./nave.js";
import { lim, sale, caida, resorte, paso, suave } from "./util.js";

export function crearKit() {
  const lista = [], m = new Malla(), v = new Malla();
  const reg = (g, u, piv, extra) => { const id = lista.length; lista.push({ g, u: lim(u), id, ...extra }); m.pieza(id, piv); v.pieza(id, piv); return id; };
  trazo(m, reg);
  naveA(m, v, { reg });
  for (const p of lista) p.piv = m.pivotes[p.id];
  return { geo: m.geometria(true), vid: v.geometria(true), lista, malla: m };
}

// Líneas amarillas que dibujan la planta en el terreno
function trazo(m, reg) {
  const o = { c: C.amarillo, e: 0.85 }, y = 0.03, h = 0.06, w = 0.16, W = ANCHO, D = FONDO;
  const lx = (x0, x1, z, u, k = w) => { reg("trazo", u, [x0, 0, z]); m.caja(x0, y, z - k / 2, x1, h, z + k / 2, o); };
  const lz = (x, z0, z1, u, k = w) => { reg("trazo", u, [x, 0, z0]); m.caja(x - k / 2, y, z0, x + k / 2, h, z1, o); };
  lx(0, W, 0, 0, 0.3); lz(W, 0, -D, 0.12, 0.3); lx(W, 0, -D, 0.24, 0.3); lz(0, -D, 0, 0.36, 0.3);
  MARCOS.forEach((z, i) => lx(0, W, z, 0.42 + i * 0.05)); EJES.forEach((x, i) => lz(x, 0, -D, 0.5 + i * 0.07));
  lz(POZO[0], 0, RAMPA, 0.3, 0.24); lz(POZO[1], 0, RAMPA, 0.34, 0.24); lx(POZO[0], POZO[1], RAMPA, 0.44, 0.24);
  lx(-1.9, 11, 1.9, 0.5, 0.24); lz(-1.9, 1.9, -13.6, 0.56, 0.24);
  for (const z of MARCOS) for (const x of EJES) { reg("cruz", (-z / 56 + x / 90) / 1.55, [x, 0, z]); m.caja(x - 0.75, y, z - 0.75, x + 0.75, 0.3, z + 0.75, { c: C.concreto, seg: 0 }); m.caja(x - 0.42, 0.3, z - 0.42, x + 0.42, 0.42, z + 0.42, { c: C.amarillo, p: P.RIESGO, q: 5 }); }
}

// Etapas de la obra: de dónde a dónde (0..1 de la obra) y cuánto dura cada pieza
const E = {
  trazo: [0.0, 0.15, 0.07], cruz: [0.07, 0.17, 0.05], losa: [0.13, 0.26, 0.07], rampa: [0.14, 0.24, 0.10], fosa: [0.13, 0.2, 0.05], baranda: [0.22, 0.27, 0.05],
  columna: [0.21, 0.40, 0.085], armadura: [0.34, 0.52, 0.09], larguero: [0.44, 0.58, 0.07], lampara: [0.52, 0.60, 0.04],
  fondo: [0.50, 0.61, 0.075], costado: [0.52, 0.65, 0.075], bulevar: [0.56, 0.70, 0.085], frente: [0.60, 0.72, 0.06], alto: [0.65, 0.76, 0.07],
  cubierta: [0.60, 0.81, 0.09], oficina: [0.68, 0.86, 0.075], remate: [0.76, 0.88, 0.06], hoja: [0.80, 0.88, 0.04], anden: [0.80, 0.90, 0.045], marquesina: [0.86, 0.91, 0.05], equipo: [0.87, 0.95, 0.05], letrero: [0.92, 0.97, 0.05],
};
export const ETAPAS = E;

// p: avance de la obra 0..1
export function armar(kit, tabla, p) {
  for (const q of kit.lista) {
    const [a, b, d] = E[q.g], x = lim((p - (a + q.u * (b - a - d))) / d), v = q.piv, id = q.id;
    if (x <= 0) { tabla.pon(id, v, 0, 0, 0, 0, 0, 0, 0, 0, 0); continue; }
    const e = sale(x, 3), r = 1 - e, c = caida(x), luz = x < 1 ? paso(0.55, 0.72, x) * (1 - paso(0.72, 1, x)) : 0, s = Math.min(1, x * 5), t = paso(0.55, 1, x);
    switch (q.g) {
      case "trazo": { const f = 1 - paso(0.80, 0.9, p); tabla.pon(id, v, 0, 0, 0, 0, 0, 0, e * (f > 0 ? 1 : 0), 1, 0, f); break; }
      case "cruz": tabla.pon(id, v, 0, -0.34 * paso(0.2, 0.3, p), 0, 0, 0.8 * r, 0, resorte(x), 1, 0); break;
      case "losa": tabla.pon(id, v, 0, -0.25 * r, 0, 0, 0, 0, resorte(x), t, 0); break;
      case "rampa": tabla.pon(id, v, 0, 0.01 * r, 0, Math.atan(HONDO / RAMPA) * (1 - suave(x))); break;
      case "fosa": tabla.pon(id, v); break;
      case "baranda": tabla.pon(id, v, 0, -0.6 * r, 0, 0, 0, 0, 1, 1, luz, e); break;
      case "columna": tabla.pon(id, v, 0, 26 * c, 0, 0.35 * r * (q.id % 2 ? 1 : -1), 1.2 * r, 0.5 * r, s, t, luz); break;
      case "armadura": tabla.pon(id, v, 0, 22 * c, 0, 0, (q.id % 2 ? 0.9 : -0.9) * r, 0.25 * r, s, t, luz); break;
      case "larguero": tabla.pon(id, v, 0, 9 * r * r, -26 * r, 0, 0, 0, s, t, luz * 0.7); break;
      case "lampara": tabla.pon(id, v, 0, 3 * r, 0, 0, 0, 0, resorte(x), 1, 0); break;
      case "fondo": tabla.pon(id, v, 0, 0, -1.5 * r, -Math.PI / 2 * (1 - tumbo(x)), 0, 0, s, t, luz * 0.8); break;
      case "costado": tabla.pon(id, v, 1.5 * r, 0, 0, 0, 0, -Math.PI / 2 * (1 - tumbo(x)), s, t, luz * 0.8); break;
      case "bulevar": tabla.pon(id, v, -1.5 * r, 0, 0, 0, 0, Math.PI / 2 * (1 - tumbo(x)), s, t, luz * 0.8); break;
      case "frente": tabla.pon(id, v, 0, 0, 1.0 * r, Math.PI / 2 * (1 - tumbo(x)), 0, 0, s, t, luz * 0.8); break;
      case "alto": tabla.pon(id, v, 0, 15 * c, 5 * r, 0.6 * r, 0, 0, s, t, luz); break;
      case "cubierta": tabla.pon(id, v, 0, 16 * c, 0, -1.5 * r, 0.3 * r, 0.8 * r, s, t, luz * 0.9); break;
      case "oficina": tabla.pon(id, v, 0, 9 * c * (q.u > 0.3 ? 1 : 0), 0, 0, 0, 0, resorte(x), t, luz * 0.6); break;
      case "remate": tabla.pon(id, v, 0, 12 * c, 0, 0, 0.5 * r, 0.3 * r, s, t, luz); break;
      case "anden": case "marquesina": tabla.pon(id, v, 0, 0, 5 * r, 0, 0, 0, resorte(x), t, luz); break;
      case "equipo": tabla.pon(id, v, 0, 14 * c, 0, 0, 1.6 * r, 0, s, t, luz); break;
      default: tabla.pon(id, v, 0, 0, 0, 0, 0, 0, resorte(x), t, luz);
    }
  }
  tabla.lista();
}
const tumbo = (x) => { const q = suave(lim(x / 0.8)); return x > 0.8 ? 1 - 0.018 * Math.sin((x - 0.8) / 0.2 * Math.PI) : q; };

// Nave terminada; abre: cortinas {n: 0..1}; techo(i, j) → 0 cerrada … 1 abierta y fuera de vista
export function operar(kit, tabla, cortinas, techo) {
  for (const q of kit.lista) {
    const v = q.piv;
    if (q.g === "trazo" || q.g === "cruz") tabla.pon(q.id, v, 0, 0, 0, 0, 0, 0, 0);
    else if (q.g === "hoja") tabla.pon(q.id, v, 0, 3.34 * (cortinas[q.n] || 0));
    else if (q.g === "cubierta" || q.g === "equipo" || (q.paso && techo)) {
      const x = techo ? techo(q) : 0; if (x >= 1) tabla.pon(q.id, v, 0, 0, 0, 0, 0, 0, 0);
      else { const e = x * x * (3 - 2 * x), l = paso(0, 0.12, x) * (1 - paso(0.2, 0.5, x)); tabla.pon(q.id, v, 0, 15 * e, 0, 2.6 * e, 0.5 * e, -1.1 * e, 1 - paso(0.45, 1, x), 1 - e, l * 0.7); }
    } else tabla.pon(q.id, v);
  }
  tabla.lista();
}

// Terreno del lote: placa con capas que se levanta junto con la nave. Coordenadas locales de la nave.
export const LOTE = [-4.6, -60.5, 51.5, 17.5];            // x0, z0, x1, z1
export function lote(m) {
  const [x0, z0, x1, z1] = LOTE, y = 0.03, [a, b] = POZO, r = RAMPA, o = { c: "#f7f9fb", seg: 0, g: 0.2 };
  const cara = (p, q, s, t) => m.cuad([p, y, t], [s, y, t], [s, y, q], [p, y, q], o);
  cara(x0, z0, x1, -FONDO); cara(x0, -FONDO, 0, 0); cara(ANCHO, -FONDO, x1, 0); cara(x0, 0, a, r); cara(b, 0, x1, r); cara(x0, r, x1, z1);
  const capas = [[0.03, -0.45, C.hueso], [-0.45, -0.72, C.amarillo], [-0.72, -1.9, "#c9d4e0"], [-1.9, -3.6, C.tinta2]];
  for (const [t, f, c] of capas) m.caja(x0, f, z0, x1, t, z1, { c, caras: "xXzZ", seg: 0, g: 0.3 });
  m.caja(x0, -3.6, z0, x1, -3.5, z1, { c: C.tinta, caras: "y" });
  // tuberías y cimientos que asoman en el corte
  for (let i = 0; i < 9; i++) { m.cil(x0 - 0.02, -1.3, z0 + 6 + i * 8, 0.34, 0.12, "x", 12, { c: C.tinta }); }
  for (let i = 0; i < 7; i++) { m.cil(x0 + 4 + i * 8, -1.3, z1 - 0.1, 0.34, 0.14, "z", 12, { c: C.tinta }); }
  // jardín y banqueta
  m.caja(x0 + 0.3, 0.03, z0 + 0.3, -0.9, 0.14, -15, { c: C.concreto, seg: 0 }); m.caja(ANCHO + 0.9, 0.03, z0 + 0.3, x1 - 0.3, 0.14, 0, { c: C.concreto, seg: 0 });
}
