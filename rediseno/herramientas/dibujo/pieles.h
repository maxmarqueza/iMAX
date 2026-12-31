// De qué está hecha cada cosa y cómo se pinta
#pragma once
#include "motor.h"
enum { LOSA = 20, CALLE, RAMPA, AMARILLO, GOMA, PUERTA, TIERRA, PULIDO, MADERA, CARTON, NARANJA, MEZCLILLA, PIEL, CASCO, LIMA, ROJO, AZUL, GRIS, VARILLA, FRESCO, PINTURA, LUZ, FARO, CALAVERA, BARDA, CESPED, CINTA, BANQUETA, MALLA, CRISTAL, SUELTA, INTERIOR, PLASTICO, MONTE, ASFALTO, GRAVA };
static const V BASE[] = {   // en el orden de los materiales de horno.cpp y luego los de aquí
  {244, 246, 248}, {60, 110, 160}, {178, 92, 62}, {249, 250, 251}, {228, 232, 236}, {238, 241, 244}, {40, 46, 56}, {238, 241, 245}, {12, 34, 73}, {208, 202, 192}, {250, 184, 38}, {28, 66, 132}, {32, 34, 38}, {248, 249, 251}, {0, 0, 0}, {0, 0, 0}, {0, 0, 0}, {0, 0, 0}, {0, 0, 0}, {0, 0, 0},
  {214, 208, 196}, {186, 187, 186}, {190, 185, 175}, {250, 188, 28}, {30, 32, 37}, {126, 140, 156}, {200, 162, 114}, {204, 201, 194}, {200, 154, 96}, {206, 162, 106}, {244, 110, 32}, {56, 82, 124}, {178, 120, 84}, {250, 250, 250}, {198, 222, 44}, {204, 50, 38}, {28, 94, 178}, {152, 160, 168}, {128, 76, 50}, {160, 160, 156}, {250, 250, 247}, {255, 240, 208}, {252, 252, 246}, {214, 42, 36}, {216, 210, 198}, {92, 124, 46}, {236, 236, 236}, {224, 219, 208}, {150, 160, 168}, {24, 38, 58}, {178, 138, 92}, {226, 228, 230}, {214, 226, 236}, {96, 112, 44}, {108, 110, 114}, {176, 162, 132}};
static vector<V> TBASE;                                                                // color parejo de las pinturas propias de cada modelo (1000 en adelante)
static V color(int m) { return m >= 1000 ? TBASE[m - 1000] : m >= 100 ? PAL[m - 100] : BASE[m]; }
static f LAMPARA = 0;                                                                  // cuánto brillan las lámparas y los faros
static V emite(int m) { return m == LUZ ? V{1.0f, .78f, .46f} * LAMPARA : m == FARO ? V{1, .95f, .82f} * (LAMPARA * .5f) : V{0, 0, 0}; }
// renglones del grabado: siempre con la misma finura en pantalla, más gruesos donde hay más luz
static f grabado(V p, V n, V d, f t, f pix, V dir, f e, f per = 3.4f) {
  const f dn = min(-.02f, dot(d, n)), k = t * pix; const V px = (AR - d * (dot(AR, n) / dn)) * k, py = (AU - d * (dot(AU, n) / dn)) * k; const f fx = dot(dir, px), fy = dot(dir, py), fr = sqrtf(fx * fx + fy * fy) + 1e-7f;
  const f q = log2f(1 / (fr * per * E.escala)), kk = floorf(q), fc = q - kk, s = exp2f(kk); const V w = cruz(n, dir); const f l = dot(p, w); const f a = dot(p, dir) * s + vn(l * s * .22f, dot(p, dir) * s * .5f, 91) * .20f, pa = a - floorf(a), pb = a * 2 - floorf(a * 2), hw = mz(.14f, .40f, e);
  auto cresta = [&](f v) { return 1 - ss(hw - .08f, hw + .12f, fabsf(v - .5f)); }; return mz(cresta(pa), cresta(pb), ss(.22f, .95f, fc)); }
