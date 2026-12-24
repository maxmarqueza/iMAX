# La referencia, medida

Lo que se vio al recorrer https://primero.com/?lang=es en computadora (1440×900), tableta (820×1180) y celular (390×844), bajando y subiendo, y lo que se midió. Es la base del sistema global (`rediseno/comun/`). Cada agente la completa con lo de su sección.

## 1. Sistema

**Tecnología.** No usa GSAP, Lenis ni Three.js: código propio con `requestAnimationFrame`, `IntersectionObserver`, lienzos 2D/WebGL y un video que avanza con el scroll. El nuestro también es propio.

**Letra.** Rethink Sans (400 a 800) y, para rótulos y datos, Space Mono. Las dos son libres. El tamaño base crece con la pantalla: 16 px en celular, 18 px desde 1740.

| Uso | Tamaño | Peso, interlínea, tracking |
|---|---|---|
| Título de portada | 2.625rem → 6vw → 6.5rem | 400 · .98 · −.035em |
| Título grande | 2.125rem → 5.4vw → 5.5rem | 400 · 1 · −.035em |
| Título de página o frase | 2.25rem → 4.6vw → 4.25rem | 400 · 1.02–1.04 · −.03em |
| Declaración | 1.75rem → 3.35vw → 3.5rem | 400 (claves en 600) · 1.1 · −.025em |
| Título de sección | 1.875rem → 3.3vw → 3rem | 400 · 1.04 · −.03em |
| Título mediano | 1.375rem → 1.9vw → 1.875rem | 400–500 · 1.15 · −.02em |
| Título chico | 1.375rem / 1.25rem | 500 |
| Texto | 1.0625 / 1 / .9375rem | 400 · 1.5 |
| Interfaz | .96875rem | 500 |
| Pie de foto | .8125rem | 500 |
| Rótulo | .6875rem, mayúsculas | 600 · tracking .12em |

Los títulos nunca van en negrita. Las frases largas llevan sangría de dos columnas en computadora y ninguna en celular.

**Color.**

| Nombre nuestro | Valor | Dónde |
|---|---|---|
| `--cielo` | `#0062d3` (hondo `#00479c`, pie y celular `#0065cc`) | portada, menús, pie, 404, tarjetas |
| `--nube` | `#f3f6fb` (76 %, 50 % y 26 % para textos secundarios y líneas) | texto sobre azul u oscuro |
| `--papel` | `#f3f4f6`, con grano muy leve y puntitos que solo se ven cerca del cursor | hoja de contenido |
| `--tinta` | `#0b1220` (55 % texto secundario, 22 % apagado, 12 % y 6 % líneas) | texto y paneles oscuros |
| `--acento` | `#026dcc` | ligas y estados |
| `--pasto` | `#e4c45c` | puntas del campo |
| `--blanco` / `--hundido` | `#ffffff` / `#e6e8ec` | tarjetas y huecos |
| Apoyos | cielo `#dfe8f4`/`#2c5a9c`, tierra `#f0e5dc`/`#7c4a30`, verde `#dcebeb`/`#2c636d`, ámbar `#f3e9cb`/`#6e5420`, bien `#e1ede7`/`#147c73`, mal `#f3e2e2`/`#8a3a41` | fichas y estados dentro de las escenas |

**Retícula.** 12 columnas, 24 px entre columnas, orilla de 20 px (40 px desde 1200), ancho máximo 1920. Entre secciones: 80 px → 7.7vw → 128 px. Entre bloques: 48 px → 5vw → 84 px.

**Esquinas.** Controles 18, tarjetas 30, hoja 40, fotos y escenas 4. Donde el navegador lo permite, esquina de supercurva (`corner-shape: superellipse(1.8)` con el radio × 1.8).

**Movimiento.** Curva principal `cubic-bezier(.16,1,.3,1)`; de interfaz `cubic-bezier(.2,0,0,1)`. Duraciones: .15 s respuesta, .35 s cambio, .6 s panel o línea, 1.1 s aparición. Los grupos entran escalonados (28–50 ms entre piezas; 80–100 ms entre tarjetas). Con «reducir movimiento» todo queda puesto sin animarse.

**Cortes.** 640, 760, 900, 1023/1024 (menú) y 1200.

## 2. Piezas compartidas

**Botón principal.** 3rem de alto, texto 600 de .9375rem, fondo nube, y a la derecha un cuadrito de 2.1rem en tinta con flecha ↗. Al pasar el cursor, la tinta llena el botón como un círculo que crece desde donde entró el cursor (.6 s), el cuadrito pasa a blanco y la flecha gira a →. Chico: 2.5rem. Variantes: de línea (contorno), oscuro, y fantasma sobre cielo (contorno que aparece).

