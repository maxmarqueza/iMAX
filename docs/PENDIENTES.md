# Pendientes — IMAX (al 2026-12-24)

## Para retomar — 2026-12-24

- **El sitio completo es el publicado** (Max, 2026-12-24: «Publícalo»). Se edita en `sitio/`, nunca en las páginas armadas de la raíz. Para publicar un cambio: `node sitio/arma.mjs --final`, guardar y subir.
  - **Falta el aviso de privacidad:** está escrito, pero no se publica hasta que Max dé razón social, domicilio, correo y quién atiende los datos personales (y lo vea su abogado). Se llena en `sitio/privacidad/index.html` y se quita `/privacidad/` de `pendientes` en `sitio/mapa.json`.
  - La página anterior completa sigue en `/opciones/sitio-anterior/`.
- **Por elegir (Max): el paso de la portada a «Qué hacemos»**, opciones 1/2/3 en `sitio/opciones-transicion/`. Al elegir: pasarla a `sitio/inicio/`, quitar el selector y hacer que las ligas a `#servicios` lleguen al final del paso. **Por publicar:** sin la franja negra entre secciones (falta su visto bueno).
- **Ahora: repaso sección por sección, y fuera los dibujos** (Max, 2026-12-24: «No quiero ya que sean las demas secciones hechos con dibujos»). «Qué hacemos»: no gustaron los dibujos, ni las cuatro fotos, ni las opciones A/B/C; **por elegir D, E o F** (`sitio/opciones-servicios-2/`, sin publicar). Max dijo «no quiero que renderices no dibujes» y luego «olvidalo, si me gusto como quedo»: **falta que diga cuál**; no cambiar ni publicar hasta entonces. Siguen Naves, Construcción, Parques, Trabajos, Contacto, el pie, el menú y las páginas de adentro.
- **Cómo se hizo:** plan, menús y reparto en `docs/SITIO.md`; reglas de los chats en `sitio/GUIA.md`.
  - Chats: «Inicio: Qué hacemos y transiciones», «Naves: renta y venta», «Construcción y proceso de obra», «Parques industriales y desarrollo», «Trabajos: material real de obra», «Nosotros, preguntas y glosario», «Contacto, cotización y legales». Todos con razonamiento Extra y cada uno solo en su carpeta de `sitio/`. **Ya terminaron los siete y Max pidió borrarlos (2026-12-24).** Las correcciones de cualquier sección se hacen en el chat que siga abierto, en su carpeta de `sitio/`.
- **El trabajo sigue en la nube** (Max, 2026-12-24: «quiero continuar esta sesion en la nube mejor»). Solo en su Mac: `material-real/`, `Material/`, `scrollcraft/`, el simulador de iPhone y unas pruebas sueltas que el sitio no usa.
- **Falta ver el sitio en un iPhone de verdad** (se probó en simulador).
- **Tipografía elegida: la A, Geist** (Max: «A»), ya publicada en todo el sitio. No volver a preguntar.
- **Portada y logo: listos y publicados.** No volver a preguntar por ellos ni por las opciones de `/opciones/portada-*`, `/opciones/tipografia*` o `/opciones/de-polvo-a-nave*`.
- El orden de secciones que se había propuesto y las opciones de «De polvo a nave» quedan sustituidos por el plan nuevo. El chat «imax (fork)» ya no tiene pendientes.
- **Regla (Max):** en la portada las partículas son solo para «construir»; ya construida, sin partículas.
- **Datos que solo Max puede dar:** naves disponibles, ciudades, teléfono, correo y domicilio, razón social para el aviso de privacidad (que lo revise su abogado), qué obras puede enseñar con nombre y si «operaciones desde 2010» es correcto.

## Para retomar — 2026-12-22 (noche)

- (Ya no: el 2026-12-24 pidió un chat por sección.) Se trabaja sección por sección (Max, 2026-12-22: «Mejor vamos sección por sección»). `docs/prompts/agentes-secciones.md` queda como guía de estilo propuesta, sin aprobar.
- **Portada final publicada** (2026-12-22, Max: «Publícala»). Falta verla en un iPhone físico.
- **Regla del sitio (Max):** fondo `#f0f3f4` en todas las secciones y solo azul «Marino profundo» `#0c2249` en diseños y textos. Ya aplicada con `fx/marino.css`.
- **«Qué hacemos» publicada con la opción A** (Max, 2026-12-22: «A»). No volver a preguntar. **Siguiente sección: «De polvo a nave» (`#anatomia`)**, que todavía usa video a color y no sigue la regla de gris y azul marino.
- En el Chrome de Max la aceleración gráfica estaba apagada: ahí la portada sale como imagen fija. «Qué hacemos» sí se mueve (video de respaldo).

## Para retomar — 2026-12-22

Portada publicada unas horas el 2026-12-22, ya sustituida: «La nave en operación» (opción A). La B «La nave por capas» no se eligió; ambas siguen en `/opciones/portada-parque/`. No volver a preguntarle por la letra.

Anteriores (no volver a preguntarle por ellas; no borrar): **«Portada real»** (`/opciones/portada-real/`; no era lo que buscaba), **«Portada en puntos»** (`/opciones/portada-puntos/`; «se ve bastante genérico y cero profesional», pero de ahí le gustaron las partículas azules) y **«Portada viva»** (`/opciones/portada-viva/`, la pasó por alto).

Después: usar los otros encuadres de la prueba con recorrido (`/opciones/portada-historia/`, no borrarla) en las demás secciones, una por una y cuando él lo pida.

Falta probarla en un iPhone físico.

## Para retomar — 2026-12-20

**Tres páginas completas para elegir** publicadas en `grupoimax.mx/opciones/landing/`: A «Película», B «Plano de obra», C «Revista gigante» (misma portada y contenido, todas las secciones rediseñadas, con «Nuestras obras»). Revisadas en computadora y celular. **Max no eligió letra y pidió otra portada; no volver a preguntarle por ellas salvo que las mencione.** Si elige: pasar esa página a `index.html`/`styles.css`/`fx/` del sitio, revisar en 1440×900 y 390×844, publicar y borrar `opciones/landing/`. Esto sustituye el repaso pantalla por pantalla (Servicios en adelante). **2026-12-21:** Max no eligió letra; pidió primero la portada con recorrido (arriba). No volver a preguntarle por la letra si él no lo menciona.

