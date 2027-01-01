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
  if (n < 7) { fprintf(stderr, "dibujo <escena> <avance> <ancho> <alto> <muestras> <sale.ppm>\n"); return 1; } const bool cinta = !strcmp(a[1], "cinta"); tablas(); const string e = cinta ? a[2] : a[1]; const double tA = reloj(); limpia(); mundo_(e, cinta ? 0 : atof(a[2])); const double tB = reloj(); if (CAMPO) { malla(); nubes(); } const double tC = reloj(); armaArboles(); fprintf(stderr, "%s: %zu triángulos, %zu hojas · mundo %.1f s, campo %.1f s, árbol %.1f s\n", e.c_str(), T3.size(), HO.size(), tB - tA, tC - tB, reloj() - tC);
  vector<uint8_t> s; if (!cinta) { const int W = atoi(a[3]), H = atoi(a[4]); const double t0 = reloj(); dibuja(atof(a[2]), W, H, atoi(a[5]), s); fprintf(stderr, "%.1f s\n", reloj() - t0); FILE *o = fopen(a[6], "wb"); fprintf(o, "P6\n%d %d\n255\n", W, H); fwrite(s.data(), 1, s.size(), o); fclose(o); for (auto &q : MARCAS) { f x, y, z; if (aPantalla(q.second, x, y, z)) printf("%s %.2f %.2f\n", q.first.c_str(), x / L.W * 100, y / L.H * 100); } }
  else { const int de = atoi(a[3]), ha = atoi(a[4]), to = atoi(a[5]), W = atoi(a[6]), H = atoi(a[7]), M = atoi(a[8]); for (int k = de; k < ha; k++) { const f q = k / (f)(to - 1); limpia(); mundo_(e, q); armaArboles(); dibuja(q, W, H, M, s); fwrite(s.data(), 1, s.size(), stdout); fflush(stdout); } } return 0; }
