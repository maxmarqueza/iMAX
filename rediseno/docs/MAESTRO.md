# Documento maestro · Rediseño integral del sitio de IMAX (unoimax.com)

**Referencia obligatoria:** https://primero.com/?lang=es. Es la especificación visual, de estructura, de movimiento y de navegación. Solo cambian la información, la identidad y los recursos gráficos, que son de IMAX.
**Criterio principal de aceptación (Max):** «La fidelidad al sitio de referencia será el principal criterio de aceptación de todo el proyecto.»
**Coordinador general:** el chat «imax». Hace la portada, la base compartida, la integración, la revisión de cada entrega y la auditoría final.
**Publicación:** publicado el 2026-12-25, con permiso de Max, en grupoimax.mx; desde el 2026-12-26, en **unoimax.com** (`comun/mapa.json`, «sitio»). Se publica con `bash rediseno/herramientas/publica.sh "qué cambió"`, solo cuando Max lo pida.

Este documento lo actualiza solo el coordinador. Cada agente escribe en `docs/entregas/<su número>.md`.

## Para retomar (2026-12-29)

- El sitio está publicado y revisado en https://unoimax.com (`gh-pages` 2fe6fa2, 2026-12-31). Todo está en `main`; no quedó ningún encargo a medias.
- **Google Search Console, hecho el 2026-12-28:** solo unoimax.com, como pidió Max, con su cuenta de Google. El registro TXT `google-site-verification` de GoDaddy no se quita: con él Google comprueba que el dominio es suyo. Se envió `https://unoimax.com/sitemap.xml` y se pidió que revise la portada; falta que Google lo lea y meta las páginas a su buscador (ese día la portada todavía no estaba). grupoimax.mx no se da de alta.
- **Aprendido con Google:** en Search Console, «Cualquier proveedor de DNS» da el registro para ponerlo a mano, sin darle a Google acceso a GoDaddy. Al día siguiente del alta es muy pronto para revisar.
- **Lo que sigue:** a partir del 2027-01-04, entrar a Search Console y ver si Google ya leyó el mapa del sitio y si la portada ya sale en su buscador. Si el mapa sigue en «No se ha podido obtener», enviarlo otra vez. No proponer dar de alta otros sitios: Max ya decidió que solo unoimax.com.
- **Revisado el 2026-12-29:** las 20 páginas del mapa abren bien y el mapa está sano; Google todavía no lo lee («No se ha podido obtener») y su informe de páginas sigue en proceso. No se reenvió nada.
- **Falta de Max:** naves o lotes disponibles (el 2026-12-31 dijo «Aún no hay naves» y que el inventario queda para después), condiciones de renta y venta, y de preferencia que un abogado vea el aviso de privacidad y los términos.
- **Portada nueva, publicada el 2026-12-31:** la nave se arma con el scroll una carretera llega hasta su portón y al final la vista sube al cielo, donde sale la frase. Max la pidió ese día; ya no vale el «Déjala así» de la anterior. Max dio su visto bueno: «Sí, publícala». Cómo es: `docs/entregas/00.md`; cómo se dibuja: `herramientas/dibujo/LEEME.md`, «La portada».
- Las pruebas del sitio en vivo están solo en la Mac de Max, en `rediseno/capturas/pruebas-en-vivo/` (git las ignora).

## Configuración de todos los agentes

Así se trabajó el 24 y 25 de diciembre de 2026, con doce chats que ya no existen. Hoy vale lo de «Para retomar».

| Qué | Cómo |
|---|---|
| Entorno | En la nube, entorno «iMAX sitio web» (abre primero.com, sus videos y grupoimax.mx) |
| Razonamiento | MAX (`effort: max`), comprobado con `get_session` después de crear cada chat |
| Código | El repositorio de siempre, en ramas aparte: una por agente (`rediseno/NN-nombre`). Se integra en `main-3qeq64`; `main` y `gh-pages` no se tocan |
| Reglas | `AGENTS.md`; medidas de la referencia en `docs/REFERENCIA.md`; correspondencias en `docs/MAPA.md`; instrucciones propias en `docs/agentes/NN-*.md` |
| Entrega | `docs/entregas/NN.md` con la documentación técnica de su sección, la comparación lado a lado y las verificaciones |

## Agentes

