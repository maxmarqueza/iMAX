#!/bin/bash
# Rehace el parque de la portada en partículas, sin créditos (unos 3 minutos en la Mac de Max).
# Uso: historia/blender/parque-todo.sh <carpeta de trabajo, fuera del repo> [salida, normalmente historia/parque] [empaca]
#   empaca: usa las placas que ya están en la carpeta y solo vuelve a sacar las partículas (medio minuto)
# Logos: logo.png y logo-blanco.png en historia/blender/salida/logos/, o en la carpeta que diga IMAX_LOGOS
set -e; cd "$(dirname "$0")"; T=$1; SAL=${2:-$PWD/../parque}; [ -n "$T" ] || { echo "falta la carpeta de trabajo"; exit 1; }; mkdir -p "$T" "$SAL"; T=$(cd "$T" && pwd); SAL=$(cd "$SAL" && pwd)
export PYTHONDONTWRITEBYTECODE=1; APP=/Applications/Blender.app/Contents; B="$APP/MacOS/Blender -b --factory-startup"; PY=$(ls -d $APP/Resources/*/python/bin/python3.* | head -1); VE="PLACA|CANTOS|Error|error|line |Traceback"
if [ "$3" != empaca ]; then
  # luz del sol, luz del cielo y datos de cada estado, más los cantos vivos
  { $B -P parque_lineas.py -- "$T" 2>&1 | grep -E "$VE" || true; } & { $B -P parque_placas.py -- "$T" 4320 32 base 2>&1 | grep -E "$VE" || true; } & wait
  for q in abierta terminada; do { $B -P parque_placas.py -- "$T" 4320 32 $q 2>&1 | grep -E "$VE" || true; } & done; wait
  $B -P parque_moviles.py -- "$SAL/moviles.bin" 2>&1 | grep -E "$VE|bin" || true
fi
# nombre : separación entre partículas en px de diseño : recorte de lado a lado
"$PY" parque_web.py "$T" "$SAL" fino:2.1 medio:3.1 celular:2.4:480:1336
