// Junta el sitio en rediseno/publico/.  node arma.mjs [--mira] [--final]   (--mira lo vuelve a juntar con cada cambio; --final deja fuera los borradores)
// Página: rediseno/paginas/<ruta>/index.html, que empieza con un comentario con sus datos:
//   <!-- { "titulo": "…", "descripcion": "…", "piso": "cielo | papel", "clase": "…" } -->
// Para probar varios a la vez sin estorbarse, cada quien arma en su propia carpeta, que debe llamarse «publico»:  SALE=/otra/publico node arma.mjs  y  SALE=/otra/publico node sirve.mjs 4201
// Dentro se puede escribir:  {{incluye archivo.html}}  (relativo a la página)   {{icono nombre}}   {{componente nombre {"dato":"…"}}}
// Si existen, index.css e index.js de esa carpeta se juntan solos. Lo compartido se importa desde comun/ y no se duplica.
import { build } from "esbuild";
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import crypto from "node:crypto"; import { execFileSync } from "node:child_process";
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), sal = process.env.SALE ? path.resolve(process.env.SALE) : path.join(raiz, "publico"), lee = f => fs.readFileSync(f, "utf8"), hay = f => fs.existsSync(f);
if (path.basename(sal) !== "publico") { console.error("la carpeta de salida debe llamarse «publico», porque se borra y se vuelve a hacer:", sal); process.exit(1); }
const mapa = () => JSON.parse(lee(path.join(raiz, "comun/mapa.json")));
const paginas = (d = path.join(raiz, "paginas"), r = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) paginas(f, r); else if (e.name === "index.html") r.push(path.dirname(f)); } return r; };
const rutaDe = d => { const r = path.relative(path.join(raiz, "paginas"), d).split(path.sep).join("/"); return r === "inicio" ? "/" : r === "404" ? "/404.html" : `/${r}/`; };
const limpio = s => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const iconos = {}; const icono = n => iconos[n] ??= hay(path.join(raiz, `comun/iconos/${n}.svg`)) ? lee(path.join(raiz, `comun/iconos/${n}.svg`)).trim() : (console.warn("falta el ícono", n), "");
function rellena(t, dir, datos) {
  for (let i = 0; i < 8 && /\{\{(incluye|componente)/.test(t); i++) {
    t = t.replace(/\{\{incluye\?? ([^\s}]+)\}\}/g, (m, f) => { const p = path.join(dir, f); if (hay(p)) return rellena(lee(p), path.dirname(p), datos); if (!m.includes("incluye?")) console.warn("falta", path.relative(raiz, p)); return ""; });
    t = t.replace(/\{\{componente (\S+?)(?:\s+(\{[^{}]*\}))?\}\}/g, (m, n, j) => { const p = path.join(raiz, `comun/componentes/${n}.html`); return hay(p) ? rellena(lee(p), path.dirname(p), { ...datos, estilo: "claro", chico: "", contacto: "", asunto: "", fuera: "", ...(j ? JSON.parse(j) : {}) }) : (console.warn("falta el componente", n), ""); });
  }
  return t.replace(/\{\{icono (\S+?)\}\}/g, (m, n) => icono(n)).replace(/\{\{si (\w+)\}\}([\s\S]*?)\{\{fin\}\}/g, (m, k, b) => datos[k] ? b : "").replace(/\{\{(\w+)\}\}/g, (m, k) => k in datos ? limpio(datos[k]) : m).replace(/\{\{\{(\w+)\}\}\}/g, (m, k) => datos[k] ?? "");
}
const FINAL = process.argv.includes("--final");   // para publicar: sin borradores, visible para buscadores, con dirección oficial, imagen para compartir y mapa del sitio
const SITIO = mapa().sitio, EMPRESA = { "@type": "Organization", "@id": SITIO + "/#empresa", name: "IMAX", url: SITIO + "/" };
// en JPG de 1200×630: WhatsApp no siempre enseña las WebP. Primero la propia de la página (contacto.jpg, preguntas-glosario.jpg) y, si no hay, la de su foto principal
const compartir = d => { const f = n => `/recursos/compartir/${n}.jpg`, suya = f(d.ruta.split("/").filter(Boolean).join("-") || "inicio"), foto = f(d.imagen.replace("/recursos/", "").replace(/\.\w+$/, "").replace(/\//g, "-")), x = [suya, foto].find(x => hay(path.join(raiz, x))); if (!x) console.warn("falta la imagen para compartir", foto); else if (d.ruta !== "/" && /\/paisajes-inicio\.jpg$/.test(x)) console.log(`aviso: ${d.ruta} se comparte con la foto de Inicio; la suya iría en rediseno${suya}`); return x ?? f("paisajes-inicio"); };
// lo que leen los buscadores (schema.org): la empresa en Inicio; en las demás, dónde están, el servicio si lo es y sus preguntas si las trae en acordeón
const SERVICIOS = { "/naves/renta/": "Renta de naves industriales", "/naves/venta/": "Venta de naves industriales", "/construccion/": "Construcción de naves industriales a la medida", "/parques/": "Desarrollo de parques industriales" };
const nombres = M => ({ ...Object.fromEntries([...M.pie, ...M.menu].flatMap(g => g.ligas).filter(l => l.ruta).map(l => [l.ruta, l.titulo])), "/": "Inicio", "/naves/": "Naves industriales", "/industrias/": "Industrias", "/contacto/": "Contacto", "/privacidad/": "Aviso de privacidad" });
const llano = t => t.replace(/<\/(p|li|div|h\d)>|<br[^>]*>/g, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;|\u00a0/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
function esquema(M, d, h) {
  const g = [], url = SITIO + d.ruta, N = nombres(M);
  if (d.ruta === "/") g.push({ ...EMPRESA, logo: SITIO + "/recursos/compartir/icono-512.png", description: "Inmobiliaria, desarrolladora y constructora de naves y parques industriales: renta, venta y construcción a la medida.", areaServed: { "@type": "Country", name: "México" }, contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+52 33 1467 1188", areaServed: "MX", availableLanguage: "es" } }, { "@type": "WebSite", "@id": SITIO + "/#sitio", url: SITIO + "/", name: "IMAX", inLanguage: "es-MX", publisher: { "@id": EMPRESA["@id"] } });
  else { const p = d.ruta.split("/").filter(Boolean), camino = ["/", ...p.map((x, i) => `/${p.slice(0, i + 1).join("/")}/`)].filter(r => N[r]); if (camino.length > 1) g.push({ "@type": "BreadcrumbList", itemListElement: camino.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: N[r], item: SITIO + r })) }); }
  if (SERVICIOS[d.ruta]) g.push({ "@type": "Service", "@id": url + "#servicio", name: SERVICIOS[d.ruta], serviceType: SERVICIOS[d.ruta], description: d.descripcion, url, areaServed: { "@type": "Country", name: "México" }, provider: EMPRESA });
  const P = /"FAQPage"/.test(h) ? [] : [...h.matchAll(/<button class="ind-pregunta"[^>]*>\s*<span>([\s\S]*?)<\/span>[\s\S]*?<\/button>\s*<div class="ind-respuesta"[^>]*>\s*<div>([\s\S]*?)<\/div>\s*<\/div>/g)].map(m => ({ "@type": "Question", name: llano(m[1]), acceptedAnswer: { "@type": "Answer", text: llano(m[2]) } }));
  if (P.length) g.push({ "@type": "FAQPage", "@id": url + "#preguntas", inLanguage: "es-MX", mainEntity: P });
  return g.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>\n` : "";
}
const publica = (h, d, M) => { h = h.replace(/<!--(?!\[if)[\s\S]*?-->\n?/g, ""); return d.ruta === "/404.html" ? h : h.replace('<meta name="robots" content="noindex, nofollow">', `<link rel="canonical" href="${SITIO + d.ruta}">`).replace(/<meta property="og:image"[^>]*>/, `<meta property="og:site_name" content="IMAX">\n<meta property="og:url" content="${SITIO + d.ruta}">\n<meta property="og:image" content="${SITIO + compartir(d)}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">`).replace('<link rel="icon"', '<link rel="icon" href="/recursos/compartir/icono-32.png" type="image/png" sizes="32x32">\n<link rel="apple-touch-icon" href="/recursos/compartir/icono-180.png">\n<link rel="icon"').replace("</head>", () => esquema(M, d, h) + "</head>"); };
// direcciones que no son página (/industrias/): GitHub Pages no sabe desviar, así que va una hoja mínima que lleva a su lugar
const desvio = (r, a, M) => `<!doctype html>\n<html lang="es-MX">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${nombres(M)[r] ?? "IMAX"} | IMAX</title>\n<link rel="canonical" href="${SITIO + a.replace(/#.*/, "")}">\n<script>location.replace("${a}")</script>\n<meta http-equiv="refresh" content="0; url=${a}">\n<style>body { margin: 0; padding: 40px 20px; background: #0062d3; font: 18px/1.5 system-ui, sans-serif; } a { color: #f3f6fb; }</style>\n</head>\n<body><a href="${a}">Ver ${(nombres(M)[r] ?? "la página").toLowerCase()} en IMAX</a></body>\n</html>\n`;
// cuándo cambió cada página por última vez, según lo guardado en git
function fechas(L) { const F = {}, D = new Set(L); try { let f = ""; for (const l of execFileSync("git", ["-c", "core.quotepath=off", "log", "--format=:%cs", "--name-only", "--no-renames", "--relative", "--", "paginas"], { cwd: raiz, encoding: "utf8", maxBuffer: 1 << 27, stdio: ["ignore", "pipe", "ignore"] }).split("\n")) { if (l[0] === ":") f = l.slice(1); else if (l) { let d = path.dirname(path.join(raiz, l)); while (d.length > raiz.length && !D.has(d)) d = path.dirname(d); F[d] ??= f; } } } catch { /* sin git a la mano, va la fecha de hoy */ } return F; }
const corto = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 8);
const borrador = d => /^\s*<!--\s*\{[^}]*"borrador"\s*:\s*true/.test(lee(path.join(d, "index.html")));      // solo cuenta en el encabezado de la página
async function arma() {
  const t0 = Date.now(), M = mapa(), L = paginas().filter(d => !(FINAL && borrador(d))), privacidad = L.some(d => rutaDe(d) === "/privacidad/");   // el pie y los formularios enlazan el aviso de privacidad solo si la página sale
  if (FINAL && privacidad && /\[/.test(Object.values(M.empresa).join(""))) throw new Error("falta completar los datos de la empresa en comun/mapa.json: el aviso de privacidad no se publica con huecos");
  fs.rmSync(sal, { recursive: true, force: true }); fs.mkdirSync(sal, { recursive: true });
  // guiones: uno común y uno por página; lo compartido queda en un solo archivo
  const ent = { comun: path.join(raiz, "comun/guion/index.js") }, est = { comun: path.join(raiz, "comun/estilo/index.css") };
  // de cada página: su index.css / index.js y, si incluye pedazos (servicios.html), también servicios.css y servicios.js
  const tmp = process.env.SALE ? sal + ".entradas" : path.join(raiz, "herramientas/.entradas"); fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  for (const d of L) {
    const k = path.relative(path.join(raiz, "paginas"), d).split(path.sep).join("-"), ped = ["index", ...[...lee(path.join(d, "index.html")).matchAll(/\{\{incluye\?? ([\w-]+)\.html\}\}/g)].map(m => m[1])];
    for (const [x, o] of [["js", ent], ["css", est]]) { const f = ped.map(n => path.join(d, `${n}.${x}`)).filter(hay); if (f.length) { const e = path.join(tmp, `${k}.${x}`); fs.writeFileSync(e, f.map(a => x === "js" ? `import ${JSON.stringify(a)};` : `@import ${JSON.stringify(a)};`).join("\n")); o[k] = e; } }
  }
  const js = await build({ entryPoints: ent, bundle: true, splitting: true, format: "esm", minify: true, target: "es2022", outdir: path.join(sal, "g"), entryNames: "[name]-[hash]", chunkNames: "c-[hash]", metafile: true, loader: { ".glsl": "text" }, external: ["/recursos/*"], logLevel: "warning" });
  const css = await build({ entryPoints: est, bundle: true, minify: true, target: ["chrome120", "safari16.4", "firefox120"], outdir: path.join(sal, "e"), entryNames: "[name]-[hash]", metafile: true, external: ["/recursos/*"], logLevel: "warning" });
  const de = (r, base) => { const o = {}; for (const [f, v] of Object.entries(r.metafile.outputs)) if (v.entryPoint) { const n = Object.keys(base).find(k => path.resolve(v.entryPoint) === base[k]); if (n) o[n] = "/" + path.relative(sal, path.resolve(f)).split(path.sep).join("/"); } return o; };
  const J = de(js, ent), E = de(css, est), plantilla = lee(path.join(raiz, "comun/pagina.html")), previo = hay(path.join(raiz, "comun/guion/previo.js")) ? (await build({ entryPoints: [path.join(raiz, "comun/guion/previo.js")], bundle: true, minify: true, format: "iife", write: false, target: "es2020" })).outputFiles[0].text.trim() : "";
  const usados = new Set(), apunta = t => { for (const m of t.matchAll(/\/recursos\/[\w./@%-]+/g)) usados.add(decodeURIComponent(m[0])); };
  for (const d of L) {
    const s = lee(path.join(d, "index.html")), m = s.match(/^\s*<!--\s*(\{[\s\S]*?\})\s*-->/), dat = m ? JSON.parse(m[1]) : {}, ruta = rutaDe(d), k = path.relative(path.join(raiz, "paginas"), d).split(path.sep).join("-");
    const datos = { titulo: "IMAX", descripcion: "", piso: "papel", clase: "", imagen: "/recursos/paisajes/inicio.webp", nombre: k, whatsapp: wa(M, ruta), whatsappTexto: M.contacto.whatsappTexto, anio: new Date().getFullYear(), ...M.empresa, sitio: SITIO, privacidad, sinPrivacidad: !privacidad, ...dat, ruta };
    const cont = rellena(m ? s.slice(m[0].length) : s, d, datos);
    datos.colorBarra ??= datos.piso === "cielo" ? "#0065cc" : "#f3f4f6"; let h = plantilla.replace("{{{pestanas}}}", () => pestanas(M, ruta)).replace("{{{raices}}}", () => raices(M)).replace("{{{menus}}}", () => menus(M, ruta)).replace("{{{pie}}}", () => pie(M, ruta)).replace("{{{previo}}}", () => previo).replace("{{{estilos}}}", () => [E.comun, E[k]].filter(Boolean).map(x => `<link rel="stylesheet" href="${x}">`).join("")).replace("{{{guiones}}}", () => [J.comun, J[k]].filter(Boolean).map(x => `<script type="module" src="${x}"></script>`).join("")).replace("{{{contenido}}}", () => cont);
    h = rellena(h, path.join(raiz, "comun"), datos); if (FINAL) h = publica(h, datos, M); const f = ruta.endsWith(".html") ? path.join(sal, ruta) : path.join(sal, ruta, "index.html"); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, h); apunta(h);
    for (const x of h.matchAll(/\{\{[^}]*\}\}/g)) console.warn("sin resolver en", ruta, x[0]);
  }
  const rutas = new Set(L.map(rutaDe)); for (const [de, a] of Object.entries(M.desvios ?? {})) if (!rutas.has(de)) { fs.mkdirSync(path.join(sal, de), { recursive: true }); fs.writeFileSync(path.join(sal, de, "index.html"), desvio(de, a, M)); }
  for (const r of [js, css]) for (const f of Object.keys(r.metafile.outputs)) if (hay(path.resolve(f))) apunta(lee(path.resolve(f)));
  for (const u of [...usados]) if (/\/industrias\/[\w-]+\/heroe\.webp$/.test(u) && hay(path.join(raiz, u.replace(".webp", "-ch.webp")))) usados.add(u.replace(".webp", "-ch.webp"));   // en el celular, el paso entre páginas pide la versión ligera (comun/guion/paso.js)
  let peso = 0; const porLlegar = []; for (const u of usados) { const a = path.join(raiz, u), b = path.join(sal, u); if (!hay(a) || fs.statSync(a).isDirectory()) { if (!/\.\w+$/.test(u)) continue; const prov = !FINAL && /\.(webp|jpe?g|avif|png)$/.test(u) && path.join(raiz, "herramientas/provisional", /industrias|nosotros|etapas|proceso/.test(u) ? "industria.webp" : "paisaje.webp"); if (prov) { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(prov, b); porLlegar.push(u); } else console.warn("falta el recurso", u); continue; } fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); peso += fs.statSync(a).size; }
  if (porLlegar.length) console.log("con foto provisional, mientras llega la buena:", porLlegar.join(" "));   // una foto que aún no existe se ve como un paisaje de prueba
  if (FINAL) {
    const hoy = new Date().toISOString().slice(0, 10), F = fechas(L), R = L.filter(d => rutaDe(d) !== "/404.html").map(d => [rutaDe(d), F[d] ?? hoy]).sort();
    fs.writeFileSync(path.join(sal, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${R.map(([r, f]) => `  <url><loc>${SITIO + r}</loc><lastmod>${f}</lastmod></url>`).join("\n")}\n</urlset>\n`);
    fs.writeFileSync(path.join(sal, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITIO}/sitemap.xml\n`); fs.writeFileSync(path.join(sal, "CNAME"), new URL(SITIO).host + "\n"); fs.writeFileSync(path.join(sal, ".nojekyll"), "");
  }
  for (const x of ligas(M)) if (!rutas.has(x)) faltan.add(x);
  console.log(`listo: ${L.length} páginas, ${usados.size} recursos (${(peso / 1e6).toFixed(1)} MB) en ${Date.now() - t0} ms` + (faltan.size ? `\npor hacer: ${[...faltan].join(" ")}` : "")); faltan.clear();
}
const faltan = new Set(), ligas = M => [...M.menu.flatMap(g => g.ligas), ...M.pie.flatMap(g => g.ligas)].map(l => l.ruta).filter(r => r?.startsWith("/"));
// las ligas sueltas a WhatsApp llegan con un mensaje de la página donde se tocaron: el de la ruta más parecida (mapa.json)
const wa = (M, ruta) => { const m = Object.entries(M.contacto.mensajes ?? {}).filter(([r]) => ruta.startsWith(r)).sort((a, b) => b[0].length - a[0].length)[0]?.[1]; return M.contacto.whatsapp + (m ? "?text=" + encodeURIComponent(m) : ""); };
const liga = (l, ruta, M) => l.accion === "contacto" ? `<a href="/contacto/" data-contacto>${limpio(l.titulo)}</a>` : l.accion === "whatsapp" ? `<a href="${wa(M, ruta)}" target="_blank" rel="noopener">${limpio(l.titulo)}</a>` : `<a href="${l.ruta}"${l.ruta === ruta ? ' aria-current="page"' : ""}${/^https/.test(l.ruta) ? ' target="_blank" rel="noopener"' : ""}>${limpio(l.titulo)}</a>`;
const galon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h8"/><path d="M11 12h8"/></svg>';
const pestanas = (M, ruta) => M.menu.map(g => `<button class="pestana subraya${g.ligas.some(l => l.ruta === ruta) ? " aqui" : ""}" type="button" data-abre="${g.id}" aria-expanded="false" aria-controls="grupo-${g.id}">${limpio(g.titulo)}${galon}</button>`).join("");
const raices = M => M.menu.map((g, i) => `<li style="--i:${i}"><button class="panel-liga" type="button" data-abre="${g.id}"><span><span>${limpio(g.titulo)}</span></span></button></li>`).join("");
const menus = (M, ruta) => M.menu.map((g, i) => { return `<section class="panel-grupo" data-grupo="${g.id}" id="grupo-${g.id}" aria-label="${limpio(g.titulo)}"><button class="panel-atras" type="button"><span aria-hidden="true">←</span> ${limpio(g.titulo)}</button><ul>${g.ligas.map((l, j) => `<li style="--i:${j}"><a class="panel-liga" href="${l.ruta}"${l.ruta === ruta ? ' aria-current="page"' : ""}${l.escena ? ` data-escena="${l.escena}" data-foco="${l.foco || "center 75%"}"` : ""}><span><span>${limpio(l.titulo)}</span></span></a></li>`).join("")}</ul></section>`; }).join("");
const pie = (M, ruta) => M.pie.map(g => `<div><h2>${limpio(g.titulo)}</h2>${g.ligas.map(l => liga(l, ruta, M)).join("")}</div>`).join("");
await arma().catch(e => { console.error(e.message ?? e); if (!process.argv.includes("--mira")) process.exit(1); });
if (process.argv.includes("--mira")) { let q; console.log("mirando cambios…"); for (const d of ["comun", "paginas", "recursos"]) fs.watch(path.join(raiz, d), { recursive: true }, () => { clearTimeout(q); q = setTimeout(() => arma().catch(e => console.error(e.message ?? e)), 120); }); }
