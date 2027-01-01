# La nave, el patio y la obra de la portada, en 3D

Dibuja con Blender, sin abrirlo, todo lo que tiene forma propia en la portada: la nave pieza por pieza, el patio, la calle de la entrada, los árboles, la orilla de pasto, las máquinas y la gente de la obra. Sale con fondo transparente y se monta sobre las lomas, el pasto, la carretera y el cielo que dibuja `../dibujo/` (`SOLO=campo`). Todo se modela por código, a escala; no usa fotos, modelos bajados ni créditos.

Se corre con `../dibujo/portada.sh` (pasos `modelo`, `campo`, `nave`, `monta`, `fotos` y `pon`). Para una foto suelta:

```bash
B=/Applications/Blender.app/Contents/MacOS/Blender; T=/tmp/portada
$B -b --factory-startup -P escena.py -- $T 0:345:2400:1520:40:$T/a.exr          # toma (0 ancha, 1 celular) : cuadro (−1, la cámara al abrir) : ancho : alto : muestras : archivo [: avance de la obra [: recorte x0,x1,y0,y1]]
SOLO=campo PASTO=.18,170,.40 ../dibujo/dibujo vuelo .64486 2400 1520 3 $T/a.ppm   # el mismo cuadro, las lomas solas (cuadro / 535)
<python de Blender> junta.py $T/a.exr $T/a.ppm $T/a.png
```

| Archivo | Qué lleva |
|---|---|
| `base.py` | Medidas, cámara, luz, motor, y cómo aparece cada pieza según el avance de la obra (`pieza`, `acomoda`) |
| `materiales.py` | Lámina, concreto, ladrillo, asfalto, vidrio, acero, pasto… con su desgaste |
| `nave.py` | La nave: marcos, armaduras, largueros, lámina, domos, oficinas, cortinas, letrero |
| `patio.py` | Losas y juntas, rayas, caseta, reja, lámparas, tierra con piedritas antes de colar |
| `verde.py` | Árboles, arbustos y la orilla de pasto hoja por hoja |
| `obra.py` | Grúa, plataformas, cuadrilla, acopio, cimbra, trazo |
| `escena.py` | Junta todo; saca fotos sueltas |
| `filma.py` | La película cuadro por cuadro. Si se corta, sigue donde iba. Espera si la máquina anda sin memoria o sin cargador |
| `junta.py`, `monta.py` | Montan la nave sobre las lomas: un cuadro, o la película por tramos. El «filo» (.8) devuelve la nitidez que Blender suaviza en las orillas, solo donde hay nave |

- **Todo es función del avance** (`PTA` a `PT0` corre sola al abrir la página; de `PT0` a 1 la lleva el scroll). `tArma` dice cuándo se arma cada marco: es la misma cuenta que en `../dibujo/portada.h`, porque de ahí sale la sombra que la nave deja en el pasto. Si se cambia en uno, se cambia en el otro.
- **Las cámaras, el terreno, la gente y las máquinas vienen del dibujador** (`maqueta.bin` y `piezas.bin`, paso `modelo`). Si cambia `portada.h`, hay que volver a sacarlos.
- **Ningún cristal por encima del horizonte puede ser azul cielo:** las nubes en vivo se pintan donde el fondo es azul, y lo atravesarían.
- **Las piezas no se apagan, se mandan lejos** (4 km bajo tierra, `esconde` y `acomoda`). Blender guarda la escena de un cuadro a otro para ir rápido, y al apagar y prender piezas (`hide_render`) a otras se les perdía el material y salían negras: un árbol, la caseta, la tierra entera. Después de filmar conviene revisarlo.
- **Memoria.** Sin límites, Blender aparta de 12 a 15 GB y la Mac se atora. Con `CYCLES_CONCURRENT_STATES_*` (en `portada.sh`) y el limpiador de grano en `FAST` usa de 6 a 7 GB, se ve igual y tarda menos. Nunca dos filmaciones a la vez.
- **Tiempo.** En una M4 Max, conectada y libre, de 2.5 a 4 segundos por cuadro de 2400×1520 con 40 muestras; las cuatro tomas son 1,305 cuadros, cosa de hora y media. Si otros programas la cargan, tarda el triple. Con más muestras no se nota la diferencia ya comprimido (se midió contra 512).
