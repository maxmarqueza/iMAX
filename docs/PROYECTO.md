# IMAX — estado completo del proyecto

Última actualización: 2026-12-24. Sitio en vivo: **https://grupoimax.mx** (GitHub Pages, rama `gh-pages`).
Antes de trabajar, lee también `AGENTS.md` (reglas de Max), `docs/BITACORA.md` (historial de decisiones),
`docs/PENDIENTES.md` y `docs/VIDEO.md`.

---

**Publicado el 2026-12-24: el sitio completo, que se edita en `sitio/` y se arma en la raíz.** Trece páginas; la catorce, el aviso de privacidad, espera datos de Max. Plan en `docs/SITIO.md`. Lo que sigue describe la página anterior, que se conserva en `/opciones/sitio-anterior/`.

## 1. El negocio

- **IMAX / i-MAX** — «Inmobiliaria, desarrolladora y constructora de naves y parques industriales.»
- Qué hace (dicho por Max): renta y venta de naves industriales y de parques industriales; construye naves a la
  medida (build-to-suit) y desarrolla parques industriales completos.
- Dominio `grupoimax.mx` (registrado en GoDaddy). **Logo oficial (2026-12-23): solo el símbolo, el hexágono con la «i», con las proporciones del logo original, en Marino profundo `#0c2249`, sin letras.** No adelgazarlo. Archivos listos en `logo-oficial/` (SVG, PDF y PNG en azul y blanco, y fotos de perfil). El anterior (azul con naranja y texto «i-MAX») queda solo como archivo en `docs/fuentes/logo-original.png`.
- Lo que **no** sabemos (no inventarlo): ciudades donde opera, inventario de naves, cifras, clientes, teléfono,
  WhatsApp, correo, dirección. Max va a mandar **fotos y videos reales** de naves y parques que ha hecho IMAX
  (se guardarán en `material-real/`, ignorada por git).

## 2. El sitio hoy, sección por sección (de arriba a abajo)

Regla general: **nada se mueve con el scroll**; cada sección se anima sola, rápido, cuando aparece
(lo controla `fx/auto.js`, función `onShow` con IntersectionObserver; sus videos se piden cuando la portada termina de entrar). Las escenas con video miden una pantalla
(`fx/sin-scroll.css`). Hay un botón «Repetir» en las escenas con animación larga.

