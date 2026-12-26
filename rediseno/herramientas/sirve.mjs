// Servidor local con saltos de video y sin caché.  node sirve.mjs [puerto]
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const raiz = process.env.SALE ? path.resolve(process.env.SALE) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../publico"), puerto = +(process.argv[2] || 4180);
const T = { html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8", json: "application/json", svg: "image/svg+xml", webp: "image/webp", avif: "image/avif", png: "image/png", jpg: "image/jpeg", mp4: "video/mp4", webm: "video/webm", woff2: "font/woff2", bin: "application/octet-stream" };
http.createServer((q, r) => {
  let u = decodeURIComponent(new URL(q.url, "http://x").pathname), f = path.join(raiz, path.normalize(u)), c = 200; if (!f.startsWith(raiz)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { if (!u.endsWith("/")) { r.writeHead(301, { location: u + "/" }).end(); return; } f = path.join(f, "index.html"); }
  if (!fs.existsSync(f)) { f = path.join(raiz, "404.html"); c = 404; if (!fs.existsSync(f)) { r.writeHead(404).end("no está"); return; } }
  const n = fs.statSync(f).size, h = { "content-type": T[path.extname(f).slice(1)] ?? "application/octet-stream", "cache-control": "no-store", "accept-ranges": "bytes" }, m = /bytes=(\d*)-(\d*)/.exec(q.headers.range ?? "");
  if (m && c === 200) { const a = m[1] ? +m[1] : n - +m[2], b = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1; if (a > b || a >= n) { r.writeHead(416, { "content-range": `bytes */${n}` }).end(); return; } r.writeHead(206, { ...h, "content-range": `bytes ${a}-${b}/${n}`, "content-length": b - a + 1 }); fs.createReadStream(f, { start: a, end: b }).pipe(r); }
  else { r.writeHead(c, { ...h, "content-length": n }); q.method === "HEAD" ? r.end() : fs.createReadStream(f).pipe(r); }
}).listen(puerto, () => console.log(`http://localhost:${puerto}`));
