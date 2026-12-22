// El guion: qué pasa en cada momento del recorrido. T va de 0 a FIN y depende solo del scroll; t es el reloj (para lo que se mueve solo).
import { U } from "./comun.js";
import { LOTE_S } from "./suelo.js";
import { pista, lin, paso, lim, sale, suave, mez } from "./util.js";
import { X0, Z, RENTA, MEDIDA, PUERTA } from "./mundo.js";
import { ANDENES } from "./nave.js";
import { armar, operar, ETAPAS } from "./kit.js";
import { maniobra, acomodar } from "./maniobra.js";
import { moverInterior } from "./interior.js";

export const FIN = 100;
const xr = X0 + ANDENES[1], xc = X0 + ANDENES[2], xp = X0 + 23.1, zr = Z(RENTA), zm = Z(MEDIDA);

// ------------------------------------------------------------------ Cámara: posición, a dónde mira, lente y corrimiento de la imagen
const CAM = [
  [0,    { px: 0,   py: 3.9,  pz: 92,   tx: 0,   ty: 7.4,  tz: 40,   fov: 36, sx: 0, sy: 0.03 }],
  [6,    { px: 0,   py: 3.6,  pz: 82,   tx: 0,   ty: 6.4,  tz: 30,   fov: 36, sx: 0, sy: 0.03 }],
  [10,   { px: 0,   py: 4.0,  pz: 62,   tx: 0,   ty: 5.8,  tz: 10,   fov: 38, sx: 0, sy: 0 }],
  [13.5, { px: 0,   py: 4.6,  pz: 30,   tx: 0,   ty: 5.4,  tz: -20,  fov: 40, sx: 0, sy: 0 }],
  [17,   { px: 1.6, py: 4.9,  pz: 8,    tx: 2,   ty: 4.6,  tz: -30,  fov: 40, sx: 0, sy: 0 }],
  [21,   { px: 4.6, py: 4.3,  pz: -20,  tx: 15,  ty: 3.6,  tz: -56,  fov: 44, sx: 0, sy: 0 }],
  [25,   { px: 13,  py: 9.4,  pz: -27,  tx: 45,  ty: 1.6,  tz: -57,  fov: 47, sx: 0.17, sy: 0 }],
  [28.5, { px: 23,  py: 7.4,  pz: -29,  tx: 43,  ty: 2.2,  tz: -64,  fov: 46, sx: 0.18, sy: 0 }],
  [31.2, { px: 41,  py: 3.8,  pz: -40,  tx: 44,  ty: 2.2,  tz: -68,  fov: 46, sx: 0.03, sy: 0 }],
  [33.5, { px: xc,  py: 1.75, pz: zr + 2, tx: xc - 0.2, ty: 2.4, tz: zr - 24, fov: 52, sx: 0, sy: 0 }],
  [36.5, { px: xp + 0.3, py: 2.2, pz: zr - 13, tx: xp, ty: 3.6, tz: zr - 40, fov: 54, sx: 0, sy: 0 }],
  [39.5, { px: xp,  py: 5.4,  pz: zr - 29, tx: xp, ty: 5.2, tz: zr - 60, fov: 52, sx: 0, sy: 0 }],
  [42.3, { px: xp,  py: 22,   pz: zr - 38, tx: xp, ty: 0, tz: zr - 82, fov: 46, sx: 0, sy: 0 }],
  [46,   { px: 22,  py: 34,   pz: -112, tx: 40,  ty: 0,    tz: -178, fov: 42, sx: 0.08, sy: 0 }],
  [51,   { px: -16, py: 27,   pz: -112, tx: 42,  ty: 3,    tz: -184, fov: 40, sx: 0.15, sy: 0 }],
  [58,   { px: -40, py: 19,   pz: -122, tx: 42,  ty: 5,    tz: -186, fov: 40, sx: 0.15, sy: 0 }],
  [64,   { px: -48, py: 12,   pz: -134, tx: 42,  ty: 5,    tz: -186, fov: 40, sx: 0.15, sy: 0 }],
  [69,   { px: -58, py: 20,   pz: -122, tx: 44,  ty: 13,   tz: -184, fov: 40, sx: -0.13, sy: 0 }],
  [77,   { px: -66, py: 26,   pz: -108, tx: 44,  ty: 13,   tz: -184, fov: 40, sx: -0.13, sy: 0 }],
  [81,   { px: -56, py: 48,   pz: -78,  tx: 30,  ty: 0,    tz: -168, fov: 40, sx: -0.04, sy: 0 }],
  [90,   { px: 0,   py: 140,  pz: 166,  tx: 0,   ty: 0,    tz: -44,  fov: 38, sx: 0, sy: 0.15 }],
  [100,  { px: 0,   py: 151,  pz: 177,  tx: 0,   ty: 0,    tz: -40,  fov: 38, sx: 0, sy: 0.15 }],
];
// Bruma (b0, b1), foco (fx, fz, fw, fl, ff, fs) y área de sombra (sx, sz, ss)
const AIRE = [
  [0,    { b0: 56,  b1: 128, fx: 44, fz: -100, fw: 400, fl: 400, ff: 0, fs: 30, ox: 0, oz: 26, os: 78 }],
  [8,    { b0: 56,  b1: 132, ox: 0, oz: 10, os: 72, ff: 0 }],
  [13,   { b0: 60,  b1: 160, ox: 0, oz: -26, os: 66, ff: 0 }],
  [23,   { b0: 60,  b1: 150, ox: 34, oz: -52, os: 58, ff: 0 }],
  [33,   { b0: 60,  b1: 150, ox: 44, oz: -92, os: 50, ff: 0 }],
  [42,   { b0: 60,  b1: 150, fx: 44, fz: -140, fw: 40, fl: 70, ff: 0, fs: 40, ox: 44, oz: -110, os: 74 }],
  [47,   { b0: 110, b1: 250, fx: 44, fz: -184, fw: 34, fl: 44, ff: 0.86, fs: 34, ox: 44, oz: -178, os: 66 }],
  [66,   { b0: 120, b1: 260, fx: 44, fz: -184, fw: 34, fl: 44, ff: 0.86, fs: 34, ox: 44, oz: -178, os: 66 }],
  [70,   { b0: 125, b1: 270, fx: 44, fz: -184, fw: 40, fl: 46, ff: 1, fs: 30, ox: 44, oz: -178, os: 70 }],
  [79,   { b0: 130, b1: 300, fx: 44, fz: -184, fw: 40, fl: 46, ff: 1, fs: 30, ox: 40, oz: -176, os: 78 }],
  [89,   { b0: 262, b1: 405, fx: 0, fz: -70, fw: 100, fl: 180, ff: 1, fs: 110, ox: 0, oz: -60, os: 160 }],
  [100,  { b0: 276, b1: 422, fx: 0, fz: -70, fw: 100, fl: 180, ff: 1, fs: 110, ox: 0, oz: -60, os: 160 }],
];
// Encuadre para celular (pantalla vertical): el texto va arriba y la escena abajo
const V = {
  0:    { py: 4.6, pz: 120, ty: 9.6, tz: 40, fov: 41, sy: 0.11 },
  6:    { py: 4.2, pz: 108, ty: 8.4, tz: 30, fov: 42, sy: 0.09 },
  10:   { pz: 80, ty: 6.6, fov: 45, sy: 0.03 },
  13.5: { px: 0.8, pz: 48, tx: 0.8, ty: 5.6, fov: 48 },
  17:   { px: 2.0, pz: 25, tx: 2.0, ty: 5.2, fov: 50 },
  21:   { px: 4.4, py: 5.2, pz: -21, tx: 17, tz: -58, fov: 62 },
  25:   { px: -13, py: 22, pz: -29, tx: 46, ty: 2, tz: -62, fov: 60, sy: 0.19 },
  28.5: { px: 3, py: 15, pz: -30, tx: 48, ty: 2, tz: -62, fov: 60, sy: 0.19 },
  31.2: { fov: 58, sy: 0.05 },
  33.5: { fov: 64 }, 36.5: { fov: 66 }, 39.5: { fov: 64 }, 42.3: { fov: 58 },
  46:   { px: -14, py: 74, pz: -84, tx: 42, tz: -182, fov: 54, sy: 0.18 },
  51:   { px: -58, py: 66, pz: -76, tx: 43, tz: -184, fov: 54, sy: 0.18 },
  58:   { px: -86, py: 50, pz: -82, tx: 43, tz: -184, fov: 54, sy: 0.18 },
  64:   { px: -98, py: 38, pz: -92, tx: 43, tz: -184, fov: 54, sy: 0.18 },
  69:   { px: -108, py: 44, pz: -72, tx: 44, ty: 15, tz: -184, fov: 54, sy: 0.20 },
  77:   { px: -114, py: 50, pz: -58, tx: 44, ty: 15, tz: -184, fov: 54, sy: 0.20 },
  81:   { px: -80, py: 100, pz: -10, tz: -160, fov: 54, sy: 0.14 },
  90:   { py: 266, pz: 176, tz: -46, fov: 52, sy: 0.15 },
  100:  { py: 280, pz: 186, tz: -44, fov: 52, sy: 0.15 },
};
const camara = pista(CAM), camaraV = pista(CAM.map(([t, k]) => [t, { ...k, sx: 0, ...V[t] }])), aire = pista(AIRE);

