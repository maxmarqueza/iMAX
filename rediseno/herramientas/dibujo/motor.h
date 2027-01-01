// Motor de las vistas de cerca: traza rayos contra triángulos y hojas, con sol, cielo, rebote de luz y reflejos,
// y pinta con los colores, las nubes y las lomas peinadas de la portada (horno.cpp).
#pragma once
#define SIN_MAIN
#include "horno.cpp"
#include <numeric>
#include <atomic>
#include <future>
typedef uint32_t u32;
static const f PI = 3.14159265f, GR = PI / 180;
static inline V mn(V a, V b) { return {min(a.x, b.x), min(a.y, b.y), min(a.z, b.z)}; }
static inline V mx(V a, V b) { return {max(a.x, b.x), max(a.y, b.y), max(a.z, b.z)}; }
static inline f eje(const V &a, int k) { return k == 0 ? a.x : k == 1 ? a.y : a.z; }
static inline f lum(V c) { return c.x * .30f + c.y * .59f + c.z * .11f; }

// ——— Lo que se dibuja ———
struct Tric { V a, b, c, na, nb, nc; f ua, va, ub, vb, uc, vc; int mat, obj; };
struct Hojita { V p; f r; V n; f s; V c; };
static vector<Tric> T3; static vector<Hojita> HO, HS; static vector<V> PAL;           // triángulos, hojas y colores sueltos
static int OBJ = 0;
struct Marco { V o, u, y, w; V p(f a, f b, f c) const { return o + u * a + y * b + w * c; } V d(f a, f b, f c) const { return u * a + y * b + w * c; } V ap(V q) const { const V r = q - o; return {dot(r, u), dot(r, y), dot(r, w)}; } V ad(V r) const { return {dot(r, u), dot(r, y), dot(r, w)}; } };
static vector<Marco> OBS = {{{0, 0, 0}, {1, 0, 0}, {0, 1, 0}, {0, 0, 1}}};       // el marco propio de cada pieza: con él se pinta lo que lleva encima (puertas, faros, parrilla)
static int tono(f r, f g, f b) { for (size_t i = 0; i < PAL.size(); i++) if (PAL[i].x == r && PAL[i].y == g && PAL[i].z == b) return 100 + (int)i; PAL.push_back({r, g, b}); return 99 + (int)PAL.size(); }