## Para retomar — 2026-11-30 (noche)

**Dominio arreglado (2026-11-30):** en GoDaddy se pusieron los cuatro registros A de GitHub Pages en `@` y el CNAME `www` → `maxmarqueza.github.io` (con permiso de Max, desde su Chrome). `grupoimax.mx` ya abre con HTTPS. El certificado nuevo ya cubre `www` y «Enforce HTTPS» quedó activo: `http://` y `www` redirigen a `https://grupoimax.mx`.

**Lo último:** Max eligió la **A «Cortina de andén»** y ya está publicada como portada, con las imágenes clase A corregidas (`-real-5`). Se borraron las opciones B, C y D y su página. La E con video real (160 créditos) no se hizo.
Se le preguntó si el pie (la salida por la M, que todavía usa el parque viejo `img/portada-parque{,-m}.webp`) pasa al parque clase A. Max: «no, vamos pantalla por pantalla». El pie se queda así hasta que lleguemos a él. **Siguiente: pantalla 2, Servicios («Cuatro formas de trabajar con IMAX»).** Las páginas de opciones viejas de la portada (`portada`, `portada-dos`, `portada-pc-dia`, `portada-rampas`, `real`) ya no reflejan la entrada actual.

## Para retomar — 2026-11-30

Max cambió el plan de la portada: usar **sus dos fotos reales** (vertical y horizontal), mejoradas con Sunburst 2.6 en 4K y calidad máxima. Hay que quitar los carros, poner un tráiler completo en cada cochera, alargar la hilera en la vertical y subir la cámara a media altura en la horizontal. Prompts en `docs/prompts/portada-fotos-reales.md`. Se va paso a paso. **Paso 1 listo:** la vertical ya se generó (12 créditos) y está en `img/portada-celular-real-1.webp`; se puede ver con `?v=rcel-1` y falta que Max la apruebe. Se probó Flux 3 dos veces (38 créditos) y los tráilers salieron mal. **Max eligió la de Sunburst y no quiere más Flux 3.** **Paso 2 listo:** la horizontal ya se generó (`img/portada-pc-real-1.webp`, `?v=rpc-1`). Falta que Max apruebe las dos para aplicarlas al sitio: cambiar `img`, `source` y los dos preloads de `index.html`, revisar en 1440×900 y 390×844, y publicar. Con cada resultado se arma la vista previa y, si la aprueba, se aplica (celular `img/portada-celular-dia.webp`, computadora `img/portada-parque.webp`). Esto deja en pausa las ideas del 2026-11-28 (imagen desde cero y fotos de EE. UU.).

## Para retomar — 2026-11-28

La cuenta Ultra (1,269 créditos) ya está conectada directamente en esta sesión, así que no hace falta Chrome. Sigue pendiente que Max autorice 24 créditos para las dos portadas con Sunburst 2.6 en 4K y calidad máxima (12 por la de computadora y 12 por la de celular). Con su «sí», se generan, se arma la vista previa y él elige.

## Para retomar — 2026-11-20

Max autorizó 24 créditos en Gmail para dos imágenes al atardecer con Sunburst 2.6, una para computadora y otra para celular. La cuenta tiene 25.5 créditos y plan gratuito. Higgsfield rechazó ambas solicitudes porque exige un plan Básico o superior. Se enviaron cero trabajos a generación y se gastaron cero créditos. La sesión abierta en Chrome usa Outlook, con plan Ultra, y muestra la opción de generar con Sunburst 2.6 en 4K y calidad máxima por 12 créditos por imagen. Pendiente que Max autorice usar los 24 créditos en Outlook.

## PARA RETOMAR (leer primero) — estado al 2026-10-31
**Novedad 2026-10-31:** portada de celular publicada **de día con tráilers** (`img/portada-celular-dia.webp`, versión 2
de Nano Banana Pro, original `Material/fotos-elegidas/dia-trailers-2-4k.png`), foto fija: se quitó el video de obra en
celular (`fx/obra.js` ya no se carga). **Siguiente:** la de computadora igual (de día, tráilers en cada andén, misma
hilera de frente; NB Pro 4K ~4 créditos/imagen) y, si Max quiere, rehacer el video de obra de día (pedir permiso).
**Computadora (2026-10-31):** 4 imágenes NB Pro 4K (16 créditos, 2 intentos). Intento 1 (base + celular elegida + 5
reales) cambió el encuadre (`pc-trailers-1/2-4k.png`). Intento 2 (solo base `portada-pc-cielo-azul-4k.png` + celular
elegida, «do not change the camera…») → `pc-trailers-3-4k.png` (más fiel a las reales, menos cielo) y `-4-4k.png` (toda
la hilera, mucho cielo). Vista previa A/B/C en `/opciones/secciones/portada-pc-dia/` (`?v=pc-b|c`,
`img/portada-pc-dia-b|c.webp` 3840×2576). Falta que Max elija; al aplicar, cambiar también el pie si se quiere igual.
**2026-11-03:** Max pidió ver computadora y celular juntos → `/opciones/secciones/portada-dos/` (cada opción con las
dos pantallas a escala; `?v=` acepta varias con coma, ej. `?v=pc-c,cel-b`). Computadora A/B/C y celular 1 (publicada) /
2 (la otra toma, `?v=cel-b`, `img/portada-celular-dia-b.webp` de `dia-trailers-1-4k.png`). Espera letra + número.
Al aplicar: quitar las variantes `pc` y `cel` de `fx/variantes.js/.css`, borrar `opciones/secciones/portada-pc-dia/` y
`portada-dos/`, y borrar las imágenes que no se usen.
**2026-11-03, tarde:** Max prefiere **el atardecer con las rampas corregidas** (piso a nivel, andenes techados bajo la
nave). GPT Image 2.5 Sunburst máximo lo hizo bien (NB Pro no). Vista previa `/opciones/secciones/portada-rampas/`:
computadora A (como está) / B / C (`?v=atpc-b|c`) y celular 1 (día, publicada) / 2 / 3 (`?v=atcel-b|c`). **Espera letra
+ número.** Al aplicar: `index.html` (`img` de computadora, `source` de celular y los dos preload), pie si se quiere
igual, quitar variantes `pc`, `cel`, `atpc`, `atcel` y las páginas de opciones de portada; borrar imágenes sin uso.
Higgsfield: el conector de esta sesión pedía iniciar sesión; se trabajó desde el Chrome de Max (higgsfield.ai, sesión
abierta) con Claude in Chrome: subir referencias con «+» → Subir multimedia, elegir modelo, 4K, generar, Descargar.
**2026-11-03, noche:** Max rechazó B/C y 2/3 («no tienen coherencia los espacios de los cajones de estacionamiento, ni el
espacio de entrada de los tráilers, debes ser preciso en eso») y pidió «un atardecer más bonito, no tan pronunciado a nube
gris». Autorizó 60 créditos y se rehicieron con GPT Image 2.5 Sunburst máximo 4K (prompts en
`Material/prompt-portada-rampas/`): un andén idéntico por nave con el frente libre y dos líneas amarillas guía, cajones
iguales perpendiculares a la fachada solo entre andenes, dos azules junto a puertas de personal, piso plano; cielo dorado y
rosa con pocas nubes altas. Resultados: `Material/fotos-elegidas/atardecer-v2-gpt-pc-1/2-4k.png` (3504×2336) →
`img/portada-pc-atardecer-b/c.webp`; `atardecer-v2-gpt-cel-1/2-4k.png` (2160×3840) → `img/portada-celular-atardecer-b/c.webp`
(2304×4096). Reemplazan a las rechazadas en la misma vista previa `/opciones/secciones/portada-rampas/` (A/B/C y 1/2/3).
Comparación `docs/repaso/atardecer-dorado-comparacion.jpg`. **Espera letra + número** (mismos pasos de aplicación).

