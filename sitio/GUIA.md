# Guía para los chats que hacen el sitio de IMAX

**Cambio (Max, 2026-12-24): ya no van dibujos en ninguna sección que no sea la portada.** Sobre «Qué hacemos» dijo «no quiero que renderices no dibujes» y enseguida «olvidalo, si me gusto como quedo»: por confirmar a qué versión se refiere. Lo que esta guía dice de láminas y líneas de terreno ya no aplica a lo nuevo.

Léela completa una vez; es todo lo que necesitas (no leas `docs/BITACORA.md`, es larguísima). El mapa de páginas y quién hace qué: `docs/SITIO.md`.

## Qué quiere Max (sus palabras)

- «Quiero que sean diseños sumamente limpios con diseño/formato institucional. Se tiene que ver muy avanzado, profesional e impactante.»
- «Cada agente/chat […] no debe parar hasta terminar a la perfeccion todo. Se tienen que auto analizar la seccion y si hay algo que corregir y mejorar lo hacen hasta dejarlo perfecto.»
- «utilizar fondo color gris #f0f3f4 en todas las secciones, utilizar unicamente color azul marino [hoy #0c2249] para los diseños y textos. Crear secciones impactantes y sobre todo muy finas e institucionales […]. Cada seccion tiene que ser muy relevante coherente y razon de ser.»
- «Y tiene que ver una transicion coordinada e impactante entre seccion y seccion.»
- «Prefiero que si utilicemos los diseños que tú construiste, que tú dibujaste. […] Sin los puntos reticulados [de fondo]. […] nueva estructura y orden a la sección para que se vea genuinamente seria claro e institucional.»
- «Ya no tiene que haber nubes.» · «No me gusta que la opción sea repetitivo sobre la misma nave industrial de la portada.»
- Rechazó: «bastante genérico y cero profesional». Para él, un efecto sutil es que no está: se tiene que notar a primera vista, pero fino.

## Reglas que no se rompen

1. **Color:** gris `#f0f3f4` de fondo, marino `#0c2249` y sus transparencias, hojas blancas con línea fina. Nada más (ni amarillo, ni secciones oscuras, ni degradados, ni sombras grandes).
2. **Letra:** solo Geist, muy delgada en títulos (clases `t1` a `t4`). Títulos en mayúscula inicial y punto final cuando son frase. Sin MAYÚSCULAS espaciadas, sin rótulos de numerito arriba de cada título, sin emojis, sin íconos genéricos: si algo se tiene que ilustrar, se dibuja con una lámina.
3. **Nada ligado al scroll.** Cada sección corre sola, una vez, en 1–2 s, al aparecer. Nada de pin, scrub, parallax, snap ni cursores raros.
4. **Todo a la vista:** cuadrículas; nada de carruseles que se deslizan de lado ni pestañas que escondan lo importante.
5. **Tarjetas:** caen una tras otra, un poco giradas, y se asientan (`.tarjetas`, ya lo hace). Al pasar el cursor: suben un poco con marco marino; nada más.
6. **No inventar nada de IMAX:** ni cifras, metros, precios, plazos, años, clientes, certificaciones, ubicaciones, inventario, testimonios, ni «clase A». Max quitó todas las cifras técnicas: «cada bodega es diferente». Si un dato hace falta y no está aquí, la página se diseña para que no se note y lo apuntas en tu reporte.
7. **Dibujos con razón de ser**, coherentes y reales: las rampas de los andenes **bajan** (la caja queda al ras del piso de adentro), los tráileres entran de reversa y se mueven como de verdad, la nave se parece a las de IMAX (lámina blanca, diente de sierra, rodapié de ladrillo, columnas blancas, cortinas). No repitas la vista de la portada ni la de otra sección. Sin nubes, sin polvo flotando.
8. **Logo:** solo `img/simbolo.svg` o `simbolo()` en las láminas, sin letras, de un color, sin deformar.
9. **Etiqueta «Imagen ilustrativa»** en cada lámina que enseñe una nave, un parque o una obra (`etiqueta` en la lámina). Esquemas y detalles no la llevan. El material real tampoco.
10. **Nada de plantilla.** Si la página podría ser de cualquier empresa cambiando el logo, está mal. Cada página tiene una idea propia que explique el negocio.

