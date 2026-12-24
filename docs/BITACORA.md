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
- Efectos ligados al scroll de cualquier tipo (pin, scrub, parallax, snap por pasos). *Desde el 2026-12-21 la portada es la excepción: Max pidió ahí una scroll story.*
- Sitio todo oscuro.
- Modelos 3D o ilustración en lugar de imagen/video fotorrealista. *Excepción desde el 2026-12-21: la portada, en 3D estilizado como su video de muestra.*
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

## 2026-11-20

Max pidió usar Sunburst 2.6 para la portada. Higgsfield identifica el modelo como `gpt_image_2_6`. Cotización para una toma frontal 3:2 de computadora y otra en perspectiva 9:16 de celular, ambas en 4K y calidad máxima: 12 créditos cada una. Hay dos cuentas conectadas y queda pendiente elegir con cuál generar las vistas previas.

Max eligió Gmail y autorizó 24 créditos. Se solicitaron las dos tomas usando `img/portada-pc-atardecer-c.webp` y `img/portada-celular-atardecer-c.webp` como referencias de encuadre, y el fotograma real `img/trabajos/calle.webp` como referencia de las fachadas. El servicio devolvió `Requires basic plan or higher` para las dos solicitudes y confirmó cero trabajos enviados. La cuenta Gmail tiene plan gratuito y saldo de 25.5 créditos. Gasto de este intento: cero.

Max compartió una captura de Sunburst 2.6 desde Chrome. La cuenta activa en esa pestaña es Outlook (plan Ultra) y la interfaz muestra 12 créditos por una imagen 4K en calidad máxima. Las dos portadas siguen pendientes de autorización para usar esa cuenta.

## 2026-11-28

Max: «continuar proyecto». Ahora la cuenta Ultra (1,269 créditos) aparece conectada directamente en esta sesión, sin pasar por Chrome. La cuenta gratuita tiene 6.5 créditos. Cotización con Sunburst 2.6 (`gpt_image_2_6`), 4K y calidad máxima: 12 créditos por la toma de computadora (3:2) y 12 por la de celular (9:16), 24 en total. Las referencias siguen en `img/portada-pc-atardecer-c.webp`, `img/portada-celular-atardecer-c.webp` e `img/trabajos/calle.webp`. La carpeta `Material/` ya no está dentro del proyecto. Queda pendiente que Max autorice los 24 créditos.

Max cambió de idea: prefiere hacer **una imagen desde cero**, un parque industrial donde se vean muchas bodegas, con Sunburst 2.6 en calidad máxima y 4K. Propuesta: vista de dron al atardecer con hileras paralelas de naves estilo IMAX. En computadora irá de frente con el cielo arriba, y en celular por la calle interna, con las naves a los dos lados. Como referencia se usan los fotogramas reales `img/trabajos/parque|calle|obra-dron.webp`. Los textos del pedido están en `docs/prompts/portada-desde-cero.md`. Costo: 12 créditos por imagen. Está pendiente su «sí».

Max pidió ver las fotos reales en las que se basaba la portada. La carpeta `Material/` ya no estaba en la Mac. Las 5 que se usaron como referencia se recuperaron de su cuenta Ultra de Higgsfield, donde se habían subido, y se guardaron otra vez en `Material/referencias-suelo/suelo-01|04|08|13|14.jpg`. Las otras 9 de las 14 originales no están en la Mac ni en Higgsfield.

Max aclaró que no eran esas: quería las fotos en las que se basó el **diseño** de la portada, que son las tomas reales de su parque desde el dron. Se recuperaron de su cuenta Ultra de Higgsfield (subidas entre el 16 y el 20 de octubre) y se guardaron en `Material/referencias-reales/`: `1-calle-del-parque`, `2-hilera-desde-dron`, `3|4|5-desde-arriba`, `6|7-desde-arriba-avenida` y `8-dos-hileras` (`.jpg`). Ids en Higgsfield: `46685b87`, `2444c583`, `5d080df0`, `fae9b557`, `fdd66ff9`, `4cc11bdc`, `d92087de` y `c0ee9f40`. Para la portada nueva desde cero conviene usar estas como guía en vez de los fotogramas de `img/trabajos/`.

Max pidió **fotos reales de internet de naves en EE. UU., en máxima calidad, para la portada** (cambia la regla anterior de no usar centros de distribución de EE. UU.). Se buscó en Unsplash, con licencia gratuita para uso comercial y sin atribución obligatoria. Pexels no tuvo nada útil. Finalistas en `docs/repaso/portada-fotos-eeuu.jpg`:
- A–D, EE. UU., Greenville, Carolina del Sur, de Alex Reynolds (@asreynolds), 5479×3650. Ids de Unsplash: A `ymAAiv3E56s`, B `qj1BYDZTtR0`, C `bvoEeBN50_o` y D `vnoTOzZxPdY`. Son naves viejas de ladrillo y techo blanco con cielo brumoso.
- E–G, Canadá, Ottawa, de Point3D Commercial Imaging (@3dottawa), 5464×3640. Ids: E `iXjNSkqFI5I`, F `x9EW0twM_Ko` y G con imagen `photo-1669003152237-7bd1ac4c13f3`. Son centros de distribución modernos con cielo azul y árboles de otoño.
Se descartó la del parque nevado al atardecer, de LEDC, porque la nieve no cuadra con México. Falta que Max elija. Al aplicarla, bajarla desde el botón oficial de Unsplash. Pendiente: decidir si lleva la etiqueta «Imagen ilustrativa», porque no son naves de IMAX.

Max: «se tienen que ver mucho más cerca las bodegas». Se buscaron tomas cercanas en Unsplash (perfil de Point3D, fachadas, andenes y centros de distribución) y en Pexels (resultados genéricos, casi todos de Europa). En los bancos gratuitos casi no hay tomas cercanas y de buena calidad de naves de EE. UU. Hoja `docs/repaso/portada-fotos-cerca.jpg`:
1 y 2. Mismo centro de distribución de Ottawa, más de cerca (5464×3640; imágenes `photo-1669003152272-c97a577284ad` y `photo-1669003152226-b37b58281b84`). Casi no tienen cielo y en la entrada se ve un letrero de la marca.
3 y 4. Recortes de E y F (3000×2000, por debajo de 4K).
5. Fachada moderna (5760×3840).
6. Andén chico (5000×4000).
Alternativas: banco de pago (iStock, Getty o Adobe Stock; tendría que comprarla Max) o generarla con Sunburst usando una foto real como base.

## 2026-11-30

Max mandó **dos fotos reales de su hilera de naves** (de día, cielo azul): una vertical y una horizontal. Se guardaron en `material-real/portada/real-vertical.jpg` (960×1280) y `real-horizontal.jpg` (1280×960) y se subieron a su cuenta Ultra de Higgsfield (vertical `6a33ad9e`, horizontal `77934605`; sin costo). Pidió mejorarlas con Sunburst 2.6, en 4K y calidad máxima, para usarlas de portada y avanzar **paso a paso**:
- Quitar todos los carros y poner solo tráilers **completos** (tracto y caja), uno en cada cochera, metidos hasta la cortina.
- Vertical: que a la derecha ya no se vea el edificio gris de al lado, sino puras bodegas de corrido.
- Horizontal: la toma se ve muy de abajo; subir la cámara a media altura.
- Más cinematográficas, sin perder lo real. Se mantiene la regla 10: no se rediseñan las naves, solo cambian la cámara, la luz, el cielo y lo que hay en la calle.
Prompts en `docs/prompts/portada-fotos-reales.md`. Se propone mantener el cielo azul con sol cálido de tarde. Formato: la vertical en 9:16 para celular y la horizontal en 3:2 para computadora, con cielo arriba para el título. Cotización: 12 créditos cada una (vertical `quote:LCym3Ujq7U7282Si3_uWEA`, horizontal `quote:yMzCqLNXwAMeUdPiOf0guA`). Paso 1, la vertical, queda pendiente del «sí» de Max.

Max autorizó la vertical («Sí, genérala»). Se generó con Sunburst 2.6 en 4K y calidad máxima: 12 créditos, trabajo `32848cf6-9b3f-4bed-98d0-95ec39a104bd`, resultado de 2160×3840. Original en `material-real/portada/vertical-sunburst-1.png`; para el sitio, `img/portada-celular-real-1.webp`. Las naves quedaron fieles: aleros curvos, lámina blanca, block rosa, tubo rojo y columnas blancas. Ya no hay carros ni el edificio gris, y la hilera sigue de corrido hasta el horizonte. Hay un tracto con caja blanca metido en cada cochera, con el frente hacia la calle. Cielo azul y sol cálido. Se agregó la variante de vista previa `?v=rcel-1` para el celular (y `?v=rpc-1` para la de computadora, que sigue pendiente) en `fx/variantes.js`. Comparación en `docs/repaso/portada-real-vertical.jpg`: real, mejorada y en el celular. Para las capturas se instaló `tools/node_modules` (playwright-core).

Max pidió hacerla ahora con **Flux 3 en máxima calidad**. En Higgsfield el modelo es `flux_3_image` (FLUX 3 Image, de Black Forest Labs). No tiene ajuste de calidad; lo máximo es la resolución `4k`, y acepta hasta 10 imágenes de referencia. Cotización de la vertical con el mismo prompt, en 9:16 y 4K: **19 créditos** (`quote:d-1P2xfcgsHQMcAX6XY8Iw`). Pendiente su «sí».

Max autorizó los 19 créditos. Se generó la vertical con **Flux 3** (`flux_3_image`, 4K), con el mismo prompt y la misma foto: trabajo `9635156f-8cdb-4f20-841e-424ddf823034`, resultado de 3072×5456, guardado en `material-real/portada/vertical-flux3-1.png`. Comparación en `docs/repaso/portada-vertical-sunburst-vs-flux.jpg` y detalle en `docs/repaso/portada-vertical-detalle-trailers.jpg`.
- A favor de Flux 3: más resolución, nave más cerca y textura del block muy real.
- En contra: los tráilers salen mal (cajas sueltas junto al tracto, con la puerta trasera hacia la calle), la hilera termina pronto y a la derecha sigue viéndose otro edificio café.
- Sunburst sí cumplió todo: tracto y caja metidos en cada cochera, la hilera hasta el horizonte y sin otros edificios.
Recomendación: quedarse con Sunburst. Gasto acumulado hoy: 31 créditos (12 + 19).

Max: le gustó más el **realismo de Flux 3**, pero los tráilers deben ser realistas («está muy raro que se vea metida la caja y que por el otro lado se vea el frente del camión»). Propuesta: editar la misma imagen de Flux 3 para conservar todo lo que le gustó y corregir solo los tráilers (tracto y caja en línea, la caja metida de reversa hasta la cortina y el frente del tracto hacia la calle) y el edificio café de la derecha. La de Sunburst se usa como guía de cómo van los tráilers. Prompt en `docs/prompts/portada-fotos-reales.md` (paso 1b). Cotización: 19 créditos. Pendiente su «sí».

Max: no basta con quitar el frente del camión, porque en unas cocheras el tracto queda frente a la caja y en otras no. Pidió una corrección a fondo con Flux 3 en máxima calidad. Antes se cotizaron alternativas más baratas para editar: Seedream 5.5 en 4K a 2.5 créditos, Nano Banana Pro en 4K a 4, Flux 3 en 2K a 3 y Flux Kontext a 1.5. Se generó la corrección con Flux 3 en 4K (19 créditos, trabajo `c6b29748-fc91-4e51-a5ae-5ae79ffba511`, guardada en `material-real/portada/vertical-flux3-2.png`). **Resultado fallido:** Flux devolvió casi la misma imagen, con los mismos tráilers mal (caja suelta con la puerta hacia la calle, junto al tracto) y el edificio café a la derecha. Al editar su propia imagen, Flux conserva demasiado. Gasto acumulado hoy: 50 créditos (12 + 19 + 19).
Siguiente propuesta: invertir el método. Partir de la de Sunburst, que ya tiene bien los tráilers y la hilera, y pedirle a Flux 3 que solo la vuelva fotorrealista con el aspecto de su propia toma (19 créditos). Pendiente su «sí».

Max decidió: **se queda la vertical de Sunburst** (`img/portada-celular-real-1.webp`). «Ya no más Flux 3. Hizo gastar demasiado.» No volver a proponer Flux 3. Siguiente paso: la horizontal con Sunburst 2.6, en 4K y calidad máxima (12 créditos, `quote:yMzCqLNXwAMeUdPiOf0guA`), pendiente de su «sí».

