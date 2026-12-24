// Lo que se manda por WhatsApp. Aquí se arma el texto; nada de esto sale del navegador hasta que la persona lo envía desde su WhatsApp.
export const NUMERO = "523314671188";
export const ASUNTOS = {
  renta: { nombre: "Rentar", resto: "una nave", frase: "Quiero rentar una nave." },
  venta: { nombre: "Comprar", resto: "una nave", frase: "Quiero comprar una nave." },
  construccion: { nombre: "Construir", resto: "a la medida", frase: "Quiero construir una nave a la medida." },
  parque: { nombre: "Parque", resto: "industrial", frase: "Me interesa un parque industrial." }
};
const IGUALES = { rentar: "renta", comprar: "venta", compra: "venta", construir: "construccion", medida: "construccion", parques: "parque", desarrollo: "parque" };
export const asunto = t => { const k = String(t ?? "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); return k in ASUNTOS ? k : IGUALES[k] ?? ""; };

const limpio = t => String(t ?? "").replace(/[ \t]+/g, " ").trim(), punto = t => /[.!?…]$/.test(t) ? t : t + ".", sinPunto = t => t.replace(/[.\s]+$/, "");
// «5000», «5,000 m2» y «5 000 mts» salen como «5,000 m²»; «de 3 a 5 mil» o «2 hectáreas» van tal cual
export function superficie(t) {
  t = sinPunto(limpio(t)); const n = t.match(/^(\d{1,3}(?:[ ,]\d{3})+|\d+)(\.\d+)?\s*(m2|m²|mts?\.?|mts?2|metros?(?: cuadrados?)?)?$/i);
  return n ? `${Number(n[1].replace(/[ ,]/g, "") + (n[2] ?? "")).toLocaleString("es-MX")} m²` : t;
}
export function texto(d) {
  const nombre = sinPunto(limpio(d.nombre)), empresa = sinPunto(limpio(d.empresa)), zona = limpio(d.zona), sup = superficie(d.superficie), a = ASUNTOS[asunto(d.asunto)], mas = String(d.mensaje ?? "").trim();
  const datos = [nombre && `Hola, soy ${nombre}${empresa ? `, de ${empresa}` : ""}.`, a?.frase, zona && punto(`Zona: ${zona}`), sup && punto(`Superficie aproximada: ${sup}`)].filter(Boolean).join("\n");
  return [datos, mas].filter(Boolean).join("\n\n");
}
export const liga = d => `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto(d))}`;
