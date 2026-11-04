# Bitácora de decisiones — IMAX

Qué pidió Max, qué se hizo y qué rechazó, en orden. Sirve para no repetir propuestas ya descartadas.
Las citas entre comillas son palabras de Max.

## 2026-10-03 — Arranque
- Landing inicial publicada en `grupoimax.mx` (GitHub Pages + dominio de GoDaddy, redirección a HTTPS).
- Rechazó un rediseño con fotos pero sin movimiento: «no hay animaciones, ni videos, ni nada de motion». Su
  referencia de calidad es **motionsites.ai** (es miembro de pago): video de fondo, tipografía grande, movimiento.
- Pidió la nave «desconstruida que se construye». Rechazó una nave 3D (Three.js): «lo buscaba con imagen real».
  Rechazó un video donde solo flotaba el techo: «me refiero absolutamente a toda la bodega. Que se vea de cero, de polvo».
  → Video fotorrealista: terreno vacío → polvo → nave entera en piezas → nave armada.
- Pidió: «no quiero que me estés dando instrucciones, necesito que tú estés haciendo las tareas».
- Pidió respuestas breves, decir el siguiente paso y «todo velo apuntando en md».

## 2026-10-04 — Dirección visual y portada
- Versión oscura (azul marino/ámbar): «No me gusta todo oscuro… Dame opciones». Se hicieron 3 direcciones claras
  (`/opciones/`: A Concreto, B Plano, C Hora dorada). Primero eligió C, luego **«opción A mejor»** → **Concreto**.
- Portada: no quiere mucho texto al inicio; quiere **IMAX grande con la nave dentro de las letras** y luego la nave
  completa con la frase. Altura de portada: eligió la corta («abarca demasiado» la larga; el tamaño de letra estaba bien).
- Bajo IMAX: «Inmobiliaria, desarrolladora y constructora de naves y parques industriales.»
- Quitar el indicador «Desliza».
- Logo i-MAX aplicado a barra, pie (blanco), favicon, imagen para compartir y datos estructurados.
- Celular: «se ve rara la transición» → se adaptó; luego «se va muy rápido… se traba» → varios intentos (pasos con
  snap, retrasos) que **rechazó**; pidió que fuera «como el sitio web».
- **Cambio de rumbo clave**: «Prefiero que ya no tenga el efecto de scroll… que tenga un efecto en automático al
  aparecer, de muy poco tiempo». Vista previa en `/vista/`, la aprobó («pásala al sitio») → **sitio sin scroll**.
- «haz las animaciones más rápidas» → todo se acortó (portada ~2.5 s, tarjetas ~0.4 s).
- Servicios: ya no carrusel; las 4 tarjetas a la vista. De 3 entradas eligió **A (caen y rebotan)**. De 6 efectos
  de cursor no le gustó ninguno («solo algo que la destaque»); de 6 sobrios eligió **«la 2 con la 1»** = se eleva +
  marco amarillo.
- Pidió revisar **sección por sección, no todas de golpe**, y ver **solo la sección** que va a elegir → páginas de
  opciones de una sola sección (`?solo=`).

## 2026-10-05 / 06 — Videos 4K
- «se ve con bastante mala calidad» → regenerar en 4K con Higgsfield. Comparados: Kling 3.0 4K (60 créditos/10 s),
  Seedance 2.0 4K (220), Seedance 2.5 (solo 1080p). Se eligió **Kling 3.0 en modo 4K**.
- Los créditos de Max estaban en la cuenta de su Chrome (no en la conectada al agente). Max: «hazlo tú adelante»
  → 5 tomas generadas desde su Chrome (204 créditos), publicadas en 3 tamaños.
- «se ve como cortado en cámara lenta… se traba»: se reproducía al 2.6×. Solución: archivos ya acelerados a 30 fps
  reproducidos a 1×. Max: «mucho mejor».
- De polvo a nave: se queda la **opción A** (el video como está).

## 2026-10-06 / 07 — Contenido técnico fuera
- Ficha técnica: **quitada** («son cuestiones muy técnicas… va a variar cada bodega y cada parque»).
- Después: «sí, quita esa sección porque cada bodega es diferente» → fuera también la franja de cifras, las medidas
  sobre la nave, las especificaciones de las etiquetas y las cifras de parque y preguntas.
- Volvió a pedir: «Quiero que sea siempre breve y conciso, apúntalo».