Max autorizó la horizontal. Se generó con Sunburst 2.6 en 4K y calidad máxima: 12 créditos, trabajo `4b3b9fa3-afc1-469a-b592-6bb619f670be`, resultado de 3504×2336. Original en `material-real/portada/horizontal-sunburst-1.png`; para el sitio, `img/portada-pc-real-1.webp`. Cámara a media altura y de frente, la hilera alargada a los dos lados, sin carros y con un tracto con su caja metido en cada cochera. Arriba queda cielo azul para el título. Se ve con `?v=rpc-1`. Comparación: `docs/repaso/portada-real-horizontal.jpg` (real, mejorada y en la computadora). Gasto total hoy: 62 créditos.

Max explicó cómo son las cocheras: **donde va el camión debe haber una rampa hacia abajo**, para que el piso de la caja quede al ras del piso de la bodega y la gente entre caminando. En las fotos nuevas falta. Propuesta: editar las dos imágenes de Sunburst y cambiar solo las cocheras. Cada una lleva una rampa de concreto que baja hacia la cortina (unos 1.2 m de profundidad), con muretes a los lados pintados de amarillo y un barandal; la caja queda abajo, al nivel del piso interior, y las banquetas y puertas de personal siguen a nivel de calle. Cotización: 12 créditos cada una (horizontal `quote:SRMuzGJmJURbztifHW1Dew`, vertical `quote:eRAT3PjRKrQ_o6k5vJs9Kg`). Pendiente su «sí».

Max autorizó la rampa **solo en la horizontal**. Se generó con Sunburst 2.6 en 4K y calidad máxima (12 créditos, trabajo `97d73916-41aa-437f-a8c2-d2711460f4ce`). Original en `material-real/portada/horizontal-sunburst-2-rampa.png`; para el sitio, `img/portada-pc-real-2.webp` (`?v=rpc-2`). Cada cochera tiene una rampa de concreto que baja hasta la cortina, con muretes amarillos y barandal, y la caja llega al nivel del piso interior. Todo lo demás quedó igual. Hoja: `docs/repaso/portada-horizontal-rampa.jpg`. Gasto total hoy: 74 créditos.

Max pidió rehacer las dos imágenes sin camiones ni carros y luego lo canceló («mejor no»). No se gastó nada. Siguen listas la vertical (`img/portada-celular-real-1.webp`) y la horizontal con rampa (`img/portada-pc-real-2.webp`), todavía sin publicar.

Max cambió de idea otra vez: en vez de las fotos reales mejoradas, pidió **un parque industrial completo**, una opción horizontal y otra vertical, «impresionante», con Sunburst 2.6 en máxima calidad, ultra realista y coherente en entrada, naves y calles. Se generaron las dos en 4K y calidad máxima (12 créditos cada una, 24 en total): horizontal `715fbbdb-5a7a-4e77-bb4e-c496380e704a` (3504×2336) y vertical `f3490f51-25d1-4a05-92b2-1111b037d0b7` (2160×3840). Referencias: sus dos fotos reales, la horizontal con rampa y dos tomas reales de dron. Estructura del pedido en `docs/prompts/portada-parque-completo.md`.
Originales en `material-real/portada/parque-horizontal-1.png` y `parque-vertical-1.png`; para el sitio, `img/portada-pc-real-3.webp` (`?v=rpc-3`) e `img/portada-celular-real-3.webp` (`?v=rcel-3`). Hoja: `docs/repaso/portada-parque-completo.jpg`.
Resultado: vista de dron al atardecer por el bulevar central, dos hileras de naves como las de IMAX y más techos detrás, cocheras con rampa, tráilers bien metidos, caseta con plumas, barda y jardín. Detalles por corregir si Max quiere: en la caseta las dos flechas apuntan hacia adentro (una debería ser de salida) y en la vertical los postes de luz quedan dentro de los cajones. Gasto total hoy: 98 créditos.

Max: «pésimo, quería un parque industrial totalmente diferente a las referencias que subí». Para la portada ya no quiere naves como las de IMAX: esto cambia la regla 10 de AGENTS solo para la portada. Eligió el estilo **«Clase A moderno»**: naves enormes de concreto blanco y gris, muchos andenes, patios de maniobra y bulevar con camellón, al estilo del Bajío y de EE. UU. Autorizó 24 créditos. Se generaron **sin ninguna referencia**, solo con texto, en Sunburst 2.6 4K y calidad máxima: horizontal `6726f936-f4d8-472a-8452-47dbbf20e96b` (3504×2336) y vertical `7359bc85-43aa-47c9-821a-4eb69e1f5378` (2160×3840). Originales en `material-real/portada/clasea-horizontal-1.png` y `clasea-vertical-1.png`; para el sitio, `img/portada-pc-real-4.webp` (`?v=rpc-4`) e `img/portada-celular-real-4.webp` (`?v=rcel-4`). Hoja: `docs/repaso/portada-clase-a.jpg`.
Revisión de detalles:
- Bien: oficinas de vidrio, andenes parejos con sello y luz, rampas de acceso con barandal, caseta con un carril de entrada y uno de salida y flechas correctas, tráfico por la derecha, camellón con jacarandas, estanque y barda sin texto.
- **Error técnico:** en las dos, los tráilers están estacionados en paralelo a la fachada, frente a los andenes, en vez de metidos de reversa en perpendicular. Se puede corregir editando cada imagen (12 créditos cada una).
Gasto total hoy: 122 créditos.

Max: «Sí, corrígelos» (24 créditos). Se editó cada imagen clase A con Sunburst 2.6 4K, calidad máxima, usando la propia imagen como referencia y cambiando **solo los tráilers**: cada caja metida de reversa, en perpendicular a la fachada, con la parte trasera pegada al sello del andén, como dientes de peine, y más o menos la mitad de los andenes ocupados. Trabajos: horizontal `2bf058b4-ceeb-4469-a4bc-373add75b7bc` y vertical `47a654b7-ccf6-4594-b43d-b085e685970d`. Originales en `material-real/portada/clasea-horizontal-2.png` y `clasea-vertical-2.png`; para el sitio, `img/portada-pc-real-5.webp` (`?v=rpc-5`) e `img/portada-celular-real-5.webp` (`?v=rcel-5`). Hoja: `docs/repaso/portada-clase-a-corregida.jpg`.
Revisión de cerca: en las dos, cada tráiler toca su cortina, con las llantas traseras del lado del andén y las patas de apoyo hacia la calle; en la vertical, los dos tractocamiones a la derecha están enganchados y viendo a la calle. Lo demás quedó igual: caseta, flechas, bulevar y cielo. Gasto total hoy: 146 créditos.

Max: «sí, pero quiero que me des opciones extraordinarias con dinamismo, inmersivo, motion effects, entrada de texto, etc. Dame varias opciones». Se hicieron **cuatro entradas nuevas de la portada** con las imágenes clase A corregidas (`-real-5`), sin gastar créditos. Todas arrancan con IMAX grande y la frase de abajo, como fijó Max, corren solas al cargar (unos 3 s) y nada va ligado al scroll. El código está en `fx/portada-mov.js` y `.css` y solo se activa con `?v=mov-a|b|c|d`:
- **A. Cortina de andén:** las letras se abren; toda la placa se vuelve cortina metálica (con franja amarilla y negra) y sube de golpe. El título sube palabra por palabra con una raya amarilla, y después queda polvo dorado flotando en la luz del sol.
- **B. Estallido:** IMAX entra de golpe y las letras salen volando hacia las orillas; el parque rebota. El título cae letra por letra y rebota, como las tarjetas. Brillo del sol con destellos.
- **C. Se enciende el atardecer:** al principio el parque se ve apagado por las letras; luego sale la luz del sol y baña la placa, y la cámara cruza la M con un destello. El título se enfoca y lo recorre un brillo; quedan rayos de sol girando despacio.
- **D. Del plano a la nave:** dentro de IMAX se dibuja el plano en líneas blancas (`img/mov/plano-pc|cel.webp`, sacado de la foto con ffmpeg). Una línea amarilla lo escanea y lo vuelve foto, la placa se abre en dos y el título se escribe con un cursor amarillo.
- **E. Video real (propuesta):** tráilers circulando, la pluma de la caseta, luces y sol, hecho con Seedance 2.5 de 5 s en 1080p a partir de las imágenes corregidas. Costo cotizado: 80 créditos por pantalla, 160 por las dos (`quote:ghHqWZQ5dncwAiomSj3zmQ` para computadora y `quote:buocMuvahN5D40-IBgp4yQ` para celular). Pendiente su «sí».
Vista previa en `/opciones/secciones/portada-mov/`, con computadora y celular juntos. El video de las cuatro está en `docs/repaso/portada-movimiento.mp4`.
Al publicar (commit `5e4ee0f`, en `gh-pages`) se descubrió que **grupoimax.mx no resuelve**: los DNS de GoDaddy no tienen registro A ni `www`. Antes había un A a 185.199.108.153. GitHub Pages sí sirve la página nueva (probado forzando la IP). Se le avisa a Max; arreglarlo requiere entrar a GoDaddy (ver PENDIENTES).
Max: «Sí, arréglalo». Él entró a GoDaddy y desde su Chrome se agregaron cuatro registros A en `@` (185.199.108.153, .109, .110 y .111) y el CNAME `www` → `maxmarqueza.github.io`, con TTL de media hora. Al momento, los servidores de GoDaddy, Google (8.8.8.8) y Cloudflare (1.1.1.1) ya respondían bien, y `https://grupoimax.mx` y la página de opciones daban 200 con certificado válido. GitHub empezó a sacar el certificado nuevo que cubre `www`. Cuando esté, falta activar «Enforce HTTPS» (con permiso de Max).
GitHub sacó el certificado nuevo, que también cubre `www`. Con permiso de Max («sí, actívalo») se activó «Enforce HTTPS» en Settings → Pages. Se verificó: `http://grupoimax.mx` → 301 a `https://`, `www` (http y https) → 301 a `https://grupoimax.mx`, y la portada responde 200. GitHub marca «DNS check successful».
Max eligió la **A «Cortina de andén»**. Se pasó al sitio: `fx/portada.js` ahora lleva toda la entrada; se quitó la cámara que cruzaba la M (`fx/auto.js`) y la frase que se encendía con el avance (`fx/kinetic.js`), y los estilos de la portada ya no dependen de `--sc-p`. En `index.html`, la imagen y los dos preloads pasaron a `img/portada-*-real-5.webp`. Se borraron `fx/portada-mov.*`, `img/mov/` y `/opciones/secciones/portada-mov/`. Antes de entrar, el título queda escondido también sin opacidad, porque la sombra del texto se asomaba por la máscara. Revisado en 1440×900 y 390×844, con y sin «reducir movimiento»: no hay errores, el menú queda en blanco sobre la foto aunque se mueva el scroll, y la cortina, el título y la raya entran igual que en la vista previa. Se actualizaron AGENTS (regla 9) y PROYECTO. El pie todavía usa la imagen vieja del parque; queda para preguntarle a Max.
Max: «no, vamos pantalla por pantalla». No se toca el pie por ahora; se sigue en orden con la pantalla 2 (Servicios).

## 2026-12-20

Se retomó un trabajo que quedó a medias el 2026-11-30 por la noche y sin anotar: **tres páginas completas para elegir**, en `/opciones/landing/` (`a/`, `b/`, `c/`, cada una con su HTML, CSS y JS propios; no tocan el sitio publicado). Las tres llevan la portada «Cortina de andén» y todas las secciones rediseñadas con el mismo contenido, más una sección «Nuestras obras» con las tomas reales:
- **A. Película:** video en cada sección, que arranca solo al aparecer; pie con el parque dentro de IMAX.
- **B. Plano de obra:** retícula de plano, trazos que se dibujan sobre las fotos, franjas amarillas y negras, números de rotulación, «hoja de pedido» en contacto.
- **C. Revista gigante:** títulos enormes con subrayado amarillo y mosaicos de fotos y videos.
Revisadas completas en 1440×900 y 390×844: sin errores, sin imágenes rotas, sin desborde lateral y los videos corren. Se hicieron las miniaturas de la página de opciones (`opciones/landing/img/`). Publicada la vista previa. **Espera que Max elija A, B o C.**

