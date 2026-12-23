# Placas del parque: luz del sol, luz del cielo y datos (posición, normal, pieza, material). De aquí salen las partículas (parque_puntos.py).
# Blender -b --factory-startup -P parque_placas.py -- <carpeta> <ancho> <muestras> <estado,estado>     estado = base (todo) · abierta (nave principal sin techo) · terminada (la obra ya hecha)
import sys, os, json, math, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy; bpy.ops.wm.read_factory_settings(use_empty=True)
from base import *; import tintas, parque as modelo, parque_nave as parque, luz
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
# encuadre: 1440 x 900 de diseño, con margen para pantallas más anchas
CAM = dict(p=(-85.9, -143.5, 118.5), t=(30, 16, 0), lente=49, sx=-.264, sy=-.03); IZQ, DER, ARR, ABA = .30, .20, .03, .09
KW = 1 + IZQ + DER; KH = 1 + ARR + ABA; ASP = KW / (KH / 1.6); SOL = (128, 38)
def camara_placa(): return luz.camara(CAM["p"], CAM["t"], CAM["lente"] / KW, (CAM["sx"] + (DER - IZQ) / 2) / KW, (CAM["sy"] - (ABA - ARR) / 2 / 1.6) / KW)
# grupo (para encender y apagar por zonas) y clase (cómo se convierte en partículas); la placa de piezas guarda grupo * 10 + clase
GRUPO = [("n1_techo", 2), ("n1_turbinas", 2), ("n1_largueros", 2), ("n1_interior", 3), ("n1_", 4), ("ob_", 6), ("n4_", 7), ("n5_", 8), ("n6_", 8), ("caseta", 9), ("acceso", 9), ("servicios", 10), ("sitio", 1), ("caminan", 1), ("camiones", 1)]
CLASE = dict(suelo=1, calle=1, losa=1, losa2=1, patio=1, pintura=1, rampa=1, mesa=5, arbol=3, palma=7, planta=7, poste=5, tirante=5, columna=5, armadura=5, trabe=5, larguero=5, auto=4, gente=4, camion=8, mob=8, maquina=4, mueble=8, rack=8, tarima=8, equipo=8, turbina=4, hoja=6, solar=6, techo=6)
def grupo(c): return next((g for p, g in GRUPO if c.startswith(p)), 0)
def pieza(o):
    """Vehículo quieto del que hay partículas propias (parque_moviles.py): se dibuja igual que los que circulan"""
    n = o.data.name.split(".")[0].split("_") if o.type == "MESH" else [""]; return n[1] if n[0] == "auto" else n[0] if n[0] in ("tractor", "furgon") else {"logo": "caja", "None": "caja2"}.get(n[1]) if n[0] == "caja" and len(n) > 2 else None
def identidades():
    for c, col in CAPAS.items():
        for o in col.objects: o.pass_index = grupo(c) * 10 + (9 if pieza(o) else CLASE.get(o.get("tipo"), 2))
VE = {"base": lambda c: not c.startswith("ob_"), "abierta": lambda c: not c.startswith(("ob_", "n1_techo")), "terminada": lambda c: not c.startswith("n1_")}
def recuadro(puntos, cam):
    """Parte de la placa donde caen esos puntos, para no repetir lo que no cambia"""
    from bpy_extras.object_utils import world_to_camera_view as f
    q = [f(bpy.context.scene, cam, Vector(p)) for p in puntos]; return max(0, min(p.x for p in q) - .01), max(0, min(p.y for p in q) - .01), min(1, max(p.x for p in q) + .01), min(1, max(p.y for p in q) + .01)
def pases(sal, q, w, h, n):
    """Las tres tomas de un estado: datos, luz del cielo y luz del sol"""
    s = bpy.context.scene
    for lz in os.environ.get("PASES", "ids,cielo,sol").split(","):
        t0 = time.time(); luz.sol(SOL[0], SOL[1], math.pi if lz == "sol" else 0, (1, 1, 1), 1.0); luz.cielo(1 if lz == "cielo" else 0, (1, 1, 1)); v = s.view_layers[0]; im = s.render.image_settings; dat = lz == "ids"
        for e_ in s.world.node_tree.nodes["Color Ramp"].color_ramp.elements if "Color Ramp" in s.world.node_tree.nodes else []: e_.color = (1, 1, 1, 1)
        v.pass_alpha_threshold = 0 if dat else .5; s.cycles.use_denoising = not dat; s.cycles.samples = 1 if dat else n; s.cycles.use_adaptive_sampling = not dat; s.cycles.pixel_filter_type = "BOX" if dat else "BLACKMAN_HARRIS"; s.cycles.filter_width = .01 if dat else 1.5
        v.use_pass_position = v.use_pass_normal = v.use_pass_object_index = v.use_pass_material_index = dat; im.media_type = "MULTI_LAYER_IMAGE" if dat else "IMAGE"; im.file_format = "OPEN_EXR_MULTILAYER" if dat else "OPEN_EXR"; im.color_depth = "32" if dat else "16"; im.exr_codec = "ZIP"
        s.render.resolution_x, s.render.resolution_y = (w * 3 // 2, h * 3 // 2) if dat else (w, h); s.render.filepath = f"{sal}/{q}_{lz}.exr"; bpy.ops.render.render(write_still=True); print("PLACA", q, lz, round(time.time() - t0, 1), "s", flush=True)
if __name__ == "__main__":
    a = sys.argv[sys.argv.index("--") + 1:]; sal, w, n, estados = a[0], int(a[1]), int(a[2]), a[3].split(","); os.makedirs(sal, exist_ok=True); mats = tintas.crear(os.environ.get("IMAX_LOGOS", RAIZ + "/historia/blender/salida/logos")); parque.todo(("terminada",)); identidades(); luz.preparar(w, round(w / ASP), n); cam = camara_placa(); s = bpy.context.scene; bpy.context.view_layer.update()
    s.view_settings.view_transform = "Raw"; s.view_settings.look = "None"; s.view_settings.exposure = 0; s.cycles.adaptive_threshold = .02
    json.dump(dict(cam=CAM, sol=SOL, margen=[IZQ, DER, ARR, ABA], ancho=w * 3 // 2, alto=round(w / ASP) * 3 // 2, materiales=mats, plumas=modelo.PLUMAS, astas=modelo.ASTAS, grua=modelo.GRUA, quietos=[[pieza(o), *(round(v, 4) for q in list(o.matrix_world)[:3] for v in q)] for col in CAPAS.values() for o in col.objects if pieza(o)], hilos=[[*(round(v, 3) for v in x), *(round(v, 3) for v in y), k, grupo(c) if c not in ("lote1", "lote2", "obra", "terminada", "fondo", "tanque", "caseta", "entorno") else {"lote1": 1, "lote2": 4, "obra": 5, "terminada": 6, "fondo": 8, "tanque": 10, "caseta": 9, "entorno": 0}[c]] for x, y, k, c in modelo.HILOS]), open(sal + "/parque.json", "w"))
    CAJA = {"abierta": [(x, y, z) for x in (-3, 74) for y in (-7, 62) for z in (-1.3, 15)], "terminada": [(x, y, z) for x in (-5, 86) for y in (-10, 64) for z in (-1.3, 35)]}
    for q in estados:
        for c, col in CAPAS.items(): col.hide_render = not VE[q](c)
        s.render.use_border = q in CAJA; s.render.use_crop_to_border = False
        if q in CAJA: s.render.border_min_x, s.render.border_min_y, s.render.border_max_x, s.render.border_max_y = recuadro(CAJA[q], cam)
        pases(sal, q, w, round(w / ASP), n)
