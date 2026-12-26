#!/bin/bash
# haz.sh [binario]   compila el dibujador en una Mac con chip de Apple
cd "$(dirname "$0")"; clang++ -std=c++17 -O3 -mcpu=native -ffast-math -w -Xclang -fopenmp -Iomp -I. -I../paisaje dibujo.cpp omp/omp_mac.cpp -o "${1:-${TMPDIR:-/tmp}/dibujo}"
