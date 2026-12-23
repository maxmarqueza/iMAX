# La nave protagonista de la portada: una sola nave grande con IMAX en el muro, techo que se abre, oficinas de vidrio en la esquina, andenes con rampa y su caseta.
# Usa las herramientas de parque.py. La fachada de andenes está en y = 13.8 para que los tráileres queden a la vista en sus rampas (rampas hacia abajo, caja al ras del piso).
import math, random
from mathutils import Matrix, Vector
from base import *
import piezas as pz, escena as e
from parque import hilo, cadena, pon, rect, zona, copia, barda, farol, arbol, manzana, raya, flecha, palma
import parque
X1, Y0, Y1, H, PR = 72.0, 13.8, 60.0, 12.2, 13.3       # largo, fachada, fondo, techo y remate del pretil
PUERTAS = [12 * i + 3.14 for i in range(1, 6)]; COMPLETA = False; FUENTE = "/System/Library/Fonts/Supplemental/Arial Black.ttf"
def suelo():
    m = Malla(); rect(m, -900, -900, 900, 900, -1.75, "estudio"); pon(m, "mesa", "mesa", tipo="mesa"); m = Malla()
    for a in ((-47, -400, -36, 320), (-47, -60.5, 330, -39.5), (-330, -60.5, -47, -39.5), (86, -39.5, 98, 320), (-47, 66, 330, 77)): rect(m, *a, -.12, "asfalto")
    for x, y, a, b in ((-36, -39.5, 1, 1), (86, -39.5, -1, 1), (98, -39.5, 1, 1), (-36, 66, 1, -1), (86, 66, -1, -1)): rect(m, min(x, x + a * 9.5), min(y, y + b * 9.5), max(x, x + a * 9.5), max(y, y + b * 9.5), -.1202, "asfalto")
    pon(m, "calles", "suelo", tipo="calle"); manzana(-36, -39.5, 86, 66, 9, 2.6, None)
    manzana(98, -39.5, 330, 66, 9, 2.4, "estudio"); manzana(-330, -39.5, -47, 66, 9, 2.4, "estudio"); manzana(-330, 77, 330, 330, 3, 2.4, "estudio"); manzana(-36, -400, 330, -60.5, (3, 3, 3, 9), 2.4, "estudio"); manzana(-330, -400, -47, -60.5, (3, 3, 9, 3), 2.4, "estudio")
    m = Malla(); p = parque.redondo(-33, -52.4, 330, -47.6, 2.3, 8); g = parque.redondo(-32.75, -52.15, 329, -47.85, 2.05, 8); m.prisma(p, "z", -.12, .13, "guarnicion"); m.cara([(*k, .14) for k in g], "pasto"); pon(m, "camellon", "suelo", tipo="suelo"); cadena([(*k, .14) for k in p], "orilla", None, True)
    m = Malla(); [raya(m, -30 + 6 * k, y - .09, -27 + 6 * k, y + .09) for y in (-56.4, -43.55) for k in range(50)]; [raya(m, -32.4, y + 1.0 * k, -29.4, y + .5 + 1.0 * k) for y in (-60, -47) for k in range(8)]; [flecha(m, x, y, g) for x, y, g in ((-14, -58.4, 0), (-14, -54.4, 0), (52, -45.6, PI), (52, -41.5, PI))]; pon(m, "pintura", "suelo", tipo="pintura")
