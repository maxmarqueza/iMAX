# Herramientas de verificación

Requiere Node 20+ y Google Chrome en `/Applications/Google Chrome.app`. Una vez: `cd tools && npm install`.

1. Servidor local sin caché (desde la raíz del repo): `node tools/serve.mjs --root . --port 4173`
2. Scripts (correr dentro de `tools/`; guardan capturas en `tools/lab/`, ignorada por git):
   - `node vista-shots.mjs lab/web 1440 900` · `node vista-shots.mjs lab/cel 390 844` — recorre el sitio sección por
     sección y arma hojas `hoja-N.jpg`. `SITE=https://grupoimax.mx/` para probar el sitio en línea.
   - `node solo.mjs` — captura una página de opciones (cambiar la URL dentro del archivo a la página nueva).
   - `node fluidez.mjs` — mide la reproducción del video de «De polvo a nave» (fps, cuadros perdidos, pausas).
   - `node src4k.mjs` — qué archivo de video carga cada pantalla.
   - `node movil-tira.mjs <carpeta> <desde> <hasta> <paso>` — tira de cuadros en tamaño celular (pantallas de scroll).
   - `node secciones.mjs 390 844` — posición y alto de cada sección.
   - `node jank.mjs` — busca tirones de página/video con Chrome visible.

Portada con recorrido en 3D (correr desde la raíz del repo, con el servidor local encendido; ver `docs/PORTADA-3D.md`):
   - `node tools/build-historia.mjs` — junta la portada viva en `historia/viva.js` (`--ver` lo rehace al guardar; `recorrido` junta la prueba con scroll en `historia/historia.js`).
   - `node tools/viva-hoja.mjs <carpeta> <a|b> <ancho> <alto> <dpr> '<pasos>' [celular]` — capturas de la portada viva, paso a paso.
   - `node tools/viva-fluidez.mjs <a|b> <ancho> <alto> <dpr> [segundos] [celular]` — cursor, clics y verbos; cuenta cuadros lentos.
   - `node tools/viva-figuras.mjs` — rehace las esferas de todas las figuras (`historia/esferas-{d,m}.bin`); con `"" obra` al final, solo esa.
   - `node tools/viva-fija.mjs` — rehace las imágenes fijas que ven los equipos sin 3D (`historia/fija/`).
   - `node tools/historia-hoja.mjs <salida.jpg> <ancho> <alto> <columnas> T1,T2,…` — cuadros del recorrido en una sola imagen.
   - `node tools/historia-shots.mjs <carpeta> <ancho> <alto> [dpr] -- "nombre?T=28&fijo=2000" …` — capturas sueltas.
   - `node tools/historia-video.mjs <salida.mp4> [ancho] [alto] [dpr] [crf]` — graba el recorrido en video (`SOLO3D=1` sin textos).
   - `tools/safari.swift` — fotos en el motor de Safari de computadora (uso al principio del archivo).
   - `node tools/historia-fluidez.mjs <ancho> <alto> <dpr> [segundos] [celular]` — baja y sube con scroll y cuenta cuadros lentos.

Logo (correr desde la raíz del repo):
   - `node tools/logo.mjs` — rehace todos los archivos del logo a partir de sus medidas.