// ——— Árbol de cajas ———
struct Arbolito {
  struct N { V a; int i; V b; int n; };                                              // n > 0: hoja con n piezas desde i; si no, los hijos son el siguiente y el i
  vector<N> n; vector<int> p;
  void arma(const vector<V> &lo, const vector<V> &hi, int por = 3) {
    const int m = (int)lo.size(); p.resize(m); iota(p.begin(), p.end(), 0); n.clear(); n.reserve(2 * m + 1); if (!m) return;
    vector<V> ce(m); for (int i = 0; i < m; i++) ce[i] = (lo[i] + hi[i]) * .5f;
    function<void(int, int, int, vector<N> &)> rec = [&](int a, int b, int nivel, vector<N> &n) {
      const int yo = (int)n.size(); n.push_back({}); V l = {1e9f, 1e9f, 1e9f}, h = l * -1.f, cl_ = l, ch = h;
      for (int k = a; k < b; k++) { l = mn(l, lo[p[k]]); h = mx(h, hi[p[k]]); cl_ = mn(cl_, ce[p[k]]); ch = mx(ch, ce[p[k]]); }
      n[yo].a = l; n[yo].b = h; if (b - a <= por) { n[yo].i = a; n[yo].n = b - a; return; }
      const int B = 16; f mejor = 1e30f; int me = -1, mc = 0;
      for (int e = 0; e < 3; e++) { f x0 = eje(cl_, e), x1 = eje(ch, e); if (x1 - x0 < 1e-6f) continue; f k = B / (x1 - x0) * .9999f; V L[B], H[B]; int C[B] = {0}; for (int i = 0; i < B; i++) L[i] = {1e9f, 1e9f, 1e9f}, H[i] = L[i] * -1.f;
        for (int q = a; q < b; q++) { int i = (int)((eje(ce[p[q]], e) - x0) * k); C[i]++; L[i] = mn(L[i], lo[p[q]]); H[i] = mx(H[i], hi[p[q]]); }
        auto area = [](V a, V b) { V d = b - a; return d.x < 0 ? 0.f : d.x * d.y + d.y * d.z + d.z * d.x; }; f R[B]; V l1 = {1e9f, 1e9f, 1e9f}, h1 = l1 * -1.f; int c1 = 0; for (int i = B - 1; i > 0; i--) { l1 = mn(l1, L[i]); h1 = mx(h1, H[i]); c1 += C[i]; R[i] = area(l1, h1) * c1; }
        l1 = {1e9f, 1e9f, 1e9f}; h1 = l1 * -1.f; c1 = 0; for (int i = 0; i < B - 1; i++) { l1 = mn(l1, L[i]); h1 = mx(h1, H[i]); c1 += C[i]; if (!c1 || c1 == b - a) continue; f s = area(l1, h1) * c1 + R[i + 1]; if (s < mejor) mejor = s, me = e, mc = i; } }
      int m = (a + b) / 2; if (me >= 0) { f x0 = eje(cl_, me), k = B / (eje(ch, me) - x0) * .9999f; auto it = partition(p.begin() + a, p.begin() + b, [&](int q) { return (int)((eje(ce[q], me) - x0) * k) <= mc; }); m = (int)(it - p.begin()); } if (m <= a || m >= b) m = (a + b) / 2;
      n[yo].n = -1 - max(me, 0);
      if (nivel < 4 && b - a > 60000) { vector<N> L, R; L.reserve(m - a); R.reserve(b - m); auto izq = async(launch::async, [&] { rec(a, m, nivel + 1, L); }); rec(m, b, nivel + 1, R); izq.get(); const int d0 = (int)n.size(); for (auto q : L) { if (q.n <= 0) q.i += d0; n.push_back(q); } const int d1 = (int)n.size(); n[yo].i = d1; for (auto q : R) { if (q.n <= 0) q.i += d1; n.push_back(q); } }
      else { rec(a, m, nivel + 1, n); const int q = (int)n.size(); n[yo].i = q; rec(m, b, nivel + 1, n); }
    }; rec(0, m, 0, n);
  }
  template <class F> inline void cruza(V o, V d, f &t, F pieza) const {                // pieza(i): prueba la pieza i y regresa true para ya no seguir
    if (n.empty()) return; const V v = {1 / (fabsf(d.x) < 1e-9f ? 1e-9f : d.x), 1 / (fabsf(d.y) < 1e-9f ? 1e-9f : d.y), 1 / (fabsf(d.z) < 1e-9f ? 1e-9f : d.z)};
    auto toca = [&](const N &q, f &cerca) { f a = (q.a.x - o.x) * v.x, b = (q.b.x - o.x) * v.x, l = min(a, b), h = max(a, b); a = (q.a.y - o.y) * v.y; b = (q.b.y - o.y) * v.y; l = max(l, min(a, b)); h = min(h, max(a, b)); a = (q.a.z - o.z) * v.z; b = (q.b.z - o.z) * v.z; l = max(l, min(a, b)); h = min(h, max(a, b)); cerca = l; return h >= max(l, 0.f) && l < t; };
    int pila[64], s = 0, k = 0; f c; if (!toca(n[0], c)) return;
    for (;;) { const N &q = n[k]; if (q.n > 0) { for (int j = q.i; j < q.i + q.n; j++) if (pieza(j)) return; } else { const int a = k + 1, b = q.i; f ca, cb; const bool ta = toca(n[a], ca), tb = toca(n[b], cb); if (ta && tb) { if (ca <= cb) { pila[s++] = b; k = a; } else { pila[s++] = a; k = b; } continue; } if (ta) { k = a; continue; } if (tb) { k = b; continue; } }
      if (!s) return; k = pila[--s]; }
  }
};
struct Trr { V a, e, g; int id; };
static Arbolito BV, BL, BH, BS; static vector<Hojita> RS; static vector<Trr> RV, RL; static vector<Hojita> RH;       // todo; lo que tapa la luz (sin vidrios); hojas
static bool pasaLuz(int m) { return m == VIDRIO || m == LOGO; }
static vector<char> OCULTA;                                                              // piezas que dan sombra pero no se ven: las que se dibujan aparte y se montan encima (../nave3d)
static void armaArboles() {
  auto hace = [&](Arbolito &B, vector<Trr> &R, bool luz) { vector<V> lo, hi; vector<int> id; for (int i = 0; i < (int)T3.size(); i++) { auto &t = T3[i]; if (luz ? pasaLuz(t.mat) : i < (int)OCULTA.size() && OCULTA[i]) continue; lo.push_back(mn(mn(t.a, t.b), t.c)); hi.push_back(mx(mx(t.a, t.b), t.c)); id.push_back(i); } B.arma(lo, hi); R.resize(id.size()); for (size_t k = 0; k < id.size(); k++) { auto &t = T3[id[B.p[k]]]; R[k] = {t.a, t.b - t.a, t.c - t.a, id[B.p[k]]}; } };
  hace(BV, RV, false); hace(BL, RL, true); vector<V> lo, hi; for (auto &h : HO) lo.push_back(h.p - V{h.r, h.r, h.r}), hi.push_back(h.p + V{h.r, h.r, h.r}); BH.arma(lo, hi, 4); RH.resize(HO.size()); for (size_t k = 0; k < HO.size(); k++) RH[k] = HO[BH.p[k]];
  lo.clear(); hi.clear(); for (auto &h : HS) lo.push_back(h.p - V{h.r, h.r, h.r}), hi.push_back(h.p + V{h.r, h.r, h.r}); BS.arma(lo, hi, 4); RS.resize(HS.size()); for (size_t k = 0; k < HS.size(); k++) RS[k] = HS[BS.p[k]];
}
static inline bool pega(const Trr &q, V o, V d, f &t, f &u, f &v) { const V p = cruz(d, q.g); const f det = dot(q.e, p); if (fabsf(det) < 1e-12f) return false; const f k = 1 / det; const V s = o - q.a; u = dot(s, p) * k; if (u < 0 || u > 1) return false; const V r = cruz(s, q.e); v = dot(d, r) * k; if (v < 0 || u + v > 1) return false; const f z = dot(q.g, r) * k; if (z <= 1e-4f || z >= t) return false; t = z; return true; }
struct Toque { f t = 1e9f, u = 0, v = 0; int i = -1; bool hoja = false; };
static inline bool pegaHoja(const Hojita &h, V o, V d, f &t) { const V s = h.p - o; const f b = dot(s, d), c = dot(s, s) - b * b; if (c > h.r * h.r) return false; const f z = b - sqrtf(h.r * h.r - c); if (z <= 1e-3f || z >= t) return false; t = z; return true; }
static Toque cercano(V o, V d, bool luz = false, f lim = 1e9f) { Toque q; q.t = lim; const auto &R = luz ? RL : RV; (luz ? BL : BV).cruza(o, d, q.t, [&](int j) { f u, v; if (pega(R[j], o, d, q.t, u, v)) q.u = u, q.v = v, q.i = R[j].id; return false; }); BH.cruza(o, d, q.t, [&](int j) { if (pegaHoja(RH[j], o, d, q.t)) q.i = j, q.hoja = true; return false; }); return q; }
static bool tapado(V o, V d, f lim = 1e9f) { bool si = false; f t = lim; BL.cruza(o, d, t, [&](int j) { f u, v, z = lim; return si = pega(RL[j], o, d, z, u, v); }); if (si) return true; BH.cruza(o, d, t, [&](int j) { f z = lim; return si = pegaHoja(RH[j], o, d, z); }); if (si || RS.empty()) return si; BS.cruza(o, d, t, [&](int j) { f z = lim; return si = pegaHoja(RS[j], o, d, z); }); return si; }

