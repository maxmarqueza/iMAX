# Plantilla de industria: cómo se usa

La usan `/industrias/*`, `/parques/desarrollo/` y `/naves/`. La mantiene el agente 07. La forma de usarla ya no cambia: si algo se corrige, se corrige por dentro. El ejemplo completo es `rediseno/paginas/industrias/logistica/`.

Una página pone sus textos, sus fotos, sus tres íconos y sus demostraciones. La plantilla pone medidas, letra, entradas, cuadros de las fotos, pestañas, preguntas, cierres, celular, teclado y «reducir movimiento».

## Los cuatro archivos de una página

| Archivo | Qué lleva |
| --- | --- |
| `index.html` | El esqueleto de abajo con los textos |
| `index.css` | `@import "../../../comun/industria/industria.css";` y lo propio de la página |
| `index.js` | Los íconos y las demostraciones |
| `iconos.js` | Tres dibujos de puntos (ver «Íconos») |

`../../../` es desde `paginas/industrias/nombre/`. Desde `paginas/naves/` son dos: `../../comun/…`.

## Esqueleto

```html
<!-- { "titulo": "… | IMAX", "descripcion": "…", "piso": "papel", "clase": "industria", "imagen": "/recursos/…/heroe.webp" } -->
<div class="hoja ind">
  <section class="ind-arriba caja" aria-label="Nombre de la página">
    <h1 class="ind-titulo" data-palabras><span class="ind-nombre">Nombre</span> <span class="ind-lema">Frase apagada de una o dos líneas.</span></h1>
    <div class="ind-lado">
      <p class="ind-intro">Dos o tres renglones.</p>
      <a class="ind-baja" href="#resolvemos">Ver lo que resolvemos {{icono abajo}}</a>
    </div>
    <figure class="ind-foto" data-recibe data-cuadros="mano" style="--x:29%; --y:66.3%; --fy:.7; --fx-m:.2">
      <picture>
        <source media="(max-width: 640px) and (orientation: portrait)" srcset="/recursos/…/heroe-ch.webp" width="1600" height="900">
        <img src="/recursos/…/heroe.webp" alt="Qué se ve" width="3840" height="2160" fetchpriority="high">
      </picture>
      <div class="ind-plano" aria-hidden="true">
        <span class="ind-punto"></span>
        <div class="ind-ficha">
          <p class="ind-ficha-t">Qué se señala</p>
          <div class="ind-ficha-r"><span>Rótulo</span><b>Valor</b></div>
          <div class="ind-ficha-r"><span>Rótulo</span><i class="ind-chapa ind-chapa--bien">En chapa</i></div>
          <div class="ind-ficha-r"><span>Rótulo</span><b>Valor</b></div>
        </div>
      </div>
      {{componente ilustrativa}}
    </figure>
  </section>

  <section class="ind-idea caja" aria-label="…">
    <h2 class="ind-frase">Una frase corta.</h2>
    <ol class="ind-tres">
      <li><span class="ind-tres-n">01</span><canvas class="ind-icono" data-icono="uno"></canvas> <h3>Título</h3><p>Texto.</p></li>
      <!-- 02 y 03 igual, con sus íconos «dos» y «tres» -->
    </ol>
  </section>

  <section class="ind-obra" id="resolvemos" aria-label="Lo que resolvemos en tu nave">
    <h2>Lo que resolvemos en tu nave.</h2>
    <div class="ind-renglones">
      <article class="ind-demo" id="primera">
        <div class="ind-marco" data-cuadros="mano" style="--fx:.6; --fx-m:.86">
          <picture>
            <source media="(max-width: 640px) and (orientation: portrait)" srcset="/recursos/…/detalle-1-ch.webp" width="1600" height="900">
            <img src="/recursos/…/detalle-1.webp" alt="Qué se ve" width="2400" height="1350" loading="lazy">
          </picture>
          <div class="ind-plano" aria-hidden="true">
            <span class="ind-marca" data-marca="anden" style="--x:72%; --y:44%"><span class="ind-letrero"></span></span>
          </div>
          {{componente ilustrativa}}
        </div>
        <div class="ind-dice"><h3>Título</h3><p>Texto.</p></div>
      </article>
      <!-- las demás demostraciones: se alternan solas de lado -->
    </div>
    <div class="ind-tambien">
      <h3 class="ind-chico">También conviene prever.</h3>
      <ul class="ind-lista"><li>…</li></ul>
    </div>
  </section>

  <section class="ind-dudas caja" aria-label="Preguntas frecuentes">
    <h2 class="ind-chico">Preguntas frecuentes.</h2>
    <ol class="ind-preguntas">
      <li><button class="ind-pregunta" type="button"><span>¿Pregunta?</span><i class="ind-galon" aria-hidden="true"></i></button><div class="ind-respuesta"><div><p>Respuesta.</p></div></div></li>
    </ol>
  </section>

  <section class="ind-cierre caja" aria-label="Sigue por aquí">
    <ol>
      <li><a class="ind-salida" href="/trabajos/"><span class="ind-salida-n">Título</span> <span class="ind-salida-t">Sección</span> <span class="ind-salida-t">Descripción</span> <span class="ind-salida-f" aria-hidden="true">{{icono sube-derecha}}</span></a></li>
      <li><a class="ind-salida" href="/contacto/" data-contacto data-asunto="De qué viene"><span class="ind-salida-n">Título</span> <span class="ind-salida-t">Contacto</span> <span class="ind-salida-t">Descripción</span> <span class="ind-salida-f" aria-hidden="true">{{icono sube-derecha}}</span></a></li>
    </ol>
  </section>
</div>
```

