#!/bin/bash
# pon.sh <carpeta con los .png grandes> grupo…   de los dibujos grandes a las imágenes del sitio (webp, tamaños chicos y las de compartir)
D="$(cd "$1" && pwd)"; R="$(cd "$(dirname "$0")/../../recursos" && pwd)"; shift
W() { ffmpeg -nostdin -v error -y -i "$D/$1.png" -vf "$2" -c:v libwebp -quality ${4:-74} -compression_level 6 "$R/$3"; }
J() { ffmpeg -nostdin -v error -y -i "$D/$1.png" -vf "scale=1200:630:force_original_aspect_ratio=increase:flags=lanczos,crop=1200:630:(iw-1200)/2:(ih-630)*${3:-.5}" -q:v 4 "$R/compartir/$2.jpg"; }
L=":flags=lanczos"; I() { W $1 "scale=$3$L" industrias/$2.webp; W $1 "scale=1600:900$L" industrias/$2-ch.webp 72; }
for g in "$@"; do case $g in
 paisajes) for p in renta venta parques; do W $p "scale=2880:1800$L" paisajes/$p.webp 72 & W $p-alto "scale=1440:2560$L" paisajes/$p-alto.webp 72 & W $p-tab "scale=1640:2360$L" paisajes/$p-tab.webp 72 & J $p paisajes-$p .75 & done; wait;;
 log-heroe) I logistica-heroe logistica/heroe 3840:2160; W logistica-heroe "scale=1440:810$L" inicio/resto/industria-logistica.webp; J logistica-heroe industrias-logistica-heroe .6;;
 nave-heroe) I naves-heroe naves/heroe 3840:2160; J naves-heroe industrias-naves-heroe .5;;
 log) I logistica-1 logistica/detalle-1 2400:1350; I logistica-2 logistica/detalle-2 2400:1350;;
 aut) I automotriz-2 automotriz/detalle-2 2400:1350; I automotriz-3 automotriz/detalle-3 2400:1350;;
 otros) I alimentos-1 alimentos/detalle-1 2400:1350; I alimentos-3 alimentos/detalle-3 2400:1350; I desarrollo-2 desarrollo/detalle-2 2400:1350;;
 etapas) for n in 1 2 3 4 5 6; do ( W etapa-$n "scale=2400:1500$L" etapas/etapa-$n.webp; W etapa-$n "scale=1600:1000$L" etapas/etapa-$n-ch.webp 72; W etapa-$n "scale=1060:662$L" proceso/etapa-$n-m.webp; W etapa-$n "crop=1400:1400:640:90,scale=520:520$L" proceso/etapa-$n.webp; W etapa-$n "crop=1400:1400:640:90,scale=200:200$L" proceso/etapa-$n-ch.webp ) & done; wait; bash "$R/trabajos/saca.sh"; J etapa-6 construccion-proceso .5;;
esac; done