**Tono:** español de México, de tú, claro y serio. Frases cortas y concretas; di qué obtiene la empresa. Sin «soluciones integrales», «líderes», «calidad y excelencia», «tu aliado». Los botones dicen lo que pasa: «Cotizar», «Ver renta de naves».

**Lo que sí se sabe:** IMAX es inmobiliaria, desarrolladora y constructora de naves y parques industriales en México. Renta naves terminadas, vende naves, construye a la medida y desarrolla parques completos. WhatsApp 33 1467 1188 (`https://wa.me/523314671188`). No hay teléfono, correo ni domicilio todavía: no se ponen. Textos ya aprobados para reutilizar: `index.html` de la raíz (secciones `#servicios`, `#anatomia`, `#parque`, `#proceso`, `#contacto`, preguntas).

## Cómo se trabaja

- La carpeta del proyecto es `/Users/max/Desktop/Todo/Proyectos/iMAX`. Trabajan varios chats a la vez en ella: **edita solo tu carpeta** (`sitio/<lo tuyo>/`). Puedes leer e importar lo demás, no cambiarlo. `sitio/comun/`, `sitio/mapa.json`, `sitio/*.mjs`, `docs/`, `historia/`, `fx/` y el `index.html` de la raíz son del coordinador.
- **No hagas commit, ni push, ni cambies de rama, ni publiques, ni borres nada que no sea tuyo, ni instales ni descargues nada, ni uses Higgsfield u otros servicios (cuestan créditos), ni mandes WhatsApp, ni lances subagentes.**
- Si algo común te falta o está mal, no lo edites: resuélvelo en tu css/js y avisa al coordinador con `SendMessage` a `local_366f090c-9303-4aaf-8077-015d8c7de112` (en una línea), y sigue trabajando. No le preguntes nada a Max: decide tú, y anota la decisión en tu reporte.
- El servidor local ya corre en `http://localhost:4173` (si no responde: `preview_start` con `name: "imax"`). Todo se ve en `http://localhost:4173/nuevo/<ruta>`.
- La Mac es una sola y hay más chats: nada de Blender, ni de abrir varios Chrome; `hornea.mjs` y `revisa.mjs` esperan su turno solos, por orden de llegada. Lo largo (convertir video, por ejemplo) va siempre con `node sitio/turno.mjs <orden>`, de uno en uno y con pocos hilos. Lee solo lo que necesites y no pegues archivos enteros en el chat.

### Las páginas

Cada página es `sitio/<ruta>/index.html` con su ficha arriba; `node sitio/arma.mjs /tu-ruta/` la junta con menú, pie y cabecera, y la deja en `/nuevo/`. Su `index.css` e `index.js` de al lado se cargan solos. Ejemplo completo con todas las piezas: `sitio/muestra/index.html` (vela en `/nuevo/muestra/`).

```html
<!--{ "ruta": "/naves/renta/", "titulo": "Renta de naves industriales | IMAX", "descripcion": "150 caracteres para Google.",
  "cierre": { "titulo": "…", "texto": "…", "corte": "anden", "liga": "/contacto/?quiero=rentar" } }-->
<section class="cabeza cabeza--frente" data-escena> … un solo <h1 class="t1" data-entra> … {{lamina naves/laminas/renta alt="Qué se ve" etiqueta}} … {{/lamina}} </section>
<section class="seccion" data-escena data-corte="cimientos"> <div class="marco"> … </div> </section>
```

