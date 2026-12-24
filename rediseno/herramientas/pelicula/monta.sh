#!/bin/bash
# Junta las tomas en orden y saca las cuatro versiones de una película: monta.sh obra|resumen <carpeta de salida>
cd "$(dirname "$0")"; que=$1; o=$2; mkdir -p "$o"
if [ "$que" = obra ]; then L="terreno topografos plataforma cimientos bomba grua estructura colado lamina frente remate entrega anden parque"; else L="lazo"; fi
lista=sale/$que-$3.txt   # una por versión: así se pueden sacar varias a la vez
: > $lista; for t in $L; do echo "file '$t.mkv'" >> $lista; done
V='scale=%W:%H:flags=lanczos:in_color_matrix=bt601:in_range=tv:out_color_matrix=bt709:out_range=tv'
C="-an -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -map_metadata -1 -fflags +bitexact"
en="ffmpeg -y -loglevel error -f concat -safe 0 -i $lista"
f() { echo "${V//%W/$1}" | sed "s/%H/$2/"; }
AN=${AN:-1600}; AL=$((AN * 9 / 16)); SUAVE=${SUAVE-,hqdn3d=1.2:1.2:5:5}
case $3 in
  av1)   $en -vf "$(f $AN $AL)$SUAVE,format=yuv420p10le" -c:v libsvtav1 -preset ${P:-4} -crf ${4:-46} -g 300 -svtav1-params "tune=0:lp=2:film-grain=0" $C "$o/$que-av1.mp4" ;;
  m-av1) $en -vf "$(f 960 540)$SUAVE,format=yuv420p10le" -c:v libsvtav1 -preset ${P:-4} -crf ${4:-44} -g 300 -svtav1-params "tune=0:lp=2:film-grain=0" $C "$o/$que-m-av1.mp4" ;;
  h264)  $en -vf "$(f $AN $AL)$SUAVE,format=yuv420p" -c:v libx264 -preset slow -profile:v high -level 4.0 -crf ${4:-29} -maxrate 5M -bufsize 10M -g 240 -bf 4 -x264-params "aq-mode=3:deblock=0,0" -threads 3 $C "$o/$que.mp4" ;;
  m)     $en -vf "$(f 960 540)$SUAVE,format=yuv420p" -c:v libx264 -preset slow -profile:v high -level 3.1 -crf ${4:-28} -maxrate 2M -bufsize 4M -g 240 -bf 4 -x264-params "aq-mode=3" -threads 2 $C "$o/$que-m.mp4" ;;
esac
