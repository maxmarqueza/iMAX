// Naves del parque. Coordenadas locales: x va del bulevar (0) hacia adentro (ANCHO), z de la fachada de andenes (0) hacia
// atrás (-FONDO), y hacia arriba. Las naves del lado izquierdo se construyen en espejo.
import { Malla, P, C } from "./malla.js";
import { VIVA } from "./comun.js";

export const ANCHO = 48, FONDO = 56, ALTO = 13, HONDO = 1.25, RAMPA = 14;
export const POZO = [12.2, 46.6];                              // de dónde a dónde corre la rampa de andenes (x)
export const ANDENES = [15, 19.7, 24.4, 29.1, 33.8, 38.5, 43.2];

// Recortes del atlas (los llena atlas.js); aquí solo se leen
export const A = {};

// ------------------------------------------------------------------ Partes que se repiten
export function anden(m, x, n, { hoja = true, hueco = false } = {}) {
  const o = { c: C.goma, g: 0.08, seg: 0 };
  m.caja(x - 1.95, 0, 0, x - 1.47, 3.95, 0.62, o);
  m.caja(x + 1.47, 0, 0, x + 1.95, 3.95, 0.62, o);
  m.caja(x - 1.95, 3.35, 0, x + 1.95, 4.05, 0.74, o);
  m.caja(x - 1.98, 0, 0.3, x - 1.90, 3.95, 0.66, { c: C.amarillo, g: 0.2 });
  m.caja(x + 1.90, 0, 0.3, x + 1.98, 3.95, 0.66, { c: C.amarillo, g: 0.2 });
  if (hoja) m.cuad([x - 1.47, 0, 0.07], [x + 1.47, 0, 0.07], [x + 1.47, 3.36, 0.07], [x - 1.47, 3.36, 0.07], { c: C.hueso, p: P.CORTINA, g: 0.35 });
  // topes amarillos y plataforma
  m.caja(x - 1.35, -0.55, 0, x - 0.95, -0.02, 0.22, { c: C.amarillo });
  m.caja(x + 0.95, -0.55, 0, x + 1.35, -0.02, 0.22, { c: C.amarillo });
  if (!hueco) m.caja(x - 0.9, -0.10, 0, x + 0.9, -0.02, 0.34, { c: C.acero });
  // lámpara y número
  m.caja(x - 0.42, 4.72, 0, x + 0.42, 4.86, 0.5, { c: C.tinta }); m.caja(x - 0.36, 4.66, 0.08, x + 0.36, 4.72, 0.46, { c: C.luz, e: 1 });
  if (A.num) { m.caja(x - 0.46, 5.35, 0, x + 0.46, 6.27, 0.05, { c: C.amarillo }); m.calca([x - 0.46, 5.35, 0.06], [x + 0.46, 5.35, 0.06], [x + 0.46, 6.27, 0.06], [x - 0.46, 6.27, 0.06], A.num[n], { c: C.amarillo }); }
}

export function rampa(m, x0 = POZO[0], x1 = POZO[1], R = null) {
  const L = RAMPA, h = HONDO, piso = { c: "#e9edf2", p: P.ASFALTO, g: 0.1, seg: 2.4 };
  m.cuad([x0, -h, 0], [x0, 0, L], [x1, 0, L], [x1, -h, 0], piso);
  if (R) R("fosa", 0, [0, 0, 0]);
  m.cuad([x0, -h, 0], [x1, -h, 0], [x1, 0, 0], [x0, 0, 0], { c: C.concreto, seg: 2.4 });
  m.cuad([x0, -h, L], [x0, -h, 0], [x0, 0, 0], [x0, 0, L], { c: C.concreto, seg: 2.4 }); m.cuad([x1, -h, 0], [x1, -h, L], [x1, 0, L], [x1, 0, 0], { c: C.concreto, seg: 2.4 });
  if (R) R("baranda", 0, [(x0 + x1) / 2, 0, L / 2]);
  for (const s of [x0 - 0.18, x1 + 0.18]) {
    m.caja(s - 0.18, 0, 0, s + 0.18, 0.42, L + 0.3, { c: C.amarillo, p: P.RIESGO, q: 12, seg: 0, g: 0.2 });
    for (let z = 0.6; z < L; z += 2.2) m.caja(s - 0.04, 0.42, z - 0.04, s + 0.04, 1.32, z + 0.04, { c: C.amarillo });
    m.caja(s - 0.04, 1.26, 0.4, s + 0.04, 1.34, L - 0.4, { c: C.amarillo }); m.caja(s - 0.03, 0.84, 0.4, s + 0.03, 0.90, L - 0.4, { c: C.amarillo });
  }
}

