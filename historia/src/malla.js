// Constructor de geometría: junta cajas, vigas, cilindros y perfiles en una sola malla.
// Cada vértice lleva: posición, normal, uv en metros (para los patrones del sombreador), color, material y número de pieza.
// Las medidas van en metros; y es la altura.
import { VIVA, TRAMA } from "./comun.js";
import { BufferGeometry, BufferAttribute, ShapeUtils, Vector2 } from "three";

// Patrones que dibuja el sombreador sobre cada cara (ver material.js)
export const P = { LISO: 0, LAMINA: 1, PANEL: 2, PUNTOS: 3, CORTINA: 4, CUBIERTA: 5, RIESGO: 6, VENTANA: 7, TRAILER: 8, RACK: 9, CARTON: 10, CALCA: 11, ASFALTO: 12 };

export const C = {
  tinta: "#12243b", tinta2: "#1d3654", noche: "#0b1726", acero: "#8294a8", aceroClaro: "#b9c4d0",
  blanco: "#f5f8fb", hueso: "#e6ebf1", concreto: "#cdd6e0", amarillo: "#ffc20e", ambar: "#ffb000",
  luz: "#fff1cf", vidrio: "#9fb6cc", goma: "#16202c", azul: "#1f6fd6", madera: "#d9b27c", naranja: "#ff8a1f",
};

const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const cache = {};
const col = (h) => cache[h] || (cache[h] = rgb(h));

// Cortes para que la sombra de contacto (oclusión) se vea suave cerca de las orillas
function cortes(len, seg) {
  if (VIVA || !seg || len < 1.6) return [0, len];
  const orilla = [0, 0.3, 0.9].filter((v) => v < len / 2);
  const ini = orilla[orilla.length - 1], fin = len - ini;
  const n = Math.max(1, Math.round((fin - ini) / seg));
  const out = [...orilla];
  for (let i = 1; i < n; i++) out.push(ini + (fin - ini) * i / n);
  for (let i = orilla.length - 1; i >= 0; i--) out.push(len - orilla[i]);
  return out;
}

export class Malla {
  constructor() {
    this.p = []; this.n = []; this.u = []; this.c = []; this.m = []; this.k = []; this.i = [];
    this.nv = 0; this.w = []; this.cara = [0, 0, 0, 0]; this.parte = 0; this.pivotes = [];
    this.T = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; this.pila = []; this.voltea = false;
  }

  // ---------------------------------------------------------------- Transformación actual (se apila)
  dentro({ x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1 }, fn) {
    this.pila.push([this.T, this.voltea]);
    const a = this.T;
    const cy = Math.cos(ry), sY = Math.sin(ry), cx = Math.cos(rx), sX = Math.sin(rx), cz = Math.cos(rz), sZ = Math.sin(rz);
    // R = Ry * Rx * Rz
    const r = [
      cy * cz + sY * sX * sZ, -cy * sZ + sY * sX * cz, sY * cx,
      cx * sZ, cx * cz, -sX,
      -sY * cz + cy * sX * sZ, sY * sZ + cy * sX * cz, cy * cx,
    ];
    const b = [r[0] * sx, r[1] * sy, r[2] * sz, x, r[3] * sx, r[4] * sy, r[5] * sz, y, r[6] * sx, r[7] * sy, r[8] * sz, z];
    const o = new Array(12);
    for (let f = 0; f < 3; f++) for (let c = 0; c < 4; c++) {
      o[f * 4 + c] = a[f * 4] * b[c] + a[f * 4 + 1] * b[4 + c] + a[f * 4 + 2] * b[8 + c] + (c === 3 ? a[f * 4 + 3] : 0);
    }
    this.T = o;
    if (sx * sy * sz < 0) this.voltea = !this.voltea;
    fn(this);
    [this.T, this.voltea] = this.pila.pop();
    return this;
  }

  // Pieza que se mueve por separado: guarda su punto de apoyo (en coordenadas ya transformadas)
  pieza(id, pivote) {
    this.parte = id;
    if (pivote) { const t = this.T, [x, y, z] = pivote; this.pivotes[id] = [t[0] * x + t[1] * y + t[2] * z + t[3], t[4] * x + t[5] * y + t[6] * z + t[7], t[8] * x + t[9] * y + t[10] * z + t[11]]; }
    return this;
  }