- Ligas a páginas: `href="~/naves/"` (el armador pone la ruta y avisa si no existe en el mapa). Archivos: siempre desde la raíz, `/sitio/…`, `/img/…`, `/media/…`; la versión la pone solo.
- `data-escena` en cada sección: corre sola al aparecer. `data-entra`: lo que sube con suavidad, en orden (`style="--i:3"` para cambiarlo). `data-corte`: la **línea de terreno** que abre la sección, dibujada de lado a lado con la tierra debajo; de ella se levanta todo. Hay nueve, míralas en `/nuevo/muestra/`: `liso` (firme), `capas` (pasto y estratos), `terraceria` (se rebaja y compacta), `cimientos` (zapatas), `pilas` (cimentación profunda), `redes` (drenaje y pozos), `acometida` (ductos que llegan y suben), `vialidad` (guarnición y pavimento) y `anden` (rampa y muro). Elige la que anticipe lo que sigue y no repitas en la misma página; `data-desde="der"` la corre al revés; alterna. **En el inicio ya están asignadas:** servicios `capas`, naves `anden` (der), construccion `cimientos`, parques `vialidad` (der), trabajos `terraceria`, preguntas `liso` (der), contacto `acometida`. La cabeza de la página no lleva corte.
- Para tu propio movimiento: escucha `envista` en la sección (`seccion.addEventListener("envista", …)`), respeta `window.IMAX.poco` (menos movimiento) y espera `window.IMAX.sigue` para bajar cosas pesadas en el inicio. Todo termina en un estado quieto y legible; sin JavaScript la página se debe poder leer.
- Piezas listas en `sitio/comun/base.css`: `marco`, `rejilla` con `c3…c9`, `titular--lado`, `botones`, `boton`, `boton--linea`, `ir`, `tarjetas`/`tarjeta` (`--cols`), `ficha`, `pregunta` (details), `campo`, `ilustra`, `nota`. Úsalas; lo propio va en tu css con un prefijo tuyo para no chocar.
- Cada página cierra sola con el llamado a cotizar y el pie. Personaliza `cierre` (o `"cierre": false`).
- **Tu parte en el inicio** es `sitio/<lo tuyo>/inicio.html` (con `inicio.css`/`inicio.js` al lado): una sola `<section class="seccion" id="…" data-escena data-corte="…">` que resume lo tuyo y lleva a tus páginas. El inicio debe leerse como una sola historia: una idea por sección, poco texto, un dibujo protagonista.
- **Tu dibujo en el menú:** `sitio/<lo tuyo>/laminas/menu.js` horneado a 420×280 (`tam:[420,280]`, sin suelo pesado); aparece solo en el panel del menú.

### Las láminas (los dibujos)

Son dibujos nuestros en 3D, grabados con partículas finas y línea: escribes la escena en metros y el horno saca las imágenes en segundos. Al aparecer se arman solas de abajo hacia arriba. Son lo que hace único a este sitio: dedícales la mayor parte del esfuerzo.

```bash
node sitio/hornea.mjs naves/laminas/renta borrador compu   # rápido, para ir viendo (dice dónde la dejó)
node sitio/hornea.mjs naves/laminas/renta                  # la buena, computadora y celular
```

- La escena: `sitio/comun/muestra/nave.js` es el ejemplo. Exporta `tam`, `camara {giro, alto, metros (ancho que se ve), mira}`, `celular {tam, camara}`, `ajustes`, `rutas`, `moviles` y `dibuja(M)`. x = a lo largo, y = a lo hondo (el frente es −y), z = altura.
- Piezas (`sitio/comun/laminas/piezas.js`, lee las primeras líneas de cada una): `muro sierra dosAguas cortina anden marquesina oficinas simbolo reja luminaria arbol arbusto pasto trailer atracado soloCaja soloTractor auto montacargas persona`; y para modelar lo tuyo: `M.caja M.cara M.piso M.losa M.hueco M.cil M.tri M.cuatro M.hilo M.cadena M.bola M.dentro(mat(x,y,z,giro),fn)`. Más piezas ya modeladas que puedes importar o copiar a tu carpeta: `historia/src/servicios/lotes.js` (armadura, grúa, lotes), `historia/src/obra/piezas.js` (columnas, largueros, cubierta, curvas de nivel), `historia/src/portada/maniobra.js` (recorridos reales de los tráileres). El horno solo lee la capa 0.
- Tinta `t`: 0 blanco … 1 marino. `CL.vidrio`, `CL.malla`, `CL.tinta` (raya o sombra sin papel). `ajustes`: `sol:{giro,alto}`, `borde` (px en que el dibujo se desvanece en la orilla), `suelo:false`, `lavado`, `linea`, `grueso`.
- **Composición:** deja aire donde va el texto (mueve `mira` y `metros`); que nada se corte feo en la orilla; una idea por dibujo; caras al sol casi blancas, sombras densas, detalles reales (juntas, tirantes, topes, bajadas de agua, señalización). Enseña lo que una foto no puede: cortes, techos levantados, capas separadas, lo que va bajo tierra. En celular recompón la cámara, no solo encojas.
- Varía la vista entre páginas (giro, altura, corte, alzado de frente, planta) para que cada dibujo sea inconfundible, pero siempre sin fuga (así dibuja el horno) y con el mismo sol.
- **Notas sobre el dibujo:** `<span class="nota" punto="x,y,z" style="--alto:90px;--i:0"><span>Texto</span></span>` dentro de la lámina; `nota--izq` / `nota--izq-m` ponen el texto a la izquierda (en celular) y `--alto-m` es la raya en celular. Pocas y sin encimarse.
- **Movimiento dentro del dibujo:** declara `moviles` y `rutas` en la escena y escribe `<nombre>.vida.js` (ejemplo: `sitio/comun/muestra/nave.vida.js`): cada cuadro dices dónde va cada pieza y se esconde sola detrás de lo que tenga enfrente. Para lo que gira, `cuadros: n` y `dibuja(M, u, i)`. Movimiento lento, real y continuo; nada debe brincar ni aparecer de golpe a la vista.
- Peso: la lámina principal ≤ 800 KB, las demás ≤ 350 KB, en celular ≤ 200 KB cada una. `calidad` en `ajustes` lo regula.

