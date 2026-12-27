// La vista desde el aire de la obra, hecha con las seis fotos de las etapas: el mismo terreno visto desde el mismo lugar.
//   clang++ -O3 -std=c++17 vuelo.cpp -o vuelo
//   ./vuelo <carpeta con e1.rgb … e6.rgb, de 3200 × 2134> 1600 900 | ffmpeg -f rawvideo -pix_fmt rgb24 -s 1600x900 -r 30 -i - -c:v libx264 -qp 8 -pix_fmt yuv444p toma.mkv
// La cámara se acerca despacio, las nubes caminan y cada etapa entra como una ola de izquierda a derecha: el paisaje no se mueve y la obra avanza.
// Los primeros 2.4 s son solo el terreno: en la película primero se mide y luego se empareja.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <string>
#include <thread>
#include <vector>
using namespace std; using F = float; using Foto = vector<unsigned char>;
const int W = 3200, H = 2134, CUADROS = 522; const F FPS = 30;
const F PASO[5][2] = {{2.4, 4.4}, {4.7, 7.3}, {7.6, 10.4}, {10.7, 13.0}, {13.2, 16.2}};
static F suave(F x) { x = clamp(x, 0.f, 1.f); return x * x * (3 - 2 * x); }
static void toma(const Foto& f, F x, F y, F* c) { x = clamp(x, 0.f, W - 1.001f); y = clamp(y, 0.f, H - 1.001f); int i = x, j = y; F u = x - i, v = y - j; const unsigned char *a = &f[(j * W + i) * 3], *b = a + W * 3;
  for (int k = 0; k < 3; k++) c[k] = (a[k] * (1 - u) + a[k + 3] * u) * (1 - v) + (b[k] * (1 - u) + b[k + 3] * u) * v; }
int main(int n, char** a) { string d = a[1]; int w = atoi(a[2]), h = atoi(a[3]); Foto e[6]; for (int i = 0; i < 6; i++) { e[i].resize(W * H * 3); FILE* f = fopen((d + "/e" + to_string(i + 1) + ".rgb").c_str(), "rb"); if (!f || fread(e[i].data(), 1, e[i].size(), f) != e[i].size()) { fprintf(stderr, "falta e%d\n", i + 1); return 1; } fclose(f); }
  vector<unsigned char> s(w * h * 3); for (int q = 0; q < CUADROS; q++) { F t = q / FPS, z = suave(t / 17.4f * .92f + .04f), an = W * (1 - .13f * z), al = an * h / w, x0 = (W - an) * .56f, y0 = 230 + (H - al - 230) * .30f * z + 40 * z;
    int k = 0; F p = 0; for (int i = 0; i < 5; i++) if (t >= PASO[i][0]) { k = i; p = (t - PASO[i][0]) / (PASO[i][1] - PASO[i][0]); } p = clamp(p, 0.f, 1.f); p = p * .5f + suave(p) * .5f; const Foto &A = e[t < PASO[0][0] ? 0 : k], &B = e[t < PASO[0][0] ? 0 : k + 1];
    vector<thread> hilos; for (int T = 0; T < 8; T++) hilos.emplace_back([&, T] { for (int j = T; j < h; j += 8) for (int i = 0; i < w; i++) { F c[3] = {0, 0, 0}; for (int m = 0; m < 4; m++) { F x = x0 + (i + .25f + .5f * (m & 1)) / w * an, y = y0 + (j + .25f + .5f * (m >> 1)) / h * al, nube = suave((.262f * H - y) / (.2f * H)); x += nube * (t * 5.f - 44); F o = suave((p * 1.5f - (x / W * .9f + y / H * .1f)) / .5f), u[3], v[3];
        if (o <= 0) toma(A, x, y, u); else if (o >= 1) toma(B, x, y, u); else { toma(A, x, y, u); toma(B, x, y, v); for (int g = 0; g < 3; g++) u[g] += (v[g] - u[g]) * o; } for (int g = 0; g < 3; g++) c[g] += u[g] * .25f; } for (int g = 0; g < 3; g++) s[(j * w + i) * 3 + g] = c[g] + .5f; } }); for (auto& x : hilos) x.join(); fwrite(s.data(), 1, s.size(), stdout); } }
