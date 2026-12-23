# Vista rápida de la escena institucional. Blender -b --factory-startup -P insti_ver.py -- <a|b> <salida.png> <ancho> <muestras> [camara]
import sys, os, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.dont_write_bytecode = True
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
import insti, insti_luz
a = sys.argv[sys.argv.index("--") + 1:]; t0 = time.time(); insti.escena(a[0]); print("ESCENA", round(time.time() - t0, 1)); insti_luz.foto(a[0], a[4] if len(a) > 4 else "ancha", a[1], int(a[2]), int(a[3])); print("LISTA", round(time.time() - t0, 1))
