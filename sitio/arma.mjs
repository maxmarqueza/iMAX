// Arma el sitio: junta cada página de sitio/ con el menú, el pie y la cabecera comunes.   node sitio/arma.mjs            → vista previa en /nuevo/ (sin buscadores)
//   node sitio/arma.mjs /naves/ /        → solo esas páginas (las de sus subcarpetas también; «/» es solo el inicio)
//   node sitio/arma.mjs --final          → en la raíz (solo el coordinador, cuando Max diga que se publica)
// Una página es un index.html con su ficha arriba, entre <!--{ y }-->. Lo que entiende: href="~/naves/" (liga a otra página) · {{lamina ruta alt="…"}}…{{/lamina}} · {{incluye archivo.html}} (trae solos el .css y el .js que se llamen igual; con «incluye?» no se queja si aún no existe) · punto="x,y,z" en notas dentro de una lámina
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync, renameSync } from "node:fs"; import path from "node:path"; import { createHash } from "node:crypto";
const S = path.dirname(new URL(import.meta.url).pathname), R = path.dirname(S), FINAL = process.argv.includes("--final"), SOLO = process.argv.slice(2).filter((a) => a.startsWith("/")), BASE = FINAL ? "" : "/nuevo", SAL = FINAL ? R : path.join(R, "nuevo"), DOM = "https://grupoimax.mx", MAPA = JSON.parse(readFileSync(path.join(S, "mapa.json"), "utf8")), malas = [], lee = (f) => readFileSync(f, "utf8"), esc = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const huella = {}, ver = (u) => { const f = path.join(R, u.split("?")[0]); if (huella[u]) return huella[u]; if (!existsSync(f)) { malas.push(`No existe ${u}`); return u; } return (huella[u] = u.split("?")[0] + "?v=" + createHash("md5").update(readFileSync(f)).digest("hex").slice(0, 8)); };
const nombre = Object.fromEntries([...Object.entries(MAPA.nombres), ...MAPA.menu.flatMap((m) => [[m.ruta, m.titulo], ...(m.sub || []).map((s) => [s.ruta, s.titulo])])]), liga = (r) => BASE + r, C = MAPA.contacto, FUERA = FINAL ? MAPA.pendientes || [] : [], WA = `https://wa.me/${C.whatsapp}`;
const attrs = (t) => { const o = {}; for (const m of t.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) o[m[1]] = m[2] ?? ""; return o; };