// Persona sencilla con casco
export function persona(m, x, y, z, ry = 0, { casco = true, chaleco = true, sentada = false } = {}) {
  m.dentro({ x, y, z, ry }, () => {
    const h = sentada ? 0.45 : 0.86;
    if (!sentada) { m.cil(-0.1, 0, 0, 0.085, 0.86, "y", 6, { c: C.tinta }); m.cil(0.1, 0, 0.04, 0.085, 0.86, "y", 6, { c: C.tinta }); }
    m.cil(0, h, 0, 0.19, 0.60, "y", 8, { c: chaleco ? C.amarillo : C.acero }, 0.235);
    m.cil(-0.27, h + 0.08, 0, 0.06, 0.5, "y", 6, { c: chaleco ? C.tinta2 : C.acero }); m.cil(0.27, h + 0.08, 0, 0.06, 0.5, "y", 6, { c: chaleco ? C.tinta2 : C.acero });
    m.esfera(0, h + 0.76, 0, 0.125, { c: "#c99a78" }, 8, 6);
    if (casco) { m.esfera(0, h + 0.79, 0, 0.155, { c: C.blanco, g: 0.5 }, 8, 4, 0, 0.5); m.cil(0, h + 0.78, 0.03, 0.19, 0.03, "y", 8, { c: C.blanco }); }
  });
}

