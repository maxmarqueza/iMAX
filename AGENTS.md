# AGENTS.md — Rediseño integral del sitio de IMAX (unoimax.com)

Instrucciones para cualquier agente o chat que trabaje en esta rama. Léelo completo antes de tocar nada.
Lo que decía este archivo antes del rediseño está en `docs/AGENTS-anterior.md`: es historia. **De ahí sirven los datos y el material, no el diseño.**

## Qué estamos haciendo

- IMAX es una inmobiliaria, desarrolladora y constructora de naves y parques industriales en México. Renta, vende, construye a la medida y desarrolla parques.
- Max (el dueño) pidió el 2026-12-24 rehacer el sitio completo con **https://primero.com/?lang=es como especificación visual, de estructura, de movimiento y de navegación**. En sus palabras:
  - «No estoy buscando simplemente inspiración, ideas generales ni una interpretación libre de su diseño. Quiero conservar con la máxima fidelidad posible su estructura, distribución, diseño, formato, composición, colores, proporciones, movimientos, animaciones, transiciones, interacciones y experiencia de navegación.»
  - «Lo que debemos readaptar principalmente es nuestra información, nuestra identidad empresarial, nuestros productos, nuestros servicios y nuestros recursos gráficos propios.»
  - «La fidelidad al sitio de referencia será el principal criterio de aceptación de todo el proyecto.»
  - «No quiero que todas nuestras secciones terminen utilizando ilustraciones, dibujos, fondos blancos o diseños en blanco y negro. Quiero conservar la riqueza, variedad y diversidad visual del sitio de referencia.»
  - «Evita reinterpretaciones creativas innecesarias, simplificaciones, diseños genéricos, plantillas convencionales». «No agregues efectos arbitrarios que no correspondan con la experiencia original.»
- **Dirección: unoimax.com, desde el 2026-12-26.** Max la compró en GoDaddy y pidió usarla (la escribió «1imax.com», que no está registrada; la suya es unoimax.com). grupoimax.mx, la anterior, solo manda a la nueva, página por página (proyecto `grupoimax-mx` en el Vercel de Max; los registros están en la bitácora de `rediseno/docs/MAESTRO.md`). La dirección se cambia en un solo lugar: `rediseno/comun/mapa.json`, «sitio».
- **Terminado y publicado en grupoimax.mx el 2026-12-25**, con permiso de Max: «cuando ya esté todo en main, no haya quedado nada en ramas, se publica y quiero borrar los chats». Lo hicieron un coordinador y doce chats, uno por sección; ya no existen. Todo quedó en `main`, y lo que hay que saber, en `rediseno/docs/`.

Documentos, en este orden: `rediseno/docs/REFERENCIA.md` (cómo es y cómo se mueve la referencia, con medidas), `rediseno/docs/MAPA.md` (qué página nuestra corresponde a cuál, menú, pie, datos y textos), `rediseno/docs/MAESTRO.md` (quién hace qué y en qué va) y `rediseno/docs/agentes/NN-*.md` (tus instrucciones).

## Reglas firmes

1. **Nada se publica sin que Max lo pida.** Se trabaja en `main` (o en una rama aparte que se junta a `main`). Lo que ve la gente sale de `gh-pages` y solo se cambia con `bash rediseno/herramientas/publica.sh "qué cambió"`; nunca se edita a mano ni se le empuja `main` directo.
2. **Lo compartido afecta a todas las páginas** (`rediseno/comun/`): letra, color, espacios, menú, pie, botones, scroll y transiciones. Antes de cambiarlo, dilo; después, revisa todas las páginas en 1440×900 y 390×844. Dónde está cada cosa: `rediseno/docs/MAESTRO.md` y los `LEEME.md` de cada plantilla.
3. **El repositorio es público.** No subas nada de Primero: ni capturas, ni fotos, ni videos, ni código, ni textos suyos. Las comparaciones lado a lado se guardan en `rediseno/capturas/`, que git ignora. Tampoco subas correos, claves ni datos personales.
4. **Se reproduce el diseño, no se copia su material.** Mide proporciones, colores, tiempos y comportamiento, y constrúyelo con código, textos, fotos y dibujos nuestros. No descargues sus archivos para usarlos. No envíes sus formularios.
5. **No inventes datos de IMAX:** ni cifras, ni clientes, ni certificaciones, ni ubicaciones, ni inventario, ni plazos, ni testimonios, ni premios. Donde la referencia enseña cifras, clientes o prensa, va un equivalente con información cierta. Lo que se sabe está en `rediseno/docs/MAPA.md`. En las escenas de interfaz los datos de ejemplo se entienden como ejemplo (medidas de un plano, pasos de una obra, un mensaje), nunca como un resultado de IMAX.
6. **Todo lo gráfico es nuevo y nada sale de lo que ya existía.** Max, 2026-12-24, lo último: «no te bases en las fotos y videos que tenemos para realizar los dibujos. Ni quiero que utilices esas fotos ni videos. Puedes realizar dibujos de cero o puedes generar imágenes en Higgsfield.» No se usa ninguna foto, video ni dibujo anterior, **tampoco las tomas reales de obra**, y nada se calca ni se dibuja a partir de ellos. Donde la referencia lleva dibujo, plano, ícono o escena, haz uno nuestro, de cero; donde lleva foto o video, va imagen nueva de Higgsfield o una escena hecha por nosotros con esas imágenes nuevas. No uses nada de `img/`, `video/`, `historia/`, `opciones/`, `nuevo/` ni los dibujos de `sitio/`. (La carpeta `recursos/reales/` y lo que salió de ella se quita del sitio.)
7. **Créditos:** solo el coordinador genera imágenes, **directo en 8K y sin pruebas** (Max: «Es nomás revisar bien los prompts»): antes de mandar cada una se revisa como lo haría el ingeniero que construye la nave, con `rediseno/herramientas/fotos/NAVE.md`. **Nadie genera video.** Si te falta una foto, descríbela en tu entrega (encuadre, proporción, luz y para qué) y sigue con un recuadro de color del sistema en su lugar. Las escenas de interfaz, planos e íconos los construyes tú, nuevos, en HTML, SVG o lienzo.
8. **Etiqueta:** toda foto generada o escena 3D que parezca real lleva «Imagen ilustrativa», chica y discreta. Como ya no hay tomas reales, ninguna foto se presenta como trabajo hecho por IMAX: se dice «así se levanta una nave», no «esta obra es nuestra». En la portada no va.
9. **Naves como las de IMAX:** lámina blanca, techo en diente de sierra, rodapié de ladrillo, columnas blancas, escala mexicana. En los andenes la rampa **baja** hacia la cortina, para que la caja del tráiler quede al ras del piso de la nave.
10. **Logo:** solo el símbolo (`rediseno/recursos/simbolo.svg`; en blanco, `simbolo-blanco.svg`). No se adelgaza, no se rediseña, no lleva letras.
11. **Contacto:** WhatsApp 33 1467 1188 (`https://wa.me/523314671188`). No hay correo ni teléfono fijo. La razón social, el domicilio y quién atiende los asuntos de privacidad (Max, 2026-12-26) salen solo en el aviso de privacidad y en su versión corta, junto a los formularios; se cambian en `rediseno/comun/mapa.json`, «empresa».
12. Textos en español de México, tuteando, claros y sin palabras de relleno. No menciones la referencia en el sitio.