## 2026-12-21

Max no eligió letra de las tres páginas completas y pidió otra cosa: «Me gustaría que la portada la hiciéramos con una scroll story. Para eso necesitamos GSAP + ScrollTrigger, three, framer motion, Paralax etc. […] podemos iniciar con la story con esta seccion de portada. Dale upgrade impresionante a las opciones de portada. Te adjunto video de muestra. QUiero que lo nuestro sea sobre un parque industrial y quuiero que sea sumamente increible». Y luego: «igual siguiendo el mismo formato y patron de fondo blanco con las reticulas de puntos», «haz algo impresionante».

El video de muestra es un sitio con escena 3D azul marino sobre blanco puro: la escena se queda fija y avanza con el scroll, los textos van arriba o a un lado y el fondo se desvanece a blanco.

Se hizo la **«Portada con recorrido»**, publicada solo como vista previa en `/opciones/portada-historia/` (no toca el sitio). Todo el parque es 3D hecho por código, sin gastar créditos:
1. IMAX formado con miles de esferas que salen de la retícula del piso; al bajar se dispersan.
2. Entrada por la caseta: tablero «Bienvenido», plumas que se levantan y un tráiler que entra.
3. **Renta:** el tráiler se acomoda de reversa en el andén, se abre la cortina y se recorre la nave por dentro.
4. **A la medida:** la nave se arma pieza por pieza con grúa (trazo, cimentación, estructura, muros, cubierta, andenes).
5. **Venta:** el lote se levanta con un pin de esferas amarillas.
6. **Parques:** la cámara sube y las azoteas forman la palabra IMAX; al pasar el cursor las naves se levantan y al hacer clic llevan a su capítulo.

Los textos son los mismos del sitio (nada inventado, sin cifras). Con «reducir movimiento», sin 3D o sin JavaScript, la portada sale fija con todos los textos. Revisado en 1440×900 y 390×844 (y otros seis tamaños), sin errores ni cuadros lentos, y en Safari del simulador de iPhone 16 Pro. **No se ha probado en un iPhone físico** (en Safari de computadora se probó el 2026-12-22). Espera el visto bueno de Max para ponerla como portada.

Trampas ya pagadas: el simulador de iPhone no compara sombras por hardware y todo el piso salía en sombra (la página se prueba a sí misma al cargar y, si falla, compara las sombras a mano); el viaje a un capítulo con el ScrollTo de GSAP no se movía en Safari de iPhone (se hace con un avance propio); GSAP descuadra lo que se centra con `translateX(-50%)` en Safari (se centra con márgenes).

## 2026-12-22

Max: «no puedo verlo» (la portada con recorrido). La página estaba en línea y abría bien en Chrome, en el motor de Safari de computadora y en el simulador de iPhone, así que **no se sabe todavía qué le falló a él**. Se hizo lo siguiente:
- Se le mandó el recorrido completo en video (42 s, grabado de la propia página, sin gastar créditos) y se le abrió la página en su Chrome.
- Los equipos sin 3D antes veían solo textos sobre blanco; ahora ven el recorrido en video.
- Aviso «Cargando el parque…» si tarda más de un segundo.
- En Safari de computadora las esferas salían con puntos negros en la orilla: corregido.
- Si la computadora estaba ocupada, la imagen bajaba de nitidez y ya no se recuperaba: ahora vuelve a subir.

Revisado otra vez en 1440×900 y 390×844, sin 3D, sin JavaScript, con «reducir movimiento» y en el motor de Safari de computadora: sin errores ni cuadros lentos.

Max, sobre la portada: «prefiero que no sea scroll story, pero mantener todos los efectos, el que sea interactivo y demas. QUiero que lo mejores a grado maximo. […] mantener solo un cuadro de enfoque sin la historia de scroll. Dame 2 opciones increbles, mejoradas y avanzadas. los demas enfoques y encuadres que ya tenemos por la prueba con la story scroll podremos utilizar esos otros enfoques y encuadres para otras secciones».

Se hizo la **«Portada viva»** en `/opciones/portada-viva/` (solo vista previa; no toca el sitio): una sola toma en 3D sobre blanco con retícula de puntos, sin nada ligado al scroll, en dos opciones una debajo de la otra:
- **A «Parque vivo»:** maqueta de un parque con I, M, A y X en los techos. Se construye sola al entrar; los techos se abren con el cursor o el dedo y dejan ver la operación.
- **B «Letras vivas»:** la palabra IMAX hecha de esferas que chocan, se deshacen y se rearman como tráiler, llave o nave en obra.

En las dos, «rentar», «comprar» y «construir» del título son los controles, y si nadie toca nada pasan solos. Mismos textos del sitio, sin cifras, sin gastar créditos. Luz, sombras de contacto y desenfoque nuevos. Revisadas en 1440×900, 390×844 y otros siete tamaños, al girar el celular, sin 3D, sin JavaScript, con «reducir movimiento», en el motor de Safari de computadora y en el simulador de iPhone 16 Pro: sin errores y a 60 cuadros por segundo sin cuadros lentos. Falta un iPhone físico. **Espera que Max elija A o B.** La prueba con recorrido se queda en línea y sus encuadres se reservan (ver `docs/PORTADA-3D.md`).

Segunda pasada el mismo día, viendo cada figura de cerca: en B, «IMAX» del tráiler ahora se lee (perlas blancas en relieve), la nave en obra tiene cortinas y franja parejas, firme completo y sin huecos, y el amarillo ya no se ve verdoso; en A, la señal de ubicación quedó limpia y los letreros de las naves, lisos. Imágenes fijas de respaldo rehechas con blanco puro.

Max mandó la captura de la portada que hizo para Nydo, su software de administración: «Quiero que observes cómo se ve mucho más limpio, profesional tecnológico avanzado y de software […] elijamos la mejor vista el mejor enfoque el mejor encuadre sin el efecto de story scroll pero quiero mantener los motion effects quiero que sea increíble quiero que se ve avanzado. Dame las dos mejores opciones.» No eligió letra de la «Portada viva»: esta propuesta la sustituye (aquella no se borra).

Se hizo la **«Portada en puntos»** en `/opciones/portada-puntos/` (solo vista previa; no toca el sitio): blanco, una sola tinta azul marino hecha de puntos, trazo fino como de plano, título a la izquierda y amarillo solo como acento. Un solo encuadre por opción, sin scroll:
- **A «La nave»:** una nave en su terreno, vista en diagonal desde arriba.
- **B «El parque»:** el parque completo desde el aire, con I, M, A y X en los techos.

En las dos: se construye sola al entrar, el techo se abre con el cursor o el dedo, un control del terreno a la obra terminada, los verbos del título como controles y avisos cortos que señalan la pieza de la que hablan (sin cifras ni datos de IMAX). Sin gastar créditos. Revisadas en 1440×900, 390×844 y otros tres tamaños, sin 3D, sin JavaScript, con «reducir movimiento», en el motor de Safari de computadora y en el simulador de iPhone 16 Pro: sin errores y a 60 cuadros por segundo (medido en Chrome). Falta un iPhone físico.

Max, sobre la «Portada en puntos»: «Se ve bastante genérico y cero profesional. Quiero que sea mucho más complejo, más elaborado, mucho más avanzado, con razón de ser. Quiero que sea interactivo y con motion effects, que se vea profesional.» Y después: «Quiero que genuinamente te esfuerces y me crees algo impresionante. Recuerda que es solamente una toma, una vista, pero tiene que ser interactiva con motion effects, tiene que ser increíble, compleja, avanzado, profesional y real.»

Se empezó de cero y se hizo la **«Portada real»** en `/opciones/portada-real/` (solo vista previa; no toca el sitio). Se dejó la ilustración: la nave se modeló pieza por pieza y se fotografió con luz real en la Mac de Max, **sin gastar créditos**. Es una sola toma y una sola propuesta, no dos opciones. Cada efecto explica algo del negocio:
- Al entrar se construye sola: plano, terreno, cimentación, estructura, muros y techo, operación.
- El techo se abre con el cursor o el dedo y se ve la operación por dentro; con clic se abre todo.
- «Rentar», «comprar» y «construir» del título muestran cada uno su parte; la línea de abajo deja recorrer la obra a mano; hay día y noche; los tráilers entran y salen de los andenes con rampa.

Mismos textos del sitio, sin cifras ni datos de IMAX. La nave sigue el estilo de las suyas (lámina blanca, dientes de sierra, ladrillo rosa, columnas blancas, rampas hacia abajo). Revisada en 1440×900, 390×844 y otros ocho tamaños, sin 3D, sin JavaScript, con «reducir movimiento», en el motor de Safari de computadora y en el simulador de iPhone 16 Pro: sin errores y a 60 cuadros por segundo (medido en Chrome). Falta un iPhone físico.

Max, con su captura de la «Portada en puntos» en pantalla: «¿Lo entendiste absolutamente nada de lo que buscaba, Buscaba un diseño solamente con las partículas azules, azul y blanco, de un parque industrial. Algo así como en la imagen que te estoy adjuntando. Pero quiero que se vea real el parque industrial con caseta y todo. Que lo hagas mucho más avanzado y elaborado. Y no quiero que sea una historia con scroll. Ni que sea tipo video. Simplemente que se mantenga la misma toma, el mismo enfoque. Pero que sea increíble, profesional e institucional. Mejóralo de forma significativa.»

O sea: la «Portada real» (foto) no era lo que buscaba. Le gusta el dibujo en partículas azules; lo que faltaba era un parque que se viera de verdad. Se hizo **«El parque en partículas»** en `/opciones/portada-parque/` (solo vista previa; no toca el sitio), **sin gastar créditos**. Solo azul y blanco, sin amarillo; una sola toma fija; sin barra de avance ni nada que parezca video:
- **El parque completo:** calle, acceso con caseta y plumas, muro con el logo y banderas, avenida con camellón, la nave con sus andenes en rampa, patio, estacionamiento, otras naves, una en obra con grúa, tanque elevado, bardas y árboles. Se modeló en metros y se iluminó con sol; cada partícula sabe su lugar y su tamaño sale de esa luz, por eso se ve real.
- **Siempre pasa algo:** autos y tráilers se registran en la caseta, suben las plumas, ceden el paso a la gente que cruza y entran de reversa al andén; se mueven banderas, árboles y sombras de nubes.
- **Responde:** el cursor deja una estela azul y abre el techo donde se pone; el clic o el toque manda una onda por todo el parque.
- **Los verbos del título son los controles:** rentar abre la nave y se ve el almacén; comprar marca el lote y aclara lo demás; construir termina la nave en obra. Los avisos solo nombran lo que se ve, sin cifras ni datos de IMAX.

Revisada en 1440×900, 390×844 y otros once tamaños, sin 3D, sin JavaScript, con «reducir movimiento», en el motor de Safari de computadora y tocándola en Safari del simulador de iPhone 16 Pro: sin errores y a 60 cuadros por segundo (medido en Chrome). El tráfico se probó en simulación (6 veces, 10 minutos cada una): no se atora ni se enciman los vehículos. Falta un iPhone físico.

Max, con la captura de la «Portada en puntos» A de referencia: «Prefiero que se aprecie una nave industrial grande, algo como esta referencia que te estoy adjuntando.»

Se cambió la toma en la misma página (`/opciones/portada-parque/`), sin gastar créditos: ya no es el parque de lejos, sino **una sola nave grande** a la derecha del título, vista en diagonal desde arriba. Lleva IMAX gigante en el costado, el logo sobre los andenes, oficinas de vidrio en la esquina, tráilers en rampas hacia abajo, patio, estacionamiento, muro con banderas y su caseta con plumas. El techo siempre está abierto en una parte, como en la referencia, y la abertura sigue al cursor. «Construir» muestra la misma nave en obra, con sus marcos de acero. No se puso la barra para arrastrar de la referencia, porque pidió que no pareciera video. La versión del parque completo quedó guardada en el historial (`586a906`).

Max: «se tiene que ver muy fino e institucional» y después «quiero 2 opciones mucho mejores, mas avanzadas, mas complejas, claro, limpio , muy fino y muy institucional».