// Oficinas de dos pisos en la esquina: marco blanco, vidrio de piso a techo y gente adentro. gm recibe los vidrios.
export function oficina(m, gm, reg = null) {
  const R = reg || (() => {});
  const x0 = -1.9, x1 = 11, z1 = 1.9, z0 = -13.6, H = 9.8, e = 4.7;
  const b = { c: C.blanco, g: 0.3, seg: 2.6 };
  R("oficina", 0.95, [4.5, H, -6]);
  m.caja(x0 - 0.7, H - 0.62, z0 - 0.3, x1 + 0.3, H, z1 + 0.7, b);                                 // losa de azotea
  m.caja(x0 - 0.7, H, z0 - 0.3, x0 - 0.45, H + 0.35, z1 + 0.7, b); m.caja(x0 - 0.45, H, z1 + 0.45, x1 + 0.3, H + 0.35, z1 + 0.7, b);
  m.caja(x0 - 0.7, H - 0.74, z0 - 0.3, x0 - 0.58, H - 0.62, z1 + 0.7, { c: C.amarillo }); m.caja(x0 - 0.7, H - 0.74, z1 + 0.58, x1 + 0.3, H - 0.62, z1 + 0.7, { c: C.amarillo });
  R("oficina", 0.4, [4.5, e, -6]);
  m.caja(x0 - 0.16, e - 0.42, z0, x1, e, z1 + 0.16, b);                                            // entrepiso
  R("oficina", 0, [4.5, 0, -6]);
  m.caja(x0 - 0.3, 0, z0, x1, 0.22, z1 + 0.3, { c: C.concreto, seg: 2.6 });
  R("oficina", 0.2, [4.5, 0, -6]);
  // muros del fondo, claros y cálidos
  const muro = { c: "#eef2f6", seg: 2.6, e: 0.28 }, H2 = H - 0.62;
  m.cuad([5.2, 0.22, z0 + 0.1], [5.2, 0.22, -4.4], [5.2, H2, -4.4], [5.2, H2, z0 + 0.1], { ...muro, ui: 1 });
  m.cuad([5.2, 0.22, -4.4], [x1 - 0.1, 0.22, -4.4], [x1 - 0.1, H2, -4.4], [5.2, H2, -4.4], muro);
  m.cuad([x0, 0.22, z0 + 0.1], [5.2, 0.22, z0 + 0.1], [5.2, H2, z0 + 0.1], [x0, H2, z0 + 0.1], muro);
  m.cuad([x1 - 0.1, 0.22, -4.4], [x1 - 0.1, 0.22, z1], [x1 - 0.1, H2, z1], [x1 - 0.1, H2, -4.4], { ...muro, ui: 1 });
  // plafones con luz
  for (const y of [e - 0.44, H2 - 0.02]) for (let z = z0 + 1.6; z < z1 - 0.6; z += 2.4) m.caja(x0 + 0.9, y - 0.05, z, 4.6, y, z + 0.28, { c: C.luz, e: 1, caras: "yxXzZ" });
  for (const y of [e - 0.44, H2 - 0.02]) for (let x = 6.4; x < x1 - 0.8; x += 2.2) m.caja(x, y - 0.05, -3.4, x + 0.28, y, z1 - 0.7, { c: C.luz, e: 1, caras: "yxXzZ" });
  // escritorios, pantallas y personas
  R("oficina", 0.7, [4.5, 0.2, -6]);
  const mesa = (x, y, z, r) => m.dentro({ x, y, z, ry: r }, () => {
    m.caja(-0.8, 0.70, -0.38, 0.8, 0.76, 0.38, { c: C.madera, e: 0.15 }); m.caja(-0.74, 0, -0.34, -0.68, 0.7, 0.34, { c: C.tinta }); m.caja(0.68, 0, -0.34, 0.74, 0.7, 0.34, { c: C.tinta });
    m.caja(-0.34, 0.86, -0.2, 0.34, 1.28, -0.16, { c: C.tinta }); m.caja(-0.3, 0.9, -0.16, 0.3, 1.24, -0.15, { c: "#bfe0ff", e: 1 });
    m.caja(-0.26, 0.42, 0.5, 0.26, 0.5, 1.0, { c: C.tinta2 }); m.caja(-0.26, 0.5, 0.94, 0.26, 1.06, 1.0, { c: C.tinta2 });
  });
  for (const [y, k] of [[e, 0], [0.22, 1]]) {
    for (let i = 0; i < 4; i++) mesa(0.2 + (i % 2) * 2.6, y, -11 + Math.floor(i / 2) * 4.2 + k, i % 2 ? 0.0 : Math.PI);
    for (let i = 0; i < 2; i++) mesa(6.8 + i * 2.4, y, -1.4, Math.PI / 2);
  }
  persona(m, 3.6, e, -4.6, 1.9, { casco: false, chaleco: false }); persona(m, 1.2, e, 0.7, 2.6, { casco: true }); persona(m, 8.6, e, 0.5, 0.3, { casco: false, chaleco: false });
  persona(m, 4.4, 0.22, -8.4, -1.2, { casco: false, chaleco: false });
  // manguetería
  R("oficina", 0.55, [4.5, 0, -6]);
  const pal = { c: C.noche, g: 0.4 };
  for (let z = z0; z <= z1 + 0.01; z += (z1 - z0) / 9) m.caja(x0 - 0.07, 0.22, z - 0.05, x0 + 0.07, H2, z + 0.05, pal);
  for (let i = 0; i <= 7; i++) { const x = x0 + (x1 - x0) * i / 7; m.caja(x - 0.05, 0.22, z1 - 0.07, x + 0.05, H2, z1 + 0.07, pal); }
  for (const y of [2.9, e + 2.7]) { m.caja(x0 - 0.05, y, z0, x0 + 0.05, y + 0.08, z1, pal); m.caja(x0, y, z1 - 0.05, x1, y + 0.08, z1 + 0.05, pal); }
  // acceso: marco delgado con su filo amarillo
  m.caja(x0 - 1.9, 0, -8.6, x0, 0.12, -3.6, { c: C.concreto });
  const pt = (a, b, c, d) => { m.caja(x0 - 0.75, a, b, x0 - 0.05, c, d, { c: C.blanco, g: 0.3 }); m.caja(x0 - 0.78, a, b, x0 - 0.75, c, d, { c: C.amarillo }); };
  pt(0.12, -8.0, 3.4, -7.8); pt(0.12, -4.4, 3.4, -4.2); pt(3.4, -8.0, 3.62, -4.2);
  // vidrios
  R("oficina", 0.8, [4.5, 0, -6]);
  if (gm) {
    gm.cuad([x0, 0.22, z0], [x0, 0.22, z1], [x0, H2, z1], [x0, H2, z0], {}); gm.cuad([x0, 0.22, z1], [x1, 0.22, z1], [x1, H2, z1], [x0, H2, z1], {});
  }
}

export function azotea(m, y = 12.25, { orilla = 0.35, fondo = FONDO } = {}) {
  m.cuad([orilla, y, -orilla], [ANCHO - orilla, y, -orilla], [ANCHO - orilla, y, -fondo + orilla], [orilla, y, -fondo + orilla], { c: "#e9eef3", p: P.CUBIERTA, seg: 3.2, g: 0.2 });
  equipos(m, y);
}
export const LAMINAS = [12, 14];                               // láminas del techo (a lo ancho, a lo largo) en la portada viva
export function equipos(m, y = 12.25, reg = null, donde = [[12.6, -9.2], [35, -20.8], [23.8, -40.2], [35, -48]]) {
  donde.forEach(([x, z], i) => {
    if (reg) reg("equipo", i / 3, [x, y, z]);
    m.caja(x - 1.6, y + 0.3, z - 1.1, x + 1.6, y + 1.9, z + 1.1, { c: C.aceroClaro, p: P.PANEL, q: 11, g: 0.3 });
    m.cil(x - 0.7, y + 1.9, z, 0.52, 0.16, "y", 14, { c: C.tinta }); m.cil(x + 0.7, y + 1.9, z, 0.52, 0.16, "y", 14, { c: C.tinta });
    m.caja(x - 1.4, y, z - 0.9, x + 1.4, y + 0.3, z + 0.9, { c: C.tinta });
  });
}