### Barra superior
- Logo `img/simbolo.svg`, menú: «Qué hacemos» (abre un mega menú con 4 opciones e imagen de vista previa),
  «La nave» (#anatomia), «Parques» (#parque), «Proceso» (#proceso) y botón azul marino «Cotizar» (#contacto).
- En celular: «Cotizar» y botón de menú circular. Sobre el cielo de la portada todo va en blanco; al bajar, en azul marino sobre gris (`fx/barra.css`).

### 1. Portada — `#inicio` (`.natural.marino`, `data-op="c"`, `data-estilo="linea"`)
«Partículas y línea fina» (2026-12-24): la nave en esquina, con oficinas de vidrio, espejo de agua y patio con tráileres, dibujada en partículas finas azul marino con contornos muy delgados; el campo de pasto,
las lomas y el cielo azul con nubes grabadas siguen a color. Una sola toma, sin interactividad: entra con puntos blancos sobre azul (menos de 2 s) y después el patio trabaja sin cortes.
- Código `historia/marino.js`, `historia/natural.css` y `historia/carga.css` (guía: `docs/PORTADA-3D.md`, sección 00000000000000). Sin aceleración gráfica sale la misma toma en video
  (`historia/marino/video-linea.mp4`, `video-linea-alta.mp4`); sin JavaScript, una foto fija. Imagen al compartir: `img/og-portada.jpg` (`node tools/og-portada.mjs`).
- La anterior, la misma escena con la nave realista, sigue en `/opciones/portada-entrada-2/`.
- Las anteriores siguen en sus vistas previas: en partículas (`/opciones/portada-final/`) y «Monumental» (`/opciones/portada-acomodo/`).
- **Colores y letra de todo el sitio:** `fx/marino.css` (se carga al final y manda sobre lo demás).
- «La nave en operación» (`historia/parque.js`) fue la portada unas horas; sigue en `/opciones/portada-parque/`.
- La portada anterior, «Cortina de andén» (`fx/portada.js`, `img/portada-*-real-5.webp`), quedó en el historial (`1e6d5aa`) y en `/opciones/landing/`. No borrar sus archivos.
- Propuestas anteriores: «Portada real» (`/opciones/portada-real/`; una nave en foto, no era lo que Max buscaba), «Portada en puntos» (`/opciones/portada-puntos/`; a Max le pareció genérica) y «Portada viva», una sola toma en 3D sobre blanco con
  retícula de puntos, interactiva y sin scroll, opciones A y B. Está en `/opciones/portada-viva/`; ver `docs/PORTADA-3D.md`.

### 2. Servicios — `#servicios` (`.svc`)
- Título «Cuatro formas de trabajar con IMAX» + texto; **4 tarjetas en cuadrícula** (Renta, Venta, A la medida,
  Parques) con foto, título, texto y enlace. 2×2 en celular (ahí se oculta el texto largo).
- Al aparecer, las tarjetas **caen** y rebotan (`fx/auto.js`, bloque «2. Servicios»).
- Al pasar el cursor: la tarjeta sube con sombra y **marco amarillo** (CSS en `styles.css`, `.svc__item a:hover`).
- Debajo: nota «¿No sabes cuál te conviene?» + botón Cotizar + «Imágenes ilustrativas».

### 3. De polvo a nave — `#anatomia` (`.anat`) — opción **A** elegida
- Video 4K (`media/despiece*.mp4`, 5.4 s): terreno vacío → tormenta de polvo → la nave completa en piezas
  flotando → se arma → nave terminada. Corre solo al aparecer.
- Antes del video se dibuja 0.6 s el trazo de la planta sobre el terreno (`fx/replanteo.js`); el polvo del video
  pasa por encima gracias a un recorte precalculado (`media/polvo-mate.webp`).
- La etapa se escribe en el cielo con letras enormes detrás de la sierra (TERRENO, TERRACERÍAS, ESTRUCTURA,
  PIEZAS, MONTAJE, ENTREGA) y las piezas la cruzan por delante (`fx/cielo.js`, `media/cielo-mascara.png`,
  `media/cielo-mate.webp`).
- Tarjeta blanca abajo a la izquierda que cambia con cada etapa (textos `data-sc-cue`) y riel de etapas abajo a la
  derecha (solo computadora). Etiquetas de piezas (solo el nombre, sin cifras).
- Si se cambia el video hay que rehacer los dos recortes y la máscara (ver `docs/VIDEO.md`).

### (Ficha técnica — ELIMINADA)
- Max la quitó el 2026-10-06: «son cuestiones muy técnicas… va a variar cada bodega». No volver a ponerla.

### 4. Parque industrial — `#parque` (`.tour`)
- **Video 4K de dron** (`media/parque*.mp4`, 5 s): entra por la caseta y avanza por la vialidad central entre
  naves, a la hora dorada. Corre solo una vez al aparecer. Título «Así se arma un parque industrial» encima.
- Debajo, **5 tarjetas** (Acceso controlado, Vialidad interna, Patios de maniobras y andenes, Naves, Oficinas)
  que suben escalonadas; realce amarillo al pasar el cursor.

### 5. Proceso — `#proceso` (`.build`, tema oscuro) — opción **C** elegida
- Video 4K de obra de noche (`media/obra*.mp4`, 5 s): terreno con charcos → estructura de acero → nave
  iluminada. Encima, título «De un terreno vacío a una nave operando» + «Cinco pasos, una sola empresa
  responsable de todos.»
- Al terminar el video se abre el comparador **«Tres tiempos, un mismo predio»** (`fx/tiempos.js`): dos cortes
  verticales que se pueden arrastrar entre terreno / estructura / nave, y botones Terreno · Estructura · Nave ·
  Los tres. Imágenes alineadas con el último cuadro: `img/tiempo-terreno.webp`, `img/tiempo-estructura.webp`, `img/nave.webp`.
- Debajo, **5 tarjetas oscuras**: Terreno y factibilidad, Proyecto e ingeniería, Permisos, Obra, Entrega.

### 6. Contacto — `#contacto` (`.contact`) — **siguiente sección por revisar con Max**
- **Preguntas frecuentes** (opción **B** elegida): 8 preguntas en tarjetas, 2 columnas (1 en celular), que caen al
  aparecer; al tocar se abre la respuesta (marco amarillo cuando está abierta).
- **Banda amarilla** con texto que corre (Renta · Venta · Construcción a la medida · Parques industriales).
- Intro + figura «a escala» (`fx/escala.js`): al escribir superficie y andenes en el formulario dibuja la nave a
  escala junto a un tráiler. Datos de contacto (se ocultan mientras `CONFIG` esté vacío).
- **Formulario** (nombre, empresa, teléfono, interés, superficie, zona, energía…): al enviar arma un mensaje y
  abre **WhatsApp**. Hoy **no envía** porque falta `CONFIG.whatsapp` en `script.js`.

### Pie
- Logo blanco, frase, enlaces. Escena final (`fx/salida.js`): al llegar, la cámara sale sola de la M (1.6 s) y
  queda la palabra IMAX con la nave dentro; luego se dibuja una línea de naves y pasa un camión.

## 3. Videos e imágenes (inventario)

| Archivo | Qué es | Origen |
|---|---|---|
| `media/hero-loop{,-4k,-m}.mp4` | Nave de noche en bucle (portada y pie hasta 2026-10-17; ya no se usa) | Kling 3.0 4K, 2026-10-06 |
| `img/portada-parque{,-m}.webp` | Su parque al atardecer con luces (pie; portada hasta 2026-11-30) | GPT Image 2.5 Sunburst max + outpaint, Higgsfield, 2026-10-18 |
| `img/portada-{pc,celular}-real-5.webp` | Parque clase A al atardecer (portada desde 2026-11-30) | GPT Image 2.6 Sunburst 4K, Higgsfield, 2026-11-30 |
| `media/despiece{,-4k,-m}.mp4` | De polvo a nave, 5.4 s | Kling 3.0 4K (2 tomas unidas) |
| `media/obra{,-4k,-m}.mp4` | Obra de noche, 5 s | Kling 3.0 4K (2 tomas unidas) |
| `media/parque{,-4k,-m}.mp4` | Dron sobre el parque, 5 s | Kling 3.0 4K, 2026-10-07 |
| `media/polvo-mate.webp`, `cielo-mate.webp`, `cielo-mascara.png` | Recortes para efectos de «De polvo a nave» | Calculados del video |
| `img/*-poster.webp`, `img/nave.webp` | Imagen que se ve mientras carga cada video | Primer/último cuadro |
| `img/andenes, oficinas, obra, interior .webp` | Fotos de las tarjetas de servicios | Generadas (IA) |
| `img/tiempo-terreno/estructura.webp` | Comparador del proceso | Generadas (IA) |
| `img/etapas/1-6.webp` | Cuadros de etapas (para opciones) | Del video |
| `img/simbolo*.svg`, `img/simbolo-512.png`, `img/icono*`, `logo-oficial/` | Logo oficial y derivados | Dibujado en líneas; todos salen de `tools/logo.mjs` |
| `img/logo*.webp`, `logo-icono.png`, `favicon-*`, `og.jpg` | Logo anterior; solo lo usan las vistas previas viejas | De `docs/fuentes/logo-original.png` |

Tres tamaños de cada video: `-4k` (3840 px) solo si la ventana tiene ≥2600 px reales (`innerWidth × devicePixelRatio`,
p. ej. laptop retina a pantalla completa), normal (2560 px) en computadora y `-m` (~1280 px) en celular
(≤860 px). Lo decide `FX.videoSrc()` en `fx/core.js`; el atributo `data-src-4k` se lee con `getAttribute`.

Todo lo visual actual es **generado por IA** y va rotulado «Imagen ilustrativa». Los originales en alta (PNG
2752 px, videos maestros 4K) están en la Mac de Max en `scrollcraft/builds/imax/out/` y `out/4k/` (no en GitHub,
~530 MB).

## 4. Cómo se hacen las opciones (flujo con Max)

1. Max dice qué sección quiere cambiar.
2. Se crea `opciones/secciones/<seccion>/index.html` copiando `opciones/secciones/polvo/index.html`: muestra la
   misma sección 2–3 veces, cada una en un recuadro (`<iframe>`) con `?v=<clave>-<letra>&solo=<id-de-seccion>`,
   título A/B/C, una frase de qué hace y botón Repetir. `?solo=` oculta todo lo demás del sitio (script en el `<head>` de `index.html`).
3. Las variantes viven en `fx/variantes.js` + `fx/variantes.css`, activadas por `<html data-v-<clave>="b">`
   (el `?v=` se convierte en ese atributo en el `<head>`). Sin `?v=` el sitio no cambia.
4. Se prueba en 1440×900 y 390×844 (`tools/solo.mjs` cambiando la URL), se publica y se le manda el enlace con
   una línea por opción.
5. Cuando elige, se pasa la opción al HTML/CSS/`fx/auto.js` definitivos, se borra su código de `variantes.*`
   y su página de opciones, se prueba y se publica.

Páginas de opciones que siguen en línea: `/opciones/` (las 3 direcciones de diseño iniciales: Concreto, Plano, Hora
dorada), `/opciones/servicios/` (entradas A/B/C), `/opciones/servicios/hover/` y `/resalte/` (efectos de cursor),
`/opciones/secciones/polvo/` (De polvo a nave A/B/C; se eligió A), `/opciones/landing/` (tres páginas completas A/B/C, sin elegir),
`/opciones/portada-particulas/` (la portada en partículas con flujo A/B; se eligió B), `/opciones/portada-final/` (la portada final a partir de la B; estuvo publicada hasta el 23-dic), `/opciones/portada-cerca/` (la nave en esquina, más grande y con el pasto igual atrás que adelante; se eligió la A, que es la escena de la publicada), `/opciones/portada-entrada-2/` (esa escena con la entrada en puntos blancos y la nave realista; fue la portada del 23 al 24-dic), `/opciones/portada-nave/` (la nave en puntos o en grabado, 1/2; no fueron), `/opciones/portada-marino/` (la nave en partículas azul marino, 1/2; **la 1 es la portada publicada**), `/opciones/portada-natural/` (la A gustó y de ella salen las anteriores: la nave realista, sin avenida, con cielo azul, nubes y pasto grabados con partículas finas), `/opciones/portada-azul/` (la nave a color sobre fondo de color, con el cielo grabado, A/B/C; pidió algo real), `/opciones/portada-grabado/` (la D corregida: le gustó, pero la pidió sin grabado en la nave), `/opciones/portada-dibujo/` (eligió la D: el dibujo «Trazo fino» a color; A «Blanco y marino», B «Azul acero», C «Piedra y grafito», D «Grabado con líneas»), `/opciones/portada-color/` (fondos de color, solo en la Mac, sin publicar), `/opciones/portada-institucional-2/` (la portada institucional con luz real; las partículas solo la construyen; A «La sede» y B «La fachada»; base de la versión a color), `/opciones/portada-institucional/` (la portada sin flujo de partículas y más institucional, A/B/C, por elegir), `/opciones/logo/` (el logo más fino, solo el símbolo, A/B; no se eligieron), `/opciones/logo-2/` (C/D/E, con la construcción del logo original; se eligió la E con los dos lados sólidos, **publicada**), `/opciones/tipografia/` (tipografía A/B/C; nunca eligió), `/opciones/tipografia-2/` (tipografía limpia e institucional, A/B/C, **por elegir**), `/opciones/que-hacemos/` («Qué hacemos» en partículas A/B; se eligió A, **publicada**), `/opciones/portada-acomodo/` (acomodos y azul; se eligió A con azul 2), `/opciones/portada-parque/` (el parque en partículas A/B; se eligió A), `/opciones/portada-real/` (portada real, la rechazó), `/opciones/portada-puntos/` (portada en puntos A/B, la rechazó), `/opciones/portada-viva/` (portada viva A/B, la pasó por alto) y `/opciones/portada-historia/` (prueba con recorrido; se guarda
por sus encuadres). `/vista/` redirige al sitio.

## 5. Herramientas en la Mac de Max

- `ffmpeg`/`ffprobe` en `/Users/max/.local/bin/` (no hay ImageMagick ni PIL; Python 3 sí).
- Google Chrome en `/Applications/Google Chrome.app` (lo usan los scripts de `tools/`).
- Simuladores de iPhone (Xcode): para probar Safari real `xcrun simctl boot <udid>` y `xcrun simctl openurl <udid> <url>`.
- **Higgsfield** (generación de video/imagen): Max tiene plan Ultra con créditos en la cuenta con la que entra en
  **su Chrome** (no en las conexiones MCP del agente, que apuntan a otra cuenta sin créditos). Se generó usando la
  extensión «Claude in Chrome» en `higgsfield.ai/es/ai/video?model=kling3_0`. Max autoriza cada gasto.
- GoDaddy (DNS) bloquea navegadores automatizados; los cambios de DNS los tiene que hacer Max o con su Chrome.

## 6. Archivos que ya no existen (para no buscarlos)

`fx/relevo.*`, `fx/pasos.*`, `fx/riel.*` (efectos de scroll), `fx/lamina.*` (ficha técnica),
`fx/anochece.*` (parque que anochecía), `vista/auto.js` (se movió a `fx/auto.js`).