Se dejaron **dos opciones** en la misma página (`/opciones/portada-parque/`, una debajo de la otra), sin gastar créditos. Las dos con la misma nave grande, solo partículas azules sobre blanco, una sola toma y los verbos del título como controles:
- **A «La nave en operación»:** la nave completa con su patio, estacionamiento, caseta y tráfico. El techo se abre **por módulos** y la abertura sigue al cursor o al dedo. Puntos más finos, menos árboles y autos, azules llenos y parejos en los letreros, sin nada que ensucie la fachada.
- **B «La nave por capas»:** la misma nave separada en cuatro capas que flotan: terreno, nave, estructura y cubierta. Al entrar se arma y se separa; al señalar una capa, esa se resalta y las demás se aclaran; con un clic o un toque se junta la nave. «Rentar» asienta la nave sobre su terreno, «comprar» la muestra completa y «construir» separa la obra. Los nombres de las capas van en texto con una línea fina, sin tarjetas.

Revisadas en 1440×900, 402×678 y otros tamaños (B también en tabletas y pantalla ancha), sin 3D, sin JavaScript, con «reducir movimiento», en el motor de Safari de computadora y en Safari del simulador de iPhone 16 Pro: sin errores y a 60 cuadros por segundo (medido en Chrome). Falta un iPhone físico.

Max: «Publica la opción A. Guarda y actualiza todo.» **«La nave en operación» quedó como portada de `grupoimax.mx`**, en lugar de la «Cortina de andén». El menú del sitio (con su submenú) va ahora al centro y en azul sobre la portada; en celular se ven «Cotizar» y el botón de menú. También se cambió la imagen que sale al compartir el enlace. Las demás secciones no cambiaron. Revisado el sitio completo en computadora y celular: sin errores y a 60 cuadros por segundo. Falta un iPhone físico.

Max, después de publicar esa portada: «mejorame sustancialmente la portada . Quiero que se vea sumamente fina, institucional , avanzada y profesional. Dame 2 opciones con vista previa». Y precisó: «Utiliza puntos reticulados para el fondo. Y quiero que tenga motion effects, pero no quiero que tenga ya interactividad con el usuario», «quiero que se vea con un fondo tipo como tipo gris Fino, para que no se vea completamente blanco. con sus respectivas puntos reticulados finos» (mandó de muestra la página de primero.com; su gris es `#f0f3f4`).

Sobre las demás secciones: «quiero que le delegues a más agentes el trabajar en cada sección de forma simultánea para terminar lo antes posible todo el sitio web», «lo que no quiero es que sea sección por sección», y «antes de lanzarlos nomás hay que replantear las reglas». **No se lanza ningún agente hasta que Max apruebe las reglas nuevas.**

Max pidió ver y revisar el prompt completo de los agentes antes de lanzarlos. Quedó en `docs/prompts/agentes-secciones.md`, con las reglas nuevas propuestas (sin aprobar): gris fino con puntos reticulados, azul marino y blanco, sin amarillo ni secciones oscuras; en cada sección, A con las fotos y videos actuales y B en puntos azules como la portada.

Después de leer el prompt completo, Max cambió de idea: «Mejor vamos sección por sección.» No se lanzan agentes. Primero se terminan las dos opciones de la portada; el prompt se guarda en `docs/prompts/agentes-secciones.md` como guía de estilo propuesta (sin aprobar).

Max pidió seguir con la sección que va después de la portada: «Quiero que mantenemos el mismo patrón y reglas. ¿Qué debe de ir en la siguiente sección que sugieres?» Se le propuso «Qué hacemos» (renta, venta, a la medida y parques) con dos opciones, A con fotos y B en puntos azules. Falta su visto bueno para hacer la vista previa.

**Portada en puntos reticulados: dos opciones listas** en `/opciones/portada-reticula/` (solo vista previa; no toca el sitio), sin gastar créditos. Las dos con fondo gris fino `#f0f3f4` y puntos reticulados parejos que se mueven despacio, solo azul marino y blanco, una sola toma y **sin interactividad**: todo corre solo y los verbos del título son texto normal. El piso y el patio van en el mismo gris; solo la nave queda casi blanca, porque Max insistió: «Las opciones deben de ser sobre un fondo gris muy fino. […] No quiero que sea completamente blanco.»
- **A «La nave en corte»:** la nave grande vista en diagonal desde arriba, a la derecha del título. El techo se abre solo por módulos y va recorriendo la nave; un tráiler sale del andén, pasa la caseta con plumas y otro entra; hay gente, autos y montacargas.
- **B «La fachada»:** la nave de frente, a la altura de la calle, a todo lo ancho, con oficinas de vidrio, tráileres y su reflejo en el patio; el cielo son nubes de puntos que pasan despacio. El texto va arriba.

Max preguntó qué tono de gris es y si le sugería otro igual de fino. Se le mandó la comparación de tres sobre la opción A: el actual `#f0f3f4`, gris perla `#eceff2` (la sugerencia: la nave resalta más) y gris cálido `#f2f2f0`. Mientras no elija otro, se queda el actual.

Revisadas en 1440×900, 402×678 y otros seis tamaños, sin 3D, sin JavaScript, con «reducir movimiento», en el motor de Safari de computadora y en Safari del simulador de iPhone 16 Pro: sin errores y a 60 cuadros por segundo (medido en Chrome). Falta un iPhone físico.

Max preguntó cómo se vería con el gris de primero.com (es el actual, `#f0f3f4`) y pidió «Ahora las quiero ver comparadas con los diferentes tonos que hay.» Se le mandó una imagen con A y B en los tres grises, y la vista previa tiene ahora un selector de gris (1 Primero, 2 Perla, 3 Cálido) que cambia el fondo de las dos al momento. Falta que elija letra y número.

**Max eligió la A con el gris 1** («La nave en corte», `#f0f3f4`, el de primero.com) y la quiere sin retícula en el fondo: «si prefiero el color a1 y lo voy a querer mejor sin puntos reticulados». El fondo quedó gris liso, solo con la sombra suave de la base; la nave sigue dibujada en puntos azules. Después pidió: «Quiero que el título tenga una tipografía muy fina e institucional». Se compararon nueve letras y se puso Hanken Grotesk muy delgada (peso 220; 260 en celular para que se lea). Solo cambió el título; menú y texto siguen en Archivo.

`/opciones/portada-reticula/` ahora abre directo la elegida, tal como quedaría. La comparación anterior (A y B con puntos y selector de gris) sigue en `?v=todas`, y la B sola en `?v=b`. Falta su visto bueno para pasarla al sitio.

Max pidió cuatro cambios sobre esa portada:
- «Quiero que sea un poquito más marino el azul. Dan opciones con vista previa.» → cuatro azules: el actual `#0a316c`, 1 `#0a2b5e`, 2 `#0b254f` y 3 `#0c1f42`.
- «También quiero la redimensión para versión celular, que se vea mucho más estético. Igual el acomodo en versión web puede estar mucho mejor […] El diseño en la portada dan opciones con vista previa.» → tres acomodos de la misma nave, cada uno con su propia cámara para celular (ya no es la versión grande encogida).
- «en la bodega quiero que venga únicamente el logo, que se vea fino el logo. No quiero que venga las letras.» → se quitaron las letras gigantes IMAX; queda el logo completo de i-MAX, uno por fachada, en blanco sobre un paño liso. Se redibujó en líneas para que se vea nítido (`historia/reticula/logo.svg`).
- «quiero que tenga algo de motion effects. No que sea interactivo con el usuario» → todo corre solo: al entrar, los muros suben y el techo se cierra por módulos hasta dejar una ventana que recorre la nave; pulsos finos van de la calle, por la caseta, a cada andén; las cortinas de los andenes 2 y 5 suben y bajan; y una onda recorre los puntos del patio, el techo y la fachada. Siguen el tráiler que entra y sale, las plumas, la gente, los autos y los montacargas.

**Vista previa: `/opciones/portada-acomodo/`**, con selector de azul (abre en el 2), sin gastar créditos: **A «Monumental»** (título centrado arriba y la nave al centro), **B «Diagonal»** (la nave arriba a la derecha y el título abajo a la izquierda; en celular, la nave arriba y el título abajo) y **C «Panorámica»** (la fachada de lado a lado con el patio al frente; en celular, acercamiento a la esquina). Revisada en nueve tamaños, de 402×678 a 1920×1080, con «reducir movimiento» y en el motor de Safari de computadora: sin errores y a 60 cuadros por segundo (medido en Chrome). Falta un iPhone físico y el respaldo sin 3D, que se hace para la elegida. **Falta que elija letra y número de azul.**

### Portada elegida, regla de colores y tipografía (22-dic, noche)

- **«Monumental con azul 2»** → la portada A «Monumental» en azul marino `#0b254f` pasó a `grupoimax.mx`, con sus imágenes de respaldo (sin 3D y sin JavaScript) y una nueva imagen al compartir el enlace. La anterior, «La nave en operación», queda en `/opciones/portada-parque/`.
- **Regla del sitio**, en palabras de Max: «utilizar fondo color gris #f0f3f4 en todas las secciones, utilizar unicamente color azul marino #0b254f para los diseños y textos. Crear secciones impactantes y sobre todo muy finas e institucionales en cuanto a su diseño . Cada seccion tiene que ser muy relevante coherente y razon de ser.» Sustituye el tema «Concreto» (amarillo de acento, Proceso y pie oscuros). Se aplicó de inmediato a todas las secciones actuales con `fx/marino.css`; las fotos y videos conservan sus colores hasta que se rehaga cada sección.
- «Y tiene que ver una transicion coordinada e impactante entre seccion y seccion» → cada sección nueva entra enlazada con la anterior. Sigue sin haber nada ligado al scroll: la transición corre sola al aparecer.
- «ahora falta definir tambien la tipografia. Se tiene que ver ultra fina e intitucional. Dame opciones» → vista previa `/opciones/tipografia/`, con la portada y los textos de una sección: **A** Hanken Grotesk, **B** Inter Tight, **C** Jost. **Falta que elija letra.** Mientras tanto, el sitio usa Hanken Grotesk.

### Portada en partículas y nuevo azul (22-dic, noche)

