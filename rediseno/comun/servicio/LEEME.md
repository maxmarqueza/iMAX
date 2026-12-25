# Plantilla de servicio: cómo se usa

Para `/naves/renta/`, `/naves/venta/`, `/construccion/` y `/parques/`. La hace y la mantiene el agente 05; las medidas de la referencia están en `rediseno/docs/entregas/05.md`.

**Empieza copiando el ejemplo a tu carpeta** y cambia textos y piezas:

```bash
cp rediseno/comun/servicio/ejemplo/index.* rediseno/paginas/naves/renta/     # en /parques/ y /construccion/ las rutas llevan ../../ en vez de ../../../
```

La plantilla ya hace: hoja que entra de lado, paisaje, barra, entrada, flecha ↓, estela del cursor sobre el cielo, cambio de escena según el texto, relevo entre portada y escena en celular, cierre, tableta, celular, teclado, «reducir movimiento» y la página sin JavaScript. Tú pones textos, tarjetas de portada y piezas de la escena. No copies su código ni lo cambies: si falta algo, pídemelo.

## Datos de la página

`"piso": "cielo"`, `"clase": "servicio"` y `"paisaje": "renta"` (usa `recursos/paisajes/renta.webp` en computadora, `renta-alto.webp` en celular y `renta-tab.webp` en tableta de pie).

## Estructura

```html
<div class="hoja sv" style="--foco: 62%; --z0: .06; --z1: .95">
  {{incluye ../../../comun/servicio/arranque.html}}
  <header class="sv-portada" data-piso="cielo">  fondo.html · .sv-titular (rótulo, h1, baja.html) · .sv-muestra  </header>
  <div class="sv-vista" data-piso="cielo">       fondo.html · .sv-escena > .sv-tablero > piezas                  </div>
  <div class="sv-texto">                         .sv-hueco y los .sv-bloque                                      </div>
</div>
{{incluye ../../../comun/servicio/cierre/renta.html}}
```

| Variable | Qué cambia |
|---|---|
| `--foco` | qué parte del paisaje queda a la vista cuando la vista se angosta (0 % izquierda, 100 % derecha). La nave debe verse en los dos tamaños |
| `--foco-cel` | lo mismo para las tomas de celular y de tableta; si no lo pones, van centradas, que es como están encuadradas |
| `--z0`, `--z1` | de qué altura a qué altura del tablero usas (0 a 1). En celular la escena se agranda para llenar el panel con ese pedazo |
| `--tablero-tab` | cuánto mide el tablero en tableta (641 a 900 px); si no lo pones, 36rem. En la referencia cambia por página: Agentes 36rem, BI 34.5rem, Apps 562px, Ontología 43.5rem (con 14 px menos de orilla). Amárralo también al ancho de la pantalla (`min(41.25rem, 80vw)`): si no, en tabletas angostas debajo del tablero asoma la orilla del paisaje. El panel mide `--tablero-tab × (--z1 − --z0) + 84px` |

La vista va siempre a la izquierda, como en las cuatro páginas de la referencia.

## El texto manda la escena

Pon `data-paso="nombre"` en el bloque o en el `li`. Cuando ese texto cruza el 60 % de la pantalla (83 % en celular), entra esa escena; al subir regresa sola. En un `.sv-bloque` cuenta el título, no la raya de arriba. Dos seguidos con el mismo nombre comparten escena. El primero va en `<div class="sv-hueco" data-paso="inicio">`: es la escena que se ve mientras entra la hoja. Si tu referencia es BI, usa `linea: .5`.

## Registrar las escenas

```js
import { servicio, cuenta } from "../../../comun/servicio/servicio.js";
servicio({
  cuadros: {                                         // [izquierda, arriba, ancho, alto] en centésimas del tablero
    pide:  { mensaje: [10, 7.5, 80, 24.5], plano: [10, 34.5, 80, 40] },
    elige: { como: "pide", mensaje: [10, 7.5, 80, 11.25], nota: [30, 80, 40, 6.5], lineas: ["M50 19V34"] }
  },
  pasos: {
    inicio: ["pide"],
    trabaja: ["elige", 1200, "listo"],               // cuadro, espera en milésimas, cuadro…
    recorre: ["uno", 2600, "dos", 2600, "tres", { repite: 2600, desde: "uno" }],
    aparte: { cuadros: ["elige"], entra(E, antes) {}, avance(p, E) {}, sale(E, sigue) {} }
  },
  cuadro(nombre, E, antes) {},                        // cada vez que cambia un cuadro
  portada(k, muestra) {},                             // cada cuadro de las tarjetas de la portada (0 = apagadas)
  linea: .6
});
```

