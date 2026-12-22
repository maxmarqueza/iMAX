// La cámara de la toma: misma vista que la placa, con un paso corto hacia los lados o al frente para que se sienta el volumen
import { lim, mez } from "../util.js";
const CUMBRE = Array.from({ length: 37 }, (_, i) => [i * 2, 42.9, 9.8 + 3 * (1 - Math.abs((i * 2 % 24) - 12) / 12)]);          // orilla de atrás del techo, la que se acerca al texto
export function crearCamara(H, caja) {
  const c = H.cam, D = H.disenio, KW = 1 + D.izq + D.der, KH = 1 + D.arr + D.aba, an = c.der - c.izq, al = c.arriba - c.abajo, dw = an / KW, dh = al / KH, x0 = c.izq + D.izq * dw, y0 = c.abajo + D.aba * dh, N = 8, FAR = 1400, A = FAR / (FAR - N), B = -FAR * N / (FAR - N);
  const L = { izq: c.izq + an * caja[0], der: c.izq + an * caja[2], arriba: c.arriba - al * caja[1], abajo: c.arriba - al * caja[3] };          // lo que alcanza a cubrir la imagen cargada
  const lado = (s, w) => Math.min(Math.max(s, L.izq), L.der - w);
  const V = { c0: c.c, x: c.x, y: c.y, f: c.z, placa: [c.izq, c.abajo, c.der, c.arriba], A, B, vista: [0, 0, 1, 1], ax: 0, ay: 0, az: 0, wf: 1 / 62, dw, dh, VP: new Float32Array(16), W: 1, H: 1, acerca: 0, fx: .6, fy: .45, corre: 0,
    // encuadre según la forma de la pantalla: en ancho se abre hacia la izquierda (ahí va el título); en alto se centra en la esquina de la nave
    encuadra(W, Hh, cajas = V.cajas || []) {
      V.W = W; V.H = Hh; V.cajas = cajas; const a = W / Hh, alto = V.alto = a < 1.02, h0 = alto ? dh * mez(1.24, 1.12, lim((a - .46) / .5)) : Math.min(dh, an / a), zx = alto ? 1.2 : Math.min(1.2, an / (h0 * a));
      const pon = (z, baja) => {
        const h = h0 * z, w = h * a, s = alto ? x0 + dw * mez(.575, .56, lim((a - .46) / .5)) - w * .5 : w > dw ? Math.max(c.izq, x0 - (w - dw)) : x0 + (dw - w) * .62;
        return [lado(s, w), (alto ? y0 - dh * .035 : y0) + baja / Hh * h, w, h];
      }, va = ([s, t, w, h], p) => { const r = [0, 1, 2].map((i) => p[i] - c.c[i]), q = (e) => r[0] * e[0] + r[1] * e[1] + r[2] * e[2], z = q(c.z); return [(q(c.x) / z - s) / w * W, (1 - (q(c.y) / z - t) / h) * Hh]; };
      // la orilla de atrás del techo debe librar cada renglón; si con bajarla se corta la esquina de la entrada, además se aleja un poco
      let z = 1, baja; for (;; z += .02) { baja = 0; const b = pon(z, 0), e = va(b, [0, -.3, 0])[1]; for (const [x, y] of CUMBRE.map((p) => va(b, p))) for (const k of cajas) if (x > k[0] - 6 && x < k[2] + 10) baja = Math.max(baja, k[3] + 6 - y); if (!baja || e > Hh - 8 || e + baja < Hh - 8 || z + .02 > zx) break; }
      V.base = pon(z, Math.min(baja, Hh * .2)); return V;
    },
    // ventana final con acercamiento suave hacia un punto de la imagen (fx, fy) y paneo de lado en celular
    mira() {
      const [s, t, w, h] = V.base, z = 1 - V.acerca, w2 = w * z, h2 = h * z; let s2 = s + (w - w2) * V.fx + V.corre * dw, t2 = t + (h - h2) * V.fy; s2 = lado(s2, w2); V.falta = s2 < L.izq - 1e-4 ? 1 : 0; t2 = Math.max(t2, L.abajo); V.vista = [s2, t2, w2, h2];
      const { ax, ay, az, wf } = V, wf2 = wf / (1 - az * wf), sx = ax * wf2, sy = ay * wf2, C = V.c1 = [0, 1, 2].map((i) => c.c[i] + c.x[i] * ax + c.y[i] * ay + c.z[i] * az), ex = 2 / w2, ey = 2 / h2, ox = (sx - s2) * ex - 1, oy = (sy - t2) * ey - 1, M = V.VP, zx = 2 * A - 1;
      for (let j = 0; j < 3; j++) { M[j * 4] = c.x[j] * ex + c.z[j] * ox; M[j * 4 + 1] = c.y[j] * ey + c.z[j] * oy; M[j * 4 + 2] = c.z[j] * zx; M[j * 4 + 3] = c.z[j]; }
      for (let r = 0; r < 4; r++) M[12 + r] = -(M[r] * C[0] + M[4 + r] * C[1] + M[8 + r] * C[2]); M[14] += 2 * B; return V;
    },
    // del mundo a la pantalla (px de la página) y de la pantalla a un rayo
    ver(p, o = {}) { const M = V.VP, w = M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15], x = M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12], y = M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]; o.x = (x / w * .5 + .5) * V.W; o.y = (.5 - y / w * .5) * V.H; o.z = w; return o; },
    rayo(px, py) { const [s, t, w, h] = V.vista, wf2 = V.wf / (1 - V.az * V.wf), a = s + px / V.W * w - V.ax * wf2, b = t + (1 - py / V.H) * h - V.ay * wf2; return { o: V.c1, d: [0, 1, 2].map((i) => c.z[i] + c.x[i] * a + c.y[i] * b) }; },
    piso(px, py, z = 0) { const r = V.rayo(px, py), t = (z - r.o[2]) / r.d[2]; return [r.o[0] + r.d[0] * t, r.o[1] + r.d[1] * t, z]; },
  };
  return V;
}