## 2026-10-07 — Parque y proceso
- Parque: «tiene que ser video, no con efecto de scroll down, un par de segundos» → video 4K de dron (30 créditos)
  que corre solo + 5 tarjetas.
- Proceso: «dale opciones al proceso, con video» → eligió **C** (video con título y 5 tarjetas debajo; se conserva
  el comparador de tres tiempos al terminar el video).

## 2026-10-10 / 11 — Preguntas y material real
- Preguntas frecuentes: eligió **B** (tarjetas que caen, 2 columnas).
- Va a pasar **fotos y videos reales** de naves y parques de IMAX → carpeta `material-real/`.
- Pidió dejar todo documentado para continuar en **Codex** → `AGENTS.md` + `docs/`.

## Rechazado (no volver a proponer)
- Efectos ligados al scroll de cualquier tipo (pin, scrub, parallax, snap por pasos).
- Sitio todo oscuro.
- Modelos 3D o ilustración en lugar de imagen/video fotorrealista.
- Carruseles que se deslizan de lado.
- Efectos de cursor complejos (inclinación 3D, cortina con panel, cursor personalizado, plano técnico, foco que apaga a las demás, expansión).
- Ficha técnica y cualquier cifra técnica fija.
- Respuestas largas, tablas, listas de lo ya hecho.

## 2026-10-16 — Revisión del material real
- Se revisó la carpeta `IMAX/`: videos promocionales con letreros encima; pocos tramos limpios. Se le pidió a Max
  los originales sin letreros y confirmar el WhatsApp de la lona (33 1467 1188). Detalle en `PENDIENTES.md`.
- Max confirmó el WhatsApp 33 1467 1188 → puesto en el sitio. Se armó la vista previa con las dos tomas reales
  limpias (portada: nave blanca desde dron; proceso: obra con revolvedora).
- Contacto: se prepararon 3 opciones (A como está, B directo con WhatsApp y tarjetas de interés, C igual con el
  video real de la nave). Esperando su elección.
- Max avisó que el material real está en la carpeta `Material/` (es la misma que `IMAX/`, renombrada). Revisión
  segundo a segundo: se encontró un minuto limpio de dron sobre su parque en `MAX.mp4` → opción Parque B en la
  vista previa de tomas reales. Detalle de todas las tomas útiles en `PENDIENTES.md`.
- Higgsfield con material real: se hizo «tu obra se termina» con final generado por IA desde el dron → **no le
  gustó** («la tomas desde arriba»). Pidió analizar todo el material y usar una foto real en obra y otra real
  terminada. Se le propusieron 3 parejas a nivel de piso (A estructura→interior, B obra de frente→fachada,
  C colado→foto de su bodega).
- Tampoco le encantaron las parejas a nivel de piso: «olvidemos el antes y después y usemos el material».
  Se le propusieron 5 usos directos de sus tomas reales (portada, servicios, parque, proceso y una sección nueva
  «Nuestras obras»).
- Después: «olvídalo, mejor solo usaremos nuestro material real para una sola sección en la que aparecerán
  nuestros trabajos». Se armó «Nuestros trabajos» con 3 opciones (A video a lo ancho, B muro de videos,
  C pantalla y tarjetas). Se borraron los videos de antes/después generados con IA.
- «Olvida mejor ahorita nuestro material, vamos repasando el sitio sección por sección». Material real en pausa
  (la vista previa de Nuestros trabajos sigue en línea). Se empezó por la portada.
- Portada: «así no son las naves industriales reales». Nueva regla: las imágenes generadas deben parecerse a sus
  naves reales (lámina blanca, techo de dientes de sierra, fachada de block o ladrillo, cortinas blancas, escala
  mexicana), no a centros de distribución de EE. UU. Se le mandaron 3 imágenes para elegir antes de animar.
- Preguntó con qué se hacían las propuestas (Higgsfield, GPT Image 2.5) y pidió mejor **naves y parques reales**.
  Se le mostraron 6 videos reales de naves en México de Pexels (uso libre) para la portada.
- «Olvídalo mejor, la recreamos en Higgsfield». Se recreó la portada con Kling 3.0 4K en 3 versiones con naves como
  las de México (bodega de block, hilera de naves, nave blanca con andenes) y se le mandó un video con las 4.
- «Dame opciones de naves industriales» → 6 tipos de nave de México para la portada (imágenes, antes de animar).
- Max: «¿no es mejor, con esas referencias, recrear una mejor imagen frontal de todas las bodegas?». Se recreó su
  hilera de bodegas terminada, de frente, con sus tomas reales como referencia (día, atardecer y noche).
