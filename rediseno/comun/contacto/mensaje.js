// Lo que se manda por WhatsApp. Aquí se arma el texto; nada de esto sale del navegador hasta que la persona lo envía desde su WhatsApp.
export const NUMERO = "523314671188";
export const ASUNTOS = {
  renta: { nombre: "Rentar", resto: "una nave", frase: "Quiero rentar una nave." },
  venta: { nombre: "Comprar", resto: "una nave", frase: "Quiero comprar una nave." },
  construccion: { nombre: "Construir", resto: "a la medida", frase: "Quiero construir una nave a la medida." },
  parque: { nombre: "Parque", resto: "industrial", frase: "Me interesa un parque industrial." },
  terreno: { nombre: "Tengo un terreno", resto: "", frase: "Tengo un terreno y quiero saber si sirve para industria." },
  otro: { nombre: "Otra cosa", resto: "", frase: "Les escribo desde su sitio web." }
};
// desde la página de una industria, el mensaje la dice: «Quiero rentar una nave para alimentos y bebidas.»
const INDUSTRIAS = { logistica: "logística y distribución", manufactura: "manufactura", almacenamiento: "almacenamiento", "comercio-electronico": "comercio electrónico", alimentos: "alimentos y bebidas", automotriz: "la industria automotriz" };
export const industria = ruta => INDUSTRIAS[ruta.match(/^\/industrias\/([^/]+)/)?.[1]] ?? "";
const IGUALES = { rentar: "renta", comprar: "venta", compra: "venta", construir: "construccion", medida: "construccion", parques: "parque", desarrollo: "parque", tierra: "terreno", otra: "otro", pregunta: "otro", duda: "otro" };
export const asunto = t => { const k = String(t ?? "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return k in ASUNTOS ? k : IGUALES[k] ?? ""; };

const limpio = t => String(t ?? "").replace(/[ \t]+/g, " ").trim(), punto = t => /[.!?…]$/.test(t) ? t : t + ".", sinPunto = t => t.replace(/[.\s]+$/, "");
// «5000», «5,000 m2» y «5 000 mts» salen como «5,000 m²»; «de 3 a 5 mil» o «2 hectáreas» van tal cual
export function superficie(t) {
  t = sinPunto(limpio(t)); const n = t.match(/^(\d{1,3}(?:[ ,]\d{3})+|\d+)(\.\d+)?\s*(m2|m²|mts?\.?|mts?2|metros?(?: cuadrados?)?)?$/i);
  return n ? `${Number(n[1].replace(/[ ,]/g, "") + (n[2] ?? "")).toLocaleString("es-MX")} m²` : t;
}
// Para las frases que ya traen «m²» escrito: «3 mil», «3.000» y «3,000 m2» son 3,000; «2 ha», 20,000. Lo que no se entiende con certeza («3 a 5 mil») va tal cual
export function metros(t) {
  t = sinPunto(limpio(t)).replace(/(\d|mil)\s*(?:m|m2|m²|mts?2?|metros?(?: cuadrados?)?)$/i, "$1"); const da = n => n.toLocaleString("es-MX", { maximumFractionDigits: 2 });
  let n = t.match(/^(\d{1,3}(?:[ ,.]\d{3})+|\d+)(\.\d{1,2})?$/); if (n) return da(+(n[1].replace(/\D/g, "") + (n[2] ?? "")));
  n = t.match(/^(\d+(?:[.,]\d{1,2})?)\s*(mil|ha|hect\S*)(?:\s+(\d{1,3}))?$/i); if (!n || (n[3] && !/mil/i.test(n[2]))) return t;
  return da(Math.round(n[1].replace(",", ".") * (/mil/i.test(n[2]) ? 1e3 : 1e4)) + +(n[3] ?? 0));
}
// En un terreno, «10» a secas pueden ser hectáreas: va como se escribió, sin ponerle «m²»
export function texto(d) {
  const nombre = sinPunto(limpio(d.nombre)), empresa = sinPunto(limpio(d.empresa)), zona = limpio(d.zona), a = ASUNTOS[asunto(d.asunto)], sup = a === ASUNTOS.terreno && /^\d{1,3}([.,]\d{1,2})?$/.test(limpio(d.superficie)) ? limpio(d.superficie) : superficie(d.superficie), mas = String(d.mensaje ?? "").trim();
  const datos = [nombre && `Hola, soy ${nombre}${empresa ? `, de ${empresa}` : ""}.`, d.industria && /nave/.test(a?.frase) ? `${sinPunto(a.frase)} para ${d.industria}.` : a?.frase, zona && punto(`${a === ASUNTOS.terreno ? "Dónde está" : "Zona"}: ${zona}`), sup && punto(`${a === ASUNTOS.terreno ? "Cuánto mide" : "Superficie aproximada"}: ${sup}`)].filter(Boolean).join("\n");
  return [datos, mas].filter(Boolean).join("\n\n");
}
export const liga = d => `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto(d))}`;