**Liga.** Subrayado de 1.5 px que se dibuja de izquierda a derecha en .6 s y se va por la derecha. Dentro de un grupo, las demás bajan a 60 %.

**Barra.** Alto 56, 6 px arriba. Sobre el cielo va transparente con texto nube; sobre papel, una banda de papel al 84 % con desenfoque de 14 px. Se esconde al bajar (.3 s) y regresa al subir (.7 s). Logo a la izquierda; a la derecha tres grupos con flechita, «Contáctanos» y el selector. La flechita se voltea al abrir.

**Menú desplegable.** Panel de todo el ancho, del color del cielo de la página, que baja recortándose en .6 s. Las opciones son texto grande alineado bajo la palabra tocada y suben desde su renglón una por una (empiezan a los .12 s, 50 ms entre cada una). El alto se ajusta al número de opciones. La opción señalada se recorre 6 px y las demás bajan a 62 %. Al señalar una opción, el fondo enseña la imagen de esa página.

**Menú en celular (hasta 1023).** La palabra «Menú» rueda a «Cerrar»; hoja de cielo a pantalla completa que cae recortándose. Al tocar un grupo se pasa a un segundo nivel con «←» y el nombre del grupo; las opciones entran escalonadas. Abajo, botón de línea «Contáctanos».

**Cursor (solo con ratón).** Un punto. Junto a lo que se puede tocar envuelve la palabra o dibuja el contorno de la tarjeta. Sobre el cielo enciende alrededor una zona de puntitos blancos; sobre papel, puntitos de tinta (radio 150 px, retícula de 24).

**Rueda.** Con ratón, el avance se suaviza de forma exponencial (constante de 130 ms). En pantallas táctiles, scroll natural. Las anclas se deslizan.

**Aparición de fotos.** De cuadros grandes a nítida, en pasos de ~75 ms. Los bloques suben unos píxeles y aparecen en 1.1 s, una sola vez.

**Ventana de contacto.** Cualquier «Contáctanos» la abre: la página se oscurece y una ventana con tres puntos (rojo, amarillo y verde: cerrar, minimizar, ampliar) crece desde el botón tocado hasta el lado derecho. Título, campos que entran escalonados, botón oscuro «Enviar» y un estado final. Escape la cierra y regresa al botón.

**Paso entre páginas.** La página se funde a cielo; la siguiente enseña primero su imagen principal a pantalla completa, que luego se acomoda en su lugar; después entran el texto, las tarjetas y la barra. En industrias, la foto se encoge hasta su marco. Hacia el inicio, el paisaje sube desde abajo.
Al salir (medido cuadro por cuadro el 2026-12-24): desde el clic la barra se borra en .2 s, curva (.2, 0, 0, 1), y sube 14 px en .3 s. La cortina arranca en ese mismo momento y tarda .6 s con curva (.7, 0, .2, 1); a los .2 s apenas va en 9 %, y por eso parece que espera. La página cambia a los .78 s. En computadora, las ligas del menú que tienen paisaje no llevan cortina: el paisaje ya está puesto atrás y la página cambia a los .52 s. En el celular se borra junto con la barra el menú abierto, y la cortina sube sobre la página en la que estabas; si la imagen tarda más de .25 s, sube azul. Las imágenes de esas páginas se piden desde que se abre el menú.

**Pie.** Cielo `#0065cc` con una nube de puntos arriba que aparece de cuadros grandes a detalle, y se mueve un poco menos que el scroll (.2). La hoja de papel termina con esquinas de 40 px y se levanta sobre él. Título a la izquierda con botón; a la derecha cuatro grupos de ligas en dos columnas; abajo una línea con logo, año y legales. Ocupa al menos una pantalla completa.

## 3. Inicio (10 454 px de alto en 1440×900)

