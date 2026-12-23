// El hilo aparte que pinta la pantalla de entrada. La página le dice cuándo empezar, cuándo abrir y cómo va la obra
import { crearPantalla } from "./pantalla.js"; import { crearReloj } from "./reloj.js"; let R;
self.onmessage = ({ data: m }) => { if (m.lienzo) { try { R = crearReloj(crearPantalla(m.lienzo, m.tipo), (x) => postMessage(x)); } catch (e) { postMessage({ mal: String(e.message || e) }); return; } } R?.oye(m); };
