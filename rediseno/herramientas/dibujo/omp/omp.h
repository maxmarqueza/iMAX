// OpenMP mínimo para compilar horno.cpp en una Mac sin instalar nada (Apple clang trae el compilador, no la biblioteca).
#pragma once
#ifdef __cplusplus
extern "C" {
#endif
int omp_get_max_threads(void);
int omp_get_thread_num(void);
#ifdef __cplusplus
}
#endif