```js
import { industria } from "../../../comun/industria/industria.js";
import * as iconos from "./iconos.js";
industria({ iconos, demos: { "#primera": { estados: [ /* ver abajo */ ] } } });
```

«También conviene prever» y no «También cuidamos», si lo de la lista no está respaldado como servicio de IMAX. En las respuestas, las ligas van con la clase `liga`.

Cada bloque funciona solo: una página puede quitar los que no use, o tener más o menos demostraciones, preguntas y cierres.

- **Fotos en dos medidas:** cada foto lleva su versión ligera para el celular (`…-ch.webp`) dentro de un `<picture>`. La condición del `<source>` se copia tal cual: es la misma con la que el menú trae la foto, y así no se baja dos veces. La plantilla también acepta la `<img>` sola. La de arriba lleva `fetchpriority="high"`: la base la adelanta desde el clic.
- **Foto de arriba:** con el punto y su tarjeta dentro de `.ind-plano`, `--x` y `--y` son del punto **en la foto completa**, así que no se despega de su objeto en ninguna pantalla; `--fx` y `--fy` (0 a 1) dicen qué parte se ve al recortar y `--fx-m` y `--fy-m`, lo mismo en celular. Sin `.ind-plano` sigue valiendo la forma anterior: `--x` y `--y` dentro de lo que se ve, con `--foco` y `--foco-m`. La tarjeta sale 56 px a la derecha del punto y 40 arriba; si no cabe, se angosta hasta quedar a 16 de la orilla, y en celular no se ve. Pon el punto donde la foto no sea blanca, porque es blanco.
- **`data-recibe`** hace que la foto que viene del menú aterrice ahí.
- **«Imagen ilustrativa»** va en toda foto generada. Lleva su plaquita oscura (`comun/estilo/piso.css`), así que se lee igual en claro que en sombra. En las demostraciones toma sola la primera esquina libre de tarjeta, pestañas y letreros, empezando por abajo a la derecha.

## Demostraciones

Todo lo que se escribe aquí es un ejemplo. No prometas medidas, plazos ni resultados de IMAX.

```js
"#primera": {
  carta: "abajo llana cel-arriba",                       // dónde va la tarjeta y cómo se ve
  pestanas: { lado: "derecha papel cel-ancho", nombre: "Elige una unidad" },   // nombre: para quien usa lector de pantalla
  inicia: 0,                                             // qué pestaña abre
  sola: 0,                                               // milésimas para pasar sola a la siguiente; 0 = no. Para siempre en cuanto alguien toca
  tiempos: { marca: 150, entre: 300, a: 750, b: 1050, resultado: 2000 },       // cuándo aparece cada cosa, desde que se ve un 45 % de la foto
  puestas: false,                                        // true = los puntos y letreros del primer caso ya se ven desde antes de arrancar
  estados: [ {
    pestana: "Tráiler",                                  // con un solo estado no salen pestañas
    titulo: "Tráiler de 53 pies", dato: "Ejemplo",
    a: ["Largo", "22 m"], b: ["Patio al frente", "36 m", "aviso"],             // rótulo, valor y tono (opcional)
    resultado: ["bien", "Entra", " en una maniobra"],    // tono, lo que va en color y lo que sigue
    nota: "Carga en andén",                              // o ["aviso", "texto"] para darle color
    marcas: { anden: { texto: "<span>Andén 5</span><b>Libre</b>" } },          // una por cada data-marca que se use
  } ],
}
```

