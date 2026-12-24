#!/bin/bash
# Hoja de cuadros de una toma: hoja.sh archivo.mkv salida.jpg [columnas] [filas] [ancho]
f=$1; o=$2; c=${3:-4}; r=${4:-3}; w=${5:-640}; n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$f" | tr -d ','); p=$((c*r)); ffmpeg -y -loglevel error -i "$f" -vf "select='not(mod(n\,$(( (n+p-1)/p ))))',scale=$w:-2,tile=${c}x${r}:padding=4" -frames:v 1 -fps_mode vfr -q:v 3 "$o"; echo "$f $n"