// ------------------------------------------------------------------ Nave tipo A: clase A, muro de puntos con el nombre.
// Con reg() se construye desarmable: cada pieza queda numerada para poder armarla o abrirla. kit agrega la estructura interior.
export const MARCOS = Array.from({ length: 8 }, (_, i) => -0.6 - i * 7.8286), EJES = [0.6, 16.2, 31.8, 47.4];
export function naveA(m, gm, { reg = null, numero = 0 } = {}) {
  const W = ANCHO, D = FONDO, kit = !!reg, R = reg || (() => {}), s = 3;
  const tinta = { c: C.tinta2, g: 0.5, seg: s }, dentro = { c: "#eef2f6", g: 0.15, p: P.LAMINA, q: 10, seg: s }, canto = { c: C.concreto };
  if (kit) estructura(m, R);
  // --- fachada al bulevar (cara -x), 6 paneles de 7 m
  for (let i = 0; i < 6; i++) {
    const a = -14 - i * 7, b = a - 7; R("bulevar", i / 5, [0, 0, (a + b) / 2]);
    m.caja(-0.14, 0, b, 0, 1.2, a, { c: C.concreto, p: P.PANEL, q: 70, seg: s, caras: "xYz" });
    m.cuad([0, 1.2, b], [0, 1.2, a], [0, 10.2, a], [0, 10.2, b], { ...tinta, p: P.PUNTOS, u0: b + D });
    m.cuad([0.12, 10.2, b], [0.12, 10.2, a], [0.12, 11.45, a], [0.12, 11.45, b], { c: C.tinta, p: P.VENTANA, q: 16, g: 0.8, u0: b + D });
    if (kit) { m.cuad([0.3, 0, a], [0.3, 0, b], [0.3, 11.45, b], [0.3, 11.45, a], { ...dentro, u0: -a }); m.cuad([0, 0, a], [0.3, 0, a], [0.3, 11.45, a], [0, 11.45, a], canto); m.cuad([0.3, 0, b], [0, 0, b], [0, 11.45, b], [0.3, 11.45, b], canto); }
  }
  R("bulevar", 0.05, [0, 9.2, -7]);
  m.cuad([0, 9.2, -14], [0, 9.2, 0], [0, 10.2, 0], [0, 10.2, -14], tinta); m.cuad([0.12, 10.2, -14], [0.12, 10.2, 0], [0.12, 11.45, 0], [0.12, 11.45, -14], { c: C.tinta, p: P.VENTANA, q: 16, g: 0.8, u0: D - 14 });
  // --- fachada de andenes (cara +z): un panel por andén, con su hueco
  const bajo = { c: C.hueso, p: P.PANEL, q: 47, seg: 0 };
  const tramos = [[11, 12.65, 0], ...ANDENES.map((x, i) => [x - 2.35, x + 2.35, i + 1]), [45.55, W, 0]];
  tramos.forEach(([a, b, n], i) => {
    R("frente", i / 8, [(a + b) / 2, 0, 0]); const o = { ...bajo, u0: a - 12.65 };
    if (!n) { m.cuad([a, 0, 0], [b, 0, 0], [b, 5, 0], [a, 5, 0], o); if (kit) m.cuad([b, 0, -0.25], [a, 0, -0.25], [a, 5, -0.25], [b, 5, -0.25], dentro); }
    else {
      const x = ANDENES[n - 1], h = 3.36, e = 1.47;
      m.cuad([a, 0, 0], [x - e, 0, 0], [x - e, 5, 0], [a, 5, 0], o); m.cuad([x + e, 0, 0], [b, 0, 0], [b, 5, 0], [x + e, 5, 0], { ...o, u0: o.u0 + 2.35 + e }); m.cuad([x - e, h, 0], [x + e, h, 0], [x + e, 5, 0], [x - e, 5, 0], { ...o, u0: o.u0 + 2.35 - e, v0: h });
      if (kit) {
        const f = -0.25; m.cuad([x - e, 0, f], [a, 0, f], [a, 5, f], [x - e, 5, f], dentro); m.cuad([b, 0, f], [x + e, 0, f], [x + e, 5, f], [b, 5, f], dentro); m.cuad([x + e, h, f], [x - e, h, f], [x - e, 5, f], [x + e, 5, f], dentro);
        m.cuad([x - e, 0, 0], [x - e, 0, f], [x - e, h, f], [x - e, h, 0], { c: C.amarillo }); m.cuad([x + e, 0, f], [x + e, 0, 0], [x + e, h, 0], [x + e, h, f], { c: C.amarillo }); m.cuad([x - e, h, f], [x + e, h, f], [x + e, h, 0], [x - e, h, 0], { c: C.tinta });
      }
    }
  });
  for (let i = 0; i < 5; i++) {
    const a = 11 + i * 7.4, b = a + 7.4; R("alto", i / 4, [(a + b) / 2, 5, 0]);
    m.cuad([a, 5, 0], [b, 5, 0], [b, 10.2, 0], [a, 10.2, 0], { ...tinta, p: P.LAMINA, u0: i * 7.4 });
    m.cuad([a, 10.2, -0.12], [b, 10.2, -0.12], [b, 11.45, -0.12], [a, 11.45, -0.12], { c: C.tinta, p: P.VENTANA, q: 16, g: 0.8, u0: a });
    m.caja(a, 4.88, 0, b, 5.02, 0.16, { c: C.amarillo });
    if (kit) { m.cuad([b, 5, -0.25], [a, 5, -0.25], [a, 11.45, -0.25], [b, 11.45, -0.25], dentro); m.cuad([b, 5, 0], [b, 5, -0.25], [b, 11.45, -0.25], [b, 11.45, 0], canto); m.cuad([a, 5, -0.25], [a, 5, 0], [a, 11.45, 0], [a, 11.45, -0.25], canto); }
    if (!kit && i === 1 && A.logoB) m.calca([19.6, 6.0, 0.03], [31, 6.0, 0.03], [31, 9.65, 0.03], [19.6, 9.65, 0.03], A.logoB, { c: C.tinta2, g: 0.4, q: 1 });
    if (kit && (i === 1 || i === 2)) { const k = i === 1 ? 0 : 1; if (A.logoB) { const x = 19.6 + k * 0, L = A.logoB, um = L[0] + (L[2] - L[0]) * ((25.8 - 19.6) / 11.4); if (!k) m.calca([19.6, 6.0, 0.03], [25.8, 6.0, 0.03], [25.8, 9.65, 0.03], [19.6, 9.65, 0.03], [L[0], L[1], um, L[3]], { c: C.tinta2, g: 0.4, q: 1 }); else m.calca([25.8, 6.0, 0.03], [31, 6.0, 0.03], [31, 9.65, 0.03], [25.8, 9.65, 0.03], [um, L[1], L[2], L[3]], { c: C.tinta2, g: 0.4, q: 1 }); } }
  }
  R("alto", 0, [5.5, 9.2, 0]); m.cuad([0, 9.2, 0], [11, 9.2, 0], [11, 10.2, 0], [0, 10.2, 0], { ...tinta, p: P.LAMINA }); m.cuad([0, 10.2, -0.12], [11, 10.2, -0.12], [11, 11.45, -0.12], [0, 11.45, -0.12], { c: C.tinta, p: P.VENTANA, q: 16, g: 0.8 });
  // --- costado y espalda
  for (let i = 0; i < 7; i++) {
    const a = -i * 8, b = a - 8; R("costado", i / 6, [W, 0, (a + b) / 2]); m.cuad([W, 0, a], [W, 0, b], [W, 11.45, b], [W, 11.45, a], { ...tinta, p: P.LAMINA, u0: -a });
    if (kit) { m.cuad([W - 0.3, 0, b], [W - 0.3, 0, a], [W - 0.3, 11.45, a], [W - 0.3, 11.45, b], dentro); m.cuad([W - 0.3, 0, a], [W, 0, a], [W, 11.45, a], [W - 0.3, 11.45, a], canto); m.cuad([W, 0, b], [W - 0.3, 0, b], [W - 0.3, 11.45, b], [W, 11.45, b], canto); }
  }
  for (let i = 0; i < 6; i++) {
    const a = W - i * 8, b = a - 8; R("fondo", i / 5, [(a + b) / 2, 0, -D]); m.cuad([a, 0, -D], [b, 0, -D], [b, 11.45, -D], [a, 11.45, -D], { ...tinta, p: P.LAMINA, u0: W - a });
    if (kit) { m.cuad([b, 0, -D + 0.3], [a, 0, -D + 0.3], [a, 11.45, -D + 0.3], [b, 11.45, -D + 0.3], dentro); m.cuad([a, 0, -D + 0.3], [a, 0, -D], [a, 11.45, -D], [a, 11.45, -D + 0.3], canto); m.cuad([b, 0, -D], [b, 0, -D + 0.3], [b, 11.45, -D + 0.3], [b, 11.45, -D], canto); }
  }
  // --- remate blanco con su filo amarillo
  const r = { c: C.blanco, g: 0.3, seg: s }, e = 0.42, y0 = 11.45, y1 = ALTO;
  for (let i = 0; i < 4; i++) { const a = e - i * (D + 2 * e) / 4, b = a - (D + 2 * e) / 4; R("remate", i / 7, [0, y0, (a + b) / 2]); m.caja(-e, y0, b, 0.35, y1, a, r); m.caja(-e - 0.05, y0 + 0.12, b, -e, y0 + 0.30, i ? a : a + 0.05, { c: C.amarillo }); }
  for (let i = 0; i < 4; i++) { const a = 0.35 + i * (W - 0.7) / 4, b = a + (W - 0.7) / 4; R("remate", (i + 4) / 7, [(a + b) / 2, y0, 0]); m.caja(a, y0, -0.35, b, y1, e, r); m.caja(i ? a : -e, y0 + 0.12, e, i < 3 ? b : W + e, y0 + 0.30, e + 0.05, { c: C.amarillo }); }
  for (let i = 0; i < 4; i++) { const a = e - i * (D + 2 * e) / 4, b = a - (D + 2 * e) / 4; R("remate", i / 7, [W, y0, (a + b) / 2]); m.caja(W - 0.35, y0, b, W + e, y1, a, r); }
  R("remate", 0.8, [W / 2, y0, -D]); m.caja(0.35, y0, -D - e, W - 0.35, y1, -D + 0.35, r);
  // --- cubierta en 42 hojas, con sus tragaluces
  const fina = VIVA && kit, [nx, nz] = fina ? LAMINAS : [6, 7], a = 47.3 / nx, b = 55.3 / nz;
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = 0.35 + i * a, z = -0.35 - j * b, y = 12.25; R("cubierta", (i / (nx - 1) + j / (nz - 1)) / 2, [x + a / 2, y, z - b / 2], { i, j });
    m.cuad([x, y, z], [x + a, y, z], [x + a, y, z - b], [x, y, z - b], { c: "#e9eef3", p: P.CUBIERTA, seg: 3.4, g: 0.2, u0: i * a, v0: j * b });
    if (kit) { m.cuad([x, y - 0.14, z - b], [x + a, y - 0.14, z - b], [x + a, y - 0.14, z], [x, y - 0.14, z], fina ? { c: C.amarillo, e: 0.35 } : { c: "#f3f6f9", e: 0.25 }); m.caja(x, y - 0.14, z - b, x + a, y, z, { c: C.concreto, caras: "xXzZ" }); }
    if (fina) { if ((i % (nx - 1) === 0 && j % 3 === 2) || (j % (nz - 1) === 0 && i % 3 === 2)) { const cx = x + a / 2, cz = z - b / 2; m.caja(cx - 0.85, y, cz - 1.35, cx + 0.85, y + 0.34, cz + 1.35, { c: "#f7fbff", Y: { c: "#cfe3fb", e: 0.5, g: 0.8 } }); } }
    else if ((i === 1 || i === 3 || i === 5 || i === 0) && j % 2 === 0 || (j % 2 && (i === 2 || i === 4))) { const cx = x + a / 2, cz = z - b / 2; m.caja(cx - 0.8, y, cz - 2.9, cx + 0.8, y + 0.3, cz + 2.9, { c: "#f7fbff", Y: { c: "#dcecff", e: 0.55, g: 0.6 } }); }
  }
  equipos(m, 12.25, reg ? R : null, fina ? [[5.6, -5.2], [42.6, -5.2], [5.6, -50.8], [42.6, -50.8]] : undefined);
  // --- oficina, marquesina, andenes, rampa
  R("oficina", 0, [4.5, 0, -6]); oficina(m, gm, reg ? R : null);
  R("marquesina", 0, [29.5, 5, 0]);
  m.caja(12.6, 4.98, 0, 46.4, 5.16, 2.38, { c: C.blanco, g: 0.3, seg: s, caras: "xXyYz" }); m.caja(12.6, 4.84, 2.38, 46.4, 5.2, 2.5, { c: C.tinta });
  for (let x = 12.65; x < 47; x += 4.7) m.viga([x, 7.2, 0], [x, 5.16, 2.4], 0.07, 0.07, { c: C.tinta });
  ANDENES.forEach((x, i) => { R("anden", i / 6, [x, 0, 0]); anden(m, x, i + 1, { hoja: !kit }); if (kit) { R("hoja", i / 6, [x, 3.36, -0.1], { n: i + 1 }); m.caja(x - 1.46, 0, -0.14, x + 1.46, 3.4, -0.08, { c: C.hueso, p: P.CORTINA, g: 0.35 }); } });
  R("rampa", 0, [0, 0, RAMPA]); rampa(m, POZO[0], POZO[1], reg ? R : null);
  if (A.nave && numero) { R("letrero", 0, [40.3, 7.9, 0]); m.calca([36, 6.4, 0.03], [44.6, 6.4, 0.03], [44.6, 9.4, 0.03], [36, 9.4, 0.03], A.nave[numero], { c: C.tinta2, g: 0.4, q: 1 }); }
}

