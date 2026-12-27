#!/bin/bash
# Arma los videos con la vista desde el aire y las tomas a nivel de piso:
#   junta.sh <toma.mkv> <obra-av1.mp4 anterior, de 44.8 s> <carpeta de salida> resumen|obra av1|m-av1|h264|m <crf>
# La toma sale de vuelo.cpp (ahí dice cómo). Para AV1 conviene una computadora con SVT-AV1 rápido; en la Mac de Max tarda mucho.
T0=$1; V=$2; O=$3; shift 3; mkdir -p "$O"
C="-an -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -map_metadata -1 -fflags +bitexact"
case $2 in av1|h264) S=1600:900;; *) S=960:540;; esac; P=yuv420p; case $2 in *av1) P=yuv420p10le;; esac
if [ $1 = resumen ]; then I="-i $T0"; F="[0:v]split=3[a][b][c];[a]trim=0:16.6,setpts=PTS-STARTPTS[x];[b]trim=16.6:17.4,setpts=PTS-STARTPTS,format=yuv444p[y];[c]trim=0:0.8,setpts=PTS-STARTPTS[z0];[z0]trim=end_frame=1,loop=23:1:0,setpts=N/30/TB,format=yuv444p[z];[y][z]blend=all_expr='A*(1-(N+1)/25)+B*(N+1)/25'[w];[x][w]concat=n=2:v=1[t]"; G=300
else I="-i $T0 -i $V"; T() { printf "[$1:v]trim=$2:$3,setpts=PTS-STARTPTS,format=yuv444p10le,scale=1600:900,setsar=1$5[p$4];" ; }
# el pasto del cerro va un poco más seco al principio, para que combine con la toma del topógrafo
S() { printf ",scale=in_color_matrix=bt709:in_range=tv,format=gbrp,selectivecolor=greens=$1:yellows=$2,scale=out_color_matrix=bt709:out_range=tv,format=yuv444p10le,setsar=1" ; }
F="$(T 0 0 2.4 0 "$(S "-.25 .12 .2 0" "-.12 .08 .1 0")")$(T 1 2.8 8.1 1)$(T 0 4.4 7.6 2 "$(S "-.15 .07 .12 0" "-.07 .05 .06 0")")$(T 1 12.1 17.9 3)$(T 0 7.3 10.7 4 "$(S "-.08 .04 .06 0" "-.04 .02 .03 0")")$(T 1 21.5 30.4 5)$(T 0 13.1 16.5 6)$(T 1 34.8 44.8 7)[p0][p1][p2][p3][p4][p5][p6][p7]concat=n=8:v=1[t]"; fi
F="$F;[t]scale=$S:flags=lanczos,format=$P[f]"; o=$O/$1; case $2 in
 av1) E="-c:v libsvtav1 -preset 5 -crf $3 -g 300 -svtav1-params tune=0:lp=4"; o=$o-av1;; m-av1) E="-c:v libsvtav1 -preset 5 -crf $3 -g 300 -svtav1-params tune=0:lp=4"; o=$o-m-av1;;
 h264) E="-c:v libx264 -preset slow -profile:v high -level 4.0 -crf $3 -maxrate 5M -bufsize 10M -g 240 -bf 4 -x264-params aq-mode=3 -threads 4";; m) E="-c:v libx264 -preset slow -profile:v high -level 3.1 -crf $3 -maxrate 2M -bufsize 4M -g 240 -bf 4 -x264-params aq-mode=3 -threads 3"; o=$o-m;; esac
nice -n 5 ffmpeg -nostdin -v error -y $I -filter_complex "$F" -map "[f]" $E $C $o.mp4 && ls -la $o.mp4 | awk '{print $5,$9}'
