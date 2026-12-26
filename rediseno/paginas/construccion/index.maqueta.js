// La nave en un lienzo: el mismo modelo se ve en planta, en estructura o terminado, según su estado.
//   const m = maqueta(canvas, estado);  m.va({ el: 30, techo: 1 }, 1400, { techo: [.4, 1] });  m.pon(estado)
// Medidas en metros. x: a lo largo · y: al fondo · z: hacia arriba. Los andenes y el patio quedan al frente (y negativa).
// Salen de herramientas/fotos/NAVE.md: un marco cada 12 m y dos andenes por vano, para que ninguna columna estorbe; el tráiler es de 53 pies (2.6 × 16.15 m)
// y cabe completo en su rampa, con patio de sobra para dar la vuelta. Si cambias una medida, revisa las demás.
import { acota, cuadro, curva, quieto, tramo } from "../../comun/guion/utiles.js";
const { cos, sin, min, max, abs, ceil, round, PI, hypot } = Math, G = PI / 180, VANO = 12, DIENTE = 2.7, HOJA = 1.2;
const MITAD = 2.5, CLARO = 5.2, FONDO = 3.6, BAJA = 1.2, RAMPA = 13, PATIO = 34;   // cochera techada de 5 × 5.2 m y 3.6 de fondo; la rampa baja 1.20 m en 13 m, y el patio

export const BASE = {
  az: 0, el: 90, esc: .0082, dx: -.01, dy: -.085,                 // cámara: giro, altura (90 = planta), metros → ancho del lienzo, y corrimiento
  largo: 60, ancho: 40, alto: 9, andenes: 4, niveles: 1,    // la nave
  traza: 1, cotas: 1, ejes: 1, planta: 1,                   // lo que solo vive en el plano
  estr: 0, muros: 0, corte: 0, techo: 0, color: 0, puertas: 1, camiones: 0, racks: 0, taller: 0, piso: 0, capas: 0, luz: 0, cota: 0, patio: 1
};
const mz = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = (c, a = 1) => `rgb(${round(c[0])} ${round(c[1])} ${round(c[2])} / ${a.toFixed(3)})`;
const T = [11, 18, 32], B = [255, 255, 255], AZ = [2, 109, 204], LAD = [181, 106, 78], LAD2 = [150, 84, 62], VID = [150, 200, 240], CON = [226, 231, 237], AMB = [228, 180, 70], AMA = [236, 184, 40], TIE = [243, 236, 224], HULE = [38, 44, 56], LADO = [228, 233, 240];