// el color de cada material con su dibujo: costillas, juntas, tabiques, duelas
static V piel(int m, V p, f u, f v, f z, f pix, const V &d, const V &n) {
  const f h = z * pix / max(.12f, fabsf(dot(d, n)));                                   // lo que mide un punto de pantalla sobre la pieza, en metros
  auto ray = [&](f w, f paso, f grueso, f hondo) { f q = w / paso; q = fabsf(q - floorf(q) - .5f) * paso; const f g = max(grueso, h * .9f), k = (1 - ss(g * .5f, g * .5f + max(h, .004f), paso * .5f - q)); return 1 - hondo * k * cl(grueso / g * 1.6f) * (1 - ss(.35f, .8f, h / paso)); };
  const V c = color(m);
  switch (m) {
    case LAMINA: return c * ray(u, .30f, .05f, .20f); case TECHO: return c * ray(v, .50f, .06f, .17f) * ray(u, 6, .05f, .10f); case INTERIOR: return c * ray(u, .30f, .05f, .13f) * ray(v, 1.5f, .10f, .10f);
    case CAJA: return c * ray(u, 1.22f, .025f, .22f); case CORTINA: return c * ray(v, .11f, .022f, .24f); case PLASTICO: return c * (1 + .05f * vn(u * 9, v * 5, 5));
    case LADRILLO: { const f al = .10f, la = .28f, y = v / al, x = u / la + (((int)floorf(y)) & 1) * .5f, q = 1 - ss(.012f, .05f, h); const V b = mz(V{158, 78, 52}, V{198, 108, 74}, r01(h2((int)floorf(x), (int)floorf(y), 81))); const f jy = (y - floorf(y)) * al, jx = (x - floorf(x)) * la; const f j = min(jy, jx) < .012f ? 1 : 0; return mz(mz(c, b, q), V{214, 190, 170}, j * q * .75f); }
    case LOSA: case CALLE: { const f paso = m == LOSA ? 4.5f : 6.f; const f k = r01(h2((int)floorf(u / paso), (int)floorf(v / paso), 7)); return c * (.985f + .03f * k) * ray(u, paso, .035f, .15f) * ray(v, paso, .035f, .15f) * (1 + .030f * fbm(p.x * .21f, p.z * .21f, 9, 3)); }
    case PULIDO: return c * ray(u, 5, .03f, .24f) * ray(v, 5, .03f, .24f) * (1 + .03f * fbm(p.x * .5f, p.z * .5f, 9, 3)); case RAMPA: return c * ray(v, .30f, .03f, .07f) * (1 + .03f * fbm(p.x * .4f, p.z * .4f, 9, 2));
    case BARDA: return c * ray(u, 3, .06f, .22f) * ray(v, 1.2f, .035f, .14f); case BANQUETA: return c * ray(u, 1.5f, .03f, .2f) * ray(v, 1.5f, .03f, .2f); case MADERA: return c * ray(v, .14f, .014f, .30f) * (1 + .06f * vn(u * 3, v * 20, 4));
    case CARTON: return c * ray(u, .40f, .012f, .22f) * ray(v, .34f, .012f, .22f); case CINTA: return (int)floorf(u / .35f) & 1 ? V{240, 240, 238} : V{206, 44, 38}; case PUERTA: return c;
    case TIERRA: { const f m = fbm(p.x * .055f, p.z * .055f, 13, 4), h1 = fbm(p.x * .5f, p.z * .5f, 17, 3), su = 1 - ss(.0f, .10f, fabsf(vn(p.z * .11f + .25f * vn(p.x * .05f, 0, 5), 3.3f, 23))); return mz(c, V{170, 128, 84}, cl(.35f + .9f * m)) * (1 + .07f * h1) * (1 - .09f * su); }
    case FRESCO: return c * (1 + .05f * fbm(p.x * 1.4f, p.z * 1.4f, 3, 3)); case SUELTA: return c * (1 + .14f * fbm(p.x * 2.2f, p.z * 2.2f + p.y * 2, 3, 3));
    case LOGO: return enLogo(u, v) ? c : V{-1, 0, 0}; default: return c; } }
