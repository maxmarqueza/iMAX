# Cómo se usa la base compartida

Todo lo de `rediseno/comun/` ya está medido contra la referencia (encabezado, menús, pie, botones, letra, colores, tiempos). Úsalo tal cual. Si te falta algo o ves una diferencia, pídelo en tu entrega: no lo copies ni lo cambies en tu carpeta.

Para verlo todo junto: `node arma.mjs && node sirve.mjs` y abre `http://localhost:4180/muestra/`.

## Una página

`rediseno/paginas/<ruta>/index.html`. Empieza con sus datos y sigue solo con el contenido; encabezado, menús y pie salen solos.

```html
<!-- { "titulo": "Renta de naves | IMAX", "descripcion": "…", "piso": "papel", "clase": "servicio" } -->
<div class="hoja"> … </div>
```

- `piso`: `papel` (hoja clara) o `cielo` (azul). Decide el color de la barra al abrir.
- `index.css` e `index.js` de la misma carpeta se agregan solos. Si la página incluye pedazos con `{{incluye servicios.html}}`, también se agregan `servicios.css` y `servicios.js`.
- `{{icono derecha}}` pone un SVG de `comun/iconos/`: `abajo busca cierra derecha hoja izquierda juega mas palomita pausa punto simbolo sube-derecha whatsapp`.
- Una foto que todavía no existe se ve como un paisaje de prueba; escribe ya su ruta final.
- `"borrador": true` en los datos: la página no sale en la versión final.

## Lo que se agrega solo al publicar (`arma.mjs --final`)

- Dirección oficial, `sitemap.xml` (con la fecha en que cambió cada página, según git), `robots.txt` y datos para buscadores: empresa y sitio en Inicio, ruta en las demás, servicio en Renta, Venta, Construcción y Parques, y preguntas en las que llevan `.ind-pregunta`.
- Imagen al compartir, JPG de 1200×630 en `recursos/compartir/`: primero la de la página (`contacto.jpg`, `preguntas-glosario.jpg`) y, si no hay, la de su `imagen` (`industrias-logistica-heroe.jpg`). Si acaba usando la de Inicio, lo avisa.
- `titulo` hasta 60 letras y `descripcion` hasta 160, distintos en cada página.
- Direcciones que no son página, como `/industrias/`: `desvios` en `comun/mapa.json`.

Componentes:

```html
{{componente boton {"texto":"Contáctanos","ruta":"/contacto/","estilo":"tinta","contacto":true}}}
{{componente boton-simple {"texto":"Ver cómo se levanta","ruta":"/trabajos/","estilo":"linea","chico":true}}}
{{componente sigue {"texto":"Ver más","ruta":"/naves/renta/"}}}
{{componente ventana-barra {"titulo":"IMAX: Obra"}}}
{{componente ilustrativa}}
```

`estilo`: `claro` (sobre azul o foto), `tinta` (sobre papel), `linea`, `fantasma`. `contacto: true` abre la ventana de contacto; `asunto` (`renta`, `venta`, `construccion`, `parque`, `terreno` u `otro`) la abre ya con tema.

Una liga suelta a WhatsApp se escribe `<a href="{{whatsapp}}" target="_blank" rel="noopener">`: sale con un mensaje inicial de esa página. Los mensajes están en `comun/mapa.json` (`contacto.mensajes`); vale el de la ruta más parecida.

## Estilo

Colores, letra, medidas y tiempos son variables de `comun/estilo/medidas.css`. **Nada de valores sueltos** para lo que ya tiene variable.

- Letra: `.titulo-portada .titulo-xl .titulo-g .titulo-mg .titulo-m .titulo-s .declara .texto-g .texto .texto-s .nota .antetitulo .datos .tenue`.
- Caja: `.caja` (margen de página), `.reticula` (12 columnas), `.seccion`; huecos `--y-seccion`, `--y-bloque`, `--col`.
- Piso: `.hoja` es el papel con granito y puntos cerca del cursor, y termina redondeada sobre el pie. `data-piso="cielo"` en cualquier bloque azul o con foto cambia los colores de lo que va encima (`--sobre`, `--sobre-2`, `--sobre-3`) y los de los botones.
- Curvas: `--curva` (lo que se mueve), `--curva-ui` (color y opacidad), `--curva-paso` (entre páginas), `--curva-sube` (palabras). Tiempos: `--rapido --base --lento --entrada`.
- Escenas: `.escena > .escena-fondo + .ventana > .ventana-barra + .ventana-vista`. La ventana se arrastra sola por su barra.
- `.tarjeta`, `.pildora`, `.liga`, `.subraya`, `.sigue`, `.ilustrativa` y `.ilustrativa--foto` (plaquita oscura: se lee sobre cualquier foto; en tu página solo se cambia su lugar o su tamaño, no su color).
- Letra secundaria: `--tinta-2` sobre papel o blanco; `--nube-letra` si es chica y va sobre azul. `--nube-2` y `--nube-3` son para letra grande o líneas: en letra chica no se leen.
- El corte de celular del encabezado es 1023 px; el del pie, 900 px. Usa 900 px para tus columnas salvo que la referencia haga otra cosa.