def lote():
    e.PATIO = (-9.5, -36.0, 84.0, 0.0); e.BASURA = False; copia(e.suelo, None, "", lambda n, c, m, k: n not in ("calle", "registros"))
    m = Malla(); [m.caja(12 * i + 6.03, 0, -.3, 12 * i + 12.25, Y0, .012, "patio", "b") for i in range(1, 6)]; m.caja(-.3, Y0, -.3, X1 + .3, Y1 + .3, .02, "pulido", "b"); m.caja(X1 + .3, 0, -.3, 84, 64, .011, "patio", "b"); m.caja(12, -.3, -.3, 12.25, Y0, .012, "patio", "b"); pon(m, "losa_g", "suelo", tipo="losa")
    fuera = {"calle", "barda", "totem", "poste", "tanque"}
    copia(e.sitio, None, "", lambda n, c, m, k: n not in fuera and k.get("tipo") != "gente" and not (n == "auto" and int(m.translation.y * 1.3) % 3 == 0) and not (n == "arbol" and (m.translation.x > -9 or (m.translation.y < -20 and m.translation.x < -10) or m.translation.y > 45)))
    barda([(-33, -36.0), (1.9, -36.0)], 2.3); barda([(29.6, -36.0), (84, -36.0)], 2.3); barda([(84, -36), (84, 63)], 2.3); barda([(-33, -36), (-33, 63), (84, 63)], 2.3)
    # pretiles de las rampas, bolardos y gente trabajando
    m = Malla()
    for i in range(1, 6):
        for x in (12 * i + .25, 12 * i + 6.03): m.caja(x - .14, -1.2, 0, x + .14, Y0, .55, "concreto"); m.cil((x, -1.7, 0), (x, -1.7, 1.1), .10, "acero_ama", 12)
    pon(m, "pretiles", "sitio", tipo="suelo")
    for x, y, g, k, r in ((21.5, -6, 2.0, 0, "chaleco"), (33.4, -3.5, 1.0, 1, "chaleco2"), (45.6, 4, 3.0, 2, "chaleco"), (57.0, -4.6, .5, 0, "chaleco2"), (58.2, -4.0, 2.6, 2, "chaleco"), (69.6, 2.0, 1.4, 1, "chaleco"), (5.2, -6.4, 2.6, 1, "camisa_b"), (4.3, -6.0, 2.7, 1, "camisa_a")): pon(pz.persona(ropa=r, cabeza="casco" if "chal" in r else "pelo", pose=k), "persona", "sitio", T(x, y, .1 if x < 12 else .012, g), tipo="gente")
    for y in (0, 18, 36): farol(-20.7, y, 0, True, 7.5, .0)
    for x in (48, 74): farol(x, -34.4, PI / 2, False, 8.5, .02)
    parque.muro_logo()
def verde():
    r = random.Random(5); k = 0
    for i, x in enumerate(range(-29, 200, 18)): pon(palma(i % 4, (7.0, 7.6, 7.2, 7.8)[i % 4]), "palma", "arboles", T(x, -50, .12, r.uniform(0, 6)), tipo="palma")
    for x in (-28, -19, -10, 46, 64, 82):
        if True: k += 1; arbol(x, -38.0, k, 5.6)
    for y in range(-30, 60, 15): k += 1; arbol(-50.2, y, k, 6.6)
