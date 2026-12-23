# Tonos del parque en partículas: cada material es un solo gris (cuánta luz regresa). El azul lo pone la página; aquí solo importa claro u oscuro.
import bpy
from base import MAT
import materiales
from materiales import N

TONO = dict(letra=.97, lamina=.90, techo=.90, acero=.86, acero_ama=.62, acero_azul=.10, acero_nar=.34, negro=.035, grafito=.09, galva=.55, fascia=.95, tragaluz=.42,
    cortina=.62, rojo=.13, verde_m=.16, gris_m=.30, cromo=.62, aluminio=.62, hule=.025, plastico=.035, concreto=.80, banqueta=.90, concreto_osc=.34, guarnicion=.95, patio=.86, asfalto=.40, pasto=.50, adoquin=.80, ladrillo=.26, ladrillo2=.36, piedra=.16,
    raya_ama=.95, raya_bla=.97, raya_azul=.18, raya_roja=.2, raya_verde=.3, auto_bla=.92, auto_neg=.03, auto_gri=.17, auto_pla=.55, auto_roj=.13, auto_azu=.08, auto_are=.42, auto_ver=.12,
    caja_t=.94, cab_azul=.07, cab_bla=.92, cab_tinta=.05, cab_roja=.14, faro=.9, calavera=.12, ambar=.4, carton=.45, cinta=.4, etiqueta=.9, emplaye=.70, bulto_azul=.08, bulto_bla=.85, bulto_ver=.16, bulto_nar=.3, bulto_neg=.05, bulto_ama=.62, madera=.42, deck=.25,
    corteza=.16, piel1=.38, piel2=.24, pelo=.02, mezclilla=.06, caqui=.42, camisa_b=.92, camisa_a=.14, camisa_g=.10, chaleco=.55, chaleco2=.72, casco=.94, casco_a=.75, reflejante=.95, zapato=.03, tela_g=.10, tela_a=.5, mesa=.75, muro_int=.80, alfombra=.30, tabla=.35, azul_i=.05,
    estudio=.97, contexto=.92, grava=.66, pulido=.74, huella=.86, tierra=.62, pantalla=.12, panel_osc=.045, agua=.10, malla_s=.45, tela_bandera=.12, vidrio_auto=.03)
HOJAS = dict(hoja1=.40, hoja2=.50, jacaranda=.62, agave=.42, zacate=.55, seto=.12, hoja_palma=.34)
# tinta propia de cada material (0 = blanco, 1 = lleno de partículas); encima se le suma la sombra que da la luz
TINTA = dict(letra=.0, lamina=.0, techo=.02, acero=.06, acero_ama=.22, acero_azul=.7, acero_nar=.4, negro=.88, grafito=.78, galva=.26, fascia=.0, tragaluz=.40, cortina=.20, rojo=.6, verde_m=.6, gris_m=.5, cromo=.3, aluminio=.25, hule=.9, plastico=.85, concreto=.02, banqueta=.0, concreto_osc=.50, guarnicion=.0, patio=.0, asfalto=.10,
    pasto=.075, adoquin=.09, ladrillo=.46, ladrillo2=.34, piedra=.95, raya_ama=.0, raya_bla=.0, raya_azul=.5, raya_roja=.5, raya_verde=.4, auto_bla=.0, auto_neg=.78, auto_gri=.34, auto_pla=.08, auto_roj=.40, auto_azu=.62, auto_are=.14, auto_ver=.42, caja_t=.0, cab_azul=.82, cab_bla=.0, cab_tinta=.88, cab_roja=.6, faro=.0, calavera=.6,
    ambar=.3, carton=.34, cinta=.3, etiqueta=.0, emplaye=.18, bulto_azul=.72, bulto_bla=.06, bulto_ver=.55, bulto_nar=.4, bulto_neg=.85, bulto_ama=.2, madera=.36, deck=.5, corteza=.62, piel1=.3, piel2=.5, pelo=.95, mezclilla=.85, caqui=.35, camisa_b=.0, camisa_a=.65, camisa_g=.75, chaleco=.3, chaleco2=.2, casco=.0, casco_a=.15,
    reflejante=.0, zapato=.95, tela_g=.75, tela_a=.3, mesa=.1, muro_int=.05, alfombra=.4, tabla=.4, azul_i=.95, estudio=.0, contexto=.0, grava=.12, pulido=.06, huella=.0, tierra=.09, pantalla=.7, panel_osc=.85, agua=.8, malla_s=.3, tela_bandera=.7, vidrio_auto=.92, vidrio=.86, vidrio_claro=.62, solar=.9,
    logo=.95, logo_b=.0, hoja1=.24, hoja2=.16, jacaranda=.08, agave=.1, zacate=.06, seto=.12, hoja_palma=.12)
METAL = {"cromo": .5, "aluminio": .3}

def liso(nombre, tono):
    m = MAT.get(nombre) or bpy.data.materials.new(nombre); MAT[nombre] = m; m.use_nodes = True; m.node_tree.nodes.clear(); n = N(m.node_tree); s = n.nodo("ShaderNodeOutputMaterial"); b = n.nodo("ShaderNodeBsdfPrincipled"); n.l.new(b.outputs[0], s.inputs[0])
    b.inputs["Roughness"].default_value = .7; b.inputs["Metallic"].default_value = METAL.get(nombre, 0); b.inputs["Specular IOR Level"].default_value = .15; b.inputs["Base Color"].default_value = (tono, tono, tono, 1); return m
def crear(logos):
    materiales.crear(logos)
    for k, t in TONO.items(): liso(k, t)
    liso("solar", .035)
    for k, t in HOJAS.items():
        if k not in MAT: MAT[k] = bpy.data.materials.new(k); MAT[k].use_nodes = True
        m = MAT[k]; m.node_tree.nodes.clear(); n = N(m.node_tree); s = n.nodo("ShaderNodeOutputMaterial"); d = n.nodo("ShaderNodeBsdfDiffuse"); q = n.nodo("ShaderNodeBsdfTranslucent"); x = n.nodo("ShaderNodeMixShader"); x.inputs[0].default_value = .30
        for z in (d, q): z.inputs[0].default_value = (t, t, t, 1)
        n.l.new(d.outputs[0], x.inputs[1]); n.l.new(q.outputs[0], x.inputs[2]); n.l.new(x.outputs[0], s.inputs[0])
    for k in ("logo", "logo_b"):                                              # logo en una sola tinta: oscuro sobre claro, claro sobre oscuro
        m = MAT[k]; b = m.node_tree.nodes["Principled BSDF"]; [m.node_tree.links.remove(l) for l in list(b.inputs["Base Color"].links) + list(b.inputs["Emission Color"].links)]; t = .03 if k == "logo" else .97; b.inputs["Base Color"].default_value = (t, t, t, 1); b.inputs["Emission Strength"].default_value = 0; b.inputs["Roughness"].default_value = .8
    m = liso("vidrio", .05); b = m.node_tree.nodes["Principled BSDF"] if "Principled BSDF" in m.node_tree.nodes else [q for q in m.node_tree.nodes if q.type == "BSDF_PRINCIPLED"][0]; b.inputs["Roughness"].default_value = .12; b.inputs["Specular IOR Level"].default_value = .6      # vidrio oscuro con reflejo
    for m in MAT.values():                                                    # de día: ninguna lámpara alumbra
        for q in m.node_tree.nodes:
            if q.type == "BSDF_PRINCIPLED": q.inputs["Emission Strength"].default_value = 0
    for i, k in enumerate(sorted(MAT)): MAT[k].pass_index = i + 1
    return {k: MAT[k].pass_index for k in MAT}
