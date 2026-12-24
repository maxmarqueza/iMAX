# Portada en 3D

Todo se hace por código, en la Mac de Max: cambiarla **no cuesta créditos**.
**La publicada es la nave en partículas azul marino, opción 1** (Max, 2026-12-23: «1»), en `index.html`: sección 00000000000000. Usa la escena natural, vista `c` (sección 00000000000), y la entrada al cargar (sección 0000000000000); el archivo que corre es `historia/marino.js`, no `carga.js` ni `natural.js`. Antes estuvo unas horas la misma escena con la nave realista. Antes estuvieron la portada en partículas (sección 0000) y «Monumental», en puntos reticulados (sección 00). El azul sale de `--tin` en `historia/reticula.css` (`.acomodo`).
Páginas de vista previa:

- **La nave en partículas azul marino** (2026-12-23; **la 1 es la publicada**): `/opciones/portada-marino/`, opciones 1 y 2. Sección 00000000000000.
- **El parque en partículas** (anterior, 2026-12-22): `/opciones/portada-parque/`, una nave grande en azul y blanco, una sola toma, opciones A y B. Sección 0.
- **Portada real** (2026-12-22, anterior; no era lo que Max buscaba): `/opciones/portada-real/`, una sola toma realista. Sección 0a.
- **Portada en puntos** (2026-12-22; Max: «se ve bastante genérico y cero profesional»): `/opciones/portada-puntos/`, opciones A y B.
- **Portada viva** (2026-12-22, anterior): `/opciones/portada-viva/`, un solo encuadre, opciones A y B.
- **Prueba con recorrido** (2026-12-21): `/opciones/portada-historia/`. Max ya no la quiere como portada, pero **sus encuadres se
  guardan para otras secciones**. Su guía está en la segunda mitad de este archivo.

# 00000000000000. La nave en partículas finas azul marino (publicada el 2026-12-24, opción 1)

Página: `/opciones/portada-marino/`, opciones **1** «Partículas y línea fina» y **2** «Partículas ultrafinas» (`?solo=1|2` deja una sola; `?una` no se repite; `?foto` enseña la foto fija). Max: «quiero que me des ahora 2 opciones donde el dibujo de la nave industrial aparezca hecha de particulas finas del azul marino que habiamos usado al ultimo. Se tiene que ver muy insitucional y fino» y «se mantiene tood el fondo, el jardin, cielo y nubes». **Regla: el cielo, las nubes, el jardín y las lomas son los de la portada publicada; solo la nave, el patio, los tráileres, la gente y las banderas van en azul marino `#0c2249` sobre papel casi blanco.** El camino de atrás es parte del paisaje.

- **Las partículas** se acomodan antes, una por una, con `node tools/particulas-marino.mjs` (sin nada: todo a la vez, ~40 s; `linea-ancha`, `fina-alta`… hace una sola; `trama` la de los tráileres). Cada una se separa de las demás según qué tan oscuro es ese lugar (puntillismo de Voronoi), así que nunca se ve retícula ni arena. Hay tres juegos por opción, según el tamaño de la pantalla: `ancha`, `media`, `alta`. Las densidades y curvas están en `MODO` y tienen que coincidir con `OPCION` en `historia/src/marino/motor.js`.
- **1:** 122 mil partículas y contornos muy delgados. **2:** 284 mil, sin contornos: las sombras salen solo de lo juntas que están.
- **Lo que se mueve** (tráileres) se puntea en la tarjeta de video con la luz del tráiler realista y una trama de puntos (`trama.bin`) pegada a la lámina, para que los puntos viajen con él. La gente va en silueta.
- **La entrada** es la misma de la portada publicada (`historia/src/carga/puntos.js`): puntos blancos sobre azul y luego el color, con la nave ya hecha de partículas. Se probó que las partículas volaran a su lugar: la nave se deslavaba a la mitad; no volver a eso.
- **Después no hay flujo ni cortes:** el patio trabaja 92 s seguidos y empata con su principio (`fija` en `historia/src/natural/vida.js`).
- **En `index.html`:** `#inicio` con clase `marino`, `data-estilo="linea"` y `historia/marino.js` (la 2 sería `fina`). Sin JavaScript manda `historia/natural-fija.css`; sin aceleración gráfica, el video de respaldo.
- **Empieza sin esperar a todo** (`trae()` en `motor.js`): los puntos blancos salen en cuanto llegan los datos, las nubes, el recorte de la nave y una imagen mínima (`-q`); la imagen buena, las partículas, la letra y lo que se mueve se van sumando mientras corren. El color no abre hasta que ya están las partículas (tope, `TOPE`: 2.6 s): si abriera antes se vería un instante la nave realista.
- **Las descargas van en tres turnos** (`pide()` en el primer renglón del `<head>`): lo chico que hace falta para empezar; partículas e imagen buena; y al final, lo que se mueve. Si cambia el `?v=` de un archivo, cambiarlo también ahí o se baja dos veces.
- **Lo pesado de las secciones de abajo espera a la portada:** al terminar la entrada, `marino.js` pone `cg--fin` y entonces `fx/auto.js` pide los videos, el cartel y el polvo de «De polvo a nave» (`fx--sigue`); si bajan antes, se piden en ese momento. Pedidos junto con la portada la retrasaban un segundo con internet de 10 Mbps (el color abría a los 2.6 s; ahora, a los 1.6). **Todo video o imagen pesada que se agregue abajo debe esperar igual** (`sigue` en `fx/auto.js`, o `loading="lazy"`).
- **La primera visita** es la más pesada, porque la tarjeta de video prepara los dibujos: antes de empezar solo se preparan los seis indispensables; los otros diez se crean enseguida (`X.arma`) y se estrenan de uno en uno, uno por cuadro (`X.entibia`). Se probó crearlos después de empezar: trababa los puntos blancos de 50 a 180 ms; no volver a eso.
- **Respaldo en video:** `node tools/graba-marino.mjs ancha` y `alta` (~1 min cada una). Dura 30.7 s, empieza en el mismo instante que la foto fija que va debajo y se funde al repetirse. **La curva de color va marcada como sRGB**: con bt709 el azul sale más claro que el de la página. En celulares bajitos se ancla arriba para que las nubes no queden detrás de la frase. Para verlo: `?video`.
- **Para revisar:** `?una`, `?video`, `__cg.info()` (cuándo pasó cada cosa: `sale`, los puntos; `abre`, el color; `viva`, terminada).
- Fotos fijas: `node tools/foto-carga.mjs marino`. Juntar: `node tools/build-historia.mjs marino`.

# 0000000000000. La portada al cargar (la entrada de la publicada), y la nave en puntos o en grabado (vista previa, no fueron)

**En `index.html`** (desde el 2026-12-24 con `historia/marino.js`, sección de arriba; `carga.js` quedó solo en las vistas previas)**:** `#inicio` con `data-carga`, sin `data-repite`. Lo de la primera imagen se pide en el primer renglón del `<head>` (`window.__pide`); la letra no detiene la página (`data-letra`). `<html>` trae `cg` desde el principio: mientras no llegue `cg--texto`, el menú espera (`fx/barra.css`), salvo que ya vayan bajando; se quita solo a los 5 s si algo falla. Sin JavaScript manda `historia/natural-fija.css`. «Qué hacemos» (`historia/src/servicios/app.js`) se prepara hasta que empiezan a bajar: armarla junto con la portada la trababa.