export function maqueta(lienzo, inicio = {}) {
  const g = lienzo.getContext("2d"); let W = 0, H = 0, D = 1, e = { ...BASE, ...inicio }, anda = null, tiempo = 0, vivo = null;

  function mide() { const r = lienzo.getBoundingClientRect(), k = lienzo.offsetWidth ? 1 : 0; const w = lienzo.offsetWidth, h = lienzo.offsetHeight; if (!k || (w === W && h === H)) return; D = min(2.5, max(1.5, devicePixelRatio || 1)); W = w; H = h; lienzo.width = round(w * D); lienzo.height = round(h * D); dibuja(); return r; }
  new ResizeObserver(mide).observe(lienzo);

  /* ——— Trazo ——— */
  let P, s, a, b, piso0 = () => 0; const fino = () => max(.7, W / 620);
  const cara = (pts, rell, linea, gr = 1) => { g.beginPath(); pts.forEach((p, i) => { const q = P(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); if (rell) { g.fillStyle = rell; g.fill(); } if (linea) { g.strokeStyle = linea; g.lineWidth = fino() * gr; g.stroke(); } };
  const raya = (pts, color, gr = 1, parte = 1, corte = null) => { if (parte <= 0) return; const Q = pts.map(p => P(...p)); let tot = 0; const L = Q.slice(1).map((q, i) => { const d = hypot(q[0] - Q[i][0], q[1] - Q[i][1]); tot += d; return d; }); let queda = tot * parte; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); for (let i = 0; i < L.length && queda > 0; i++) { const k = min(1, queda / (L[i] || 1)); g.lineTo(Q[i][0] + (Q[i + 1][0] - Q[i][0]) * k, Q[i][1] + (Q[i + 1][1] - Q[i][1]) * k); queda -= L[i]; } g.strokeStyle = color; g.lineWidth = fino() * gr; if (corte) g.setLineDash(corte.map(x => x * fino())); g.stroke(); if (corte) g.setLineDash([]); };
  const letra = (t, x, y, tam, color = css(T), fondo = null, peso = 500) => { const px = max(10, tam * W / 100); g.font = `${peso} ${px}px "Rethink Sans", system-ui, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; if (fondo) { const w = g.measureText(t).width + px * 1.1, h = px * 1.7; g.fillStyle = fondo; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); } g.fillStyle = color; g.fillText(t, x, y + px * .04); };
  // caja con sus tres caras a la vista (arriba, frente e izquierda)
  const caja = (x0, y0, z0, x1, y1, z1, c, alfa = 1, linea = .16, gr = .8) => { const l = linea ? css(T, linea * alfa) : null; if (z1 > z0) { cara([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], css(mz(c, T, .05), alfa), l, gr); if (e.az > .5) cara([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], css(mz(c, T, .13), alfa), l, gr); } cara([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], css(c, alfa), l, gr); };

  /* ——— La nave ——— */
  function dibuja() {
    if (!W) return; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = "round";
    const ca = cos(e.az * G), sa = sin(e.az * G), se = sin(e.el * G), ce = cos(e.el * G); s = W * e.esc; const ox = W * (.5 + e.dx), oy = H * (.5 + e.dy);
    P = (x, y, z = 0) => [ox + (x * ca - y * sa) * s, oy - ((x * sa + y * ca) * se + z * ce) * s];
    a = e.largo / 2; b = e.ancho / 2; const c = e.color, tr = e.traza, V = ceil(e.largo / VANO - .01), nx = i => -a + min(i * VANO, e.largo), alto = e.alto, tinta = (k = 1) => css(T, k), pl = e.planta;
    const zMuro = max(alto * e.muros, 0), zFrente = e.muros > 0 ? max(min(zMuro, HOJA), zMuro * (1 - e.corte)) : 0;
    // andenes: dos por vano, desde el tercero; el último vano queda libre para la puerta de la gente
    const tn = tramo(tr, .5, .85) * e.puertas, hz = min(CLARO, zFrente), andenes = []; for (let i = 0; i < ceil(e.andenes - .01); i++) { const k = tramo(e.andenes - i, 0, 1) * tramo(tn * 2 - i * .14, 0, 1); if (k > 0) andenes.push({ x: nx(2 + (i >> 1)) + (i % 2 ? 9 : 3), k, q: tramo(e.camiones - i, 0, 1) }); }
    piso0 = (y) => -BAJA * (1 - pl) * tramo(y, -b + FONDO - RAMPA, -b + FONDO);
    const orillas = [-a, ...andenes.flatMap(n => [n.x - MITAD, n.x + MITAD]), a], tramos = orillas.flatMap((x, i) => i % 2 ? [] : [[x, orillas[i + 1]]]);   // lo que queda de muro entre cochera y cochera

    // patio de maniobras
    const t1 = tramo(tr, .45, .7) * e.patio; if (t1 > 0) { cara([[-a - 4, -b - PATIO], [a + 4, -b - PATIO], [a + 4, -b], [-a - 4, -b]], css(mz(B, CON, c * .75), c * .9 * e.patio)); raya([[-a - 4, -b], [-a - 4, -b - PATIO], [a + 4, -b - PATIO], [a + 4, -b]], tinta(.28 * e.patio), .8, t1, [4, 4]); }
    // capas del piso: firme, base y subbase, a la vista por el frente y el costado
    if (e.capas > 0) { let z = 0; for (const [h, col] of [[1, [214, 220, 228]], [1.5, [206, 186, 158]], [2, [160, 124, 96]]]) { const z1 = z - h * e.capas; cara([[-a, -b, z], [a, -b, z], [a, -b, z1], [-a, -b, z1]], css(col), tinta(.12), .7); cara([[-a, -b, z], [-a, b, z], [-a, b, z1], [-a, -b, z1]], css(mz(col, T, .12)), tinta(.12), .7); z = z1; } }
    // suelo de la nave: primero la plataforma de tierra; el firme de concreto llega después, con la estructura ya en pie
    cara([[-a, -b], [a, -b], [a, b], [-a, b]], css(mz(mz(B, TIE, tramo(e.estr, 0, .3) * (1 - pl)), mz(CON, B, .35), c), tramo(tr, 0, .3)));
    const jx = 12, jy = 8, tp = max(e.piso, 0); if (c > 0 || tp > 0) { const al = .05 * c + .55 * tp, col = css(mz(T, AZ, tp), al); for (let i = 1; i < jx; i++) raya([[-a + i * e.largo / jx, -b], [-a + i * e.largo / jx, b]], col, tp ? 1 : .7, tp ? tramo(tp * 1.6 - i * .05, 0, 1) : 1); for (let i = 1; i < jy; i++) raya([[-a, -b + i * e.ancho / jy], [a, -b + i * e.ancho / jy]], col, tp ? 1 : .7, tp ? tramo(tp * 1.6 - i * .07, 0, 1) : 1); }
    // muro en planta: doble línea que se va trazando y que entra en cada cochera
    const t0 = tramo(tr, 0, .42), marca = max(pl, .35); raya([[-a, -b], ...andenes.flatMap(({ x, k }) => [[x - MITAD, -b], [x - MITAD, -b + FONDO * k], [x + MITAD, -b + FONDO * k], [x + MITAD, -b]]), [a, -b], [a, b], [-a, b], [-a, -b]], tinta(marca), 2.1, t0);
    if (pl > 0) raya([[orillas[1] - (andenes.length ? .6 : a), -b + .7], [-a + .7, -b + .7], [-a + .7, b - .7], [a - .7, b - .7], [a - .7, -b + .7], [orillas.at(-2) + (andenes.length ? .6 : a), -b + .7]], tinta(.35 * pl), .7, t0);
    // ejes con su globo
    if (e.ejes > 0) { const k = e.ejes, te = tramo(tr, .3, .75); for (let i = 0; i <= V; i++) { const x = nx(i), cabe = i ? tramo(x - nx(i - 1), 3, 9) : 1; raya([[x, b + 3.6], [x, -b]], css(AZ, .32 * k * cabe), .7, tramo(te * 1.8 - i * .1, 0, 1), [7, 3, 1.5, 3]); const q = P(x, b + 5.4), r = max(8.5, 1.9 * W / 100), al = tramo(te * 1.8 - i * .1, .1, .5) * k * cabe; g.beginPath(); g.arc(q[0], q[1], r, 0, 7); g.fillStyle = css(B, al); g.fill(); g.strokeStyle = css(AZ, .5 * al); g.lineWidth = fino() * .8; g.stroke(); g.globalAlpha = al; letra(String(i + 1), q[0], q[1], 1.75, css(AZ)); g.globalAlpha = 1; } }

    // muros del fondo, vistos por dentro
    if (zMuro > 0) { const m1 = css(mz(B, CON, .5), min(1, e.muros * 2)), m2 = css(mz(B, CON, .85), min(1, e.muros * 2)); cara([[-a, b, 0], [a, b, 0], [a, b, zMuro], [-a, b, zMuro]], m1, tinta(.14), .8); cara([[a, -b, 0], [a, b, 0], [a, b, zMuro], [a, -b, zMuro]], m2, tinta(.14), .8); if (zMuro >= HOJA) { cara([[-a, b, 0], [a, b, 0], [a, b, HOJA], [-a, b, HOJA]], css(mz(LAD, B, .35), c)); cara([[a, -b, 0], [a, b, 0], [a, b, HOJA], [a, -b, HOJA]], css(mz(LAD, B, .25), c)); } }

    // lo de adentro, del fondo hacia el frente
    const cosas = [], prof = (x, y) => x * sa + y * ca; const col = (x, y, i) => cosas.push([prof(x, y), () => { const k = tramo(e.estr * 2.9 - (i % 7) * .13, 0, 1), h = alto * k, r = .42; if (pl > .05 && tr > .3) { const q = P(x, y), l = max(2.2, 1.15 * s); g.fillStyle = tinta(tramo(tr * 2.4 - .75 - (i % 7) * .08, 0, 1) * max(pl, .4)); g.fillRect(q[0] - l / 2, q[1] - l / 2, l, l); } if (h > .05 && ce > .02) { if (c > .4 || e.muros) caja(x - r, y - r, 0, x + r, y + r, h, B, 1, .3, .7); else { cara([[x - 1.2, y - 1.2], [x + 1.2, y - 1.2], [x + 1.2, y + 1.2], [x - 1.2, y + 1.2]], css(mz(CON, T, .06)), tinta(.3), .6); raya([[x, y, 0], [x, y, h]], tinta(.88), 2.1); } } }]);
    let n = 0; for (const y of [b, 0, -b]) for (let i = 0; i <= V; i++) if (!(e.techo >= 1 && e.muros >= 1 && !e.corte)) col(nx(i), y, n++ % 7);
    // racks a cada 6 m: las columnas quedan dentro del rack y los pasillos, libres
    if (e.racks > 0) { const y0 = -b + 11, y1 = b - 2, mod = 6, hr = max(0, (alto - 1.4)) * e.racks, nv = max(2, round((alto - 1.4) / 1.9)), xs = round(e.largo / 6) - 5; for (let i = 0; i < xs; i++) { const x = -a + VANO * 2 + 6 * i, k = tramo(e.racks * 1.7 - i * .12, 0, 1); if (k <= 0) continue; cosas.push([prof(x, 0) - .01, () => estante(x, y0, y1, hr * k, mod, nv, min(1, k * 2))]); } }
    if (e.taller > 0) { const k = e.taller; for (const [x, y, l, w, h, cc] of [[-a + 6.4, b - 9, 8.4, 5, 3.4, [198, 214, 232]], [-a + 6.4, 1, 8.4, 5, 2.6, [198, 214, 232]], [-a + 6.4, -b + 11, 8, 4.4, 2.2, [230, 205, 160]]]) cosas.push([prof(x, y), () => { caja(x - l / 2, y - w / 2, 0, x + l / 2, y + w / 2, h * k, cc, k); caja(x - l / 2 + 1, y - w / 2 + 1, h * k, x - l / 2 + 4, y + w / 2 - 1, (h + 1.1) * k, mz(cc, AZ, .5), k); }]); cosas.push([prof(-a + 16.6, -2), () => { caja(-a + 15.6, -b + 9, .7 * k, -a + 17.2, b - 6, 1.2 * k, [120, 132, 150], k); for (let i = 0; i < 5; i++) { const y = -b + 11 + ((i * 6 + tiempo * 1.6) % (e.ancho - 18)); caja(-a + 15.7, y, 1.2 * k, -a + 17.1, y + 1.7, 2.6 * k, [217, 185, 140], k); } }]); }
    for (const n of andenes) cosas.push([prof(n.x, -b + FONDO / 2), () => cochera(n, hz * n.k, c, pl)]);
    cosas.sort((p, q) => q[0] - p[0]).forEach(x => x[1]());

    // luz que baja por los dientes
    if (e.luz > 0) for (let i = V - 1; i >= 0; i--) { const k = tramo(e.luz * 1.6 - i * .1, 0, 1), x = nx(i); cara([[x, -b + 1, alto + DIENTE], [x, b - 1, alto + DIENTE], [x + 7, b - 1, 0], [x + 7, -b + 1, 0]], css(AMB, .13 * k * (1 - e.techo * .85))); }

    // armaduras y techo, diente por diente
    const est = tramo(e.estr, .62, 1); for (let i = V - 1; i >= 0; i--) {
      const x = nx(i), x1 = nx(i + 1), k = tramo(est * 2 - (V - 1 - i) * .19, 0, 1), za = alto, zb = alto + DIENTE * tramo(x1 - x, 0, VANO);
      if (k > 0 && e.techo < 1) { const l = tinta((.82 - .4 * c) * (1 - tramo(e.techo, .5, 1) * .7)), l2 = tinta((.5 - .24 * c) * (1 - e.techo * .6)); raya([[x, -b, za], [x, b, za]], l, 1.4, k); raya([[x, -b, zb], [x, b, zb]], l, 1.4, k); const m = 8; for (let j = 0; j <= m; j++) { const y = -b + j * e.ancho / m; if (j / m <= k) { raya([[x, y, za], [x, y, zb]], l2, .8); if (j < m) raya([[x, y, j % 2 ? zb : za], [x, y + e.ancho / m, j % 2 ? za : zb]], l2, .8); } } for (const y of [b, b / 2, 0, -b / 2, -b]) { const f = y === b || y === -b || !y; raya([[x, y, zb], [x1, y, za]], f ? l : l2, f ? 1.3 : .8, k); if (f) raya([[x, y, za], [x1, y, za]], l2, .8, k); } if (i === V - 1) { raya([[x1, -b, za], [x1, b, za]], l, 1.4, k); } }
      const q = tramo(e.techo * 2 - (V - 1 - i) * .19, 0, 1); if (q > 0) { const dz = (1 - q) * 7, al = q; cara([[x, -b, zb + dz], [x, b, zb + dz], [x1, b, za + dz], [x1, -b, za + dz]], css(mz([238, 242, 246], [246, 248, 250], .5), al), tinta(.16 * al), .8); for (let j = 1; j < 10; j++) { const y = -b + j * e.ancho / 10; raya([[x, y, zb + dz], [x1, y, za + dz]], tinta(.07 * al), .6); }
        const vid = mz(VID, [255, 226, 150], e.luz * .85); cara([[x, -b, za + dz], [x, b, za + dz], [x, b, zb + dz], [x, -b, zb + dz]], css(vid, al), tinta(.2 * al), .8); for (let j = 1; j < 8; j++) { const y = -b + j * e.ancho / 8; raya([[x, y, za + dz], [x, y, zb + dz]], css(B, .8 * al), .9); } }
    }
    // muros del frente y del costado; el del frente deja abiertas las cocheras
    if (zFrente > 0) {
      const al = min(1, e.muros * 2), lam = css(B, al), som = css(LADO, al), llena = zFrente >= alto * .98; const perfil = llena && e.techo > .3 ? [[a, -b, alto], ...Array.from({ length: V }, (_, j) => V - 1 - j).flatMap(i => [[nx(i), -b, alto + DIENTE * tramo(e.techo, .3, .9)], [nx(i), -b, alto]])] : [[a, -b, zFrente], [-a, -b, zFrente]];
      cara([[-a, b, 0], [-a, -b, 0], [-a, -b, zFrente], [-a, b, zFrente]], som, tinta(.2), .8); if (zFrente > 2) for (let j = 1; j < 20; j++) { const y = -b + j * e.ancho / 20; raya([[-a, y, HOJA], [-a, y, zFrente]], tinta(.055), .6); }
      cara([[-a, b, 0], [-a, -b, 0], [-a, -b, min(HOJA, zFrente)], [-a, b, min(HOJA, zFrente)]], css(mz(B, LAD2, c), al), tinta(.16), .7);
      const vacios = andenes.map(({ x, k }) => [[x - MITAD, -b, 0], [x - MITAD, -b, hz * k], [x + MITAD, -b, hz * k], [x + MITAD, -b, 0]]); hoyos([[-a, -b, 0], [a, -b, 0], ...perfil], vacios, lam); raya([[a, -b, 0], ...perfil, [-a, -b, 0]], tinta(.22), .8); for (const h of vacios) raya(h, tinta(.28), .8);
      if (zFrente > 2) for (let j = 1; j < 30; j++) { const x = -a + j * e.largo / 30, h = andenes.find(n => abs(n.x - x) <= MITAD); if (!h || zFrente > hz) raya([[x, -b, h ? max(HOJA, hz * h.k) : HOJA], [x, -b, zFrente]], tinta(.05), .6); }
      for (const [xa, xb] of tramos) cara([[xa, -b, 0], [xb, -b, 0], [xb, -b, min(HOJA, zFrente)], [xa, -b, min(HOJA, zFrente)]], css(mz(B, LAD, c), al), tinta(.16), .7);
      if (zFrente > 2) for (let j = 0; j < 5; j++) { const y = -b + 4 + j * (e.ancho - 8) / 4.6; cara([[-a, y, zFrente * .55], [-a, y + 4, zFrente * .55], [-a, y + 4, zFrente * .72], [-a, y, zFrente * .72]], css(VID, .75 * al * c), tinta(.16), .6); }
      // puerta de la gente, a nivel de calle y con su techito, en el vano libre
      if (zFrente > 3) { const x = nx(V - 1) + (nx(V) - nx(V - 1)) * .5, kp = al * c * tramo(nx(V) - nx(V - 1), 6, 12) * e.puertas; if (kp > 0) { cara([[x - .55, -b, 0], [x + .55, -b, 0], [x + .55, -b, 2.2], [x - .55, -b, 2.2]], css([128, 139, 154], kp), tinta(.3 * kp), .7); techito(x, -b, 2.6, 1.1, 1, kp); } }
    }
    // rampas, guarniciones y tráileres: lo de afuera, de derecha a izquierda
    for (const n of andenes.toReversed()) afuera(n, c, pl);
    // oficinas al frente
    const to = tramo(tr, .6, .95); if (e.niveles > 0 && to > 0) { const w = e.largo * .27, x1 = -a, x2 = -a + w, y1 = -b - 7.5, h = 3.5 * e.niveles * (1 - pl) * min(1, max(e.muros, e.estr > 0 ? 0 : 1) + c); if (pl > .05) { raya([[x1, -b], [x1, y1], [x2, y1], [x2, -b]], tinta(.95 * pl), 1.9, to); for (const f of [.34, .67]) raya([[x1 + w * f, y1], [x1 + w * f, -b]], tinta(.5 * pl), .8, to); cara([[x1, y1], [x2, y1], [x2, -b - .6], [x1, -b - .6]], css([226, 238, 250], .55 * pl * to)); }
      if (h > .1) { caja(x1, y1, 0, x2, -b, h, B, 1, .2); const nv = ceil(e.niveles - .01), cr = css(mz([210, 226, 242], [98, 160, 220], c)), mo = (w - 2) / 6; for (let j = 0; j < nv; j++) { const z0 = 3.5 * j + 1, z1 = min(h - .25, 3.5 * j + 2.8), xf = x2 - 1 - (j ? 0 : mo); if (z1 <= z0) continue; cara([[x1 + 1, y1, z0], [xf, y1, z0], [xf, y1, z1], [x1 + 1, y1, z1]], cr, tinta(.15), .7); cara([[x1, y1 + 1, z0], [x1, -b - 1, z0], [x1, -b - 1, z1], [x1, y1 + 1, z1]], css(mz([198, 214, 232], [74, 130, 190], c)), tinta(.15), .7); for (let i = 1; i < (j ? 6 : 5); i++) { const x = x1 + 1 + i * mo; raya([[x, y1, z0], [x, y1, z1]], css(B, .9), 1); } }
        // la entrada: puerta de cristal a nivel de calle
        const x = x2 - 1 - mo / 2 + .2, zp = min(2.4, h - .3); if (zp > .4) { cara([[x - .95, y1, 0], [x + .95, y1, 0], [x + .95, y1, zp], [x - .95, y1, zp]], css(mz([198, 214, 232], [58, 104, 158], c)), tinta(.25), .7); raya([[x, y1, 0], [x, y1, zp]], css(B, .9), .8); if (h > 3) techito(x, y1, 2.75, 1.5, 1.3, 1); } } }
    // energía: transformador, acometida y tablero
    if (e.luz > 0 && e.muros > .3) { const k = tramo(e.luz, .15, .7), x = -a - 7, y = b - 9; caja(x - 1.6, y - 1.6, 0, x + 1.6, y + 1.6, 3 * k, [120, 158, 120], k); raya([[x + 1.6, y, .05], [-a, y, .05], [-a, y, 3]], css(AMB, 1), 2.4, tramo(e.luz, .4, 1)); }
    // cotas
    if (e.cotas > 0) { const k = e.cotas * tramo(tr, .7, 1); if (k > 0) { cota([-a, b + 10.2], [a, b + 10.2], `${e.largo.toFixed(2)} m`, k, .5); cota([a + 8.5, -b], [a + 8.5, b], `${e.ancho.toFixed(2)} m`, k, .5); } }
    if (e.cota > 0) { cota([-a - 3.4, -b, 0], [-a - 3.4, -b, alto], `${+alto.toFixed(1)} m`, e.cota, .5, true); }
  }
  // una cara con huecos: se ve lo que hay detrás de cada hueco
  function hoyos(pts, vacios, rell) { g.beginPath(); for (const F of [pts, ...vacios]) { F.forEach((p, i) => { const q = P(...p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); } g.fillStyle = rell; g.fill("evenodd"); }
  const techito = (x, y, z, m, v, k) => cara([[x - m, y, z], [x + m, y, z], [x + m, y - v, z - .2], [x - m, y - v, z - .2]], css([232, 236, 241], k), tinta0(.3 * k), .7);
  const tinta0 = k => css(T, k);
  /* La cochera techada, por dentro. Solo baja la rampa: el piso de la nave, el patio y la orilla de los muretes quedan a nivel de calle. */
  function cochera({ x, k, q }, h, c, pl) {
    const w = MITAD, yd = -b + FONDO, yf = yd - RAMPA, zb = -BAJA * (1 - pl), con = mz([222, 227, 233], [190, 198, 208], c);
    // la zanja de la rampa se ve por su boca, que está a nivel de calle: la orilla de este lado tapa lo que queda pegado a ella
    g.save(); g.beginPath(); for (const p of [[x - w, yf], [x + w, yf], [x + w, yd], [x - w, yd]]) { const r = P(...p); g.lineTo(r[0], r[1]); } g.closePath(); if (pl < .98) g.clip();
    cara([[x - w, yf, 0], [x + w, yf, 0], [x + w, yd, zb], [x - w, yd, zb]], css(mz(con, [236, 242, 249], pl), k), tinta0(.3 * k * pl), .8);
    if (zb < -.05) { const zm = piso0(-b); if (h > 2) cara([[x - w, -b, zm], [x + w, -b, zm], [x + w, yd, zb], [x - w, yd, zb]], css(T, .16 * k * tramo(h, 2, CLARO)));      // sombra del techo
      if (q > 0) { const d = (1 - q) * 26; cara([[x - 1.2, max(yf, -b - 17 - d), piso0(max(yf, -b - 17 - d))], [x + 1.8, max(yf, -b - 17 - d), piso0(max(yf, -b - 17 - d))], [x + 1.8, max(yf, yd - d), piso0(yd - d)], [x - 1.2, max(yf, yd - d), piso0(yd - d)]], css(T, .2 * min(1, q * 2.4))); }
      cara([[x - w, yd, zb], [x + w, yd, zb], [x + w, yd, 0], [x - w, yd, 0]], css(mz(con, T, .16), k)); for (const m of [-.95, .95]) cara([[x + m - .2, yd, -.62], [x + m + .2, yd, -.62], [x + m + .2, yd, -.12], [x + m - .2, yd, -.12]], css(HULE, k));   // frente de concreto con sus topes de hule
      cara([[x + w, yf, 0], [x + w, yd, 0], [x + w, yd, zb]], css(mz(con, T, .24), k)); }
    g.restore();
    if (pl > .05) { raya([[x, yf - 3, 0], [x, yd - 2, 0]], css(AZ, .75 * k * pl), 1.1); raya([[x - .9, yd - 3.4, 0], [x, yd - 1.8, 0], [x + .9, yd - 3.4, 0]], css(AZ, .75 * k * pl), 1.1); raya([[x - 1.5, yd], [x + 1.5, yd]], css(B, k * pl), 3.4); raya([[x - 1.5, yd], [x + 1.5, yd]], css(AZ, k * pl), 1.8); }
    if (h <= .05) return;
    cara([[x + w, -b, 0], [x + w, yd, 0], [x + w, yd, h], [x + w, -b, h]], css(mz(LADO, T, .13), k), tinta0(.12 * k), .7); cara([[x - w, yd, 0], [x + w, yd, 0], [x + w, yd, h], [x - w, yd, h]], css(mz(B, T, .13), k), tinta0(.12 * k), .7);
    // cortina blanca con su sello de hule; se abre cuando la caja ya llegó
    const sube = tramo(q, .8, 1), hs = min(3.5, h), hc = min(3.2, h); cara([[x - 1.8, yd, 0], [x + 1.8, yd, 0], [x + 1.8, yd, hs], [x - 1.8, yd, hs]], css(HULE, k)); if (sube < 1) { const z0 = hc * sube; cara([[x - 1.5, yd, z0], [x + 1.5, yd, z0], [x + 1.5, yd, hc], [x - 1.5, yd, hc]], css([246, 248, 250], k)); for (let j = 1; j < 5; j++) if (hc * j / 5 > z0) raya([[x - 1.5, yd, hc * j / 5], [x + 1.5, yd, hc * j / 5]], tinta0(.16 * k), .7); }
    if (q > 0) trailer(x, q, true);
    if (h < 2) cara([[x - w, -b, 0], [x - w, yd, 0], [x - w, yd, h], [x - w, -b, h]], css(LADO, k), tinta0(.14 * k), .7);
  }
  // afuera: guarnición amarilla a nivel a los dos lados de la rampa, bolardos y tráiler
  function afuera({ x, k, q }, c, pl) {
    const w = MITAD, yf = -b + FONDO - RAMPA, m = k * (1 - pl); if (m > 0) { for (const [xa, xb] of [[x + w, x + w + .28], [x - w - .28, x - w]]) cara([[xa, yf], [xb, yf], [xb, -b], [xa, -b]], css(mz([226, 230, 236], AMA, c), m)); for (const xb of [x + w + .5, x - w - .5]) raya([[xb, -b - .7, 0], [xb, -b - .7, 1.1]], css(mz([200, 206, 214], AMA, c), m), 1.9); }
    if (q > 0) trailer(x, q, false);
  }
  function cota(p, q, t, k, f, fuerte) { const A = P(...p), Z = P(...q), dx = Z[0] - A[0], dy = Z[1] - A[1], L = hypot(dx, dy) || 1, ux = -dy / L, uy = dx / L, r = W / 100 * .9, c = fuerte ? AZ : T; g.globalAlpha = k; raya([p, q], css(c, fuerte ? .9 : .5), fuerte ? 1.5 : .9); for (const [x, y] of [A, Z]) { g.beginPath(); g.moveTo(x - (ux + dx / L) * r, y - (uy + dy / L) * r); g.lineTo(x + (ux + dx / L) * r, y + (uy + dy / L) * r); g.lineWidth = fino() * 1.3; g.strokeStyle = css(c, .8); g.stroke(); } letra(t, A[0] + dx * f, A[1] + dy * f, 2.5, fuerte ? css(B) : css(T), fuerte ? css(AZ) : css(B)); g.globalAlpha = 1; }
  function estante(x, y0, y1, h, mod, nv, al) { const w = 2.2, dy = (y1 - y0) / mod, plano = cos(e.el * G) < .03; if (plano || h < .3) { cara([[x - w / 2, y0, h], [x + w / 2, y0, h], [x + w / 2, y1, h], [x - w / 2, y1, h]], css([214, 228, 243], al), css(AZ, .5 * al), .8); for (let j = 1; j < mod; j++) raya([[x - w / 2, y0 + j * dy, h], [x + w / 2, y0 + j * dy, h]], css(AZ, .4 * al), .7); return; }
    const hz = h / nv, tarima = [[222, 192, 150], [205, 172, 128], [232, 208, 172], [176, 200, 226]]; for (let j = mod - 1; j >= 0; j--) for (let v = 0; v < nv; v++) { const z = v * hz, y = y0 + j * dy, t = tarima[(j * 7 + v * 3 + round(x + 200)) % 4]; cara([[x - w / 2, y + .4, z + .12], [x - w / 2, y + dy - .4, z + .12], [x - w / 2, y + dy - .4, z + hz * .78], [x - w / 2, y + .4, z + hz * .78]], css(mz(t, T, .08), al)); if (!j) cara([[x - w / 2 + .15, y0, z + .12], [x + w / 2 - .15, y0, z + .12], [x + w / 2 - .15, y0, z + hz * .78], [x - w / 2 + .15, y0, z + hz * .78]], css(t, al)); if (v === nv - 1) cara([[x - w / 2, y + .4, z + hz * .78], [x + w / 2, y + .4, z + hz * .78], [x + w / 2, y + dy - .4, z + hz * .78], [x - w / 2, y + dy - .4, z + hz * .78]], css(mz(t, B, .3), al)); }
    for (let v = 0; v <= nv - 1; v++) raya([[x + w / 2, y0, v * hz + .08], [x - w / 2, y0, v * hz + .08], [x - w / 2, y1, v * hz + .08]], css([220, 128, 48], .95 * al), 1.1); for (let j = 0; j <= mod; j++) raya([[x - w / 2, y0 + j * dy, 0], [x - w / 2, y0 + j * dy, h]], css([38, 96, 170], .95 * al), 1.1); raya([[x + w / 2, y0, 0], [x + w / 2, y0, h]], css([38, 96, 170], .95 * al), 1.1); }
  /* Tráiler de 53 pies, de reversa en su rampa: las llantas siguen el suelo, el piso de la caja queda al ras del de la nave y el tractor mira a la calle.
     Se dibuja en dos partes: la que entra en la cochera y la que queda afuera. */
  function trailer(x, q, dentro) {
    const c = e.color, d = (1 - q) * 26, y = v => -b + FONDO - .15 - d - v, al = min(1, q * 2.4), L = 16.15, w = 1.3, h = 2.8, li = css(T, .22 * al), z1 = piso0(y(2.85)) + 1.15, z2 = piso0(y(14)) + 1.2, z = v => z1 + (v - 2.85) * (z2 - z1) / 11.15, corte = acota(FONDO - .15 - d, 0, L);   // v: metros desde las puertas de la caja
    const v0 = dentro ? 0 : corte, v1 = dentro ? corte : L, gris = css([58, 66, 80], al), llanta = (v, r = .5) => { if ((v < corte) !== dentro) return; const Y = y(v), Z = piso0(Y) + r, xl = x - w + .04; for (const [m, col] of [[r, css([34, 39, 50], al)], [r * .45, css([150, 160, 174], al)]]) cara(Array.from({ length: 16 }, (_, i) => [xl, Y + m * cos(i * PI / 8), Z + m * sin(i * PI / 8)]), col); };
    if (!dentro) { const yb = y(20.9), yt = min(y(corte), -b + FONDO - RAMPA); if (yt > yb) cara([[x - 1.2, yb], [x + 1.8, yb], [x + 1.8, yt], [x - 1.2, yt]], css(T, .16 * al)); }
    // tractor: chasis, cabina y cofre
    const ca = mz([210, 224, 240], AZ, max(c, .75)), pieza = (va, vb, za, zb, m, col, cl = .2) => { cara([[x - m, y(va), za], [x - m, y(vb), za], [x - m, y(vb), zb], [x - m, y(va), zb]], css(mz(col, T, .16), al), li, .8); cara([[x - m, y(vb), za], [x + m, y(vb), za], [x + m, y(vb), zb], [x - m, y(vb), zb]], css(col, al), li, .8); cara([[x - m, y(va), zb], [x + m, y(va), zb], [x + m, y(vb), zb], [x - m, y(vb), zb]], css(mz(col, B, cl), al), li, .8); };
    if (!dentro) { pieza(12.6, L, .62, .98, .5, [70, 78, 92], 0); llanta(13.2); llanta(14.5); }
    // caja: sin raya donde cruza la fachada, para que se vea de una pieza
    if (v1 > v0) { const u = max(0, v0 - (dentro ? 0 : .06)); cara([[x - w, y(u), z(u)], [x - w, y(v1), z(v1)], [x - w, y(v1), z(v1) + h], [x - w, y(u), z(u) + h]], css([226, 232, 239], al)); cara([[x - w, y(u), z(u) + h], [x + w, y(u), z(u) + h], [x + w, y(v1), z(v1) + h], [x - w, y(v1), z(v1) + h]], css(B, al)); for (const [X, m] of [[x - w, 0], [x - w, h], [x + w, h]]) raya([[X, y(u), z(u) + m], [X, y(v1), z(v1) + m]], li, .8); if (!v0) raya([[x - w, y(0), z(0)], [x - w, y(0), z(0) + h], [x + w, y(0), z(0) + h]], li, .8); }
    llanta(2.2); llanta(3.5); if (dentro) return;
    cara([[x - w, y(L), z(L)], [x + w, y(L), z(L)], [x + w, y(L), z(L) + h], [x - w, y(L), z(L) + h]], css([240, 243, 247], al), li, .8);
    pieza(L, 17, .62, .98, .5, [70, 78, 92], 0); pieza(16.9, 19.1, .62, 3.35, 1.22, ca); cara([[x - 1.05, y(19.1), 2.1], [x + 1.05, y(19.1), 2.1], [x + 1.05, y(19.1), 3.05], [x - 1.05, y(19.1), 3.05]], css([190, 220, 246], al)); cara([[x - 1.22, y(17.9), 2.1], [x - 1.22, y(18.85), 2.1], [x - 1.22, y(18.85), 2.95], [x - 1.22, y(17.9), 2.95]], css([170, 204, 236], al));
    pieza(19.1, 20.8, .62, 1.95, 1.05, ca); cara([[x - .55, y(20.8), .85], [x + .55, y(20.8), .85], [x + .55, y(20.8), 1.7], [x - .55, y(20.8), 1.7]], css([206, 214, 224], al)); cara([[x - 1.05, y(20.8), .42], [x + 1.05, y(20.8), .42], [x + 1.05, y(20.8), .72], [x - 1.05, y(20.8), .72]], gris); llanta(19.9, .52);
  }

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
