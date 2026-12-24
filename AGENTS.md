# AGENTS.md — Sitio web de IMAX (grupoimax.mx)

Instrucciones para cualquier agente de código (Codex, Claude, etc.) que continúe este proyecto.
Léelo completo antes de tocar nada. El detalle está en `docs/PROYECTO.md` (estado y estructura),
`docs/BITACORA.md` (qué se decidió y por qué, en orden), `docs/PENDIENTES.md` (lo que falta),
`docs/VIDEO.md` (cómo se hicieron y se rehacen los videos)
y `docs/PATRON-DIBUJOS.md` (las texturas y los efectos que lleva todo dibujo de las secciones, iguales a los de la portada).

## Quién es el cliente y cómo trabajar con él

- El cliente es **Max** (correo ventas@gruporebimo.com, GitHub `maxmarqueza`). Habla español de México. **No es técnico.**
- **Respuestas siempre breves y concisas** (regla firme, la pidió dos veces): 2 a 5 líneas. Qué cambió en una frase,
  una pregunta si hace falta, y el siguiente paso. Sin tablas, sin términos técnicos (códecs, fps, archivos, commits)
  salvo que los pida. No recapitular lo ya hecho.
- **Hacer, no instruir.** Max quiere que el agente haga el trabajo (editar, publicar, verificar), no que le dé pasos.
  Solo pedirle algo cuando sea imposible para el agente (escribir sus contraseñas, CAPTCHA, iniciar sesión, pagar).
- **Siempre cerrar con el siguiente paso.**
- **Trabajar sección por sección.** Cuando Max pide cambiar una sección, se le prepara una página de vista previa
  *solo con esa sección* y 2–3 opciones (A/B/C) una debajo de otra; él elige una letra y se aplica al sitio.
  Ver «Cómo se hacen las opciones» en `docs/PROYECTO.md`.
- Ir anotando en `docs/` cada decisión nueva (bitácora y pendientes) sin que lo pida.
- **Créditos:** nunca generar video (ni gastos grandes en Higgsfield) sin que Max lo autorice explícitamente;
  decirle antes el costo en créditos. Un «listo» al mandar material no es autorización.

## Reglas de diseño que Max ya fijó (no proponer lo contrario)

1. **Nada ligado al scroll.** Nada de efectos que avancen al hacer scroll (scrollytelling, pin, scrub, parallax de
   scroll, snap). Cada sección se anima **sola, rápido (1–2 s), al aparecer en pantalla**, y luego la página se
   recorre normal. Esto aplica en computadora y celular.
   **La portada tampoco.** El 2026-12-21 Max pidió ahí una «scroll story»; el 2026-12-22, ya con la prueba hecha, dijo
   «prefiero que no sea scroll story»: un **solo encuadre**, con todos los efectos y la interacción (cursor, clic, toque).
2. **Video real, fotorrealista, fluido.** Donde haya imagen protagonista, Max prefiere **video** de pocos segundos que
   corre solo (no fotos con movimiento de cámara simulado, no 3D, no ilustración). Los videos deben verse continuos,
   sin trabarse (ver `docs/VIDEO.md`: se publican ya acelerados a 30 fps y se reproducen a 1×).
   Excepción: la portada nueva es 3D estilizado, como el video de muestra que mandó Max (ver regla 9).
3. **Todo a la vista.** Nada de carruseles que se deslizan de lado: las tarjetas van en cuadrícula
   (4 o 5 columnas en computadora, 2 en celular).
4. **Entrada de tarjetas:** «caen» desde arriba una tras otra, un poco giradas, y rebotan al asentarse.
5. **Al pasar el cursor:** solo un realce sencillo — la tarjeta **sube un poco con sombra y aparece un marco
   amarillo**. Max rechazó efectos más complejos (inclinación 3D, cortina, cursor personalizado, etc.).
6. **Sin cifras técnicas fijas.** Max quitó la ficha técnica y todas las cifras (altura libre, claros, piso, andenes
   por m², plazos, etc.): «cada bodega es diferente». No volver a poner datos técnicos como si fueran de IMAX.
