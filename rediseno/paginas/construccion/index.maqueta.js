// La nave en un lienzo: el mismo modelo se ve en planta, en estructura o terminado, según su estado.
//   const m = maqueta(canvas, estado);  m.va({ el: 30, techo: 1 }, 1400, { techo: [.4, 1] });  m.pon(estado)
// Medidas en metros. x: a lo largo · y: al fondo · z: hacia arriba. Los andenes y el patio quedan al frente (y negativa).
import { acota, cuadro, curva, quieto, tramo } from "../../comun/guion/utiles.js";
const { cos, sin, min, max, ceil, round, PI, hypot } = Math, G = PI / 180, VANOS = 6, DIENTE = 2.7, HOJA = 1.2;

export const BASE = {
  az: 0, el: 90, esc: .0082, dx: -.01, dy: -.085,                 // cámara: giro, altura (90 = planta), metros → ancho del lienzo, y corrimiento
  largo: 60, ancho: 40, alto: 9, andenes: 4, niveles: 1,    // la nave
  traza: 1, cotas: 1, ejes: 1, planta: 1,                   // lo que solo vive en el plano
  estr: 0, muros: 0, corte: 0, techo: 0, color: 0, puertas: 1, camiones: 0, racks: 0, taller: 0, piso: 0, capas: 0, luz: 0, cota: 0
};
const mz = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = (c, a = 1) => `rgb(${round(c[0])} ${round(c[1])} ${round(c[2])} / ${a.toFixed(3)})`;
const T = [11, 18, 32], B = [255, 255, 255], AZ = [2, 109, 204], LAD = [181, 106, 78], LAD2 = [150, 84, 62], VID = [150, 200, 240], CON = [226, 231, 237], AMB = [228, 180, 70];