Páginas: `/opciones/portada-nave/` (**1** en puntos, **2** en grabado; `?solo=1|2` deja una sola) y `/opciones/portada-entrada-2/` (la misma entrada con la nave realista; `?estilo=puntos|grabado`). En las dos: se repite sola; `?una` corre una vez, como en el sitio; `?video` enseña el respaldo; `__cg.fijo(ms, conTexto, t)` la detiene para capturas: `ms` desde que empiezan los puntos y `t`, el segundo de la portada (antes de ver la obra, detenerla una vez en `t` = 8). Con dos opciones en la página, `__cgs` las trae todas y solo corre la que más se ve.

**La entrada**
- **Medidas de primero.com al cargar, cuadro por cuadro:** azul parejo; primero los puntos **blancos**, según la luz de la imagen (retícula en el cielo, más juntos donde hay luz, nada en lo oscuro); luego el **color**, entre los puntos; al final menú y título, la frase, y el botón que crece desde un punto.
- **Un solo lienzo** (`puntos.js`): la escena se dibuja una vez, se copia dentro de la tarjeta de video y cada cuadro es una sola pasada ligera (azul, puntos blancos y escena). Cada punto tiene su turno (matriz de 16×16, un punto por px) y aparece poco a poco. Al terminar, el último cuadro es idéntico a la portada viva, que arranca despacio: no hay corte.
- **Tiempos** (`app.js`): `PUNTOS` 840 ms, `ABRE` 620 (el color empieza antes de que acaben los blancos), `LLENA` 960. Los dos avances son parejos; lo suave lo pone cada punto. **No volver a suavizar el avance completo:** se notaba una pausa entre los blancos y el color.
- **Para que no se trabe** (`motor.js`): las imágenes se abren en un hilo aparte (`obrero.js`, va dentro de `carga.js`), suben por rebanadas al final de cada cuadro (`trabaja`) y todo se dibuja una vez antes de moverse (`calienta`). Mientras corre no llega nada pesado.
- **`historia/carga.css`**: el azul y la retícula de la espera desde el primer instante, sin JavaScript. `--punto` sale de `--lado`, que pone la página en su primer renglón para que cada punto caiga en puntos de pantalla enteros. `AZUL` (`app.js`), `carga.css` y `theme-color` van iguales a lo alto del cielo (`#005fc6`).
- **Medido:** de los puntos a la portada completa, 1.6 s. Empieza a los 0.45 s en computadora con lo guardado, a los 0.65 s con 9 Mbps y a los 1.1 s en celular con 4 Mbps; la retícula se ve antes. Sin cuadros perdidos, tampoco con la computadora cuatro veces más lenta.

**La nave** (`estilos.js`; cambia los programas de `natural` por partes y avisa si algo ya no está)
- **De qué es cada punto de la imagen** viene en `historia/natural/c-*-t.webp` (rojo: clase ×16; azul: si es de la nave). Clases: 1 y 2 muros de frente y de lado, 3 pisos y losas, 4 techos inclinados, 5 piedra, 6 y 7 vidrio, 8 patio y plaza, 9 agua, 10 logotipo, 11 plantas de la terraza, 12 cantos delgados.
- **1, en puntos:** retícula de 2.5 px (1.67 en celular); entre punto y punto se asoma el azul del cielo. Los puntos blancos de la entrada que dibujan la nave **son** sus puntos: cada uno toma su color en su lugar. Los logotipos van lisos.
- **2, en grabado:** colores planos (`-g`), sombra en rayas finas que siguen la perspectiva (`-s` dice cuánta), contornos (`historia/entrada/plano-*.bin`; tráileres y gente, `historia/natural/trazos.bin`). La tinta es el mismo color de cada pieza, más oscuro: **nada de azul marino** (Max). Medidas en `medidas`.
- **Si cambia la escena:** `node tools/traza-natural.mjs c-ancha c-alta`, `node tools/trazos-natural.mjs`, `node tools/ligera-entrada.mjs` y `node tools/foto-carga.mjs`; subir `VT` en `motor.js` y los `?v=` de las páginas.
- **Sin aceleración gráfica** cada opción se queda en foto fija (`historia/natural/c-*-puntos.webp` y `-grabado.webp`): el video se graba cuando Max elija.

- **Max usa Safari y Chrome en la Mac:** probarla en los dos.
- Juntar: `node tools/build-historia.mjs carga`.
- **Para cambiar la nave del sitio por otro estilo:** en `#inicio`, `data-estilo="…"`; pedir sus archivos en el primer renglón del `<head>` (`archivos()` en `motor.js` dice cuáles) y grabar el video de respaldo con esa nave (como `tools/graba-natural.mjs`) y ponerlo en `enVideo()`.

# 000000000000. La entrada: lo que se ve mientras carga la portada (A/B/C, no gustaron, 2026-12-23)

Página: `/opciones/portada-entrada/` (`?solo=A|B|C` una sola; `?una` no se repite; `?sinhilo` la corre en la página; `?video` enseña el respaldo). Es la misma portada `c`, con otra forma de cargar y una pantalla encima.

- **`historia/src/entrada/pantalla.js`**: dibuja la entrada. Tres tipos: `azul` (A), `horizonte` (B) y `plano` (C); sus tiempos están en `TIEMPO`. Los puntos van cada 2.5 px (2.35 en celular), con turno ordenado; primero brotan con el color de la imagen mínima y, cuando la portada está lista, cada punto se vuelve una ventana a ella y se cierran los huecos. Mientras espera, una ola suave los recorre. Empieza en `#005fc6`, el azul de lo alto del cielo, que ya puso `historia/entrada.css`: **si cambia el cielo, cambiar los dos y `theme-color`**.
- **`obrero.js` y `reloj.js`**: corre en un hilo aparte para no trabarse mientras se arma la portada; si el navegador no puede, corre en la página.
- **`motor.js`**: el motor de la portada, cargado por pasos: primero terreno, estructura y orden de construcción en versión ligera; la nave terminada y los tráileres llegan después. B espera a la nave terminada (`en` en `TIEMPO`).
- **`app.js`**: los momentos, las repeticiones y el paso de una sección a otra (una sola portada en vivo). **`historia/entrada.css`**: el menú y el título entran con `en--texto`.
- **Imágenes ligeras:** `node tools/ligera-entrada.mjs` (después de hornear; `--minimas` solo las mínimas). **Líneas del plano:** `node tools/plano-entrada.mjs` (usa `historia/blender/plano.py`; un minuto). Todo sale a `historia/entrada/`. Juntar: `node tools/build-historia.mjs entrada`.
- **Para ponerla en el sitio:** `#inicio` con `en` y `data-entrada`; `entrada.css` después de `natural.css`; pedir las imágenes desde el primer renglón (`window.__pide`, como en la vista previa); `theme-color` `#005fc6`; que el menú fijo (`.top.sobre-azul`) espere a `en--texto`; dejar el texto a la vista sin JavaScript; y en ventanas bajitas, el acomodo del video de `natural/app.js`.

# 00000000000. Portada natural (la portada actual, 2026-12-23)

