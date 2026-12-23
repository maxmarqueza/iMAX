# Patrón de los dibujos: las texturas y los efectos de la portada

> **Ya no se usa en las secciones nuevas (Max, 2026-12-23, lo último):** ahora van con fotos generadas, no con dibujos. Ver `docs/FOTOS-SECCIONES.md`. Esto queda para la portada y para lo ya hecho.

Para cualquier dibujo de las demás secciones (naves, terreno, cielo). Max, 2026-12-23: «quiero que en los dibujos que hagas sigan los mismos patrones y efectos que en la portada para que se vea increible» y, el mismo día, pidió pasar «las texturas y los efectos que debe de llevar los dibujos para que siga el mismo patrón de la portada».

**Regla de trabajo: usar la escena y el motor de la portada, no imitarlos.** Imitar el pasto con un shader lo dejó como tela de pana. Los archivos de la portada (`historia/blender/natural*.py`, `historia/src/natural/*`, `historia/natural*`) están publicados: se importan desde archivos propios, **no se editan**.

Las medidas en px son px de pantalla (CSS), al tamaño en que se ve el dibujo.

## Texturas

- **Pasto (grabado).** Matas cortas en renglones casi horizontales que siguen el relieve (en la imagen caen entre 8° y 14°, nunca en diagonal pareja). Separación: 4.3 px en dibujos grandes, 2.7 px en chicos o celular (`PASO` = separación ÷ ancho del dibujo). Entre renglón y renglón casi no hay matas: el surco se ve oscuro. Igual de fino atrás que adelante, hasta el horizonte.
  - Tono por relieve: hondonada verde hondo, loma dorada; el cambio sigue la loma, no son manchas. Medido en la foto fija de la portada (sombra · medio · luz): verde `#010c01` · `#162907` · `#304417`; dorado `#262803` · `#54480f` · `#7e6923` adelante, y hasta `#a58c34` atrás. Colores de origen en `VER` (`natural_real.py`).
  - Puntitos sobre la cresta, sueltos y al azar (nunca en cuadrícula): 1.1 px, algunos de 1.9 px en manchones; verde claro `#86b04c` en la hondonada, dorado `#f7d98a` en la loma. Solo lleva punto entre 36 y 66 % de los lugares.
  - Flores solo en el primer plano, en grupos, con tallo: dos blancas `#fbf4e2` por cada amarilla `#f0c64a`.
- **Nubes (grabado).** Solo las nubes; el cielo va liso. Renglones de puntitos a 2.7 px, un punto cada 1.24 px, de 0.6 a 1.15 px de diámetro. El renglón se ondula con el volumen. Donde pega el sol, punto más grande y tupido; hacia la orilla y la panza se van soltando trazos completos hasta perderse, sin base recta. Atrás, un velo suave de máximo 40 %.
  - En la portada: puntos `#a6cdf8` a blanco, velo `#7fb4ef`, cielo `#005fc6` (baja a `#2678d4` en el horizonte).
  - Sobre el gris `#f0f3f4` van en tinta azul, con las mismas medidas: se tiene que leer nube, no agua ni cerro.
- **Materiales** (`viste()` en `natural_real.py`): lámina blanca `#e2e4e3` con nervadura, escurrimientos y polvo abajo; zoclo marino `#12305f`; acero `#41618c`; vidrio que refleja y deja ver adentro; madera por tablas; piedra; concreto con paños, juntas, manchas y huellas de llanta; árboles con ramas y hojas, no bolas.
- **Luz** (`natural_luz.py`): sol bajo y cálido (156° de rumbo, 21° de altura, color 1 · .81 · .56), sombra fría de cielo, exposición 1.04. La misma en todos los dibujos.
- **Terreno:** el campo llega de orilla a orilla y termina en un horizonte de pasto. No es un bloque de maqueta con canto. Pocas lomas atrás.

## Efectos (corren solos, nunca con el scroll ni el cursor)

1. **Construcción con partículas.** Primero piso y estructura (empieza a los 0.35 s, dura 2.2 s) y luego lo terminado (a los 2.3 s, dura 2.9 s): todo listo a los 6.2 s. Llegan de los dos lados en hilos horizontales, vuelan 1.3 s y caen justo en su lugar; al llegar aparece la pieza y la partícula se apaga en 0.5 s. En vuelo son marino `#12326a` y una de cada cinco, blanca; al llegar toman el color de su pieza. Miden 1.75 px (1.5 en celular). 340 mil en la portada de computadora y 150 mil en la de celular; en dibujos chicos, en proporción a su área. **Terminada la construcción, ninguna** (regla de Max).
2. **Viento en el pasto:** rachas y sombras de nube que cruzan las lomas (`campo()` en `glsl.js`), solo sobre lo verde y lo dorado.
3. **Nubes:** se graban de izquierda a derecha en 1.8 s y luego avanzan despacio.
4. **Vida, solo con la nave terminada:** tráileres con maniobra real y rampas hacia abajo, gente que camina, banderas y agua (`vida.js`, `rutas.js`, `moviles.*`).
5. **Al final de la vuelta** se deshace en partículas en 2.4 s y vuelve a empezar, sin corte.

## Cómo se hace

- **Encuadre propio** sin tocar la portada: importar `natural`, `natural_real` y `natural_luz`, y agregar la toma a sus tablas (`N.CAM`, `N.LOMAS`, `RE.CERCA`, `RE.PASO`) con nombre de una letra, guion y nombre (`o-lamina`). Probado: la escena se arma en unos 4 s y cada etapa sale en 3 a 5 s a 960 px y 12 muestras (`luces` solo en Entrega). Falta probar con un encuadre nuevo: la máscara `-m`, las partículas, el movimiento y la versión de celular.
- **Etapas de la obra** = qué capas se ven. En todas, `suelo`, `fondo`, `pasto` y `prado` (sin `prado`, el primer plano sale rayado):

| Etapa | Capas de más | Detalle |
| --- | --- | --- |
| Terreno | `campo_v` en lugar de `pasto` | `vacio` = 1 y el «tapon» de `natural_hornea.py`, o se ve el hueco de la losa |
| Terracerías | — | `vacio` = 1, «tapon», y tierra `#a88a63` donde la imagen `planta` marca concreto (R) y plaza (G) |
| Cimentación | `estructura` sin `zocalo`, `acero`, `columnas` ni `pisos` | queda la losa de concreto y las rampas |
| Estructura | `estructura` | |
| Techo y muros | más `muros`, `techo`, `techo2` | |
| Entrega | todas menos `campo_v` | |

- El cielo sale transparente: debajo se ve el gris del tarjetón y ahí se dibujan las nubes.
- Cada dibujo usa el mismo juego que la portada: cómo estaba (`-v`), a medias (`-e`), terminado (`-f`) y el orden en que aparece cada punto (`-m`, de `natural_hornea.py`). El movimiento sale de `fsCielo`, `fsNave` y `vsPolvoN` (`historia/src/natural/glsl.js`), importados tal cual.
- Ya horneado y listo para usarse: `historia/natural/c-ancha-{v,e,f,m,n}.webp` (terreno vacío, estructura, nave terminada, orden, nubes) y lo mismo en `c-alta`.
- Se graba en video aquí, sin créditos. Si el video embarra los renglones, subir resolución o bajar `-crf`.

## Cómo saber que quedó

Poner un recorte del dibujo junto a uno de la portada, al 100 %: no se debe distinguir cuál es cuál. El surco se ve oscuro, no aparece trama de tela, no hay puntos flotando sobre algo terminado y los efectos se notan a primera vista. Probar en computadora y en celular.
