  // Un parque completo visto desde la loma: seis lotes a los dos lados del bulevar, calle de carga alrededor, caseta y una nave en obra.
  // "parques" es el encuadre 16:10, "parques-alto" el del celular y "parques-tab" el de la tableta de pie: mismo parque y misma posición de cámara, cambia hacia dónde mira y dónde van las nubes.
  if (n == "parques" || n == "parques-alto" || n == "parques-tab") {
    static const f GX = 108, GZ = 870, GI = 1.04f, PISO = 6; static int toma; toma = n == "parques-alto" ? 1 : n == "parques-tab" ? 2 : 0;                                          // centro, giro y nivel del parque
    static auto P = [](f a, f b) { f c = cosf(GI), s = sinf(GI); return V{GX + a * c - b * s, 0, GZ + a * s + b * c}; };                            // a: a lo largo del bulevar; b: a los lados
    LOMAS = [](f x, f z) { f lj = ss(1000, 1700, z), h = 9 + (8 + 8 * lj) * fbm(x / 320, z / 320, 31, 2) + (5 + 3 * lj) * fbm(x / 128, z / 128, 32, 2) + 1.1f * fbm(x / 46, z / 46, 33, 2);
      h += loma(x, z, 260, 185, 380, 105, 56) + loma(x, z, -300, 120, 210, 120, 24);                                                              // la loma dorada desde donde se mira
      h += loma(x, z, -560, 1160, 320, 210, 44) + loma(x, z, 820, 1330, 330, 230, 48) + loma(x, z, 90, 1640, 460, 200, 46) + loma(x, z, -330, 2060, 480, 260, 58) + loma(x, z, 640, 2120, 480, 280, 60);
      f c = cosf(GI), s = sinf(GI), a = (x - GX) * c + (z - GZ) * s, b = -(x - GX) * s + (z - GZ) * c, du = max(0.f, fabsf(a) - 320), dw = max(0.f, fabsf(b) - 215);
      return mz(h, PISO, 1 - ss(0, 170, sqrtf(du * du + dw * dw))); };                                                                            // plataforma pareja que se funde con las lomas
    SURCO = [](f x, f z) { return -x * .38f + z * .92f + 66 * fbm(x / 250, z / 250, 41, 2) + 15 * fbm(x / 95, z / 95, 42, 2); };
    CALLES.clear(); auto calle = [](f a0, f b0, f a1, f b1, f an, int raya) { V p = P(a0, b0), q = P(a1, b1); CALLES.push_back({p.x, p.z, q.x, q.z, an, raya}); };
    calle(-420, 6, 262, 6, 9, 0); calle(-420, 24, 262, 24, 9, 0);                                                                                // bulevar de dos sentidos con camellón
    calle(-262, -166, 262, -166, 12, 1); calle(-262, 172, 262, 172, 12, 1); calle(-262, -166, -262, 172, 12, 1); calle(262, -166, 262, 172, 12, 1);   // calle de carga alrededor
    calle(-420, -330, -420, 420, 13, 1);                                                                                                          // la carretera de afuera
    NAVES.clear(); for (int j = 0; j < 2; j++) for (int i = 0; i < 3; i++) { f a = -174 + i * 174.f; V q = P(a, j ? 112 : -84); bool obra = j == 1 && i == 2;
      NAVES.push_back({q.x, q.z, GI, 128, 58, 10.4f, 9, 0, obra ? 0 : 8, i == 0 && j == 0, obra ? .60f : 0.f, i == 1 ? 0x5A | 0x42 << 16 : 0x36 | 0x24 << 16}); if (!obra) j ? calle(a + 15, 50, a + 15, 31, 20, 0) : calle(a + 15, -146, a + 15, -158, 24, 0); }   // cada patio sale a su calle
    ARBOLES.clear(); Azar z{91}; for (int i = 0; i < 24; i++) { V q = P(-246 + i * 21.f + z(-2, 2), 15 + z(-1, 1)); ARBOLES.push_back({q.x, q.z, z(7, 9), z(7, 9), (uint32_t)(20 + i)}); }   // camellón
    for (int i = 0; i < 16; i++) { f b = -176 + i * 23.f; if (fabsf(b - 15) < 60) continue; V q = P(-300 + z(-10, 8), b); ARBOLES.push_back({q.x, q.z, z(9, 13), z(9, 13), (uint32_t)(60 + i)}); }
    for (int i = 0; i < 16; i++) { V q = P(300 + z(-10, 14), -170 + i * 23.f); ARBOLES.push_back({q.x, q.z, z(9, 13), z(9, 13), (uint32_t)(90 + i)}); }
    for (int i = 0; i < 18; i++) ARBOLES.push_back({-560 + z(-90, 90), 900 + z(-40, 60), z(9, 15), z(10, 16), (uint32_t)(120 + i)});
    EXTRA = [] { static Nave k; V q = P(-318, 15); k = {q.x, q.z, GI, 1, 1, 1, 1, PISO, 0, false, 0, 0};                                          // la caseta: techo blanco sobre columnas, cabina al centro y dos plumas
      caja(k, -7, 7, 5.6f, 6.5f, -17, 17, BLANCO); for (int s = -1; s <= 1; s++) for (int t = -1; t <= 1; t += 2) caja(k, t * 5.f - .25f, t * 5.f + .25f, 0, 5.6f, s * 15.5f - .25f, s * 15.5f + .25f, BLANCO);
      caja(k, -3.4f, 3.4f, 0, 1.1f, -2, 2, LADRILLO); caja(k, -3.2f, 3.2f, 1.1f, 3.4f, -1.8f, 1.8f, VIDRIO); caja(k, -3.6f, 3.6f, 3.4f, 3.8f, -2.2f, 2.2f, BLANCO); caja(k, -.1f, .1f, 1.0f, 1.2f, 2.4f, 13, CORTINA); caja(k, -.1f, .1f, 1.0f, 1.2f, -13, -2.4f, CORTINA);
      for (int t = -1; t <= 1; t += 2) { V o = t < 0 ? P(-120, 6) : P(96, 24); static Nave c; c = {o.x, o.z, GI + t * 1.5707963f, 1, 1, 1, 1, PISO + 1.12f, 0, false, 0, 0}; trailer(c, 0, true); } };   // dos tráileres en el bulevar
    NUBES = toma == 1 ? vector<Nube>{{760, 545, 2300, 420, 92, 5, .95f, 3}} : toma ? vector<Nube>{{-30, 232, 2100, 490, 142, 88, 1, 0}, {690, 180, 2300, 360, 70, 5, .95f, 3}} : vector<Nube>{{-190, 634, 2100, 860, 270, 88, 1, 0}, {760, 690, 2300, 620, 128, 5, .95f, 2}, {960, 500, 2300, 420, 92, 6, .9f, 13}};
    E.cam = [](f) { const f g = 3.14159265f / 180; return toma == 1 ? Cam{{0, 76, 0}, 6.5f * g, -11.6f * g, 35 * g} : toma ? Cam{{0, 76, 0}, 6.5f * g, -6.3f * g, 33 * g} : Cam{{0, 76, 0}, 1.5f * g, 5.0f * g, 46 * g}; };
    dorado(); E.cercaPasto = 250; E.orilla = 215; E.banco = .02f; E.cresta = .24f; E.centro = {GX, 20, GZ}; E.medio = 560; E.alta = toma; return;
  }
