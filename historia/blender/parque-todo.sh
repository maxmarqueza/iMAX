#!/bin/bash
# Rehace la nave de la portada en partículas, sin créditos (unos 5 minutos en la Mac de Max). Opción A: la nave completa. Con CAPAS=1, opción B: la nave por capas (sale a historia/capas).
# Uso: historia/blender/parque-todo.sh <carpeta de trabajo, fuera del repo> [salida, normalmente historia/parque] [empaca]
#   empaca: usa las placas que ya están en la carpeta y solo vuelve a sacar las partículas (medio minuto)
# Logos: logo.png y logo-blanco.png en historia/blender/salida/logos/, o en la carpeta que diga IMAX_LOGOS
set -e; cd "$(dirname "$0")"; T=$1; SAL=${2:-$PWD/../parque}; [ -n "$T" ] || { echo "falta la carpeta de trabajo"; exit 1; }; mkdir -p "$T" "$SAL"; T=$(cd "$T" && pwd); SAL=$(cd "$SAL" && pwd)
export PYTHONDONTWRITEBYTECODE=1; APP=/Applications/Blender.app/Contents; B="$APP/MacOS/Blender -b --factory-startup"; PY=$(ls -d $APP/Resources/*/python/bin/python3.* | head -1); VE="PLACA|CANTOS|Error|error|line |Traceback"
if [ -n "$CAPAS" ]; then
  SAL=${2:-$PWD/../capas}; mkdir -p "$SAL"; SAL=$(cd "$SAL" && pwd)
  if [ "$3" != empaca ]; then for q in "terreno nave" "estructura cubierta"; do for k in $q; do { $B -P capas_placas.py -- "$T" 4320 32 $k 2>&1 | grep -E "$VE" || true; } & done; wait; done; fi
  "$PY" "$PWD/capas_web.py" "$T" "$SAL" fino:1.6 medio:2.6 celular:2.2:560:1460; exit
fi
if [ "$3" != empaca ]; then
  # luz del sol, luz del cielo y datos de cada estado, más los cantos vivos
  { $B -P parque_lineas.py -- "$T" 2>&1 | grep -E "$VE" || true; } & { $B -P parque_placas.py -- "$T" 4320 32 base 2>&1 | grep -E "$VE" || true; } & wait
  for q in abierta terminada; do { $B -P parque_placas.py -- "$T" 4320 32 $q 2>&1 | grep -E "$VE" || true; } & done; wait
  $B -P parque_moviles.py -- "$SAL/moviles.bin" 2>&1 | grep -E "$VE|bin" || true
fi
# nombre : separación entre partículas en px de diseño : recorte de lado a lado
"$PY" parque_web.py "$T" "$SAL" fino:1.6 medio:2.6 celular:2.2:560:1500