  v(x, y, z, nx, ny, nz, u, w, o) {
    const t = this.T, c = o._c;
    this.p.push(t[0] * x + t[1] * y + t[2] * z + t[3], t[4] * x + t[5] * y + t[6] * z + t[7], t[8] * x + t[9] * y + t[10] * z + t[11]);
    let a = t[0] * nx + t[1] * ny + t[2] * nz, b = t[4] * nx + t[5] * ny + t[6] * nz, d = t[8] * nx + t[9] * ny + t[10] * nz;
    const l = Math.hypot(a, b, d) || 1;
    this.n.push(a / l, b / l, d / l);
    this.u.push(u, w);
    this.c.push(c[0], c[1], c[2]);
    this.m.push(o.p || 0, Math.round((o.e || 0) * 255), Math.round((o.g === undefined ? 0.25 : o.g) * 255), o.q || 0);
    this.k.push(this.parte); if (TRAMA) this.w.push(...this.cara);
    return this.nv++;
  }

  tri(a, b, c) { if (this.voltea) this.i.push(a, c, b); else this.i.push(a, b, c); }

  // Cuadro a-b-c-d (sentido contrario al reloj visto de frente); u va de a→b y v de a→d
  cuad(a, b, c, d, o = {}) {
    o._c = col(o.c || C.blanco);
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ad = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [ab[1] * ad[2] - ab[2] * ad[1], ab[2] * ad[0] - ab[0] * ad[2], ab[0] * ad[1] - ab[1] * ad[0]];
    const l = Math.hypot(...n) || 1; n = n.map((q) => q / l);
    const lu = Math.hypot(...ab), lv = Math.hypot(...ad);
    const cu = o.cu || cortes(lu, o.seg), cv = o.cv || cortes(lv, o.seg);
    const u0 = o.u0 || 0, v0 = o.v0 || 0, base = this.nv, nu = cu.length; this.cara = [lu, lv, u0, v0];
    for (const w of cv) {
      const s = w / lv;
      for (const q of cu) {
        const r = q / lu;
        // bilineal: sirve también para cuadros que no son rectángulos
        const x = (1 - s) * ((1 - r) * a[0] + r * b[0]) + s * ((1 - r) * d[0] + r * c[0]);
        const y = (1 - s) * ((1 - r) * a[1] + r * b[1]) + s * ((1 - r) * d[1] + r * c[1]);
        const z = (1 - s) * ((1 - r) * a[2] + r * b[2]) + s * ((1 - r) * d[2] + r * c[2]);
        this.v(x, y, z, n[0], n[1], n[2], u0 + (o.ui || (this.voltea && o.p === P.PUNTOS) ? lu - q : q), v0 + w, o);
      }
    }
    for (let j = 0; j < cv.length - 1; j++) for (let i = 0; i < nu - 1; i++) {
      const A = base + j * nu + i, B = A + 1, D = A + nu, E = D + 1;
      // la diagonal alterna para que la oclusión no se note en franjas
      if ((i + j) & 1) { this.tri(A, B, D); this.tri(B, E, D); } else { this.tri(A, B, E); this.tri(A, E, D); }
    }
    return this;
  }

  // Calca (letrero, número o logo) tomada del atlas: r = [u0, v0, u1, v1]. Si la malla está en espejo, no se voltea el texto.
  calca(a, b, c, d, r, o = {}) {
    this.cara = [-1, 0, 0, 0]; o = { g: 0.2, ...o, p: P.CALCA }; o._c = col(o.c || C.blanco);
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ad = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    const n = [ab[1] * ad[2] - ab[2] * ad[1], ab[2] * ad[0] - ab[0] * ad[2], ab[0] * ad[1] - ab[1] * ad[0]];
    const [ua, ub] = this.voltea ? [r[2], r[0]] : [r[0], r[2]], k = this.nv;
    this.v(...a, ...n, ua, r[1], o); this.v(...b, ...n, ub, r[1], o); this.v(...c, ...n, ub, r[3], o); this.v(...d, ...n, ua, r[3], o);
    this.tri(k, k + 1, k + 2); this.tri(k, k + 2, k + 3);
    return this;
  }