**En `index.html` está la vista `c`** (la A «Más cerca» de `/opciones/portada-cerca/`): `#inicio` con `class="reticula reticula--lisa acomodo acomodo--a sobria natural" data-op="c"`. Sin JavaScript usa `historia/natural-fija.css`; el menú blanco sobre el cielo está en `fx/barra.css` (`.sobre-azul`) y el color de la barra del celular, en `script.js`. Al cambiar algo horneado, subir el `?v=` en `motor.js` (`V`), `app.js` (video), `natural.css`, `natural-fija.css`, `index.html` y las dos páginas de vista previa. **El logo** entra a la escena desde `img/simbolo.svg` al hornear: si cambia, `node tools/logo.mjs`, luego `node tools/hornea-insti.mjs moviles` (la caja de los tráileres en movimiento), `node tools/hornea-natural.mjs c-ancha c-alta moviles`, los dos videos, `node tools/graba-servicios.mjs a` y la imagen de compartir.

**La vista previa: `/opciones/portada-cerca/`, opciones A, B y C** (salen de la A de `/opciones/portada-natural/`, que a Max le gustó: la nave más cerca y el pasto igual de fino atrás que adelante). En el código son las letras `c` (A, más cerca), `d` (B, a ras del pasto) y `e` (C, desde lo alto); `?solo=a|b|c` deja una sola. Mismo motor, misma escena; todo lo de abajo aplica a las dos páginas.

Página: `/opciones/portada-natural/` (`?solo=a|b` una sola; `?fijo=1` la detiene para capturas con `__na.a(0, segundos)`; `?video` muestra el respaldo). Dos vistas de la misma nave, cada una con su encuadre de computadora y de celular: `a-ancha`, `a-alta`, `b-ancha`, `b-alta`. **Sin avenida: no volver a ponerla.**

- **Escena (Blender, `historia/blender/`):** `natural.py` (planta, edificios, jardín; cámaras en `CAM`, lomas del frente en `LOMAS`, dónde el pasto es dorado en `UMBRAL` y `LUZ_LOMA`), `natural_real.py` (materiales, pasto, árboles, cielo), `natural_luz.py` (sol de cada vista en `SOLES`, exposición, blancos). Usa piezas de `insti*.py`.
- **Pasto igual hasta el horizonte:** a partir de `D0` metros el terreno se mide en abanico (`abanico()` en `natural.py`, y otra vez en `campo()` de `glsl.js`): lomas, tono, renglones, matas, puntitos, viento y sombras conservan su tamaño en la imagen. Las matas se siembran por lugar de la imagen, no por metro (`parejo()`), y crecen con la distancia. Atrás no va arboleda: solo unos árboles sueltos, puestos por columna de la imagen (`ARBOLES`).
- **Encuadre nuevo:** agregar la toma en `CAM`, `LOMAS`, `ARBOLES`, `TANQUE` (`natural.py`), `CERCA` (`natural_real.py`), `marco` (`opciones.js`), nubes (`hornea-cielo.mjs`) y foto fija (`natural.css`). Que las lomas no tapen el patio y que el muro con el logo quede completo entre el 6 % y el 94 % del ancho en celular.
- **Pasto siempre a la vista:** Max pidió que al acercar la nave no se pierda el pasto. `horizonte()` (`opciones.js`) sube la nave en ventanas bajitas hasta dejar `pasto` (parte de la altura de la pantalla) debajo del jardín, sin que el techo toque el texto. `pie` y `alto` (en `marco`) son dónde termina el jardín y cuánto sube el techo desde el horizonte, medidos sobre el ancho de la imagen: **si cambia una cámara, volver a medirlos**. Probar 1920×950, 1512×855 y 1366×650.
- **Orilla del campo:** el terreno (`rejilla`, `r1`) termina donde terminan las matas; si sigue más allá, en el horizonte sale una raya clara.
- **Pasto:** los surcos salen de `fase()` / `surco()`: se ven del mismo ancho de cerca a lejos. `PEGA` reparte los renglones en las laderas que dan la espalda; las matas son cortas y casi no hay entre renglones, para que la línea se vea limpia. `PASO` es la separación, `VER` los colores. `motas()` siembra las partículas sobre cada cresta. Hasta `CERCA` metros de la cámara son hojas y flores sueltas; ese primer plano se ve terminado siempre, no cambia con la obra.
- **Piso del patio:** el terreno baja en `HUECO` y encima va una losa exacta con las rampas. El hueco tiene que quedar siempre debajo de la losa o de la nave; si asoma, se ve una raya oscura o un hoyo negro.
- **Hornear:** `node tools/hornea-natural.mjs c-ancha d-ancha e-ancha c-alta d-alta e-alta` (de 1 a 3 minutos cada una con la Mac desocupada; `moviles` si cambian andenes, caseta o rampas; `--solo-mapa` si solo cambió el orden en que aparecen las piezas). Deja en `historia/natural/` cada vista en tres momentos (`-v` terreno vacío, `-e` estructura, `-f` terminada), el orden en que aparece cada punto (`-m`) y la cámara (`.json`). Prueba rápida: `--ancho 1440 --muestras 8` (un minuto), o un recorte con `DETALLE` en `natural_ver.py`.
- **Tráileres:** las costillas de la caja las dibuja la página (`raya()` en `glsl.js`), porque como malla se veían quebradas. Rutas en `historia/src/natural/rutas.js` (llegan y se van por atrás de la nave, carriles en `ACCESO`, horario en `HORA`, ciclo de 92 s que se enseña en tres vueltas). Si cambia una ruta: `node tools/huellas-natural.mjs` y volver a hornear, porque las huellas de llanta van pintadas en el piso.
- **Nubes:** `node tools/hornea-cielo.mjs real-a-ancha real-a-alta real-b-ancha real-b-alta` (y las mismas con c, d y e) hornea volumen y luz (`-n`); los puntitos se dibujan en la página (`fsCielo` en `glsl.js`; separación en `li`, `motor.js`). Se apartan solas del título y del menú; en celular rodean cada renglón (`lineas` en `app.js`, `lin` en `fsCielo`), para que nunca pasen sobre las letras.
- **Luz del campo:** `campo()` en `glsl.js` pasa sombras de nube y rachas de viento solo sobre lo verde y lo dorado; `verde` (en `motor.js`) abre los verdes hondos.
- **Colores del cielo y encuadre:** `historia/src/natural/opciones.js`. **Gente, banderas y tiempos:** `vida.js`.
- **Después de cualquier cambio:** `node tools/build-historia.mjs natural`, subir el `?v=` de la página y `V` en `motor.js`, y volver a grabar el respaldo: `node tools/graba-natural.mjs c-ancha 27` (y las otras; un minuto cada una). En ventanas bajitas el video se recorta con el mismo `horizonte()`.
- Al fotografiarla, esperar casi un segundo: la portada aparece con un fundido y antes los blancos salen apagados.

# 0000000000. La nave sobre azul con cielo grabado (vista previa, 2026-12-23)

Página: `/opciones/portada-azul/` (`?solo=a|b|c`, `?fijo=1` con `__az.a(0, segundos)`, `?video`, `?nivel=0.5`; para probar encuadres: `?alto=`, `?an=`, `?ab=`, `?giro=`). Código en `historia/src/azul/`; se junta con `node tools/build-historia.mjs azul`. Usa la escena, las piezas de color y el reparto de puntos de `dibujo`, y el tráfico de `sobria`.

