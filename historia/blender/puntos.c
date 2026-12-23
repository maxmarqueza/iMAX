// Cálculos pesados de parque_puntos.py (se compila solo la primera vez con clang)
#include <math.h>
#include <stdint.h>
#include <string.h>
#include <stdlib.h>
static inline void disco(uint8_t *m, int w, int h, float x, float y, float r) {
    int x0 = (int)floorf(x - r), x1 = (int)ceilf(x + r), y0 = (int)floorf(y - r), y1 = (int)ceilf(y + r); float r2 = r * r;
    if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0; if (x1 >= w) x1 = w - 1; if (y1 >= h) y1 = h - 1;
    for (int j = y0; j <= y1; j++) for (int i = x0; i <= x1; i++) { float dx = i + .5f - x, dy = j + .5f - y; if (dx * dx + dy * dy < r2) m[j * w + i] = 1; }
}
// punteado: candidatos en orden al azar; cada punto aceptado aparta un círculo de radio D (en pixeles de la placa)
int punteado(const float *D, const int *ord, int n, int w, int h, uint8_t *ocup, int *sale) {
    int k = 0; for (int q = 0; q < n; q++) { int p = ord[q]; if (ocup[p] || D[p] <= 0) continue; sale[k++] = p; disco(ocup, w, h, p % w + .5f, p / w + .5f, D[p]); } return k;
}
// puntos seguidos sobre líneas: acepta en orden los que no caigan junto a otro ya puesto
int seguidos(const float *x, const float *y, const float *D, int n, int w, int h, uint8_t *ocup, int *sale) {
    int k = 0; for (int q = 0; q < n; q++) { int i = (int)floorf(x[q]), j = (int)floorf(y[q]); if (i < 0 || j < 0 || i >= w || j >= h || ocup[j * w + i]) continue; sale[k++] = q; disco(ocup, w, h, x[q], y[q], D[q]); } return k;
}
void discos(const float *x, const float *y, const float *r, int n, int w, int h, uint8_t *m) { for (int q = 0; q < n; q++) disco(m, w, h, x[q], y[q], r[q]); }
// distancia (en pixeles) al borde más cercano
void distancia(const uint8_t *m, int w, int h, float *d) {
    const float a = 1.f, b = 1.4142f; for (int i = 0; i < w * h; i++) d[i] = m[i] ? 0.f : 1e6f;
    #define T(p) if (d[p] + c < v) v = d[p] + c
    for (int y = 0; y < h; y++) for (int x = 0; x < w; x++) { int q = y * w + x; float v = d[q], c = a; if (x) T(q - 1); if (y) { T(q - w); c = b; if (x) T(q - w - 1); if (x < w - 1) T(q - w + 1); } d[q] = v; }
    for (int y = h - 1; y >= 0; y--) for (int x = w - 1; x >= 0; x--) { int q = y * w + x; float v = d[q], c = a; if (x < w - 1) T(q + 1); if (y < h - 1) { T(q + w); c = b; if (x) T(q + w - 1); if (x < w - 1) T(q + w + 1); } d[q] = v; }
}
// dibuja los puntos en una imagen (cobertura 0..1 por canal de tono) para revisar sin abrir la página
void pinta(const float *x, const float *y, const float *r, const float *rgb, int n, int w, int h, float *im) {
    for (int q = 0; q < n; q++) { float R = r[q] + .5f; int x0 = (int)floorf(x[q] - R), x1 = (int)ceilf(x[q] + R), y0 = (int)floorf(y[q] - R), y1 = (int)ceilf(y[q] + R); if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0; if (x1 >= w) x1 = w - 1; if (y1 >= h) y1 = h - 1;
        for (int j = y0; j <= y1; j++) for (int i = x0; i <= x1; i++) { float dx = i + .5f - x[q], dy = j + .5f - y[q], a = R - sqrtf(dx * dx + dy * dy); if (a <= 0) continue; if (a > 1) a = 1; if (R < 1) a *= R; float *p = im + 3 * (j * w + i); for (int c = 0; c < 3; c++) p[c] += (rgb[3 * q + c] - p[c]) * a; } }
}