// Losa, columnas, armaduras y largueros
function estructura(m, R) {
  const W = ANCHO, D = FONDO, ac = { c: C.hueso, g: 0.4 }, am = { c: C.amarillo, g: 0.4 };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const a = i * W / 4, b = -j * D / 4; R("losa", (i + j) / 6, [a + W / 8, 0, b - D / 8]); m.caja(a + 0.03, -0.3, b - D / 4 + 0.03, a + W / 4 - 0.03, 0.02, b - 0.03, { c: "#f1f4f7", g: 0.95, seg: 3, caras: "xXYzZ" }); }
  MARCOS.forEach((z, j) => {
    EJES.forEach((x, i) => {
      R("columna", (j + i * 0.35) / 8.05, [x, 0, z]); m.caja(x - 0.24, 0.02, z - 0.24, x + 0.24, 10.3, z + 0.24, { ...ac, seg: 3 }); m.caja(x - 0.42, 0.02, z - 0.42, x + 0.42, 0.12, z + 0.42, { c: C.acero });
      m.caja(x - 0.26, 0.12, z - 0.26, x + 0.26, 1.3, z + 0.26, { c: C.amarillo, p: P.RIESGO, q: 6 });
    });
    for (let i = 0; i < 3; i++) {
      const a = EJES[i], b = EJES[i + 1], y0 = 10.35, y1 = 11.85, n = 6, o = { ...ac, abierta: true }; R("armadura", (j + i * 0.4) / 7.8, [(a + b) / 2, y0, z]);
      m.viga([a, y1, z], [b, y1, z], 0.2, 0.16, ac); m.viga([a, y0, z], [b, y0, z], 0.2, 0.16, ac);
      for (let k = 0; k < n; k++) { const p = a + (b - a) * k / n, q = a + (b - a) * (k + 1) / n, mm = (p + q) / 2; m.viga([p, y0, z], [mm, y1, z], 0.1, 0.1, o); m.viga([mm, y1, z], [q, y0, z], 0.1, 0.1, o); }
    }
  });
  for (let j = 0; j < 7; j++) for (let g = 0; g < 3; g++) { const a = MARCOS[j], b = MARCOS[j + 1]; R("larguero", (j + g * 0.3) / 6.6, [EJES[g] + 7.8, 11.98, (a + b) / 2], { paso: g === 1 && j === 4 }); for (let k = 0; k < 6; k++) { const x = EJES[g] + 0.2 + k * 2.6; m.viga([x, 12.02, a], [x, 12.02, b], 0.1, 0.2, { c: C.aceroClaro, abierta: true }); } }
  // lámparas colgantes entre pasillos
  for (let j = 0; j < 7; j++) { const z = (MARCOS[j] + MARCOS[j + 1]) / 2; R("lampara", j / 6, [24, 10.2, z]); for (const x of [11.1, 17.1, 23.1, 29.1, 35.1, 41.1]) { m.caja(x - 0.12, 9.9, z - 1.7, x + 0.12, 9.98, z + 1.7, { c: C.luz, e: 1 }); m.caja(x - 0.16, 9.98, z - 1.75, x + 0.16, 10.06, z + 1.75, { c: C.hueso }); } }
}

