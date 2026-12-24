// El hilo aparte: abre las imágenes y reparte las partículas sin detener la página. tools/build-historia.mjs lo mete dentro del mismo archivo (historia/carga.js)
import { haz, lleva } from "./imagen.js";
self.onmessage = async ({ data: m }) => { try { const r = await haz(m); postMessage({ id: m.id, r }, lleva(r)); } catch (e) { postMessage({ id: m.id, mal: String((e && e.message) || e) }); } };