**Publicado en grupoimax.mx:**
- Portada computadora: `img/portada-parque.webp` (hilera de frente al atardecer, 3504×2336, 4K), título centrado en el
  cielo, sin botones ni etiqueta. Pie con la misma imagen.
- Portada celular: tras pasar la M, la obra se construye en video (`fx/obra.js`, `media/obra-m.mp4` 4 s 2160×3840 4K,
  cartel `img/obra-m-poster.webp`), se corta a 3.2 s y se funde 550 ms con la foto `img/portada-celular.webp`
  (perspectiva al atardecer, 4K); el título cae desde el segundo 2 y queda arriba a la derecha.

**En curso (esperando a Max):** rehacer las portadas **con cielo azul de día y fieles a las bodegas reales**.
- Max se quejó de que las recreaciones no respetan la estructura real (rampas inclinadas en cajones y estacionamiento;
  en realidad todo está a nivel de calle y solo los andenes de tráiler bajan, techados bajo la nave).
- Mandó 14 fotos reales a nivel de suelo: `Material/referencias-suelo/suelo-01…14.jpg` (en Higgsfield: suelo-01
  `b6b54b20…`, -04 `cd8b9bb5…`, -08 `f74e69f3…`, -13 `5d7a3477…`, -14 `293db90f…`).
- Mejor resultado hasta ahora: **GPT Image 2.5 Sunburst max** celular `dd852462…` →
  `Material/fotos-elegidas/real-suelo-gpt-4k.png` (2160×3840). NB Pro `76de6222…` falló (rampas). Comparación
  `docs/repaso/real-suelo-comparacion.jpg`. Prompt: ver BITÁCORA 2026-10-20.
- **2026-10-31:** vista previa de celular A (como está) / B (de día, foto fija sin video de obra) en
  `/opciones/secciones/portada-dia/` (`?v=dia-b`, `img/portada-celular-dia.webp`). Higgsfield pide volver a iniciar
  sesión (/mcp) antes de poder hacer la de computadora.
- **2026-10-31, Max eligió B (de día)** pero quiere rehacerla con **Nano Banana Pro en máxima calidad (4K), sin carros
  y con tráilers**. Bloqueado: Higgsfield pide iniciar sesión (/mcp). Al conectar: NB Pro 4K (~4 créditos), base = GPT
  `dd852462…` + las 5 fotos reales a nivel de suelo; prompt: «Edit the first image. Keep exactly the same camera, framing,
  sky, light and the same warehouses (do not change structure, height, colors, windows, white columns, red pipe or
  roofline; they must match the real warehouses in the other photos). Remove all cars and pickups. Instead, one white
  Mexican trailer (53 ft dry van) backed into EACH warehouse's covered truck bay, rear end inside the bay recessed under
  the building, tractor attached sticking out (Max: «metidos en la entrada de tráilers de cada bodega»). Flat ground at street level, empty blue accessible spaces, no ramps; only truck bays slope
  slightly down. Dry pavement, daylight. Real photograph, ultra-detailed, no text, no logos.» (NB Pro antes dejó rampas:
  revisar eso.) Luego reemplazar `img/portada-celular-dia.webp` y aplicar B al sitio.
- **Hecho 2026-10-31** (desde el Chrome de Max, sesión abierta en higgsfield.ai; 8 créditos, 2 imágenes 3072×5504):
  `Material/fotos-elegidas/dia-trailers-1-4k.png` y `-2-4k.png` → `img/portada-celular-dia.webp` (B) y `-dia2.webp` (C),
  2286×4096. Vista previa A/B/C en `/opciones/secciones/portada-dia/`; comparación `docs/repaso/dia-trailers-comparacion.jpg`.
  **Falta:** que Max elija B o C y aplicarla al sitio (quitar el video de obra en celular o rehacerlo de día) y hacer la
  de computadora igual.
- **Siguiente paso (anterior):** que Max apruebe la de GPT; hacer la de computadora igual (GPT Sunburst max 3:2 con las mismas
  referencias, ~15 créditos) y, si quiere, rehacer el video de obra para que termine en la nueva imagen (pedir permiso:
  Seedance 2.5 12 s ≈ 192 créditos, luego acelerar a 4 s y ampliar a 4K con ByteDance ≈ 3 créditos).
- Versiones intermedias con cielo azul (descartadas por estructura): `portada-*-cielo-azul*-4k.png`, `rampas-*-4k.png`.

