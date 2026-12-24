#!/bin/bash
# Saca de recursos/etapas las versiones chicas que usa Trabajos. Córrelo otra vez si cambian esas fotos:  bash rediseno/recursos/trabajos/saca.sh
cd "$(dirname "$0")" || exit 1
for n in 1 2 3 4 5 6; do ffmpeg -v error -y -i ../etapas/etapa-$n.webp -vf "crop=in_w*.86:in_h*.86:in_w*.07:in_h*.1,scale=800:500:flags=lanczos" -c:v libwebp -quality 72 -compression_level 6 linea/etapa-$n.webp; done
ffmpeg -v error -y -i ../etapas/etapa-4.webp -vf "crop=in_w*.8:in_h*.64:in_w*.02:in_h*.12,scale=1120:560:flags=lanczos" -c:v libwebp -quality 74 -compression_level 6 cubierta/obra.webp
ffmpeg -v error -y -i ../etapas/etapa-6.webp -vf "crop=in_w*.8:in_h*.64:in_w*.02:in_h*.12,scale=1120:560:flags=lanczos" -c:v libwebp -quality 74 -compression_level 6 cubierta/terminada.webp