| Nº | Chat | Sección a su cargo | Referencia exacta | Apartado | Archivos que puede modificar | Depende de |
|---|---|---|---|---|---|---|
| 00 | imax (coordinador) | Portada: carga, pantalla inicial, recorrido con scroll y frase; base compartida; integración | https://primero.com/?lang=es | `#hero`, `#metodo`, `.logos-sec`, menú y pie | `comun/`, `herramientas/`, `paginas/inicio/portada.*`, `docs/` | — |
| 01 | IMAX 01 · Inicio, los cuatro servicios | Inicio: índice fijo con cuatro escenas (renta, venta, a la medida, parques) | https://primero.com/?lang=es | `#que-hacemos` | `paginas/inicio/servicios.*`, `recursos/inicio/servicios/` | 00 |
| 02 | IMAX 02 · Inicio, acompañamiento, industrias, obra y guías | Inicio: tres tarjetas 01–03, lista de industrias, obra destacada, panel oscuro y cuatro guías | https://primero.com/?lang=es | `#como`, `#industrias`, `#caso`, `.trust`, «En la prensa» | `paginas/inicio/{pasos,industrias,obra,confianza,guias}.*`, `recursos/inicio/resto/` | 00; fotos de 07 y 08 |
| 03 | IMAX 03 · Renta de naves | `/naves/renta/` | https://primero.com/product/bi?lang=es | Página completa | `paginas/naves/renta/`, `recursos/renta/` | 00 (plantilla de servicio) |
| 04 | IMAX 04 · Venta de naves | `/naves/venta/` | https://primero.com/product/ontology?lang=es | Página completa | `paginas/naves/venta/`, `recursos/venta/` | 00 (plantilla de servicio) |
| 05 | IMAX 05 · Construcción a la medida | `/construccion/` | https://primero.com/product/agents?lang=es | Página completa | `paginas/construccion/index.*`, `recursos/construccion/` | 00 (plantilla de servicio) |
| 06 | IMAX 06 · Parques industriales | `/parques/` | https://primero.com/product/internal-apps?lang=es | Página completa | `paginas/parques/index.*`, `paginas/parques/plano.mjs` | 00 (plantilla de servicio) |
| 07 | IMAX 07 · Industrias A | Plantilla de industria y `/industrias/logistica/`, `/industrias/manufactura/`, `/industrias/almacenamiento/`, `/industrias/comercio-electronico/` | https://primero.com/industries/retail?lang=es · /manufacturing · /consumer-packaged-goods · /financial-services | Páginas completas | `paginas/industrias/plantilla.*` y sus cuatro carpetas, `recursos/industrias/` (las suyas) | 00 |
| 08 | IMAX 08 · Industrias B | `/industrias/alimentos/`, `/industrias/automotriz/`, `/parques/desarrollo/`, `/naves/` | https://primero.com/industries/insurance?lang=es · /governance · /real-estate · /retail | Páginas completas | Sus cuatro carpetas, `recursos/industrias/` (las suyas) | 00 y la plantilla de 07 |
| 09 | IMAX 09 · Trabajos | `/trabajos/` | https://primero.com/customers/sede?lang=es | Página completa | `paginas/trabajos/`, `recursos/trabajos/` | 00 |
| 10 | IMAX 10 · Nosotros | `/nosotros/` | https://primero.com/about?lang=es | Página completa | `paginas/nosotros/`, `recursos/nosotros/` | 00 |
| 11 | IMAX 11 · Proceso, preguntas y glosario | `/construccion/proceso/`, `/preguntas/`, `/preguntas/glosario/` | https://primero.com/resources?lang=es · /careers · /security | Páginas completas | Sus tres carpetas, `recursos/proceso/`, `recursos/glosario/` | 00 |
| 12 | IMAX 12 · Contacto, privacidad y 404 | Ventana de contacto, `/contacto/`, `/privacidad/`, `404` | https://primero.com/?lang=es (ventana de contacto) · /careers/ai-engineer-fde · /privacy-clients · /terms · /404 | Ventana, formulario, documento legal y página no encontrada | `paginas/contacto/`, `paginas/privacidad/`, `paginas/404/`, `comun/contacto.*` | 00 |

## Objetivo individual

| Nº | Objetivo |
|---|---|
| 00 | Que la entrada, el vuelo sobre el campo, la frase que se arma y el paso al papel se sientan igual que en la referencia, con la nave de IMAX como protagonista. Que todo lo compartido sea uno solo |
| 01 | Que al bajar, el índice quede fijo y cada servicio tome su turno con su propia escena animada dentro de la ventana, igual de sincronizado al subir |
| 02 | Que las cinco piezas del final del inicio conserven su color, su ritmo y su interacción: tarjetas azul, negra y blanca; lista con foto; tarjeta de obra; panel oscuro con número que gira; cuatro tarjetas finales |
| 03–06 | Que cada servicio tenga su propio paisaje, su propia historia en tres pasos y sus propias escenas de interfaz, con la hoja que entra de lado hasta quedar a la mitad |
| 07–08 | Que cada industria tenga su foto cálida con anotación, sus tres columnas con ícono animado, sus tres demostraciones, su lista, sus preguntas y su cierre |
| 09 | Que el camino de una nave, del terreno a la entrega, se cuente como el caso de éxito: ficha, dos tarjetas de color, tres capítulos con gráfica y cierre (con imágenes nuevas; las tomas reales ya no se usan) |
| 10 | Que Nosotros tenga el mismo degradado, el video ancho, el título fijo y la tira final |
| 11 | Que las etapas de obra se recorran como la lista de medios (con la foto que sigue al cursor), las preguntas como las vacantes y el glosario como el documento con índice y buscador |
| 12 | Que la ventana de contacto nazca del botón que se tocó, funcione por WhatsApp y que el aviso y la página 404 conserven su comportamiento |