**Otros pendientes:** versión de computadora del video de obra (no existe; necesita las etapas en horizontal);
seguir el repaso con **2 Servicios**; Contacto A/B/C y «Nuestros trabajos» A/B/C sin elegir; datos de contacto reales.

**Reglas nuevas:** nunca generar video ni gastar créditos fuertes sin el «sí» de Max con el costo. Imágenes en
máxima calidad (4K). Las naves deben ser fieles a las reales (`Material/referencias-reales/`, `referencias-suelo/`).
Hubo un cargo de Seedance de 160 créditos (2026-10-20 03:41 UTC) que no lanzó el agente.


## Repaso sección por sección (desde 2026-10-16, noche) — EN CURSO
Max: «olvida ahorita nuestro material, vamos repasando el sitio sección por sección». Orden: 1 Portada (lista), **2 Servicios (en revisión: video `docs/repaso/2-servicios.mp4` enviado; propuesto:
fotos como sus naves, imagen de parque en «Parques», título breve y textos más cortos)**, 3 De polvo a nave, 4 Parque, 5 Proceso, 6 Preguntas, 7 Contacto, 8 Pie. Por cada una se le manda un
video corto de cómo está hoy (`docs/repaso/N-seccion.mp4`, grabado con el script de capturas por CDP) y él dice
si se queda o pide opciones.
- 1 Portada: **LISTA (publicada 2026-10-18)**. Historia: Max: «así no son las naves industriales reales» (la nave de la portada parece un centro de distribución
  gringo). Se generaron 3 imágenes con naves como las suyas usando sus fotos de referencia (Higgsfield, GPT Image 2.5):
  A bodega de block tipo su foto al atardecer; B hilera de naves de su parque (dientes de sierra, ladrillo) de noche;
  C nave blanca de lámina con andenes de noche. Lámina `docs/repaso/1-portada-opciones.jpg`. Falta que elija una
  para animarla (Kling 3.0 4K, 8 s, 48 créditos) y ponerla dentro de las letras IMAX (y en el pie).
  Max: «es mejor que busques naves industriales y parques industriales reales». Se buscaron videos **reales** de
  uso libre (licencia Pexels, permite uso comercial sin atribución) de naves en México: lámina
  `docs/repaso/1-portada-reales.jpg` — Pexels 30347751 (atardecer con cerros, Tultepec), 30224729 (naves blancas,
  cielo azul), 31363040 (andenes y trailers), 31363044 (nave, patio y calle), 30616899 (naves junto a la ciudad),
  30347753 (nave grande al atardecer). Descarga: `https://www.pexels.com/download/video/<id>/`. No son de IMAX →
  llevan «Imagen ilustrativa».
  Luego Max: «olvídalo, mejor la recreamos en Higgsfield» (la original fue Kling 3.0 4K, 8 s, bucle con el mismo
  cuadro de inicio y fin; ver `docs/VIDEO-4K-origen.md`). Se recrearon 3 portadas igual (Kling 3.0 4K, 8 s, bucle,
  48 créditos c/u) a partir de las imágenes A/B/C: `media/portada-n1|n2|n3*` (24 fps). Vista previa
  `/opciones/secciones/portada/` (A como está, B bodega de block `?v=hero-n1`, C hilera de naves `hero-n2`,
  D nave blanca con andenes `hero-n3`); la variante cambia también el video del pie. Video comparativo
  `docs/repaso/1-portada-4opciones.mp4`.
  Preguntó si Seedance 2.5 haría naves más reales: el realismo lo da la imagen de inicio; Seedance 2.5 llega solo a
  1080p (Kling 3.0 a 4K) y cuesta 128 créditos por 8 s (Kling 4K 48), pero acepta varias fotos de referencia.
  Pidió «opciones de naves industriales» → 6 tipos (GPT Image 2.5 con sus fotos de referencia), lámina
  `docs/repaso/1-portada-6naves.jpg`: 1 precolado con andenes (Bajío), 2 lámina blanca con oficinas de block,
  3 bodega mediana de block y lámina, 4 hilera de ladrillo con dientes de sierra, 5 panel gris oscuro, 6 nave blanca
  grande de noche. Job ids Higgsfield: c8d6c13c…, a322c7fc…, 60bb6fa9…, 43c0e238…, ccdaa4bf…, 87374419…
  Esperando que elija una para animar (Kling 3.0 4K, bucle de 8 s, igual que la portada original).
  Después Max propuso recrear de frente **la hilera de bodegas de su propio parque** (el de la toma «naves en obra»,
  que confirmó es el mismo que el terminado). Referencias subidas a Higgsfield: obra de frente `73d7668e…`, calle
  terminada `46685b87…`, hilera desde el dron `fdd66ff9…`. Resultado (GPT Image 2.5), lámina
  `docs/repaso/1-portada-tu-parque.jpg`: A de día `0c4c4b01…`, B atardecer `2617c302…`, C noche `10e8df26…`.
  Muy fieles al parque real. Falta que elija luz para animarla (Kling 3.0 4K, bucle 8 s, 48 créditos).
  Max preguntó por Seedance 2.5 (sí acepta inicio/fin + referencias; 1080p; 128 créditos/8 s) y luego dijo: «usa
  Higgsfield, no Seedance; queremos **imágenes**». Comparación de modelos de imagen en Higgsfield (noche, mismas
  referencias), lámina `docs/repaso/1-portada-modelos.jpg`: 1 Nano Banana Pro 4K `a2c9ac08…` (bien), 2 Nano Banana 2.1
  4K thinking high `db8918e5…` (la más parecida al parque real), 3 Soul Cinema `a58463e5…` (no sirve: dejó la obra),
  4 FLUX 3 4K `4b653cb6…` (bien). Salen a 5504×3072.
  Max: «es importante que no modifique las bodegas ya finalizadas; usa la toma de referencia desde arriba y regénerala
  a media altura con mayor panorama, sin perder altura de las bodegas ni su estructura». Referencias desde arriba
  (MAX 12/26/30/41 s): `c0ee9f40…`, `5d080df0…`, `fae9b557…`, `d92087de…` + `fdd66ff9…` y calle `46685b87…`. De día como
  las tomas. Lámina `docs/repaso/1-portada-media-altura.jpg`: 1 de frente toda la hilera (Nano Banana Pro 4K
  `a07b68bb…`, la mejor), 2 por la calle central (Nano Banana Pro `a6b0fb86…`), 3 y 4 (Nano Banana 2.1) quedaron muy
  altas. **Max eligió la 1** (de frente, toda la hilera). Para que en computadora quepa la hilera completa se amplió
  con outpaint de Higgsfield (21:9 `252d0089…` y luego 16:9 `9d9a2bc7…`, 2752×1536): `img/portada-parque.webp`
  (computadora) e `img/portada-parque-m.webp` (celular, la original más cerrada). Originales en
  `Material/fotos-elegidas/portada-parque-*.png`. Vista previa `?v=hero-p` en `/opciones/secciones/portada/`
  (A como está, B tu parque, imagen fija sin video; también cambia el pie). Video `docs/repaso/1-portada-tu-parque.mp4`.
  Grabadora de secciones: `tools/grabar.mjs`.
  Max: «antes rehacer la imagen a media altura y con un cielo de atardecer más llamativo» (y preguntó qué modelos:
  Nano Banana Pro y Nano Banana 2.1 de Google dentro de Higgsfield; outpaint de Higgsfield para ampliar). Edición de
  `a07b68bb…` sin tocar las bodegas, cámara ~12 m: lámina `docs/repaso/1-portada-atardecer.jpg` — 1 atardecer naranja
  y rosa (NB Pro `7bd6d3c4…`), 2 atardecer (NB 2.1 `07aae556…`), 3 justo después del atardecer con luces (NB Pro
  `2259fdef…`). 5504×3072, ya caben completas sin outpaint. **Eligió la 3** (Nano Banana Pro; Higgsfield la registra
  con el nombre interno «nano_banana_2»). Pidió la toma **más baja**: al editar, los modelos casi no mueven la cámara
  (`42bf7160…`, `bcc031d0…`, `94986e6f…`, `324312cf…` salieron iguales). La que sí bajó: NB Pro «3 m» `416bb466…`.
  Comparación `docs/repaso/1-portada-mas-baja.jpg`. **Max: «me gusta el ahora… sobre esa imagen trabajaremos la
  portada».** Se amplió solo a los lados (outpaint 21:9 `3cb75842…`, 3168×1344) — la versión 16:9 `1fb2a4c4…` agregaba
  mucho estacionamiento y se veía alta, se descartó. Computadora: `img/portada-parque.webp` (21:9); celular:
  `img/portada-parque-m.webp` (la original 4K reducida). Originales en `Material/fotos-elegidas/portada-atardecer-*`.
  Sombra del texto más ligera para que se vean las luces. **Publicada en el sitio el 2026-10-18** (portada y pie);
  se borraron la página de opciones de portada y los videos `portada-n*`.
  Max: «no me gusta el texto de introducción» («Una sola empresa responde por el terreno, el proyecto, la obra y el
  inmueble.»). Se le propusieron 6 títulos breves según los giros; **eligió «Naves industriales para rentar, comprar o
  construir.»** (publicado 2026-10-18). Menú sobre el cielo: resuelto (2026-10-18), menú y logo en blanco mientras se ve la foto
  (`.top.sobre-foto`, lo pone `fx/portada.js`).
  Max pidió rehacer con **Nano Banana Pro** la versión 2 (la de NB 2.1, a media altura) sin cambiar la estructura:
  A mismo atardecer `8c8ea37c…`, B cielo encendido con luces `6442af00…` (lámina `docs/repaso/1-portada-nbpro.jpg`).
  En el sitio sigue la «3 m» (`416bb466…`).
  Luego pidió compararla con **GPT Image 2.5 variante Sunburst, calidad máxima, 4K** (15 créditos c/u; ojo: antes se
  usaba con los valores por defecto flare/low/1k): atardecer `280b3dea…`, cielo encendido con luces `a5e658bd…`
  (3840×2160). Lámina `docs/repaso/1-portada-nbpro-vs-gpt.jpg`. **Eligió GPT Image 2.5 Sunburst max, cielo encendido con
  luces (`a5e658bd…`)** — publicada 2026-10-18: computadora `img/portada-parque.webp` (outpaint 21:9 `2f43f023…`,
  3168×1344, `object-position: 57% 60%`), celular `img/portada-parque-m.webp` (la original 16:9). Originales en
  `Material/fotos-elegidas/portada-gpt-*.png`.
  Después: «la toma a más baja altura, sin modificar bodegas y cielo». GPT Image 2.5 Sunburst max sí baja la cámara si
  se describe cómo se ve desde abajo: 1 «8 m» `3342b74c…`, 2 «4 m» `46df8593…` (ambas con techos ocultos y cielo grande);
  NB Pro «4 m» `db00119a…` casi no bajó. Lámina `docs/repaso/1-portada-mas-baja-2.jpg`. **Eligió la 2 («4 m»,
  `46df8593…`)** — publicada 2026-10-18. Para que en computadora quepa la hilera completa se amplió hacia arriba (más del
  mismo cielo) y abajo (más calle) a 3:2 con GPT Sunburst max `1068da52…` (3504×2336; bodegas idénticas, sin acercar):
  `img/portada-parque.webp` (3200 de ancho, `object-position: 50% 60%`). Celular: la 16:9 original
  (`img/portada-parque-m.webp`, 1600). Descartadas: outpaint 21:9 `bb3607a7…` (cambió el cielo a naranja) y GPT 21:9
  `3a381e02…` (acercó la toma). Originales en `Material/fotos-elegidas/portada-baja-*.png`.
  Max pidió la referencia y el prompt para hacerla él: carpeta local `Material/prompt-portada-baja/` (las 2
  referencias en orden, `prompt.txt` con modelo, ajustes y prompt exacto, y el resultado esperado).
  **Max la generó él y dijo «listo, usa esta»** (hilera de 8 naves con las 2 bajas a la izquierda y la caseta; llegó a
  1672×941). Publicada 2026-10-18: se subió a Higgsfield (`5c5b8c97…`), se amplió a 4K sin cambiarla (upscale
  `88e4ed8b…`, 4096×2313) → celular `img/portada-parque-m.webp` (2400). Computadora: ampliada arriba/abajo a 3:2 con GPT
  Sunburst max `bc5153f5…` (3504×2336, bodegas idénticas) → `img/portada-parque.webp` (3200). En el pie las naves quedaban
  bajo las letras: `.foot__poster` con `object-position: 50% 100%` y `scale(1.25)` desde abajo (`fx/salida.css`).
  Originales en `Material/fotos-elegidas/portada-max-*.png`.
  Después: «dame opciones con el texto en el cielo para que no tape las bodegas». Vista previa
  `/opciones/secciones/portada/` (`?v=cielo-a|b|c&solo=inicio`, solo CSS en `fx/variantes.css` con `[data-v-cielo]`):
  A arriba a la izquierda (título y botones juntos), B centrado, C título arriba y botones abajo sobre la calle.
  Lámina `docs/repaso/1-portada-texto-cielo.jpg`. **Eligió la B (centrado)** — publicada 2026-10-18 en `styles.css`
  (sombra desde arriba, `.hero__say` arriba y centrado; en teléfonos bajos más compacto; sin animación la frase de
  presentación va abajo). Se borraron la página de opciones y su CSS.
  Después: «opciones con vista previa para la versión celular de esta misma sección». Vista previa
  `/opciones/secciones/portada-celular/` (tres teléfonos de 390×844, `?v=movil-a|b|c&solo=inicio`; en computadora no
  cambia): A como está; B imagen vertical con toda la hilera (GPT Sunburst max 9:16 desde `bc5153f5…` →
  `f590744b…`, 2160×3840, naves idénticas → `img/portada-parque-m-hilera.webp`; `--hero-shift: -14svh` para que la
  franja quede dentro de IMAX); C título más grande arriba y los 4 botones en 2×2 abajo sobre la calle. Código en
  `fx/variantes.css` (`[data-v-movil]`) y `fx/variantes.js` (cambia la imagen en B). Lámina
  `docs/repaso/1-portada-celular-opciones.jpg`. **Eligió la B (toda la hilera)** y pidió opciones con el texto abajo,
  sobre la calle. Misma página, ahora `?v=movil-b,calle-a|b|c` (`[data-v-calle]` en `fx/variantes.css`; se borró la C
  de botones abajo con la imagen cercana): A centrado abajo, B título grande a la izquierda y botones 2×2, C título
  justo bajo las naves y botones al pie. Lámina `docs/repaso/1-portada-celular-calle.jpg`. Max respondió «continuar»
  sin letra: se aplicó **la C** (la recomendada) — publicada 2026-10-18. En teléfono: `img/portada-parque-m-hilera.webp`,
  `--hero-shift: -14svh` (`fx/sin-scroll.css` y `styles.css`), sombra desde abajo, título en `top: 66%` y botones 2×2
  al pie; sin animación la frase de presentación va arriba. Se borraron la página de opciones y su código.
  `img/portada-parque-m.webp` sigue para el pie en teléfono. Si prefiere A o B, se cambia en minutos.
  Después Max mandó **su propia imagen vertical para celular** (la hilera en perspectiva, calle con paso de peatones;
  llegó a 941×1671) y pidió «opciones con vista previa de la portada». Se subió a Higgsfield (`a57be596…`) y se amplió
  a 4K sin cambiarla (upscale `a0f915a5…`, 2313×4096) → `img/portada-celular.webp` (1620). Vista previa en
  `/opciones/secciones/portada-celular/` (`?v=cel-a|b|c&solo=inicio`; `fx/variantes.js` cambia la imagen y
  `fx/variantes.css` mueve el texto con `[data-v-cel]`, `--hero-shift: -6svh`): A todo abajo, B título arriba y botones
  abajo, C título grande arriba a la derecha y botones abajo (la primera C con botones arriba tapaba el techo).
  Lámina `docs/repaso/1-portada-celular-tu-imagen.jpg`. Originales en `Material/fotos-elegidas/portada-celular-max-*`.
  **Eligió la C (título a la derecha)** — publicada 2026-10-18: en teléfono `img/portada-celular.webp`, título arriba a la
  derecha (`max-width: 8em`, 2rem), botones 2×2 al pie, `--hero-shift: -6svh`; sin animación la frase de presentación va
  sobre la calle, encima de los botones. Se borraron la página de opciones, su código e `img/portada-parque-m-hilera.webp`.
  Max pidió **máxima calidad 4K**: las dos imágenes de portada van a resolución completa, WebP calidad 92
  (celular 2313×4096, computadora 3504×2336; ~2.3 MB cada una).
  Después Max pidió **quitar de la portada los cuatro botones (Renta, Venta, Construcción a la medida, Parques
  industriales) y la etiqueta «Imagen ilustrativa»** → borrados del HTML y sus estilos; queda solo el título (centrado en
  el cielo en computadora, arriba a la derecha en celular). Publicado 2026-10-18.
  Después: «un efecto de caída o entrada del cielo, de las bodegas y del texto; opciones con vista previa». Vista previa
  `/opciones/secciones/portada/` (`?v=entra-a|b|c&solo=inicio`, código en `fx/variantes.js/.css`, capas en
  `img/entrada/`): la foto se parte con máscaras — naves (recorte de Higgsfield `e1d635c1…` computadora,
  `e37508ff…` celular), suelo (recta ajustada bajo las naves) y calle; el cielo es la foto con las naves borradas (hueco
  rellenado con un fondo sin naves de GPT Sunburst max: `c60df02b…` computadora, `201965a6…` celular); al terminar se
  quitan las capas y queda la foto original. A: dentro de las letras cae el cielo y suben las naves, después el título
  cae palabra por palabra. B: después de la M el cielo se enciende, las naves se levantan del suelo y el título sube.
  C: después de la M cae el cielo, las naves caen y rebotan, y el título cae letra por letra. Video
  `docs/repaso/1-portada-entrada-opciones.mp4`. Ojo: un `url()` relativo dentro de una variable CSS se resuelve desde
  `fx/` (por eso las máscaras van con ruta completa). **Esperando que elija.**
  Arreglo general: la portada ahora **espera a que carguen sus imágenes (máx. 5 s)** antes de abrir las letras y entrar
  por la M (`FX.espera` / `FX.portadaLista` en `fx/core.js`, la lista se cierra en DOMContentLoaded). Con las imágenes 4K
  (~2.3 MB) en una conexión lenta la espera llega a 5 s; si molesta, cargar primero una versión ligera.

