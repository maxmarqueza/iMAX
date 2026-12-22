// Etiquetas que siguen a su lugar en el parque, y naves que se levantan al pasar el cursor en la vista aérea.
import { Vector3 } from "three";
import { springValue } from "motion";
import { X0, Z, PUERTA } from "./mundo.js";
import { ANCHO, FONDO, ALTO, ANDENES } from "./nave.js";
import { CAP } from "./interfaz.js";
import { lim } from "./util.js";

const X = (l, x) => (l === "D" ? X0 + x : -X0 - x), DESDE = 93;
// texto, punto del mundo y desde qué momento (en celular solo las que caben)
const FIJAS = [
  { t: "Acceso controlado", p: [0, 9.6, PUERTA], de: 93.5 },
  { t: "Patios y andenes", p: [X("I", ANDENES[5]), 0.6, Z(1) + 11], de: 94.4, min: 560 },
  { t: "Vialidad interna", p: [0, 0.6, -86], de: 95.2, min: 860 },
  { t: "Oficinas", p: [X("D", 5), 9.5, Z(1) + 1], de: 96, min: 860 },
];
const NAVES = { D1: ["Nave en renta", "renta"], I1: ["Nave en venta", "venta"], I0: ["Nave a la medida", "medida"], D0: ["Nave en renta", "renta"], D2: ["Nave a la medida", "medida"], I2: ["Nave en venta", "venta"] };

export function crearEtiquetas(raiz, m, ui) {
  const escena = raiz.querySelector(".hist__escena"), v = new Vector3(), o = new Vector3(), d = new Vector3();
  const pin = (t, c = "") => { const e = document.createElement("div"); e.className = "hist__pin " + c; e.textContent = t; e.setAttribute("aria-hidden", "true"); escena.append(e); return e; };
  const lista = FIJAS.map((f) => ({ ...f, e: pin(f.t), k: 0, v: 0 }));
  const cajas = Object.keys(NAVES).map((k) => { const z = Z(+k[1]), a = X(k[0], 0), b = X(k[0], ANCHO); return { k, x0: Math.min(a, b), x1: Math.max(a, b), z0: z - FONDO, z1: z, y: 0, v: 0, g: m.naves[k] }; });
  // la etiqueta de la nave persigue al cursor con resorte
  const guia = pin("", "hist__pin--nave"), gx = springValue(0, { stiffness: 380, damping: 30 }), gy = springValue(0, { stiffness: 380, damping: 30 }), gk = springValue(0, { stiffness: 420, damping: 24 });
  let sobre = null, activo = false, ancho = 0;
  function tocar(cam) {                                              // nave bajo el cursor (caja contra rayo)
    const p = ui.punto; if (!p.dentro) return null; d.set(p.x, p.y, 0.5).unproject(cam).sub(cam.position).normalize(); o.copy(cam.position); let mejor = null, cerca = 1e9;
    for (const c of cajas) { let a = 0, b = 1e9; for (const [s, q, i, j] of [[o.x, d.x, c.x0, c.x1], [o.y, d.y, 0, ALTO], [o.z, d.z, c.z0, c.z1]]) { const u = (i - s) / q, w = (j - s) / q; a = Math.max(a, Math.min(u, w)); b = Math.min(b, Math.max(u, w)); } if (a < b && a < cerca) { cerca = a; mejor = c; } }
    return mejor;
  }
  escena.addEventListener("click", (e) => { if (sobre && activo && !e.target.closest("a, button")) ui.ir(CAP[NAVES[sobre.k][1]][2]); });
  function mover(T, t, cam, W, H, dt) {
    activo = T > DESDE; const n = activo && !ui.punto.boton ? tocar(cam) : null;
    if (n !== sobre) {
      if (n) { guia.textContent = NAVES[n.k][0]; ancho = guia.offsetWidth; if (!sobre) { gx.jump(ui.punto.px); gy.jump(ui.punto.py); } }
      sobre = n; gk.set(n ? 1 : 0); escena.style.cursor = n ? "pointer" : "";
    }
    if (n) { gx.set(ui.punto.px); gy.set(ui.punto.py); }
    const g = gk.get(); if (g > 0.005 || guia._v) { guia._v = g > 0.005; guia.style.opacity = lim(g * 1.4); guia.style.transform = `translate3d(${(gx.get() - ancho / 2).toFixed(1)}px, ${(gy.get() - 58 + (1 - g) * 14).toFixed(1)}px, 0) scale(${(0.75 + 0.25 * g).toFixed(3)})`; }
    for (const c of cajas) {                                         // resorte: sube, se pasa tantito y se asienta
      const meta = c === sobre ? 4.4 : 0; if (!c.y && !c.v && !meta) continue;
      const pasos = Math.max(1, Math.ceil(dt / 0.008)), h = dt / pasos; for (let i = 0; i < pasos; i++) { c.v += ((meta - c.y) * 150 - c.v * 17) * h; c.y += c.v * h; }
      if (!meta && Math.abs(c.y) < 0.004 && Math.abs(c.v) < 0.01) c.y = c.v = 0; if (T < 80) c.y = c.v = 0; c.g.position.y = c.y;
    }
    for (const f of lista) {
      const meta = T > f.de ? 1 : 0, h = Math.min(dt, 0.03); f.v += ((meta - f.k) * 170 - f.v * 19) * h; f.k += f.v * h;
      if (f.k < 0.01 && !meta) { if (f.on) { f.on = false; f.e.style.opacity = 0; } continue; }
      f.on = true; v.set(...f.p).project(cam); const w = f.w || (f.w = f.e.offsetWidth), x = (v.x * 0.5 + 0.5) * W, y = (0.5 - v.y * 0.5) * H, fuera = x < w / 2 + 8 || x > W - w / 2 - 8 || W < (f.min || 0);
      f.e.style.opacity = fuera ? 0 : lim(f.k * 1.6); f.e.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - 46 + (1 - f.k) * 16).toFixed(1)}px, 0) scale(${(0.7 + 0.3 * f.k).toFixed(3)})`;
    }
  }
  return { mover, get sobre() { return sobre?.k; }, cajas, fijar(T) { for (const f of lista) { f.k = T > f.de ? 1 : 0; f.v = 0; } } };
}
