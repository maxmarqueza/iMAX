// Opción B, «Letras vivas»: IMAX hecho de miles de esferas con física. Se apartan con el cursor, estallan con un clic,
// se juntan si dejas presionado, un tráiler las tumba y vuelven, y cambian a tráiler, llave o nave en obra según el verbo del título.
import { Group, Mesh, Vector2, Vector3, Vector4 } from "three";
import { Malla, C } from "../malla.js";
import { U } from "../comun.js";
import { material, vidrio, sombra } from "../material.js";
import { naveA, naveB, ANCHO, FONDO } from "../nave.js";
import { caja, tractor, PERNO } from "../camion.js";
import { pisoDePuntos, copas } from "../esferas.js";
import { crearSuelo, planoDelParque } from "../suelo.js";
import { acomodar } from "../maniobra.js";
import { lim, mez, paso, sale, suave } from "../util.js";
import { crearMotor, crearPuntero } from "./motor.js";
import { crearFisica } from "./fisica.js";
import { crearOndas } from "./ondas.js";
import { figura, enElPiso, TAM } from "./figuras.js";

const ZL = 48;                                                   // plano donde viven las letras
export function crearLetras({ lienzo, chico, alto, sombraAMano, nivel = 0, esferas }) {
  const M = crearMotor({ lienzo, chico, sombraAMano, nivel, mapa: chico ? 2048 : 4096 }), { escena, cam, r } = M;
  M.medir();
  // ------------------------------------------------------------------ Escenario
  const mat = material(), mv = vidrio(), ms = sombra();
  const poner = (g, padre = escena, m = mat, sm = ms) => { const o = new Mesh(g, m); o.receiveShadow = true; if (sm) { o.castShadow = true; o.customDepthMaterial = sm; } padre.add(o); return o; };
  // naves al fondo, fuera de foco: de perfil, para que se lean los techos de dientes de sierra; en medio queda el bulevar
  const geos = [], cajas = [], sin = [], ZF = -12; for (const l of [1, -1]) for (const f of [naveB, naveA]) { const m = new Malla(), v = new Malla(); m.dentro({ sx: l }, () => v.dentro({ sx: l }, () => f(m, v))); geos.push([m.geometria(), v.geometria()]); }
  // x: esquina junto al bulevar · lado: -1 izquierda, 1 derecha · tipo
  for (const [x, l, t] of [[alto ? -8 : -15, -1, 0], [alto ? 8 : 15, 1, 0], [-78, -1, 1], [78, 1, 1]]) {
    const q = geos[(l > 0 ? 2 : 0) + t], g = new Group(); g.position.set(x, 0, ZF); g.rotation.y = l > 0 ? -Math.PI / 2 : Math.PI / 2; poner(q[0], g).castShadow = false; const v = poner(q[1], g, mv, null); v.renderOrder = 5; escena.add(g);
    const a = Math.min(x, x + l * FONDO), b = Math.max(x, x + l * FONDO); cajas.push([a, ZF - ANCHO, b, ZF, 0.5]); sin.push([a - 1, ZF - ANCHO - 1, b + 1, ZF + 2]);
  }
  U.uPlanoR.value.set(-210, -120, 420, 240); U.uPlano.value = planoDelParque(cajas, sin);
  const suelo = crearSuelo([]); escena.add(suelo);
  const puntos = pisoDePuntos(chico ? 90 : 132, chico ? 84 : 96), centro = puntos.userData.centro; escena.add(puntos); centro.set(0, 40);
  const arb = []; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) arb.push({ x: s * (18 + i * 13), z: 1 + (i % 2) * 6, h: 5 + (i % 3) * 0.5, r: 2.3 + (i % 2) * 0.35 });
  const tr = new Malla(); for (const t of arb) tr.cil(t.x, 0, t.z, 0.14, t.h - 0.6, "y", 7, { c: C.tinta }, 0.07); poner(tr.geometria()); const verde = copas(arb, chico ? 90 : 170); escena.add(verde.malla);
  M.ocultos.push(suelo, puntos);

  // ------------------------------------------------------------------ Esferas con física y ondas del piso
  const [TX, TY] = TAM[alto ? "m" : "d"], F = crearFisica(r, { TX, TY, z: ZL, ancho: alto ? 16 : 28, alto: 10 }); escena.add(F.malla);
  const O = crearOndas(r, { x0: -72, z0: 10, ancho: 144, largo: 78, celda: chico ? 0.9 : 0.6 });
  const figs = {}, hacer = (t) => (figs[t] ||= figura(esferas, t, TX, TY, { z: ZL })), piso = enElPiso(hacer("palabra"), TX, TY, { z: ZL, ancho: alto ? 11 : 21 }); F.limpiar(); O.limpiar(); F.poner(piso);

  // ------------------------------------------------------------------ Tráilers de verdad
  const gt = new Malla(), gc = new Malla(); tractor(gt, { color: C.amarillo }); caja(gc); const ggt = gt.geometria(), ggc = gc.geometria(), cam1 = { tractor: poner(ggt), caja: poner(ggc), x: 999, v: 0, d: 1 }, cam2 = { tractor: poner(ggt), caja: poner(ggc), x: 40 };
  const plano = () => 0; cam1.tractor.visible = cam1.caja.visible = false;
  const pasar = (d = 1) => { if (cam1.v) return; cam1.d = d; cam1.x = -d * (alto ? 40 : 58); cam1.v = 15.5; cam1.tractor.visible = cam1.caja.visible = true; };

  // ------------------------------------------------------------------ Estado
  const P = crearPuntero(cam), E = { t: 0, verbo: null, sig: null, nace: 0, listo: false, pres: 0, quieto: 0, tope: null, espera: 0, lado: 1 }, ta = new Vector3(), tb = new Vector3(), dedo = new Vector3(), antesDedo = new Vector3(), camBase = {};
  const POSES = alto ? { palabra: [0, 0, 0.95, 0], trailer: [-0.60, 0, 0.74, 0.5], llave: [0, 1.75, 0.62, 0.3], obra: [-0.62, 0, 0.52, 0] } : { palabra: [0, 0, 1, 0], trailer: [-0.95, 0, 1, 0], llave: [0, 0.25, 0.9, 0], obra: [-0.12, 0, 0.8, -0.4] };
  const COMO = { palabra: { modo: [0.55, 0.15, 0, 0.28], dura: 1.5, sube: 9, frente: 5 }, trailer: { modo: [0, 0.72, 0, 0.22], dura: 1.45, sube: 8, frente: 7 }, llave: { modo: [0.3, 0.3, 0.1, 0.28], dura: 1.35, sube: 11, frente: 6 }, obra: { modo: [0, 0.10, 0.70, 0.18], dura: 2.1, sube: 5, frente: 6 } };
  const VERBO = { rentar: "trailer", comprar: "llave", construir: "obra" };
  const pose = (t, v) => { const p = POSES[t] || POSES.palabra; v.set(p[0], p[1], p[2], p[3]); };
  function ir(t) { if (F.sig) { E.sig = t; return; } if (F.actual.tipo === t) return; const f = t === "piso" ? piso : hacer(t); pose(t, F.com.uPoseB.value); F.cambiar(f, COMO[t] || COMO.palabra); E.desde = E.t; }

  // cámara: un solo encuadre, con un vaivén mínimo que sigue al cursor
  function encuadre(t) {
    const v = M.vertical, asp = cam.aspect, D = mez(33.5 * Math.max(1, 1.52 / asp), 51.5 * Math.max(1, 0.462 / asp), v), c = camBase; c.fov = 30; c.px = Math.sin(t * 0.21) * 0.5; c.py = mez(4.1, 6.2, v) + Math.sin(t * 0.17) * 0.12; c.pz = ZL + D; c.tx = 0; c.ty = mez(4.9, 6.6, v); c.tz = ZL; c.sx = 0; c.sy = mez(0.135, 0.15, v);
    c.px += P.sx * mez(2.6, 1.2, v); c.py = Math.max(1.6, c.py + P.sy * 0.9); return c;
  }

  const S = {
    M, F, O, P, E, pasar, ir, figs, hacer,
    // prepara las figuras de una en una, sin trabar la página
    async preparar(espera) { for (const t of ["trailer", "llave", "obra"]) { await espera(); hacer(t); } },
    verbo(v) { E.verbo = v; E.espera = 0; ir(v ? VERBO[v] : "palabra"); },
    // de regreso a IMAX, un tráiler atraviesa las letras
    descanso() { E.espera = 2.6; },
    // sin movimiento: la figura ya armada, en una sola imagen
    quieta(v) { const f = hacer(v ? VERBO[v] : "palabra"); F.limpiar(); F.poner(f); pose(f.tipo, F.com.uPoseA.value); F.com.uPoseB.value.copy(F.com.uPoseA.value); E.t = 0; S.cuadro(0, 2); },
    // y: orilla de abajo de los textos en la pantalla (-1 a 1); las esferas no pasan de ahí
    limite(y) { E.tope = y; },
    nacer() { E.nace = 1; ir("palabra"); O.gota(0, ZL + 6, 16, 5); },
    // --- toques
    toque() { P.lanzar(); const q = P.toca(2, ZL) || P.toca(1, 0); if (!q) return; const g = P.toca(1, 0), en = q[1] > -0.5 && q[1] < 13 && Math.abs(q[0]) < 20 ? q : g; if (!en) return; F.u.uGolpe.value.set(en[0], Math.max(0.2, en[1]), en[2] === ZL ? ZL - 1.2 : en[2], 1); E.onda = 0.01; if (g) O.gota(lim(g[0], -60, 60), lim(g[2], 14, 84), 20, 2.6); },
    presiona(si) { if (si) { E.pres = 1; } else if (E.pres) { E.pres = 0; if (E.iman > 0.5) { F.u.uGolpe.value.set(F.u.uIman.value.x, F.u.uIman.value.y, ZL, 1); E.onda = 0.01; O.gota(F.u.uIman.value.x, ZL, 26, 3); } } },
    cuadro(dt, t) {
      E.t = t; U.uTiempo.value = t; const v = M.vertical; P.mover(dt);
      if (E.sig && !F.sig) { const s = E.sig; E.sig = null; ir(s); }
      const c = encuadre(t); M.apuntar(c); P.lanzar();
      if (E.tope !== null) { ta.set(-1, E.tope, 0.5).unproject(cam).sub(cam.position); tb.set(1, E.tope, 0.5).unproject(cam).sub(cam.position); ta.crossVectors(tb, ta).normalize(); if (ta.y < 0) ta.negate(); F.u.uTecho.value.set(ta.x, ta.y, ta.z, 1); }
      if (E.espera > 0 && (E.espera -= dt) <= 0 && !E.verbo) pasar(E.lado = -E.lado);

      // figura viva: la llave gira, el tráiler llega y la obra respira
      const pA = F.com.uPoseA.value, pB = F.com.uPoseB.value, tipo = (F.sig || F.actual).tipo, act = F.sig ? pB : pA, ts = t - (E.desde || 0);
      if (tipo === "llave") { act.x = 0.85 * Math.sin(ts * 0.75 - 0.5) * Math.min(1, ts / 1.6); act.y = POSES.llave[1] + 0.25 * Math.sin(t * 1.2); }
      if (tipo === "trailer") { act.w = POSES.trailer[3] + 0.18 * Math.sin(ts * 0.9); act.x = POSES.trailer[0] + 0.10 * Math.sin(ts * 0.5) + P.sx * 0.12; }
      if (tipo === "obra") { act.x = POSES.obra[0] + 0.12 * Math.sin(ts * 0.6) + P.sx * 0.1; const e = act.z, a = act.x; U.uLote.value.set(act.w - 2 * e * Math.cos(a), ZL + 2 * e * Math.sin(a), 10.9 * e, 2.8 * e); U.uLoteG.value = a; }
      // los puntos del piso brincan y dejan libre el firme de la obra
      E.lote = lim((E.lote || 0) + (tipo === "obra" ? dt / 1.3 : -dt / 0.6)); U.uLoteF.value = suave(E.lote);
      if (tipo === "palabra") act.x = P.sx * 0.06;

      // cursor: empuja esferas y agua
      const q = P.toca(2, ZL), g = P.toca(1, 0), D = F.u.uDedo.value; antesDedo.copy(dedo); if (q) dedo.set(q[0], q[1], q[2]); const vel = P.nuevo ? 0 : Math.min(40, dedo.distanceTo(antesDedo) / Math.max(dt, 0.004)); P.nuevo = !P.dentro;
      if (vel) F.u.uDedoV.value.lerp(dedo.clone().sub(antesDedo).divideScalar(Math.max(dt, 0.004)).clampLength(0, 40), 0.35); else F.u.uDedoV.value.multiplyScalar(0.8);
      D.x = P.f * (q && Math.abs(q[0]) < 24 && q[1] < 13 ? 1 : 0) * (E.pres && E.iman > 0.1 ? 0 : 1); D.y = mez(1.55, 1.35, v); F.u.uOjo.value.copy(cam.position); F.u.uRayo.value.copy(P.rayo);
      if (g && g[3] < 80) O.u.uDedo.value.set(g[0], g[2], P.f * (2.5 + Math.min(14, vel * 0.9)), 1.9); else O.u.uDedo.value.z = 0;
      // dejar presionado: después de un momento, imán
      E.iman = E.pres ? Math.min(1, (E.tp = (E.tp || 0) + dt) < 0.22 ? 0 : (E.tp - 0.22) / 0.5) : 0; if (!E.pres) E.tp = 0;
      const I = F.u.uIman.value; if (E.iman > 0 && q) I.set(lim(q[0], -14, 14), lim(q[1], 2.6, 9), ZL + 1.2, E.iman); else I.w = 0; F.u.uImanR.value.set(9 + E.iman * 9 * Math.min(1, (E.tp || 0) / 1.4), mez(2.7, 2.1, v));

      F.mover(dt, t, (h, i, n) => {
        const G = F.u.uGolpe.value, R = F.u.uGolpeR.value; if (E.onda) { R.x = E.onda - 0.01; E.onda += 34 * h; R.y = E.onda - 0.01; if (E.onda > 26) { E.onda = 0; G.w = 0; R.set(0, 0); } }
        const tr0 = F.u.uTr.value[0]; if (cam1.v) { cam1.x += cam1.v * cam1.d * h; const cx = cam1.x - cam1.d * 5.2; tr0.set(cx, ZL - 0.2, cam1.d, 0); F.u.uTrV.value[0].set(cam1.v, 10.4); }
      });
      if (cam1.v) {
        const h = cam1.d > 0 ? Math.PI / 2 : -Math.PI / 2, a = acomodar(cam1, { x: cam1.x, z: ZL - 0.2, h, c: h }, plano); U.uAuto.value[0].set(...a); O.u.uAutoV.value[0] = 13;
        if (cam1.x * cam1.d > (alto ? 46 : 64)) { cam1.v = 0; cam1.tractor.visible = cam1.caja.visible = false; U.uAuto.value[0].set(0, 9999, 1, 0); O.u.uAutoV.value[0] = 0; F.u.uTr.value[0].set(0, 9999, 1, 0); }
      }
      // al fondo, fuera de foco, otro tráiler va y viene por la calle
      cam2.x -= 7.5 * dt; if (cam2.x < -(alto ? 60 : 92)) cam2.x = alto ? 60 : 92; U.uAuto.value[1].set(...acomodar(cam2, { x: cam2.x, z: 17, h: -Math.PI / 2, c: -Math.PI / 2 }, plano));
      O.mover(dt);
      U.uAltura.value = 0; U.uReflejoF.value = 0.9; U.uMar.value = 0.16; U.uBruma.value.set(70, 210, 0, 0);
      M.asolear(0, ZL - 4, alto ? 24 : 30); M.lente.cerca = [c.pz - ZL - 26, c.pz - ZL - 17]; M.lente.lejos = [c.pz - ZL + 9, c.pz - ZL + 62]; M.lente.disco = 0.013; M.contacto.radio = 1.6; M.contacto.px = 48; M.contacto.fuerza = 1.25;
      M.pintar();
    },
  };
  return S;
}
