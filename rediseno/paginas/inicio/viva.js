// La foto fija, viva: las nubes se recorren muy despacio y sobre las lomas pasan sombras de nube. Es la misma foto; al empezar el vuelo se desvanece junto con ella.
import { foco } from "../../comun/guion/utiles.js";
const V = "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const F = `precision highp float;varying vec2 v;uniform sampler2D foto,borde;uniform vec2 caja,lugar;uniform float t,fuerza,deriva;
float azar(vec2 q){q=fract(q*vec2(.1031,.1130));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*7.13);}
float vaho(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1.,0.)),f.x),mix(azar(i+vec2(0.,1.)),azar(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 u=lugar+v*caja;vec4 b=texture2D(borde,vec2(u.x,.5));float tierra=smoothstep(.003,.014,u.y-b.r),cielo=smoothstep(.004,.075,b.g-u.y);
vec2 onda=vec2(vaho(u*vec2(2.2,4.4)+vec2(t*.035,0.)),vaho(u*vec2(2.2,4.4)+vec2(5.2,-t*.03)))-.5,m=(vec2(deriva,0.)+onda*.0025)*fuerza*cielo;
vec3 c=texture2D(foto,clamp(v-m/caja,.001,.999)).rgb;float s=smoothstep(.5,.78,vaho(u*vec2(1.5,3.4)+vec2(t*.022,t*.004)))*.66+smoothstep(.55,.8,vaho(u*vec2(3.1,6.)+vec2(9.+t*.022,3.)))*.34;
gl_FragColor=vec4(c*(1.-.2*s*fuerza*tierra),1.);}`;
export function viva(lienzo, foto, datos, tapada) {
  const g = lienzo.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: "low-power" }); if (!g) return null;
  const pieza = (tipo, s) => { const x = g.createShader(tipo); g.shaderSource(x, s); g.compileShader(x); return g.getShaderParameter(x, g.COMPILE_STATUS) ? x : null; }, a = pieza(g.VERTEX_SHADER, V), b = pieza(g.FRAGMENT_SHADER, F); if (!a || !b) return null;
  const P = g.createProgram(); g.attachShader(P, a); g.attachShader(P, b); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) return null; g.useProgram(P);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); const q = g.getAttribLocation(P, "p"); g.enableVertexAttribArray(q); g.vertexAttribPointer(q, 2, g.FLOAT, false, 0, 0);
  const U = {}; for (const k of ["foto", "borde", "caja", "lugar", "t", "fuerza", "deriva"]) U[k] = g.getUniformLocation(P, k);
  const tela = [g.createTexture(), g.createTexture()], sube = (i, img, ...m) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, tela[i]); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, ...m, g.RGBA, g.UNSIGNED_BYTE, img); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); };
  let lista = false, perdida = false, desde = 0, par = false, veces = 0; const inicio = performance.now();
  function mide() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight, d = Math.min(devicePixelRatio || 1, 2), iw = foto.naturalWidth, ih = foto.naturalHeight; if (!w || !iw || perdida) return; lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); g.viewport(0, 0, lienzo.width, lienzo.height);
    const k = Math.max(w / iw, h / ih), cx = w / (iw * k), cy = h / (ih * k), [fx, fy] = foco(getComputedStyle(foto).objectPosition); g.uniform2f(U.caja, cx, cy); g.uniform2f(U.lugar, (1 - cx) * fx, (1 - cy) * fy);
    const c = document.createElement("canvas"); c.width = lienzo.width; c.height = lienzo.height; const z = c.getContext("2d"); z.imageSmoothingQuality = "high"; z.drawImage(foto, (c.width - iw * k * d) * fx, (c.height - ih * k * d) * fy, iw * k * d, ih * k * d);
    if (!z.getImageData(c.width >> 1, c.height >> 1, 1, 1).data[3]) { lista = false; if (veces++ < 40) setTimeout(mide, 250); return; } veces = 0; sube(0, c);   // Safari recién abierto a veces copia la foto vacía: se queda la foto fija y se intenta otra vez (si no, la portada salía negra) g.uniform1i(U.foto, 0);
    const { perfil: p, cosas = p } = datos(), n = p.length, r = new Uint8Array(n * 4), R = Math.round(n * .035); for (let i = 0; i < n; i++) { let m = 1; for (let j = Math.max(0, i - R); j <= Math.min(n - 1, i + R); j++) m = Math.min(m, cosas[j]); r[i * 4] = Math.round(p[i] * 255); r[i * 4 + 1] = Math.round(m * 255); r[i * 4 + 3] = 255; } sube(1, r, n, 1, 0); g.uniform1i(U.borde, 1); lista = true;
  }
  mide(); let q2 = 0; addEventListener("resize", () => { clearTimeout(q2); q2 = setTimeout(mide, 120); }); foto.addEventListener("load", mide);
  lienzo.addEventListener("webglcontextlost", e => { e.preventDefault(); perdida = true; lienzo.style.opacity = 0; });
  return (t, opaca, avance) => {
    const si = lista && !perdida && opaca > .001 && avance < .06 && !tapada(); if (!si) { if (desde) { desde = 0; lienzo.style.opacity = 0; } return; }
    lienzo.style.opacity = opaca; if ((par = !par) && desde) return; desde ||= t; const f = Math.min(1, (t - desde) / 6000), s = (t - inicio) / 1000; g.uniform1f(U.fuerza, f * f * (3 - 2 * f)); g.uniform1f(U.t, s); g.uniform1f(U.deriva, .011 * Math.sin(s * 2 * Math.PI / 48)); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  };
}