- **Una pieza** es `<div class="sv-pieza" data-pieza="plano">`. La que está en el cuadro que sigue se mueve y cambia de tamaño; la que ya no está se va; la nueva entra. `como` parte de otro cuadro y `pieza: null` quita una. `lineas` une piezas (`data-lineas="punteada"` en el tablero para línea cortada).
- **`data-en="uno dos"`** en cualquier cosa del tablero: solo se ve en esos cuadros. Para textos que se cambian en el mismo lugar, mételos en `.sv-lado` (derecha) o `.sv-apilado`.
- **Avisos:** `entra(E, antes)` al llegar el paso; `avance(p, E)` mientras se baja, de 0 a 1 entre este texto y el que sigue, igual al subir (también queda en la variable `--avance` del tablero, por si te basta con CSS); `sale(E, sigue)` al cambiar.
- **`E`** trae `E.tablero`, `E.pieza("plano")`, `E.pon("cuadro")`, `E.ve("cuadro")`, `E.luego(ms, fn)` (se cancela al cambiar de paso y se detiene si no se ve), `E.avance`, `E.cel`, `E.quieto`.
- **Que la persona elija:** `<button data-ve="dos">` dentro de `.sv-texto` lleva la escena a ese cuadro y la deja ahí hasta que la persona baje o suba 120 px; si el paso se repite solo, sigue a los 9 s. Para una lista de dos columnas que se toca: `.sv-dos.sv-dos--toca` con un `<button data-ve>` en cada `li`. `data-marca="dos"` solo marca un texto (`.va`) cuando ese cuadro está puesto.
- `servicio()` regresa `E`, por si otra parte de tu página necesita mover la escena.
- Con «reducir movimiento» se enseña el último cuadro de cada paso; si conviene otro, `{ quieto: "nombre" }`.

## Tarjetas de la portada

`.sv-muestra` corre sola por cuadros: `data-tiempos="2600 1700 1600 3900"` (cuántos números, tantos cuadros). `data-desde="2"` hace entrar una tarjeta en el cuadro 2; `data-en="1 3"` enseña un dato solo en esos; `data-resalta="2 3"` marca un renglón. Hechas: `.sv-pastilla` con `.sv-dice`, `.sv-tarjeta` con `.sv-tarjeta-cab`, `.sv-datos` y `.sv-total`, y `.sv-tarjeta--fila`. `.sv-solo-compu` se quita en celular; con `data-releva`, una tarjeta entra en celular en el lugar de la que está justo antes (así cambia la referencia la comparación por el resultado) y la columna se acomoda sola, sin brincar. Para un número que cambia: `cuenta(elemento, 1200, 1500)`. Escribe en el HTML los valores **del último cuadro**: es lo que se ve sin JavaScript; los del primero los pones en `portada(1)`.

## Piezas y textos ya hechos

- En el tablero: `.sv-cab` (encabezado), `.sv-cab--solo`, `.sv-fila` (renglón de 10 centésimas), `.sv-ic` (`--azul --lleno --gris --bien`), `.sv-lado`, `.sv-ficha` (`azul bien aviso mal`), `.sv-relato`, `.sv-par` (dos cajas), `.sv-cifra`, `.sv-lista`, `.sv-inter` (interruptor; `data-va="uno dos"` lo mueve con los cuadros), `.sv-resumen`, `.sv-pieza--redonda`, `.sv-pieza--libre` (sin tarjeta, para planos y fotos).
- En el texto: `.sv-pasos` (`--raya` como en BI), `.sv-parte` (dos escenas dentro de un bloque), `.sv-fichas`, `.sv-renglones`, `.sv-dos` (`--blanca`, `--toca`), `.sv-cuatro`, `.sv-lista-simple`, `.sv-sub`, `.sv-nota`.
- Dentro del tablero mide en `em` o en `calc(n * var(--u))` (`--u` es una centésima), nunca en px: la escena se encoge completa en celular.

## Para que funcione con lector

`.sv-muestra` y `.sv-tablero` llevan `role="img"` y un `aria-label` que cuente la escena. Si tu tablero tiene algo que se toca, usa `role="group"`. Un solo `h1`, el de la portada.

## Al llegar desde otra página

No pongas `data-recibe`: aquí el paisaje que viene ya ocupa toda la pantalla y la plantilla acomoda los tiempos (título .4 s, tarjetas .95 s, barra 1.25 s después de abrir).

## Para revisar

En la consola del navegador, `document.querySelector(".sv").servicio.ve("cuadro")` pone cualquier cuadro. Revisa las escenas también a 390×844 y con «reducir movimiento».
