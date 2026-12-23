// Lo mínimo de WebGL2: programas, texturas, geometría y un bloque de valores que comparten todos los programas
export const hayGL = () => { try { const g = document.createElement("canvas").getContext("webgl2"); if (!g) return false; g.getExtension("WEBGL_lose_context")?.loseContext(); return true; } catch { return false; } };

export function crearGL(lienzo, { suave = true } = {}) {
  const gl = lienzo.getContext("webgl2", { antialias: suave, alpha: true, premultipliedAlpha: true, depth: true, stencil: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: false }); if (!gl) throw new Error("sin WebGL2");
  const par = gl.getExtension("KHR_parallel_shader_compile"), CAB = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp usampler2D;precision highp isampler2D;precision highp sampler2DShadow;\n";
  gl.getExtension("EXT_color_buffer_float"); const lineal = !!gl.getExtension("OES_texture_float_linear");
  const G = { gl, lineal, progs: [],
    // bloque compartido: solo vectores de 4 y matrices de 4×4, así no hay huecos
    bloque(campos) {
      let n = 0; const en = {}, txt = campos.map(([k, t, c]) => { en[k] = n; n += (t === "mat4" ? 16 : 4) * (c || 1); return `${t} ${k}${c ? `[${c}]` : ""};`; }).join(""), d = new Float32Array(n), b = gl.createBuffer(); gl.bindBuffer(gl.UNIFORM_BUFFER, b); gl.bufferData(gl.UNIFORM_BUFFER, d.byteLength, gl.DYNAMIC_DRAW); gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, b);
      return { glsl: `layout(std140) uniform Cuadro{${txt}};\n`, d, pon(k, v, i = 0) { d.set(v, en[k] + i * 4); }, sube() { gl.bindBuffer(gl.UNIFORM_BUFFER, b); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, d); } };
    },
    programa(nombre, vs, fs, defs = {}, comun = "") {
      const d = Object.entries(defs).filter(([, v]) => v !== false && v !== undefined).map(([k, v]) => `#define ${k} ${v === true ? 1 : v}\n`).join(""), sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, CAB + d + comun + s); gl.compileShader(o); return o; };
      const p = gl.createProgram(), a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs); gl.attachShader(p, a); gl.attachShader(p, b); gl.linkProgram(p); const P = { nombre, p, u: null, tex: {}, listo: () => !par || gl.getProgramParameter(p, par.COMPLETION_STATUS_KHR),
        revisa() {
          if (P.u) return P; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`${nombre}: ${gl.getShaderInfoLog(a) || ""} ${gl.getShaderInfoLog(b) || ""} ${gl.getProgramInfoLog(p) || ""}`);
          P.u = {}; gl.useProgram(p); const ib = gl.getUniformBlockIndex(p, "Cuadro"); if (ib !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, ib, 0); let un = 0;
          for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const q = gl.getActiveUniform(p, i), l = gl.getUniformLocation(p, q.name); if (!l) continue; const k = q.name.replace(/\[0\]$/, ""); if ([gl.SAMPLER_2D, gl.SAMPLER_2D_SHADOW, gl.UNSIGNED_INT_SAMPLER_2D, gl.INT_SAMPLER_2D].includes(q.type)) { gl.uniform1i(l, un); P.tex[k] = un++; } else P.u[k] = { l, t: q.type }; }
          gl.detachShader(p, a); gl.detachShader(p, b); gl.deleteShader(a); gl.deleteShader(b); return P;
        },
        usa(tex = {}) { P.revisa(); gl.useProgram(p); for (const k in P.tex) { const t = tex[k]; gl.activeTexture(gl.TEXTURE0 + P.tex[k]); gl.bindTexture(gl.TEXTURE_2D, t ? t.t || t : null); } return P; },
        pon(o) { for (const k in o) { const q = P.u[k], v = o[k]; if (!q) continue; if (q.t === gl.FLOAT) gl.uniform1f(q.l, v); else if (q.t === gl.FLOAT_VEC2) gl.uniform2fv(q.l, v); else if (q.t === gl.FLOAT_VEC3) gl.uniform3fv(q.l, v); else if (q.t === gl.FLOAT_VEC4) gl.uniform4fv(q.l, v); else if (q.t === gl.FLOAT_MAT4) gl.uniformMatrix4fv(q.l, false, v); else gl.uniform1i(q.l, v); } return P; },
      }; G.progs.push(P); return P;
    },
    // textura: { w, h, int, fmt, tipo, datos | img, filtro: 'cerca' | 'lineal' | 'mip', orilla }
    textura(o) {
      const t = gl.createTexture(), T = { t, w: o.w, h: o.h }, f = o.filtro || "lineal"; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!o.premul); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      if (o.img) { T.w = o.img.width; T.h = o.img.height; gl.texImage2D(gl.TEXTURE_2D, 0, o.int || gl.RGBA8, o.fmt || gl.RGBA, o.tipo || gl.UNSIGNED_BYTE, o.img); } else gl.texImage2D(gl.TEXTURE_2D, 0, o.int, o.w, o.h, 0, o.fmt, o.tipo, o.datos || null);
      const mi = f === "cerca" ? gl.NEAREST : f === "mip" ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mi); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f === "cerca" ? gl.NEAREST : gl.LINEAR); const w = o.repite ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); if (f === "mip") gl.generateMipmap(gl.TEXTURE_2D);
      T.sube = (d) => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, o.w, o.h, o.fmt, o.tipo, d); }; T.borra = () => gl.deleteTexture(t); return T;
    },
    // mapa de sombra: solo profundidad
    sombra(n, compara) {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, n, n); const f = compara ? gl.LINEAR : gl.NEAREST; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, f); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (compara) { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); }
      const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return { t, fb, n };
    },
    bufer(d, t = gl.ARRAY_BUFFER, uso = gl.STATIC_DRAW) { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, uso); return b; },
    // atributos: [lugar, búfer, tamaño, tipo, normalizado, paso, desde, por instancia]
    vao(l, ind) { const v = gl.createVertexArray(); gl.bindVertexArray(v); for (const [k, b, n, t, no, p, o, d] of l) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(k); if (no === "entero") gl.vertexAttribIPointer(k, n, t, p || 0, o || 0); else gl.vertexAttribPointer(k, n, t, !!no, p || 0, o || 0); if (d) gl.vertexAttribDivisor(k, d); } if (ind) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ind); gl.bindVertexArray(null); return v; },
  };
  return G;
}

