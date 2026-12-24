// Las escenas: dónde va cada loma, cada nave, cada árbol, cada nube y cómo se mueve la cámara
static f loma(f x, f z, f cx, f cz, f ax, f az, f h, f gi = 0) { f c = cosf(gi), s = sinf(gi), a = (x - cx) * c + (z - cz) * s, b = -(x - cx) * s + (z - cz) * c; return h * expf(-(a * a) / (ax * ax) - (b * b) / (az * az)); }
struct Paso { f p, x, y, z, giro, sube; }; // cámara: avance, posición y ángulos en grados
static Cam vuela(const vector<Paso> &K, f p, f campo) { int n = K.size(), i = 0; while (i < n - 2 && p > K[i + 1].p) i++; auto pend = [&](int k, f Paso::*m) { if (k <= 0) return (K[1].*m - K[0].*m) / (K[1].p - K[0].p); if (k >= n - 1) return (K[n - 1].*m - K[n - 2].*m) / (K[n - 1].p - K[n - 2].p); f a = (K[k].*m - K[k - 1].*m) / (K[k].p - K[k - 1].p), b = (K[k + 1].*m - K[k].*m) / (K[k + 1].p - K[k].p), h0 = K[k].p - K[k - 1].p, h1 = K[k + 1].p - K[k].p; return (a * h1 + b * h0) / (h0 + h1); };
  f h = K[i + 1].p - K[i].p, t = cl((p - K[i].p) / h); auto va = [&](f Paso::*m) { f t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * (K[i].*m) + (t3 - 2 * t2 + t) * h * pend(i, m) + (-2 * t3 + 3 * t2) * (K[i + 1].*m) + (t3 - t2) * h * pend(i + 1, m); }; const f g = 3.14159265f / 180; return {{va(&Paso::x), va(&Paso::y), va(&Paso::z)}, va(&Paso::giro) * g, va(&Paso::sube) * g, campo * g}; }
static void prepara(const string &n) {
  SOL = uni({-.74f, .38f, -.44f}); SOLT = uni({-.86f, .25f, .14f}); E = {};
  if (n == "inicio") {
    LOMAS = [](f x, f z) { f lj = ss(500, 1100, z), h = 5 + (7 + 9 * lj) * fbm(x / 300, z / 300, 11, 2) + (5.2f + 3 * lj) * fbm(x / 128, z / 128, 12, 2) + 1.1f * fbm(x / 46, z / 46, 13, 2);
      h += loma(x, z, -84, 62, 112, 42, 27, -.36f);                   // orilla dorada de enfrente, más alta a la izquierda
      h += loma(x, z, 26, 432, 290, 165, 29, -.05f);                  // la loma de la nave
      h += loma(x, z, -330, 905, 230, 150, 27) + loma(x, z, 420, 850, 240, 150, 26) + loma(x, z, 90, 1120, 230, 150, 40) + loma(x, z, -640, 1200, 260, 200, 46) + loma(x, z, 640, 1400, 300, 230, 58) + loma(x, z, -230, 1560, 330, 200, 58) + loma(x, z, 200, 1900, 420, 260, 70) + loma(x, z, -820, 1900, 420, 260, 76);
      return h; };
    SURCO = [](f x, f z) { return x * .46f + z * .89f + 62 * fbm(x / 230, z / 230, 21, 2) + 15 * fbm(x / 90, z / 90, 22, 2); };
    NAVES = {{40, 410, .26f, 104, 50, 9.4f, 8, 0, 7, true, 0, 0x2D | 0x29 << 16}, {-330, 905, .34f, 84, 44, 9.0f, 6, 0, 0, false, .62f, 0}};
    ARBOLES = {{-78, 352, 15, 17, 5}, {-124, 436, 8, 9, 6}};
    Azar z{77}; for (int i = 0; i < 24; i++) ARBOLES.push_back({-300 + z(-70, 60), 560 + z(-20, 34), z(9, 15), z(10, 16), (uint32_t)(20 + i)}); for (int i = 0; i < 18; i++) ARBOLES.push_back({270 + z(-90, 90), 690 + z(-26, 26), z(8, 13), z(9, 14), (uint32_t)(60 + i)}); for (int i = 0; i < 14; i++) ARBOLES.push_back({-150 + z(-40, 40), 830 + z(-20, 20), z(9, 14), z(10, 15), (uint32_t)(90 + i)}); for (int i = 0; i < 10; i++) ARBOLES.push_back({-470 + z(-30, 30), 880 + z(-20, 20), z(9, 14), z(10, 15), (uint32_t)(120 + i)});
    NUBES = {{-560, 440, 1700, 800, 290, 3, 1, 0}, {470, 225, 2100, 560, 100, 5, .8f, 1}, {-900, 200, 2300, 420, 90, 6, .7f, 1}, {1180, 540, 2300, 700, 330, 9, .9f, 2}};
    E.cam = [](f p) { static const vector<Paso> K = {{0, 0, 38, 0, 0, 3.6f}, {.14f, -4, 40.5f, 72, 2, 3.2f}, {.28f, -22, 45, 172, 7, 2.6f}, {.38f, -54, 50.5f, 252, 9, 2.0f}, {.50f, -118, 55, 346, 3, 1.9f}, {.62f, -190, 57, 440, -3, 3.4f}, {.76f, -262, 58, 535, -5, 7.8f}, {.88f, -310, 59, 610, -3, 13.4f}, {1, -345, 60, 680, -1, 19.5f}}; return vuela(K, p, 46); };
    E.cercaPasto = 115; E.nubeFin0 = .74f; E.nubeFin1 = .9f; E.centro = {-150, 20, 640}; E.medio = 520;
  }
}