- **Colores:** `color` en `opciones.js` (cielo, patio, suelo, nube, sierra, sol, sombra, partículas en vuelo, rayas). El CSS repite tres de ellos para el instante antes de que cargue: si cambian, cambiar los dos.
- **Cielo:** `node tools/hornea-cielo.mjs [ancho | alto | sierra]` hornea nubes con volumen y sol de la derecha, y la sierra con su arboleda (`historia/azul/*.webp`, en gris: arriba la luz, abajo cuánto tapa). El grabado se dibuja en vivo en `FC` (`glsl.js`): líneas parejas que se levantan con el volumen de la nube y engruesan con su luz. `lib` despeja las letras del título.
- **Movimiento:** el buril (`X.buril`) graba de izquierda a derecha en 4 s; las nubes avanzan con dos copias que se turnan, así repite sin salto; en los últimos 2.6 s las líneas adelgazan.
- **Nave:** `alumbra()` mezcla sol y sombra; la lámina lleva nervaduras. Líneas macizas con `maciza: true` (`siembra.js`). La sombra de los vehículos es su silueta aplastada (`VS`, `FS`).
- **Video de respaldo:** `node tools/graba-azul.mjs a|b|c [alto] [crf]`. Regrabar si cambia algo y subir `VER` en `app.js` y `motor.js`.

# 000000000. El dibujo «Trazo fino» a color (vista previa, 2026-12-23)

Páginas: `/opciones/portada-grabado/` (la elegida) y `/opciones/portada-dibujo/` (`?solo=a|b|c|d`, `?fijo=1` con `__di.a(0, segundos)`, `?video`, `?nivel=0.5`). Código en `historia/src/dibujo/`; se junta con `node tools/build-historia.mjs dibujo` (también arma `dibujo-obrero.js`). Usa la escena, la toma y el tráfico de la opción C de `sobria`, y su hoja de luz `historia/sobria/luz-c.webp`: si cambia esa escena, volver a correr `node tools/luz-reticula.mjs nc`.

- **Color:** `colores.js` decide qué pieza es cada cara (muro, franja, vidrio, cabina…) y `opciones.js` le pone su color por opción (`pal`), y qué tan cerrados van los puntos encima (`T`).
- **Formación:** `turno()` en `glsl.js` dice a qué segundo **llega** cada punto: piso, nave de izquierda a derecha y de abajo hacia arriba, y al final el patio (`PATIO`). El viaje dura entre 1.7 y 5.2 s (`viaja()`), así desde el primer instante se ve la nube completa. Al llegar, atrás aparece la superficie. A los 8 s está completo; cada vuelta dura 23.8 s (`VUELTA`, un tercio del ciclo del patio) y en los últimos 2.2 s se deshace. Los tráileres cambian de lugar cuando no se ven.
- **Grabado (D):** `grabado: 1`. Todo el tono lo hacen las líneas: `surco()` da su dirección en cada cara, `buril()` su grueso según la sombra, y `D` (en `FB`) el tono de cada pieza. `alineado()` hace que cada partícula caiga sobre su línea. Separación en `motor.js` (`sep`, px de pantalla). El brillo que las adelgaza: `brillo()` en `app.js`. Se probaron líneas onduladas (la nave se veía torcida) y horizontales (parecían lámina).
- **Video de respaldo:** `node tools/graba-dibujo.mjs a|b|c|d [alto]` (una vuelta, 24 fps). Regrabar si cambia algo; subir `VER` en `app.js`.

# 00000000. Portada con fondo de color (sin publicar, 2026-12-23)

Página: `/opciones/portada-color/` (`?solo=a|b|c`, `?fijo=1` con `__in.a(0, segundos)`, `?video`). Usa las dos naves, el orden de construcción y las partículas de la sección 0000000; cambia la luz y el dibujo.

- **Paletas y luz:** `historia/blender/insti_color.py` (`PAL`: fondo de arriba a abajo, color de cada material, sol, cielo y lámparas). El piso sale transparente, solo con su sombra, para que se vea el fondo que pinta la página. Prueba rápida: `insti_color_ver.py`; final: `insti_color_hornea.py`.
- **Página:** `historia/src/color/` (`glsl.js`, `motor.js`, `app.js`); tiempos y encuadres son los de `historia/src/insti/`. Estilos: `historia/color.css` (los mismos colores del fondo, para antes de que cargue).
- **Grabado:** `BURIL` y `ROSETA` en `historia/src/color/glsl.js`. La dirección de las líneas sale del canal azul de `historia/insti/*-m.webp` (qué cara es cada punto: `caras()` en `insti_hornea.py`; alrededor del logo no hay líneas). Separación de líneas: `trazo` en `motor.js`; tejido del fondo: `rosa` y `rosaF`.
- **Hornear de uno en uno.** El 2026-12-23, con cuatro Blender a la vez, la Mac se trabó y hubo que reiniciarla.
- **Si cambia una paleta:** `node tools/hornea-color.mjs [acero|grafito|marino] [ancha|alta]`, `node tools/build-historia.mjs color`, `node tools/graba-color.mjs <paleta> [alto]`, igualar el fondo en `historia/color.css` y subir el `?v=`.

# 0000000. Portada institucional con luz real (vista previa, 2026-12-23)

Página: `/opciones/portada-institucional-2/` (`?solo=a|b` una sola; `?fijo=1` la detiene para capturas con `__in.a(0, segundos)`; `?video` muestra el respaldo en video). Las partículas solo construyen la nave.

- **Escena (Blender, `historia/blender/`):** `insti.py` (la nave, la sede de la A, el pórtico de la B, andenes, árboles), `insti_luz.py` (cámaras de computadora y celular, sol y el revelado a una sola tinta: t = .94 es el gris de la página), `insti_ver.py` (prueba rápida), `insti_hornea.py` (imágenes finales, orden de construcción y destino de cada partícula), `insti_moviles.py` (tráiler, gente y lo que los tapa).
- **Página (`historia/src/insti/`):** `opciones.js` (encuadre, banderas, agua, recorridos de la gente), `vida.js` (tiempos: construcción, patio y cierre), `glsl.js` (dibujo), `motor.js`, `app.js`. El patio usa las maniobras de `historia/src/sobria/maniobras.js`.
- **Archivos (`historia/insti/`):** por cada vista, `-f.webp` (terminada), `-e.webp` (estructura), `-m.webp` (orden), `.bin` (partículas), `.json` (cámara); `.mp4` y `.webp` son el respaldo sin aceleración gráfica.
- Si cambia la escena: `node tools/hornea-insti.mjs` (unos 90 segundos; `moviles` si cambian los tráileres o los andenes). Después: `node tools/build-historia.mjs insti`, `node tools/graba-insti.mjs a|b [alto]` y subir el `?v=`.

# 000000. Portada institucional, sin flujo (vista previa, 2026-12-23; no gustó)

Página: `/opciones/portada-institucional/` (`?solo=a|b|c` una sola; `?fijo=1` la detiene para capturas con `__so.a(0, segundos)`; `?video` muestra el respaldo en video). Código en `historia/src/sobria/`:

- `opciones.js`: las tres opciones (escena, cámara de computadora y de celular, tamaño del punto, techo, barrido de luz). `limpio()` deja lisos el piso y los muros claros. `fachada.js`: el edificio de la B.
- `maniobras.js`: el ciclo del patio (unos 71 segundos, cuatro viajes) con el manejo real de `portada/maniobra.js`. `vida.js`: el armado y todo lo que se mueve. `piezas.js`: tráileres, autos, gente.
- `reparte.js`, `glsl.js`, `motor.js`, `app.js`: puntos, dibujo y página. Usa la siembra de `portada/siembra.js`.
- Si cambia una escena: `node tools/luz-reticula.mjs na` (`nb`, `nc`). Después: `node tools/build-historia.mjs sobria` y `node tools/graba-sobria.mjs a|b|c [alto]` (el video para navegadores sin aceleración gráfica), y subir el `?v=` en la página.

# 00000. «Qué hacemos» en partículas (publicada la A, 2026-12-22)

Está en `index.html` (`#servicios`). Vista previa: `/opciones/que-hacemos/` (`?sitio=a|b` la muestra después de la portada; `?fijo` la detiene para capturas con `__sv.avanzar(0, segundos)`). Código en `historia/src/servicios/`:
`lotes.js` (las cuatro maquetas), `vida.js` (lo que se mueve), `reparte.js` (partículas, lo tapado y el emparejado de la B), `glsl.js`, `motor.js`, `app.js` (los relojes) y `ajustes.js` (tiempos y tamaños).
Se junta con `node tools/build-historia.mjs servicios`. Si cambia la forma de una maqueta, antes: `node tools/luz-reticula.mjs s0` (a `s3`).

# 0000. Portada final en partículas (la portada anterior, 2026-12-22)

Estuvo en `index.html` (`#inicio.acomodo--final`) hasta el 2026-12-23. Vista previa: `/opciones/portada-final/` (`?fijo` la detiene para capturas con `__ret.avanzar(0, segundos)`; `?nivel=.6` dibuja menos partículas). Sale de la opción B de la sección 000, con motor propio en `historia/src/portada/` para no cambiar las vistas previas anteriores. Usa la nave de `historia/src/reticula/nave.js` con `simbolo: true`.

- `ajustes.js`: todo lo que se mueve con un número (tamaño de partícula, onda, ciclo, corrientes, encuadre y qué va fijo en la escena).
- `maniobra.js`: el manejo de los tráileres. Se avanza con volante y velocidad, y la caja sigue a la quinta rueda; por eso no se desliza. `llegada(t)` y `salida(t)` dan la posición; `RUTAS` las líneas punteadas del piso.
- `vida.js`: el reloj de todo (tráileres, cortinas, plumas, gente, montacargas, autos y el techo que se abre). `piezas.js`: las piezas que se mueven.
- `siembra.js` y `reparte.js`: reparten las partículas parejas, guardando distancia entre ellas; corren aparte (`obrero.js` → `historia/portada-obrero.js`). Primero llegan las corrientes, para que la página arranque al instante, y luego la nave.
- `glsl.js` y `motor.js`: el dibujo. `corriente.js`: los hilos que rodean la nave.
- Si cambia la escena o un tráiler fijo: `node tools/luz-reticula.mjs p`. Después: `node tools/build-historia.mjs portada`, y subir el `?v=` en la página (y `VER` en `motor.js`).

# 000. Portada en partículas con flujo (vista previa, 2026-12-22)

Página: `/opciones/portada-particulas/` (`?v=a|b` sola; `?fijo` la detiene para capturas con `__ret.avanzar(0, segundos)`; `?nivel=.6` dibuja menos partículas). Es la misma nave, encuadre, luz y tráfico de la sección 00; solo cambia el dibujo.

- `historia/src/particulas/siembra.js` reparte las partículas al azar sobre cada cara y cada línea: más donde hay más tinta o más sombra, medido en pantalla (unas 850 mil en computadora y 220 mil en celular). `reparte.js` junta los tres lotes y corre en un proceso aparte (`obrero.js` → `historia/particulas-obrero.js`), para no detener la página.
- `corriente.js` los caminos por donde corren las corrientes: la carga (calle → caseta → andenes) y los hilos que rodean la nave. `modos.js` los ajustes de cada opción (tamaño, polvo de las orillas, onda, corrientes y `ciclo`: segundos armada, deshaciéndose y en partículas). El ciclo lo lleva `fase` en `motor.js`.
- `glsl.js` y `motor.js` el dibujo. No hay simulación: cada partícula calcula su lugar con el tiempo, así nunca se atrasa. Un cuerpo invisible tapa lo que queda atrás.
- Si cambian `nave.js`, `piezas.js` o `atlas.js`, primero la luz (sección 00). Después: `node tools/build-historia.mjs particulas`, y subir el `?v=` en la página (y el del obrero en `motor.js`).

# 00. Portada en puntos reticulados (publicada, 2026-12-22)

Página: `/opciones/portada-reticula/` abre la elegida (A, fondo liso: clase `reticula--lisa`, que quita los puntos del fondo y pone el título en Hanken Grotesk fina). `?v=b` la B sola, `?v=todas` la comparación con puntos y selector de gris (`?fijo` la detiene para capturas con `__ret.avanzar(0, segundos)`; `?gris=eceff2` prueba otro fondo; `?nivel=.7` baja la resolución).

Un solo dibujo por cuadro, sin imágenes precocinadas. Toda la escena son caras (paralelogramos o triángulos), líneas finas y las copas de los árboles. Cada cara calcula en pantalla cuántos puntos enteros le caben, así no hay puntos cortados ni moiré; el tamaño del punto sale de la luz.

- `historia/src/reticula/nave.js` la escena en metros · `piezas.js` tráiler, autos, gente, árboles · `modelo.js` cómo se arma.
- `tomas.js` el encuadre de cada opción por forma de pantalla · `vida.js` lo que se mueve (usa el tráfico de `parque/trafico.js`) · `glsl.js` y `motor.js` el dibujo · `app.js` el arranque.
- **Luz:** `node tools/luz-reticula.mjs` (3 s por opción) la calcula y la guarda en `historia/reticula/luz-a.webp` y `luz-b.webp`. Hay que correrla cada vez que cambie `nave.js`, `piezas.js` o `atlas.js`; si no, las sombras salen revueltas.
- Después: `node tools/build-historia.mjs reticula` → `historia/reticula.js`, y subir el `?v=` en la página.
- Respaldo sin 3D o sin JavaScript: `historia/reticula/{a,b}{,-alto}.webp`.
- **Trampas:** lo muy chico (menos de tres puntos de ancho) y los triángulos van en tinta pareja, porque con puntos se ven sucios. El vidrio es un velo parejo: dos retículas encimadas hacen moiré. En B, lo que baja por la rampa se esconde porque el patio no se dibuja sólido.

**Acomodos (`/opciones/portada-acomodo/`, `?v=a|b|c`, `?azul=0b254f`).** Tomas `ma`, `mb` y `mc` en `tomas.js`: cada una arma su cámara por ángulos con `toma(giro, alto, distancia, …)` (giro 0 = de frente a los andenes, 90 = de frente a la fachada corta), una para pantalla ancha, otra para celular (`esb` la sube en los más altos) y `lado` para el celular acostado. La cámara se puede mover sin recalcular la luz mientras vea las mismas dos fachadas. Comparten la luz `luz-m.webp` (`node tools/luz-reticula.mjs m`) y las opciones de escena `letras: false` (solo logo) y `flujo: true` (recorridos y cortinas).