- «Podemos utilizar Higgsfield para esta recreación, no Seedance. Queremos imágenes» → se compararon 4 modelos de
  imagen de Higgsfield con la hilera de su parque de noche (Nano Banana Pro, Nano Banana 2.1, Soul Cinema, FLUX 3).
- Regla nueva: **no modificar las bodegas terminadas** al recrear; usar las tomas desde arriba como referencia y
  cambiar solo la cámara (media altura, panorama con todas las bodegas, sin perder su altura ni estructura).
- Portada: eligió **su parque recreado de frente a media altura** (imagen fija, sin video). Se amplió a los lados y
  arriba/abajo para que en computadora se vea la hilera completa. En vista previa como opción B.
- Portada definida: **su parque recreado de frente, más bajo, con atardecer encendido y luces** (Nano Banana Pro en
  Higgsfield, ampliado a los lados). «Sobre esa imagen trabajaremos la portada.»
- «Así está bien, pásala al sitio» → portada y pie con su parque al atardecer, publicados. Siguiente en el repaso:
  Servicios.
- Título de la portada: «Una sola empresa responde por el terreno, el proyecto, la obra y el inmueble.» → **«Naves
  industriales para rentar, comprar o construir.»** (eligió la 2 de 6 propuestas). Quiere títulos breves y concisos.
- Menú de arriba ilegible sobre el cielo de la portada → ahora va en blanco (con logo blanco y sombra suave) mientras
  se ve la foto; al bajar vuelve a la barra clara.
- Portada final: comparó Nano Banana Pro contra **GPT Image 2.5 Sunburst en calidad máxima** y se quedó con la de GPT,
  cielo encendido con luces, a media altura y sin cambiar la estructura de las bodegas. Publicada.
- «La toma a más baja altura, sin modificar bodegas y cielo» → GPT Image 2.5 Sunburst max a ~4 m (la 2 de 3). Publicada
  en portada y pie; en computadora se amplió solo hacia arriba y abajo (mismo cielo, más calle) para que se vea la
  hilera completa. Se descartó un outpaint que cambiaba el color del cielo.
- Max pidió la imagen de referencia y el prompt completo de la toma baja para generarla él → `Material/prompt-portada-baja/`.
- Max generó él mismo la toma baja con ese prompt y dijo «listo, usa esta». Se amplió a 4K sin cambiarla, en
  computadora se le agregó cielo y calle para que quepa la hilera completa, y en el pie se acercó para que las letras
  muestren las naves. Publicada en portada y pie.
- Pidió el texto de la portada en el cielo para que no tape las bodegas → 3 opciones (izquierda, centrado, título arriba y botones abajo).
- Texto de la portada: eligió la **B, centrado en el cielo** (título y botones). Las bodegas quedan libres. Publicada.
- Pidió opciones de la portada solo para celular → A como está, B toda la hilera (imagen vertical), C botones abajo al alcance del pulgar.
- Celular: eligió la B (imagen vertical con toda la hilera) y pidió el texto abajo, sobre la calle → 3 opciones (centrado, a la izquierda con botones 2×2, título bajo las naves).
- Celular: Max dijo «continuar» → se aplicó la C (imagen vertical con toda la hilera, título justo bajo las naves y botones al pie sobre la calle). Publicada.
- Max mandó su imagen vertical para celular (hilera en perspectiva) y pidió opciones con vista previa → ampliada a 4K sin cambiarla; A todo abajo, B título arriba y botones abajo, C título a la derecha y botones abajo.
- Celular: eligió la C con su imagen (título arriba a la derecha, botones abajo). Pidió máxima calidad: portada en 4K completo en celular y computadora. Publicada.
- Portada: Max pidió quitar los cuatro botones y la etiqueta «Imagen ilustrativa». Queda solo el título. Publicado.
- Pidió un efecto de entrada del cielo, las naves y el texto → 3 opciones con vista previa (dentro de IMAX; las naves se levantan; todo cae), con la foto separada en capas.

- Max quiere que las naves se vean construirse desde cero con Seedance 2.5 → prompts para ChatGPT de 4 etapas (terreno, cimientos, acero, muros) en `docs/prompts-construccion.md`.