  // Caja por sus límites. o.caras: letras de las caras que se dibujan (x -x, X +x, y -y, Y +y, z -z, Z +z)
  caja(x0, y0, z0, x1, y1, z1, o = {}) {
    if (x1 < x0) [x0, x1] = [x1, x0]; if (y1 < y0) [y0, y1] = [y1, y0]; if (z1 < z0) [z0, z1] = [z1, z0];
    const f = o.caras || "xXyYzZ", k = (e) => ({ ...o, ...(o[e] || {}) });
    if (f.includes("Z")) this.cuad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], k("Z"));
    if (f.includes("z")) this.cuad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], k("z"));
    if (f.includes("X")) this.cuad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], k("X"));
    if (f.includes("x")) this.cuad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], k("x"));
    if (f.includes("Y")) this.cuad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], k("Y"));
    if (f.includes("y")) this.cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], k("y"));
    return this;
  }

  // Viga de sección rectangular entre dos puntos
  viga(a, b, w, h, o = {}) {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d);
    const f = d.map((q) => q / L);
    let up = Math.abs(f[1]) > 0.95 ? [0, 0, 1] : [0, 1, 0];
    let s = [up[1] * f[2] - up[2] * f[1], up[2] * f[0] - up[0] * f[2], up[0] * f[1] - up[1] * f[0]];
    const ls = Math.hypot(...s); s = s.map((q) => q / ls);
    up = [f[1] * s[2] - f[2] * s[1], f[2] * s[0] - f[0] * s[2], f[0] * s[1] - f[1] * s[0]];
    const q = (p, i, j) => [p[0] + s[0] * i * w / 2 + up[0] * j * h / 2, p[1] + s[1] * i * w / 2 + up[1] * j * h / 2, p[2] + s[2] * i * w / 2 + up[2] * j * h / 2];
    const A = [q(a, -1, -1), q(a, 1, -1), q(a, 1, 1), q(a, -1, 1)], B = [q(b, -1, -1), q(b, 1, -1), q(b, 1, 1), q(b, -1, 1)];
    this.cuad(B[1], A[1], A[2], B[2], o); this.cuad(A[0], B[0], B[3], A[3], o);
    this.cuad(A[3], B[3], B[2], A[2], o); this.cuad(A[1], B[1], B[0], A[0], o);
    if (!o.abierta) { this.cuad(B[0], B[1], B[2], B[3], o); this.cuad(A[1], A[0], A[3], A[2], o); }
    return this;
  }

  // Cilindro o cono recto. eje: "x", "y" o "z"; r2 es el radio del extremo final
  cil(x, y, z, r, L, eje = "y", lados = 12, o = {}, r2 = r) {
    o._c = col(o.c || C.blanco);
    const at = (e, c, s) => eje === "y" ? [x + c, y + e, z + s] : eje === "x" ? [x + e, y + s, z + c] : [x + s, y + c, z + e];
    const nn = (c, s) => eje === "y" ? [c, 0, s] : eje === "x" ? [0, s, c] : [s, c, 0];
    const cu = o.cv || [0, L], base = this.nv, N = lados + 1; this.cara = [2 * Math.PI * r, L, 0, 0];
    for (const e of cu) for (let i = 0; i < N; i++) {
      const a = i / lados * Math.PI * 2, rr = r + (r2 - r) * e / L, c = Math.cos(a), s = Math.sin(a);
      this.v(...at(e, c * rr, s * rr), ...nn(c, s), i / lados * 2 * Math.PI * r, e, o);
    }
    for (let j = 0; j < cu.length - 1; j++) for (let i = 0; i < lados; i++) {
      const A = base + j * N + i, B = A + 1, D = A + N, E = D + 1;
      this.tri(A, D, B); this.tri(B, D, E);
    }
    if (o.tapas !== false) for (const [e, rr, sg] of [[0, r, -1], [L, r2, 1]]) {
      if (rr < 1e-4) continue;
      const ot = { ...o, ...(o.tapa || {}) }; ot._c = col(ot.c || C.blanco);
      const nrm = eje === "y" ? [0, sg, 0] : eje === "x" ? [sg, 0, 0] : [0, 0, sg];
      this.cara = [0, 0, 0, 0]; const c0 = this.v(...at(e, 0, 0), ...nrm, 0, 0, ot);
      const b0 = this.nv;
      for (let i = 0; i < N; i++) { const a = i / lados * Math.PI * 2; this.v(...at(e, Math.cos(a) * rr, Math.sin(a) * rr), ...nrm, Math.cos(a) * rr, Math.sin(a) * rr, ot); }
      for (let i = 0; i < lados; i++) sg > 0 ? this.tri(c0, b0 + i + 1, b0 + i) : this.tri(c0, b0 + i, b0 + i + 1);
    }
    return this;
  }

  // Perfil (lista de [a, b]) extruido. plano "zy": puntos [z, y] y se extruye en x; "xy": puntos [x, y] y se extruye en z.
  // anchos: medio ancho por punto (para carrocerías que se angostan); si no, va de e0 a e1.
  perfil(pts, plano, e0, e1, o = {}, anchos = null) {
    const area = ShapeUtils.area(pts.map((q) => new Vector2(q[0], q[1])));
    const horario = area < 0;
    const P3 = (i, lado) => {
      const [a, b] = pts[i], e = anchos ? lado * anchos[i] : (lado < 0 ? e0 : e1);
      return plano === "zy" ? [e, b, a] : [a, b, e];
    };
    const tris = ShapeUtils.triangulateShape(pts.map((q) => new Vector2(q[0], q[1])), []);
    for (const lado of [-1, 1]) {
      const ol = { ...o, ...(o.lado || {}) }; ol._c = col(ol.c || C.blanco);
      if (ol.oculto) continue; this.cara = [0, 0, 0, 0];
      const n = plano === "zy" ? [lado, 0, 0] : [0, 0, lado], base = this.nv;
      pts.forEach((q, i) => this.v(...P3(i, lado), ...n, q[0], q[1], ol));
      for (const [a, b, c] of tris) {
        // en "zy" el eje x sale hacia atrás del plano (z, y), así que el sentido se invierte
        const frente = (plano === "zy" ? lado < 0 : lado > 0);
        if (frente) this.tri(base + a, base + b, base + c); else this.tri(base + a, base + c, base + b);
      }
    }
    if (o.canto !== false) {
      const N = pts.length, idx = [...Array(N).keys()]; if (horario) idx.reverse();
      for (let k = 0; k < N; k++) {
        const i = idx[k], j = idx[(k + 1) % N], oc = { ...o, ...((o.cantos && o.cantos[horario ? j : i]) || {}) };
        if (oc.oculto) continue;
        if (plano === "zy") this.cuad(P3(i, -1), P3(i, 1), P3(j, 1), P3(j, -1), { ...oc, seg: o.seg });
        else this.cuad(P3(i, -1), P3(j, -1), P3(j, 1), P3(i, 1), { ...oc, seg: o.seg });
      }
    }
    return this;
  }

  esfera(x, y, z, r, o = {}, nx = 12, ny = 8, y0 = 0, y1 = 1) {
    o._c = col(o.c || C.blanco);
    const base = this.nv; this.cara = [-1, 0, 0, 0];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const t = (y0 + (y1 - y0) * j / ny) * Math.PI, f = i / nx * Math.PI * 2;
      const a = Math.sin(t) * Math.cos(f), b = Math.cos(t), c = Math.sin(t) * Math.sin(f);
      this.v(x + a * r, y + b * r, z + c * r, a, b, c, i, j, o);
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const A = base + j * (nx + 1) + i, B = A + 1, D = A + nx + 1, E = D + 1;
      this.tri(A, B, D); this.tri(B, E, D);
    }
    return this;
  }

  geometria(conPiezas = false, ao = null) {
    const g = new BufferGeometry(), nv = this.nv;
    g.setAttribute("position", new BufferAttribute(new Float32Array(this.p), 3));
    const n = new Int8Array(nv * 4);
    for (let i = 0; i < nv; i++) for (let j = 0; j < 3; j++) n[i * 4 + j] = Math.round(this.n[i * 3 + j] * 127);
    g.setAttribute("normal", new BufferAttribute(n, 4, true));
    g.setAttribute("aUv", new BufferAttribute(new Float32Array(this.u), 2));
    // color y oclusión en un solo atributo
    const c = new Uint8Array(nv * 4);
    for (let i = 0; i < nv; i++) { c[i * 4] = this.c[i * 3]; c[i * 4 + 1] = this.c[i * 3 + 1]; c[i * 4 + 2] = this.c[i * 3 + 2]; c[i * 4 + 3] = ao ? ao[i] : 255; }
    g.setAttribute("aCol", new BufferAttribute(c, 4, true));
    g.setAttribute("aMat", new BufferAttribute(new Uint8Array(this.m), 4, false));
    if (TRAMA) g.setAttribute("aCara", new BufferAttribute(new Float32Array(this.w), 4));
    if (conPiezas) g.setAttribute("aPieza", new BufferAttribute(new Float32Array(this.k), 1));
    g.setIndex(new BufferAttribute(nv > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1));
    g.computeBoundingSphere();
    return g;
  }
}
