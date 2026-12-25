# La película de cómo se levanta una nave

El video de Nosotros y de Proceso de obra (`recursos/nosotros/obra*.mp4` y `resumen*.mp4`) sale de aquí. **No gasta créditos y no usa ninguna toma anterior:** parte de las fotos nuevas de `recursos/obra/` y de las seis etapas vistas desde el aire (`recursos/etapas/`), y este programa les pone cámara, viento, máquinas y gente en movimiento, y hace que la obra avance.

## Qué se ve

`terreno` 2.8 s · `topografos` 2.7 · `plataforma` 2.6 · `cimientos` 4.0 · `bomba` 2.6 · `grua` 3.2 · `estructura` 3.6 · `colado` 2.6 · `lamina` 2.5 · `frente` 3.8 · `remate` 4.4 · `entrega` 2.4 · `anden` 4.0 · `parque` 3.6. En total 44.8 s a 30 cuadros por segundo. El resumen (`lazo`, 14.9 s) es la vista desde el aire, del terreno a la nave terminada, y regresa sin corte. Si cambia una duración, cambian también los tiempos de los subtítulos en `paginas/nosotros/index.js` (`DICE`).

## Cómo está hecho

| Archivo | Qué hace |
|---|---|
| `hondo.py` | Mide qué tan lejos está cada punto de una foto (modelo Depth Anything V2 Small, abierto) |
| `camara.py`, `toma.py`, `suave.py` | Mueven la cámara por la foto sin doblar el acero: el cielo va aparte y lo que tapaba algo se rellena con lo que tiene al lado |
| `etapas.py`, `armado.py`, `aerea.py` | Las seis etapas desde el aire, con la nave a escala (`P.npy`, sale de `calibra.py`): cada pieza aparece en el orden en que se monta |
| `lazo.py` | El resumen que va en ciclo |
| `escenas.py`, `escenas2.py`, `anden.py` | Las tomas a nivel de piso: polvo, bomba, grúa, colado, lámina, la fachada que se cierra, las llaves, y el tráiler con el montacargas que entra al ras |
| `cinta.py` | Arma una toma y la guarda en `sale/` |
| `monta.sh` | Junta las tomas en orden y saca las cuatro versiones: `obra` o `resumen`, en AV1 y H.264, de computadora y de celular |

## Para volver a hacerla

1. Un Python con `numpy`, `opencv-python-headless`, `scipy`, `numba` y, para medir la distancia, `onnxruntime`.
2. Las fotos en 8K van en `obra8/` y las seis etapas en `etapas8/` (los nombres son los mismos que en `recursos/`). Están en la cuenta de Higgsfield; si faltan las de obra, se usan las de 2400 px de `recursos/obra/`. `etapa-1.png` … `etapa-6.png` miden 2496×1664.
3. `MODELO=… python3 hondo.py foto.png hondo/nombre 1288 728` por cada foto (1288×854 las etapas), y `python3 etapas.py` una vez.
4. `./todas.sh terreno topografos …` y `python3 lazo.py`; se revisan con `./hoja.sh sale/toma.mkv hoja.jpg`.
5. `./monta.sh obra fin h264 32`, y lo mismo con `m 31`, `av1 54` y `m-av1 50`; el resumen, con 34, 32, 58 y 52.

Las tomas, las fotos en 8K y las distancias no se suben: pesan mucho y se vuelven a sacar.
