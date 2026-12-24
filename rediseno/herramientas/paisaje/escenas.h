// Las escenas: dónde va cada loma, cada nave, cada árbol, cada nube y cómo se mueve la cámara
static f loma(f x, f z, f cx, f cz, f ax, f az, f h, f gi = 0) { f c = cosf(gi), s = sinf(gi), a = (x - cx) * c + (z - cz) * s, b = -(x - cx) * s + (z - cz) * c; return h * expf(-(a * a) / (ax * ax) - (b * b) / (az * az)); }
struct Paso { f p, x, y, z, giro, sube; }; // cámara: avance, posición y ángulos en grados
static Cam vuela(const vector<Paso> &K, f p, f campo) { int n = K.size(), i = 0; while (i < n - 2 && p > K[i + 1].p) i++; auto pend = [&](int k, f Paso::*m) { if (k <= 0) return (K[1].*m - K[0].*m) / (K[1].p - K[0].p); if (k >= n - 1) return (K[n - 1].*m - K[n - 2].*m) / (K[n - 1].p - K[n - 2].p); f a = (K[k].*m - K[k - 1].*m) / (K[k].p - K[k - 1].p), b = (K[k + 1].*m - K[k].*m) / (K[k + 1].p - K[k].p), h0 = K[k].p - K[k - 1].p, h1 = K[k + 1].p - K[k].p; return (a * h1 + b * h0) / (h0 + h1); };
  f h = K[i + 1].p - K[i].p, t = cl((p - K[i].p) / h); auto va = [&](f Paso::*m) { f t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * (K[i].*m) + (t3 - 2 * t2 + t) * h * pend(i, m) + (-2 * t3 + 3 * t2) * (K[i + 1].*m) + (t3 - t2) * h * pend(i + 1, m); }; const f g = 3.14159265f / 180; return {{va(&Paso::x), va(&Paso::y), va(&Paso::z)}, va(&Paso::giro) * g, va(&Paso::sube) * g, campo * g}; }
