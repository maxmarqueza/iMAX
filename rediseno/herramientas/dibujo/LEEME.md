# Dibujador de vistas de cerca

Dibuja por código, con la misma mano que la portada (`../paisaje/`), naves, patios, andenes y etapas de obra, a escala. No usa fotos ni imágenes generadas.

**En el sitio ya solo salen de aquí los paisajes `renta`, `venta` y `parques`.** Max prefirió fotos para lo demás (2026-12-26): los otros dibujos son la guía a escala con la que se pide cada foto (`../fotos/guiadas.py`). La guía manda en la geometría; por eso se corrige aquí antes de gastar.

```bash
./haz.sh /tmp/dibujo
./saca.sh /tmp/dibujo /tmp/grandes logistica-heroe=rampa:0:3840:2160:3 etapa-4=etapa:3.9:2400:1500:3
./pon.sh /tmp/grandes log-heroe etapas
```

| Dibujo | Escena | Página (el dibujo o la foto que guía) |
|---|---|---|
| `renta`, `venta`, `parques` (y `-alto`, `-tab`) | la del mismo nombre | `recursos/paisajes/` |
| `logistica-heroe`, `logistica-1`, `logistica-2` | `rampa`, `patio`, `anochecer` | Logística |
| `naves-heroe` | `nave` | La nave, por dentro |
| `automotriz-2`, `automotriz-3` | `crece`, `secuencia` | Automotriz |
| `alimentos-1`, `alimentos-3` | `lavado`, `cocina` | Alimentos |
| `desarrollo-2` | `desarrollo` | Desarrollo |
| `etapa-1` a `etapa-6` | `etapa` con avance 1 a 6 (la 4 es 3.9) | Construcción, proceso y «Así se levanta una nave» |

- **Medidas que no se cambian** (`../fotos/NAVE.md`): módulo de 15×45 m, diente de 10.2 a 7.4 m, rodapié de 1.2, cochera de 5×5.2 remetida 3.6, cortina a nivel del piso y rampa que baja 1.20 m, para que la caja quede al ras.
- `obra.h` lleva la obra completa como una sola función del avance, de 1 (terreno) a 6 (terminada).
- Si se mueve la cámara, los letreros de la página se vuelven a colocar con el `.txt` de marcas.
- `./dibujo cinta <escena> <desde> <hasta> <total> <ancho> <alto> <muestras>` saca cuadros crudos (rgb24) para video.
- `./dibujo obra <desde> <hasta> <ancho> <alto> <muestras>` filma la obra completa: 522 cuadros a 30 por segundo (17.4 s), del terreno a la nave terminada. La película ya no la usa: sale de las fotos (`../pelicula/LEEME.md`).