**Movimiento de los acomodos (`nueva` en `vida.js`):** `obra` levanta los muros (`arma` en `glsl.js` solo cambia la altura al dibujar; la luz y los puntos no se recalculan), `vent` cierra el techo, `brillo` es la onda, y los recorridos son hilos con `b` = tramo × 1000 + metros recorridos.

# 0. El parque en partículas (vigente)

Página `opciones/portada-parque/index.html` · estilos `historia/parque.css` · código `historia/src/parque/` → `historia/parque.js`
(`node tools/build-historia.mjs parque`; WebGL2 directo, sin three.js; comparte `gl.js` con la portada real) · partículas en `historia/parque/`.

Dos opciones en la misma página: **A «La nave en operación»** (lo que describe esta sección) y **B «La nave por capas»** (abajo). `?v=a` o `?v=b` muestra una sola.

**Reglas de Max:** «claro, limpio, muy fino y muy institucional» · que se aprecie **una nave industrial grande** (no el parque completo de lejos) · solo partículas azules, azul y blanco, sin amarillo · que el parque se vea real, con caseta y todo · misma toma, mismo enfoque ·
sin scroll y sin parecer video (nada de barra de avance, ni obra que corre sola, ni día y noche) · profesional e institucional.

**Idea:** el parque está modelado en metros en Blender y se ilumina con sol. De esa luz sale el tamaño de cada partícula, y cada una guarda su lugar
en el espacio. Por eso el dibujo se ve real y las ondas, el viento, las sombras y el techo que se abre pasan en el parque y no en la pantalla.

| Quien visita hace… | Pasa |
|---|---|
| Entra | Las partículas salen de la retícula del terreno y forman la nave desde la caseta, en 2 s, y el techo se abre por módulos |
| Nada | La abertura del techo se mueve despacio y deja ver los racks; un tráiler se detiene en la caseta, suben las plumas, entra de reversa al andén y sale; pasan autos y gente; se mueven banderas, árboles y nubes |
| Mueve el cursor | Deja una estela; sobre la nave, la abertura del techo lo sigue |
| Clic o toque | Onda azul por todo el parque; en la nave abre todo el techo; en el patio, sale el tráiler |
| rentar · comprar · construir (en el título) | Nave abierta con su almacén · el lote marcado y lo demás más claro · la misma nave en obra: marcos de acero, techo a medias y grúa |

**Opción B, la nave por capas.** Código `historia/src/capas/` (`escena.js` estado y posiciones, `capas.js` dibujo) → `historia/capas.js` (`node tools/build-historia.mjs capas`); comparte
`interfaz.js`, `vista.js`, `datos.js`, `mascara.js` y `app.js` con la A (`__CAPAS__` distingue una de otra). Partículas en `historia/capas/`. Cuatro capas: 0 terreno, 1 nave, 2 estructura, 3 cubierta.

| Quien visita hace… | Pasa |
|---|---|
| Entra | La nave se forma con partículas y sus capas suben una tras otra |
| Nada | Las capas flotan apenas y una luz recorre la nave |
| Señala una capa | Se levanta un poco y se resalta; las demás y sus nombres se aclaran |
| Clic o toque | La nave se junta (y se vuelve a separar con otro clic, o sola a los 7 s) |
| rentar · comprar · construir | La nave asentada en su terreno, abierta · la nave completa · la estructura sobre su cimentación y la nave por llegar |

Alturas de cada postura: `POSE` en `escena.js`. Avisos: `CAPAS` en `interfaz.js` (`al: 1` = el nombre sube y baja con su capa).
Rehacerla: `CAPAS=1 historia/blender/parque-todo.sh <carpeta fuera del repo>` (usa `capas_placas.py` y `capas_web.py`; la cámara es otra, también en `vista.js`).

**Dónde se cambia cada cosa** (`historia/src/parque/`): textos y lugar de los avisos `interfaz.js` (`AVISOS`; `pm` y `cm` son para celular) ·
encuadre `vista.js` · tiempos, onda y cómo se deshace junto al título `escena.js` · color y tamaño de los puntos `comun.js` y `quietas.js` ·
rutas, turnos y reglas de paso `trafico.js` · plumas, banderas, grúa y lote `sueltas.js` · arranque y nitidez automática `app.js`.
Los renglones del título van fijos en el HTML: con el reparto automático, el iPhone los partía en cinco.

**Rehacer el parque** (3 min, sin créditos): `historia/blender/parque-todo.sh <carpeta fuera del repo>`; si solo cambia cómo se reparten las partículas, agregar
`historia/parque empaca` (medio minuto). El modelo está en `parque_nave.py` (usa piezas de `parque.py` y `escena.py`; la versión del parque completo se guarda en `parque.py`, commit `586a906`), los tonos en `tintas.py`, la cámara y el sol en
`parque_placas.py`, las orillas en `parque_lineas.py`, lo que se mueve en `parque_moviles.py` y las partículas en `parque_puntos.py`.
Si se mueve la cámara o el sol, cambiarlos también en `vista.js`. Tres densidades: `fino` (pantallas nítidas), `medio` (pantallas normales) y `celular`.

**Probar:** `node tools/parque-hoja.mjs <carpeta> <ancho> <alto> <dpr> '<pasos>' [celular]` (capturas; `OP=b` para la opción B, `NAV=webkit` para el motor de Safari) y
`URL_VIVA=http://localhost:4173/opciones/portada-parque/ node tools/viva-fluidez.mjs a 1440 900 2 12`. `?fijo` la deja quieta, `?juego=medio` fuerza una densidad.
**Sin 3D o sin JavaScript:** imagen fija `historia/parque/fija-{d,m}.webp` (A) y `historia/capas/fija-{d,m}.webp` (B) (captura sin textos; la de celular empieza debajo del título). Rehacerlas si cambia el parque.

**Trampas ya pagadas:** el celular se prueba en su alto real de Safari (402×678, no 390×844): ahí salieron el título en cinco renglones y una franja vacía a la derecha ·
el iPhone no suaviza texturas de 32 bits: la altura de la onda va en 16 · puntos negros en Safari: no usar `alpha: false` ·
si la onda engorda de más los puntos, se vuelven mancha: el tope está en `quietas.js`.

**Publicada (2026-12-22):** la A es la portada de `index.html`. Si cambia `parque.js` o `parque.css`, subir su `?v=` en `index.html` y en la vista previa.
`parque.css` fija `font-stretch: 100%` en el título: el sitio ensancha los `h1` y sin eso se corta. Probar la del sitio: `URL_VIVA=http://localhost:4173/ node tools/parque-hoja.mjs …`.

# 0a. Portada real (anterior)

Página `opciones/portada-real/index.html` · estilos `historia/toma.css` · código `historia/src/toma/` → `historia/toma.js`
(`node tools/build-historia.mjs toma`; WebGL2 directo, sin three.js) · imágenes y datos en `historia/toma/`.

**Idea:** la nave está modelada pieza por pieza en Blender y se fotografía con luz real (Cycles). La página recibe esas fotos con cada
luz por separado (cielo, sol, lámparas) y con la profundidad de cada punto. Por eso es una sola toma, se ve real y aun así la cámara
se mueve un poco, el techo se abre, el sol da sombra, pasan tráilers por detrás de las columnas y se puede hacer de noche.