static void prepara(const string &n) {
  SOL = uni({-.74f, .38f, -.44f}); SOLT = uni({-.86f, .25f, .14f}); E = {};
#include "parques.h"
#include "servicios.h"
  if (n == "inicio" || n == "inicio-alto") {
    LOMAS = [](f x, f z) { f lj = ss(500, 1100, z), h = 5 + (7 + 9 * lj) * fbm(x / 300, z / 300, 11, 2) + (5.2f + 3 * lj) * fbm(x / 128, z / 128, 12, 2) + .6f * fbm(x / 58, z / 58, 13, 2);
      h += loma(x, z, -92, 104, 118, 44, 33, -.34f);                   // orilla dorada de enfrente, más alta a la izquierda
      h += loma(x, z, 26, 432, 290, 165, 29, -.05f);                  // la loma de la nave
      h += loma(x, z, -330, 905, 230, 150, 27) + loma(x, z, 420, 850, 240, 150, 26) + loma(x, z, 90, 1120, 230, 150, 40) + loma(x, z, -640, 1200, 260, 200, 46) + loma(x, z, 640, 1400, 300, 230, 58) + loma(x, z, -230, 1560, 330, 200, 58) + loma(x, z, 200, 1900, 420, 260, 70) + loma(x, z, -820, 1900, 420, 260, 76);
      return h; };
    CLAROS = {{120, 300, 70, 26, .1f, .20f}, {-250, 700, 90, 40, .1f, .20f}};
    SURCO = [](f x, f z) { return x * .46f + z * .89f + 62 * fbm(x / 230, z / 230, 21, 2) + 15 * fbm(x / 90, z / 90, 22, 2); };
    NAVES = {{40, 410, .26f, 104, 50, 9.4f, 8, 0, 7, true, 0, 0x2D | 0x29 << 16}, {-330, 905, .34f, 84, 44, 9.0f, 6, 0, 0, false, .62f, 0}};
    ARBOLES = {{-46, 384, 15, 17, 5}, {-64, 474, 9, 10, 6}};
    Azar z{77}; for (int i = 0; i < 24; i++) ARBOLES.push_back({-300 + z(-70, 60), 560 + z(-20, 34), z(9, 15), z(10, 16), (uint32_t)(20 + i)}); for (int i = 0; i < 18; i++) ARBOLES.push_back({270 + z(-90, 90), 690 + z(-26, 26), z(8, 13), z(9, 14), (uint32_t)(60 + i)}); for (int i = 0; i < 14; i++) ARBOLES.push_back({-150 + z(-40, 40), 830 + z(-20, 20), z(9, 14), z(10, 15), (uint32_t)(90 + i)}); for (int i = 0; i < 10; i++) ARBOLES.push_back({-470 + z(-30, 30), 880 + z(-20, 20), z(9, 14), z(10, 15), (uint32_t)(120 + i)});
    { const Nave &m = NAVES[0]; const f A = m.largo / 2, B = m.fondo / 2; const f K[][2] = {{A + 2, -B - 21}, {A + 26, -B - 23}, {A + 52, -B - 16}, {A + 78, -B + 4}, {A + 96, -B + 40}, {A + 104, -B + 90}, {A + 118, -B + 150}, {A + 150, -B + 210}}; const int Q = sizeof K / sizeof K[0]; ENTRADA.clear(); for (int i = 0; i < Q - 1; i++) for (int k = 0; k < 6; k++) { f t = k / 6.f, t2 = t * t, t3 = t2 * t; auto c = [&](int j) { const f *a = K[max(0, i - 1)], *b_ = K[i], *c_ = K[i + 1], *d = K[min(Q - 1, i + 2)]; return .5f * (2 * b_[j] + (c_[j] - a[j]) * t + (2 * a[j] - 5 * b_[j] + 4 * c_[j] - d[j]) * t2 + (3 * b_[j] - 3 * c_[j] + d[j] - a[j]) * t3); }; ENTRADA.push_back(mundo(m, c(0), 0, c(1))); }
      for (int i = 0; i < 11; i++) { V q = mundo(m, -A + 1.4f + i * 1.75f, 0, -B - 3.1f); if (i >= 4 && i <= 6) continue; ARBOLES.push_back({q.x, q.z, 1.05f, 1.9f, (uint32_t)(300 + i)}); } for (int i = 0; i < 4; i++) { V q = mundo(m, -A + 27 + i * 5.f, 0, -B - 4.2f); ARBOLES.push_back({q.x, q.z, 4.6f, 4.0f, (uint32_t)(320 + i)}); } }
    NUBES = {{655, 522, 1700, 700, 250, 3, 1, 0}, {-668, 188, 2100, 500, 112, 5, .85f, 1}, {790, 184, 2300, 460, 92, 6, .75f, 1}, {-1420, 690, 2300, 900, 300, 9, .9f, 1}};
    E.cam = [](f p) { static const vector<Paso> K = {{0, 0, 38, 0, 0, 5.9f}, {.14f, -4, 40.5f, 72, 2, 5.3f}, {.28f, -22, 45, 172, 7, 4.1f}, {.38f, -54, 50.5f, 252, 9, 3.0f}, {.50f, -118, 55, 346, 3, 2.4f}, {.62f, -190, 57, 440, -3, 3.4f}, {.76f, -262, 58, 535, -5, 7.8f}, {.88f, -310, 59, 610, -3, 13.4f}, {1, -345, 60, 680, -1, 19.5f}}; return vuela(K, p, 46); };
    E.cercaPasto = 165; E.orilla = 142; E.nubeFin0 = .68f; E.nubeFin1 = .84f; E.centro = {-150, 20, 640}; E.medio = 520;
    if (n == "inicio-alto") { E.alta = true; NUBES = {{500, 206, 1700, 520, 180, 3, 1, 0}, {-20, 262, 2300, 330, 74, 6, .7f, 1}, {-1050, 760, 2300, 620, 240, 9, .9f, 1}}; E.cam = [](f p) { static const vector<Paso> K = {{0, -6, 39.5f, 34, 7.6f, 5.4f}, {.14f, -11, 41.5f, 104, 9.6f, 4.8f}, {.28f, -28, 46, 190, 14.6f, 3.7f}, {.38f, -58, 51, 262, 17, 2.8f}, {.50f, -118, 55, 346, 3, 2.6f}, {.62f, -190, 57, 440, -11, 4.4f}, {.76f, -262, 58, 535, -11, 10.5f}, {.88f, -310, 59, 610, -6, 19}, {1, -345, 60, 680, -2, 29}}; return vuela(K, p, 25); }; }
  }
}