## Fotos usables del material real (2026-10-17)
Max: «dame fotos de mi material real que podrías usar». 14 cuadros (el más nítido de cada toma, medido con
`blurdetect`; sin letreros) en `Material/fotos-elegidas/` (local, ignorado por git) y lámina `docs/fotos-material-real.jpg`
con dónde iría cada una. Ojo: en `BODEGAS-MAX.mp4` y `NEXTIPAC.mov` el `-ss` antes de `-i` cae en cuadros
equivocados; usar búsqueda exacta (`-ss` antes y después de `-i`). Los interiores de Nextipac tienen letreros
(superficie, oficinas): no sirven. Los cuadros de video se ven bien en tarjetas, no a pantalla completa.

## Parque terminado (2026-10-18)
Max preguntó si hay tomas del parque de la toma «naves en obra de frente» ya terminado. Sí: mismo tipo de naves
(dientes de sierra, fachada rosa de ladrillo, columnas blancas) en `BODEGAS-MAX.mp4` 3–6 s y 69–70 s (calle interna,
dron bajo), 50–51 s (glorieta), 22 s (fachada), 19–20 s (techos) y en `MAX.mp4` 6–60 s (dron alto; 30, 36 y 41 s
muestran la fachada). Lámina `docs/parque-terminado.jpg`. No hay toma del mismo ángulo frontal que la obra; lo más
parecido es la calle interna. **Max confirmó que es el mismo parque** (2026-10-18).

