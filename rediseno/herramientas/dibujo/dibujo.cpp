// Vistas de cerca de IMAX, dibujadas con la misma mano que la portada.
//   ./dibujo <escena> <avance> <ancho> <alto> <muestras por lado> <sale.ppm>
//   ./dibujo obra <desde> <hasta> <ancho> <alto> <muestras>  > la obra completa en 522 cuadros (30 por segundo): se levanta de nuevo en cada uno
//   ./dibujo angulos <pasos>  > giro y altura de la cámara de la portada (diezmilésimas de radián), a lo largo del scroll
//   ./dibujo cinta <escena> <desde> <hasta> <total> <ancho> <alto> <muestras>  > cuadros crudos rgb24
#include "motor.h"
#include "pieles.h"
#include "piezas.h"
#include "forma.h"
#include "camion.h"
#include "gente.h"
#include "vehiculos.h"
#include <chrono>
static double reloj() { return chrono::duration<double>(chrono::steady_clock::now().time_since_epoch()).count(); }
#include "pinta.h"
#include "mundos.h"
#include "obra.h"
#include "cocinas.h"
#include "escenas2.h"
static void limpia() { T3.clear(); HO.clear(); HS.clear(); OBJ = 0; OBS.resize(1); PREDIOS.clear(); DORADO = nullptr; }
// del cuadro a la etapa de la obra: cada tramo arranca y termina suave, con una pausa al completarse
static f avanceObra(int k) { const f s = k / 30.f; static const f T[5][2] = {{1.5f, 3.8f}, {4.0f, 7.0f}, {7.3f, 10.5f}, {10.7f, 13.0f}, {13.2f, 16.2f}}; for (int i = 0; i < 5; i++) { if (s < T[i][0]) return 1 + i; if (s < T[i][1]) { const f x = (s - T[i][0]) / (T[i][1] - T[i][0]); return 1 + i + x * .72f + .28f * x * x * (3 - 2 * x); } } return 6; }
static int filmaObra(char **a) {
  const int de = atoi(a[2]), ha = atoi(a[3]), W = atoi(a[4]), H = atoi(a[5]), M = atoi(a[6]); tablas(); bool campo = false; vector<uint8_t> s;
  for (int k = de; k < ha; k++) { const f q = k / 522.f; limpia(); mundo_("etapa", avanceObra(k)); if (!campo) { malla(); nubes(); campo = true; } encuadra({88 - 9 * q, 20 + 2.5f * q, -100 - 3 * q}, {33.5f, 7.2f, 0}, 46); armaArboles(); dibuja(0, W, H, M, s); fwrite(s.data(), 1, s.size(), stdout); fflush(stdout); fprintf(stderr, "\r%d", k); } return 0; }