export function crearGuion(m) {
  const viaje = maniobra({ xd: xr, zd: zr, z0: 14 }), heroe = m.camion(), otros = [m.camion(true), m.camion(), m.camion(true)];
  const avance = pista([[11.5, { s: 0 }], [15.2, { s: 26.4 }], [17.0, { s: 26.4 }], [24.2, { s: viaje.largo }]]);
  const c = {}, cv = {}, a = {}, q = {}; let obraAnt = -1, rentaAnt = "", antes = null;
  const auto = U.uAuto.value;

  function aplicar(T, t, vertical = 0) {
    camara(T, c); let lejos = 1;
    if (vertical > 0) { camaraV(T, cv); const d = (o) => Math.hypot(o.px - o.tx, o.py - o.ty, o.pz - o.tz); lejos = d(c); for (const k in cv) c[k] = mez(c[k], cv[k], vertical); lejos = mez(1.25, lim(d(c) / lejos, 1, 2.2), paso(5, 11, T)); } aire(T, a); avance(T, q);
    U.uTiempo.value = t;
    a.b0 *= lejos; a.b1 *= lejos; U.uBruma.value.set(a.b0, a.b1, 0, 0); U.uFoco.value.set(a.fx, a.fz, a.fw, a.fl); U.uFocoF.value.set(a.ff, a.fs);

    // --- letras IMAX y aviso de la caseta
    m.letras.u.uEstalla.value = lin(6.4, 13.4, T); m.letras.malla.visible = m.letras.suave.visible = T < 13.6; m.letras.malla.castShadow = T < 13.6;
    m.aviso.u.uForma.value = lin(10.5, 14.6, T); m.aviso.u.uEstalla.value = lin(18.8 + 0.8 * vertical, 22.4 + 0.5 * vertical, T); m.aviso.malla.visible = m.aviso.suave.visible = T > 10.4 && T < 23;

    // --- caseta
    const ab = suave(lin(15.4, 17, T)) * 1.3; m.plumas.forEach((p) => { p.rotation.z = ab * p.userData.s; });

    // --- tráiler protagonista: llega, espera la pluma, entra al patio y se acomoda de reversa
    const e = T < 24.6 ? viaje.entrada(q.s / viaje.largo) : viaje.reversa(suave(lin(24.8, 30, T)));
    heroe.ver(T > 9 && T < 50); if (T > 9 && T < 50) auto[heroe.i].set(...acomodar(heroe, e, m.alto));

    // --- tráilers que van y vienen por su cuenta (con el reloj): terminan su recorrido aunque se siga bajando
    const dt = lim(t - (antes ?? t), 0, 0.1); antes = t; const fin = T > 79.5; let cerca = 0;
    otros.forEach((o, i) => {
      if (fin !== o.fin) { o.fin = fin; o.z = fin ? [70, -60, -230][i] : null; o.sig = t + [3.2, 13, 23][i]; }
      const s = fin && i === 1 ? -1 : 1, x = s > 0 ? -5.2 : 5.2, lejos = s > 0 ? -300 : 95;
      if (o.z === null) { if (T < 7.5 && t > o.sig && i < 2) { o.z = -72; } else { o.ver(false); return; } }
      o.z += s * (fin ? 13 : 10.5) * dt;
      if (s > 0 ? o.z > 125 : o.z < -300) { o.z = fin ? lejos : null; o.sig = t + 9; if (o.z === null) { o.ver(false); return; } }
      if (!fin && T > 24) { o.z = null; o.ver(false); return; }
      o.ver(true); auto[o.i].set(...acomodar(o, { x, z: o.z, h: s < 0 ? Math.PI : 0, c: s < 0 ? Math.PI : 0 }, m.alto));
      if (s > 0) cerca = Math.max(cerca, paso(PUERTA - 26, PUERTA - 9, o.z) * (1 - paso(PUERTA + 17, PUERTA + 24, o.z)));
    });
    m.plumas[0].rotation.z = -Math.max(ab, cerca * 1.3);

    // --- nave en renta: cortinas, interior y techo que se abre
    const co = { 2: suave(lin(29.6, 31.2, T)), 3: suave(lin(27.6, 30.6, T)) }, te = T < 47.5 ? T : 0, clave = [co[2], co[3], T > 36 && T < 47.5 ? T : 0].map((x) => x.toFixed(4)).join();
    if (clave !== rentaAnt) { rentaAnt = clave; operar(m.kit, m.tablas[RENTA], co, te > 36 ? (p) => { const dx = Math.abs(p.piv[0] - 23) / 30, dz = Math.abs(p.piv[2] + 38) / 40; return lim((te - 36.6 - (dx * 0.8 + dz * 1.5)) / 2.6); } : null); }
    m.interior.grupo.visible = T > 27 && T < 50; m.interior.crece.set(mez(zr - 4, zr - 84, lin(31, 38.6, T)), 9); if (m.interior.grupo.visible) moverInterior(m.interior, t);

    // --- obra: el lote se despeja, se traza y se arma la nave pieza por pieza
    const p = lin(44, 64, T); U.uLoteF.value = lin(41.6, 45.6, T); LOTE_S.value = paso(0.5, 0.75, p) * (1 - paso(66.5, 68.5, T) * (1 - paso(78.6, 80.2, T)));
    if (Math.abs(p - obraAnt) > 1e-5) { obraAnt = p; armar(m.kit, m.tablas[MEDIDA], p); }
    m.placa.visible = T > 45.6; m.naves["D" + MEDIDA].visible = T > 43.9;
    const g = m.grua, gs = suave(lin(43, 47, T)) * (1 - suave(lin(63.5, 66, T))); g.grupo.visible = gs > 0.001; g.grupo.scale.set(1, Math.max(0.001, gs), 1);
    g.poner(Math.PI - 0.55 + 1.15 * Math.sin((T - 46.5) * 0.62), 22 + 12 * Math.sin(T * 0.9), 13 + 7 * Math.sin(T * 1.7));

    // --- venta: la nave se levanta con todo y terreno, gira y vuelve a su lugar
    const sube = suave(lin(66, 69.5, T)) * (1 - Math.pow(lin(77.6, 80, T), 2.2)), gi = suave(lin(67, 78.4, T));
    m.hero.position.y = sube * 13; m.hero.rotation.y = 0.62 * suave(lin(66.5, 71, T)) - 1.12 * suave(lin(70.6, 75.4, T)) + 0.5 * suave(lin(75, 78.6, T));
    m.tapa.visible = p <= ETAPAS.rampa[0] || sube > 0.001;
    const s = m.senal; s.u.uForma.value = lin(68.4, 72.6, T); s.u.uEstalla.value = lin(76.8, 80.4, T); s.malla.visible = s.suave.visible = T > 68.3 && T < 80.6; s.u.uMueve.value.z = Math.atan2(c.px - 44, c.pz + 184) + 0.32 * Math.sin(t * 0.9) + (1 - suave(lin(68.4, 73.4, T))) * 5; s.u.uMueve.value.w = sube * 13 + Math.sin(t * 1.4) * 0.5;
    for (const k of ["I1", "I2", "I3"]) m.naves[k].visible = T < 45 || T > 79.6; m.naves["D" + RENTA].visible = T < 50.5 || T > 79.6;

    // --- parque completo: onda, calles encendidas, letras en las azoteas y árboles en flor
    const on = lin(79.9, 91, T); U.uOnda.value.set(44, -184, on * 260, on > 0 && on < 1 ? Math.pow(1 - on, 0.8) : 0);
    U.uRed.value.set(paso(82, 86, T), 30 + lin(82, 92, T) * 280, 0, 0);
    m.verde.u.uFlor.value = T > 79 ? 1 : 0; m.verde.u.uFlorC.value.set(44, -184, lin(80.5, 92, T) * 300, 0);
    const ll = lin(85, 94, T); for (const k in m.naves) { const l = m.naves[k].userData.letra; if (l) l[3] = lim(ll * 1.6 - (+k[1] ? 0 : 0.3) - (k[0] === "D" ? 0.15 : 0)); }
    U.uAltura.value = paso(24, 80, c.py); U.uReflejoF.value = 1 - paso(9, 34, c.py);
    return { c, a };
  }
  return { aplicar, viaje };
}
