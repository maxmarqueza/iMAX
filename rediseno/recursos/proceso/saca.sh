#!/bin/bash
# De las fotos de recursos/obra saca la foto ancha de Proceso (blanco y negro con grano) y las miniaturas cuadradas. Córrelo otra vez si cambian esas fotos:  bash rediseno/recursos/proceso/saca.sh
cd "$(dirname "$0")/.." || exit 1
set -e
read -r w h < <(identify -format '%w %h\n' obra/ancha.webp); corte=$((h * 1050 / 1000))x$((h * 580 / 1000))+$((h * 424 / 1000))+$((h * 420 / 1000))   # los dos trabajadores al centro y arriba de la mitad: a 1440×900 la primera pantalla solo enseña el 58 % de arriba
for t in "2000 1105 56 ancha" "900 497 58 ancha-m"; do set -- $t
  convert obra/ancha.webp -crop $corte +repage -resize $1x$2! -colorspace Gray -sigmoidal-contrast 4.5x44% \
    \( -size $1x$2 xc:gray50 -seed 11 +noise Gaussian -colorspace Gray -blur 0x.5 -auto-level \) \
    -compose softlight -define compose:args=24 -composite -quality $3 -define webp:method=6 proceso/$4.webp
done
# foto:qué parte queda al centro, de 0 (izquierda) a 100 (derecha)
for p in topografos:32 plataforma:38 bomba:46 grua:47 anden-obra:36 colado:62 estructura:60 lamina:30 frente-obra:56 frente:38 entrega:50 anden:48 parque:50; do n=${p%%:*}; x=${p##*:}
  read -r w h < <(identify -format '%w %h\n' obra/$n.webp); l=$(( x * w / 100 - h / 2 )); [ $l -lt 0 ] && l=0; [ $l -gt $((w - h)) ] && l=$((w - h))
  convert obra/$n.webp -crop ${h}x$h+$l+0 +repage -resize 520x520 -quality 68 -define webp:method=6 proceso/obra-$n.webp
  convert obra/$n.webp -crop ${h}x$h+$l+0 +repage -resize 200x200 -quality 70 -define webp:method=6 proceso/obra-$n-ch.webp
done
