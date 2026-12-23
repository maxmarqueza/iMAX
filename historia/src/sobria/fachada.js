// Opción B: la nave de frente, simétrica. Un pórtico al centro con el símbolo, tres andenes por lado y una plaza sobre el eje. Medidas en metros; x = 0 es el eje, el frente ve hacia -y
import { modelo, mat, CL, GR, FILO } from "../reticula/modelo.js"; import { rampaZ } from "../reticula/nave.js"; import { persona } from "../portada/piezas.js";
const T = FILO.todo, W = CL.blanco, AZ = .84; export const LX = 51, Y0 = 13.8, Y1 = 64, H = 12.2, PR = 13.3, PY = 4.2, PX = 10.5, PH = 17.4, ANDEN = [18.14, 30.14, 42.14];
export function fachada() {
  const M = modelo(), gotas = [], par = (fn) => { for (const s of [-1, 1]) fn(s); }, cx = (s, a, b) => (s > 0 ? [a, b] : [-b, -a]);
  const piso = (x0, y0, x1, y1, z, o) => M.piso(x0, y0, x1, y1, z, o);
  // ---- calle, banqueta y patio
  M.con({ gr: GR.calle }, () => { piso(-130, -58, 130, -39.5, -.12, { t: .05, d: [20, 1] }); for (let x = -126; x < 126; x += 7) piso(x, -49.1, x + 3.4, -48.92, -.1, { cl: CL.solido, t: .5 });  });
  M.con({ gr: GR.sitio }, () => {
    par((s) => { const [a, b] = cx(s, 31.6, 130), [c, d] = cx(s, 12, 16.4); piso(a, -39.5, b, -36, .1, { t: .01, d: [28, 1], j: .7, jt: .25, f: 5, lt: .6 }); piso(c, -39.5, d, -36, .1, { t: .01, d: [1, 1], f: 5, lt: .6 }); const [e, f] = cx(s, 16.4, 31.6); piso(e, -39.5, f, -36, 0, { t: .07 }); });
    piso(-12, -39.5, 12, -36, .1, { t: .01, d: [8, 1], j: .7, jt: .25, f: 5, lt: .6 });
    piso(-5.2, -36, 5.2, -2.2, .1, { t: .0, d: [4, 13], j: .8, jt: .32, f: 10, lt: .7 }); par((s) => { const [a, b] = cx(s, 5.2, 12); M.con({ gr: GR.muro }, () => { M.caja(a + .5, -35, 0, b - .3, -3.4, .34, { t: 0, f: T, g: .8 }, "tfid"); M.caja(a + 1.3, -34.2, .34, b - 1.1, -4.2, 1.25, { t: .42, f: T, g: .9, T: { t: .16 } }, "tfid"); }); });   // eje de la plaza y sus dos setos
    piso(-62, 66, 62, 74, .03, { t: .06, d: [18, 1] });
  });
  M.con({ gr: GR.piso }, () => {
    par((s) => {
      const [a, b] = cx(s, 12, 62); piso(a, -36, b, -3.2, .02, { t: .03, d: [8, 5], j: .7, jt: .2 }); const [c, d] = cx(s, LX, 62); piso(c, -3.2, d, 66, .02, { t: .03, d: [2, 11], j: .7, jt: .2 }); const [g, h] = cx(s, 12, 15.25); piso(g, -3.2, h, Y0, .02, { t: .03 });
      for (const u of ANDEN) { const x0 = u - 2.89, x1 = u + 2.89, [p, q] = cx(s, x1, x0 + 12 > LX ? LX : x0 + 12); piso(p, -3.2, q, Y0, .02, { t: .03, d: [1, 3], j: .7, jt: .2 }); const n = 6, [k0, k1] = cx(s, x0, x1); for (let k = 0; k < n; k++) { const e = -3.2 + 11.8 * k / n, f = e + 11.8 / n; M.cara([k0, e, rampaZ(e) + .02], [k1 - k0, 0, 0], [0, f - e, rampaZ(f) - rampaZ(e)], { t: .1, f: k ? 0 : 1, lt: .6 }); } piso(k0, 8.6, k1, Y0, -1.18, { t: .14 }); }
    });
  });
  M.con({ gr: GR.muro }, () => { par((s) => { for (const u of ANDEN) for (const e of [-2.89, 2.89]) { const x = s * u + e; M.caja(x - .16, -1.2, -1.2, x + .16, Y0, .62, { t: .04, f: T, g: .7 }, "tfid"); M.cil([x, -1.9, 0], [x, -1.9, 1.05], .13, { t: .85 }, 8, .13, 1); } }); });
  // ---- la nave: faja de lámina azul marino arriba, andenes blancos abajo
  M.con({ gr: GR.nave }, () => {
    par((s) => {
      const [a, b] = cx(s, PX, LX); M.cara([a, Y0, 5.3], [b - a, 0, 0], [0, 0, H - 4.95], { t: AZ, d: [27, 1], j: 1 }); M.cara([a, Y0 + .02, -1.2], [b - a, 0, 0], [0, 0, 6.5], { t: .05, d: [27, 1], j: .6, jt: .28 });
      if (s < 0) M.cara([-LX, Y1, 0], [0, Y0 - Y1, 0], [0, 0, H + .35], { t: AZ, d: [16, 1], j: 1 }); else M.cara([LX, Y0, 0], [0, Y1 - Y0, 0], [0, 0, H + .35], { t: AZ, d: [16, 1], j: 1 });
      const [c, d] = cx(s, PX, LX + .25); M.caja(c, Y0 - .3, H + .35, d, Y0 + .45, PR, { cl: W, F: { f: 5, g: 1 }, T: { f: 5, g: .8 }, A: { cl: 0, t: .06 } }, "tfa"); const [e, f] = cx(s, LX - .45, LX + .25); M.caja(e, Y0 + .45, H + .35, f, Y1, PR, { cl: W, f: 5, g: .8 }, "tid");
      for (const u of ANDEN) { const x = s * u; M.caja(x - 1.95, Y0 - .32, -.3, x + 1.95, Y0, 4.35, { t: .9, f: T }); if (!(s > 0 ? [30.14, 42.14] : [30.14]).includes(u)) M.cara([x - 1.4, Y0 - .36, 0], [2.8, 0, 0], [0, 0, 3.7], { t: .04, d: [1, 7], j: .7, jt: .5, f: T }); for (const k of [-1, 1]) M.caja(x + k * 1.6 - .2, Y0 - .5, -1.15, x + k * 1.6 + .2, Y0, -.35, { t: .95 }); const w = x + s * 5.9; M.cara([w - .55, Y0 - .02, .02], [1.1, 0, 0], [0, 0, 2.3], { t: .85, f: T }); }
      const [g, h] = cx(s, PX + .2, LX + .1); M.caja(g, Y0 - 2.6, 4.85, h, Y0, 5.2, { t: 0, f: T, g: .9, T: { t: .02, d: [14, 1], j: .7, jt: .25 } }, "tfdib");
    });
    M.cara([LX, Y1, 0], [-LX * 2, 0, 0], [0, 0, H + .35], { t: AZ }); M.caja(-LX - .25, Y1 - .45, H + .35, LX + .25, Y1 + .25, PR, { cl: W, f: 5, g: .8 }, "tfa");
  });
  M.con({ gr: GR.techo, e: 0 }, () => { piso(-LX + .45, Y0 + .45, LX - .45, Y1 - .45, H, { t: .012, d: [10, 4], j: .8, jt: .28 }); for (const x of [15, 25, 35, 45]) par((s) => { for (const [a, b] of [[Y0 + 6, Y0 + 21], [Y0 + 27, Y1 - 5]]) M.caja(s * x - .95, a, H, s * x + .95, b, H + .3, { t: .03, f: T, g: .7, T: { t: .52, d: [1, 8], j: 1 } }, "tfid"); }); });
  // por dentro: racks y armaduras, parejos a los dos lados del eje
  M.con({ gr: GR.dentro, e: 2 }, () => {
    let r = 91; const az = () => ((r = (r * 16807) % 2147483647) / 2147483647); piso(-LX + .3, Y0 + .3, LX - .3, Y1 - .3, .03, { t: .02, d: [17, 8], j: .7, jt: .14 }); M.cara([-LX + .3, Y1 - .3, 0], [LX * 2 - .6, 0, 0], [0, 0, H], { t: .05, d: [34, 1], j: .7, jt: .25 }); M.cara([-LX + .3, Y0 + .3, 0], [0, Y1 - Y0 - .6, 0], [0, 0, H], { t: .05, d: [16, 1], j: .7, jt: .25 }); M.cara([LX - .3, Y1 - .3, 0], [0, Y0 - Y1 + .6, 0], [0, 0, H], { t: .05, d: [16, 1], j: .7, jt: .25 });
    for (const x of [6, 14.4, 22.8, 31.2, 39.6]) for (let k = 0; k < 9; k++) { const l = az(), m = az(); for (const z of [.12, 2.15, 4.3, 6.45]) { const q = az(), t = az() < .28 ? .72 : .05, v = az() > .12; for (const s of [-1, 1]) if (v) M.caja(s * x - 1.08, 27 + 3.6 * k + .25, z, s * x + 1.08, 27 + 3.6 * (k + 1) - .25, z + (q > .3 ? 1.6 : 1.2), { t, f: T, g: .6 }, "tfid"); } for (const s of [-1, 1]) for (const e of [-1.2, 1.2]) M.hilo([s * x + e, 27 + 3.6 * k, 0], [s * x + e, 27 + 3.6 * k, 8.6], { g: .8 }); }
    for (let i = 0; i <= 10; i++) { const x = -LX + .5 + (LX * 2 - 1) * i / 10, n = 16, a = Y0 + .5, w = (Y1 - Y0 - 1) / n; for (const z of [H - .15, H - 1.5]) M.hilo([x, a, z], [x, Y1 - .5, z], { g: 1.2 }); for (let k = 0; k < n; k++) { M.hilo([x, a + w * k, H - 1.5], [x, a + w * (k + .5), H - .15], { g: .7 }); M.hilo([x, a + w * (k + .5), H - .15], [x, a + w * (k + 1), H - 1.5], { g: .7 }); } }
  });
  // ---- pórtico: ocho columnas blancas, vestíbulo de vidrio y el símbolo sobre un paño liso
  M.con({ gr: GR.oficina }, () => {
    const z0 = 8.6, f = PY; M.caja(-13.2, -2.2, 0, 13.2, 14, .16, { cl: W, f: T, g: .8 }, "tfid"); M.caja(-12.4, -1.4, .16, 12.4, 14, .32, { cl: W, f: T, g: .8 }, "tfid"); M.caja(-11.6, -.6, .32, 11.6, 14, .48, { t: .0, f: T, g: .8, T: { t: .012, d: [12, 4], j: .7, jt: .22 } }, "tfid");
    M.caja(-PX - .5, f - .5, z0 - .75, PX + .5, 20, z0, { cl: W, f: T, g: 1 }, "tfidb"); M.cara([-PX, f, z0], [2 * PX, 0, 0], [0, 0, PH - z0], { cl: CL.solido, t: .985 }); M.cara([-PX, 20, z0], [0, f - 20, 0], [0, 0, PH - z0], { t: AZ, d: [6, 1], j: 1 }); M.cara([PX, f, z0], [0, 20 - f, 0], [0, 0, PH - z0], { t: AZ, d: [6, 1], j: 1 }); M.cara([PX, 20, z0], [-2 * PX, 0, 0], [0, 0, PH - z0], { t: AZ });
    M.caja(-PX - .5, f - .5, PH, PX + .5, 20.5, PH + .8, { cl: W, f: T, g: 1, T: { cl: 0, t: .012, d: [3, 2], j: .7, jt: .25 } }, "tfida"); const a = 6.7, w = a * 627 / 695; M.cara([-w / 2, f - .06, z0 + (PH - z0 - a) / 2], [w, 0, 0], [0, 0, a], { cl: CL.logo, t: 0 });
    for (let i = 0; i < 8; i++) { const x = -PX + .3 + (2 * PX - .6) * i / 7; M.caja(x - .22, f - .1, .48, x + .22, f + .34, z0 - .75, { t: .0, f: 10, g: .9 }, "fid"); }
    const v = f + 3.2, n = 14; for (const [p, q] of [[.5, 4.1], [4.5, z0 - .75]]) { M.cara([-PX, v, p], [2 * PX, 0, 0], [0, 0, q - p], { cl: CL.vidrio, t: .30, d: [n, 1], f: T, g: 1 }); for (let i = 0; i <= n; i++) M.hilo([-PX + 2 * PX * i / n, v - .03, p], [-PX + 2 * PX * i / n, v - .03, q], { g: 1 }); } M.caja(-PX, v - .1, 4.1, PX, v + .4, 4.5, { cl: W, f: 5, g: .8 }, "tfb");
    M.cara([-1.5, v - .05, .5], [3, 0, 0], [0, 0, 2.9], { t: .5, d: [2, 1], j: 1.4, f: T, g: 1.1 }); par((s) => { const [p, q] = cx(s, PX - .02, PX); M.cara(s > 0 ? [PX, f + .3, .5] : [-PX, 13.8, .5], [0, s * (13.5 - f), 0], [0, 0, z0 - 1.25], { cl: CL.vidrio, t: .34, d: [6, 1], f: T, g: 1 }); });
    piso(-PX + .1, v + .1, PX - .1, 18, .5, { t: .05, d: [8, 4] }); M.cara([-PX, 15.5, .5], [2 * PX, 0, 0], [0, 0, z0 - 1.2], { t: .16, d: [10, 2], j: .8, jt: .5 }); M.caja(-2.6, 10, .5, 2.6, 11, 1.6, { t: .7, f: T }, "tf");
  });
  // ---- casetas gemelas a los lados de la entrada y barda baja
  M.con({ gr: GR.oficina }, () => { par((s) => { const [a, c] = cx(s, 33.6, 39.2), b = -35.4, d = -31.8; M.caja(a - .4, b - .4, 0, c + .4, d + .4, .18, { t: .03, f: T }); M.caja(a, b, .18, c, d, 1.15, { t: AZ }, "fid"); M.caja(a + .05, b + .05, 1.15, c - .05, d - .05, 2.9, { t: .42, f: T, F: { d: [5, 1], j: 1.4 }, I: { d: [3, 1], j: 1.4 }, D: { d: [3, 1], j: 1.4 } }, "fid"); M.caja(a - .8, b - .8, 2.9, c + .8, d + .8, 3.4, { cl: W, f: T, g: .9, T: { cl: 0, t: .02 } }); const [e, f] = cx(s, 40.2, 62); M.caja(e, -36.1, 0, f, -35.8, 1.25, { t: .03, f: T, g: .8, F: { d: [6, 1], j: .7, jt: .4 } }, "tfid"); for (const x of [15.9, 32.1]) M.caja(s * x - .3, -36.3, 0, s * x + .3, -35.7, 1.15, { t: .9 }); }); });
  // ---- autos de visitas y gente
  M.con({ gr: GR.movil }, () => { for (const [x, y, g] of [[-1.1, 1.6, 2.7], [-.2, 1.4, .5], [6.4, 3, 1.2], [-8, -.2, 3.4]]) M.mete(persona(0, .9), mat(x, y, .5, g)); });
  return { M, gotas };
}
