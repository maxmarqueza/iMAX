// Lo que se manda por WhatsApp: el mismo formato de líneas del formulario de siempre. Lo que no se contestó no aparece.
export const NUMERO = "523314671188", INTERES = { rentar: "Rentar una nave", comprar: "Comprar una nave", construir: "Construir una nave a la medida", parque: "Desarrollar un parque industrial", lote: "Un lote industrial" };
export const miles = (n) => Math.round(n).toLocaleString("es-MX");
// lee un número como lo escribe la gente: «5,000», «5000 m2», «5 mil», «2 ha». Devuelve NaN si no hay número
export function numero(t) { const s = String(t).toLowerCase().replace(/m2|m²/g, " "), m = s.match(/\d[\d,\s]*(?:\.\d+)?/); if (!m) return NaN; const n = parseFloat(m[0].replace(/[,\s]/g, "")); return /\bmil\b/.test(s) ? n * 1000 : /\b(ha|hect[aá]reas?)\b/.test(s) ? n * 10000 : /mill[oó]n/.test(s) ? n * 1e6 : n; }
// si solo escribió un número va con sus comas y su unidad; si escribió otra cosa («de 3 a 5 mil») va tal cual
const con = (t, u) => { t = t.trim().replace(/[.\s]+$/, ""); if (!t) return ""; return /^[\d,\s]+(\.\d+)?$/.test(t) ? `${numero(t).toLocaleString("es-MX")}${u}` : /m2|m²|mts?\b|metros|ha\b|hect|kva/i.test(t) ? t : t + u; };
const punto = (t) => (/[.!?]$/.test(t) ? t : t + ".");
export function lineas(d) {
  const v = (k) => String(d[k] ?? "").trim(), nave = !["parque", "lote"].includes(d.quiero), sup = con(v("superficie"), " m²");
  return [
    ["saludo", v("nombre") && `Hola, soy ${v("nombre").replace(/\.$/, "")}${v("empresa") ? ` de ${v("empresa").replace(/\.$/, "")}` : ""}.`],
    ["interes", d.quiero && `Me interesa: ${INTERES[d.quiero]}.`],
    ["superficie", sup && `Superficie aproximada: ${sup}.`],
    ["zona", v("zona") && punto(`Zona: ${v("zona")}`)],
    ["altura", nave && con(v("altura"), " m") && `Altura libre: ${con(v("altura"), " m")}.`],
    ["andenes", nave && v("andenes") && punto(`Andenes: ${v("andenes")}`)],
    ["oficinas", nave && v("oficinas") && `Oficinas: ${["sin oficinas", "1 nivel", "2 niveles"][+v("oficinas")]}.`],
    ["terreno", d.quiero === "parque" && v("terreno") && `Terreno: ${v("terreno")}.`],
    ["uso", d.quiero === "lote" && v("uso") && `Uso: ${{ nave: "construir una nave", patio: "patio" }[v("uso")]}.`],
    ["energia", con(v("energia"), " kVA") && `Energía: ${con(v("energia"), " kVA")}.`],
    ["fecha", v("fecha") && punto(`Fecha de ocupación: ${v("fecha")}`)],
    ["detalles", v("detalles")],
    ["telefono", v("telefono") && `Mi teléfono: ${v("telefono")}`],
  ].filter((l) => l[1]);
}
export const liga = (d) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(lineas(d).map((l) => l[1]).join("\n"))}`;