// ------------------------------------------------------------------ Nave tipo B: lámina blanca con dientes de sierra, como las de IMAX
export function naveB(m, gm, { numero = 2 } = {}) {
  const W = ANCHO, D = FONDO, s = 3, n = 4, t = D / n, yb = 9.6, yp = 13.6;
  const lam = { c: C.blanco, p: P.LAMINA, g: 0.35, seg: s };
  const sierra = []; for (let i = 0; i < n; i++) { sierra.push([-i * t, yb], [-i * t, yp], [-(i + 1) * t, yb]); }
  // costados: rectángulo y, encima, los dientes
  m.caja(-0.14, 0, -D, 0, 1.2, -13.6, { c: C.concreto, p: P.PANEL, seg: s, caras: "xYz" });
  m.cuad([0, 0, -D], [0, 0, -13.6], [0, yb, -13.6], [0, yb, -D], lam); m.cuad([0, 9.2, -13.6], [0, 9.2, 0], [0, yb, 0], [0, yb, -13.6], lam); m.cuad([W, 0, 0], [W, 0, -D], [W, yb, -D], [W, yb, 0], lam);
  for (let i = 0; i < n; i++) {
    const a = -i * t, b = -(i + 1) * t, pts = [[b, yb], [a, yb], [a, yp]];
    m.perfil(pts, "zy", 0, W, { ...lam, canto: false });
    // vidrio al frente del diente y cubierta que baja hacia atrás
    m.cuad([0.4, yb, a], [W - 0.4, yb, a], [W - 0.4, yp - 0.35, a], [0.4, yp - 0.35, a], { c: C.tinta, p: P.VENTANA, q: 16, g: 0.9 });
    m.caja(-0.3, yp - 0.35, a - 0.3, W + 0.3, yp + 0.1, a + 0.35, { c: C.tinta2, g: 0.4 });
    m.caja(-0.3, yp - 0.35, a + 0.35, W + 0.3, yp - 0.2, a + 0.4, { c: C.amarillo });
    m.cuad([-0.3, yp + 0.02, a], [W + 0.3, yp + 0.02, a], [W + 0.3, yb + 0.02, b], [-0.3, yb + 0.02, b], { c: "#e9eef3", p: P.CUBIERTA, seg: s, g: 0.2 });
    m.caja(-0.35, yb - 0.1, b, 0.05, yb + 0.25, b + 0.3, { c: C.tinta2 });
  }
  // columnas blancas y ventanas del lado del bulevar
  for (let z = -14; z >= -D; z -= 7) m.caja(-0.42, 0, z - 0.28, 0, yb, z + 0.28, { c: C.hueso, seg: 0 });
  for (let z = -14; z > -D + 1; z -= 7) { m.caja(-0.08, 5.6, z - 5.9, 0, 7.8, z - 1.1, { c: C.tinta, p: P.VENTANA, q: 16, g: 0.8, caras: "xyYzZ" }); m.caja(-0.2, 7.8, z - 6.1, 0, 7.95, z - 0.9, { c: C.tinta }); }
  // fachada de andenes: rodapié de ladrillo claro, lámina arriba
  m.cuad([11, 0, 0], [W, 0, 0], [W, 5.0, 0], [11, 5.0, 0], { c: C.concreto, p: P.PANEL, q: 47, seg: s });
  m.cuad([11, 5.0, 0], [W, 5.0, 0], [W, yb, 0], [11, yb, 0], lam); m.cuad([0, 9.2, 0], [11, 9.2, 0], [11, yb, 0], [0, yb, 0], lam);
  m.cuad([W, 0, -D], [0, 0, -D], [0, yb, -D], [W, yb, -D], lam);
  m.caja(11.2, 4.88, 0, W, 5.02, 0.16, { c: C.amarillo });
  oficina(m, gm);
  m.caja(12.6, 4.98, 0, 46.4, 5.16, 2.5, { c: C.tinta2, g: 0.3, seg: s });
  for (let x = 12.65; x < 47; x += 4.7) m.viga([x, 7.2, 0], [x, 5.16, 2.4], 0.07, 0.07, { c: C.tinta });
  ANDENES.forEach((x, i) => anden(m, x, i + 1));
  rampa(m);
  if (A.logo) m.calca([20, 5.95, 0.03], [30.2, 5.95, 0.03], [30.2, 9.2, 0.03], [20, 9.2, 0.03], A.logo, { c: C.blanco, g: 0.3, q: 1 });
  if (A.naveT) m.calca([36, 5.95, 0.03], [44.6, 5.95, 0.03], [44.6, 8.95, 0.03], [36, 8.95, 0.03], A.naveT[numero], { c: C.blanco, g: 0.3, q: 1 });
}
