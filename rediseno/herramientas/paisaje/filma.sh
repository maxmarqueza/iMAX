#!/bin/bash
# Filma un vuelo completo por tramos y lo deja en un maestro de alta calidad. Si se corta, al repetirlo sigue donde iba.
# uso: filma.sh <horno> <escena> <ancho> <alto> <muestras> <cuadros> <carpeta>
set -e -o pipefail; H=$1 E=$2 W=$3 A=$4 M=$5 N=$6 D=$7 P=${8:-87}; mkdir -p "$D"
for ((i = 0; i < N; i += P)); do f=$((i + P > N ? N : i + P)); t=$(printf "$D/t%04d.mp4" $i); [ -s "$t" ] && continue
  "$H" cinta "$E" $i $f $N $W $A $M 2>/dev/null | ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s ${W}x$A -r 48 -i - -c:v libx264 -preset veryfast -crf 9 -pix_fmt yuv444p -vf "scale=out_color_matrix=bt709:out_range=tv" -colorspace bt709 -color_primaries bt709 -color_trc bt709 "$t.x.mp4" && mv "$t.x.mp4" "$t"; echo "$f/$N $(date -u +%T)" >> "$D/va.txt"; done
ls "$D"/t????.mp4 | sed "s|.*/|file '|;s|$|'|" > "$D/lista.txt"; ffmpeg -v error -y -f concat -safe 0 -i "$D/lista.txt" -c copy "$D/maestro.mp4"; echo "listo $(date -u +%T)" >> "$D/va.txt"