def nave():
    P = lambda m, n, **k: pon(m, n, "n1_muros", None, **k); zona("n1_muros"); m = Malla(); z5 = 5.2
    # costado, fondo y derecha en azul; frente claro abajo y azul arriba
    m.caja(0, Y0, 0, .3, Y1, H + .4, "azul_i"); m.caja(-.06, Y0, 0, 0, Y1, .9, "concreto"); m.caja(0, Y1 - .3, 0, X1, Y1, H + .4, "azul_i"); m.caja(X1 - .3, Y0, -1.2, X1, Y1, H + .4, "azul_i"); m.caja(0, Y0, z5, X1, Y0 + .3, H + .4, "azul_i"); m.caja(0, Y0 + .02, -1.2, X1, Y0 + .3, z5, "lamina"); m.caja(.3, Y1 - .36, 0, X1 - .3, Y1 - .3, H + .3, "muro_int"); m.caja(X1 - .36, Y0 + .3, 0, X1 - .3, Y1 - .3, H + .3, "muro_int")
    for a, b, c, d in ((-.18, Y0 - .18, X1 + .18, Y0 + .4), (-.18, Y1 - .4, X1 + .18, Y1 + .18), (-.18, Y0, .4, Y1), (X1 - .4, Y0, X1 + .18, Y1)): m.caja(a, b, H + .35, c, d, PR, "fascia")
    for i in range(1, 16): y = Y0 + (Y1 - Y0) * i / 16; hilo((-.02, y, .9), (-.02, y, H + .35), "clara")
    for i in range(1, 20): x = 12 + 60 * i / 20; hilo((x, Y0 - .02, z5), (x, Y0 - .02, H + .35), "clara") if not 32 < x < 52 else None
    # IMAX de lado a lado del muro, en letras blancas con espesor
    c = bpy.data.curves.new("rotulo", "FONT"); c.body = "IMAX"; c.font = bpy.data.fonts.load(FUENTE); c.size = 11.4; c.extrude = .16; c.space_character = 1.03; c.align_x = "CENTER"; c.align_y = "BOTTOM_BASELINE"; o = bpy.data.objects.new("rotulo", c); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); d = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); d.materials.clear(); d.materials.append(MAT["letra"])
    pon(d, "rotulo", "n1_muros", Matrix(((0, 0, -1, -.2), (-1, 0, 0, (Y0 + Y1) / 2 + .4), (0, 1, 0, 2.5), (0, 0, 0, 1))) @ Matrix.Diagonal((1.16, 1, 1, 1)), tipo="letrero")
    w = 15.0; h = w * 132 / 372; x0 = 34.5; z0 = 6.2; lg = Malla(); lg.cara([(x0, Y0 - .06, z0), (x0 + w, Y0 - .06, z0), (x0 + w, Y0 - .06, z0 + h), (x0, Y0 - .06, z0 + h)], "logo_b", uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); P(lg, "logo_g", tipo="logo")
    # andenes: sello, cortina, topes y marquesina
    for i, x in enumerate(PUERTAS):
        m.caja(x - 1.95, Y0 - .30, -.25, x + 1.95, Y0 + .05, 4.3, "hule"); m.caja(x - 1.4, Y0 - .33, 0, x + 1.4, Y0 - .28, 3.8, "cortina"); [m.caja(x + s * 1.6 - .2, Y0 - .35, -1.2, x + s * 1.6 + .2, Y0, -.3, "hule") for s in (-1, 1)]; [hilo((x - 1.4, Y0 - .34, .4 + .5 * k), (x + 1.4, Y0 - .34, .4 + .5 * k), "fina") for k in range(7)]
        u = x + 6.0; m.caja(u - .55, Y0 - .06, 0, u + .55, Y0 + .03, 2.3, "grafito"); m.caja(u - .9, Y0 - .9, 2.6, u + .9, Y0, 2.72, "fascia")
    m.caja(12.2, Y0 - 2.2, 4.75, X1, Y0, 5.1, "fascia"); P(m, "muros_g", tipo="muro")
    # oficinas de vidrio en la esquina, dos niveles, con sus canceles
    o = Malla(); a0, b0, a1, b1, zz = -1.6, -2.4, 12.0, Y0 + 4, 8.4; o.caja(a0, b0, 0, a1, b1, zz, "vidrio", "b"); o.caja(a0 - .10, b0 - .10, 3.9, a1 + .05, b1, 4.4, "fascia"); o.caja(a0 - .8, b0 - .8, zz, a1 + .3, b1 + .3, zz + .85, "fascia"); o.caja(a0 - .08, b0 - .08, 0, a1 + .03, b1, .3, "concreto"); [o.caja(x, y, zz + .85, x + 2.2, y + 1.6, zz + 1.9, "lamina") for x, y in ((3, 4), (7, 4))]
    for i in range(10): x = a0 + (a1 - a0) * i / 9; [hilo((x, b0 - .02, a), (x, b0 - .02, b), "clara") for a, b in ((.3, 3.9), (4.4, zz))]
    for i in range(14): y = b0 + (b1 - b0) * i / 13; [hilo((s, y, a), (s, y, b), "clara") for a, b in ((.3, 3.9), (4.4, zz)) for s in (a0 - .02, a1 + .02)]
    for z in (2.7, 7.1): hilo((a0, b0 - .02, z), (a1, b0 - .02, z), "clara"); hilo((a0 - .02, b0, z), (a0 - .02, b1, z), "clara"); hilo((a1 + .02, b0, z), (a1 + .02, Y0, z), "clara")
    o.caja(2.4, b0 - 3.2, 3.1, 8.2, b0, 3.4, "fascia"); [o.cil((x, b0 - 2.8, 0), (x, b0 - 2.8, 3.1), .13, "acero", 10) for x in (2.9, 7.7)]; P(o, "oficinas_g", tipo="muro")
    # techo plano: tragaluces, equipos de aire y juntas
    zona("n1_techo"); t = Malla(); rect(t, .4, Y0 + .4, X1 - .4, Y1 - .4, H, "techo")
    for i in range(6):
        for j in range(3): x, y = 8 + 11.2 * i, Y0 + 9 + 14 * j; t.caja(x - .9, y - 2.4, H, x + .9, y + 2.4, H + .35, "fascia"); t.caja(x - .72, y - 2.2, H + .35, x + .72, y + 2.2, H + .40, "tragaluz")
    for x, y in ((3.8, Y0 + 5), (3.8, Y1 - 6), (68.2, Y0 + 5), (68.2, Y1 - 6), (36, Y1 - 5), (36, Y0 + 4.4)): t.caja(x - 1.7, y - 1.3, H, x + 1.7, y + 1.3, H + .25, "gris_m"); t.caja(x - 1.55, y - 1.15, H + .25, x + 1.55, y + 1.15, H + 1.75, "lamina"); [t.cil((x + s, y, H + 1.75), (x + s, y, H + 1.83), .58, "grafito", 18) for s in (-.75, .75)]
    for j in range(1, 4): hilo((.5, Y0 + 2 + 11 * j, H + .01), (X1 - .5, Y0 + 2 + 11 * j, H + .01), "junta")
    pon(t, "techo_g", "n1_techo", tipo="techo"); almacen()
