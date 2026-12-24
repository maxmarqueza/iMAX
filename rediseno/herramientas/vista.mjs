// Saca una vista previa privada de una sola página, con todas sus rutas relativas, para abrirla fuera del dominio.
//   node vista.mjs <carpeta de salida> [ruta, por omisión /]        (antes hay que correr arma.mjs)
// Las ligas a otras páginas no llevan a ningún lado: enseñan un aviso corto. WhatsApp y la ventana de contacto sí funcionan.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const pub = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../publico"), [, , salida, ruta = "/"] = process.argv; if (!salida) { console.error("falta la carpeta de salida"); process.exit(1); }
const sal = path.resolve(salida); if (fs.existsSync(sal) && fs.readdirSync(sal).length && !fs.existsSync(path.join(sal, "index.html"))) { console.error("esa carpeta tiene otra cosa:", sal); process.exit(1); }
fs.rmSync(sal, { recursive: true, force: true }); fs.mkdirSync(sal, { recursive: true });
const hechos = new Set(); let peso = 0;
const REC = /\/(?:recursos|g|e)\/[\w./@%-]+\.\w+/g;
function pasa(u) {                                                         // copia un archivo y, si es guion o estilo, acomoda sus rutas y sigue lo que pide
  u = decodeURIComponent(u); if (hechos.has(u)) return; hechos.add(u); const a = path.join(pub, u), b = path.join(sal, u); if (!fs.existsSync(a)) return console.warn("falta", u); fs.mkdirSync(path.dirname(b), { recursive: true });
  if (/\.css$/.test(u)) { const t = fs.readFileSync(a, "utf8"); for (const m of t.matchAll(REC)) pasa(m[0]); fs.writeFileSync(b, t.replace(/url\((["']?)\//g, "url($1../")); }
  else if (/\.js$/.test(u)) { const t = fs.readFileSync(a, "utf8"); for (const m of t.matchAll(REC)) pasa(m[0]); for (const m of t.matchAll(/["']\.\/([\w-]+\.js)["']/g)) pasa(path.posix.join(path.posix.dirname(u), m[1])); fs.writeFileSync(b, t.replace(/(["'])\/(recursos\/[^"'`]*)\1/g, (m, q, r) => `(window.__base+${q}${r}${q})`).replace(/`\/recursos\//g, "`${window.__base}recursos/")); }
  else fs.copyFileSync(a, b); peso += fs.statSync(b).size;
}
let h = fs.readFileSync(path.join(pub, ruta, "index.html"), "utf8"); for (const m of h.matchAll(REC)) if (!/og:image/.test(h.slice(m.index - 60, m.index))) pasa(m[0]);
const AVISO = `<style>.aviso-vista{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 28px);z-index:200;translate:-50% 14px;padding:13px 20px;border-radius:14px;background:#f3f6fb;color:#0b1220;font:500 15px/1.3 var(--letra,sans-serif);box-shadow:0 10px 34px rgb(11 18 32/.22);opacity:0;pointer-events:none;transition:opacity .25s,translate .4s cubic-bezier(.2,.8,.2,1);width:max-content;max-width:calc(100vw - 32px);text-align:center;text-wrap:balance}.aviso-vista.ya{opacity:1;translate:-50% 0}</style>
<div class="aviso-vista" role="status"></div>
<script>{const a=document.querySelector(".aviso-vista");let t;addEventListener("click",e=>{const l=e.target.closest?.("a[data-otra]");if(!l)return;e.preventDefault();e.stopPropagation();a.textContent="Esa página todavía no está en esta vista previa.";a.classList.add("ya");clearTimeout(t);t=setTimeout(()=>a.classList.remove("ya"),2600)},true)}</script>`;
h = h.replace(/<meta property="og:[^>]*>\n?/g, "").replace(", viewport-fit=cover", "").replace(/<title>([^<]*)<\/title>/, (m, t) => `${m}\n<meta name="claude:search" content="Vista previa del rediseño de la página de inicio de IMAX, naves y parques industriales. La portada es un vuelo sobre lomas que avanza al bajar; debajo van servicios, pasos, industrias, obra real y guías. No es el sitio publicado.">`)
  .replace(/<head>/, `<head>\n<script>window.__base=new URL(".",document.baseURI).href</script>`)
  .replace(/(["'\s,(])\/((?:recursos|g|e)\/)/g, "$1$2")
  .replace(/<a ([^>]*?)href="(\/[^"]*)"([^>]*)>/g, (m, a, u, b) => /data-contacto/.test(m) ? `<a ${a}href="#contacto"${b}>` : u === ruta ? `<a ${a}href="#"${b}>` : `<a ${a}href="#otra" data-otra${b}>`)
  .replace("</body>", `${AVISO}\n</body>`);
fs.writeFileSync(path.join(sal, "index.html"), h); peso += Buffer.byteLength(h);
const quedan = [...h.matchAll(/(?:src|href|srcset|poster|data-[a-z-]+)="\/(?!\/)[^"]*"/g)].map(m => m[0]); if (quedan.length) console.warn("rutas sin acomodar:", [...new Set(quedan)].join(" "));
console.log(`vista previa de ${ruta}: ${hechos.size + 1} archivos, ${(peso / 1e6).toFixed(1)} MB en ${sal}`);