| Quien visita hace… | Pasa |
|---|---|
| Entra | Plano → terreno → cimentación → estructura → muros y techo → operación, solo, en unos 6 s |
| Cursor o dedo sobre el techo | Las láminas se abren ahí y se ve trabajar por dentro |
| Clic en el techo | Se abre todo; otro clic lo cierra |
| Clic en un andén o en el patio | Entra o sale un tráiler |
| rentar · comprar · construir (en el título) | Techo abierto con áreas señaladas · plano del inmueble y su lote · la obra completa otra vez |
| Línea de obra (abajo) | Arrastra la obra a cualquier etapa |
| Ver de noche | Se apaga el sol y se prenden lámparas, letrero y faros |

**Dónde se cambia cada cosa** (`historia/src/toma/`): textos de avisos, etapas y verbos `interfaz.js` · tiempos y estado `escena.js` ·
encuadre según la pantalla `camara.js` · cómo se juntan las fotos y se resuelve la profundidad `fondo.js` · piezas que caen `piezas.js` ·
tráilers, gente, montacargas y robots `actores.js` y `ruta.js` · nitidez automática y arranque `app.js`. Los avisos solo describen la
escena, **sin cifras ni datos de IMAX**. Rampas: siempre hacia abajo, la caja al ras del piso.

**Rehacer la escena** (`historia/blender/`; unos 22 min de cálculo; usar carpetas fuera del repo). `B=/Applications/Blender.app/Contents/MacOS/Blender`:
1. Logos: pasar `img/logo.webp` y `img/logo-blanco.webp` a PNG en `historia/blender/salida/logos/` (`logo.png`, `logo-blanco.png`), o indicar otra carpeta con `IMAX_LOGOS`.
2. Fotos: `$B -b --factory-startup -P historia/blender/render.py -- <fotos> 3456 288 C:ids,O:ids,C:cielo,C:sol,C:luces,O:cielo,O:sol,O:luces` y
   `… 2304 224 G:cielo,G:sol,T:cielo,T:sol,M:cielo,M:sol`. Una a la vez.
3. Piezas: `$B … -P historia/blender/exporta.py -- toma.bin` y luego `gzip -9 -n -c toma.bin > historia/toma/toma.bin`.
4. Para la página: `$B … -P historia/blender/codifica.py -- <fotos> historia/toma d` y lo mismo con `m` (celular). Se puede pedir solo una parte: `… d datos`.
- El modelo está en `escena.py` y `piezas.py`, los materiales en `materiales.py`, la cámara en `render.py` (`CAM`), la luz en `luz.py`.
- Si se mueve la cámara o cambia el número de piezas, hay que rehacer los cuatro pasos (y `PIEZAS` en `escena.js`).

**Probar:** las mismas herramientas de abajo con `URL_VIVA=http://localhost:4173/opciones/portada-real/` y opción `a`. `?fijo` la deja quieta.
**Video para enseñársela a Max sin abrir la página:** `node tools/toma-video.mjs tools/lab/portada-real.mp4` (31 s, un minuto de cálculo; `tools/lab/` no se sube).
**Sin 3D o sin JavaScript:** imagen fija `historia/toma/fija-{d,m}.webp` (captura de la nave terminada sin textos; rehacerla si cambia la escena).
Con «reducir movimiento» aparece terminada y quieta.

**Trampas ya pagadas:** el iPhone acepta 16 texturas a la vez y ya se usan todas: un dato nuevo va dentro de una que ya exista ·
puntos negros en Safari: no usar `alpha: false` · AVIF pide medidas pares · el simulador de iPhone no compara sombras por hardware (hay respaldo a mano) ·
al mover la cámara, lo que queda al descubierto detrás de una orilla se rellena con el fondo (`resuelve` en `fondo.js`): si sale un «peine» junto a postes o armaduras, es ahí.

**Al aprobarla:** pasar la sección a `index.html` en lugar de `#inicio`, juntar su barra con el menú del sitio, quitar `fx/portada.js` y los preloads de
`img/portada-*-real-5.webp`, revisar 1440×900 y 390×844 y publicar. (Ya no aplica: la sustituye la sección 0.)

# 0b. Portada en puntos (anterior)

Página `opciones/portada-puntos/index.html` · estilos `historia/trama.css` · código `historia/src/trama/` → `historia/trama.js`
(`node tools/build-historia.mjs trama`). `?v=a` o `?v=b` muestra una sola.

- **A «La nave»** y **B «El parque»** salen de la misma escena (`escena.js`); lo que cambia entre ellas está en `CFG` (cámara, tamaño de punto, nave de cada verbo).
- `tinta.js`: el tono de cada cara es el tamaño de su punto; `uTin` (tinta) y `uAma` (amarillo) están en `comun.js`. Amarillo solo en el verbo activo, su nave, algún tráiler y las líneas de aviso.
- `motor.js`: trazo fino de las orillas. `suelo.js`: retícula del piso y árboles. `interfaz.js`: verbos, control de avance, avisos y turnos automáticos (`DURA`).
- Los textos de los avisos están en `avisos()` de `escena.js`: solo describen la escena, **sin cifras ni datos de IMAX**.
- La trama se retira sola de los textos (`limite()` mide dónde están). Las etapas del control: `ETAPA` y `ETAPA_B`.
- Probar: las mismas herramientas con `URL_VIVA=http://localhost:4173/opciones/portada-puntos/`. Imágenes fijas: `node tools/viva-fija.mjs puntos`.

# 1. Portada viva

Página: `opciones/portada-viva/index.html` · estilos `historia/viva.css` · código `historia/src/viva/` → `historia/viva.js`
(`node tools/build-historia.mjs`; una vez antes, `cd tools && npm install`). `?v=a` o `?v=b` muestra una sola, como quedaría en el sitio.

| | A «Parque vivo» (`parque.js`) | B «Letras vivas» (`letras.js`) |
|---|---|---|
| Escena | Maqueta aérea: cuatro naves con I, M, A, X en el techo; en celular dos por dos | IMAX hecho de miles de esferas, naves de dientes de sierra y un tráiler que cruza atrás |
| Al entrar | Las cuatro naves se construyen solas y una ola recorre los techos | Las esferas suben del piso y forman la palabra |
| Cursor | El techo se abre como flor y se ve la operación; en el piso, la retícula se mueve y los árboles florecen | Abre un hueco en las letras |
| Clic o toque | Ola por piso y techos; en un techo, se abre completo | Las letras revientan y se rearman |
| Dejar presionado | El hueco crece; arrastrar de lado gira la maqueta | Las esferas se juntan en un planeta |
| rentar | Un tráiler entra de reversa al andén y se abre la nave M | Las esferas forman un tráiler |
| comprar | La nave A sube con su terreno y cae la señal de ubicación | Forman una llave |
| construir | La nave X se desarma y se levanta pieza por pieza con la grúa | Forman una nave en obra con grúa |

- Si nadie toca nada, va pasando sola por los tres verbos (`DURA` en `interfaz.js`).
- `app.js` arma cada opción al aparecer, dibuja solo la que más se ve, baja la nitidez si el equipo no alcanza y rearma al girar el celular.
- `motor.js`: luz, sombra de contacto, desenfoque de fondo. `ondas.js`: agua del piso. `fisica.js`: choque de las esferas (en la tarjeta de video).
- `figuras.js` y `historia/esferas-{d,m}.bin`: lugar de cada esfera en cada figura; se rehacen con `node tools/viva-figuras.mjs`
  (todas) o `node tools/viva-figuras.mjs "" obra` (una sola, segundos), solo si cambia una figura. `d` = palabra en un renglón, `m` = en dos.