def almacen():
    zona("n1_interior"); r = random.Random(11); m = Malla(); y0, n, b, a = 22.0, 11, 3.05, 1.2
    for x in (7, 15.5, 24, 32.5, 41, 49.5):
        for k in range(n + 1):
            y = y0 + b * k; [hilo((x + s, y, 0), (x + s, y, 9.0), "linea") for s in (-a, a)]; hilo((x - a, y, 9.0), (x + a, y, 9.0), "fina")
        for z in (2.0, 4.1, 6.2): [hilo((x + s, y0, z), (x + s, y0 + b * n, z), "linea") for s in (-a, a)]
        for k in range(n):
            for z in (.12, 2.12, 4.22, 6.32):
                if r.random() > .12: m.caja(x - a + .12, y0 + b * k + .22, z, x + a - .12, y0 + b * (k + 1) - .22, z + r.choice((1.55, 1.55, 1.2)), "bulto_azul" if r.random() < .22 else "bulto_bla")
    for i, x in enumerate((56.5, 60.5, 64.5, 68.5)):
        for k in range(12):
            if r.random() > .16: y = 21 + 2.9 * k; m.caja(x - .95, y, .12, x + .95, y + 1.9, .12 + r.choice((1.3, 1.3, 2.5)), "bulto_azul" if (i + k) % 5 == 0 else "bulto_bla")
    pon(m, "mercancia", "n1_interior", tipo="tarima")
    for x in (12, 24, 36, 48, 60): [hilo((x, y, 0), (x, y, H), "columna") for y in (Y0 + 5.5, Y0 + 40)]