**Tonos:** `bien`, `mal`, `aviso`, `acento` o vacío.

**Tarjeta (`carta`)**, se combinan con espacios:

| Lugar | Estilo |
| --- | --- |
| nada = arriba a la izquierda, `abajo`, `derecha` | nada = título en tinta y dato a la derecha |
| En celular: `cel-arriba`, `cel-abajo`, `cel-sobre` (abajo, encima de las pestañas), `cel-ancha` | `llana` = rótulo gris, datos a la vista desde el principio y resultado en dos renglones |
| | `suelta` = datos juntos · `aviso` = resultado grande y nota con banderita · `chapa` = resultado en chapa de color |

**Pestañas (`pestanas.lado`):** nada = abajo a la izquierda en blanco; `derecha`, `arriba`, `papel` (fondo de papel), `velo` (blanco que deja ver un poco la foto), `sube` (si son largas, pasan arriba cuando el marco mide menos de 720). En celular: `cel-ancho` (de lado a lado), `cel-arriba`, `cel-abajo`, `cel-izquierda`, `cel-centro`, `cel-chica`.

**Lo que se señala sobre la foto** va dentro de `.ind-plano`, en porcentajes **de la foto completa**, no de lo que se alcanza a ver: así sigue pegado a su objeto en cualquier pantalla. `--fx` y `--fy` (0 a 1) dicen qué parte se ve cuando la foto se recorta; `--fx-m` y `--fy-m`, en celular.

| Pieza | Cómo |
| --- | --- |
| Punto con letrero | `<span class="ind-marca" data-marca="x" style="--x:72%; --y:44%"><span class="ind-letrero"></span></span>`. Con `data-lado="derecha"`, `izquierda` o `abajo` cambia de lado |
| Recuadro | `<span class="ind-cuadro" data-marca="x" style="--x:18%; --y:18%; --an:16%; --al:44%"><span class="ind-letrero"></span></span>`. Está siempre a la vista; con la clase `ind-cuadro--sale` aparece solo al señalarse, y con `data-siempre` no se quita en los casos que no lo nombran |
| Punto con número | clase extra `ind-marca--numero` y `data-numero="1"`; el número se abre al agregarle la clase `contada` |
| Que no salga en celular | clase `solo-ancho` |

En cada estado una marca puede llevar: `texto` (vacío = solo el punto; `avisa("mal", "Se detiene")` le pone banderita y color), `x`, `y`, `an`, `al`, `lado`, `numero`, `tono`, `elegida` (`true` la pinta de azul junto con el resultado; un número, en esa milésima) y `a` (en qué milésima aparece). La marca que un estado no nombra se esconde. El letrero se recorre solo si se sale de la foto o topa con la tarjeta.

**Trazos** que se dibujan solos sobre la foto (el camino de un camión, el recorrido de un proceso): `trazos: [{ puntos: [[.1, .9], [.4, .6]], a: 400, dura: 1100, punta: true }]`. Los puntos van de 0 a 1 en la foto completa, `a` es cuándo empieza y `punta` le pone flecha al final. Van en blanco; si el piso de la foto es claro, esa demostración los pone en azul (así está `#patio` en `logistica/index.css`).

**Más movimiento:**