## Sección nueva «Nuestros trabajos» (2026-10-16, noche) — EN PAUSA (Max la dejó para después)
Max decidió: el material real **solo** va en una sección nueva con sus trabajos (nada de antes/después, ni en
portada/parque/proceso). Vista previa `/opciones/secciones/trabajos/` (`?v=trab-a|b|c&solo=trabajos`,
código en `fx/variantes.*`; la sección se inserta antes de Contacto):
- A: video de 14 s con cortes rápidos (`media/trabajos/reel*`) a todo lo ancho, título encima.
- B: muro de 8 tarjetas que caen, cada una un video real en bucle (`media/trabajos/<toma>-m.mp4`).
- C: pantalla grande que pasa las tomas una por una + 8 tarjetas para elegir (la activa con marco amarillo).
Tomas (11, sin letreros, cámara lenta 2/3 a 30 fps, en `media/trabajos/` e `img/trabajos/`): terreno,
estructura, colado, bomba, colado-interior, obra-dron, obra-frente, nave, calle, parque, escalera. Recortes:
`0124` 2976×1674+420+0, `BODEGAS` 2610×1468+603+0, `MAX` 3288×1850+264+0, `NEXTIPAC` 2160×1215+0+1150.
Cuando elija: pasar la sección a `index.html`/`styles.css`/`fx/auto.js`, borrar `trab` de `variantes.*` y
retirar las opciones con material real de la vista previa de portada/parque/proceso (B) y de Contacto (C).
Los videos de antes/después hechos con IA se descartaron y se borraron.