def caseta():
    """Caseta del portón: control con ventanillas, remate azul con el logo y cubierta sobre los dos carriles"""
    zona("caseta"); a = Malla(); x0, x1, y0, y1 = 2.6, 10.8, -36.4, -32.0; z = .1
    a.caja(x0 - .6, y0 - .5, 0, x1 + .6, y1 + .5, z + .1, "concreto"); a.caja(x0, y0, z, x1, y1, 1.1, "concreto"); a.caja(x0 + .05, y0 + .05, 1.1, x1 - .05, y1 - .05, 2.9, "vidrio"); a.caja(x0 - .5, y0 - .5, 2.9, x1 + .5, y1 + .5, 4.6, "azul_i"); a.caja(x0 - .55, y0 - .55, 4.6, x1 + .55, y1 + .55, 4.8, "fascia"); a.caja(x1 - 2.6, y0 + 1.4, 4.8, x1 - 1, y0 + 2.9, 5.6, "galva")
    w = 4.2; h = w * 132 / 372; cx = (x0 + x1) / 2; lg = Malla(); lg.cara([(cx - w / 2, y0 - .52, 3.0), (cx + w / 2, y0 - .52, 3.0), (cx + w / 2, y0 - .52, 3.0 + h), (cx - w / 2, y0 - .52, 3.0 + h)], "logo_b", uv=[(0, 0), (1, 0), (1, 1), (0, 1)]); pon(lg, "logo_c", "caseta", tipo="logo"); a.caja(x1 - .02, -34.8, .1, x1 + .03, -33.7, 2.6, "grafito")
    for i in range(7): x = x0 + (x1 - x0) * i / 6; hilo((x, y0, 1.1), (x, y0, 2.9), "clara")
    for i in range(5): y = y0 + (y1 - y0) * i / 4; hilo((x0, y, 1.1), (x0, y, 2.9), "clara")
    a.caja(28.6, -36.6, 0, 29.4, -35.8, 1.2, "grafito"); a.caja(12.2, -36.6, 0, 13.0, -35.8, 1.2, "grafito"); [a.cil((x, y, 0), (x, y, 1.1), .1, "acero_ama", 12) for x in (12.6, 29.0) for y in (-38.4, -34.4)]; pon(a, "caseta", "caseta", tipo="caseta"); parque.PLUMAS[:] = [(12.6, -36.2, 0, 7.6), (29.0, -36.2, PI, 7.6)]
    pon(pz.persona(ropa="camisa_a", cabeza="pelo", pose=2), "persona", "sitio", T(11.6, -34.0, .1, -1.2), tipo="gente")
