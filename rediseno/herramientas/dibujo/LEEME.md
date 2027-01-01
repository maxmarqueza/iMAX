# Dibujador de vistas de cerca

Dibuja por código, con la misma mano que la portada (`../paisaje/`), naves, patios, andenes y etapas de obra, a escala. No usa fotos ni imágenes generadas.

**En el sitio salen de aquí la portada (fotos fijas, el arranque de la obra y las dos películas) y los paisajes `renta`, `venta` y `parques`.** Max prefirió fotos para lo demás (2026-12-26): los otros dibujos son la guía a escala con la que se pide cada foto (`../fotos/guiadas.py`). La guía manda en la geometría; por eso se corrige aquí antes de gastar.

```bash
./haz.sh /tmp/dibujo
./saca.sh /tmp/dibujo /tmp/grandes logistica-heroe=rampa:0:3840:2160:3 etapa-4=etapa:3.9:2400:1500:3
./pon.sh /tmp/grandes log-heroe etapas
```

| Dibujo | Escena | Página (el dibujo o la foto que guía) |
|---|---|---|
| `inicio`, `inicio-fin`, `inicio-cielo`, `inicio-terreno` (y `-alto`), `recursos/portada/*.mp4` | `portada`, `arranque` y `vuelo` (y `-alto`) | Inicio: ver «La portada» |
| `renta`, `venta`, `parques` (y `-alto`, `-tab`) | la del mismo nombre | `recursos/paisajes/` |
| `logistica-heroe`, `logistica-1`, `logistica-2` | `rampa`, `patio`, `anochecer` | Logística |
| `naves-heroe` | `nave` | La nave, por dentro |
| `automotriz-2`, `automotriz-3` | `crece`, `secuencia` | Automotriz |
| `alimentos-1`, `alimentos-3` | `lavado`, `cocina` | Alimentos |
| `desarrollo-2` | `desarrollo` | Desarrollo |
| `etapa-1` a `etapa-6` | `etapa` con avance 1 a 6 (la 4 es 3.9) | Construcción, proceso y «Así se levanta una nave» |

## La portada

```bash
./haz.sh /tmp/dibujo
./portada.sh /tmp/dibujo /tmp/portada modelo campo nave monta fotos pon
node ../paisaje/nubes.mjs
```

Los pasos se pueden correr por separado; `campo` y `nave` siguen donde se quedaron.

Sale de dos programas que se juntan al final: este dibuja las lomas, el pasto, la carretera y el cielo; Blender, la nave, el patio, los árboles y la obra (`../nave3d/LEEME.md`). `portada.h` lleva la carretera, las cámaras y la nave que se arma; con `SOLO=campo`, la nave, la obra y los árboles solo dejan su sombra en el pasto. `PASTO=paso,lejos,alto` pone el pasto hoja por hoja (cada cuántos metros, hasta dónde y de qué alto), y el grano del asfalto y la grava. `maqueta` y `piezas` sacan lo que Blender necesita.

**El cielo sale limpio a propósito:** las nubes se dibujan en vivo en la página (`paginas/inicio/cielo.js`), igual que en la foto fija. No hay vehículos: Max no los quiere en la portada (2026-12-31). Todo es función del avance: cada cuadro se arma desde cero, así que al subir se desarma igual y las películas se pueden filmar por tramos.

- `portada <p>` recibe el avance de la historia (0 a 1); `vuelo <t>`, el del video; `arranque <t>`, la obra que corre sola al abrir, del terreno a como está la foto fija. `CARMA`, `CALZA` y `VALZA` dicen en qué cuadro termina el armado, en cuál termina la subida al cielo y a cuántas pantallas de scroll; son los mismos números que en `paginas/inicio/portada.js`: si se cambian en uno, se cambian en el otro. Si cambia la cámara, `angulos 64` saca hacia dónde mira en todo el recorrido (`paginas/inicio/camara.json`, lo hace `pon`): con eso las nubes se quedan pegadas al paisaje. Después hay que correr `../paisaje/nubes.mjs`.
- `K` y `KA` son los pasos de las cámaras, ancha y alta; `Q`, el eje de la carretera.
- Para probar: `CAMARA="x,y,z,giro,sube,campo"` pone la cámara donde quieras, `ARMADO=<0 a 1>` fija la obra (−1 la quita, con todo y grúas) y `AVISA=1` dice cuánto mide la carretera y qué tan centrada queda cada caja en su andén.
- Cada película va en dos versiones: la nítida (HEVC, 2400×1520 y 1080×2340) para los navegadores que la aguantan y la de siempre (H.264, 1920×1216 y 900×1950) para los demás; la página escoge (`ruta` en `portada.js`). De los cuadros 300 a 400, con la nave terminada, la calidad sube (`zones` en `portada.sh`). En HEVC va sin `sao`, que borraba la textura de la tierra y del concreto.
- Los videos van etiquetados con la curva de color de las fotos (`iec61966-2-1`, en `portada.sh`). Con `bt709`, Chrome y Safari los aclaran y se nota el brinco entre la foto fija y la película.
- La carretera lleva curvas de 38 m de radio o más: con menos, un tráiler pisaría el pasto.

## Reglas

- **Medidas que no se cambian** (`../fotos/NAVE.md`): módulo de 15×45 m, diente de 10.2 a 7.4 m, rodapié de 1.2, cochera de 5×5.2 remetida 3.6, cortina a nivel del piso y rampa que baja 1.20 m, para que la caja quede al ras.
- `obra.h` lleva la obra completa como una sola función del avance, de 1 (terreno) a 6 (terminada).
- Si se mueve la cámara, los letreros de la página se vuelven a colocar con el `.txt` de marcas.
- `./dibujo cinta <escena> <desde> <hasta> <total> <ancho> <alto> <muestras>` saca cuadros crudos (rgb24) para video.
- `./dibujo obra <desde> <hasta> <ancho> <alto> <muestras>` filma la obra completa: 522 cuadros a 30 por segundo (17.4 s), del terreno a la nave terminada. La película ya no la usa: sale de las fotos (`../pelicula/LEEME.md`).