// ——— Luz ———
struct Foco { V p, c, d; f abre; };                                                    // lámpara: dónde, color, hacia dónde y qué tanto abre (coseno; -1 alumbra a todos lados)
struct Ambiente { V cSol = {.80f, .69f, .50f}, cCielo = {.44f, .54f, .72f}, cSuelo = {.050f, .070f, .022f}; f disco = .010f; int rayos = 3, rebotes = 1, soles = 2; f expo = 1; bool noche = false; vector<Foco> focos; f tinta = .42f, lejos = 90; f trama = .10f; V fondo = {0, 0, 0}; f brillo = 0, mojado = 0; V campo = {1, 1, 1}; V alFondo = {150, 190, 230}; };
static Ambiente A;
struct Suerte { f x, y; u32 n; inline void otro(f &u, f &v) { n++; u = x + n * .7548776662f; v = y + n * .5698402910f; u -= floorf(u); v -= floorf(v); } };
static inline V hemis(V n, f u, f v) { const f r = sqrtf(u), a = 2 * PI * v; const V s = uni(cruz(fabsf(n.y) > .9f ? V{1, 0, 0} : V{0, 1, 0}, n)), t = cruz(n, s); return s * (r * cosf(a)) + t * (r * sinf(a)) + n * sqrtf(max(0.f, 1 - u)); }
static V emite(int m);                                                                 // luz propia de cada material
static V color(int m);                                                                 // color parejo de cada material, sin dibujo, para el rebote
static inline V cieloLuz(V d) { return d.y > 0 ? A.cCielo * mz(1.12f, .92f, d.y) : A.cSuelo; }
static f solVisto(V p, V n, Suerte &z) { f nl = dot(n, SOL); if (nl <= 0) return 0; nl = ss(0, .62f, nl); f u, v; z.otro(u, v); const V s = uni(cruz(SOL, {0, 1, 0})), t = cruz(s, SOL); const f r = A.disco * sqrtf(u), a = 2 * PI * v; return tapado(p, uni(SOL + s * (r * cosf(a)) + t * (r * sinf(a)))) ? 0 : nl; }
static V focos(V p, V n, Suerte &z) { V s = {0, 0, 0}; for (auto &q : A.focos) { f u, v; z.otro(u, v); V w = q.p + V{(u - .5f) * .3f, 0, (v - .5f) * .3f} - p; f l2 = dot(w, w), l = sqrtf(l2); w = w * (1 / l); f nl = dot(n, w); if (nl <= 0) continue; f k = q.abre <= -1 ? 1 : ss(q.abre - .25f, q.abre + .25f, -dot(w, q.d)); if (k <= 0) continue; f e = nl * k / (1 + l2); if (e < .0004f) continue; if (tapado(p, w, l - .25f)) continue; s = s + q.c * e; } return s; }
static V llega(V p, V n, int prof, Suerte &z) {                                        // toda la luz que llega a un punto
  V e = {0, 0, 0}; if (!A.noche) e = A.cSol * solVisto(p, n, z); if (!A.focos.empty()) e = e + focos(p, n, z); if (prof <= 0) return e + A.cCielo * .22f;
  f u, v; z.otro(u, v); const V d = hemis(n, u, v); const Toque q = cercano(p, d, true); if (q.i < 0) return e + cieloLuz(d);
  if (q.hoja) return e + lin(RH[q.i].c) * .7f; const Tric &t = T3[q.i]; V m = uni(cruz(t.b - t.a, t.c - t.a)); if (dot(m, d) > 0) m = m * -1.f; return e + emite(t.mat) + lin(color(t.mat)) * llega(p + d * q.t + m * .01f, m, prof - 1, z); }
static V luz(V p, V n, int rayos, int rebotes, Suerte &z, f &sol) { V e = {0, 0, 0}; sol = 0; const V q = p + n * .012f; if (!A.noche) { for (int i = 0; i < A.soles; i++) sol += solVisto(q, n, z) / A.soles; e = A.cSol * sol; } if (!A.focos.empty()) e = e + focos(q, n, z);
  V s = {0, 0, 0}; for (int i = 0; i < rayos; i++) { f u, v; z.otro(u, v); const V d = hemis(n, u, v); const Toque t = cercano(q, d, true); if (t.i < 0) { s = s + cieloLuz(d); continue; } if (t.hoja) { s = s + lin(RH[t.i].c) * .7f; continue; } const Tric &r = T3[t.i]; V m = uni(cruz(r.b - r.a, r.c - r.a)); if (dot(m, d) > 0) m = m * -1.f; s = s + emite(r.mat) + lin(color(r.mat)) * llega(q + d * t.t + m * .01f, m, rebotes - 1, z); } return e + s * (1.f / rayos); }