7. **No inventar datos de IMAX:** ni cifras propias, ni certificaciones, ni clase A, ni plazos, ni clientes, ni
   ubicaciones, ni inventario. Todas las imágenes/videos actuales son generados por IA y llevan la etiqueta
   «Imagen ilustrativa» / «Imágenes ilustrativas». Cuando lleguen fotos reales de IMAX (carpeta `material-real/`),
   esas sí van sin etiqueta. Excepción: Max pidió quitar la etiqueta de la portada (2026-10-18); ahí no va.
8. **Colores del sitio (Max, 2026-12-22): fondo gris `#f0f3f4` y un solo azul, «Marino profundo» `#0c2249`** (Max: «prefier con Marino profundo (#0C2249) regla»; sustituye al `#0b254f` de la cita y al `#0E1F66`, que pidió antes ese mismo día). La regla, en sus palabras: «utilizar fondo color gris #f0f3f4 en todas las secciones, utilizar unicamente color azul marino
   #0b254f para los diseños y textos. Crear secciones impactantes y sobre todo muy finas e institucionales en cuanto a su diseño . Cada seccion
   tiene que ser muy relevante coherente y razon de ser.» Sin amarillo ni secciones oscuras (sustituye el tema «Concreto»; donde otra regla diga
   «amarillo», ahora es azul marino). Vive en `fx/marino.css`, que se carga al final. Entre sección y sección quiere «una transicion coordinada e
   impactante»: corre sola al aparecer, nunca ligada al scroll. Tipografía «ultra fina e institucional», y el 2026-12-23 «limpias e intitucionales»: por elegir en `/opciones/tipografia-2/` (A Geist, B IBM Plex Sans, C Newsreader con Geist); las de `/opciones/tipografia/` nunca las eligió.
   **Lo último (Max, 2026-12-23, noche, al ver los dibujos de `/opciones/de-polvo-a-nave-4/`):** «Prefiero que si utilicemos los diseños que tú construiste, que tú dibujaste. Lo único que sí es importante es mantener el fondo gris que estábamos utilizando. Sin los puntos reticulados. Lo que sí es importante es darle nueva estructura y orden a la sección para que se vea genuinamente seria claro e institucional.» **Regla: gris `#f0f3f4` liso, sin puntos; los dibujos propios (los de `historia/orden/`), sin polvo; y estructura ordenada, seria, clara e institucional.** Sustituye a las fotos de Higgsfield y al «sin construir con código» del párrafo siguiente.
   **Después (misma noche), sobre esos dibujos:** «Ya no tiene que haber nubes. Y creo que se puede mejorar bastante el diseño.» y «No me gusta que la opción sea repetitivo sobre la misma nave industrial de la portada. Tenemos que re esttructura y mejoar toda la seccion.» **Regla: en las secciones, sin nubes y sin repetir la nave de la portada.** El orden de las secciones está por aprobar (ver el final de `docs/BITACORA.md`).
   Antes (ese mismo día): gris `#f0f3f4` liso, SIN puntos, y fotos generadas en lugar de dibujos.** «Para esta y las demás secciones quiero que utilicemos el fondo gris que estamos utilizando, pero sin los puntos reticulados. […] que ya no sean con dibujos, que mejor generemos imágenes, que lo hagamos con Hexfield para no estar tardando tanto […] Así que quiero que uses Nano Banana 3, 8K, máxima calidad». Se hacen en Higgsfield (Nano Banana 3, 8K; 6.25 créditos cada una, 0.5 la prueba en 1K). Las fotos llevan la etiqueta «Imágenes ilustrativas» y el logo oficial puesto encima, no el que dibuja la IA. Receta en `docs/FOTOS-SECCIONES.md`. **En las secciones, sin efectos de polvo y sin construir la nave con código** (Max, mismo día: «No quiero que hagas efectos de polvo ya, ni que construyas la bodega con código. Para eso son las fotos que se tomaron, que se generaron en Higgsfield para avanzar más rápido.»). Sustituye a lo que sigue sobre puntos, dibujos y partículas en las secciones.
   Antes (ya no va): gris `#f0f3f4` con puntos reticulados ultra finos, y encima el diseño: «que se vea muy fino e institucional». Vive en `fx/gris.css`. El mismo día lo repitió: «todas las seccion deben usar el gris que te habia dicho #f0f3f4, todas menos la portada . Se debe ver muy serio y de instituto», y pidió que «en los dibujos que hagas sigan los mismos patrones y efectos que en la portada»: pasto y nubes grabados con partículas finas, nave que se forma con partículas.
   **Color en los dibujos (Max, 2026-12-23, sobre «De polvo a nave»): las bodegas y lo que se haga pueden ir a color, sobre tarjetones**, «muy fino y muy institucional todo». Textos y fondo siguen igual.
   **Logo oficial: solo el símbolo, sin las letras i-MAX, en Marino profundo y con las proporciones del logo original** (punto grande, piernas gruesas, hueco ancho). Max, 2026-12-23, al ver la versión adelgazada junto a la original: «quiero este logo, no se porque lo cambiaste». **Regla: no adelgazarlo, afinarlo ni rediseñarlo.** Todos sus archivos salen de `node tools/logo.mjs`. Para entregar: `logo-oficial/`. En el sitio: `img/simbolo.svg` (en blanco, `img/simbolo-blanco.svg`; íconos, `img/icono*`). No volver a poner el logo azul con naranja (`img/logo.webp`).
9. **Portada publicada (desde 2026-12-24): la 1 «Partículas y línea fina» de `/opciones/portada-marino/`** (Max: «1», sobre la captura de esa opción). La nave en esquina, grande en la pantalla, dibujada con partículas finas azul marino y contornos muy delgados sobre papel casi blanco; el cielo azul, las nubes grabadas, el jardín y las lomas siguen a color y realistas. Título blanco centrado y muy fino, sin etiqueta. Corre sola, **sin interactividad**. **Entra con los puntos blancos sobre azul** (Max: «Mejor as[í] ya publica»). Está en `index.html` (`#inicio.natural.marino`, `data-carga`, `data-op="c"`, `data-estilo="linea"`); código en `historia/src/marino/` (la nave), que usa `historia/src/carga/` (la entrada) y `historia/src/natural/` (la escena). La anterior, la A «Más cerca» con la nave realista (Max: «A»), sigue en `/opciones/portada-entrada-2/` (no borrar). Sobre el cielo, el logo, el menú y «Cotizar» van en blanco (`.top.sobre-azul`, en `fx/barra.css`); al bajar regresan al marino.
   **Lo que se ve mientras carga (Max, 2026-12-23): nada de pantalla lisa.** «Quiero corregir esta pantalla dura como 1 o 2 segundos mientras termina de cargar toda la portada». Su referencia es primero.com al cargar («algo así es lo que quiero que se vea genuinamente profesional»): un solo azul, el paisaje sale en puntos muy finos y luego el texto en orden. Las opciones A/B/C de `/opciones/portada-entrada/` **no le gustaron**: «No, ninguna opción me gustó. Te pasé la referencia del video. Chécala, lo quiero así tal cual. Tiene que ser impresionante, avanzado. Tiene que ser muy breve, es nomás en lo que carga la pantalla.» **Regla: tal cual el video, sin inventarle nada (ni líneas, ni olas, ni la obra), breve (menos de dos segundos), y que el paisaje dibujado en puntos se quede a la vista**: la primera versión lo abría en medio segundo y Max preguntó «y el efecto?». La segunda salía en puntos de color, y Max mandó la captura de primero.com cargando: «fijate en la diferencia del video de referencia y la captura, hazlo bien! a la perfeccion, que se vea muy fino, hay mas puntos reticulados blancos dentro de lo azul. Hazlo bien». **Regla: primero el azul se llena de puntos blancos muy finos, en retícula (también en el cielo), que dibujan toda la portada; el color sale después, entre ellos.** Ya con los blancos: «Quiero que lo perfecciones aún más. Que no se vea interrumpido, trabado, que sea perfecto, que sea una trancision perfecta y limpia […] que cuando termine el efecto y que la nave industrial y todo el dibujo se haga con las particulas muy finas». **Regla: un solo movimiento continuo, sin pausas ni cortes, del azul al dibujo terminado.**
   **La nave de la portada en puntos o en grabado: no fueron (Max, 2026-12-23):** «quiero que me des 2 opciones, 1 que el dibujo de la nave industrial sea con puntos muy finos reticulados y que no se vea tan solida todo. y Otra donde la nave industrial sea con ilustración arquitectónica estilo grabado (etching-style architectural illustration): líneas finas y sombreado». Primero pidió el sombreado en azul marino y luego: «mejor no, mantenlo con los mismos colores». Están en `/opciones/portada-nave/`, **1** (puntos) y **2** (grabado), las dos con la entrada perfeccionada; el cielo, las nubes y el pasto no cambian. **Después de publicar pidió:** «quiero que me des ahora 2 opciones donde el dibujo de la nave industrial aparezca hecha de particulas finas del azul marino que habiamos usado al ultimo. Se tiene que ver muy insitucional y fino», y precisó: «se mantiene tood el fondo, el jardin, cielo y nubes». **Regla: solo la nave (con su patio, tráileres y gente) cambia; el cielo, las nubes, el jardín y las lomas se quedan como en la publicada.** Están en `/opciones/portada-marino/`, **1** (con línea fina) y **2** (ultrafinas). **Eligió la 1: es la publicada.**
   Portada anterior (no borrar): la «portada final» en partículas (Max: «Publícala»; sale de la B «La corriente»): una corriente de partículas azul marino arma una nave grande y los tráileres maniobran en el patio;
   título centrado y muy fino, solo el logo en la bodega, movimiento propio **sin interactividad**. Sigue en `/opciones/portada-final/`; código en
   `historia/src/portada/` (usa la nave y la luz de `historia/src/reticula/`). Pidió: solo el símbolo (sin las letras i-MAX), «movimiento real del trailer», todo «real y coherente» y «mucho mas fino/elegante». La anterior, «Monumental» en puntos reticulados, sigue en `/opciones/portada-acomodo/`.
   **Cambio (Max, 2026-12-23): «prefieor sin el flujo de particulas, y la quiero mas institucional aun».** Ya no quiere la corriente de partículas en la portada. Las opciones A/B/C de `/opciones/portada-institucional/` no le gustaron: «se tiene que ver mucho mas institucional el diseño! […] que el flujo de las particulas se nomas para "construir"». **Regla: partículas solo mientras se construye la nave; después, ninguna.** **Después (mismo día) pidió la portada a color:** «opciones en donde el fondo es con color o colores […] un fondo con colores finos, que se vea elegante, y también donde la nave industrial sea con colores», y «que los colores se vean más masculinos, más profesionales y súper institucional» (nada rosado ni pastel), más «efecto de grabado […] sumamente profesional, institucional […] increíble y llamativo y muy elegante». **Lo último (mismo día), sobre la opción C «Trazo fino» de `/opciones/portada-institucional/`:** «quiero esta opción, pero con el dibujo a color, el fondo del mismo color que se ve. Y que las particulas vayan formando todo el dibujo. Todo muy institucional […] efecto de grabado (en inglés engraving o line halftone, semitono de líneas). […] que solamente una de las opciones tenga este efecto». De `/opciones/portada-dibujo/` eligió la **D, grabada**: «esta pero no veo que se forme con particulas ni el efecto de grabado». Corregida (los dos efectos bien notorios) en `/opciones/portada-grabado/`; la publicada se queda hasta que dé el visto bueno. **Al verla (mismo día):** «Ok, me gustó, pero lo quiero mejor sin el efecto de grabado. […] con el fondo de colores elegantes e institucionales. Por ejemplo, un azul que se vea elegante. Y en el cielo sí me gustaría que tuviera el efecto de grabado», con primero.com de referencia. Opciones A/B/C en `/opciones/portada-azul/`: no fueron. Dos opciones realistas, A (en esquina) y B (de frente), en `/opciones/portada-natural/`: **le gustó mucho la A**, con cambios. **De ahí salieron tres con la nave más cerca, en `/opciones/portada-cerca/`, y eligió la A: es la escena de la publicada.** Sus palabras: «la parte de atrás de la nave industrial el pasto no tiene el mismo efecto y detalle que el que está enfrente de la bodega, y quiero que sean iguales, que se vean finos», «que también se vea un poco más de cerca la nave industrial, se ve muy retirada. Pero es importante que se siga viendo algo del pasto». **Regla: el pasto se ve igual de fino atrás que adelante, la nave grande en la pantalla y siempre con pasto a la vista.** De las primeras dos siguen en pie estas palabras: «No quiero que se vea la avenida le quita mucha vista y amplitud a todo»: **sin avenida ni calle al frente**. Pidió «que el fondo se vea […] real», la bodega «mucho más compleja», jardín «que no tape la vía de los carros o camiones», casi nada de terreno alzado detrás, mucho cielo y nubes, «hiperreal». **Grabado solo en las nubes** («El cielo no») **y en el pasto**, como en primero.com, «hecho con partículas muy finas»; cielo del azul de primero.com, parejo. «Extremadamente fino y extremadamente institucional». **Regla: los efectos se tienen que notar a primera vista; sutil, para él, es que no están.**
   Portada anterior (se publicó unas horas; no borrar): **«La nave en operación»**, la opción A de «El parque en partículas» (Max: «Publica la opción A»). Estaba en
   `index.html` (`#inicio.parque3d`); el patio, la caseta, el tráfico y el techo que se abre por módulos son interactivos. Sin etiqueta. La B «La nave por capas» no se eligió;
   las dos siguen en `/opciones/portada-parque/`. Pidió «mas avanzadas, mas complejas, claro, limpio, muy fino y muy institucional»:
   **una sola nave industrial grande** como protagonista («Prefiero que se aprecie una nave industrial grande», con la referencia de su «Portada en puntos» A;
   el parque completo visto de lejos no), dibujada **solo con partículas azules, azul y blanco (sin amarillo)**. Palabras de Max: «quiero que se vea
   real el parque industrial con caseta y todo», «mucho más avanzado y elaborado», «no quiero que sea una historia con scroll. Ni que sea
   tipo video. Simplemente que se mantenga la misma toma, el mismo enfoque», «increíble, profesional e institucional». Interactivas
   con el cursor, el clic o el dedo, y los verbos del título son los controles. Sin créditos.
   Propuesta anterior (la rechazó, no era lo que buscaba; no borrar): «Portada real», en `/opciones/portada-real/`, una nave en foto. De ahí
   sigue en pie lo que pidió: «compleja, avanzado, profesional y real», «con razón de ser», cada efecto debe explicar algo del negocio.
   Propuesta anterior (la rechazó: «bastante genérico y cero profesional», aunque de ahí le gustó el estilo de partículas azules; no borrar): «Portada en puntos», en `/opciones/portada-puntos/`.
   Propuesta anterior (la pasó por alto, no borrar): **«Portada viva»**, en `/opciones/portada-viva/`:
   una sola toma en 3D sobre **fondo blanco con retícula de puntos**, sin scroll. **A «Parque vivo»** (maqueta con I, M, A, X
   en los techos, que se abren) y **B «Letras vivas»** (IMAX hecho de esferas que se deshacen y se rearman). Los verbos del
   título (rentar, comprar, construir) son los controles. Colores: tinta `#12243b`, amarillo `#ffc20e` y blanco. Guía:
   `docs/PORTADA-3D.md`. La prueba con recorrido (`/opciones/portada-historia/`) **no se borra**: Max quiere usar sus otros
   encuadres en las demás secciones.
10. **Las naves deben parecer las de IMAX** (salvo la portada, ver regla 9) (lámina blanca, techos de dientes de sierra, ladrillo rosa, columnas
   blancas, cortinas, escala mexicana), no centros de distribución de EE. UU. Al recrear con IA, **no modificar las
   bodegas reales**: usar sus tomas como referencia y cambiar solo cámara, luz o cielo.

## Cómo publicar (GitHub Pages)

- Repo: `git@github.com:maxmarqueza/iMAX.git` (en la Mac de Max el push funciona **solo por SSH**).
- El sitio se sirve desde la rama **`gh-pages`**. Para publicar:
  ```bash
  git push origin main && git push origin main:gh-pages
  ```
  Tarda ~1 minuto. Verificar con `curl -s https://grupoimax.mx/?nc=$RANDOM | grep -c "<algo nuevo>"`.
- El archivo `CNAME` (contenido `grupoimax.mx`) controla el dominio. No borrarlo.
- Terminar los mensajes de commit con una línea de coautoría si tu entorno la usa. Commits en español, describiendo
  el cambio para Max.
- `scrollcraft/` y `material-real/` están en `.gitignore` (archivos pesados/locales). No están en GitHub.

## Cómo probar antes de publicar

- Servidor local: `node tools/serve.mjs --root . --port 4173` (sin caché) y abrir `http://localhost:4173/`.
  No uses `python3 -m http.server`: atiende una petición a la vez y corta conexiones de video.
- Capturas automáticas con Chrome sin ventana (requiere `cd tools && npm install`, Google Chrome instalado):
  - `node tools/vista-shots.mjs <carpeta> 1440 900` y `... 390 844` → recorre todo el sitio y arma hojas de capturas.
  - `node tools/fluidez.mjs` → mide si el video de «De polvo a nave» corre a 30 fps sin cuadros perdidos.
  - `node tools/src4k.mjs` → confirma qué archivo de video carga cada pantalla (4K / 1440p / celular).
  - `?solo=<id>` en la URL muestra **solo esa sección** (ej. `/?solo=parque`); `?v=<seccion>-<letra>` activa una
    variante de vista previa (ver `fx/variantes.js`).
- Portada viva: `node tools/viva-hoja.mjs` (capturas paso a paso de A o B) y `node tools/viva-fluidez.mjs` (mueve el cursor,
  hace clics y cuenta cuadros lentos). Uso en `docs/PORTADA-3D.md`. Parque en partículas: `node tools/parque-hoja.mjs` (capturas; `OP=b` para la opción B).
  En celular, probar también 402×678 (el alto real de Safari en iPhone).
- Revisar siempre en computadora (1440×900) **y** celular (390×844) antes de publicar.

## Mapa rápido del código

- `index.html` — todo el contenido (secciones: `#inicio`, `#servicios`, `#anatomia`, `#parque`, `#proceso`, `#contacto` + pie).
- `styles.css` — estilos base y de cada sección (tokens en `:root`).
- `scrollcraft.js` / `scrollcraft.css` — motor heredado (ya no se usa para scroll; aún monta los textos `data-sc-cue`
  y los videos `data-sc-scrub`). **No editar**; los efectos propios van en `fx/`.
- `fx/core.js` — utilidades compartidas (`window.FX`), placa de letras IMAX, elección de video 4K/1440p/celular.
- `fx/auto.js` — **corazón del sitio actual**: reproduce cada sección sola al aparecer (portada, videos, tarjetas que caen, pie).
- `fx/marino.css` — **colores y letra de todo el sitio** (gris y azul marino); se carga al final.
- `fx/gris.css` — **el gris `#f0f3f4` liso (sin puntos) en todas las secciones menos la portada**; enmarca las fotos y videos que antes tapaban la pantalla.
- `fx/barra.css` (menú sobre la portada), `fx/portada.js` (portada anterior; solo la usan las páginas de `opciones/landing/`), `fx/replanteo.js`, `fx/cielo.js`, `fx/tiempos.js`, `fx/escala.js`, `fx/kinetic.js`, `fx/salida.js` — efectos por sección.
- `fx/sin-scroll.css` — deja cada escena de una pantalla y quita lo ligado al scroll.
- `fx/variantes.js/.css` — solo para las páginas de opciones (vista previa); sin `?v=` no cambian nada.
- `fx/letra.css` — **las letras por elegir** (`opciones/tipografia-2/`): con `?v=letra-a`, `-b` o `-c` se ve todo el sitio con esa letra; sin eso, `index.html` no carga nada de ellas. Las fotos quietas de la portada que usa esa página salen de `node tools/foto-carga.mjs real` (y `marino`). La imagen que sale al compartir el sitio: `node tools/og-portada.mjs`.
- `script.js` — `CONFIG` de contacto (vacío), menú, formulario → WhatsApp.
- `historia/` — portada 3D: el código va en `historia/src/` (lo de la portada viva en `historia/src/viva/`) y se junta en
  `historia/viva.js` con `node tools/build-historia.mjs` (**no editar `parque.js`, `capas.js`, `viva.js`, `toma.js` ni `historia.js` a mano**). El parque en partículas: `historia/src/parque/`,
  `historia/blender/parque*.py` y `historia/parque/`; su opción B, «por capas»: `historia/src/capas/`, `historia/blender/capas_*.py` y `historia/capas/`. La portada real:
  `historia/src/toma/` (página), `historia/blender/` (modelo y luz) y `historia/toma/` (imágenes). Guía: `docs/PORTADA-3D.md`.
- `historia/src/reticula/` y `historia/reticula*` — portada en puntos reticulados (la portada anterior, acomodo A; vista previa `opciones/portada-reticula/`, sin interactividad; Max eligió la A con fondo gris `#f0f3f4` liso, sin puntos, y título en letra muy fina). Tres acomodos con selector de azul, solo el logo en la bodega (Max no quiere las letras IMAX) y movimiento sin interacción: `opciones/portada-acomodo/`. Guía: `docs/PORTADA-3D.md`, sección 00.
- `historia/src/particulas/` y `historia/particulas*.js` — la misma nave en cientos de miles de partículas con flujo (vista previa `opciones/portada-particulas/`). Usa el modelo, la luz, el encuadre y el tráfico de `reticula`. Guía: `docs/PORTADA-3D.md`, sección 000.
- `historia/src/portada/` y `historia/portada*.js` — la portada anterior, en partículas (vista previa `opciones/portada-final/`), con la maniobra real de los tráileres. Guía: `docs/PORTADA-3D.md`, sección 0000.
- `historia/src/natural/` y `historia/natural*` — **la escena de la portada**, realista (es la vista `c`; vistas previas `opciones/portada-cerca/`, A/B/C, y `opciones/portada-natural/`, A/B; en el código son las letras c, d, e y a, b). Escena: `historia/blender/natural*.py`. Horneado: `tools/hornea-natural.mjs`; huellas de llanta: `tools/huellas-natural.mjs`; nubes: `tools/hornea-cielo.mjs`; respaldo en video: `tools/graba-natural.mjs`. Guía: `docs/PORTADA-3D.md`, sección 00000000000.
- `historia/src/carga/` y `historia/carga*` — **la entrada de la portada al cargar** (puntos blancos sobre azul y luego el color, como primero.com). La publicada usa su `carga.css` y sus puntos; `carga.js` ya solo corre en las vistas previas: `opciones/portada-entrada-2/` (la portada anterior, con la nave realista) y `opciones/portada-nave/`, 1/2, con la nave en puntos o en grabado (no fueron). Los estilos de la nave: `historia/src/carga/estilos.js`; lo que usan sale de `tools/traza-natural.mjs` (`historia/blender/natural_traza.py` y `natural_grabado.py`) y `tools/trazos-natural.mjs`; fotos fijas: `tools/foto-carga.mjs`. Guía: `docs/PORTADA-3D.md`, sección 0000000000000.
- `historia/src/marino/` y `historia/marino*` — **la portada publicada: la nave en partículas finas azul marino** (es la 1; vista previa `opciones/portada-marino/`, 1/2), con el paisaje realista. Partículas: `tools/particulas-marino.mjs`; fotos fijas: `tools/foto-carga.mjs marino`; respaldo en video: `tools/graba-marino.mjs`. Guía: `docs/PORTADA-3D.md`, sección 00000000000000.
- `historia/src/entrada/` y `historia/entrada*` — la entrada de la portada en `opciones/portada-entrada/`, A/B/C, que no gustaron. Imágenes ligeras: `tools/ligera-entrada.mjs`; líneas del plano: `tools/plano-entrada.mjs`. Guía: `docs/PORTADA-3D.md`, sección 000000000000.
- `historia/src/azul/` y `historia/azul*` — la nave a color, sin grabado, sobre fondo de color con el cielo grabado (vista previa `opciones/portada-azul/`, A/B/C, no fueron). Cielo: `tools/hornea-cielo.mjs`; respaldo en video: `tools/graba-azul.mjs`. Usa piezas de `dibujo` y `sobria`. Guía: `docs/PORTADA-3D.md`, sección 0000000000.
- `historia/src/dibujo/` y `historia/dibujo*` — el dibujo «Trazo fino» a color, formado por partículas (vistas previas `opciones/portada-grabado/`, la elegida, y `opciones/portada-dibujo/`, A/B/C/D). Usa la escena, la luz y el tráfico de `sobria`. Respaldo en video: `tools/graba-dibujo.mjs`. Guía: `docs/PORTADA-3D.md`, sección 000000000.
- `historia/src/color/` y `historia/color*` — la portada con fondo de color (solo en la Mac, sin publicar). Paletas: `historia/blender/insti_color.py`. Horneado: `tools/hornea-color.mjs`; respaldo en video: `tools/graba-color.mjs`. Guía: `docs/PORTADA-3D.md`, sección 00000000.
- `historia/src/insti/` y `historia/insti*` — la portada institucional con luz real; las partículas solo la construyen (vista previa `opciones/portada-institucional-2/`, A/B; base de la versión a color). Escenas: `historia/blender/insti*.py`. Respaldo en video: `tools/graba-insti.mjs`. Guía: `docs/PORTADA-3D.md`, sección 0000000.
- `historia/src/sobria/` y `historia/sobria*` — la portada sin flujo de partículas y más institucional (vista previa `opciones/portada-institucional/`, A/B/C, no gustaron). Respaldo en video: `tools/graba-sobria.mjs`. Guía: `docs/PORTADA-3D.md`, sección 000000.
- `historia/src/servicios/` y `historia/servicios*` — **«Qué hacemos» (`#servicios`)** en partículas, cuatro maquetas (opción A, publicada; vista previa `opciones/que-hacemos/`). Respaldo en video: `tools/graba-servicios.mjs`. Guía: `docs/PORTADA-3D.md`, sección 00000.
- `historia/src/obra/` y `historia/obra*` — **«De polvo a nave» (`#anatomia`), por aprobar** (vista previa `opciones/de-polvo-a-nave/`, A/B): nave sólida en tiempo real, con sol y sombras, que se forma del polvo. Luz: `node tools/luz-reticula.mjs oa` y `ob`; respaldo en video: `node tools/graba-obra.mjs a|b [alto]`.
- `historia/src/tarjetas/`, `historia/tarjetas*` — **la maqueta de «De polvo a nave»** (estudio de luz, `node tools/build-historia.mjs tarjetas`), con el pasto y las nubes grabadas de la portada. Se graba en video con `node tools/graba-tarjetas.mjs todo` (~6 min; `fotos` = solo las fotos) y sale a `historia/laminas/`. Páginas: `opciones/de-polvo-a-nave-3/`, que no gustó (`historia/laminas.css`, `historia/laminas-ver.js`) y la anterior `opciones/de-polvo-a-nave-2/`, que no gustó (`historia/tarjetas.css`, `historia/tarjetas-ver.js`, videos en `historia/tarjetas/`).
- `historia/src/lamina/` y `historia/etapas*` — **«De polvo a nave» con la escena y el motor de la portada**, vista previa anterior, `opciones/de-polvo-a-nave-4/`, A/B/C (Max pidió fotos en su lugar). Escena por etapas: `historia/blender/lamina.py` (importa la de la portada sin tocarla); nubes: `tools/hornea-nubes-lamina.mjs`; video: `node tools/graba-lamina.mjs <carpeta del horneado> <toma>` (`CIELO=azul` o `gris`). Página: `historia/etapas.css`, `historia/etapas-ver.js`; videos en `historia/etapas/`.
- `historia/orden*` — **«De polvo a nave» con los dibujos propios y estructura nueva, por elegir en `opciones/de-polvo-a-nave-7/`, A/B/C** (`historia/orden.css`, `historia/orden-ver.js`; dibujos nítidos y sin partículas en `historia/orden/`, salen de `node tools/graba-orden.mjs <carpeta del horneado> <toma> <azul|gris>`). Usa la base de `historia/etapas.css`.
- `historia/relieve*` — **«De polvo a nave», acomodos con las fotos (Max prefirió los dibujos), `opciones/de-polvo-a-nave-6/`, A/B/C** (`historia/relieve.css`, `historia/relieve-ver.js`; solo fotos. `tools/graba-polvo.mjs`, `historia/polvo/polvo*.mp4` y `historia/polvo/trazo-*` ya no se usan: Max no quiso el polvo). Usa las fotos y estilos de la siguiente.
- `historia/polvo*` — «De polvo a nave» con fotos, primera vista previa, `opciones/de-polvo-a-nave-5/`, A/B (`historia/polvo.css`, `historia/polvo-ver.js`, fotos en `historia/polvo/`; la base de los tarjetones es `historia/etapas.css`). Originales en 8K en `scrollcraft/polvo-8k/` (solo en la Mac). Guía: `docs/FOTOS-SECCIONES.md`.
- `tools/logo.mjs` — **el logo**: de sus medidas salen todos los archivos (`img/simbolo*`, `img/icono*`, `historia/reticula/simbolo.*`, `logo-oficial/`).
- `media/` videos (3 tamaños cada uno), `img/` imágenes y logos, `opciones/` páginas de vista previa para Max.
