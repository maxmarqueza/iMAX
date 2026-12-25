#!/bin/bash
# Arma todas las tomas, tres a la vez
cd "$(dirname "$0")"; printf '%s\n' "$@" | xargs -P 3 -I{} ${PY:-python3} cinta.py {} > sale/todas.log 2>&1; echo TERMINO >> sale/todas.log
