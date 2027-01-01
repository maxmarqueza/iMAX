#!/bin/bash
# portada.sh <binario de haz.sh> <carpeta de trabajo> paso…   la portada completa, sin créditos
# pasos: fotos (un minuto) · ancha y alta (las dos películas, de 25 a 40 minutos cada una; si se cortan, siguen donde iban) · pon (deja todo en el sitio)
set -e; B="$1" T="$2"; shift 2; A="$(cd "$(dirname "$0")" && pwd)"; R="$(cd "$A/../.." && pwd)"; mkdir -p "$T"
foto() { "$B" $1 $2 $3 $4 $5 "$T/$6.ppm"; }
codifica() { ffmpeg -nostdin -v error -y -i "$1" -an -c:v libx264 -preset slow -profile:v high -level 5.0 -crf $3 -refs 3 -x264-params "me=umh:subme=9:trellis=2:bframes=0:keyint=6:min-keyint=4:scenecut=0:rc-lookahead=6" -vf "scale=in_color_matrix=bt709:out_color_matrix=bt709:in_range=tv:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc iec61966-2-1 -color_range tv -movflags +faststart "$2"; }   # con esa curva (la de las fotos) el video se ve del mismo color que la foto fija; con bt709 los navegadores lo aclaran
for p in "$@"; do case $p in
 fotos) foto portada 0 2880 1824 4 ancha0; foto portada 1 1920 1216 4 ancha1; foto vuelo .9019 1920 1216 4 ancha2; foto portada-alto 0 1440 3120 4 alta0; foto portada-alto 1 900 1950 4 alta1; foto vuelo-alto .9019 900 1950 4 alta2   # 0: la obra que empieza; 1: la nave terminada; 2: el cielo con la frase completa
  foto vuelo .5214 1920 1216 4 comparte; ARMADO=-1 foto portada 0 2880 1824 2 ancha0-sin; ARMADO=-1 foto portada-alto 0 1440 3120 2 alta0-sin;;
 ancha) bash "$A/../paisaje/filma.sh" "$B" vuelo 1920 1216 3 600 "$T/ancha" 60;;
 alta) bash "$A/../paisaje/filma.sh" "$B" vuelo-alto 900 1950 3 600 "$T/alta" 60;;
 pon) F="node $A/foto.mjs"; P="$R/recursos/paisajes"; $F "$T/ancha0.ppm" "$P/inicio.webp" 79; $F "$T/ancha1.ppm" "$P/inicio-fin.webp" 78; $F "$T/alta0.ppm" "$P/inicio-alto.webp" 78; $F "$T/alta1.ppm" "$P/inicio-fin-alto.webp" 78; $F "$T/ancha2.ppm" "$P/inicio-cielo.webp" 80; $F "$T/alta2.ppm" "$P/inicio-cielo-alto.webp" 80; $F "$T/comparte.ppm" "$R/recursos/compartir/paisajes-inicio.jpg" 84 1200 630 .8
  node "$A/../paisaje/cielos.mjs" "$T/ancha0.ppm" "$T/ancha0-sin.ppm" "$T/alta0.ppm" "$T/alta0-sin.ppm" "$R/paginas/inicio/cielos.json"
  codifica "$T/ancha/maestro.mp4" "$R/recursos/portada/vuelo.mp4" 28 & codifica "$T/alta/maestro.mp4" "$R/recursos/portada/vuelo-alto.mp4" 27.5; wait $!; ls -la "$R/recursos/portada";;
esac; done
