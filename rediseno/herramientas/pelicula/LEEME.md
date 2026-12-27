# La película de cómo se levanta una nave

El video de Nosotros y de Proceso de obra (`recursos/nosotros/obra*.mp4` y `resumen*.mp4`) sale de aquí. **No gasta créditos y no usa ninguna toma anterior:** parte de las fotos nuevas de `recursos/obra/` y de las seis etapas vistas desde el aire (`recursos/etapas/`).

**Las vistas desde el aire salen de `vuelo.cpp` desde el 2026-12-26:** el resumen completo y, en `obra`, las tomas `terreno`, `cimientos`, `estructura` y `remate`. Como las seis fotos son el mismo terreno desde el mismo lugar, el paisaje no se mueve y la obra avanza. Las tomas a nivel de piso son las de siempre y se toman de la versión de 44.8 s de `obra-av1.mp4` (en git, 488c1ce).

## Qué se ve

`terreno` 2.4 s · `topografos` 2.7 · `plataforma` 2.6 · `cimientos` 3.2 · `bomba` 2.6 · `grua` 3.2 · `estructura` 3.4 · `colado` 2.6 · `lamina` 2.5 · `frente` 3.8 · `remate` 3.4 · `entrega` 2.4 · `anden` 4.0 · `parque` 3.6. En total 42.4 s a 30 cuadros por segundo. El resumen (17.4 s) es la vista desde el aire, del terreno a la nave terminada, y regresa con un fundido corto. Si cambia una duración, cambian también los tiempos de los subtítulos en `paginas/nosotros/index.js` (`DICE`).

## Cómo está hecho

| Archivo | Qué hace |
|---|---|
| `hondo.py` | Mide qué tan lejos está cada punto de una foto (modelo Depth Anything V2 Small, abierto) |
| `camara.py`, `toma.py`, `suave.py` | Mueven la cámara por la foto sin doblar el acero: el cielo va aparte y lo que tapaba algo se rellena con lo que tiene al lado |
| `etapas.py`, `armado.py`, `aerea.py` | (Antes) Las seis etapas desde el aire, con la nave a escala (`P.npy`, sale de `calibra.py`): cada pieza aparece en el orden en que se monta |
| `lazo.py` | El resumen que iba en ciclo antes de `vuelo.cpp` |
| `vuelo.cpp` | La vista desde el aire de hoy, con las seis fotos de las etapas |
| `junta.sh` | Junta esa vista con las tomas a nivel de piso y saca las cuatro versiones |
| `escenas.py`, `escenas2.py`, `anden.py` | Las tomas a nivel de piso: polvo, bomba, grúa, colado, lámina, la fachada que se cierra, las llaves, y el tráiler con el montacargas que entra al ras |
| `cinta.py` | Arma una toma y la guarda en `sale/` |
| `monta.sh` | Junta las tomas en orden y saca las cuatro versiones: `obra` o `resumen`, en AV1 y H.264, de computadora y de celular |

## Para volver a hacerla

1. Un Python con `numpy`, `opencv-python-headless`, `scipy`, `numba` y, para medir la distancia, `onnxruntime`.
2. Las fotos en 8K van en `obra8/` y las seis etapas en `etapas8/` (los nombres son los mismos que en `recursos/`). Están en la cuenta de Higgsfield; si faltan las de obra, se usan las de 2400 px de `recursos/obra/`. `etapa-1.png` … `etapa-6.png` miden 2496×1664.
3. `MODELO=… python3 hondo.py foto.png hondo/nombre 1288 728` por cada foto (1288×854 las etapas), y `python3 etapas.py` una vez.
4. `./todas.sh terreno topografos …` para las tomas a nivel de piso; se revisan con `./hoja.sh sale/toma.mkv hoja.jpg`.
5. La vista desde el aire: `vuelo.cpp` (arriba dice cómo se corre) saca la toma con las seis fotos.
6. `./junta.sh toma.mkv obra-av1-antes.mp4 fin obra h264 32`, y lo mismo con `m 31`, `av1 54` y `m-av1 50`; el resumen, con 34, 32, 58 y 52.

Las tomas, las fotos en 8K y las distancias no se suben: pesan mucho y se vuelven a sacar.
