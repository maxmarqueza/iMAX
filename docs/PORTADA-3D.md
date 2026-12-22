# Portada con recorrido en 3D

Guía para cambiar la «scroll story» de la portada (pedida por Max el 2026-12-21). Vista previa:
`/opciones/portada-historia/`. Todo el parque se hace por código: no hay modelos, videos ni imágenes que descargar
(solo los logos), así que cambiarla no cuesta créditos.

## Cómo está hecha

- **GSAP + ScrollTrigger:** un solo avance `T` (0 a 100) ligado al scroll mueve a la vez la cámara y los textos; por eso
  no se desfasan. Sin saltos forzados. **Motion** (la librería de Framer Motion): botones, etiquetas y naves que se
  levantan. **three.js:** la escena.
- El código está en `historia/src/` y se junta en `historia/historia.js`: `node tools/build-historia.mjs`
  (una vez antes: `cd tools && npm install`). **No editar `historia.js` a mano.**
- `t` es el reloj: mueve lo que tiene vida propia (gente, montacargas, puntos). `T` depende solo del scroll.

| T | Qué pasa |
|---|---|
| 0–9 | Título e IMAX de esferas; las esferas se dispersan |
| 10–20 | Caseta: tablero «Bienvenido», plumas y entrada del tráiler |
| 20–42 | 1 Renta: el tráiler entra de reversa al andén y se recorre la nave por dentro |
| 42–65 | 2 A la medida: la nave se arma pieza por pieza |
| 65–79 | 3 Venta: el lote se levanta con su pin |
| 80–100 | Parques: vista aérea con IMAX en las azoteas |

## Dónde se cambia cada cosa

- **Textos y botones:** el HTML de la página (`opciones/portada-historia/index.html`). No llevan cifras.
- **Cámara:** `CAM` en `guion.js` (computadora) y `V` (celular: el texto va arriba y la escena abajo). `AIRE` es la bruma
  blanca y la sombra. Entre tamaños intermedios se mezclan solos.
- **Qué pasa en cada momento:** `aplicar()` en `guion.js`. **A dónde lleva cada capítulo del menú:** `CAP` en `interfaz.js`.
- **Largo del recorrido:** `--alto` en `historia/historia.css` (1200 en computadora, 980 en celular; más alto = más lento).
- **Naves** `nave.js` y `kit.js` (la que se arma) · **tráilers** `camion.js` · **caseta** `caseta.js` · **puntos** `esferas.js`
  · **piso** `suelo.js` · **colores** `C` en `malla.js`.

## Probar

Con el servidor local encendido, desde la raíz del repo:

- `node tools/historia-hoja.mjs hoja.jpg 1440 900 4 2,14,28,35,56,63,72,97` y lo mismo con `390 844`: hoja de cuadros. En
  vez de números acepta cámaras de prueba: `'[[28,{"fov":14,"tx":38}]]'`; `SOLO3D=1` quita los textos.
- `node tools/historia-fluidez.mjs 1512 982 2` y `390 844 3 18 celular`: cuenta cuadros lentos. Hacerlo sin otros programas
  pesados abiertos, porque si no salen lentos aunque la página esté bien.
- En la dirección: `?T=28&fijo=2000` deja quieto ese momento; `?sombra=mano` prueba las sombras de respaldo.
- Revisar también con «reducir movimiento» y sin JavaScript: ahí la portada queda fija, con todos los textos a la vista.

## Trampas ya pagadas

- El simulador de iPhone no compara sombras por hardware y pinta todo el piso en sombra. La página lo comprueba al cargar
  (`comparaSombras` en `app.js`) y, si falla, las compara a mano (`comun.js`).
- El ScrollTo de GSAP no movía la página en Safari de iPhone: los botones de capítulo usan un avance propio (`interfaz.js`).
- GSAP descuadra en Safari lo que se centra con `translateX(-50%)`: centrar con márgenes.
- Dos caras en el mismo plano salen con manchas que parpadean: separar las piezas o quitar la cara tapada (`caras` en `caja()`).