- Max hizo con ChatGPT las 4 etapas de obra en vertical (terreno, cimientos, acero, muros; `Material/obra-celular/`). Subidas a Higgsfield (`7a0c586b…`, `f40168c5…`, `dcf280c4…`, `19f99fdf…`) y time-lapse Seedance 2.5 omni 8 s 1080p 9:16 sin audio hacia la portada de celular (`a0f915a5…`): job `ce2f95cf…` (128 créditos).
- Max: no generar video sin su autorización (son muchos créditos) → regla en AGENTS y memoria. Pidió opciones de portada con el video de la obra → A dentro de IMAX, B pantalla completa, C con etapas (solo celular).
- Video de obra: eligió B (pantalla completa); pidió que la nave terminada se vea una sola vez → 3 transiciones cortando el video antes del final.

- Max autorizó (192 créditos) rehacer el time-lapse con el prompt reforzado y por tiempos, 12 s.
- Portada en celular: eligió la obra a pantalla completa con fundido suave; el título desde el segundo 2 para que todo termine en el 4. Publicado.

- Max notó pérdida de calidad en el video de obra → `media/obra-m.mp4` recodificado casi sin pérdida (crf 13, veryslow, ~12 Mbps, 6.2 MB) desde el original 1080p de Seedance; cartel en calidad 92.

- Video de obra ampliado a **4K** (ByteDance en Higgsfield, `4a505d1d…`, 3.2 créditos, autorizado): `media/obra-m.mp4` = 2160×3840 30 fps, crf 17 (11.7 MB). Original en `Material/obra-celular/obra-4k-original.mp4`.

- Simulador de iPhone: la portada se quedaba ~5 s en blanco porque Safari no precarga el video; ahora se espera solo el cartel (`fx/obra.js`).

- Pidió las portadas finales con cielo azul normal (Nano Banana Pro 4K, 4 créditos c/u): celular `07f39761…` (3072×5504), computadora `a519f78c…` (5056×3392) en `Material/fotos-elegidas/portada-*-cielo-azul-4k.png`; comparación `docs/repaso/1-portada-cielo-azul.jpg`. Naves iguales; el piso sigue mojado con reflejos de luces. No están en el sitio.
- Versión computadora cielo azul con árboles detrás (Nano Banana Pro 4K, `cb3f645d…`, 4 créditos): `Material/fotos-elegidas/portada-pc-cielo-azul-arboles-4k.png`.
- Rampas (celular cielo azul): estacionamiento y cajón de discapacitados a nivel; solo andenes de tráiler a desnivel hacia abajo. NB Pro `32cb461a…` casi no cambió; GPT Sunburst max `0c501f12…` (2160×3840) sí dejó el cajón a nivel. `Material/fotos-elegidas/rampas-*-4k.png`, comparación `docs/repaso/rampas-comparacion.jpg`.
- Max: las recreaciones no mantienen la estructura real de las bodegas; pidió las referencias reales para partir de ahí → `Material/referencias-reales/` (calle del parque, hilera desde el dron, 4 tomas desde arriba).
- Max mandó 14 fotos reales a nivel de suelo (`Material/referencias-suelo/suelo-01…14.jpg`): andenes techados y hundidos bajo la nave, franja de block gris, tubo rojo, estacionamiento y cajón azul a nivel de calle. Con 5 de ellas (`b6b54b20…`, `cd8b9bb5…`, `f74e69f3…`, `5d7a3477…`, `293db90f…`): NB Pro `76de6222…` (sigue con rampas inclinadas) y GPT Sunburst max `dd852462…` (2160×3840, fiel a las reales, piso a nivel). `docs/repaso/real-suelo-comparacion.jpg`.

## 2026-10-20
- Prompt que funcionó (GPT Sunburst max, `dd852462…`): base = portada celular cielo azul `07f39761…` + 5 fotos reales a nivel de suelo; «Recreate the first image (same camera, low street-level perspective…) but make the buildings and the ground exactly like the real warehouses in the other five photos: two-story units, white corrugated upper walls, salmon-pink brick with gray block band at the bottom, black windows, thin white columns, red pipe; deep covered loading bays recessed under the building; flat ground: street, parking and blue accessible spaces at street level, no ramps; only truck bays ramp slightly DOWN; real photograph, daylight, dry pavement…».

## 2026-10-31
- Max: «continuar». Vista previa de la portada de celular de día (GPT Sunburst max fiel a las reales) junto a la actual:
  `/opciones/secciones/portada-dia/` (A como está, B de día). En B va como foto fija, sin el video de obra (termina al
  atardecer y no empataría). Higgsfield desconectado en esta sesión: falta que Max inicie sesión para hacer la de computadora.
