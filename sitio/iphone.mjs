// Recorre páginas en el Safari de verdad del iPhone simulado y las fotografía de arriba a abajo, dos pantallas largas por foto.
// FOTOS=<carpeta> node sitio/iphone.mjs /naves/,/contacto/ [espera ms] [desde px]   (cinco o seis páginas por vuelta; con un simulador encendido y el servidor local en 4173)
// Chrome y el motor de Safari en la Mac no enseñan lo mismo: aquí salieron los títulos mal partidos y el dibujo de Cotizar en negro.
import http from "node:http"; import { execFile } from "node:child_process"; import { mkdirSync } from "node:fs";
const D = process.env.IPHONE || "booted", [rutas = "/", espera = "2600", y0 = "0"] = process.argv.slice(2), puerto = 4198, dir = (process.env.FOTOS || "/tmp/imax-iphone").replace(/\/$/, "") + "/"; mkdirSync(dir, { recursive: true });
const html = `<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%;background:#8b97ab;overflow:hidden}iframe{position:absolute;top:0;width:390px;border:0;transform-origin:0 0}</style><body><script>
const R=${JSON.stringify(rutas.split(","))},du=(ms)=>new Promise(s=>setTimeout(s,ms)),e=(innerWidth-4)/2/390,H=Math.floor(innerHeight/e);
(async()=>{let n=0;for(const r of R){document.querySelectorAll("iframe").forEach(f=>f.remove());const F=[0,1].map(i=>{const f=document.createElement("iframe");f.style.cssText="height:"+H+"px;left:"+i*(390*e+4)+"px;transform:scale("+e+")";f.src="/nuevo"+r;document.body.append(f);return f});await Promise.all(F.map(f=>new Promise(s=>{f.onload=s;setTimeout(s,6000)})));await du(700);
const paso=H-80;for(let y=${y0},k=0;;y+=paso*2,k++){const T=F[0].contentDocument.documentElement.scrollHeight;F.forEach((f,i)=>f.contentWindow.scrollTo({top:y+i*paso,behavior:"instant"}));await du(k?${espera}:${espera}+1200);await fetch("/_foto?n="+encodeURIComponent(r.replace(/\\W+/g,"_")+"-"+k)+"&t="+T+"&h="+H);if(y+paso*2+80>=T)break}}await fetch("/_fin")})()
</script>`;
http.createServer((q, s) => { const u = new URL(q.url, "http://x"); if (u.pathname === "/_h") { s.writeHead(200, { "content-type": "text/html" }); return s.end(html); }
  if (u.pathname === "/_foto") { const n = "iphone" + u.searchParams.get("n"); return execFile("xcrun", ["simctl", "io", D, "screenshot", "--type=png", dir + n + ".png"], () => { console.log(dir + n + ".png"); s.end("ok"); }); }
  if (u.pathname === "/_fin") { s.end("ok"); return setTimeout(() => process.exit(0), 200); }
  const r = http.request({ host: "localhost", port: 4173, path: q.url, method: q.method, headers: q.headers }, (o) => { s.writeHead(o.statusCode, o.headers); o.pipe(s); }); r.on("error", () => { s.writeHead(502); s.end(); }); q.pipe(r); }).listen(puerto, () => execFile("xcrun", ["simctl", "openurl", D, `http://localhost:${puerto}/_h?${Date.now()}`]));
setTimeout(() => { console.log("se acabó el tiempo"); process.exit(1); }, 170000);
