# 05 · Construcción a la medida y plantilla de servicio

**Rama:** `rediseno/05-construccion` · **Entrega:** `rediseno/docs/entregas/05.md`
**Referencia:** https://primero.com/product/agents?lang=es, página completa. Para la plantilla, también `/product/ontology`, `/product/bi` y `/product/internal-apps`.
**Nuestra:** `/construccion/`
**Archivos que puedes modificar:** `rediseno/paginas/construccion/index.*`, `rediseno/recursos/construccion/` y **la plantilla de servicio**: `rediseno/comun/servicio/` (solo tú la modificas).
**Dependes de:** la base (00). De tu plantilla dependen los agentes 03, 04 y 06: va primero.

## Objetivo

Dos encargos, en este orden. **Primero la plantilla** que usarán renta, venta, construcción y parques: portada con paisaje, hoja que entra desde la derecha, mitad fija con escenas sincronizadas, textos, cierre de cuatro piezas, y su versión de tableta y celular. **Después tu página**, que cuenta cómo se levanta una nave a la medida.

## Qué estudiar con lupa en la referencia

- La entrada: el paisaje a pantalla completa, el orden en que aparecen título, rótulo, tarjetas y barra, y cuánto tarda cada uno.
- El título a la derecha, el rótulo, la flecha ↓ redonda y las tarjetas de interfaz sobre el paisaje.
- El momento en que las tarjetas se van y **la hoja de papel entra desde la derecha** hasta la mitad: en qué punto del scroll empieza y termina, con qué curva, qué pasa con el paisaje y cómo se deshace al subir.
- La mitad izquierda fija: qué escena corresponde a cada texto, cómo se cambia de una a otra y qué parte está ligada al scroll y qué parte corre sola.
- La derecha: títulos, párrafos, fichas, tarjetitas y renglones; cómo se desvanece el borde de arriba.
- El cierre de «cuatro piezas» y su relleno palabra por palabra.
- Tableta y celular: ahí nadie lo ha medido todavía.

## Qué lleva la nuestra

- **La plantilla** se entrega con una página de ejemplo y un apartado «Cómo se usa» en tu entrega: qué HTML escribe cada quien, cómo se registra una escena, qué avisos recibe (entra, avance de 0 a 1, sale) y qué variables puede cambiar (paisaje, lado, colores). Súbela en cuanto funcione, avísale al coordinador y a partir de ahí no cambies la forma de usarla.
- **Portada:** «Tu nave, pieza por pieza.» Rótulo: Construcción a la medida.
- **De una idea a una nave** (en el lugar de «De una descripción a producción»): 1 La describes, 2 La proyectamos, 3 La levantamos. Escena: el plano se convierte en estructura y la estructura en nave, con las fotos nuevas de `recursos/etapas/`.
- **Tú decides cómo trabaja:** uso, medidas, altura, andenes, piso, oficinas, luz y energía (textos en `sitio/construccion/`). Escena: al elegir, cambia el plano.
- **Tú sabes en qué va:** la obra por etapas y sus avisos. Escena: línea de las seis etapas con su estado, como ejemplo.
- **En tu terreno o en uno nuestro.**
- **Cierre:** «IMAX tiene cuatro formas de darte una nave.» con ligas a los otros tres servicios, y luego el pie.
- Liga visible a «Proceso de obra» (`/construccion/proceso/`).

## Se acepta cuando

- Puestas lado a lado con el mismo tamaño y el mismo avance, coinciden estructura, proporciones, letra, colores, huecos y ritmo del movimiento.
- Se comporta igual al bajar, al subir y al detenerse a la mitad; nada salta ni se queda a medias.
- Está hecha para 1440×900, 1920×1080, 1024×768, 820×1180 y 390×844, sin textos encimados ni barra horizontal.
- Funciona con teclado, con lector (textos alternativos, un solo h1) y con «reducir movimiento».
- Sin errores en la consola, sin recursos que falten, imágenes en su tamaño justo y carga diferida debajo de la primera pantalla.
- La información es cierta o es orientación general; nada inventado de IMAX.
- La hoja entra, se detiene a la mitad y se deshace igual que en la referencia; las escenas cambian justo cuando cambia el texto.
- La plantilla sirve para las cuatro páginas sin copiar código.
