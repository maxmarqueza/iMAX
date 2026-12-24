# 01 · Inicio: los cuatro servicios (índice fijo)

**Rama:** `rediseno/01-inicio-servicios` · **Entrega:** `rediseno/docs/entregas/01.md`
**Referencia:** https://primero.com/?lang=es, sección `#que-hacemos` («Sistemas conectados. Contexto propio…»), de 2150 a 5450 px en 1440×900.
**Nuestra:** `/`, segundo bloque, justo después de la portada.
**Archivos que puedes modificar:** `rediseno/paginas/inicio/servicios.html`, `servicios.css`, `servicios.js` y `rediseno/recursos/inicio/servicios/`.
**Dependes de:** la base (00). La página `paginas/inicio/index.*` la arma el coordinador e incluye tus tres archivos.

## Objetivo

Que al terminar la portada el visitante entienda en segundos las cuatro cosas que hace IMAX: rentar, vender, construir a la medida y desarrollar parques. El índice se queda fijo y cada servicio toma su turno con su propia escena animada, igual de sincronizado al subir.

## Qué estudiar con lupa en la referencia

- Cómo llega la hoja de papel (el coordinador hace esa entrada; tú empiezas donde el título ya está en la hoja) y en qué punto se fija el índice.
- Cuánto recorrido le toca a cada opción, cuándo cambia, qué se desvanece y qué se queda. Mide los tiempos y las posiciones de los cuatro.
- La opción activa: tinta, texto, «Ver más →»; las demás apagadas. Qué pasa al tocar una opción apagada.
- La tarjeta grande de la derecha: proporción, esquina, paisaje, y cada ventana de aplicación con su propia animación (qué aparece, en qué orden, cuánto dura, si se repite).
- La salida del bloque fijo y la versión de tableta y celular (cuatro tarjetas apiladas con rótulo, título, texto y «Ver más»).

## Qué lleva la nuestra

- Título: «Una nave lista. Un patrimonio propio. Una obra a tu medida.» Conserva la forma del de la referencia: tres frases cortas.
- Cuatro opciones, en este orden, con texto de una o dos frases y liga a su página:
  1. **Renta de naves** (`/naves/renta/`): llegas, te instalas y operas. Escena: ventana con el plano de una nave donde un tráiler entra de reversa a su andén y se encienden oficinas, piso y patio.
  2. **Venta de naves** (`/naves/venta/`): la nave y su terreno a tu nombre. Escena: ventana con el predio delimitado y las cinco cosas que se compran juntas (terreno, accesos, patio, nave, oficinas) marcándose una por una.
  3. **Construcción a la medida** (`/construccion/`): tú decides cómo trabaja, nosotros la levantamos. Escena: avance de obra por etapas sobre la estructura, con la línea de las seis etapas.
  4. **Parques industriales** (`/parques/`): del terreno al parque completo. Escena: trazo del parque que se dibuja: calle, lotes, redes, caseta y naves.
- Cada escena va sobre un paisaje distinto (`recursos/paisajes/`, nuevos, los entrega el coordinador). Las ventanas son HTML y SVG vivos, no imágenes.

## Se acepta cuando

- Puestas lado a lado con el mismo tamaño y el mismo avance, coinciden estructura, proporciones, letra, colores, huecos y ritmo del movimiento.
- Se comporta igual al bajar, al subir y al detenerse a la mitad; nada salta ni se queda a medias.
- Está hecha para 1440×900, 1920×1080, 1024×768, 820×1180 y 390×844, sin textos encimados ni barra horizontal.
- Funciona con teclado, con lector (textos alternativos, un solo h1) y con «reducir movimiento».
- Sin errores en la consola, sin recursos que falten, imágenes en su tamaño justo y carga diferida debajo de la primera pantalla.
- La información es cierta o es orientación general; nada inventado de IMAX.
- El cambio entre servicios se siente igual que en la referencia al bajar despacio, al bajar rápido y al subir.
