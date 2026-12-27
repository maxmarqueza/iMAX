#!/bin/bash
# Publica en unoimax.com (la dirección sale de comun/mapa.json, «sitio») lo que está en main: arma la versión final y la pone en la rama gh-pages, encima de la anterior (no borra historia).
# Solo cuando Max lo pida.  bash rediseno/herramientas/publica.sh "qué cambió para quien ve el sitio"
# Para volver a una versión de antes:  git push origin "$(git commit-tree "<commit de gh-pages>^{tree}" -p origin/gh-pages -m "Regresa la versión anterior"):refs/heads/gh-pages"
set -e; cd "$(git rev-parse --show-toplevel)"; git fetch -q origin main gh-pages
[ -n "$1" ] || { echo "falta el mensaje: qué cambió"; exit 1; }
[ -z "$(git status --porcelain -- rediseno)" ] || { echo "hay cambios sin guardar en rediseno/"; exit 1; }
[ "$(git rev-parse HEAD:rediseno)" = "$(git rev-parse origin/main:rediseno)" ] || { echo "lo que tienes no es lo que está en main: súbelo a main primero"; exit 1; }
S=$( (cd rediseno/herramientas && node arma.mjs --final) 2>&1 ); echo "$S"; ! echo "$S" | grep -q "^falta\|sin resolver\|por hacer" || { echo "falta algo: no se publicó"; exit 1; }
P=rediseno/publico; for f in index.html 404.html sitemap.xml robots.txt CNAME .nojekyll; do [ -e "$P/$f" ] || { echo "falta $f: no se publicó"; exit 1; }; done
! grep -rlq "noindex" "$P" --include=index.html || { echo "hay páginas escondidas para los buscadores: no se publicó"; exit 1; }
I=$(mktemp -u); export GIT_INDEX_FILE="$I"; G=$(git rev-parse --absolute-git-dir); (cd "$P" && git --git-dir="$G" --work-tree=. -c core.sparseCheckout=false add -A -f .); T=$(git write-tree); rm -f "$I"; unset GIT_INDEX_FILE
C=$(git commit-tree "$T" -p origin/gh-pages -m "$1" ${2:+-m "$2"}); [ "$T" != "$(git rev-parse origin/gh-pages^{tree})" ] || { echo "ya estaba publicado"; exit 0; }
if [ -n "$ENSAYO" ]; then echo "ensayo: quedaría $C con $(git ls-tree -r --name-only "$C" | wc -l) archivos"; exit 0; fi
git push origin "$C:refs/heads/gh-pages"; echo "publicado: $C (tarda cerca de un minuto en verse)"