def obra():
    """La misma nave en obra: marcos de acero, contraventeos, cubierta y muros a medias, y la grúa"""
    zona("ob_estructura"); P = lambda m, n, t, **k: pon(m, n, "ob_estructura", tipo=t); ys = [Y0 + (Y1 - Y0) * j / 4 for j in range(5)]
    for i in range(7):
        x = 12.0 * i
        for y in ys: m = Malla(); m.viga((x, y, 0), (x, y, H), .38, .38, "acero"); P(m, "columna", "columna")
        for y, v in zip(ys, ys[1:]):
            m = Malla(); m.viga((x, y, H), (x, v, H), .2, .2, "acero"); m.viga((x, y, H - 1.5), (x, v, H - 1.5), .2, .2, "acero")
            for k in range(6): a, b = y + (v - y) * k / 6, y + (v - y) * (k + 1) / 6; m.viga((x, a, H - 1.5), (x, (a + b) / 2, H), .1, .1, "acero"); m.viga((x, (a + b) / 2, H), (x, b, H - 1.5), .1, .1, "acero")
            P(m, "armadura", "armadura")
    for i in range(6):
        if i < 5 or COMPLETA:
            for k in range(17): y = Y0 + (Y1 - Y0) * k / 16; m = Malla(); m.viga((12 * i, y, H + .2), (12 * i + 12, y, H + .2), .14, .14, "acero"); P(m, "larguero", "larguero")
        for y in (ys[0], ys[-1]): m = Malla(); m.viga((12 * i, y, 5.2), (12 * i + 12, y, 5.2), .2, .2, "acero"); P(m, "trabe", "trabe")
    for y, v in ((ys[1], ys[2]), (ys[3], ys[4])): m = Malla(); m.viga((0, y, 0), (0, v, H), .1, .1, "acero"); m.viga((0, v, 0), (0, y, H), .1, .1, "acero"); P(m, "tirante", "tirante")
    zona("ob_sitio"); m = Malla(); rect(m, 0, ys[2], 24, Y1, H + .35, "techo"); m.caja(-.1, ys[3], 0, .2, Y1, H, "azul_i"); m.caja(0, Y1 - .3, 0, 48, Y1, H, "azul_i"); pon(m, "avance", "ob_sitio", tipo="techo")
    m = Malla(); rect(m, -.3, -2.3, 12, Y0, .03, "tierra"); pon(m, "excavado", "ob_sitio", tipo="suelo"); m = Malla(); m.caja(12, Y0, -1.2, X1, Y0 + .3, 0, "concreto_osc"); [m.caja(30 + .03 * i, 30 + .02 * i, .06 + .06 * i, 40, 32.4, .11 + .06 * i, "lamina") for i in range(12)]; [m.caja(52 + .7 * i, 34, .05, 52.4 + .7 * i, 44, .5, "acero") for i in range(6)]; [m.caja(16 + 1.5 * i, 22, .05, 17.2 + 1.5 * i, 23.2, 1.1, "ladrillo") for i in range(5)]; pon(m, "materiales", "ob_sitio", tipo="mob")
    pon(pz.montacargas(), "maquinaria", "ob_sitio", T(45, 27, .03, .8), tipo="maquina"); pon(pz.excavadora(), "maquinaria", "ob_sitio", T(3.0, 6.0, .03, -1.0), tipo="maquina")
    for x, y, g, k in ((20, 20, 0, 0), (38, 27, 1, 1), (47, 22, 2, 2), (28, 37, 3, 0), (60, 30, 4, 1), (8, 24, 5, 2), (3, -5, 2, 0)): pon(pz.persona(ropa="chaleco" if k else "chaleco2", cabeza="casco", pose=k), "persona", "ob_sitio", T(x, y, .05, g), tipo="gente")
    m = Malla(); B = T(78.0, 6, 0, PI / 2); m.caja(-6.2, -1.3, .9, 6.2, 1.3, 1.7, "acero_azul"); [m.cil((x, s * 1.35, .55), (x, s * .85, .55), .55, "hule", 16) for x in (-5, -3.4, -1.8, 2.2, 3.8, 5.2) for s in (-1, 1)]; m.caja(4.4, -1.25, 1.7, 6.3, 0, 2.9, "vidrio"); m.caja(-3.4, -1.2, 1.7, .8, 1.2, 3.1, "acero_ama"); pon(m, "grua", "ob_sitio", B, tipo="maquina")
    a, p = Vector((78, 8, 2.8)), Vector((58, 30, 33)); d = p - a; m = Malla(); [m.viga(a + d * t0, a + d * t1, w, w * 1.15, "acero_azul") for t0, t1, w in ((0, .45, .95), (.40, .74, .74), (.70, 1.0, .56))]; pon(m, "pluma_grua", "ob_sitio", tipo="maquina"); parque.GRUA.append((tuple(p), (p.x, p.y, 18.5)))
def coches():
    zona("lote1"); e.pon = parque._pon; c = "n1_camiones"; e.camion_en(1, 0, "cab_bla", "logo", "cab_azul", c); e.camion_en(3, 0, "cab_tinta", None, "cab_tinta", c); e.camion_en(4, 0, "cab_azul", "logo", "cab_azul", c)
    for i, (mk, fr) in enumerate((("logo", "cab_azul"), (None, "cab_bla"))): pon(pz.caja_seca(mk, fr), "caja", "camiones", T(75.2 + 4.0 * i, -33.4, 0, 0), tipo="camion")
def todo(con=()):
    zona("entorno"); suelo(); zona("lote1"); lote(); nave(); caseta(); zona("entorno"); verde(); coches()
    if "terminada" in con: obra()