function lamina(que, a, dentro, ctx) {
  const r = `/sitio/${que}`, f = path.join(S, que), J = existsSync(f + ".json") ? JSON.parse(lee(f + ".json")) : null, M = existsSync(f + "-m.json") ? JSON.parse(lee(f + "-m.json")) : null; if (!J) { malas.push(`Falta hornear ${que}`); return ""; } const tarde = ctx.inicio, src = tarde ? "data-src" : "src", set = tarde ? "data-srcset" : "srcset", prim = !tarde && !ctx.n++, pos = (K, p) => [K.A[0] * p[0] + K.A[1] * p[1] + K.A[2] * p[2] + K.A[3], K.A[4] * p[0] + K.A[5] * p[1] + K.A[6] * p[2] + K.A[7]], pc = (v, t) => ((v / t) * 100).toFixed(2) + "%";
  const cuerpo = (dentro || "").replace(/(<[a-z]+)([^>]*?)\spunto="([^"]+)"([^>]*>)/g, (_, t, x, p, y) => { const q = p.split(",").map(Number), [u, v] = pos(J, q), [n, m] = M ? pos(M, q) : [0, 0], est = `--x:${pc(u, J.w)};--y:${pc(v, J.h)}${M ? `;--xm:${pc(n, M.w)};--ym:${pc(m, M.h)}` : ""}`, todo = x + y; return /style="/.test(todo) ? (t + x + y).replace(/style="/, `style="${est};`) : `${t}${x} style="${est}"${y}`; });
  if (a.alt === undefined) malas.push(`La lámina ${que} no tiene alt`); const vida = existsSync(f + ".vida.js") && a.quieta === undefined ? ` data-vida="${ver(r + ".vida.js").split("=")[1]}"` : "";
  return `<figure class="lamina${a.clase ? " " + a.clase : ""}" data-orden="${a.orden || "alto"}"${a.espera ? ` data-espera="${a.espera}"` : ""}${a.dura ? ` data-dura="${a.dura}"` : ""}${vida} style="--r:${J.w}/${J.h}${M ? `;--rm:${M.w}/${M.h}` : ""}"><picture>${M ? `<source media="(max-width: 860px)" ${set}="${ver(r + "-m.webp")}" width="${M.w}" height="${M.h}">` : ""}<img ${src}="${ver(r + ".webp")}" width="${J.w}" height="${J.h}" alt="${esc(a.alt || "")}" decoding="async"${tarde ? "" : prim ? ' fetchpriority="high"' : ' loading="lazy"'}></picture>${cuerpo}${a.etiqueta === undefined ? "" : `<figcaption class="ilustra">${a.etiqueta || "Imagen ilustrativa"}</figcaption>`}</figure>`;
}
const arma = (t, ctx, dir) => { t = t.replace(/\{\{incluye(\?)?\s+([^}\s]+)\s*\}\}/g, (_, puede, f) => { const p = f.startsWith("/") ? path.join(R, f) : path.join(dir, f); if (!existsSync(p)) { puede ? ctx.falta.push(f) : malas.push(`No existe ${f}`); return ""; } for (const [e, l] of [[".css", ctx.css], [".js", ctx.js]]) { const o = p.replace(/\.html$/, e); if (existsSync(o)) l.push("/" + path.relative(R, o)); } return arma(lee(p).replace(/^\s*<!--\{[\s\S]*?\}-->/, ""), ctx, path.dirname(p)); });
  t = t.replace(/\{\{lamina\s+([\w./-]+)([^}]*)\}\}(?:((?:(?!\{\{lamina)[\s\S])*?)\{\{\/lamina\}\})?/g, (_, q, a, d) => lamina(q, attrs(a), d, ctx)); return t; };
// «pendientes» en mapa.json: páginas que se ven en la vista previa pero todavía no se publican; al publicar se quitan también sus ligas
const sinPendientes = (t) => FUERA.reduce((s, r) => s.replace(new RegExp(`\\s*<a\\b[^>]*href="~${r}[^"]*"[^>]*>[\\s\\S]*?</a>`, "g"), ""), t);
const cierra = (t) => sinPendientes(t).replace(/href="~(\/[^"]*)"/g, (_, r) => { const p = r.split(/[?#]/)[0]; if (p !== "/" && !nombre[p] && !/\.\w+$/.test(p)) malas.push(`Liga a una página que no está en el mapa: ${p}`); return `href="${BASE}${r}"`; }).replace(/((?:src|href|poster|data-src|content)=")(\/(?:sitio|img|media|historia)\/[^"?#]+)(")/g, (_, a, u, b) => a + ver(u) + b).replace(/((?:srcset|data-srcset)=")([^"]+)(")/g, (_, a, l, b) => l.includes("data:") ? a + l + b : a + l.split(",").map((p) => p.trim().replace(/^(\/(?:sitio|img|media)\/[^\s?]+)(?=\s|$)/, (u) => ver(u))).join(", ") + b);

// los módulos que un archivo importa van con su versión, para que nadie se quede con uno viejo
const modulos = (l) => { const o = {}, va = (u) => { const f = path.join(R, u); if (!existsSync(f)) return; for (const m of lee(f).matchAll(/(?:from|import)\s*\(?\s*"(\.{1,2}\/[^"?]+\.js)"/g)) { const v = "/" + path.relative(R, path.resolve(path.dirname(f), m[1])); if (!o[v]) { o[v] = ver(v); va(v); } } }; l.forEach(va); return o; };
const aqui = (r, ruta) => (r === ruta ? ' aria-current="page"' : ""), rama = (m, ruta) => ruta === m.ruta || (m.sub || []).some((s) => s.ruta === ruta) || (ruta.startsWith(m.ruta) && m.ruta !== "/");
const menu = (ruta, inicio) => `<header class="top${inicio ? " sobre-azul" : ""}" id="top">
  <div class="top__bar">
    <a class="brand" href="${liga("/")}"><img src="/img/simbolo.svg" width="606" height="700" alt="IMAX, inicio">${inicio ? '<img class="brand__blanco" src="/img/simbolo-blanco.svg" width="606" height="700" alt="">' : ""}</a>
    <nav class="nav" aria-label="Principal">${MAPA.menu.map((m) => (m.sub ? `<button class="nav__link nav__abre${rama(m, ruta) ? " es-aqui" : ""}" type="button" aria-expanded="false" aria-controls="m-${m.id}">${m.titulo}</button>` : `<a class="nav__link${rama(m, ruta) ? " es-aqui" : ""}" href="${liga(m.ruta)}"${aqui(m.ruta, ruta)}>${m.titulo}</a>`)).join("")}</nav>
    <a class="top__cta" href="${liga(MAPA.accion.ruta)}"><span>${MAPA.accion.titulo}</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="panel" aria-label="Abrir menú"><span></span><span></span></button>
  </div>
  <div class="panel" id="panel" hidden>${MAPA.menu.map((m) => { const d = path.join(S, m.id, "laminas/menu.webp"); return `
    <div class="panel__grupo${m.sub ? "" : " panel__grupo--solo"}" id="m-${m.id}"><div class="panel__cab"><p class="panel__tit">${m.sub ? m.titulo : `<a href="${liga(m.ruta)}"${aqui(m.ruta, ruta)}>${m.titulo}</a>`}</p>${m.lema ? `<p class="panel__lema">${m.lema}</p>` : ""}</div>${m.sub ? `<ul class="panel__lista">${m.sub.map((s) => `<li><a href="${liga(s.ruta)}"${aqui(s.ruta, ruta)}><strong>${s.titulo}</strong><span>${s.texto}</span></a></li>`).join("")}</ul>` : ""}${m.sub && existsSync(d) ? `<img class="panel__dibujo" data-src="${ver(`/sitio/${m.id}/laminas/menu.webp`)}" width="420" height="280" alt="">` : ""}</div>`; }).join("")}
    <div class="panel__pie"><a class="boton" href="${liga(MAPA.accion.ruta)}">${MAPA.accion.titulo}</a><a class="boton boton--linea" href="${WA}" target="_blank" rel="noopener">WhatsApp ${C.whatsappTexto}</a></div>
  </div>
</header>`;
const pie = (ruta, ctx) => `<footer class="pie" data-escena>
  ${lamina("comun/pie/panorama", { alt: "", orden: "largo", clase: "pie__panorama" }, "", { ...ctx, n: 1 })}
  <div class="marco pie__marco">
    <div class="pie__marca"><a href="${liga("/")}"><img src="/img/simbolo.svg" width="606" height="700" alt="IMAX, inicio" loading="lazy"></a><p>Inmobiliaria, desarrolladora y constructora de naves y parques industriales.</p></div>
    <nav class="pie__mapa" aria-label="Mapa del sitio">${MAPA.pie.map((g) => `<div><p class="pie__tit">${g.titulo}</p><ul>${g.rutas.map((r) => `<li><a href="${liga(r)}"${aqui(r, ruta)}>${{ "/nosotros/": "Quiénes somos", "/construccion/": "A la medida" }[r] || nombre[r]}</a></li>`).join("")}</ul></div>`).join("")}</nav>
    <div class="pie__datos"><p class="pie__tit">Contacto</p><ul><li><a href="${WA}" target="_blank" rel="noopener">WhatsApp ${C.whatsappTexto}</a></li>${C.telefono ? `<li><a href="tel:${C.telefono.replace(/\s+/g, "")}">${C.telefono}</a></li>` : ""}${C.correo ? `<li><a href="mailto:${C.correo}">${C.correo}</a></li>` : ""}${C.domicilio ? `<li>${C.domicilio}</li>` : ""}</ul></div>
  </div>
  <div class="marco pie__fin"><p>© ${new Date().getFullYear()} ${C.razonSocial || "IMAX"}</p>${FUERA.includes("/privacidad/") ? "" : `<a href="${liga("/privacidad/")}"${aqui("/privacidad/", ruta)}>Aviso de privacidad</a>`}</div>
</footer>`;
const cierre = (c) => (c === false ? "" : `<section class="seccion cierre" data-escena data-corte="${c?.corte || "liso"}" aria-label="Cotizar"><div class="marco cierre__marco"><h2 class="t1" data-entra>${c?.titulo || "Cuéntanos qué nave necesitas."}</h2><div class="cierre__lado" data-entra><p class="entrada">${c?.texto || "Te decimos qué opción encaja con tu operación."}</p><p class="botones"><a class="boton" href="~${c?.liga || "/contacto/"}">Cotizar</a><a class="boton boton--linea" href="${WA}" target="_blank" rel="noopener">WhatsApp ${C.whatsappTexto}</a></p></div></div></section>`);
const migas = (ruta, f) => { const p = ruta.split("/").filter(Boolean); if (p.length < 1 || f.migas === false) return ["", []]; const l = [["/", "Inicio"]]; if (p.length > 1) l.push([`/${p[0]}/`, nombre[`/${p[0]}/`]]); l.push([ruta, f.corto || nombre[ruta] || f.titulo]); return [l.length > 2 ? `<nav class="migas marco" aria-label="Dónde estás"><ol>${l.slice(1).map(([r, n], i, a) => `<li>${i < a.length - 1 ? `<a href="${liga(r)}">${n}</a>` : `<span aria-current="page">${n}</span>`}</li>`).join("")}</ol></nav>` : "", l]; };

const FUENTES = "https://fonts.googleapis.com/css2?family=Geist:wght@100..600&display=swap", ORG = { "@context": "https://schema.org", "@type": "Organization", name: "IMAX", url: DOM + "/", logo: DOM + "/img/simbolo-512.png", description: "Inmobiliaria, desarrolladora y constructora de naves y parques industriales: renta, venta y construcción a la medida.", areaServed: "MX" };
function pagina(archivo) {
  const t0 = lee(archivo), m = t0.match(/^\s*<!--(\{[\s\S]*?\})-->/), dir = path.dirname(archivo), rel = path.relative(S, archivo); if (!m) return null; let f; try { f = JSON.parse(m[1]); } catch (e) { malas.push(`Ficha mal escrita en ${rel}: ${e.message}`); return null; } if (FINAL && (f.soloPrevia || FUERA.includes(f.ruta))) return null; const ruta = f.ruta, inicio = ruta === "/" || !!f.portada, ctx = { inicio, n: 0, css: [], js: [], falta: [] }, cuerpo = arma(t0.slice(m[0].length), ctx, dir), [mg, ml] = migas(ruta, f), propio = (e) => { const o = archivo.replace(/\.html$/, e); return existsSync(o) ? ["/" + path.relative(R, o)] : []; }, css = [...new Set(["/sitio/comun/base.css", ...(f.css || []), ...ctx.css, ...propio(".css")])], js = [...new Set(["/sitio/comun/base.js", ...(f.js || []), ...ctx.js, ...propio(".js")])], mapaJs = modulos(js), og = f.imagen || "/img/og-portada.jpg", lds = [...(inicio ? [ORG] : []), ...(ml.length ? [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: ml.map(([r, n], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: DOM + r })) }] : []), ...(f.ld || [])], extra = existsSync(path.join(dir, "cabeza.html")) && f.cabeza !== false ? lee(path.join(dir, "cabeza.html")) : "";
  for (const k of ["titulo", "descripcion", "ruta"]) if (!f[k]) malas.push(`A ${rel} le falta «${k}» en su ficha`);
  const html = `<!doctype html>
<html lang="es" class="sin-js"${f.atributos ? " " + f.atributos : ""}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(f.titulo)}</title>
  <meta name="description" content="${esc(f.descripcion || "")}">
  <meta name="theme-color" content="${f.tono || "#f0f3f4"}">${FINAL ? "" : '\n  <meta name="robots" content="noindex, nofollow">'}
  <meta property="og:type" content="website"><meta property="og:locale" content="es_MX"><meta property="og:site_name" content="IMAX">
  <meta property="og:title" content="${esc(f.titulo)}"><meta property="og:description" content="${esc(f.descripcion || "")}"><meta property="og:url" content="${DOM}${ruta}"><meta property="og:image" content="${DOM}${ver(og)}"><meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${DOM}${ruta}">
  <script type="importmap">${JSON.stringify({ imports: mapaJs })}</script>
  <script>document.documentElement.className = document.documentElement.className.replace("sin-js", "con-js");</script>
${extra}  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  ${inicio ? `<link rel="preload" as="style" href="${FUENTES}"><link rel="stylesheet" href="${FUENTES}" media="print" onload="this.media='all'" data-letra><noscript><link rel="stylesheet" href="${FUENTES}"></noscript>` : `<link rel="stylesheet" href="${FUENTES}" data-letra>`}
  <link rel="icon" type="image/png" sizes="32x32" href="/img/icono-32.png"><link rel="icon" type="image/svg+xml" href="/img/icono.svg"><link rel="apple-touch-icon" href="/img/icono-180.png">
${css.map((c) => `  <link rel="stylesheet" href="${c}">`).join("\n")}
${lds.map((l) => `  <script type="application/ld+json">${JSON.stringify(l)}</script>`).join("\n")}
</head>
<body${f.clase ? ` class="${f.clase}"` : ""} data-base="${BASE}">
<a class="salta" href="#contenido">Saltar al contenido</a>
${menu(ruta, inicio)}
<main id="contenido">
${mg}${cuerpo.trim()}
${cierre(f.cierre)}
</main>
${pie(ruta, ctx)}
${js.map((c) => `<script type="module" src="${c}"></script>`).join("\n")}
</body>
</html>
`, sale = path.join(SAL, f.archivo || path.join(ruta, "index.html")), listo = cierra(html); if (ctx.falta.length) console.log(`  (${ruta}: aún no están ${ctx.falta.join(", ")})`); if (existsSync(sale) && lee(sale) === listo) return ruta; mkdirSync(path.dirname(sale), { recursive: true }); writeFileSync(sale + ".tmp", listo); renameSync(sale + ".tmp", sale); return ruta;
}
const busca = (d) => readdirSync(d).flatMap((n) => { const p = path.join(d, n); return statSync(p).isDirectory() ? (["laminas"].includes(n) ? [] : busca(p)) : n === "index.html" ? [p] : []; }), quiere = (a) => { if (!SOLO.length) return true; const r = lee(a).match(/"ruta"\s*:\s*"([^"]+)"/)?.[1]; return SOLO.some((q) => (q === "/" ? r === "/" : r?.startsWith(q))); }, hechas = busca(S).filter(quiere).map((a) => { try { return pagina(a); } catch (e) { malas.push(`${path.relative(S, a)}: ${e.message}`); return null; } }).filter(Boolean), pedidas = Object.keys(nombre), faltan = SOLO.length ? [] : pedidas.filter((r) => !hechas.includes(r) && !FUERA.includes(r));
// para los buscadores: qué páginas hay (solo al publicar; las de «no existe» y las de vista previa no van)
if (FINAL && !SOLO.length) { const hoy = new Date().toISOString().slice(0, 10), van = hechas.filter((r) => r.endsWith("/") && r !== "/404/"); writeFileSync(path.join(R, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${van.map((r) => `  <url><loc>${DOM}${r}</loc><lastmod>${hoy}</lastmod></url>`).join("\n")}\n</urlset>\n`); writeFileSync(path.join(R, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${DOM}/sitemap.xml\n`); }
console.log(`${hechas.length} páginas en ${FINAL ? "la raíz" : "/nuevo/"}${faltan.length ? ` · faltan por hacer: ${faltan.join(" ")}` : ""}`); if (malas.length) console.log([...new Set(malas)].map((x) => "× " + x).join("\n"));