int main(int n, char **a) { if (n == 7 && !strcmp(a[1], "obra")) return filmaObra(a);
  if (n == 3 && !strcmp(a[1], "angulos")) { tablas(); limpia(); const int N = atoi(a[2]); for (int q = 0; q < 2; q++) { mundo_(q ? "portada-alto" : "portada", 0); printf("%s\"%s\":[%g", q ? "," : "{", q ? "alto" : "ancho", ABRE[q]); for (int i = 0; i <= N; i++) { const f v = VALZA * i / N; const Cam c = camPortada(avance(v), v); printf(",%d,%d", (int)lroundf((c.giro - LG.giro) * 1e4f), (int)lroundf(c.sube * 1e4f)); } printf("]"); } printf("}\n"); return 0; }   // hacia dónde mira la cámara de la portada en cada avance, para que las nubes en vivo la sigan
  if (n == 3 && !strcmp(a[1], "maqueta")) { tablas(); limpia(); FILE *o = fopen(a[2], "wb"); auto cam = [&](Cam c) { const f v[6] = {c.o.x, c.o.y, c.o.z, c.giro, c.sube, c.campo}; fwrite(v, 4, 6, o); };   // lo que necesita ../nave3d: la cámara de cada cuadro, el avance de la obra, el eje de la carretera y las alturas del campo
    for (int q = 0; q < 2; q++) { mundo_(q ? "portada-alto" : "portada", 0); cam(camPortada(0, 0)); for (int k = 0; k < (int)NCUA; k++) { const f v = pantallas(k / (NCUA - 1)), p = avance(v), e = mz(PT0, 1.f, cl(p / .84f)); cam(camPortada(p, v)); fwrite(&e, 4, 1, o); } }
    const int nv = (int)VIA.p.size(); fwrite(&nv, 4, 1, o); for (auto &q : VIA.p) fwrite(&q, 4, 3, o); malla(); auto red = [&](f x0, f z0, f paso, int nx, int nz) { const f c[5] = {x0, z0, paso, (f)nx, (f)nz}; fwrite(c, 4, 5, o); vector<f> h((size_t)nx * nz); for (int j = 0; j < nz; j++) for (int i = 0; i < nx; i++) h[(size_t)j * nx + i] = liso(Hg, x0 + i * paso, z0 + j * paso); fwrite(h.data(), 4, h.size(), o); };
    red(-150, -260, .5f, 1001, 841); red(-690, -510, 3, 721, 881); vector<V> ar; for (auto &q : vector<array<f, 4>>{{-46, 384, 15, 17}, {-64, 474, 9, 10}}) { const V p = alNuevo(q[0], q[1]); ar.push_back({p.x, liso(Hg, p.x, p.z), p.z}); ar.push_back({q[2], q[3], 1}); } auto monte = [&](f x, f z, f dx, f dz, int m, u32 s) { Azar r{s}; for (int i = 0; i < m; i++) { const f a = x + r(-dx, dx), b = z + r(-dz, dz), al = r(9, 14), an = r(10, 16); const V p = alNuevo(a, b); ar.push_back({p.x, liso(Hg, p.x, p.z), p.z}); ar.push_back({al, an, 0}); } }; monte(270, 690, 90, 26, 18, 77); monte(-150, 830, 40, 20, 14, 78); monte(-470, 880, 30, 20, 10, 79); const int na = (int)ar.size(); fwrite(&na, 4, 1, o); fwrite(ar.data(), 12, na, o); fclose(o); return 0; }
  if (n == 3 && !strcmp(a[1], "piezas")) { tablas(); limpia(); FILE *o = fopen(a[2], "wb"); auto saca = [&](const char *nom) { char k[24] = {}; strncpy(k, nom, 23); fwrite(k, 1, 24, o); const int m = (int)T3.size(); fwrite(&m, 4, 1, o); for (auto &t : T3) { const V P[3] = {t.a, t.b, t.c}, N[3] = {t.na, t.nb, t.nc}; for (int i = 0; i < 3; i++) { Sup s; s.c = color(t.mat); s.brillo = .15f; if (t.mat >= 1000) { const Marco &q = OBS[t.obj]; TINTES[t.mat - 1000].t(q.ap(P[i]), q.ad(N[i]), .004f, s); } const f v[11] = {P[i].x, P[i].y, P[i].z, N[i].x, N[i].y, N[i].z, s.c.x, s.c.y, s.c.z, s.brillo, (f)s.tipo}; fwrite(v, 4, 11, o); } } fprintf(stderr, "%s %d\n", nom, m); limpia(); };   // gente y máquinas, con su color en cada esquina, para ../nave3d
    for (int q = 0; q < 7; q++) { if (q == 3) continue; for (int c = 0; c < 3; c++) { gente(q, c == 1 ? V{206, 232, 52} : V{250, 112, 30}, c == 2 ? V{28, 66, 132} : c == 1 ? V{252, 252, 252} : V{250, 190, 36}, c == 1 ? V{70, 78, 92} : V{52, 72, 110}, c == 2 ? V{70, 66, 62} : V{44, 62, 98}); char k[24]; snprintf(k, 24, "gente%d%d", q, c); saca(k); } }
    GRUAPARTE = 1; grua(0, 20, 20); saca("gruaA"); GRUAPARTE = 2; grua(0, 20, 20); saca("gruaB"); GRUAPARTE = 0; tripie(); saca("tripie"); fclose(o); return 0; }
  if (n < 7) { fprintf(stderr, "dibujo <escena> <avance> <ancho> <alto> <muestras> <sale.ppm>\n"); return 1; } const bool cinta = !strcmp(a[1], "cinta"); tablas(); const string e = cinta ? a[2] : a[1]; const double tA = reloj(); limpia(); mundo_(e, cinta ? 0 : atof(a[2])); const double tB = reloj(); if (CAMPO) { malla(); nubes(); } const double tC = reloj(); armaArboles(); fprintf(stderr, "%s: %zu triángulos, %zu hojas · mundo %.1f s, campo %.1f s, árbol %.1f s\n", e.c_str(), T3.size(), HO.size(), tB - tA, tC - tB, reloj() - tC);
  vector<uint8_t> s; if (!cinta) { const int W = atoi(a[3]), H = atoi(a[4]); const double t0 = reloj(); dibuja(atof(a[2]), W, H, atoi(a[5]), s); fprintf(stderr, "%.1f s\n", reloj() - t0); FILE *o = fopen(a[6], "wb"); fprintf(o, "P6\n%d %d\n255\n", W, H); fwrite(s.data(), 1, s.size(), o); fclose(o); for (auto &q : MARCAS) { f x, y, z; if (aPantalla(q.second, x, y, z)) printf("%s %.2f %.2f\n", q.first.c_str(), x / L.W * 100, y / L.H * 100); } }
  else { const int de = atoi(a[3]), ha = atoi(a[4]), to = atoi(a[5]), W = atoi(a[6]), H = atoi(a[7]), M = atoi(a[8]); for (int k = de; k < ha; k++) { const f q = k / (f)(to - 1); limpia(); mundo_(e, q); armaArboles(); dibuja(q, W, H, M, s); fwrite(s.data(), 1, s.size(), stdout); fflush(stdout); } } return 0; }
