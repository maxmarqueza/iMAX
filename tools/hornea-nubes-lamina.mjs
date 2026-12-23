#!/usr/bin/env node
// Nubes para los dibujos de «De polvo a nave»: el mismo volumen y la misma luz que las de la portada (lee su dibujo de tools/hornea-cielo.mjs, sin tocarlo), repartidas por todo el cielo porque aquí no hay título encima. Uso: node tools/hornea-nubes-lamina.mjs [larga | corta | alta]
import fs from "node:fs"; import { chromium } from "playwright-core"; import { execFileSync } from "node:child_process"; import { homedir } from "node:os";
const FS = fs.readFileSync("tools/hornea-cielo.mjs", "utf8").match(/const FS = `([\s\S]*?)`;/)[1], ffm = homedir() + "/.local/bin/ffmpeg", pide = process.argv.slice(2);
// un cúmulo de la portada, puesto en (x, y), de tamaño s; d = -1, volteado
const cumulo = (x, y, s, d = 1) => [[0, 0, .46, .17, .36, 1.38], [-.14, .18, .2, .19, .32, 1.34], [.06, .155, .15, .14, .3, 1.3], [.23, .065, .15, .115, .28, 1.26], [-.24, .08, .22, .22, .3, 1.34], [.41, -.045, .2, .075, .26, 1.14]].map(([a, b, r, q, f, e]) => [x + a * s * d, y + b * s, r * s, q * s, f, e]), banco = (x, y, r) => [x, y, r, .04, .22, 1.02];
const COSAS = {
  larga: { w: 3000, h: 560, n: [...cumulo(1.0, .37, .98), ...cumulo(4.45, .36, .92, -1), banco(1.95, .22, .42), banco(3.2, .28, .40), banco(3.75, .17, .34), banco(.2, .2, .3)] },
  corta: { w: 2800, h: 560, n: [...cumulo(.85, .40, 1.05), ...cumulo(3.7, .40, 1.1, -1), banco(1.75, .24, .34), banco(2.55, .30, .32), banco(2.9, .17, .3), banco(4.7, .22, .3)] },
  alta: { w: 1400, h: 700, n: [...cumulo(.5, .40, .82), ...cumulo(1.72, .30, .62, -1), banco(1.12, .17, .24), banco(.2, .16, .2)] },
};
const b = await chromium.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true, args: ["--use-angle=metal", "--enable-gpu"] }), p = await b.newPage(); await p.goto("about:blank");
for (const k of pide.length ? pide : Object.keys(COSAS)) {
  const d = await p.evaluate(async ([FS, c]) => {
    const cv = document.createElement("canvas"); cv.width = c.w; cv.height = c.h; const g = cv.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false, alpha: false }), sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; }, pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, "#version 300 es\nvoid main(){ vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.; gl_Position=vec4(q,0.,1.); }")); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); g.useProgram(pr); const u = (n) => g.getUniformLocation(pr, n);
    g.uniform2f(u("T"), c.w, c.h); g.uniform1i(u("modo"), 1); g.uniform1f(u("R"), 0); g.uniform1f(u("C"), .62); g.uniform1i(u("N"), c.n.length); g.uniform4fv(u("A"), c.n.flatMap((q) => q.slice(0, 4))); g.uniform2fv(u("B"), c.n.flatMap((q) => q.slice(4))); g.enable(g.SCISSOR_TEST); const L = 128, px = new Uint8Array(4); for (let y = 0; y < c.h; y += L) for (let x = 0; x < c.w; x += L) { g.scissor(x, y, L, L); g.drawArrays(g.TRIANGLES, 0, 3); g.readPixels(x, y, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); }
    const q = new Uint8Array(c.w * c.h * 4); g.readPixels(0, 0, c.w, c.h, g.RGBA, g.UNSIGNED_BYTE, q); const s = document.createElement("canvas"); s.width = c.w; s.height = c.h * 2; const x = s.getContext("2d"), im = x.createImageData(s.width, s.height); for (let e = 0; e < 2; e++) for (let y = 0; y < c.h; y++) for (let i = 0; i < c.w; i++) { const v = q[((c.h - 1 - y) * c.w + i) * 4 + e], o = ((e * c.h + y) * c.w + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255; } x.putImageData(im, 0, 0); return s.toDataURL("image/png").slice(22);
  }, [FS, COSAS[k]]); fs.mkdirSync("historia/etapas", { recursive: true }); execFileSync(ffm, ["-v", "error", "-y", "-i", "-", "-c:v", "libwebp", "-quality", "88", `historia/etapas/nubes-${k}.webp`], { input: Buffer.from(d, "base64"), maxBuffer: 1e8 }); console.log(k);
}
await b.close();