- Portada celular: eligió **B, de día**, pero rehecha con Nano Banana Pro en máxima calidad, sin carros y con tráilers.
  Esperando que inicie sesión en Higgsfield.
- Rehecha con Nano Banana Pro 4K (desde su Chrome en higgsfield.ai, 8 créditos): sin carros y un tráiler en el andén de
  cada bodega; 2 versiones (B cuatro tráilers, C tres más grandes) en `/opciones/secciones/portada-dia/`.
- Eligió la **2** (C, tres tráilers grandes) → publicada en la portada de celular como foto fija; se quitó el video de
  obra en celular. Computadora sigue con la hilera al atardecer hasta hacer su versión de día.
- «Sí, hazla» (computadora igual): primer intento cambió el encuadre; segundo, solo con la base y la de celular, salió
  bien. Vista previa en computadora: B más fiel a sus bodegas (menos cielo), C toda la hilera con mucho cielo.

## 2026-11-03
- Max pidió ver las opciones de portada **para computadora y celular juntas**. Página nueva
  `/opciones/secciones/portada-dos/`: cada opción muestra las dos pantallas a escala, una al lado de la otra
  (computadora 1440×900 y celular 390×844 en marcos escalados). Computadora A/B/C (como está, fiel, toda la hilera) y
  celular 1/2 (la publicada con tres tráilers grandes y la otra toma del mismo intento, `?v=cel-b`,
  `img/portada-celular-dia-b.webp`). Sin créditos nuevos. Hoja: `docs/repaso/portada-dos-comparacion.jpg`.
- Max pidió nuevas propuestas de portada con las rampas corregidas (Nano Banana Pro y GPT Image 2.5 Sunburst) y luego
  precisó: **mejor sobre las fotos del atardecer** (computadora y celular), solo arreglando las rampas. Lo que estaba mal:
  plataformas elevadas con rampas inclinadas de borde amarillo y el cajón azul en pendiente; en las bodegas reales el piso
  es plano a nivel de calle y los andenes de tráiler van techados y hundidos bajo la nave. Referencias: la foto del
  atardecer como base + `suelo-01/04/08/13/14`. Resultado: **Nano Banana Pro 4K (8 + 8 créditos) casi no cambió nada**
  (en celular hundió los andenes pero dejó las rampas); **GPT Image 2.5 Sunburst máximo (30 + 30 créditos) sí corrigió**
  piso y andenes en las dos. Originales en `Material/fotos-elegidas/atardecer-rampas-{nb,gpt}-{pc,cel}-{1,2}-4k.png`.
  Vista previa `/opciones/secciones/portada-rampas/` (computadora A/B/C con `?v=atpc-b|c`, celular 1/2/3 con
  `?v=atcel-b|c`; `img/portada-pc-atardecer-b|c.webp` 3504×2336, `img/portada-celular-atardecer-b|c.webp` 2304×4096).
  Hoja: `docs/repaso/atardecer-rampas-comparacion.jpg`. Total del día: 76 créditos.
- Max rechazó las cuatro de las rampas: «no tienen coherencia los espacios de los cajones de estacionamiento, ni el
  espacio de entrada de los tráilers, debes ser preciso en eso», y pidió «un atardecer más bonito, no tan pronunciado a
  nube gris». Diagnóstico sobre las imágenes: cajones pintados frente a los andenes (incluidos los azules), anchos
  desiguales, andenes de distinto tamaño, bultos sueltos; cielo tapizado de nube gris. Se escribió un pedido exacto
  (`Material/prompt-portada-rampas/`): un solo andén por nave, todos iguales, con el frente libre y dos líneas amarillas
  guía; cajones iguales, perpendiculares a la fachada y solo entre andenes; dos azules junto a las puertas de personal;
  piso plano a nivel de calle; cielo dorado-rosa con pocas nubes altas. Se le dijo el costo (60 créditos) y autorizó
  («Sí, dale»). GPT Image 2.5 Sunburst máximo 4K, 2 + 2 imágenes: las cuatro salieron coherentes. Originales
  `Material/fotos-elegidas/atardecer-v2-gpt-{pc,cel}-{1,2}-4k.png`; reemplazan a las rechazadas en los mismos archivos
  `img/portada-pc-atardecer-b|c.webp` y `img/portada-celular-atardecer-b|c.webp` y en la misma vista previa
  `/opciones/secciones/portada-rampas/`. Hoja: `docs/repaso/atardecer-dorado-comparacion.jpg`. Total del día: 136 créditos.