- Max mandó de muestra una esfera hecha de miles de partículas muy finas: «Quisiera que tuviera mucho más efecto de partículas, que se viera mucho más increíble y avanzado efecto de partículas, flujo de particulas. Y cambio de regla, sera con este azul las particulas mejor» (el de la muestra, «Marino imperial» `#0E1F66`).
- Mientras se hacía, cambió el azul: «prefier con Marino profundo (#0C2249) regla». Quedó como **único azul de todo el sitio** (textos, menú, botones, diseños y partículas), para no tener dos marinos casi iguales.
- **Vista previa `/opciones/portada-particulas/`**, sin gastar créditos, con el mismo encuadre, texto y fondo de «Monumental», sin interactividad: **A «De partículas a nave»** (una esfera como la de su muestra se deshace y forma la nave; cada tanto una onda la vuelve polvo por partes y la rearma; el polvo de las orillas se va con el aire y la carga corre en hilos de la calle a los andenes) y **B «La corriente»** (un flujo de partículas llega de la izquierda, forma la nave y la rodea sin parar). El techo que se abre también se deshace en partículas.
- Revisadas en 1440×900, 1920×1080, 820×1180, 402×678 y 844×390, con «reducir movimiento» y en el motor de Safari de computadora: sin errores y a 60 cuadros por segundo (medido en Chrome). Falta un iPhone físico. **Falta que elija letra.**
- Max las abrió y dijo «no se ve nignun efecto ni nada»: el efecto fuerte corría una sola vez, al abrir, y después el movimiento era demasiado discreto. Ahora es un **ciclo continuo de unos 14 segundos**: la nave se forma, queda armada unos 7 segundos (con una onda de polvo que la recorre), se deshace en partículas y se vuelve a formar. En A pasa por la esfera; en B se la lleva la corriente y la trae otra vez. También hay más polvo suelto, corrientes más rápidas y grano más fino en pantallas medianas. Con «reducir movimiento» queda armada y quieta.

### Portada final, a partir de la B (22-dic, noche)

- Max eligió la **B «La corriente»**: «quieor la B , nomas mejora y perfeccion todo, incluido el quitar las letras i-max, dejar solo logo. Y tambien el movimiento del trariler perfeccionalo. Que se vea mucho mas avanzado y perfecto todo, manteniendolo muy fino». Luego: «movimiento real del trailer, igual revisar que se vea real y coherente todo» y «dame una ultima opcion considerante todo lo anterior y que aparte se vea mucho mas fino/elegante».
- **Vista previa `/opciones/portada-final/`** (una sola opción, sin créditos). Qué cambió:
  - Solo el símbolo en la nave y en las cajas; sin las letras «i-MAX». El menú conserva el logo completo.
  - Tráiler con maniobra real, calculada como un camión de verdad (el tractor dirige y la caja lo sigue): entra por la caseta, abre en el patio, da reversa y baja la rampa hasta el andén; otro termina de descargar y sale. Las llantas de adelante giran, la caja se inclina en la rampa, las plumas y las cortinas abren a tiempo.
  - Partículas más pequeñas y repartidas parejas, como un grabado; líneas limpias, corriente suave y menos polvo.
  - La corriente arma la nave en el orden en que se construye (piso, racks, muros, oficinas y techo), la recorre una onda y a los 27 segundos se la lleva para volver a formarla.
  - Se midió que nada choque: entre tráileres, postes, autos y gente. Se movió a una persona que caminaba dentro de una rampa.
- Revisada en 1440×900, 1920×1080, 1180×720, 777×900, 820×1180, 402×678 y 844×390, con «reducir movimiento» y en el motor de Safari de computadora: sin errores y a 60 cuadros por segundo durante un ciclo completo (medido en Chrome). Falta un iPhone físico. 
- **Publicada como portada** ese mismo día (Max: «Publícala»). En `index.html`, `#inicio` usa `historia/portada.js`; imágenes fijas nuevas para quien no tenga 3D (`historia/reticula/portada*.webp`) y para compartir el enlace (`img/og-portada.jpg`), ya sin las letras. La «Monumental» en puntos reticulados se conserva en `/opciones/portada-acomodo/`.

### Logo más fino: opciones A y B (22-dic, noche)

- Max: «dame opciones de el logo con vista mucha mas fina/elegante con el azul marino profundo (#0C2249) . Que se vea mas institucional. Y quita las letras. SOlo el logo. Dame 2 opciones».
- **Vista previa `/opciones/logo/`** (sin créditos, dibujado en líneas sobre un hexágono exacto; conserva el hexágono y la «i» del logo actual, en un solo color): **A «Un solo trazo»**, una línea continua dibuja el hexágono y la «i»; **B «Columnas»**, contorno muy delgado y la «i» como dos columnas firmes.
- Cada una trae tres cortes (grande, menú y pequeño): al achicarse, el trazo engorda un poco para que se siga viendo parejo. Se muestran en la portada, en la nave, en blanco y en tamaño pequeño.
- El logo del sitio no se ha cambiado; falta que Max elija letra.
- Max no eligió ni A ni B: «dame mejores opciones, manteniendo la escencia del logo». **Vista previa `/opciones/logo-2/`** con C, D y E, ahora sí con la construcción del original (el listón que rodea el hexágono, dobla abajo y sube como «i», con los remates inclinados que abrazan el punto): **C «El mismo, refinado»** (trazo a la mitad y proporciones exactas), **D «Tres líneas»** (el listón en tres líneas finas) y **E «Luz y sombra»** (un lado sólido y otro en líneas; conserva el volumen del original). En D y E, el corte de menú usa dos líneas y el pequeño se simplifica para que se lea.
- **Elegido (22-dic, noche):** sobre la E, Max pidió «me gusta asi pero completo, lo de la derecha no. Todo como la parte izquierda»: el listón sólido y del mismo grueso en los dos lados. **Puesto en todo el sitio:** menú, pie, muros de la nave, tráileres, ícono de la pestaña y del celular, e imagen para compartir. Archivos nuevos: `img/simbolo.svg`, `img/simbolo-blanco.svg`, `img/icono.svg`, `img/icono-32/64/180.png`, `img/simbolo-512.png` e `historia/reticula/simbolo.*`. El logo anterior (`img/logo*.webp`, `img/favicon-*.png`) se conserva: lo usan las vistas previas viejas.
- **Logo oficial:** Max lo confirmó: «quiero que sea el logo oficial». Paquete en `logo-oficial/`: azul y blanco en SVG y PNG sin fondo, azul en PDF, y dos imágenes cuadradas para foto de perfil.

### «Qué hacemos» en partículas: opciones A y B (22-dic, noche)

- Max: «Sí, prepáralas». **Vista previa `/opciones/que-hacemos/`** (sin créditos, mismos textos del sitio): **A «Los cuatro a la vez»** (renta, venta, a la medida y parques, cada uno con su maqueta en movimiento; por turnos uno se deshace y se vuelve a armar) y **B «Uno que se transforma»** (una maqueta grande; las mismas partículas pasan de una opción a la siguiente; al señalar una de la lista, va a ella).
- Cada maqueta explica su opción: renta, nave con tráileres en maniobra; venta, nave propia con su lindero y un lote con la nave por hacer en línea punteada; a la medida, obra con grúa montando una armadura; parques, cinco naves con calles, caseta y tránsito.
- **Transición:** una corriente sale del pie de la portada, da la vuelta y arma las maquetas. Corre sola al aparecer, no con el scroll. Cada opción tiene el botón «Verla después de la portada» (`?sitio=a`, `?sitio=b`).
- Revisada en 1440×900, 390×844 y 402×678, con «reducir movimiento», sin 3D y en el motor de Safari de computadora: sin errores y a 60 cuadros por segundo (en dos de las mediciones con la portada arriba hubo tirones sueltos; al repetirlas, no). Falta un iPhone físico. **Falta que elija letra.**
- Max: «no se ve nada». Su Chrome corre con la aceleración gráfica apagada (`--use-gl=disabled`), así que nada en 3D se dibuja ahí (probable causa también de otros «no puedo ver»). Ahora, sin aceleración, se ven **las mismas maquetas en video** (`historia/servicios/*.mp4`, grabadas con `tools/graba-servicios.mjs`). La portada en ese caso muestra su imagen fija.
- **Elegida y publicada la A «Los cuatro a la vez»** (Max: «A»). En `index.html`, `#servicios`; sustituye las tarjetas con foto que caían. Sin JavaScript se ven imágenes fijas (`historia/servicios/a*.webp`).

### Portada sin flujo de partículas y más institucional: opciones A, B y C (23-dic)

- Max, con «La corriente» ya publicada: «prefieor sin el flujo de particulas, y la quiero mas institucional aun. Dame oppciones con estos upgrades». La portada publicada no se toca hasta que elija.
- **Vista previa `/opciones/portada-institucional/`** (sin créditos, sin interactividad, mismos textos):
  - **A «La nave en su patio»**: la misma nave azul marino, sola y en limpio; el techo se abre por módulos y deja ver el interior.
  - **B «De frente»**: fachada simétrica con pórtico de columnas blancas, el símbolo al centro, plaza y dos casetas; el techo se abre desde el centro.
  - **C «Trazo fino»**: la nave blanca dibujada en línea, casi sin tinta.
- Ya no hay corriente, polvo ni partículas sueltas: la nave se levanta desde su planta en unos 3 segundos y después todo lo que se mueve es la operación (tráileres que llegan y salen con maniobra real, cortinas, techo, gente, autos). El piso y los muros claros quedan lisos, sin puntos. Se quitaron los árboles.
- En B cambia el edificio (pórtico, plaza y casetas son propuesta de diseño, no una nave real de IMAX).
- Revisada en 1440×900, 1920×1080, 820×1180, 402×678 y 390×844, con «reducir movimiento», sin aceleración gráfica (se ve en video) y en el motor de Safari de computadora: sin errores y a 60 cuadros por segundo. Falta un iPhone físico. **Falta que Max elija letra.**
- Max no eligió ninguna: «se tiene que ver mucho mas institucional el diseño! se puede mejorar bastante, que el flujo de las particulas se nomas para "construir"».

### Portada institucional con luz real: opciones A y B (23-dic)

- **Regla nueva (Max, 2026-12-23):** las partículas fluyen **solo para construir la nave**; ya construida, no queda ninguna.
- **Vista previa `/opciones/portada-institucional-2/`** (sin créditos: modelada e iluminada en Blender en la Mac; sin interactividad; mismos textos):
  - **A «La sede»**: nave blanca grande en perspectiva, con oficinas de cristal, losa sobre columnas delgadas y espejo de agua.
  - **B «La fachada»**: de frente y simétrica, pórtico de columnas con el símbolo al centro, eje con espejo de agua y árboles.
- Se dejó el acabado de puntos: ahora es imagen lisa con luz y sombras reales en una sola tinta (azul marino, gris de la página y blanco).
- **Secuencia:** en unos 5 segundos las partículas llegan en hilos ordenados, levantan primero la estructura (columnas, armaduras, racks) y luego muros, techo, cristal y árboles. Después trabaja el patio: tráileres con maniobra real, gente caminando, banderas y agua. A los 76 segundos se funde y vuelve a construirse.
- El edificio (oficinas, pórtico, plaza, árboles) es propuesta de diseño, no una nave real de IMAX.
- Revisada en 1440×900, 1920×1080, 820×1180, 402×678 y 390×844, con «reducir movimiento», sin aceleración gráfica (se ve en video) y en el motor de Safari de computadora: sin errores y a 60 cuadros por segundo, también mientras se construye. Falta un iPhone físico.

### Portada a color: opciones A, B y C (23-dic)

- Antes de enseñarle las dos naves en una sola tinta, Max pidió: «quisiera ahora que me des opciones en donde el fondo es con color o colores, donde se vea súper institucional todo. Que tenga un fondo con colores finos, que se vea elegante, y también donde la nave industrial sea con colores». Y enseguida: «Quiero que los colores se vean más masculinos, más profesionales y súper institucional».
- **Regla de color para la portada (Max, 2026-12-23):** colores masculinos, profesionales e institucionales. Se descartaron las primeras paletas (cielo, rosa cantera, salvia y atardecer rosado): nada rosado ni pastel.
- **Vista previa `/opciones/portada-color/`** (sin créditos, sin interactividad, mismos textos; partículas solo para construir):
  - **A «Acero»**: fondo azul acero que aclara hacia abajo; nave blanca con azul marino (la sede).
  - **B «Grafito»**: fondo grafito a gris piedra, título blanco; nave grafito y azul marino con pórtico blanco (la fachada).
  - **C «Marino»**: fondo azul marino profundo a azul acero, título blanco; nave blanca con la luz interior encendida (la sede al anochecer).
- La vista previa en una sola tinta (`/opciones/portada-institucional-2/`) queda como base; no se le ha enseñado.
- **Grabado (Max, 2026-12-23):** «Puede ser incluso añadiendo efecto de grabado que se vea sumamente profesional, institucional. Tiene que ser increíble y llamativo y muy elegante». Se sumó a las tres opciones: líneas finas, como de billete, que siguen cada superficie de la nave, los tráileres y las sombras, y engruesan donde hay sombra; atrás, un tejido de líneas onduladas (guilloché) que se mueve muy lento, y cada tanto un brillo recorre las líneas.
- La primera prueba del grabado salió gruesa y dentada; quedó con línea más fina, sin cambiar el tono de la imagen y con el logo limpio.
- El color aplica solo a la portada en vista previa. La regla del sitio (gris `#f0f3f4` y marino) sigue igual en las demás secciones hasta que Max elija.

### Portada: el dibujo «Trazo fino» a color, opciones A, B, C y D (23-dic)

- Antes de enseñarle las de fondo de color (quedaron sin publicar), Max mandó una captura de la **opción C «Trazo fino»** de `/opciones/portada-institucional/`: «quiero esta opción, pero con el dibujo a color, el fondo del mismo color que se ve. Y que las particulas vayan formando todo el dibujo. Todo muy institucional y tambien quiero que tanga efecto de grabado (en inglés engraving o line halftone, semitono de líneas). Dame buenas opciones. Y que solamente una de las opciones tenga este efecto de grabado. nomás para comparar.»
- **Vista previa `/opciones/portada-dibujo/`** (sin créditos, sin interactividad). Misma nave, misma toma, fondo `#f0f3f4`:
  - **A «Blanco y marino»** · **B «Azul acero»** (franja marino con el símbolo en blanco) · **C «Piedra y grafito»** · **D «Grabado con líneas»** (los colores de la A en semitono de líneas; es la única grabada).
- Las partículas llegan en renglones finos y forman todo: piso, muros, vidrio, techo, autos y tráileres. Ya formado, nada flota. Cada 36 s el dibujo se deshace y se vuelve a formar.
- En celular la nave baja un poco para llenar mejor la pantalla.
- **Max eligió la D «Grabado con líneas», con reparo (23-dic):** «esta pero no veo que se forme con particulas ni el efecto de grabado». La formación duraba 4 s y ocurría una vez, mientras bajaba a la cuarta opción; las líneas, finas, horizontales y parejas, parecían lámina.
- **Corregida en `/opciones/portada-grabado/`** (sola, en la primera pantalla): líneas en diagonal, más separadas, que engruesan en la sombra, se cruzan en lo más oscuro y dejan limpio el tablero del logo; un brillo recorre la nave y las adelgaza a su paso. Las partículas llenan la pantalla desde el primer instante, forman el dibujo en 7 s y caen justo sobre las líneas; se repite cada 24 s.
- **Max, al ver la corregida (23-dic):** «Ok, me gustó, pero lo quiero mejor sin el efecto de grabado. Quiero que me des vista previa con el fondo de colores elegantes e institucionales. Por ejemplo, un azul que se vea elegante. Y en el cielo sí me gustaría que tuviera el efecto de grabado. Revisa, por ejemplo, la portada de primero.com para que veas cómo se ve profesional y complejo.»
- **Qué tiene primero.com:** un azul pleno, nubes hechas de líneas finas onduladas, un paisaje con luz de verdad debajo y el título blanco encima.
- **Respuesta: `/opciones/portada-azul/`**, tres fondos con la misma nave: **A «Azul institucional»**, **B «Marino profundo»** (con el interior encendido) y **C «Azul acero con luz dorada»**. La nave va lisa, a color, con lámina, paneles, sol y sombra; el grabado va solo en el cielo, en nubes con volumen que un buril va grabando de izquierda a derecha. Las partículas, ahora blancas, forman toda la nave.
- La cámara bajó: la nave se recorta contra una sierra y una arboleda. El paisaje es genérico, no representa una ubicación de IMAX.
- **Max, al ver los fondos azules (23-dic):** «No, pero que el fondo se vea, o sea, real. […] el piso […] tiene que ver color piso el cielo de color azul cielo […] se tienen que ver las nubes […] Quiero que me crees una opción increíble e institucional.» Con primero.com de referencia pidió «que sea mucho más compleja y avanzada la bodega también. Se puede añadir jardín […] que no tape la vía de los carros o camiones».
- **Conforme fue viendo avances precisó:** «hay demasiado relieve de terreno alzado detrás de toda la bodega. Quiero que se aprecie mucho más el cielo»; «quiero que se vea hiperreal, súper real todo»; «que solamente tengan las nubes el efecto de grabado […] El cielo no. El pasto me gustaría que tenga el mismo efecto que el de primero.com»; «Checa el tipo de azul del cielo de primero.com. Checa el degradado en las nubes, se ve más fino. Quiero que se vea extremadamente fino y extremadamente institucional»; «En el pasto quiero la misma textura. Y en las nubes igual, que se vea fino»; «Quisiera que el lavado [grabado] esté hecho con partículas muy finas».
- **Respuesta: `/opciones/portada-natural/`.** Cielo azul intenso y parejo; nubes con volumen hechas de puntitos en renglones finos que se pierden hacia abajo; pasto peinado en surcos que siguen el relieve, verde oscuro abajo y dorado en la loma, con una hilera de partículas en cada cresta. Todo lo demás con luz y materiales de verdad.
- **La nave creció:** edificio de oficinas de vidrio de dos niveles con terraza, techo de dientes de sierra, torre de almacén alto, andenes con rampa, caseta con cubierta, espejo de agua, plaza, tanque y arbolado. El jardín queda fuera de la calle, el acceso y el patio. El horizonte es casi plano.
- **Max, al ver un avance con la calle al frente (23-dic):** «No quiero que se vea la avenida le quita mucha vista y amplitud a todo. Mejora sustancial con todo lo que te dije y quiero las 2 mejores opciones».
- **Quedan dos opciones en la misma página, sin avenida.** Al frente solo hay lomas de pasto peinado, con la cresta dorada. **A «Vista en esquina»**: la sede de vidrio, el espejo de agua y la nave hacia el fondo. **B «Vista de frente, panorámica»**: toda la fachada de andenes, de la sede a la torre.
- **Los tráileres siguen teniendo por dónde llegar:** entran y salen por atrás de la nave, rodean la torre, pasan despacio la caseta y se acomodan de reversa. Las llantas giran lo que avanzan.
- Las partículas construyen la nave sobre el terreno vacío; ya construida, trabaja el patio, las sombras de las nubes cruzan el pasto y el viento lo mueve. Se repite cada 31 s.
- **Max, al ver las dos (23-dic):** «Me gusta mucho la opción 1, solamente que la parte de atrás de la nave industrial el pasto no tiene el mismo efecto y detalle que el que está enfrente de la bodega, y quiero que sean iguales, que se vean finos. Y me gustaría que me des opciones arreglando esta observación, pero que también se vea un poco más de cerca la nave industrial, se ve muy retirada. Pero es importante que se siga viendo algo del pasto […] Dame opciones mejordando todo esto, quiero que sean magnificas las opciones».
- **Respuesta: `/opciones/portada-cerca/`**, tres vistas de la misma esquina con la nave más grande: **A «Más cerca»**, **B «Más cerca, a ras del pasto»** (la nave se levanta contra el cielo) y **C «Más cerca, desde lo alto»** (el campo se ve completo detrás del techo).
- **El pasto es uno solo.** Atrás había una arboleda en hileras y un pasto liso; ahora son los mismos renglones finos, el mismo verde hondo con crestas doradas y las mismas florecitas de adelante hasta el horizonte. El viento y las sombras de las nubes también pasan por atrás. Quedan unos cuantos árboles sueltos sobre la loma.
- **Siempre con pasto enfrente:** la nave ocupa cerca de tres cuartos del ancho y, en cualquier tamaño de ventana, queda una franja de campo debajo. En celular cada opción tiene su propia toma.

## 2026-12-23 — «De polvo a nave»: opciones A y B

- Max: «el fondo de las demas secciones quiero que sean con el gris que habiamos quedado con punto reticulados ultra finos»; «Necesito que ya me des las opciones con vista previa»; «quiero mejora sustancial».
- Vista previa en `/opciones/de-polvo-a-nave/`. A: las seis etapas de obra en una sola nave. B: la nave se abre y cada pieza lleva su nombre.
- Primero salió dibujada solo con partículas; la mejora la hizo sólida, con luz y sombras y techos curvos en módulos como los de IMAX. Las partículas solo construyen.
- El sitio publicado no cambia hasta que elija una letra.

## 2026-12-23 — «De polvo a nave» en tarjetones a color: opciones A, B y C

- Max, al ver la A y la B anteriores: «Aquí ya quiero que utilices un mejor diseño, mucho más institucional. Pues pueden estar sobre tarjetones, cada categoría. […] Pueden tener color. Las bodegas y lo que se haga. Se tiene que ver muy fino y muy institucional todo. Dame nuevas y mejores opciones para esta sección.»
- Vista previa en `/opciones/de-polvo-a-nave-2/`. A: seis tarjetones, una maqueta por etapa. B: un tarjetón marino con una maqueta grande y la lista de etapas que avanza sola. C: una sola nave repartida en seis tarjetones, de terreno a nave.
- Es la misma nave de antes, ahora como maqueta de arquitectura a color, con luz de estudio. Va en video grabado aquí (sin créditos) para que corra fluida en cualquier equipo.
- El sitio publicado no cambia hasta que elija una letra.

## 2026-12-23 — Gris en todas las secciones y «De polvo a nave» en láminas: opciones A, B y C

- Max, al ver los tarjetones: «mejora sustancialmente las opciones, ademas todas las seccion deben usar el gris que te habia dicho #f0f3f4, todas menos la portada . Se debe ver muy serio y de instituto. Dame las opciones». Y mientras se hacían: «puedes usar tarjetones y otros recursos para mejorar la seccion. Se tiene que ver muy seria e institucional»; «quiero que en los dibujos que hagas sigan los mismos patrones y efectos que en la portada para que se vea increible».
- **Gris en el sitio publicado:** todas las secciones menos la portada van sobre `#f0f3f4` con puntos ultra finos (`fx/gris.css`). «De polvo a nave», «Parques» y «Proceso» tapaban la pantalla con su foto o video: ahora van dentro de un marco, con el título arriba, en azul marino sobre el gris.
- **Vista previa `/opciones/de-polvo-a-nave-3/`**, todo sobre el gris, con líneas finas azul marino:
  - **A «Expediente de obra»**: seis tarjetones unidos; cada uno dibuja su etapa de cerca y dice qué se hace y cómo queda.
  - **B «Lámina mayor»**: una nave grande recorre las seis etapas; al abrirse, cada pieza lleva su nombre; abajo avanza la etapa.
  - **C «Alzado general»**: la obra de orilla a orilla, de terreno a nave, repartida en seis tarjetones.
- **Lo que se tomó de la portada realista:** el pasto en renglones finos, verde hondo y crestas doradas con florecitas y viento; las nubes grabadas con puntitos (aquí en tinta azul, porque el fondo es gris); la nave que se forma con partículas; muros blancos, zoclo azul marino y oficinas de vidrio con madera. El techo sigue siendo el curvo de IMAX.
- El ladrillo rosa de la nave pasó a azul marino para que combine con la portada.
- «De polvo a nave» no cambia en el sitio hasta que elija una letra.

## 2026-12-23 — Portada realista publicada (A «Más cerca») y logo con las proporciones del original

- **Max eligió la A** de `/opciones/portada-cerca/` y pidió ver el logo: «A ya nomas falta que ajustemos el logo, dame opciones del logo. Creo lo habiamos modificado un poco».
- Al ver una hoja de trabajo con el logo original en un solo color junto al que estaba puesto, no hicieron falta opciones: «quiero este logo, no se porque lo cambiaste. Ajusta y publica».
- **Qué había cambiado:** el 22-dic, al pedirlo «mucha mas fina/elegante», se adelgazaron el punto, las piernas y el hueco. Ya no se parecía lo suficiente al suyo. **Queda como regla: el logo no se adelgaza ni se rediseña.**
- **Logo oficial:** el símbolo original (hexágono, «i» de dos piernas y punto grande), en Marino profundo o en blanco, sin letras. Puesto en el menú, el pie, los íconos, la imagen de compartir, el muro de la nave, el muro de piedra, las banderas, los tráileres, los dibujos de «Qué hacemos» y el paquete `logo-oficial/`. Todo sale de `tools/logo.mjs`.
- **Portada:** es `#inicio` de `index.html`. El logo, el menú y «Cotizar» van en blanco sobre el cielo y regresan al marino al bajar. El campo llega entero hasta la orilla, sin velo gris, y ahí empieza «Qué hacemos». Se quitó un tirante de la marquesina que pasaba por encima del logo de la nave.
- La portada anterior, en partículas, sigue en `/opciones/portada-final/`.

## 2026-12-23 — Los dibujos de las secciones llevan las texturas y los efectos de la portada

- Max, después de ver las láminas de «De polvo a nave»: «dale las instrucciones al chat de abajo en fork de las texturas y los efectos que debe de llevar los dibujos para que siga el mismo patrón de la portada.»
- La receta quedó en `docs/PATRON-DIBUJOS.md`, con medidas y colores tomados de la portada publicada. Vale para todas las secciones que lleven dibujo, no solo esta.
- **Qué no coincidía en las láminas:** el pasto salía en renglones diagonales y parejos, como tela, con dorado sin sombra; las nubes, con puntos más gruesos y la panza oscura; los materiales, lisos; el terreno, como bloque cortado; y quedaban puntos flotando sobre la nave ya terminada.
- **Cómo se corrige:** usar la misma escena y el mismo motor de la portada, con encuadre propio, en lugar de imitarlos. Se probó con una imagen fija de cada una de las seis etapas y el pasto, la luz y los materiales salen como en la portada; falta probar el movimiento.
- **Sin decidir por Max:** si dentro del dibujo va el cielo azul de la portada o se queda el gris. Mientras no lo diga, gris.

## 2026-12-23 — «De polvo a nave» con la escena real de la portada: opciones A, B y C

- Max: «Quiero que lo hagas más rápido, quiero que sean muy buenas las opciones. Quiero que en la sección lo organices bien, que puedan aparecer tarjetones u otros recursos que quieras usar para que se vea muy estético la sección, y además recuerda que el fondo debe de ser gris con el tono que te pasé. dame buenas opciones.»
- **Vista previa `/opciones/de-polvo-a-nave-4/`**, las tres sobre el gris `#f0f3f4` con puntos finos y con tarjetones blancos que caen uno tras otro:
  - **A, seis tarjetones:** cada etapa vista de cerca, con el cielo azul y las nubes grabadas de la portada.
  - **B, la nave completa:** una sola nave grande, sin marco (su cielo es el mismo gris de la sección), recorre las seis etapas; los tarjetones se apoyan en el campo y avanzan con ella.
  - **C, de terreno a nave:** una sola vista repartida en seis tarjetones altos; a la izquierda es campo y a la derecha ya es nave.
- **Dibujos:** ya no imitan la portada, salen de ella: misma escena, mismos materiales, misma luz, mismo pasto, y su mismo motor para las nubes, el viento, los tráileres, la gente, las banderas y las partículas, que solo construyen. Las etapas ahora son Terreno, Terracerías, Cimentación, Estructura, Techo y muros, y Entrega.
- **Sin costo de créditos:** todo se hizo en la Mac.
- El sitio no cambia hasta que Max elija una letra.

## 2026-12-23 — Lo que se ve mientras carga la portada: opciones A, B y C

- Max, con una captura del azul y verde lisos que salen antes de la nave: «Quiero corregir esta pantalla dura como 1 o 2 segundos mientras termina de cargar toda la portada. Necesito que me des opciones con vista previa. De qué se puede hacer. Opciones impactantes». Y con una grabación de primero.com cargando: «Revisa esta opción algo así es lo que quiero que se vea genuinamente profesional. Dame opciones.»
- **Lo que hace su referencia:** todo empieza en un solo azul, el del cielo; de ahí sale el paisaje en una retícula de puntos muy finos; al final entran en orden el menú, el título, el subtítulo y el botón. Unos 2.5 segundos.
- **Vista previa `/opciones/portada-entrada/`**, las tres empiezan en el azul del cielo:
  - **A «Del azul al campo»** (la más parecida a su referencia): el campo sale en puntos finos y luego se construye la nave, como hoy.
  - **B «Amanece»:** una línea marca el horizonte y una ola de puntos descubre todo, ya con la nave terminada.
  - **C «Del plano a la nave»:** el título entra de inmediato y la nave se traza en líneas finas; luego sale el campo y se construye encima.
- **Por qué se veía lisa:** la portada esperaba a tener todas sus imágenes para enseñar algo. Ahora los puntos salen de una imagen mínima, la nave terminada llega mientras se construye y nada se detiene. En un celular con internet lento la portada tardaba 4.8 s en aparecer; con esto hay algo que ver al medio segundo y el paisaje completo sale entre 1.3 y 2.3 s.
- La grabación de las 4:59 no se pudo abrir (la Mac no deja leer esa carpeta temporal); se usaron las dos que Max guardó en el Escritorio segundos antes, de la misma página.
- El sitio no cambia hasta que Max elija una letra.

## 2026-12-23 — Gris sin puntos y fotos en lugar de dibujos: «De polvo a nave», opciones A y B

- Max: «Para esta y las demás secciones quiero que utilicemos el fondo gris que estamos utilizando, pero sin los puntos reticulados. […] que ya no sean con dibujos, que mejor generemos imágenes, que lo hagamos con Hexfield para no estar tardando tanto […] Así que quiero que uses Nano Banana 3, 8K, máxima calidad».
- **Fondo:** se quitaron los puntos de todas las secciones; queda el gris `#f0f3f4` liso. La portada no cambia.
- **Vista previa `/opciones/de-polvo-a-nave-5/`:** **A, seis tarjetones** (una foto de cerca por etapa) y **B, la nave completa** (una foto grande, siempre desde el mismo punto, pasa sola por las seis etapas; tocar un tarjetón la lleva a esa etapa).
- **Fotos:** las seis salen de la misma toma, así que el paisaje, el cielo y la nave coinciden entre etapas. El logo de la fachada y del muro es el oficial, puesto encima.
- **Créditos:** unos 41 (seis fotos en 8K y siete pruebas).
- El sitio conserva la sección anterior hasta que Max elija letra.

## 2026-12-23 — «De polvo a nave»: tres acomodos con efectos, opciones A, B y C

- Max, sobre las dos con fotos: «Me gusta cualquiera, solamente quisiera que me rediseñes el acomodo, que hagas mucho más atractivo la sección de alguna forma, que añadas efectos o recursos. Dame opciones con vista previa.»
- **Vista previa `/opciones/de-polvo-a-nave-6/`**, con las mismas seis fotos (sin gastar créditos):
  - **A, el polvo se vuelve nave:** la foto va de orilla a orilla y se funde con el gris; cada etapa se deshace en polvo fino y ese polvo forma la siguiente.
  - **B, seis franjas, un paisaje:** el mismo lugar cortado en seis momentos; cada franja se abre sola y las demás se recogen, siempre alineadas.
  - **C, del plano a la obra:** cada foto nace como trazo de plano azul marino y una línea la vuelve real; los cuadros crecen con la nave.
- El sitio no cambia hasta que Max elija letra.

## 2026-12-23 — Sin polvo ni nave hecha con código: solo las fotos

- Max: «No quiero que hagas efectos de polvo ya, ni que construyas la bodega con código. Para eso son las fotos que se tomaron, que se generaron en Higgsfield para avanzar más rápido.»
- En `/opciones/de-polvo-a-nave-6/`: **A** ahora funde una foto en la siguiente, siempre desde el mismo punto; **B** (franjas) queda igual; **C** pierde el trazo de plano y sus cuadros caen uno tras otro. El video del polvo y los trazos quedaron sin uso.

## 2026-12-23 — La portada al cargar, igual a su video

- Max, sobre las A/B/C de la entrada: «No, ninguna opción me gustó. Te pasé la referencia del video. Chécala, lo quiero así tal cual. Tiene que ser impresionante, avanzado. Tiene que ser muy breve, es nomás en lo que carga la pantalla.»
- **Qué fallaba:** cada opción le agregaba algo que el video no tiene (la obra después, una línea con una ola, el trazo de plano) y duraban más.
- **Vista previa `/opciones/portada-entrada-2/`, una sola:** se midió el video cuadro por cuadro y se copió el efecto: azul parejo, en medio segundo sale la portada completa en cuadritos finísimos, luego menú y título, la frase y el botón que crece desde un punto. La nave ya sale terminada.
- También carga más rápido: en computadora hay que esperar menos de medio segundo de azul.
- El sitio no cambia hasta que Max la apruebe.

## 2026-12-23 — «y el efecto?»: que el dibujo en puntos se quede a la vista

- Max, al ver la portada al cargar: «y el efecto?». Los puntos eran iguales a los de su video, pero pasaban tan rápido que parecían un fundido.
- Se volvió a medir su primera grabación: ahí el paisaje se queda casi medio segundo dibujado solo en puntos. Ahora aquí también (0.6 s) y luego se llena; los puntos, un poco más grandes. En total, un segundo.
- Además los puntos empiezan mucho antes: el azul liso pasa de 0.4 a 0.15 s en computadora y de 0.9 a 0.4 s en celular. Con internet lento el paisaje espera en puntos, no en azul.
- Sigue por aprobar en `/opciones/portada-entrada-2/`; el sitio no ha cambiado.

## 2026-12-23 — La portada al cargar: puntos blancos sobre el azul, como en su captura

- Max mandó la captura de primero.com cargando: «fijate en la diferencia del video de referencia y la captura, hazlo bien! a la perfeccion, que se vea muy fino, hay mas puntos reticulados blancos dentro de lo azul. Hazlo bien».
- **La diferencia:** su video empezaba tarde. Antes del color hay un momento que ahí no se ve: el azul se llena de puntos blancos muy finos, en retícula pareja en el cielo y más juntos donde hay luz, y con ellos se dibuja todo el paisaje. La nuestra se saltaba eso y salía directo en puntos de color.
- Se grabó primero.com cuadro por cuadro y se copió el orden y el tamaño: retícula en el cielo; nubes, nave, patio y lomas en puntos blancos; un instante quieta, y el color sale entre los puntos. Los puntos ahora son más finos que en la anterior.
- Con internet lento la pantalla ya no espera en azul liso: enseguida sale la retícula.
- Sigue por aprobar en `/opciones/portada-entrada-2/`; el sitio no ha cambiado.

## 2026-12-23 — «De polvo a nave»: regresan los dibujos propios, con estructura nueva

- Max, con una captura de `/opciones/de-polvo-a-nave-4/`: «Prefiero que si utilicemos los diseños que tú construiste, que tú dibujaste. Lo único que sí es importante es mantener el fondo gris que estábamos utilizando. Sin los puntos reticulados. Lo que sí es importante es darle nueva estructura y orden a la sección para que se vea genuinamente seria claro e institucional.»
- Opciones en `/opciones/de-polvo-a-nave-7/`: **A** índice de etapas a la izquierda y un dibujo grande a la derecha; **B** tres fases (Preparación, Obra, Nave) con dos tarjetones cada una; **C** la nave completa sale del gris y debajo va una tabla de seis etapas.
- Los dibujos se volvieron a sacar más nítidos y sin partículas (sigue en pie que no quiere polvo). Una etapa descubre a la siguiente de izquierda a derecha; en Entrega los tráileres se mueven. Sin créditos.

## 2026-12-23 — Primero el orden de todas las secciones; «De polvo a nave» se replantea

- Max, sobre `/opciones/de-polvo-a-nave-7/`: «Ya no tiene que haber nubes. Y creo que se puede mejorar bastante el diseño.» Luego: «No me gusta que la opción sea repetitivo sobre la misma nave industrial de la portada. Tenemos que re esttructura y mejoar toda la seccion.» Y: «de que trata esta seccion? hay que definir el orden de todas las secciones en la pagina»
- `/opciones/de-polvo-a-nave-8/` (sin nubes, misma nave) se quedó solo en la Mac, sin publicar: ya no va, porque repite la nave de la portada.
- Lo que se encontró: «De polvo a nave» y «Proceso» cuentan casi lo mismo (del terreno a la entrega).
- Orden propuesto, **por aprobar**: 1 Portada · 2 Qué hacemos · 3 Parques · 4 Cómo construimos (une «De polvo a nave» y «Proceso») · 5 Preguntas · 6 Contacto. «Nuestros trabajos» (fotos reales, en pausa) entraría entre 4 y 5.

## 2026-12-23 — La portada al cargar, sin cortes; y dos maneras de dibujar la nave

- Max, sobre la de puntos blancos: «Quiero que lo perfecciones aún más. Que no se vea interrumpido, trabado, que sea perfecto, que sea una trancision perfecta y limpia.. Que se vea bien hecho. y es importante que cuando termine el efecto y que la nave industrial y todo el dibujo se haga con las particulas muy finas, que sea una trancision perfecta y limpia.»
- Luego, sobre la nave: «quiero que me des 2 opciones, 1 que el dibujo de la nave industrial sea con puntos muy finos reticulados y que no se vea tan solida todo. y Otra donde la nave industrial sea con ilustración arquitectónica estilo grabado (etching-style architectural illustration): líneas finas y sombreado a lápiz o tinta color: azul marino». Enseguida corrigió: «lo de sombreado a azul marino mejor no, mantenlo con los mismos colores».
- **La entrada se rehízo por dentro.** Antes se empalmaban dos dibujos y al terminar los blancos había una pausa. Ahora es un solo movimiento: cada punto aparece poco a poco, el color empieza antes de que acaben los blancos y el último instante es idéntico a la portada en vivo. 1.6 s en total.
- **Vista previa `/opciones/portada-nave/`:** **1** la nave en puntos muy finos, en retícula, con el azul asomándose entre ellos; los mismos puntos blancos de la entrada toman su color y ya son la nave. **2** la nave en grabado: colores planos, contornos finos y sombras de rayas. Los mismos colores; cielo, nubes y pasto iguales. Sin créditos.
- Probadas en Chrome, en el motor de Safari y en un iPhone simulado, con internet lento y con la computadora lenta. Falta un iPhone físico.
- El sitio no ha cambiado; se pone la que elija.

## 2026-12-23 (noche) · La portada con su entrada ya está en el sitio

- Al ver la nave realista junto a las dos nuevas (puntos y grabado), Max: «Mejor as ya publica, nomas las opciones limpias e intitucionales de tipografia». **Se publicó la nave realista con la entrada en puntos blancos**; las de `/opciones/portada-nave/` no fueron (no borrar).
- El menú, el logo y «Cotizar» entran junto con el título, como en la referencia; el botón crece desde un punto. Si se entra directo a otra sección, el menú se ve desde el principio.
- **Al abrir la página solo trabaja la portada:** «Qué hacemos» se prepara en cuanto empiezan a bajar, porque hacerlo antes trababa la entrada.
- Enseguida pidió: «quiero que me des ahora 2 opciones donde el dibujo de la nave industrial aparezca hecha de particulas finas del azul marino que habiamos usado al ultimo. Se tiene que ver muy insitucional y fino».

## 2026-12-23 (noche) · La nave en partículas finas azul marino, dos opciones

- Mientras se preparaban, Max precisó: «se mantiene tood el fondo, el jardin, cielo y nubes». Una de las dos iba toda en azul marino sobre gris: se cambió.
- **Vista previa `/opciones/portada-marino/`:** **1** partículas con contornos muy delgados; **2** partículas ultrafinas, sin contornos, que dan todas las sombras. Marino profundo `#0c2249`. Cielo, nubes, jardín y lomas, idénticos a los de la portada publicada. Misma entrada que ya aprobó. Sin créditos.
- Ya formada la nave no hay flujo de partículas: se mueven el patio, el agua, las banderas y las nubes.
- Probadas en Chrome, en el motor de Safari y en un iPhone simulado, sin cuadros perdidos. Falta un iPhone físico.
- El sitio no cambia hasta que elija.

## 2026-12-23 (noche) · Tipografía limpia e institucional, tres opciones

- Max: «nomas las opciones limpias e intitucionales de tipografia».
- **Vista previa `/opciones/tipografia-2/`**, una debajo de otra, cada una sobre la portada publicada y sobre los textos de «Qué hacemos» en gris: **A** Geist (limpia y sobria), **B** IBM Plex Sans (técnica, de ingeniería), **C** Newsreader en los títulos con Geist en los textos (clásica, de institución). Al final, las tres juntas, y en cada una un botón para ver todo el sitio con esa letra.
- Se compararon treinta letras sobre la portada real. Quedaron fuera las que se ven pesadas en título fino y Montserrat, porque fue la letra del Gobierno de México.
- Aquí la portada va quieta para que se compare la letra; con «Ver todo el sitio así» se mueve igual que la publicada.
- Probadas en Chrome y en el motor de Safari, en computadora, tableta y celular. El sitio no cambia hasta que elija.

## 2026-12-24 · La portada con la nave en partículas azul marino ya está en el sitio

- Max mandó la captura de `/opciones/portada-marino/` con «Partículas y línea fina» y escribió «1». **Se publicó esa nave en la portada**; el cielo, las nubes, el jardín y las lomas no cambiaron. La 2 no fue (no borrar). La nave realista sigue en `/opciones/portada-entrada-2/`.
- **La entrada empieza antes que la de la portada anterior:** los puntos blancos ya no esperan a que llegue todo; lo demás se suma mientras corren, y el color abre con la nave ya hecha de partículas. En la primera visita, 170 ms antes. Además, los videos de las secciones de abajo (15 a 36 MB) ya no se bajan al mismo tiempo que la portada, sino al terminar su entrada: con internet lento queda lista un segundo antes.
- De paso se corrigió que en celular el video de «Proceso» no arrancaba solo.
- Se rehicieron con esta nave el video y las fotos de respaldo, la imagen que sale al compartir el sitio y las fotos de `/opciones/tipografia-2/`.
- Probada en Chrome y en el motor de Safari, en computadora, tableta y celular, con internet lento, girando el teléfono, cambiando el tamaño de la ventana y con archivos que no llegan. Falta un iPhone físico. Sin créditos.

## 2026-12-24 · Letra elegida, plan del sitio completo y un chat por sección

- Max contestó «A»: **Geist en todo el sitio**. Ya está publicada (vive en `fx/marino.css`).
- Y pidió: «Quiero que hagas un un plan para todas las paginas, sub paginas y menus del sitio web y que lo organices a la perfeccion. Y quiero que deleges a distintos agentes/chats secciones del sitio web. Cada agente/chat para cada seccion debe trabajar con razonamiento Extra. Y no debe parar hasta terminar a la perfeccion todo. Se tienen que auto analizar la seccion y si hay algo que corregir y mejorar lo hacen hasta dejarlo perfecto. Quiero que sean diseños sumamente limpios con diseño/formato institucional . Se tiene que ver muy avanzado, profesional e impactante.»
- **Plan:** catorce páginas en cinco menús (Naves, Construcción, Parques, Trabajos, Nosotros) y el botón Cotizar. El visitante llega con una intención (rentar, comprar, construir o desarrollar un parque) y en dos clics está en la página que le habla solo de eso. Todo en `docs/SITIO.md`; la versión visual, en `/nuevo/plan/`.
- **Base común** (`sitio/`): los mismos colores, letra, menú y pie en todas las páginas. Los dibujos son nuestros: se modelan en metros y se graban en partículas y línea fina azul marino; al aparecer se arman del piso al techo, y adentro hay vehículos que se mueven y se esconden detrás de lo que tienen enfrente. Cada sección abre con una línea de terreno que se dibuja de lado a lado: es la transición entre secciones.
- **Decisiones mías:** dibujos en vista axonométrica (la portada es la única escena realista), para no repetir su nave; material real solo en «Trabajos»; sin cifras en ninguna página; el listado de naves disponibles queda listo pero vacío, y mientras invita a preguntar.
- **Se lanzaron siete chats** con razonamiento Extra, cada uno solo en su carpeta. No publican ni gastan créditos; el coordinador revisa, junta y publica.

## 2026-12-24 (madrugada) · El sitio completo, terminado y revisado; falta publicarlo

- **Los siete chats terminaron** y el coordinador juntó y revisó todo: catorce páginas, más la de «no existe». Cada una tiene un dibujo propio que se arma al aparecer: la nave cortada por dentro (Naves), el tráiler que llega (Renta), las cinco cosas que se compran (Venta), la nave pieza por pieza (Construcción), el mismo predio en cinco pasos (Proceso), el parque completo y lo que va bajo la calle (Parques), de la parcela al parque (Desarrollo), once tomas reales ubicadas en el dibujo (Trabajos), los tres oficios en una mesa (Nosotros), veinticuatro palabras dibujadas (Glosario) y la nave que cambia con lo que contestas (Cotizar).
- **Cotizar** arma un mensaje de WhatsApp con lo que la persona contestó; nada se guarda ni se manda solo.
- **Revisión:** computadora, pantalla ancha, tableta, celular, motor de Safari y el Safari de un iPhone simulado con iOS 18; teclado, sin movimiento y sin programa. Todas las ligas y todas las piezas que se tocan.
- **Lo que solo se vio en el iPhone y ya se corrigió:** los títulos se partían en tres o cuatro renglones (pasa también en la página publicada; el arreglo ya está listo para la siguiente publicación) y el dibujo de Cotizar salía como una mancha oscura.
- **Corregido también:** etiquetas encimadas en tableta y a 1024, el punto que quedaba solo en la frase de Renta, y títulos que en pantallas anchas no se alineaban con el logo.
- En las tomas reales de Trabajos no se distingue ninguna cara ni placa.
- El aviso de privacidad está escrito, con corchetes en lo que solo Max sabe. Falta que lo vea su abogado.
- **No se ha publicado.** Se le enseña a Max y él decide.

## 2026-12-24 (mañana) · El sitio completo, publicado

- Max: **«Publícalo».** El sitio nuevo sustituye a la página anterior en grupoimax.mx, con mapa para Google; las ligas viejas llegan a su sección.
- **Sin aviso de privacidad por ahora:** faltan razón social, domicilio, correo y quién atiende los datos. No se publica ni se liga hasta tenerlos.
- La página anterior se conserva en `/opciones/sitio-anterior/`.

## 2026-12-24 · Repaso sección por sección

- Max: **«quiero que repasemos seccion x seccion».** Con el sitio ya publicado, se le enseña una sección a la vez, con lo que conviene mejorar, y no se pasa a la siguiente hasta que él diga. La portada ya está aprobada; se empieza por «Qué hacemos».
- Al ver «Qué hacemos»: **«no me gusta! No quiero ya que sean las demas secciones hechos con dibujos».** Ya no van dibujos en ninguna sección que no sea la portada (tampoco las líneas de terreno entre secciones). Sustituye a lo del 2026-12-23.
- **«Qué hacemos» rehecha con fotos, por aprobar** (sin publicar): cuatro fotos altas que ya estaban en el proyecto, `sitio/inicio/fotos/`; todo cabe en una pantalla. Sin gastar créditos. Decisión mía: usar fotos, porque Max no dijo con qué sustituir los dibujos.
- Al ver «Qué hacemos» con cuatro fotos: **«dame mas opciones de diseño de la seccion, mucho mas serio e institucional».** Tres opciones por elegir en `sitio/opciones-servicios/` (solo vista previa, no se publica; `node sitio/arma.mjs /opciones-servicios/`): **A** índice con una foto grande que cambia sola; **B** registro de cuatro renglones con fotos en azul marino; **C** una sola fachada de lado a lado y las cuatro opciones debajo. Sin gastar créditos.
- No eligió ninguna de las tres: **«dame nuevas opciones completamente mucho mas institucionales».** Y mientras se pasaba la toma real de una nave a tono azul marino: **«no quiero que renderices no dibujes».** Se detuvo y se borró esa versión.
- **Tres opciones nuevas por elegir, en `sitio/opciones-servicios-2/`** (solo vista previa; `node sitio/arma.mjs /opciones-servicios-2/`), con las letras D, E y F para no confundirlas con las anteriores: **D** título y cuatro renglones a la izquierda, y a la derecha, de piso a techo, la toma real de la nave (`media/real-nave.mp4`); **E** cuadro de servicios, solo letra y línea (servicio, qué incluye, para quién); **F** placa azul marino con el logo en blanco y cuatro cuadrantes. Sin etiqueta de «ilustrativa» porque la toma es real. Sin gastar créditos.
- Enseguida, antes de ver las opciones D, E y F: **«olvidalo, si me gusto como quedo».** No dijo cuál; puede ser la nave en azul marino, que se había quitado. Se le preguntó. Mientras contesta, no se cambia el diseño ni se publica.
- Captura de Max del sitio publicado, con una banda negra entre la portada y «Qué hacemos»: **«no me gusta esa franja negra».** Era la línea de terreno que abría cada sección (un lienzo que en su Chrome salió negro). Se quitó de todas las páginas, porque podía pasar en cualquiera; queda solo el aire. Por publicar.
- En esa captura se ve la «Qué hacemos» publicada (la de los dibujos): se entiende que esa es la que le gustó («si me gusto como quedo»). En la rama se regresó a la publicada.
- **«Quiero una transición con motion effect de cuando pasa de portada a la segunda sección, que sea una story scroll muy corta de la portada y que termine pasando a la segunda sección. Dame opciones con vista previa.»** Es excepción a «nada ligado al scroll», solo en ese paso. Tres opciones por elegir en `sitio/opciones-transicion/` (`node sitio/arma.mjs /opciones-transicion/`; `#1`, `#2`, `#3`): **1 «Entrar por el logotipo»**, la cámara se acerca a la nave, cruza el logo de la fachada y del otro lado ya está la sección; **2 «Del paisaje al dibujo»**, el color se va en puntos finos, queda la nave en azul marino y baja a su terreno en el dibujo de la sección; **3 «Se abre en cuatro»**, la portada se parte en cuatro columnas que se cierran hasta ser los cuatro linderos. Duran alrededor de una pantalla de scroll. La portada no se tocó: `index.js` mueve su cámara desde fuera. Con «menos movimiento» o en celular acostado, la página pasa normal. Falta verlo en un celular de verdad. Para mandarle la vista previa sin publicar: `tools/vista-suelta.mjs`.