## Estado

| Nº | Chat | Entorno comprobado | Razonamiento comprobado | Etapa | Evidencias | Observaciones | Correcciones pendientes | Verificaciones | Aprobación del coordinador |
|---|---|---|---|---|---|---|---|---|---|
| 00 | este chat | Sí, nube | Sí, MAX | Portada nueva (2026-12-31): la nave se arma con el scroll; **aprobada y publicada** ese día. La anterior, **aprobada** el 2026-12-25 | `docs/entregas/00.md`, `docs/REFERENCIA.md`, `paginas/inicio/portada.*`, `herramientas/paisaje/`; hojas lado a lado y video comparativo, privados | En la referencia el recorrido es puro campo; aquí se pasa junto a la nave y se llega a una en obra | Verla en un iPhone real | Lado a lado con la referencia en 14 posiciones (computadora), 11 (tableta) y 12 (celular); entrada en tiempo real; bajar y subir; rueda; teclado; celular acostado; movimiento reducido; sin video; sin JavaScript | Sí, 2026-12-25 |
| 01 | `session_01AbPSw6V9fPL5LKHyfeDDXg` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/01.md` | — | Ninguna | Las suyas, en `docs/entregas/01.md`. Del coordinador: lado a lado con `#que-hacemos` en los tres tamaños | **Aprobada** |
| 02 | `session_01AbPSw85VfbcCt7CJKtQC77` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/02.md` | Ya con las fotos nuevas de industrias y de obra | Ninguna | Las suyas, en `docs/entregas/02.md`. Del coordinador: lado a lado con `#como` a la hoja final en los tres tamaños | **Aprobada** |
| 03 | `session_01AbPSw82nhbVr8Xrw2JEeLN` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/03.md` | Más larga que su referencia: conserva la sección de WhatsApp y una parada más | Ninguna | Las suyas, en `docs/entregas/03.md`. Del coordinador: lado a lado con `/product/bi`; tablero fijo en cuatro tabletas; celular chico y acostado | **Aprobada** |
| 04 | `session_01AbPSw8RvFCQSYN37Vy8qjs` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/04.md` | Más larga que su referencia: cuenta más pasos de la compra | Ninguna | Las suyas, en `docs/entregas/04.md`. Del coordinador: lado a lado con `/product/ontology`; tablero fijo en cuatro tabletas; celular chico | **Aprobada** |
| 05 | `session_01AbPSw8X2L3DHiDkWf5w17r` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/05.md` | — | Dos promesas del texto por confirmar con Max (abajo) | Las suyas, en `docs/entregas/05.md`. Del coordinador: lado a lado con `/product/agents`; tablero fijo en cuatro tabletas; celular chico y acostado | **Aprobada** |
| 06 | `session_01AbPSw7KrbPyv7zuLsvcB23` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/06.md` | — | Ninguna | Las suyas, en `docs/entregas/06.md`. Del coordinador: lado a lado con `/product/internal-apps`; tablero fijo en cuatro tabletas; celular chico | **Aprobada** |
| 07 | `session_01AbPSw5vsD6ntb3Cfmrrang` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/07.md` | Ya con sus 16 fotos nuevas | Ninguna | Las suyas, en `docs/entregas/07.md`. Del coordinador: las cuatro lado a lado con su referencia; miden lo mismo | **Aprobada** |
| 08 | `session_01AbPSw8Rn4y7dPK6bEYjxEo` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/08.md` | Ya con sus 16 fotos nuevas; una se corrigió a mano (andén frío) | Opcional: rehacer «detalle 2» de Automotriz, 6.25 créditos, si Max lo autoriza | Las suyas, en `docs/entregas/08.md`. Del coordinador: las cuatro lado a lado con su referencia; miden lo mismo | **Aprobada** |
| 09 | `session_01AbPSwAPgNFB2LwDbopJDwx` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/09.md` | Cuenta cómo se levanta una nave, con imágenes nuevas; lleva una tira de ocho momentos que la referencia no tiene | Ninguna | Las suyas, en `docs/entregas/09.md`. Del coordinador: lado a lado con `/customers/sede` | **Aprobada** |
| 10 | `session_01AbPSw7sjFAV9WJqr6mRYMZ` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/10.md` | Video nuevo, hecho con las fotos nuevas y programa propio | Ninguna | Las suyas, en `docs/entregas/10.md`. Del coordinador: lado a lado con `/about`; video en los tres tamaños; los tres giros con el dedo en celular y tableta | **Aprobada** |
| 11 | `session_01AbPSw6RA41W6i4kPm5b8Xh` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/11.md` | Preguntas y glosario son más largos porque llevan más renglones | Ninguna | Las suyas, en `docs/entregas/11.md`. Del coordinador: las tres lado a lado con `/resources`, `/careers` y `/security`; visor del recorrido | **Aprobada** |
| 12 | `session_01AbPSw7NxceisoaVAj3xdNc` | Sí, nube (iMAX sitio web) | Sí, MAX | Entregada, integrada en `main-3qeq64` y revisada | `docs/entregas/12.md` | La ventana de contacto y el formulario mandan a WhatsApp | Ninguno (los datos de la empresa los dio Max el 2026-12-26) | Las suyas, en `docs/entregas/12.md`. Del coordinador: contacto, privacidad y 404 lado a lado con su referencia; la nube de la 404 se bajó al cielo nuevo | **Aprobada** |

## Revisión final

Cada página se abrió junto a su referencia en el mismo tamaño de pantalla y en la misma posición (`herramientas/compara.cjs`), y se corrigió hasta no dejar diferencias importantes. Las hojas de comparación están en `rediseno/capturas/`, que git ignora: aquí no se sube nada de la referencia.

Recorrido con scroll a 1440×900, en pixeles:

| Página | Referencia | Allá | Aquí | Por qué difiere |
|---|---|---|---|---|
| Inicio | `/` | 9554 | 9554 | — |
| Renta | `/product/bi` | 3547 | 4348 | una parada más y la sección de WhatsApp |
| Venta | `/product/ontology` | 4006 | 5247 | más pasos de la compra |
| Construcción a la medida | `/product/agents` | 4914 | 4925 | — |
| Parques | `/product/internal-apps` | 3475 | 3475 | — |
| Logística | `/industries/retail` | 5779 | 5779 | — |
| Manufactura | `/industries/manufacturing` | 5252 | 5252 | — |
| Almacenamiento | `/industries/consumer-packaged-goods` | 5363 | 5364 | — |
| Comercio electrónico | `/industries/financial-services` | 5226 | 5226 | — |
| Alimentos | `/industries/insurance` | 5187 | 5187 | — |
| Automotriz | `/industries/governance` | 5417 | 5417 | — |
| Desarrollo de parques | `/industries/real-estate` | 5187 | 5187 | — |
| Naves | `/industries/retail` | 5779 | 5816 | — |
| Trabajos | `/customers/sede` | 3902 | 5002 | los ocho momentos de una obra |
| Nosotros | `/about` | 3318 | 3318 | — |
| Proceso de obra | `/resources` | 3273 | 3380 | — |
| Preguntas | `/careers` | 1530 | 5822 | son más preguntas que vacantes |
| Glosario | `/security` | 2500 | 4512 | son más palabras |
| Contacto | `/careers/ai-engineer-fde` | 3833 | 2987 | menos texto antes del formulario |
| Privacidad | `/privacy-clients` | 14006 | 4318 | un documento legal más corto |

Inicio en tableta: 9924 y 9924. En celular: 9426 allá y 9260 aquí.

También se probó en todo el sitio: 390×844, 820×1180 y 1440×900; las veinte páginas en los mismos lugares al bajar y al subir (1440×900 y 390×844); menú con cursor y con el dedo; teclado en las 22 rutas; ligas y paso entre páginas; movimiento reducido; sin barra horizontal ni errores en consola. En los cuatro servicios, además, tabletas de 744 a 820 de ancho y celular chico (360×740 y 390×664). Con el celular acostado, seis páginas: Inicio, Renta, Construcción, Logística, Nosotros y Trabajos.

**iPhone (2026-12-26):** las 19 páginas se recorrieron en Safari de iPhone simulado (iOS 18.3 y 27, repartidas entre los dos). **Lo que no se ha probado:** un iPhone físico.

**Lo que falta de Max:** de preferencia, que un abogado vea el aviso de privacidad y los términos; naves disponibles, ciudades e industrias que atiende, si quiere enseñarlas.

## Orden de arranque

Los doce chats arrancan a la vez (Max, 2026-12-24: «Arráncalo todos de corrido, no de 3 en 3. Tengo un restablecimiento gratis. Estaré al tanto.»).

## Bitácora de decisiones

- 2026-12-24. Se recorrió la referencia completa en computadora, tableta y celular (inicio, cuatro productos, industrias, caso, nosotros, vacantes, recursos, seguridad, legales, 404, menús, ventana de contacto, botones, cursor, pasos entre páginas y scroll en las dos direcciones).
- 2026-12-24. La referencia no usa GSAP, Lenis ni Three.js: tiene su propio código. El nuestro también será propio y ligero, sin copiar el suyo.
- 2026-12-24. (Sustituida ese mismo día) El paisaje de la portada y los de los servicios iban a salir de nuestra escena en 3D ya hecha.
- 2026-12-24. Donde la referencia enseña cifras, clientes, prensa o inversionistas, va un equivalente con información cierta de IMAX. No se inventa nada.
- 2026-12-24. Max autorizó los créditos: «Y sí autorizo que uses créditos en Higgsfield. De preferencia Nano Banana 3, 8K, máxima calidad. Quiero lo mejor de lo mejor en este sitio web, sección por sección.» Las fotos las genera solo el coordinador, para que todas compartan luz y estilo y se lleve una sola cuenta del gasto. El video sigue necesitando un permiso aparte.
- 2026-12-24. Se le propuso a Max un repositorio privado para el rediseño, porque el actual es público. Contestó: «Usa el actual». El trabajo va en ramas aparte, sin tocar lo publicado.
- 2026-12-24. Max: «Y es importante no utilizar fotos ni dibujos que ya tenemos hechos. Para fotos prefiero crear fotos nuevas en Higgsfield.» Toda la imagen del sitio se hace de nuevo, portada incluida. Solo se conservan los videos y fotos reales de obra, para Trabajos y Nosotros. Después lo aclaró: «Esta instruccion no significa que no se pueden crear nuevos dibujos, solo aclaro. Era mas bien referente a las fotos.» Los dibujos nuevos van donde la referencia los lleva.
- 2026-12-24, 11:33 (hora de México). Se crearon los doce chats a la vez. En los doce se comprobó con `get_session`: entorno en la nube, razonamiento MAX y su rama propia.
- 2026-12-24. El vuelo de la portada y los paisajes de servicios se dibujan con un programa propio (`herramientas/paisaje/`), cuadro por cuadro y sin gastar créditos. Son nuevos: nada viene de los dibujos anteriores.
- 2026-12-24. Portada. Max: «No, la portada estaba bien como la teníamos, era nomás perfeccionarla. ¿Estás haciendo una portada nueva?» y enseguida: «O a ver, termina la portada que estabas haciendo y muéstramela.» Se termina la nueva y se le enseña; la publicada no se toca. Si prefiere la publicada, la portada del rediseño parte de esa.
- 2026-12-24. Las doce secciones ya están juntas en `main-3qeq64`, sin choques. El pie lleva los mismos renglones que el de la referencia (7 y 3) para medir lo mismo.
- 2026-12-24. El coordinador recorrió las 23 páginas ya juntas, de arriba abajo, en 1440×900: completas, sin barra horizontal y sin errores en consola. Lo provisional son las fotos de industrias, de etapas y de la mesa de Nosotros.
- 2026-12-24. La portada nueva quedó terminada, con sus dos vuelos definitivos (computadora y celular), y se le enseñó a Max en una vista previa privada de su cuenta y en dos videos. Falta que elija entre esta y la publicada.
- 2026-12-24, 15:45 (hora de México). Max, después de ver la vista previa: «no te bases en las fotos y videos que tenemos para realizar los dibujos. Ni quiero que utilices esas fotos ni videos. Puedes realizar dibujos de cero o puedes generar imágenes en Higgsfield.» Se quitan del sitio nuevo todas las tomas reales: estaban en Trabajos (toda la página), Nosotros (el video y tres fotos), Proceso de obra (la foto ancha, el recorrido y once tomas), Inicio («Obra en marcha») y una tarjeta de Logística. Se revisó de dónde salió cada foto generada y cada dibujo: ninguno partió de material anterior; las fotos de Higgsfield solo llevaron de referencia pruebas nuestras hechas ese mismo día.
- 2026-12-24. Fotos de obra: trece, de la misma nave hecha a escala (`herramientas/fotos/NAVE.md`), en Nano Banana 3 y ya en 8K. Antes se habían sacado pruebas chicas y Max lo corrigió: «No debiste haber hecho pruebas, debiste de haber ido directo al 8K. Ya me costó dinero. Es nomás revisar bien los prompts». Desde entonces: sin pruebas, directo en 8K, y cada encargo se revisa antes como lo haría el ingeniero que construye la nave (andenes, puertas, canalones, armaduras).
- 2026-12-24, 16:52 (hora de México). Portada: Max vio las dos juntas y contestó «1», la nueva (vuelo sobre lomas hasta la nave). Queda como la del sitio nuevo.
- 2026-12-24. El video de Nosotros y de Proceso de obra se hizo de nuevo con las trece fotos nuevas y programa propio (`herramientas/pelicula/`), sin gastar créditos. Ya no queda ninguna toma anterior en el sitio nuevo.
- 2026-12-24. Se revisaron como constructor las fotos de andenes ya puestas. Una fallaba: en Alimentos, «Un andén que no pierde el frío» traía el hule del sello por dentro de la nave y dejaba ver el día alrededor de la caja. Se corrigió a mano y sin créditos (`herramientas/fotos/anden-frio.py`). La de Automotriz con piso levantado, rampa que sube y escalones es una construcción posible, pero no como las de IMAX: rehacerla cuesta 6.25 créditos y se le consulta a Max.
- 2026-12-24. La cortina entre páginas arranca en el instante del clic y con la foto a la mano, como en la referencia. Se conservó un detalle nuestro: al armarse una imagen por cuadros, los cuadros cubren toda la orilla; en la referencia queda una franja sin cubrir a la derecha mientras se arma, y esa falla no se copió.
- 2026-12-25. Los paisajes de los cuatro servicios y el cielo del pie se dibujaron de nuevo, más cerca de la referencia: ladera verde con la cresta dorada y flores al frente, nubes grabadas con líneas finas y un cielo más claro. Sin créditos. El programa quedó ordenado en `herramientas/paisaje/`.
- 2026-12-25. En Construcción, Venta y Parques el tablero fijo de tableta quedó amarrado al ancho de la pantalla: en tabletas angostas asomaba la punta de la grúa por debajo.
- 2026-12-25. Terminó la revisión final: las veinte páginas lado a lado con su referencia (sección «Revisión final»).
- 2026-12-25. Portada refinada: vuelo nuevo de punta a punta (pasto con cresta dorada, flores al frente, nubes grabadas con línea fina) y las lomas se quedan bajo la frase hasta que sube el papel, como en la referencia. Detrás de las ligas de la barra la nube se atenúa para que se lean. Computadora y tableta comparten un vuelo (13.5 MB) y el celular lleva el suyo (9.9 MB). Sin créditos.
- 2026-12-25. Las veinte páginas se compararon en los mismos lugares al bajar y al subir (1440×900 y 390×844; Inicio también en 820×1180 y celular acostado) y once se revisaron en ventana baja de laptop (1366×657). De ahí salieron dos ajustes: en Inicio y en los cuatro servicios las nubes se deshacen detrás del menú para que las ligas se lean, y el título de Trabajos parte por ideas en celular.
- 2026-12-25. Automotriz, `detalle-2` (la nave vista desde arriba, con piso alto y una rampa que sube): se le ofreció rehacerla en 8K por 6.25 créditos y Max decidió dejarla así.
- 2026-12-25. Max: «Quitar las dos promesas». En `/construccion/` ya no se promete avisar al terminar cada etapa ni un solo responsable de principio a fin; «un solo responsable» también salió de Inicio, Proceso, Nosotros, Trabajos y Logística. «Un solo equipo» se queda. Todo el rediseño pasó a `main` ese mismo día, con permiso de Max y sin publicarse.
- 2026-12-25. Max: «Pásalos a main» y «cuando ya esté todo en main, no haya quedado nada en ramas, se publica y quiero borrar los chats». Las catorce ramas quedaron juntas en `main`. Se publicó la versión final (20 páginas) con dirección oficial, mapa del sitio, íconos e imágenes para compartir (`recursos/compartir/`), que faltaban, y sin la marca que la escondía de los buscadores. El aviso de privacidad no se publicó: le faltan los datos legales y que lo vea un abogado; ninguna página lo enlaza. La versión anterior del sitio sigue en la historia de `gh-pages` (ed46164) y en las carpetas viejas de `main`.
- 2026-12-26. Fallas que solo salían en Safari de iPhone, corregidas: la portada quedaba negra al abrir Safari recién encendido el teléfono (la foto se copiaba vacía; ahora se espera y se reintenta, `viva.js` y `copiable` en `utiles.js`); los títulos con `data-palabras` se partían mal (`reparte` en `entra.js`); y en Contacto «¿Qué necesitas?» quedaba pegado a sus opciones.
- 2026-12-26. Max: «me percaté de imágenes de naves donde no tienen sentido, no hay forma de que el tráiler se estacione en la rampa. Tiene que tener coherencia todo» y «las imágenes sin sentido ya no las hagas en Higgsfield, mejor haz tú los diseños con dibujo como la portada u otras secciones». Las vistas con rampas, patios, planta de alimentos, terreno, crecimiento, etapas de obra y los paisajes de Renta, Venta y Parques se dibujaron de nuevo, a escala y sin créditos (`herramientas/dibujo/`, con LEEME). Las fotos que sí eran correctas se quedan.
- 2026-12-26. Venta. Max: «Me gusta el diseño, pero se tiene que ver dentro del panel 1». El esquema «Tu nave» con sus cinco piezas va dentro del panel blanco, en la portada y en toda la escena.
- 2026-12-26. Max, al ver los dibujos: «demasiada estética con los dibujos. Prefiero que vuelvas a rehacer las fotos, pero siendo muy específico para que no vaya a haber ningún error y no pague más. Con Nano Banana 3, máxima calidad» y «es importante que tengan coherencia todo lo que se haga de foto. Tienes que ser muy explícito». Las quince vistas de Logística (tres), La nave, Automotriz (dos), Alimentos (dos), Desarrollo y las seis etapas de obra vuelven a ser fotos: una sola por vista, en 8K (93.75 créditos). Cada una se hizo sobre una guía a escala que saca `herramientas/dibujo/`, con encargo de ingeniero (`herramientas/fotos/guiadas.py`); así la geometría sale exacta a la primera. Las seis etapas son el mismo terreno desde el mismo lugar y coinciden punto por punto. La planta de Alimentos vista sin techo es la foto de una maqueta. Las etiquetas y emblemas que inventó el modelo se borraron en la Mac. Los paisajes dibujados de Renta, Venta, Parques y Construcción se quedan.
- 2026-12-26. La película de Nosotros y de Proceso ya no usa las vistas desde el aire de antes: salen de esas seis fotos (`herramientas/pelicula/vuelo.cpp`), sin créditos. Dura 42.4 s. En La nave, el pasillo azul se pasó a un lado de las columnas (`herramientas/fotos/pasillo.cpp`).
- 2026-12-26. Aviso de privacidad. Max: «ración social Grupo Imax S.A de C.V , domicilio Periferico Norte 33, atiende Maximiliano Marquez». Quedó lleno con eso y sin correo, porque no hay: se atiende por WhatsApp o en el domicilio. Se revisó contra la ley vigente (LFPDPPP del 20-03-2025, última reforma del 14-11-2025). Junto a los dos formularios va el aviso corto que pide el artículo 16 (`comun/componentes/aviso-corto.html`) y, en la raya del pie, las ligas al aviso y a los términos, como en la referencia. Ese mismo día Max completó el domicilio («Colonia El Vigía, Zapopan, Jalisco»; el código postal, 45140, es el de esa colonia) y la página dejó de ser borrador: ya sale en la versión final (21 páginas, 20 en el mapa del sitio) con sus ligas. `arma.mjs --final` se detiene si alguna vez quedan huecos en esos datos.
- 2026-12-26. En los dos formularios, Safari no contaba el hueco entre «¿Qué necesitas?» y sus opciones; ahora mide lo mismo que en Chrome (6 y 7 px). Medido en WebKit y visto en iPhone simulado (iOS 18.3).
- 2026-12-26. Publicado con permiso de Max («Sí, publica.»): las quince fotos nuevas, la película de la obra, Venta con el esquema en su panel, el formulario con terreno e industria, y el aviso de privacidad con los datos de la empresa. Lo que estaba antes en `gh-pages` es a03191e, por si hay que regresar (`publica.sh` dice cómo).
- 2026-12-26. Cambio de dirección. Max: «Compro otro dominio en GoDaddy. Se llama 1imax.com y es el que quiero usar. Así que haz todo lo necesario para que quede listo.» La captura de su cuenta dice unoimax.com, registrada el 25 de diciembre; 1imax.com no está registrada por nadie. En GoDaddy, unoimax.com quedó con cuatro registros A (185.199.108.153 a 111.153) y `www` hacia `maxmarqueza.github.io`. El sitio toma la dirección de `comun/mapa.json`, «sitio»: de ahí salen el archivo CNAME, las direcciones oficiales, la imagen para compartir, el mapa del sitio y los datos para buscadores.
- 2026-12-26. grupoimax.mx, la dirección anterior, manda a la nueva sin perder la página: `grupoimax.mx/naves/renta/` abre `unoimax.com/naves/renta/`, con y sin `www`, con candado. El reenvío de GoDaddy no sirvió: solo mandaba la portada (las páginas de adentro daban 404) y su candado tarda horas; se quitó. En su lugar, grupoimax.mx y `www` apuntan al proyecto `grupoimax-mx` de la cuenta de Vercel de Max (equipo imaxmx), que no guarda ningún sitio: solo la regla `/(.*)` → `https://unoimax.com/$1` (301). Registros en GoDaddy: A `@` 216.150.1.1 y 216.150.16.1; CNAME `www` 1f2b71fc8d066323.vercel-dns-016.com. Los de antes: A `@` 185.199.108.153 a 111.153 y `www` maxmarqueza.github.io. Para volver a la dirección anterior: regresar esos registros, poner grupoimax.mx en «sitio» y publicar.
- 2026-12-26. unoimax.com, revisado en vivo: los 304 archivos son idénticos a lo armado; las 21 rutas, en 1440×900, 820×1180 y 390×844, sin errores, desbordes ni imágenes rotas; los dos formularios arman bien el mensaje de WhatsApp (sin enviarlo); la película corre; siempre abre con candado («Enforce HTTPS» encendido en GitHub) y sin `www`; el mapa del sitio, robots y las direcciones oficiales ya dicen unoimax.com. Lo publicado es 227d1b9 en `gh-pages`; lo anterior, con la dirección de antes, cedabc6.
- 2026-12-28. Google Search Console. Max: «solo unoimax.com». Quedó como propiedad de dominio, verificada con un TXT nuevo en `@` en GoDaddy; los demás registros y el sitio siguen igual. Se envió el mapa del sitio (20 páginas, todas abren). Recién enviado, su estado decía «No se ha podido obtener» y sin fecha de lectura, pero la prueba en tiempo real de Google sí abre el mapa y la portada («La URL está disponible para Google»). Sin problemas de seguridad ni acciones manuales. Con permiso de Max («Sí, pídelo») se pidió la indexación de la portada: quedó en la fila de rastreo prioritaria; pedirla más veces no la adelanta.
- 2026-12-31. Portada. Max: «como podemos mejorar la pportada? Canal Story Scroll se vea cómo se va armando la nave industrial. Que no dura mucho tiempo el Story Scroll. Hay que hacer algo increíble. Que se vea una carretera que pueda llegar a la nave industrial, que se vea realístico eso. Mantenemos los mismos detalles en pasto, cielo, nubes.» Se hizo de nuevo con programa propio y sin créditos (`herramientas/dibujo/portada.h`): la nave se arma en una pantalla de scroll, del primer marco al letrero, y una carretera de dos carriles sube la loma hasta el portón, con el tráiler de las armaduras, la revolvedora y los tráileres de IMAX que se meten a su andén. Pasto, lomas y nubes son los de antes. Computadora y celular llevan cada uno su película. También cambió la imagen para compartir. Está en `main`; no se ha publicado.
- 2026-12-31. Portada, el final. Max vio la vista previa: «Sí me gustó, nomás que debe de terminar el storage code apuntando hacia el cielo y que aparezca el texto y después ya aparezca la segunda sección.» Con la nave terminada la vista sube hasta el puro cielo, ahí se arma la frase y luego entra la hoja. Sin créditos. Con su «Sí, publícala», se publicó ese mismo día (`gh-pages` 9571413).
- 2026-12-31. Cobertura. Max: «Todo México. Digo que trabajan en todo el país, sin lista de ciudades». Se dice en Inicio, Nosotros y en una pregunta nueva de Preguntas, «¿En qué ciudades trabajan?». Las seis industrias se quedan igual. Sin publicar: falta su permiso.
- 2026-12-31. Textos. Max: «Entre menos texto y más conciso sea mejor.» Se acortaron los de Inicio, Nosotros y la pregunta nueva. Sin publicar.
- 2026-12-31. Textos de todo el sitio. Con su «Sí, recórtalos. Acorto todas las páginas y te las enseño; no publico todavía», se acortaron todas las páginas: de unas 13,100 a unas 8,700 palabras. El aviso de privacidad y los términos se quedan enteros. En Preguntas y Glosario, los datos para buscadores llevan el mismo texto que la página: si cambia uno, cambia el otro. Revisado en los tres tamaños, sin errores ni desbordes. Sin publicar: falta su permiso.
- 2026-12-31. Con su «Sí, publícalos», se publicaron los textos cortos de todo el sitio y la cobertura en todo México (`gh-pages` 2fe6fa2; lo anterior, 9571413). En vivo: archivos idénticos a los armados y 19 páginas sin errores en 1440×900 y 390×844.