- `antes: { a: ["Mesas", "—"], resultado: ["", "Revisando", ""], nota: "Leyendo el plan" }`: la tarjeta empieza con esto y cambia a lo definitivo a su tiempo. Con `letreros: { puerta: "<b>Cargando</b>" }` un letrero hace lo mismo, junto con el resultado.
- `pasos: [[900, ctx => …], …]`: funciones a cierta milésima.
- `alPoner(estado, ctx, i)`: corre cada vez que se pone un caso, y puede devolver una función que lo limpie al cambiar. Con «reducir movimiento» solo corre `alPoner`, no los `pasos`: deja ahí el dibujo terminado.
- `ctx` trae `pieza`, `marco`, `plano`, `carta`, `marcas`, `luego(ms, fn)` (se cancela al cambiar de caso), `di({ nota, a, b, resultado, titulo, dato })`, `letrero(marca, html)`, `enciende(marca, { tono, elegida })`, `$`, `$$`, `acomoda()` y `quieto`.
- `focoCel: [.1]` (x, y de 0 a 1): en celular la foto se corre con ese caso para enseñar lo que señala, y regresa con los demás. `foco` hace lo mismo en pantalla ancha.
- `foto: "/recursos/….webp"` con `fotoCel: "/recursos/…-ch.webp"`: el caso cambia de foto.

**Dibujar acostado sobre la foto** (`comun/industria/perspectiva.js`):

```js
import { plano, recorrido, lugar, acuesta } from "../../../comun/industria/industria.js";
const piso = plano([[0, 0], [40, 0], [40, 20], [0, 20]], [[.31, .52], [.78, .50], [.95, .88], [.12, .93]]);   // cuatro esquinas en metros y las mismas en la foto (0 a 1)
trazos: [{ puntos: recorrido(piso, [[5, 18], [5, 6], [30, 6]], 3), punta: true }]                            // un recorrido en metros, con vueltas de 3 m de radio
marcas: { anden: { ...lugar(piso, 30, 6), texto: "<b>Andén</b>" } }                                          // una marca puesta en metros
acuesta(hoja, ctx.plano, [[.2, .3], [.6, .25], [.7, .7], [.25, .8]]);                                        // un texto o una caja de HTML sobre cuatro esquinas de la foto
```

Lo que va impreso en la foto (un letrero, una hoja) lleva la clase `ind-impreso`: así llega junto con la foto y no se ve antes, sobre los cuadros. Acuéstalo desde el principio, no hasta que se elija su caso.

## Íconos

Cada uno se dibuja con cuadritos en una retícula de 72 × 72. Aparece del centro hacia afuera en 1.45 s y luego repite su acción. En `iconos.js`:

```js
import { va, recto, punta } from "../../../comun/industria/iconos.js";
export const uno = { dura: 6, dibuja(d, t) { d.linea(6, 60, 66, 60); const p = va(t, 1, 1.2); d.taza(10 + 30 * p, 40, 20, 20); } };
```

- `t` es el segundo de la repetición (0 a `dura`). En `t = 0` va la pose quieta, y al terminar conviene volver a ella para que no brinque.
- `d` dibuja con `punto`, `linea`, `poli`, `caja`, `lleno`, `borra`, `taza` (caja que tapa lo de atrás), `circulo`, `arco`, `curva`, `bola`, `mueve(dx, dy, fn)` y `dentro(x, y, an, al, fn)` (recorta).
- `va(t, inicio, dura)` da de 0 a 1 con frenado; `recto`, parejo; `punta`, un punto de una curva.
- `desde: "abajo"` hace que aparezca de abajo hacia arriba.

## Tarjeta de obra (opcional)

`.ind-caso`, entre la lista y las preguntas. Enseña cómo se levanta una nave: la foto es generada, lleva «Imagen ilustrativa» y no se presenta como trabajo hecho por IMAX. Está en `logistica/index.html`.

Se mueve sola: entra completa cuando su orilla de arriba pasa el 80 % de la pantalla. Adentro salen las tres etapas, a los 3 s las releva el resumen y vuelve a empezar mientras se ve; al salir de pantalla se vacía. Esto pasa solo si la tarjeta trae `.ind-caso-vista`: con otro panel dentro (como el cuestionario de `/naves/`), la plantilla no la esconde ni la mueve, y su página decide cómo entra.

## Antes de entregar una página

- Un solo `h1`, y `alt` en cada foto que diga qué se ve.
- Los títulos de la tarjeta caben en celular hasta con 20 letras; los rótulos, hasta con 16.
- Revisa cada pestaña en 390 y en 1440: que ningún letrero tape lo que señala.
