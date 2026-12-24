# Plan del sitio completo (Max, 2026-12-24)

Lo pidió así: «Quiero que hagas un un plan para todas las paginas, sub paginas y menus del sitio web y que lo organices a la perfeccion. Y quiero que deleges a distintos agentes/chats secciones del sitio web. Cada agente/chat para cada seccion debe trabajar con razonamiento Extra. Y no debe parar hasta terminar a la perfeccion todo.» Tipografía: la **A, Geist** (ya publicada).

La idea: **el visitante llega con una de tres intenciones (rentar, comprar o construir una nave) o con tierra para un parque, y en dos clics está en la página que le habla solo de eso, con un solo siguiente paso: cotizar por WhatsApp.**

## Menú

| Naves | Construcción | Parques | Trabajos | Nosotros | Cotizar (botón) |
|---|---|---|---|---|---|
| Naves industriales | Construcción a la medida | Parques industriales | (página) | Quiénes somos | |
| Renta de naves | Proceso de obra | Desarrollo de parques | | Preguntas frecuentes | |
| Venta de naves | | | | Glosario industrial | |

En computadora cada uno abre un panel con sus páginas y un dibujo; en celular, una sola hoja con todo a la vista. Pie: las mismas páginas, WhatsApp, aviso de privacidad y el panorama del parque. Todo sale de `sitio/mapa.json`.

## Páginas

| Página | Para quién y para qué | Chat |
|---|---|---|
| `/` Inicio | Portada publicada · Qué hacemos · Naves · Construcción · Parques · Trabajos · Preguntas · Contacto | Inicio (cada chat hace su parte) |
| `/naves/` | Decidir entre rentar, comprar o construir; cómo es una nave por dentro | Naves |
| `/naves/renta/` | Empresa que necesita operar ya | Naves |
| `/naves/venta/` | Empresa que quiere patrimonio, o inversionista | Naves |
| `/construccion/` | Quien necesita una nave que no existe: qué se decide y qué resuelve IMAX | Construcción |
| `/construccion/proceso/` | Del terreno a la entrega, etapa por etapa («De polvo a nave») | Construcción |
| `/parques/` | Qué tiene un parque completo y por qué conviene estar en uno | Parques |
| `/parques/desarrollo/` | Dueños de tierra e inversionistas | Parques |
| `/trabajos/` | Prueba: material real de obra y naves | Trabajos |
| `/nosotros/` | Quiénes somos y cómo trabajamos | Nosotros y preguntas |
| `/preguntas/` | Dudas antes de rentar, comprar o construir | Nosotros y preguntas |
| `/preguntas/glosario/` | Las palabras de una nave, dibujadas | Nosotros y preguntas |
| `/contacto/` | Cotización guiada que abre WhatsApp con todo escrito | Contacto y legales |
| `/privacidad/` y `404` | Aviso de privacidad y página no encontrada | Contacto y legales |

## Quién hace qué

**Así se hizo; los siete chats ya terminaron y se borraron a petición de Max (2026-12-24).** Los cambios se hacen ahora en el chat que siga abierto. Era un chat por sección, todos con razonamiento Extra, en la misma carpeta y cada uno solo en la suya. El coordinador (chat «imax») cuidaba la portada, lo común (`sitio/comun/`), el menú, el pie, la revisión final y publicar.

| Chat | Carpeta |
|---|---|
| Inicio y transiciones | `sitio/inicio/` (menos la portada) y `sitio/comun/cortes.js` |
| Naves | `sitio/naves/` |
| Construcción | `sitio/construccion/` |
| Parques | `sitio/parques/` |
| Trabajos | `sitio/trabajos/` |
| Nosotros y preguntas | `sitio/nosotros/`, `sitio/preguntas/` |
| Contacto y legales | `sitio/contacto/`, `sitio/privacidad/`, `sitio/error/` |

Reglas de diseño, piezas y revisión: `sitio/GUIA.md`.

## Cómo se arma y se publica

`node sitio/arma.mjs` junta todo en `nuevo/` (vista previa, no se sube). **Publicado el 2026-12-24.** Para publicar un cambio: `node sitio/arma.mjs --final` (arma las páginas en la raíz, `sitemap.xml` y `robots.txt`), guardar y subir. Lo que está en `pendientes` de `sitio/mapa.json` no se publica ni se liga.

## Lo que solo Max puede dar

- Naves disponibles hoy (ciudad, tamaño, renta o venta, fotos). Mientras, las páginas invitan a preguntar por ellas.
- Ciudades donde hay parques o naves.
- Teléfono fijo, correo y domicilio.
- Razón social y domicilio para el aviso de privacidad (es un documento legal: que lo revise su abogado).
- Qué obras puede enseñar con nombre, y si «operaciones desde 2010» es correcto.
