// Saca la vista previa privada del sitio completo, con todas sus rutas relativas, para recorrerlo fuera del dominio.
//   node vista.mjs <carpeta de salida> [/ruta/ …]        (antes hay que correr arma.mjs; si se armó con SALE, va también aquí)
// Con rutas, lleva solo esas páginas («/» es Inicio) y las ligas a las demás van al sitio publicado.
// No lleva las páginas de muestra ni la 404. Se puede ir de una página a otra; WhatsApp y la ventana de contacto funcionan.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const pub = process.env.SALE ? path.resolve(process.env.SALE) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../publico"), [, , salida, ...solo] = process.argv; if (!salida) { console.error("falta la carpeta de salida"); process.exit(1); }
const sal = path.resolve(salida); if (fs.existsSync(sal) && fs.readdirSync(sal).length && !fs.existsSync(path.join(sal, "index.html"))) { console.error("esa carpeta tiene otra cosa:", sal); process.exit(1); }
fs.rmSync(sal, { recursive: true, force: true }); fs.mkdirSync(sal, { recursive: true });
const hechos = new Set(), DOMINIO = JSON.parse(fs.readFileSync(new URL("../comun/mapa.json", import.meta.url), "utf8")).sitio.replace(/\/$/, ""); let peso = 0;
const REC = /\/(?:recursos|g|e)\/[\w./@%-]+\.\w+/g, SITIO = "naves|construccion|parques|industrias|trabajos|nosotros|preguntas|contacto|privacidad";
function pasa(u) {                                                         // copia un archivo y, si es guion o estilo, acomoda sus rutas y sigue lo que pide
  u = decodeURIComponent(u); if (hechos.has(u)) return; hechos.add(u); const a = path.join(pub, u), b = path.join(sal, u); if (!fs.existsSync(a)) return console.warn("falta", u); fs.mkdirSync(path.dirname(b), { recursive: true });
  if (/\.css$/.test(u)) { const t = fs.readFileSync(a, "utf8"); for (const m of t.matchAll(REC)) pasa(m[0]); fs.writeFileSync(b, t.replace(/url\((["']?)\//g, "url($1../")); }
  else if (/\.js$/.test(u)) {
    const t = fs.readFileSync(a, "utf8"); for (const m of t.matchAll(REC)) pasa(m[0]); for (const m of t.matchAll(/["']\.\/([\w-]+\.js)["']/g)) pasa(path.posix.join(path.posix.dirname(u), m[1]));
    fs.writeFileSync(b, t.replace(/(["'])\/(recursos\/[^"'`]*)\1/g, (m, q, r) => `(window.__base+${q}${r}${q})`).replace(/`\/recursos\//g, "`${window.__base}recursos/").replace(new RegExp(`(["'])/((?:${SITIO})/[\\w/-]*)\\1`, "g"), (m, q, r) => `(window.__raiz+${q}${r}${q})`).replace(/(pathname,)"\/"/g, "$1window.__raiz"));
  }
  else fs.copyFileSync(a, b); peso += fs.statSync(b).size; if (/\/heroe\.webp$/.test(u) && fs.existsSync(a.replace(".webp", "-ch.webp"))) pasa(u.replace(".webp", "-ch.webp"));
}
const paginas = []; (function busca(d) { for (const x of fs.readdirSync(path.join(pub, d), { withFileTypes: true })) if (x.isDirectory() && !/^(recursos|g|e|muestra)$/.test(x.name)) busca(d + x.name + "/"); else if (x.name === "index.html" && (!solo.length || solo.includes(d)) && !/http-equiv="refresh"/.test(fs.readFileSync(path.join(pub, d, x.name), "utf8"))) paginas.push(d); })("/");   // las hojas que solo desvían no van
for (const ruta of paginas) {
  const sube = "../".repeat(ruta.split("/").length - 2); let h = fs.readFileSync(path.join(pub, ruta, "index.html"), "utf8").replace(/<meta property="og:[^>]*>\n?/g, "").replace(/<link rel="canonical"[^>]*>\n?/g, ""); for (const m of h.matchAll(REC)) pasa(m[0]);
  h = h.replace(", viewport-fit=cover", "").replace(/<head>/, `<head>\n<script>window.__base=new URL("${sube || "."}",document.baseURI).href;window.__raiz=new URL(window.__base).pathname</script>`)
    .replace(/(["'\s,(])\/((?:recursos|g|e)\/)/g, `$1${sube}$2`)
    .replace(new RegExp(`href="/((?:(?:${SITIO})/[\\w/-]*)?)(#[^"]*)?"`, "g"), (m, r, s) => paginas.includes("/" + r) ? `href="${sube}${r}index.html${s || ""}"` : `href="${DOMINIO}/${r}${s || ""}"`);
  if (ruta === "/") h = h.replace(/<title>([^<]*)<\/title>/, m => `${m}\n<meta name="claude:search" content="Vista previa privada del sitio de IMAX, naves y parques industriales. Se recorre como el sitio: al bajar, la portada arma una nave industrial y una carretera llega hasta ella; ${solo.length ? "las ligas a otras páginas van al sitio publicado" : "desde el menú se llega a servicios, industrias, trabajos, nosotros, proceso de obra, preguntas y contacto"}. No es el sitio publicado.">`);
  // la imagen que pasa de una página a otra se guarda con su dirección completa, porque cada página está en su carpeta
  h = h.replace("</body>", `<script>for(const n of ["escena","grande"])for(const e of document.querySelectorAll("[data-"+n+"]"))if(e.dataset[n].includes("/"))e.dataset[n]=new URL(e.dataset[n],document.baseURI).pathname</script>\n</body>`);
  const b = path.join(sal, ruta, "index.html"); fs.mkdirSync(path.dirname(b), { recursive: true }); fs.writeFileSync(b, h); peso += Buffer.byteLength(h);
  const quedan = [...h.matchAll(/(?:src|href|srcset|poster|content|data-[a-z-]+)="\/(?!\/)[^"]*"/g)].map(m => m[0]); if (quedan.length) console.warn(ruta, "rutas sin acomodar:", [...new Set(quedan)].join(" "));
}
console.log(`vista previa: ${paginas.length} páginas, ${hechos.size + paginas.length} archivos, ${(peso / 1e6).toFixed(1)} MB en ${sal}`);