## Material real: revisión segundo a segundo (2026-10-16, tarde)
La carpeta `IMAX/` ahora se llama **`Material/`** (mismo contenido, ignorada por git). Se revisó cuadro por cuadro:
- `0124 (1).mp4` = `VIDEOS/iMAX.mov` (mismo video). `Parques.mp4` = `BODEGAS-MAX.mp4` (mismo video).
- **`MAX.mp4` 5–62 s**: casi un minuto de dron sobre un parque de naves blancas; el letrero va abajo y se recorta
  (`crop=3288:1850:264:0`). Ya se preparó `media/real-parque*` (24–29 s) y la opción Parque B en
  `/opciones/secciones/real/` (`?v=tour-b`). La fuente se ve algo suave (es video reescalado), pero aguanta.
- `0124` 14–17 s: **interior de nave vacía** (letrero en la esquina inferior izquierda → recortar abajo ~20 %);
  10–13 s naves en obra desde dron; 23–25 bomba de concreto; 31–35 colado interior. Útiles para servicios/proceso.
- `BODEGAS-MAX` (subtítulos chicos al centro abajo): calle interna del parque 3–6 s, techos 19–20, estructura de
  acero 26–27, terreno urbanizado 35–37, terracerías con retro 62–66. Mezcla tomas de banco (gente con casco,
  apretones de mano, planos): **no usar esas**.
- `NEXTIPAC.mov` (vertical): interiores limpios 33–41 s (escalera, oficinas, baño); vista aérea limpia 1:09.
  Tiene cifras de esa bodega (2,561 m², 12 m de altura…): no ponerlas como dato general de IMAX.
- Fotos: 2 fachadas de una nave (960×1280) y el logo.

## Material real revisado (2026-10-16)
Max dejó la carpeta `IMAX/` (y `IMAX-tomas-4K/`, que son las imágenes de inicio/fin de las tomas de IA).
- Casi todos los videos reales son **promocionales ya editados con letreros o subtítulos encima** y mezclan
  tomas de banco (gente con casco, planos, apretones de mano) que **no son de IMAX** → no usar esas.
- Tramos limpios en 4K: `0124 (1).mp4` 2–6 s (nave blanca desde dron) y 51–55 s (nave en obra con revolvedora);
  `VIDEOS/NEXTIPAC.mov` 33–41 s (interiores, vertical). El video de dron del parque sin letreros
  (`VIDEOS/VIDEO-2025-11-12-16-17-25.mp4`) solo está en baja calidad (848×480).
- Fotos: 2 fachadas de una nave (960×1280, celular). Logo i-MAX.
- WhatsApp **33 1467 1188** (de la lona): Max confirmó; ya está en `CONFIG` y visible en Contacto.
- Vista previa `/opciones/secciones/real/`: portada y proceso, A = como está, B = toma real
  (`media/real-nave*`, `media/real-obra*`, en cámara lenta ½ porque la fuente es de 60 cuadros; la portada en bucle
  ida y vuelta). Variantes `?v=hero-b` y `?v=proc-b` en `fx/variantes.*`. **Esperando que Max elija A o B en cada una.**
