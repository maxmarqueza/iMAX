// Lo indispensable de la biblioteca de OpenMP: «parallel for» con reparto estático y dinámico. HILOS=n fija cuántos núcleos usa.
#include <atomic>
#include <cstdarg>
#include <cstdint>
#include <cstdlib>
#include <mutex>
#include <thread>
#include <vector>
#include <algorithm>
typedef int32_t i32;
static int HILOS = [] { const char *s = getenv("HILOS"); int n = s ? atoi(s) : (int)std::thread::hardware_concurrency(); return n < 1 ? 1 : n > 64 ? 64 : n; }();
struct Equipo { int n; std::atomic<long long> sig; std::atomic<int> listo; long long fin, trozo; std::mutex m; };
static thread_local int YO = 0; static thread_local Equipo *EQ = nullptr;
typedef void (*Micro)(i32 *, i32 *, ...);
static void corre(void *fn, int argc, void **a, int id, Equipo *e) {
  int yo = YO; Equipo *eq = EQ; YO = id; EQ = e; i32 g = id, b = 0;
  typedef void *P;
  switch ((argc + 7) / 8) {   // de ocho en ocho: sobra pasar de más, la función solo lee los suyos
    case 0: case 1: ((void (*)(i32 *, i32 *, P, P, P, P, P, P, P, P))fn)(&g, &b, a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]); break;
    case 2: ((void (*)(i32 *, i32 *, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P))fn)(&g, &b, a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12], a[13], a[14], a[15]); break;
    case 3: ((void (*)(i32 *, i32 *, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P))fn)(&g, &b, a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12], a[13], a[14], a[15], a[16], a[17], a[18], a[19], a[20], a[21], a[22], a[23]); break;
    case 4: ((void (*)(i32 *, i32 *, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P, P))fn)(&g, &b, a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12], a[13], a[14], a[15], a[16], a[17], a[18], a[19], a[20], a[21], a[22], a[23], a[24], a[25], a[26], a[27], a[28], a[29], a[30], a[31]); break;
    default: abort();
  }
  YO = yo; EQ = eq;
}
extern "C" {
int omp_get_max_threads(void) { return HILOS; }
int omp_get_thread_num(void) { return YO; }
i32 __kmpc_global_thread_num(void *) { return YO; }
void __kmpc_push_num_threads(void *, i32, i32) {}
void __kmpc_barrier(void *, i32) {}
void __kmpc_fork_call(void *, i32 argc, void *fn, ...) {
  void *a[40] = {0}; va_list ap; va_start(ap, fn); for (int i = 0; i < argc && i < 40; i++) a[i] = va_arg(ap, void *); va_end(ap);
  if (argc > 32) abort();
  Equipo e; e.n = EQ ? 1 : HILOS; e.sig = 0; e.listo = 0; e.fin = 0; e.trozo = 1;
  std::vector<std::thread> h; for (int i = 1; i < e.n; i++) h.emplace_back([&, i] { corre(fn, argc, a, i, &e); }); corre(fn, argc, a, 0, &e); for (auto &t : h) t.join();
}
static thread_local Equipo SOLO; static thread_local Equipo *ANTES = nullptr;
void __kmpc_serialized_parallel(void *, i32) { ANTES = EQ; SOLO.n = 1; SOLO.sig = 0; SOLO.listo = 0; EQ = &SOLO; }
void __kmpc_end_serialized_parallel(void *, i32) { EQ = ANTES; }
void __kmpc_for_static_fini(void *, i32) {}
void __kmpc_dispatch_deinit(void *, i32) {}
#define VARIANTE(S, N, D) \
void __kmpc_for_static_init_##S(void *, i32, i32, i32 *ultimo, N *lo, N *hi, D *paso, D, D) { \
  long long n = EQ ? EQ->n : 1, l = (long long)*lo, h = (long long)*hi, t = h - l + 1; if (t <= 0) { *ultimo = 0; return; } \
  long long c = t / n, r = t % n, a = l + YO * c + std::min<long long>(YO, r), b = a + c - 1 + (YO < r); *paso = (D)t; *ultimo = b == h && b >= a; if (b < a) { a = l + 1; b = l; } *lo = (N)a; *hi = (N)b; } \
void __kmpc_dispatch_init_##S(void *, i32, i32, N lo, N hi, D, D trozo) { Equipo *e = EQ; if (!e) abort(); std::lock_guard<std::mutex> g(e->m); if (!e->listo) { e->sig = (long long)lo; e->fin = (long long)hi; e->trozo = trozo < 1 ? 1 : (long long)trozo; e->listo = 1; } } \
i32 __kmpc_dispatch_next_##S(void *, i32, i32 *ultimo, N *lo, N *hi, D *paso) { Equipo *e = EQ; long long a = e->sig.fetch_add(e->trozo); if (a > e->fin) return 0; long long b = std::min(a + e->trozo - 1, e->fin); *lo = (N)a; *hi = (N)b; *paso = 1; if (ultimo) *ultimo = b == e->fin; return 1; } \
void __kmpc_dispatch_fini_##S(void *, i32) {}
VARIANTE(4, int32_t, int32_t)
VARIANTE(4u, uint32_t, int32_t)
VARIANTE(8, int64_t, int64_t)
VARIANTE(8u, uint64_t, int64_t)
}
