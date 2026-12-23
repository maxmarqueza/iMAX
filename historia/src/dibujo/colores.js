// De qué color es cada pieza del dibujo. Se decide por el grupo, la clase y la tinta original de la cara (antes de aclararla)
import { NC, CL, GR } from "../reticula/modelo.js";
export const NOM = ["hoja", "muro", "franja", "techo", "blanco", "tragaluz", "vidrio", "oscuro", "cortina", "interior", "marino", "acero", "claro", "piso", "pano", "mueble", "llanta", "raya", "puerta", "madera", "cabina", "cristal"], ID = Object.fromEntries(NOM.map((n, i) => [n, i]));
export const deEscena = (c, k) => {
  const gr = c[k + 18], cl = c[k + 13], t = c[k + 12], vert = Math.abs(c[k + 5]) + Math.abs(c[k + 8]) > .01; if (cl === CL.vidrio) return ID.vidrio; if (gr === GR.movil) return deMovil(c, k);
  if (gr >= GR.piso && gr <= GR.calle) return cl === CL.solido || cl === CL.blanco ? ID.raya : ID.piso; if (gr === GR.muro) return t > .5 ? ID.oscuro : ID.claro;
  if (gr === GR.techo) return t > .8 ? ID.oscuro : t > .4 ? ID.tragaluz : vert || t > .02 ? ID.claro : ID.techo;
  if (gr === GR.oficina) return cl === CL.blanco ? ID.blanco : t >= .84 ? ID.marino : t >= .78 ? ID.mueble : t > .45 ? ID.marino : t === .16 ? ID.madera : t > .05 ? ID.interior : ID.claro;
  if (cl === CL.solido) return ID.pano; if (cl === CL.blanco) return ID.blanco; if (t > .94) return ID.oscuro; if (t > .87) return ID.oscuro; if (t > .82) return ID.puerta; if (t > .6) return ID.muro;
  return t === .04 ? ID.cortina : t === .05 ? (Math.abs(c[k + 3]) > 20 ? ID.franja : ID.acero) : t === .02 || t === 0 ? ID.blanco : ID.claro;
};
export const deMovil = (c, k) => { const t = c[k + 12], cl = c[k + 13]; return cl === CL.vidrio ? ID.vidrio : cl === CL.blanco ? ID.blanco : t === .06 || Math.abs(t - .048) < 1e-6 ? ID.cabina : t > .775 && t < .785 ? ID.cristal : t === .3 ? ID.cristal : t >= .86 ? ID.llanta : t >= .55 ? ID.marino : t >= .2 ? ID.acero : ID.claro; };