- Datos reales que aparecen en sus videos: «operaciones desde 2010», bodega en **Nextipac** (venta o renta).
  Confirmar con Max antes de ponerlos.
- **Pedir a Max los videos originales de dron sin letreros** (los que usó su editor).

## Siguiente paso inmediato
1. **Material real de IMAX.** Max está pasando fotos y videos reales de naves y parques que hizo IMAX a la carpeta
   `material-real/` (en la Mac, ignorada por git). Revisarlos y proponer dónde va cada uno (portada, servicios,
   parque, proceso). El material real **sustituye** al generado por IA y no lleva la etiqueta «Imagen ilustrativa».
   Videos: prepararlos como los actuales (ver `docs/VIDEO.md`: 3 tamaños, 30 fps, ~5 s, sin audio).
2. **Sección Contacto**: vista previa publicada en `/opciones/secciones/contacto/` (`?v=cont-a|b|c` en
   `fx/variantes.*`). A = como está; B = botón grande de WhatsApp + formulario corto con 4 tarjetas de interés que
   caen (sin dibujo a escala ni campos técnicos); C = B con la toma real de la nave en video en lugar del dibujo.
   **Esperando que Max elija A, B o C.**
3. Después: repasar el **pie** si Max lo pide.

## Lo que falta que Max dé o decida
- **Datos de contacto**: WhatsApp (con lada 52…), teléfono, correo y dirección → `CONFIG` al inicio de `script.js`.
  Sin el WhatsApp **el formulario no envía**.
- ¿El sitio dice «IMAX» o «i-MAX»? (en textos y en la palabra grande de la portada). Hoy dice «IMAX»; el logo dice «i-MAX».
- ¿El acento amarillo `#ffc20e` se cambia al naranja del logo?
- En qué ciudades / zonas opera IMAX; si hay naves disponibles (inventario real).
- Revisar los textos de servicios, parque, proceso y preguntas.

## Técnico
- Dominio: todo bien desde el 2026-11-30 (cuatro A en `@`, CNAME `www` → `maxmarqueza.github.io`, certificado que cubre `www` y HTTPS obligatorio). Si vuelve a fallar, revisar primero los DNS de GoDaddy.
- Probar en un **iPhone real** (solo se probó en simulador).
- `fx/variantes.*` todavía tiene las opciones B/C de «De polvo a nave»; se pueden borrar si Max no las quiere ver más.
- `scrollcraft.js` (motor heredado) sigue cargado para textos `data-sc-cue` y videos; podría retirarse con cuidado
  si se migra todo a `fx/auto.js`, pero no es urgente.

## Otros proyectos mencionados (no iniciados)
- Max preguntó cómo crear imágenes de un doctor (cliente suyo) con su identidad en escenas de oftalmología.
  Recomendación dada: **Nano Banana Pro (4K)** en Higgsfield con su foto como referencia, o **Higgsfield Soul 2.0
  con Soul ID** si se harán muchas (entrenar con 10–20 fotos). Requiere consentimiento del doctor y que las escenas
  correspondan a lo que realmente hace. No se ha hecho nada todavía.

## Portada: naves que se construyen (2026-10-19)
Time-lapse Seedance 2.5 en celular listo (`ce2f95cf…`, 8 s 1080×1920 24 fps, `docs/repaso/1-portada-obra-celular.mp4`): terreno → cimientos → acero → muros → terminada. El último cuadro casi coincide con la portada (escala ~2% distinta), así que puede terminar fundiéndose con la imagen 4K. Falta: que Max lo apruebe, hacer la versión de computadora (necesita las 4 etapas en horizontal) y montarlo en la portada.
Opciones con el video (sin gastar créditos): `/opciones/secciones/portada-celular/` (`?v=obra-a|b|c&solo=inicio`, solo celular; `media/obra-m.mp4` = el time-lapse a 2× y 30 fps, 4 s; `FX.retrasoM` en `fx/auto.js` retrasa la entrada por la M en A). A: la obra dentro de IMAX; B: terreno en las letras y obra a pantalla completa después de la M; C: B con el nombre de cada etapa. **Esperando que elija.**
Max eligió la **B** (obra a pantalla completa) pero el último segundo del video ya muestra la nave terminada y luego se funde con la foto (doble nave). Opciones de transición sobre la B (`?v=obra-b,fin-a|b|c`, mismo enlace): A corte en 3.3 s + fundido de 250 ms; B corte en 3.2 s (aún con grúa) + fundido de 550 ms; C corte en 3.3 s directo a la foto. **Esperando que elija.**
Video de obra rehecho (autorizado, 192 créditos): Seedance 2.5 `859e330c…`, 12 s con tiempos por etapa, mucho más gradual. Web: `media/obra-m.mp4` a 2× (6 s); cortes de transición ajustados (A 4.95 s + 250 ms, B 4.8 s + 550 ms, C 4.95 s directo). Las opciones siguen en el mismo enlace.
Max pidió acelerarlo a **4 s**: `media/obra-m.mp4` = el de 12 s a 3× (30 fps); cortes A 3.3 s, B 3.2 s, C 3.3 s.
**Elegida y publicada (2026-10-19): B con transición B** — en celular, después de la M la obra se construye a pantalla completa (`fx/obra.js`, `media/obra-m.mp4` 4 s, cartel `img/obra-m-poster.webp`); se corta a los 3.2 s y se funde 550 ms con la foto 4K; el título cae palabra por palabra desde el segundo 2 y termina antes del 4. Computadora sin cambios (falta su video horizontal: las 4 etapas en horizontal + generar, pedir permiso por los créditos). Se borraron la página de opciones y su código.

- [ ] «De polvo a nave»: Max elige A, B o C en `/opciones/de-polvo-a-nave-4/` (tarjetones con la escena real de la portada; las de `/opciones/de-polvo-a-nave/`, `-2/` y `-3/` no fueron). Al elegir queda decidido también el cielo dentro del dibujo: azul como la portada (A) o el gris de la sección (B); aplicarla en `#anatomia`.
- [x] Gris con puntos ultra finos en todas las secciones menos la portada (`fx/gris.css`).
- [ ] Llevar los patrones y efectos de la portada a los dibujos de las demás secciones, una por una (sigue «Qué hacemos»).
