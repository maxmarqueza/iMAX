# Placas finales, cada luz por separado (cielo, sol, lámparas) para encenderlas y apagarlas en la página.
# Blender -b --factory-startup -P render.py -- <carpeta> <ancho> <muestras> <placa:luz,placa:luz,...>     placa = T (tierra) G (losa) M (nave sin jardín) O (sin techo) C (terminada) · luz = cielo sol luces, ids = profundidad e identidad
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, math, time; bpy.ops.wm.read_factory_settings(use_empty=True)
from base import *; import materiales, escena, luz
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
# encuadre de diseño: 1.6 de proporción; la placa trae margen para pantallas más anchas (más a la izquierda, donde va el título)
CAM = dict(p=(-25, -38, 35), t=(22, 11, 1), lente=29.5, sx=-.095, sy=.08); IZQ, DER, ARR, ABA = .25, .10, .02, .04
KW = 1 + IZQ + DER; KH = 1 + ARR + ABA; ASP = KW / (KH / 1.6)
def camara_placa(): return luz.camara(CAM["p"], CAM["t"], CAM["lente"] / KW, (CAM["sx"] + (DER - IZQ) / 2) / KW, (CAM["sy"] - (ABA - ARR) / 2 / 1.6) / KW)
SOL = (158, 35, 6.2); CIELO = .44
QUIETO = {"camiones", "montacargas", "caminan", "robots", "cajas", "turbinas"}                    # lo que se mueve no va en las placas
VE = {"M": {"techo", "largueros", "estructura", "muros", "fondo", "interior", "suelo", "obra", "contexto"}, "T": {"terreno", "contexto"}, "G": {"suelo", "obra", "contexto"}, "O": {"estructura", "muros", "fondo", "interior", "suelo", "sitio", "contexto"}, "C": {"techo", "largueros", "estructura", "muros", "fondo", "interior", "suelo", "sitio", "contexto"}}
def armar(): materiales.crear(os.environ.get("IMAX_LOGOS", RAIZ + "/historia/blender/salida/logos")); escena.construir(("techo", "estructura", "muros", "interior", "suelo", "sitio", "contexto", "terreno"))
if __name__ == "__main__":
    a = sys.argv[sys.argv.index("--") + 1:]; sal, w, n, lista = a[0], int(a[1]), int(a[2]), a[3].split(","); armar(); luz.preparar(w, round(w / ASP), n); camara_placa(); s = bpy.context.scene; h = round(w / ASP); print("TAM", w, h)
    s.view_settings.view_transform = "Raw"; s.view_settings.look = "None"; s.cycles.adaptive_threshold = .008
    for q in lista:
        pl, lz = q.split(":"); t0 = time.time()
        for c, col in CAPAS.items(): col.hide_render = c not in VE[pl]
        luz.sol(SOL[0], SOL[1], SOL[2] if lz == "sol" else 0); luz.cielo(CIELO if lz == "cielo" else 0)
        for k, (b, f) in materiales.LUCES.items(): b.inputs["Emission Strength"].default_value = f if lz == "luces" and k not in ("faro", "calavera", "ambar") else 0
        v = s.view_layers[0]; im = s.render.image_settings; dat = lz in ("datos", "ids"); v.pass_alpha_threshold = 0 if lz == "ids" else .5; s.cycles.use_denoising = not dat; s.cycles.samples = 1 if dat else n; s.cycles.use_adaptive_sampling = not dat; s.cycles.pixel_filter_type = "BOX" if dat else "BLACKMAN_HARRIS"; s.cycles.filter_width = .01 if dat else 1.5
        v.use_pass_position = v.use_pass_normal = v.use_pass_object_index = v.use_pass_material_index = dat; im.media_type = "MULTI_LAYER_IMAGE" if dat else "IMAGE"; im.file_format = "OPEN_EXR_MULTILAYER" if dat else "OPEN_EXR"; im.color_depth = "32" if dat else "16"; im.exr_codec = "ZIP"
        if lz == "ids": escena.identidades()
        elif dat:
            tipos = {"arbol": 1, "planta": 2, "gente": 3, "auto": 4}
            for o in bpy.data.objects: o.pass_index = tipos.get(o.get("tipo"), 0) + (10 if any(c.name in ("interior",) for c in o.users_collection) else 0)
        s.render.filepath = f"{sal}/{pl}_{lz}.exr"; bpy.ops.render.render(write_still=True); print("PLACA", pl, lz, round(time.time() - t0, 1), "s", flush=True)
