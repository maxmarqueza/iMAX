# 03 · Renta de naves

**Rama:** `rediseno/03-renta` · **Entrega:** `rediseno/docs/entregas/03.md`
**Referencia:** https://primero.com/product/bi?lang=es, página completa.
**Nuestra:** `/naves/renta/`
**Archivos que puedes modificar:** `rediseno/paginas/naves/renta/` y `rediseno/recursos/renta/`.
**Dependes de:** la base (00) y la plantilla de servicio, que construye el agente 05. Mientras llega, haz tus etapas 1 a 3, tus textos y tus escenas como piezas sueltas.

## Objetivo

Que quien busca una nave para empezar pronto entienda qué va a recibir, cómo revisarla y cómo pedirla, con la misma experiencia que la página de Business Intelligence.

## Qué estudiar con lupa en la referencia

- La entrada: el paisaje a pantalla completa, el orden en que aparecen título, rótulo, tarjetas y barra, y cuánto tarda cada uno.
- El título a la derecha, el rótulo, la flecha ↓ redonda y las tarjetas de interfaz sobre el paisaje.
- El momento en que las tarjetas se van y **la hoja de papel entra desde la derecha** hasta la mitad: en qué punto del scroll empieza y termina, con qué curva, qué pasa con el paisaje y cómo se deshace al subir.
- La mitad izquierda fija: qué escena corresponde a cada texto, cómo se cambia de una a otra y qué parte está ligada al scroll y qué parte corre sola.
- La derecha: títulos, párrafos, fichas, tarjetitas y renglones; cómo se desvanece el borde de arriba.
- El cierre de «cuatro piezas» y su relleno palabra por palabra.
- Tableta y celular: ahí nadie lo ha medido todavía.

## Qué lleva la nuestra

- **Portada:** «Llegas, te instalas y operas.» Rótulo: Renta de naves. Tarjetas de interfaz: la nave en jornada (andenes ocupados, patio, oficinas) como tablero de ejemplo.
- **De la pregunta a la nave que sirve** (en el lugar de «De una pregunta a la factura que la explica»): 1 Cuéntanos qué mueves, 2 Vemos cuál te sirve, 3 La recorremos juntos. Escena: un mensaje que se completa con lo que la persona necesita y termina señalando el andén en el plano.
- **Recórrela así antes de firmar:** oficinas y baños, tablero eléctrico, altura libre, piso y techo, andenes, patio y salida (textos en `sitio/naves/renta/`). Escena: el recorrido sobre la planta.
- **Lo que acuerdas:** renta por metro cuadrado al mes, predial, seguro y mantenimiento aparte, contrato de varios años con ajuste anual (es la práctica común, dicho así). Escena: renglones con estado.
- **Pregunta por naves:** la frase que se completa (ciudad, superficie, uso, fecha) y abre WhatsApp con el mensaje listo. Conserva esa función, que ya existe en `sitio/naves/renta/`.
- No hay inventario: no enseñes naves disponibles inventadas.
- **Cierre:** «IMAX tiene cuatro formas de darte una nave.» con ligas a los otros tres servicios, y luego el pie.

## Se acepta cuando

- Puestas lado a lado con el mismo tamaño y el mismo avance, coinciden estructura, proporciones, letra, colores, huecos y ritmo del movimiento.
- Se comporta igual al bajar, al subir y al detenerse a la mitad; nada salta ni se queda a medias.
- Está hecha para 1440×900, 1920×1080, 1024×768, 820×1180 y 390×844, sin textos encimados ni barra horizontal.
- Funciona con teclado, con lector (textos alternativos, un solo h1) y con «reducir movimiento».
- Sin errores en la consola, sin recursos que falten, imágenes en su tamaño justo y carga diferida debajo de la primera pantalla.
- La información es cierta o es orientación general; nada inventado de IMAX.
- La hoja entra, se detiene a la mitad y se deshace igual que en la referencia; las escenas cambian justo cuando cambia el texto.