## Movimiento sin escribir código

| Atributo | Qué hace |
|---|---|
| `data-entra` | aparece y sube 28 px al verse; `style="--i:2"` le da turno (90 ms cada uno) |
| `data-turnos` | en el contenedor: a cada hijo le toca su turno |
| `data-palabras` | el título sube palabra por palabra detrás de su máscara |
| `data-cuadros` | en el marco de una foto: se arma de cuadros grandes a la foto completa. `data-tono="no"` para que no pase por azul |
| `data-recibe` | en el marco de la foto principal de la página: la foto que viene de la página anterior se encoge hasta ahí |
| `data-crece` | en la liga de una tarjeta con foto: al tocarla, la foto llena la pantalla y abre la página. `data-marco` en el recorte de la foto, `data-crece-texto` en el rótulo, `data-grande="/ruta"` en la imagen si la de destino es otra |
| `data-escena="/ruta.webp"` y `data-foco="60% 60%"` | en cualquier liga: el paso a la otra página se hace con esa foto |
| `data-contacto` (`data-asunto`) | abre la ventana de contacto |
| `data-cursor` | `abraza` (marco alrededor), `contorno` (su forma exacta), `juega` (▶ y letrero en `data-cursor-texto`), `punto` |
| `data-barra="cielo"` o `"papel"` | en una sección a todo lo ancho dentro de la hoja: la barra toma ese color al pasar por ella |
| `data-rueda` | dentro de este elemento la rueda del ratón se comporta normal (listas con scroll propio) |
| `data-directo` | la liga abre sin transición |

Todas las ligas internas ya hacen su paso entre páginas; no hay que hacer nada. La cortina arranca con el clic, sin esperar: desde que el cursor o el dedo tocan la liga ya vienen en camino la página y la foto con la que sube, y su muestra chiquita se prepara en ese rato. Si la foto no alcanzó a llegar, la cortina entra sobre el azul mientras su orilla apenas asoma.

## Movimiento con código

En tu `index.js` (son módulos; lo compartido no se duplica):

```js
import { $, $$, avance, alVer, cuadro, anima, tramo, acota, mezcla, curva, carga, quieto, fino, espera } from "../../../comun/guion/utiles.js";
import { arma } from "../../../comun/guion/cuadros.js";
import { estela, trama } from "../../../comun/guion/estela.js";
import { irA } from "../../../comun/guion/rueda.js";
import { recibe, pasoListo, llegada } from "../../../comun/guion/paso.js";
```

- `avance(el, p => …, { modo })`: movimiento atado al scroll, igual al bajar y al subir. `"fija"` (bloque alto con algo pegado adentro), `"pasa"` (de que asoma a que sale), `"entra"` (de que asoma a que llega arriba).
- `tramo(p, .2, .5)`: qué tanto va ese pedazo, de 0 a 1.
- `alVer(el, fn, { umbral, una, margen })`: cuando se ve. Con `una: false` avisa también al salir, para detener lo que se repite.
- `cuadro((ahora, dt) => …)`: por cuadro; regresa `false` para detenerlo. **Detén lo que no se ve.**
- `anima(ms, (p) => …, curva.principal)`.
- `irA(y, ms)`: bajar suave hasta un punto. La rueda ya es suave en todo el sitio; no instales Lenis ni otra.
- `pasoListo`: promesa que se cumple cuando la foto que venía de la otra página ya empezó a acomodarse. Lo que entra al abrir espera a eso.
- `llegada`: trae `imagen` y `foco` si se viene de otra página del sitio; `null` si se abrió directo.

Páginas de servicio (03 a 06): no llevan `data-recibe`. La plantilla (`comun/servicio/`) recibe el paisaje a pantalla completa y mete el texto y las tarjetas después de `pasoListo`.

Para celular y para quien pide menos movimiento: `quieto()` es verdadero con «reducir movimiento» (enseña todo ya en su lugar) y `fino()` solo con ratón.

## Reglas que ahorran vueltas

- Bloques fijos: `position: sticky; height: 100svh` (en celular `100lvh`) y **ningún** antecesor con `overflow: hidden`. `.hoja` recorta con `clip-path`, así que sí se puede.
- Nada de `scroll-snap` forzado ni de texto que se retrase de su imagen en el celular.
- No uses `word-spacing` junto con `text-wrap: balance`: en Safari de iPhone parte los títulos.
- Fotos: `width`, `height`, `loading="lazy"` debajo de la primera pantalla y `alt` de verdad (vacío si es adorno).
- Revisa siempre 1440×900, 820×1180 y 390×844, con `compara.cjs`, y además 1920×1080 y 1024×768.