- **Sin 3D o sin JavaScript:** imagen fija `historia/fija/{a,b}-{d,m}.webp` (si cambia la escena: `node tools/viva-fija.mjs`).
  **Con «reducir movimiento»:** la escena queda quieta y los verbos cambian de una imagen a otra.
- El código compartido (`historia/src/*.js`) distingue con `VIVA`; la prueba con recorrido se junta aparte con
  `node tools/build-historia.mjs recorrido` y debe verse igual que hoy.

Probar (servidor local encendido):
- `node tools/viva-hoja.mjs <carpeta> <a|b> 1440 900 1 '[{"t":3},{"v":"rentar","t":3},{"raton":[0.1,-0.3],"t":1},{"clic":[0.2,-0.6],"t":0.5}]' [celular]`
- `node tools/viva-fluidez.mjs <a|b> 1440 900 2 14 [celular]` (sola, sin otra cosa corriendo).
- `tools/lab/safari "http://localhost:4173/opciones/portada-viva/?fijo&v=a" foto.jpg 1440 900 8 4 comprar`.

Al aprobar una letra: pasar su sección a `index.html` en lugar de `#inicio`, juntar su barra con el menú del sitio, dejar en `app.js` solo esa
opción, quitar `fx/portada.js` y los preloads de `img/portada-*-real-5.webp`, revisar 1440×900 y 390×844 y publicar.

# 2. Prueba con recorrido (encuadres reservados)

**Encuadres para otras secciones** (momento `T`, se ven con `/opciones/portada-historia/?fijo=9000` y `__hist.ir(T, 9000)`): 14 caseta de entrada ·
28 andenes (Renta) · 36–40 interior de la nave · 50–62 obra (A la medida) · 72–76 lote con su pin (Venta) · 86–97 vistas aéreas (Parques).

**Equipos sin 3D:** ven el mismo recorrido grabado en video (`historia/recorrido.mp4`) con los textos abajo. Con «reducir
movimiento» o sin JavaScript queda una vista fija. Mientras se arma en equipos lentos dice «Cargando el parque…».

## Cómo está hecha

- **GSAP + ScrollTrigger:** un solo avance `T` (0 a 100) ligado al scroll mueve a la vez la cámara y los textos; por eso
  no se desfasan. Sin saltos forzados. **Motion** (la librería de Framer Motion): botones, etiquetas y naves que se
  levantan. **three.js:** la escena.
- El código está en `historia/src/` y se junta en `historia/historia.js`: `node tools/build-historia.mjs recorrido`
  (una vez antes: `cd tools && npm install`). **No editar `historia.js` a mano.**
- `t` es el reloj: mueve lo que tiene vida propia (gente, montacargas, puntos). `T` depende solo del scroll.

| T | Qué pasa |
|---|---|
| 0–9 | Título e IMAX de esferas; las esferas se dispersan |
| 10–20 | Caseta: tablero «Bienvenido», plumas y entrada del tráiler |
| 20–42 | 1 Renta: el tráiler entra de reversa al andén y se recorre la nave por dentro |
| 42–65 | 2 A la medida: la nave se arma pieza por pieza |
| 65–79 | 3 Venta: el lote se levanta con su pin |
| 80–100 | Parques: vista aérea con IMAX en las azoteas |

## Dónde se cambia cada cosa

- **Textos y botones:** el HTML de la página (`opciones/portada-historia/index.html`). No llevan cifras.
- **Cámara:** `CAM` en `guion.js` (computadora) y `V` (celular: el texto va arriba y la escena abajo). `AIRE` es la bruma
  blanca y la sombra. Entre tamaños intermedios se mezclan solos.
- **Qué pasa en cada momento:** `aplicar()` en `guion.js`. **A dónde lleva cada capítulo del menú:** `CAP` en `interfaz.js`.
- **Largo del recorrido:** `--alto` en `historia/historia.css` (1200 en computadora, 980 en celular; más alto = más lento).
- **Naves** `nave.js` y `kit.js` (la que se arma) · **tráilers** `camion.js` · **caseta** `caseta.js` · **puntos** `esferas.js`
  · **piso** `suelo.js` · **colores** `C` en `malla.js`.

## Probar

Con el servidor local encendido, desde la raíz del repo:

- `node tools/historia-hoja.mjs hoja.jpg 1440 900 4 2,14,28,35,56,63,72,97` y lo mismo con `390 844`: hoja de cuadros. En
  vez de números acepta cámaras de prueba: `'[[28,{"fov":14,"tx":38}]]'`; `SOLO3D=1` quita los textos.
- `node tools/historia-fluidez.mjs 1512 982 2` y `390 844 3 18 celular`: cuenta cuadros lentos. Hacerlo sin otros programas
  pesados abiertos, porque si no salen lentos aunque la página esté bien.
- `node tools/historia-video.mjs salida.mp4 1920 1080 1.5 21`: graba el recorrido completo en video (42 s) para enseñárselo a
  Max sin que abra la página; dejarlo en `tools/lab/` (no se sube). Es de nuestra página: no gasta créditos.
- **Si cambia algo que se vea, rehacer el respaldo:** `SOLO3D=1 node tools/historia-video.mjs historia/recorrido.mp4 1280 720 1.5 31`,
  y la foto con `SOLO3D=1 node tools/historia-hoja.mjs foto.jpg 1600 900 1 '[[97,{"sy":0.02}]]' 9000 2` → `historia/recorrido.webp`.
- `tools/safari.swift`: fotos en el motor de Safari de computadora (el uso viene al principio del archivo).
- En la dirección: `?T=28&fijo=2000` deja quieto ese momento; `?sombra=mano` prueba las sombras de respaldo.
- Revisar también con «reducir movimiento» y sin JavaScript: ahí la portada queda fija, con todos los textos a la vista.

## Trampas ya pagadas

- El simulador de iPhone no compara sombras por hardware y pinta todo el piso en sombra. La página lo comprueba al cargar
  (`comparaSombras` en `app.js`) y, si falla, las compara a mano (`comun.js`).
- El ScrollTo de GSAP no movía la página en Safari de iPhone: los botones de capítulo usan un avance propio (`interfaz.js`).
- GSAP descuadra en Safari lo que se centra con `translateX(-50%)`: centrar con márgenes.
- Dos caras en el mismo plano salen con manchas que parpadean: separar las piezas o quitar la cara tapada (`caras` en `caja()`).
- En Safari de computadora las esferas salían con puntos negros en la orilla: su transparencia se quedaba en el lienzo. Se
  evita con `OPACO` en `esferas.js`. No usar un lienzo sin transparencia (`alpha: false`): si algo falla se ve negro.
- Safari puede correr el código antes de tener los estilos y medir mal el lienzo: `iniciar()` espera a `historia.css`.
- Con la ventana escondida Safari vacía el lienzo después de enseñarlo: una captura negra o blanca así no es falla de la página.
- La nitidez baja sola si el equipo no alcanza, y vuelve a subir si la lentitud fue pasajera (`cuadro` en `app.js`).
