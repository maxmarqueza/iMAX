#!/bin/bash
# saca.sh <binario> <carpeta> nombre=escena:avance:ancho:alto:muestras …   dibuja en grande; junto a cada .png queda un .txt con sus marcas (dónde cae cada andén, puerta o esquina, en %)
B="$1" C="$2"; shift 2; mkdir -p "$C"
for q in "$@"; do n=${q%%=*}; IFS=: read e a w h m <<< "${q#*=}"; T=$(mktemp "${TMPDIR:-/tmp}/d_XXXXXX")
  HILOS=${HILOS:-6} nice -n 5 "$B" $e $a $w $h $m "$T" > "$C/$n.txt" && ffmpeg -nostdin -v error -y -f image2 -c:v ppm -i "$T" "$C/$n.png"; rm -f "$T"; done