## Cómo trabaja cada agente (obligatorio, en este orden)

Desde el 2026-12-27 todo se hace entre dos, quien coordina y un solo subagente, y entran más solo si los dos no alcanzan o si llega otra tarea mientras están ocupados, con el método de la configuración general de Max (`rediseno/docs/MAESTRO.md`, «Para retomar»). Donde este archivo dice «agente», es cualquiera de ellos.

1. **Comprensión global.** Recorre **toda** la referencia, no solo tu parte: inicio, los cuatro productos, las industrias, el caso, nosotros, vacantes, recursos, seguridad, legales, 404, menús, ventana de contacto, celular. Baja lento, sube, pasa el cursor, haz clic. Las capturas quietas no bastan.
2. **Investigación especializada.** Regresa a tu sección y estúdiala las veces que haga falta: antes, durante y después del scroll, qué aparece, qué se superpone, qué se transforma, cuánto dura y cómo se desacelera, en 1440×900, 820×1180 y 390×844.
3. **Documentación técnica** en `rediseno/docs/entregas/NN.md`, antes de construir: estructura, medidas, letra, colores, recursos, animaciones con tiempos, interacciones, scroll, transiciones y versión de celular.
4. **Desarrollo** con las piezas de `rediseno/comun/` y la misma estructura, proporciones y comportamiento que tu referencia.
5. **Control de calidad.** Compara lado a lado con el mismo tamaño de pantalla y en la misma posición (`compara.cjs`), escribe las diferencias, corrígelas y repite hasta que no queden diferencias importantes. Prueba también al subir, en tableta, en celular, con teclado y con «reducir movimiento».

No entregues algo solo porque funciona: tiene que verse y moverse como la referencia, con nuestra información.

## Cómo se arma y se prueba

La base compartida (`rediseno/comun/`) ya está terminada y todo está en `main`: no hay ramas por agente que traer. Se trabaja en la misma carpeta, nunca dos en el mismo archivo a la vez.

```bash
cd rediseno/herramientas && npm install          # una vez
node arma.mjs                                    # junta todo en rediseno/publico/
node sirve.mjs                                   # http://localhost:4180
node recorre.cjs primero /product/bi mi-carpeta  # recorre la referencia bajando y subiendo, con hoja de cuadros
node recorre.cjs nuestro /naves/renta/ mi-carpeta
node compara.cjs /product/bi /naves/renta/ par   # las dos, lado a lado, misma pantalla y mismo avance
node toca.cjs primero / menu guion.js            # graba mientras corre un guion de clics y cursor
```

Opciones de tamaño: `1440 900`, `820 1180 cel`, `390 844 cel`. Todo sale en `rediseno/capturas/`. Una página a la vez y sin prisa: no satures el sitio de referencia.

Chromium y Playwright ya vienen instalados; no los reinstales. Aquí no hay tarjeta de video: los efectos con WebGL corren lento, no los juzgues por la fluidez de la captura.

## Entrega

- Confirma en español, con mensajes que digan qué cambió para quien ve el sitio. Sube seguido a tu rama.
- `rediseno/docs/entregas/NN.md` lleva: documentación técnica, qué se construyó, comparación (diferencias encontradas, corregidas y las que quedan, con el porqué), verificaciones (qué se probó, en qué tamaños y con qué resultado) y peticiones al coordinador.
- Al terminar una etapa, avísale a quien coordina con SendMessage a «main». Si algo de la plataforma no te deja hacer algo, dilo tal cual; no simules pruebas ni resultados.

## Cómo hablar con Max, si te escribe

Español de México, sin tecnicismos, 2 a 5 líneas y siempre con el siguiente paso. No es técnico: haz el trabajo, no le des instrucciones. Si pide un cambio global, pásaselo al coordinador.
