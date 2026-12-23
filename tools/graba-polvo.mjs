// «De polvo a nave»: graba el video en que cada etapa se deshace en polvo y ese polvo forma la siguiente, y saca los trazos de plano de las fotos. Sin créditos: todo se hace en la Mac.
// El maestro queda en scrollcraft/polvo-8k/ (pesa ~50 MB, no va a GitHub); de ahí salen los del sitio con ffmpeg: ancho scale=1920 crf 29 maxrate 7M; alto scale=864 crf 30 maxrate 3200k; -g 24 +faststart.
// Uso: node tools/graba-polvo.mjs ancho|alto|trazos [segundo]   (con segundo: solo guarda ese cuadro en SALIDA, para revisar)
import { chromium } from "playwright-core"; import { spawn } from "node:child_process"; import fs from "node:fs"; import path from "node:path";
const R = path.resolve(import.meta.dirname, ".."), D = R + "/historia/polvo/", modo = process.argv[2], solo = process.argv[3], SAL = process.env.SALIDA || R, FF = process.env.FFMPEG || process.env.HOME + "/.local/bin/ffmpeg";
const url = (f) => "data:image/webp;base64," + fs.readFileSync(f).toString("base64");
const b = await chromium.launch({ channel: "chrome", args: ["--use-angle=metal", "--ignore-gpu-blocklist"] }), p = await b.newPage(); p.on("pageerror", (e) => console.log(e.message)); p.on("console", (m) => console.log(m.text()));
if (modo === "trazos") {
  for (const [n, W] of [["detalle-1", 1200], ["detalle-2", 1200], ["detalle-3", 1200], ["detalle-4", 1200], ["detalle-5", 1200], ["etapa-6", 1920]]) {
    const s = await p.evaluate(async ([u, W]) => {
      const i = new Image(); i.src = u; await i.decode(); const H = Math.round(W * i.height / i.width), c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d", { willReadFrequently: true });
      const gris = (r) => { x.filter = `blur(${r}px)`; x.drawImage(i, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, g = new Float32Array(W * H); for (let k = 0; k < g.length; k++) g[k] = (d[k * 4] * .3 + d[k * 4 + 1] * .59 + d[k * 4 + 2] * .11) / 255; return g; };
      const a = gris(.7), q = gris(1.7), o = x.createImageData(W, H); for (let k = 0; k < a.length; k++) { const v = (q[k] - a[k]) * 11 - .3; o.data[k * 4] = 12; o.data[k * 4 + 1] = 34; o.data[k * 4 + 2] = 73; o.data[k * 4 + 3] = Math.max(0, Math.min(1, v)) * 200; } x.filter = "none"; x.putImageData(o, 0, 0); return c.toDataURL("image/png");
    }, [url(D + n + ".webp"), W]);
    const t = SAL + "/_" + n + ".png"; fs.writeFileSync(t, Buffer.from(s.slice(22), "base64")); await new Promise((r) => spawn(FF, ["-y", "-loglevel", "error", "-i", t, "-c:v", "libwebp", "-quality", "45", "-alpha_quality", "55", D + "trazo-" + n.replace("detalle-", "").replace("etapa-", "") + ".webp"]).on("close", r));
  } await b.close(); process.exit();
}
const alto = modo === "alto", W = alto ? 1080 : 2560, H = alto ? 1350 : 1280, PAUSA = 1.5, PASO = 2.1, FIN = 4.4, T = 5 * PAUSA + FIN + 6 * PASO, FPS = 30;
await p.setContent(`<canvas id=c width=${W} height=${H}></canvas>`);
await p.evaluate(async ([fotos, W, H, alto, PAUSA, PASO, FIN, T]) => {
  const g = document.getElementById("c").getContext("webgl2", { preserveDrawingBuffer: true, antialias: false }), tx = [];
  for (const f of fotos) { const i = new Image(); i.src = f; await i.decode(); const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, i); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); tx.push(t); }
  const COM = `#version 300 es
  precision highp float; uniform sampler2D A,B; uniform float u,t; uniform vec2 esc,cen;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.15+n(p*9.1)*.08;}
  float cambia(vec2 q){vec3 d=abs(textureLod(A,q,3.5).rgb-textureLod(B,q,3.5).rgb);return smoothstep(.04,.16,max(d.r,max(d.g,d.b)));}
  float bruma(vec2 q){vec3 d=abs(textureLod(A,q,6.5).rgb-textureLod(B,q,6.5).rgb);return smoothstep(.02,.16,max(d.r,max(d.g,d.b)));}
  float turno(vec2 q){return clamp(q.x*.5+(1.-q.y)*.08+fb(q*vec2(7.,4.))*.2-.09,0.,.62);}`;
  const pr = (v, f) => { const P = g.createProgram(); for (const [k, s] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]]) { const o = g.createShader(k); g.shaderSource(o, COM + s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.log(g.getShaderInfoLog(o)); g.attachShader(P, o); } g.linkProgram(P); return P; };
  // fondo: la foto vieja se va por grano y la nueva entra cuando su polvo ya casi se asentó
  const F = pr(`out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0,1);}`, `in vec2 v;out vec4 o;void main(){vec2 q=(v-.5)*esc+cen;float k=turno(q),g=h(floor(gl_FragCoord.xy/1.6));float m=smoothstep(0.,.13,u-k-.13-g*.11);vec3 a=texture(A,q).rgb,b=texture(B,q).rgb;vec3 c=mix(a,b,m);float w=smoothstep(.0,.1,u-k)*smoothstep(.36,.14,u-k);float d=bruma(q)*smoothstep(.86,.62,q.y);float z=fb(q*vec2(9.,7.)-vec2(t*.5,t*.12));
    c=mix(c,vec3(.80,.71,.60)*(.8+.32*z),w*d*(.42+.5*z)*.86);o=vec4(c,1);}`);
  // polvo: la mitad de los granos sale de lo viejo, la otra mitad llega a formar lo nuevo
  const G = pr(`uniform vec2 res;flat out vec4 c;out float dd;void main(){uint id=uint(gl_VertexID);vec2 q=vec2(float((id*3242174889u)>>8),float((id*2447445414u)>>8))/16777216.;float r=h(q*91.7),r2=h(q*37.1+4.),r3=h(q*53.3+9.);bool sale=(gl_VertexID&1)==0;float k=turno(q),e=u-k;float s=sale?clamp((e-r*.07)/.27,0.,1.):clamp((e-.06-r*.1)/.24,0.,1.);
    float w=sale?s:1.-s;w=sale?w*w*(1.6-.6*w):w*w*w;vec2 giro=vec2(fb(q*8.+w*.8+t*.1)-.5,fb(q*8.+31.+w*.8)-.42);vec2 des=(vec2(.10+.12*r2,.05+.16*r3)*(sale?1.:-1.)*vec2(1.,sale?1.:-1.)+giro*.30)*w;vec2 x=q+des;
    vec3 col=sale?textureLod(A,q,1.).rgb:textureLod(B,q,1.).rgb;col=mix(col,vec3(.86,.77,.65),min(.72,w*1.15));float a=cambia(q)*(sale?smoothstep(0.,.06,s)*(1.-smoothstep(.55,1.,s)):smoothstep(0.,.25,s)*(1.-smoothstep(.93,1.,s)));
    c=vec4(col*(1.+.18*(r-.5)),a);if(e<0.||a<.01)x=vec2(9.);gl_Position=vec4(((x-cen)/esc)*2.,0,1);gl_PointSize=1.3+r2*r2*r2*2.6;}`, `flat in vec4 c;in float dd;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;float l=dot(p,p);if(l>.25)discard;o=vec4(c.rgb,c.a*.92);}`);
  g.bindVertexArray(g.createVertexArray()); g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA); g.viewport(0, 0, W, H);
  const pon = (P, a, b, u, t, e, c) => { g.useProgram(P); const L = (n) => g.getUniformLocation(P, n); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, tx[a]); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, tx[b]); g.uniform1i(L("A"), 0); g.uniform1i(L("B"), 1); g.uniform1f(L("u"), u); g.uniform1f(L("t"), t); g.uniform2f(L("esc"), ...e); g.uniform2f(L("cen"), ...c); g.uniform2f(L("res"), W, H); };
  window.cuadro = (t) => {
    let a = 0, u = 0, x = t; for (a = 0; a < 6; a++) { const p = a === 5 ? FIN : PAUSA; if (x < p) { u = 0; break; } x -= p; if (x < PASO) { u = x / PASO; break; } x -= PASO; } a %= 6;
    const z = .5 - .5 * Math.cos(t / T * 6.28318), s = 1 - .055 * z, R = 16 / 9, r = W / H, e = r > R ? [s, s * R / r] : [s * r / R, s], cx = alto ? .53 + .05 * Math.sin(t / T * 6.28318 - 1.2) : .5, c = [cx, alto ? .5 : .5 + .03 - .012 * z];
    c[0] = Math.min(1 - e[0] / 2, Math.max(e[0] / 2, c[0])); c[1] = Math.min(1 - e[1] / 2, Math.max(e[1] / 2, c[1])); const b = (a + 1) % 6;
    g.disable(g.BLEND); pon(F, a, b, u, t, e, c); g.drawArrays(g.TRIANGLES, 0, 3); if (u > 0) { g.enable(g.BLEND); pon(G, a, b, u, t, e, c); g.drawArrays(g.POINTS, 0, alto ? 1400000 : 2600000); } g.finish(); return document.getElementById("c").toDataURL("image/jpeg", .95).slice(23);
  };
}, [[1, 2, 3, 4, 5, 6].map((i) => url(D + `etapa-${i}-4k.webp`)), W, H, alto, PAUSA, PASO, FIN, T]);
if (solo) { for (const s of solo.split(",")) fs.writeFileSync(`${SAL}/polvo-${modo}-${s}.jpg`, Buffer.from(await p.evaluate((t) => window.cuadro(t), +s), "base64")); await b.close(); process.exit(); }
const n = Math.round(T * FPS), out = R + "/scrollcraft/polvo-8k/" + (alto ? "polvo-alto-maestro" : "polvo-maestro"), f = spawn(FF, ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", alto ? "25" : "25", "-g", "15", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-movflags", "+faststart", "-an", out + ".mp4"], { stdio: ["pipe", "inherit", "inherit"] });
for (let i = 0; i < n; i++) { const j = Buffer.from(await p.evaluate((t) => window.cuadro(t), i / FPS), "base64"); if (!f.stdin.write(j)) await new Promise((r) => f.stdin.once("drain", r)); }
f.stdin.end(); await new Promise((r) => f.on("close", r)); await b.close(); console.log(out, T);