export function maqueta(lienzo, inicio = {}) {
  const g = lienzo.getContext("2d"); let W = 0, H = 0, D = 1, e = { ...BASE, ...inicio }, anda = null, tiempo = 0, vivo = null;

  function mide() { const r = lienzo.getBoundingClientRect(), k = lienzo.offsetWidth ? 1 : 0; const w = lienzo.offsetWidth, h = lienzo.offsetHeight; if (!k || (w === W && h === H)) return; D = min(2.5, max(1.5, devicePixelRatio || 1)); W = w; H = h; lienzo.width = round(w * D); lienzo.height = round(h * D); dibuja(); return r; }
  new ResizeObserver(mide).observe(lienzo);

  /* ——— Trazo ——— */
  let P, s, a, b; const fino = () => max(.7, W / 620);
  const cara = (pts, rell, linea, gr = 1) => { g.beginPath(); pts.forEach((p, i) => { const q = P(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); if (rell) { g.fillStyle = rell; g.fill(); } if (linea) { g.strokeStyle = linea; g.lineWidth = fino() * gr; g.stroke(); } };
  const raya = (pts, color, gr = 1, parte = 1, corte = null) => { if (parte <= 0) return; const Q = pts.map(p => P(...p)); let tot = 0; const L = Q.slice(1).map((q, i) => { const d = hypot(q[0] - Q[i][0], q[1] - Q[i][1]); tot += d; return d; }); let queda = tot * parte; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); for (let i = 0; i < L.length && queda > 0; i++) { const k = min(1, queda / (L[i] || 1)); g.lineTo(Q[i][0] + (Q[i + 1][0] - Q[i][0]) * k, Q[i][1] + (Q[i + 1][1] - Q[i][1]) * k); queda -= L[i]; } g.strokeStyle = color; g.lineWidth = fino() * gr; if (corte) g.setLineDash(corte.map(x => x * fino())); g.stroke(); if (corte) g.setLineDash([]); };
  const letra = (t, x, y, tam, color = css(T), fondo = null, peso = 500) => { const px = max(8.5, tam * W / 100); g.font = `${peso} ${px}px "Rethink Sans", system-ui, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; if (fondo) { const w = g.measureText(t).width + px * 1.1, h = px * 1.7; g.fillStyle = fondo; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); } g.fillStyle = color; g.fillText(t, x, y + px * .04); };
  // caja con sus tres caras a la vista (arriba, frente e izquierda)
  const caja = (x0, y0, z0, x1, y1, z1, c, alfa = 1, linea = .16, gr = .8) => { const l = linea ? css(T, linea * alfa) : null; if (z1 > z0) { cara([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], css(mz(c, T, .05), alfa), l, gr); if (e.az > .5) cara([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], css(mz(c, T, .13), alfa), l, gr); } cara([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], css(c, alfa), l, gr); };

  /* ——— La nave ——— */
  function dibuja() {
    if (!W) return; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = "round";
    const ca = cos(e.az * G), sa = sin(e.az * G), se = sin(e.el * G), ce = cos(e.el * G); s = W * e.esc; const ox = W * (.5 + e.dx), oy = H * (.5 + e.dy);
    P = (x, y, z = 0) => [ox + (x * ca - y * sa) * s, oy - ((x * sa + y * ca) * se + z * ce) * s];
    a = e.largo / 2; b = e.ancho / 2; const c = e.color, tr = e.traza, nx = i => -a + i * e.largo / VANOS, alto = e.alto, tinta = (k = 1) => css(T, k), pl = e.planta;
    const zMuro = max(alto * e.muros, 0), zFrente = e.muros > 0 ? max(min(zMuro, HOJA), zMuro * (1 - e.corte)) : 0;

    // patio de maniobras
    const t1 = tramo(tr, .45, .7); if (t1 > 0) { cara([[-a - 4, -b - 23], [a + 4, -b - 23], [a + 4, -b], [-a - 4, -b]], css(mz(B, CON, c * .75), c * .9)); raya([[-a - 4, -b], [-a - 4, -b - 23], [a + 4, -b - 23], [a + 4, -b]], tinta(.28), .8, t1, [4, 4]); }
    // capas del piso: firme, base y subbase, a la vista por el frente y el costado
    if (e.capas > 0) { let z = 0; for (const [h, col] of [[1, [214, 220, 228]], [1.5, [206, 186, 158]], [2, [160, 124, 96]]]) { const z1 = z - h * e.capas; cara([[-a, -b, z], [a, -b, z], [a, -b, z1], [-a, -b, z1]], css(col), tinta(.12), .7); cara([[-a, -b, z], [-a, b, z], [-a, b, z1], [-a, -b, z1]], css(mz(col, T, .12)), tinta(.12), .7); z = z1; } }
    // firme
    cara([[-a, -b], [a, -b], [a, b], [-a, b]], css(mz(B, mz(CON, B, .35), max(c, e.estr * .6)), tramo(tr, 0, .3)));
    const jx = 12, jy = 8, tp = max(e.piso, 0); if (c > 0 || tp > 0) { const al = .05 * max(c, e.estr) + .55 * tp, col = css(mz(T, AZ, tp), al); for (let i = 1; i < jx; i++) raya([[-a + i * e.largo / jx, -b], [-a + i * e.largo / jx, b]], col, tp ? 1 : .7, tp ? tramo(tp * 1.6 - i * .05, 0, 1) : 1); for (let i = 1; i < jy; i++) raya([[-a, -b + i * e.ancho / jy], [a, -b + i * e.ancho / jy]], col, tp ? 1 : .7, tp ? tramo(tp * 1.6 - i * .07, 0, 1) : 1); }
    // muro en planta: doble línea que se va trazando
    const t0 = tramo(tr, 0, .42), marca = max(pl, .35); raya([[-a, -b], [a, -b], [a, b], [-a, b], [-a, -b]], tinta(marca), 2.1, t0); if (pl > 0) raya([[-a + .7, -b + .7], [a - .7, -b + .7], [a - .7, b - .7], [-a + .7, b - .7], [-a + .7, -b + .7]], tinta(.35 * pl), .7, t0);
    // ejes con su globo
    if (e.ejes > 0) { const k = e.ejes, te = tramo(tr, .3, .75); for (let i = 0; i <= VANOS; i++) { const x = nx(i); raya([[x, b + 3.6], [x, -b]], css(AZ, .32 * k), .7, tramo(te * 1.8 - i * .1, 0, 1), [7, 3, 1.5, 3]); const q = P(x, b + 5.4), r = max(6, 1.9 * W / 100), al = tramo(te * 1.8 - i * .1, .1, .5) * k; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fillStyle = css(B, al); g.fill(); g.strokeStyle = css(AZ, .5 * al); g.lineWidth = fino() * .8; g.stroke(); g.globalAlpha = al; letra(String(i + 1), q[0], q[1], 1.75, css(AZ)); g.globalAlpha = 1; } }

    // muros del fondo, vistos por dentro
    if (zMuro > 0) { const m1 = css(mz(B, CON, .5), min(1, e.muros * 2)), m2 = css(mz(B, CON, .85), min(1, e.muros * 2)); cara([[-a, b, 0], [a, b, 0], [a, b, zMuro], [-a, b, zMuro]], m1, tinta(.14), .8); cara([[a, -b, 0], [a, b, 0], [a, b, zMuro], [a, -b, zMuro]], m2, tinta(.14), .8); if (zMuro >= HOJA) { cara([[-a, b, 0], [a, b, 0], [a, b, HOJA], [-a, b, HOJA]], css(mz(LAD, B, .35), c)); cara([[a, -b, 0], [a, b, 0], [a, b, HOJA], [a, -b, HOJA]], css(mz(LAD, B, .25), c)); } }

    // lo de adentro, del fondo hacia el frente
    const cosas = [], prof = (x, y) => x * sa + y * ca; const col = (x, y, i) => cosas.push([prof(x, y), () => { const k = tramo(e.estr * 2.7 - (i % 7) * .13, 0, 1), h = alto * k, r = .42; if (pl > .05 && tr > .3) { const q = P(x, y), l = max(2.2, 1.15 * s); g.fillStyle = tinta(tramo(tr * 2.4 - .75 - (i % 7) * .08, 0, 1) * max(pl, .4)); g.fillRect(q[0] - l / 2, q[1] - l / 2, l, l); } if (h > .05 && ce > .02) { if (c > .4 || e.muros) caja(x - r, y - r, 0, x + r, y + r, h, B, 1, .3, .7); else { raya([[x, y, 0], [x, y, h]], tinta(.88), 2.1); cara([[x - .9, y - .9], [x + .9, y - .9], [x + .9, y + .9], [x - .9, y + .9]], css(CON), tinta(.3), .6); } } }]);
    let n = 0; for (const y of [b, 0, -b]) for (let i = 0; i <= VANOS; i++) if (!(e.techo >= 1 && e.muros >= 1 && !e.corte)) col(nx(i), y, n++ % 7);
    if (e.racks > 0) { const x0 = -a + e.largo * .36, xs = 5, dx = (a - 3 - x0) / xs, y0 = -b + 11, y1 = b - 2, mod = 6, hr = max(0, (alto - 1.4)) * e.racks, nv = max(2, round((alto - 1.4) / 1.9)); for (let i = 0; i < xs; i++) { const x = x0 + dx * (i + .5) + 1.1, k = tramo(e.racks * 1.7 - i * .14, 0, 1); if (k <= 0) continue; cosas.push([prof(x, 0) - .01, () => estante(x, y0, y1, hr * k, mod, nv, min(1, k * 2))]); } }
    if (e.taller > 0) { const k = e.taller; for (const [x, y, l, w, h, cc] of [[-a + 9, b - 9, 10, 5, 3.4, [198, 214, 232]], [-a + 9, 1, 10, 5, 2.6, [198, 214, 232]], [-a + 9, -b + 11, 9, 4.4, 2.2, [230, 205, 160]]]) cosas.push([prof(x, y), () => { caja(x - l / 2, y - w / 2, 0, x + l / 2, y + w / 2, h * k, cc, k); caja(x - l / 2 + 1, y - w / 2 + 1, h * k, x - l / 2 + 4, y + w / 2 - 1, (h + 1.1) * k, mz(cc, AZ, .5), k); }]); cosas.push([prof(-a + 16.6, -2), () => { caja(-a + 15.6, -b + 9, .7 * k, -a + 17.2, b - 6, 1.2 * k, [120, 132, 150], k); for (let i = 0; i < 5; i++) { const y = -b + 11 + ((i * 6 + tiempo * 1.6) % (e.ancho - 18)); caja(-a + 15.7, y, 1.2 * k, -a + 17.1, y + 1.7, 2.6 * k, [217, 185, 140], k); } }]); }
    cosas.sort((p, q) => q[0] - p[0]).forEach(x => x[1]());

    // luz que baja por los dientes
    if (e.luz > 0) for (let i = VANOS - 1; i >= 0; i--) { const k = tramo(e.luz * 1.6 - i * .1, 0, 1), x = nx(i); cara([[x, -b + 1, alto + DIENTE], [x, b - 1, alto + DIENTE], [x + 7, b - 1, 0], [x + 7, -b + 1, 0]], css(AMB, .13 * k * (1 - e.techo * .85))); }

    // armaduras y techo, diente por diente
    const est = tramo(e.estr, .62, 1); for (let i = VANOS - 1; i >= 0; i--) {
      const x = nx(i), x1 = nx(i + 1), k = tramo(est * 2 - (VANOS - 1 - i) * .19, 0, 1), za = alto, zb = alto + DIENTE;
      if (k > 0 && e.techo < 1) { const l = tinta((.82 - .4 * c) * (1 - tramo(e.techo, .5, 1) * .7)), l2 = tinta((.5 - .24 * c) * (1 - e.techo * .6)); raya([[x, -b, za], [x, b, za]], l, 1.4, k); raya([[x, -b, zb], [x, b, zb]], l, 1.4, k); const m = 8; for (let j = 0; j <= m; j++) { const y = -b + j * e.ancho / m; if (j / m <= k) { raya([[x, y, za], [x, y, zb]], l2, .8); if (j < m) raya([[x, y, j % 2 ? zb : za], [x, y + e.ancho / m, j % 2 ? za : zb]], l2, .8); } } for (const y of [b, b / 2, 0, -b / 2, -b]) raya([[x, y, zb], [x1, y, za]], y === b || y === -b || !y ? l : l2, y === b || y === -b || !y ? 1.3 : .8, k); if (i === VANOS - 1) { raya([[x1, -b, za], [x1, b, za]], l, 1.4, k); } }
      const q = tramo(e.techo * 2 - (VANOS - 1 - i) * .19, 0, 1); if (q > 0) { const dz = (1 - q) * 7, al = q; cara([[x, -b, zb + dz], [x, b, zb + dz], [x1, b, za + dz], [x1, -b, za + dz]], css(mz([238, 242, 246], [246, 248, 250], .5), al), tinta(.16 * al), .8); for (let j = 1; j < 10; j++) { const y = -b + j * e.ancho / 10; raya([[x, y, zb + dz], [x1, y, za + dz]], tinta(.07 * al), .6); }
        const vid = mz(VID, [255, 226, 150], e.luz * .85); cara([[x, -b, za + dz], [x, b, za + dz], [x, b, zb + dz], [x, -b, zb + dz]], css(vid, al), tinta(.2 * al), .8); for (let j = 1; j < 8; j++) { const y = -b + j * e.ancho / 8; raya([[x, y, za + dz], [x, y, zb + dz]], css(B, .8 * al), .9); } }
    }
    // muros del frente y del costado
    if (zFrente > 0) {
      const al = min(1, e.muros * 2), lam = css(B, al), som = css([228, 233, 240], al), llena = zFrente >= alto * .98; const perfil = llena && e.techo > .3 ? [[a, -b, alto], ...Array.from({ length: VANOS }, (_, j) => VANOS - 1 - j).flatMap(i => [[nx(i), -b, alto + DIENTE * tramo(e.techo, .3, .9)], [nx(i), -b, alto]])] : [[a, -b, zFrente], [-a, -b, zFrente]];
      cara([[-a, b, 0], [-a, -b, 0], [-a, -b, zFrente], [-a, b, zFrente]], som, tinta(.2), .8); if (zFrente > 2) for (let j = 1; j < 20; j++) { const y = -b + j * e.ancho / 20; raya([[-a, y, HOJA], [-a, y, zFrente]], tinta(.055), .6); }
      cara([[-a, b, 0], [-a, -b, 0], [-a, -b, min(HOJA, zFrente)], [-a, b, min(HOJA, zFrente)]], css(mz(B, LAD2, c), al), tinta(.16), .7);
      cara([[-a, -b, 0], [a, -b, 0], ...perfil], lam, tinta(.22), .8); if (zFrente > 2) for (let j = 1; j < 30; j++) { const x = -a + j * e.largo / 30; raya([[x, -b, HOJA], [x, -b, zFrente]], tinta(.05), .6); }
      cara([[-a, -b, 0], [a, -b, 0], [a, -b, min(HOJA, zFrente)], [-a, -b, min(HOJA, zFrente)]], css(mz(B, LAD, c), al), tinta(.16), .7);
      if (zFrente > 2) for (let j = 0; j < 5; j++) { const y = -b + 4 + j * (e.ancho - 8) / 4.6; cara([[-a, y, zFrente * .55], [-a, y + 4, zFrente * .55], [-a, y + 4, zFrente * .72], [-a, y, zFrente * .72]], css(VID, .75 * al * c), tinta(.16), .6); }
    }
    // andenes: la rampa baja hacia la cortina para que la caja quede al ras del piso
    const N = e.andenes, x0 = -a + e.largo * .36, anc = min(5.4, (a - 2 - x0) / max(1, ceil(N - .01))), tn = tramo(tr, .5, .85) * e.puertas; for (let i = ceil(N - .01) - 1; i >= 0; i--) {
      const k = tramo(N - i, 0, 1) * tramo(tn * 2 - i * .14, 0, 1); if (k <= 0) continue; const x = x0 + anc * (i + .5) + (a - 2 - x0 - anc * ceil(N - .01)) / 2, w = 1.75, yf = -b - 14, zb = -1.25 * (1 - pl);
      cara([[x - w, yf, 0], [x + w, yf, 0], [x + w, -b, zb], [x - w, -b, zb]], css(mz(mz(B, [236, 242, 249], pl), [186, 194, 204], c * .8), k), tinta(.3 * k), .8); if (zb < -.05) cara([[x + w, yf, 0], [x + w, -b, 0], [x + w, -b, zb]], css([150, 160, 172], k * .9)); if (pl > .05) { raya([[x, yf + 2, 0], [x, -b - 3.4, 0]], css(AZ, .75 * k * pl), 1.1); raya([[x - .9, -b - 4.8, 0], [x, -b - 3.2, 0], [x + .9, -b - 4.8, 0]], css(AZ, .75 * k * pl), 1.1); raya([[x - w, -b], [x + w, -b]], css(B, k * pl), 3.4); raya([[x - w, -b + .35], [x + w, -b + .35]], css(AZ, k * pl), 1.6); }
      if (zFrente > 1) { const hp = min(3.5, zFrente - .2); cara([[x - w, -b, zb], [x + w, -b, zb], [x + w, -b, 0], [x - w, -b, 0]], css([140, 150, 164], k)); cara([[x - w, -b, 0], [x + w, -b, 0], [x + w, -b, hp], [x - w, -b, hp]], css(mz([238, 241, 245], [70, 84, 108], c), k), tinta(.35 * k), .8); for (let j = 1; j < 4; j++) raya([[x - w, -b, hp * j / 4], [x + w, -b, hp * j / 4]], css(B, .28 * k), .7); if (zFrente > 5) { const v = 3.2 * k; cara([[x - w - .5, -b, 4.5], [x + w + .5, -b, 4.5], [x + w + .5, -b - v, 4.1], [x - w - .5, -b - v, 4.1]], css([246, 248, 250], k), tinta(.25 * k), .8); } }
      const q = tramo(e.camiones - i, 0, 1); if (q > 0) trailer(x, q);
    }
    // oficinas al frente
    const to = tramo(tr, .6, .95); if (e.niveles > 0 && to > 0) { const w = e.largo * .27, x1 = -a, x2 = -a + w, y1 = -b - 7.5, h = 3.5 * e.niveles * (1 - pl) * min(1, max(e.muros, e.estr > 0 ? 0 : 1) + c); if (pl > .05) { raya([[x1, -b], [x1, y1], [x2, y1], [x2, -b]], tinta(.95 * pl), 1.9, to); for (const f of [.34, .67]) raya([[x1 + w * f, y1], [x1 + w * f, -b]], tinta(.5 * pl), .8, to); cara([[x1, y1], [x2, y1], [x2, -b], [x1, -b]], css([226, 238, 250], .55 * pl * to)); }
      if (h > .1) { caja(x1, y1, 0, x2, -b, h, B, 1, .2); const nv = ceil(e.niveles - .01); for (let j = 0; j < nv; j++) { const z0 = 3.5 * j + 1, z1 = min(h - .25, 3.5 * j + 2.8); if (z1 <= z0) continue; cara([[x1 + 1, y1, z0], [x2 - 1, y1, z0], [x2 - 1, y1, z1], [x1 + 1, y1, z1]], css(mz([210, 226, 242], [98, 160, 220], c)), tinta(.15), .7); cara([[x1, y1 + 1, z0], [x1, -b - 1, z0], [x1, -b - 1, z1], [x1, y1 + 1, z1]], css(mz([198, 214, 232], [74, 130, 190], c)), tinta(.15), .7); for (let i = 1; i < 6; i++) { const x = x1 + 1 + i * (w - 2) / 6; raya([[x, y1, z0], [x, y1, z1]], css(B, .9), 1); } } } }
    // energía: transformador, acometida y tablero
    if (e.luz > 0 && e.muros > .3) { const k = tramo(e.luz, .15, .7), x = -a - 7, y = b - 9; caja(x - 1.6, y - 1.6, 0, x + 1.6, y + 1.6, 3 * k, [120, 158, 120], k); raya([[x + 1.6, y, .05], [-a, y, .05], [-a, y, 3]], css(AMB, 1), 2.4, tramo(e.luz, .4, 1)); }
    // cotas
    if (e.cotas > 0) { const k = e.cotas * tramo(tr, .7, 1); if (k > 0) { cota([-a, b + 10.2], [a, b + 10.2], `${e.largo.toFixed(2)} m`, k, .5); cota([a + 8.5, -b], [a + 8.5, b], `${e.ancho.toFixed(2)} m`, k, .5); } }
    if (e.cota > 0) { cota([-a - 3.4, -b, 0], [-a - 3.4, -b, alto], `${+alto.toFixed(1)} m`, e.cota, .5, true); }
  }
  function cota(p, q, t, k, f, fuerte) { const A = P(...p), Z = P(...q), dx = Z[0] - A[0], dy = Z[1] - A[1], L = hypot(dx, dy) || 1, ux = -dy / L, uy = dx / L, r = W / 100 * .9, c = fuerte ? AZ : T; g.globalAlpha = k; raya([p, q], css(c, fuerte ? .9 : .5), fuerte ? 1.5 : .9); for (const [x, y] of [A, Z]) { g.beginPath(); g.moveTo(x - (ux + dx / L) * r, y - (uy + dy / L) * r); g.lineTo(x + (ux + dx / L) * r, y + (uy + dy / L) * r); g.lineWidth = fino() * 1.3; g.strokeStyle = css(c, .8); g.stroke(); } letra(t, A[0] + dx * f, A[1] + dy * f, 2.5, fuerte ? css(B) : css(T), fuerte ? css(AZ) : css(B)); g.globalAlpha = 1; }
  function estante(x, y0, y1, h, mod, nv, al) { const w = 2.2, dy = (y1 - y0) / mod, plano = cos(e.el * G) < .03; if (plano || h < .3) { cara([[x - w / 2, y0, h], [x + w / 2, y0, h], [x + w / 2, y1, h], [x - w / 2, y1, h]], css([214, 228, 243], al), css(AZ, .5 * al), .8); for (let j = 1; j < mod; j++) raya([[x - w / 2, y0 + j * dy, h], [x + w / 2, y0 + j * dy, h]], css(AZ, .4 * al), .7); return; }
    const hz = h / nv, tarima = [[222, 192, 150], [205, 172, 128], [232, 208, 172], [176, 200, 226]]; for (let j = mod - 1; j >= 0; j--) for (let v = 0; v < nv; v++) { const z = v * hz, y = y0 + j * dy, t = tarima[(j * 7 + v * 3 + round(x + 200)) % 4]; cara([[x - w / 2, y + .4, z + .12], [x - w / 2, y + dy - .4, z + .12], [x - w / 2, y + dy - .4, z + hz * .78], [x - w / 2, y + .4, z + hz * .78]], css(mz(t, T, .08), al)); if (!j) cara([[x - w / 2 + .15, y0, z + .12], [x + w / 2 - .15, y0, z + .12], [x + w / 2 - .15, y0, z + hz * .78], [x - w / 2 + .15, y0, z + hz * .78]], css(t, al)); if (v === nv - 1) cara([[x - w / 2, y + .4, z + hz * .78], [x + w / 2, y + .4, z + hz * .78], [x + w / 2, y + dy - .4, z + hz * .78], [x - w / 2, y + dy - .4, z + hz * .78]], css(mz(t, B, .3), al)); }
    for (let v = 0; v <= nv - 1; v++) raya([[x + w / 2, y0, v * hz + .08], [x - w / 2, y0, v * hz + .08], [x - w / 2, y1, v * hz + .08]], css([220, 128, 48], .95 * al), 1.1); for (let j = 0; j <= mod; j++) raya([[x - w / 2, y0 + j * dy, 0], [x - w / 2, y0 + j * dy, h]], css([38, 96, 170], .95 * al), 1.1); raya([[x + w / 2, y0, 0], [x + w / 2, y0, h]], css([38, 96, 170], .95 * al), 1.1); }
  function trailer(x, q) { const c = e.color, d = (1 - q) * 26, y = yy => -b - .4 - d - yy, al = min(1, q * 2.4), l = 13.4, w = 1.3, z = yy => (e.planta > .5 ? 0 : 1.15 * min(1, (yy + d) / 14)), h = 2.75, li = css(T, .22 * al), blanco = css(B, al);
    cara([[x - w, y(0), z(0)], [x - w, y(l), z(l)], [x - w, y(l), z(l) + h], [x - w, y(0), z(0) + h]], css([226, 232, 239], al), li, .8); cara([[x - w, y(l), z(l)], [x + w, y(l), z(l)], [x + w, y(l), z(l) + h], [x - w, y(l), z(l) + h]], css([240, 243, 247], al), li, .8); cara([[x - w, y(0), z(0) + h], [x + w, y(0), z(0) + h], [x + w, y(l), z(l) + h], [x - w, y(l), z(l) + h]], blanco, li, .8);
    for (const yy of [2, 3.6]) raya([[x - w, y(yy), z(yy) - .15], [x - w, y(yy + 1), z(yy) - .15]], css(T, .8 * al), 3); const ca = mz([210, 224, 240], AZ, max(c, .75)), c0 = y(l + .9), c1 = y(l + 3.7); cara([[x - w, c0, .5], [x - w, c1, .5], [x - w, c1, 3.1], [x - w, c0, 3.1]], css(mz(ca, T, .16), al), li, .8); cara([[x - w, c1, .5], [x + w, c1, .5], [x + w, c1, 3.1], [x - w, c1, 3.1]], css(ca, al), li, .8); cara([[x - w + .2, c1, 1.8], [x + w - .2, c1, 1.8], [x + w - .2, c1, 2.8], [x - w + .2, c1, 2.8]], css([190, 220, 246], al)); cara([[x - w, c0, 3.1], [x + w, c0, 3.1], [x + w, c1, 3.1], [x - w, c1, 3.1]], css(mz(ca, B, .2), al), li, .8); }

  /* ——— Movimiento: solo se redibuja mientras algo cambia ——— */
  function va(meta, ms = 1200, tiempos = {}) {
    anda?.(); if (quieto() || !ms) { Object.assign(e, meta); dibuja(); return Promise.resolve(); } const de = { ...e }, K = Object.keys(meta).filter(k => typeof meta[k] === "number" && meta[k] !== de[k]), t0 = performance.now();
    return new Promise(ok => { const para = cuadro(t => { const p = acota((t - t0) / ms); for (const k of K) { const [i, f] = tiempos[k] || [0, 1]; e[k] = de[k] + (meta[k] - de[k]) * curva.paso(tramo(p, i, f)); } dibuja(); if (p >= 1) { anda = null; ok(true); return false; } }); anda = () => { para(); anda = null; ok(false); }; });
  }
  // lo que se mueve solo (la banda del taller) corre únicamente mientras se pide
  const corre = si => { if (si && !vivo && !quieto()) { let junta = 0; vivo = cuadro((_, dt) => { tiempo += dt / 1000; junta += dt; if (!anda && junta > 30) { junta = 0; dibuja(); } }); } else if (!si && vivo) { vivo(); vivo = null; } };
  document.fonts?.ready.then(dibuja); mide();
  return { va, pon: m => { anda?.(); Object.assign(e, m); dibuja(); }, corre, get estado() { return e; }, dibuja };
}