// ¿El equipo compara bien la profundidad de las sombras? Con el fondo a 0.5, 0.3 debe dar luz y 0.8 sombra (el simulador de iPhone no lo hace)
export function comparaSombras(G) {
  const { gl } = G, s = G.sombra(4, true), t = G.textura({ w: 1, h: 1, int: gl.RGBA8, fmt: gl.RGBA, tipo: gl.UNSIGNED_BYTE }), fb = gl.createFramebuffer(), px = new Uint8Array(4);
  const p = G.programa("prueba", "void main(){ vec2 q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0; gl_Position = vec4(q, 0.0, 1.0); }", "uniform sampler2DShadow s; out vec4 c; void main(){ c = vec4(texture(s, vec3(0.5, 0.5, 0.3)), texture(s, vec3(0.5, 0.5, 0.8)), textureLod(s, vec3(0.5, 0.5, 0.3), 0.0), 1.0); }");
  gl.bindFramebuffer(gl.FRAMEBUFFER, s.fb); gl.clearDepth(.5); gl.clear(gl.DEPTH_BUFFER_BIT); gl.clearDepth(1); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.t, 0); gl.viewport(0, 0, 1, 1); gl.disable(gl.DEPTH_TEST); p.usa({ s }); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.deleteFramebuffer(s.fb); gl.deleteTexture(s.t); t.borra(); gl.deleteProgram(p.p); G.progs.splice(G.progs.indexOf(p), 1); return px[0] > 200 && px[1] < 60 && px[2] > 200;
}