## Revisar hasta que quede perfecto

```bash
FOTOS=<tu carpeta temporal> node sitio/revisa.mjs /naves/renta/            # computadora y celular
FOTOS=<…> node sitio/revisa.mjs /naves/renta/ entrada seccion=.mi-seccion  # cuadros de cómo entra
FOTOS=<…> node sitio/revisa.mjs / seccion=#naves                          # tu parte en el inicio
```

Corrige todo lo que marque con ×. Pero lo automático no ve si algo es feo: **abre las fotos y míralas de verdad**, completas, y critícalas en tres papeles: Max (¿impacta?, ¿se ve fino e institucional?, ¿se nota el efecto?, ¿parece plantilla?), un director de arte (jerarquía, alineaciones, aire, ritmo, textos encimados o cortados, dibujos coherentes) y un gerente que busca nave desde su celular (¿entiendo qué ofrecen y qué hago ahora?). Apunta los defectos, corrígelos y vuelve a mirar. **Mínimo tres vueltas completas por página; no termines mientras encuentres algo que mejorar.**

```bash
node sitio/encimados.mjs /naves/renta/                    # textos encimados o que se salen, en ocho medidas
FOTOS=<…> node sitio/iphone.mjs /naves/renta/             # el Safari de verdad del iPhone simulado
```

Lista final, en 1440×900, 390×844 y `chico` (402×678), y una pasada en `medida=1920x1080`, 1024×768, 820×1180 y el iPhone simulado:
- Lo que solo falla en el iPhone: nada de `word-spacing` en los títulos (con `text-wrap: balance`, iOS 18 los parte en tres o cuatro renglones), lo que no debe partirse lleva `white-space: nowrap`, y un dibujo en vivo no puede depender de que la tarjeta gráfica compare sombras (`sampler2DShadow` devuelve cero ahí; ver `sitio/contacto/plano/motor.js`).
- En pantallas anchas (más de 1740) los títulos siguen alineados con el logo: `max(var(--margen), (100% - var(--ancho)) / 2)`.
- Sin × en `revisa.mjs`; nada encimado, cortado ni desalineado; ningún hueco vacío raro.
- La primera pantalla enseña título completo, un botón y dibujo; el dibujo principal es memorable y se entiende.
- Cada sección tiene su propia forma (no tres cuadrículas iguales seguidas) y su razón de ser; si se puede quitar sin perder nada, se quita.
- Los efectos se notan, son fluidos y terminan quietos; las tarjetas caen; las líneas de terreno alternan.
- Textos sin faltas, sin repetir lo mismo entre secciones, sin datos inventados. Descripción para Google escrita.
- Se puede usar con teclado; imágenes con `alt` útil; en celular todo se lee sin acercar y se toca con el dedo.
- Página completa ≤ 3 MB en computadora y ≤ 1.3 MB en celular.

Al terminar, tu último mensaje (para el coordinador, máximo 10 líneas): qué páginas quedaron, la idea de cada una, qué decidiste tú y qué dato falta de Max. Sin contar el proceso.