1. **Carga.** Azul liso → puntitos blancos en retícula que dibujan el cielo y el paisaje → sale el color → barra y título → texto → el botón crece desde una pastilla → ligas y la tira de logos en movimiento.
2. **Portada `#hero`.** Título centrado en dos renglones, con el texto y los botones debajo, también al centro; paisaje de lomas grabadas con mucho cielo y la tira de logos abajo. **El scroll mueve un video**: la cámara vuela sobre el campo; el título se va en el primer 22 % (sube 70 px y se desvanece).
3. **Frase `#metodo`.** Entre el 71 y el 89 % del vuelo se arma palabra por palabra sobre el cielo (sube .6em, escala .94 → 1, desenfoque 24 → 0, ventana de 7 palabras). Al final el paisaje ya salió de cuadro y queda cielo liso. Al subir, todo regresa exacto.
4. **Hoja.** El papel sube con esquinas de 40 px, un poco más angosto que la pantalla, y se ensancha hasta llenarla.
5. **Índice fijo `#que-hacemos`** (de 2150 a 5450). Título a la izquierda. Se queda fijo mientras cuatro opciones toman turno: la activa en tinta con su texto y «Ver más →», las demás apagadas. A la derecha, una tarjeta grande con paisaje y, encima, ventanas de aplicación animadas. En celular, cuatro tarjetas apiladas.
6. **Tres pasos `#como`** (5700–6500). Título y tres tarjetas altas: cielo, tinta y blanca, 01 a 03, con ícono dibujado en puntos que se anima.
7. **Industrias `#industrias`** (6800). Nombres en letra grande separados por diagonales; el señalado en tinta con ↗ y una tarjeta con foto y pie que cambia. En celular, lista con flechas.
8. **Caso de éxito `#caso`** (7400). Tarjeta blanca ancha: texto y «Ver caso →» a un lado; foto con tres renglones que luego cambian a su resultado.
9. **Confianza `.trust`** (7700–8300). Panel de tinta con retícula de puntos y luz que sigue al cursor, un número que gira como contador, cuatro puntos con ícono de línea animado y botón.
10. **En la prensa** (8500). Cuatro tarjetas blancas con contorno al señalar. En celular se deslizan de lado.
11. **Pie.**

## 4. Productos

Paisaje propio a pantalla completa; a la izquierda, tarjetas de interfaz; a la derecha, título grande, rótulo y flecha ↓ redonda. Al bajar, las tarjetas se van y **una hoja de papel entra desde la derecha** hasta quedar a la mitad. Desde ahí, la mitad izquierda queda fija con el paisaje y sus escenas de interfaz, sincronizadas con los textos que pasan por la derecha (títulos, párrafos, fichas, cuatro tarjetitas, renglones con estado). El borde de arriba del texto se desvanece. Cierra con «tiene cuatro piezas» y ligas a las otras tres, que al señalarse se llenan de azul palabra por palabra. Luego el pie, sin hoja redondeada.

## 5. Industrias

Papel. Título en dos tonos: el nombre en tinta y la frase apagada; a la derecha, párrafo y «Ver lo que construimos ↓». Foto ancha (proporción 2.43:1, 4 px de esquina) con una tarjetita de interfaz y un punto que la señala. Frase y tres columnas 01–03 con ícono de línea animado, separadas por líneas finas. «Lo que construimos»: tres renglones alternados (foto 1.92:1 de 825 px y texto), con interfaz encima y pestañas; la foto aparece en cuadros. Lista de dos columnas «También construimos». Preguntas frecuentes (al señalar una, las demás se apagan; abre hacia abajo). Dos renglones de cierre que se llenan de tinta. Hoja redondeada y pie. Fotos cálidas, oscuras, de luz dorada.

## 6. Caso

Papel. Título a la izquierda y foto a la derecha; renglón de datos (cliente, industria, ubicación, alcance, desde cuándo). Dos tarjetas grandes, cielo y tinta, con cifras. Tres capítulos con título a la izquierda y texto a la derecha: tarjeta blanca con gráfica, tres tarjetas conectadas, barras comparadas. Frase de cierre y dos tarjetas (blanca hacia la industria, cielo hacia contacto).

## 7. Compañía, vacantes, recursos, legales y 404

- **Nosotros.** Degradado de cielo pálido arriba, título grande, video ancho con botón de sonido, «¿Por qué…?» con título fijo a la izquierda y texto a la derecha, foto de los fundadores (aparece en cuadros) y lista de nombres, tres cifras, tira de inversionistas en movimiento, pie.
- **Vacantes.** Mismo degradado, título y texto; renglones que se abren y apagan a los demás. Cada vacante: columna de texto y formulario al final.
- **Recursos.** Degradado, título, foto ancha en blanco y negro, lista de medios donde una miniatura sigue al cursor y aparece en cuadros, «Mostrar más», bloque de podcast.
- **Seguridad, privacidad y términos.** Índice fijo a la izquierda con buscador y pestañas; la sección activa en pastilla blanca; texto largo y tablas.
- **404.** Cielo completo con nube, «404» hecho de cuadros blancos que reaccionan al cursor (con una tecla empieza un juego), mensaje y botón de línea.

## 8. Lo que se comporta distinto en celular

Sin efectos de cursor ni rueda suavizada. El índice fijo del inicio se vuelve cuatro tarjetas apiladas. Las tarjetas de tres en tres se apilan. La lista de industrias pierde la foto y gana flechas. La prensa se desliza de lado. Las páginas de producto todavía no se miden en tableta ni celular: lo hace el agente de cada una. El video de la portada sí avanza con el scroll, en versión vertical ligera.
