// Carga: la geometría, las imágenes de cada luz y la profundidad. Primero lo que hace falta para arrancar.
const trae = async (u, tipo) => { const r = await fetch(u); if (!r.ok) throw new Error(u + " " + r.status); return tipo === "blob" ? r.blob() : r.arrayBuffer(); };
export async function infla(buf) { if (!("DecompressionStream" in window)) throw new Error("navegador sin DecompressionStream"); return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); }
async function abre(blob) { try { return await createImageBitmap(blob, { colorSpaceConversion: "none", premultiplyAlpha: "none" }); } catch { return createImageBitmap(blob); } }
let conAvif = null;                                                          // la primera imagen (el plano, la más chica) dice si el navegador abre AVIF
const prueba = async (base) => { try { return await abre(await trae(base + ".avif", "blob")); } catch { return null; } };
export async function imagen(base) { if (!conAvif) { let ok; conAvif = new Promise((r) => (ok = r)); const i = await prueba(base); ok(!!i); if (i) return i; } else if (await conAvif) { const i = await prueba(base); if (i) return i; } return abre(await trae(base + ".webp", "blob")); }
export async function geometria(u) { const b = await infla(await trae(u)), n = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); return { H, bin: b.slice(4 + n) }; }

// identidad y profundidad: lo plano viene como planos y lo demás como diferencias; se arma fuera del hilo principal
function arma(b, dec) {
  const n = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), r = { H }; let o = 4 + n;
  for (const k of ["C", "O"]) {
    const { w, h, planos, tam } = H[k], c = tam.map((t) => { const q = b.slice(o, o + t); o += t; return q; }), ks = new Uint16Array(c[0]), pl = new Float32Array(c[1]), id = new Uint16Array(c[2]), hi = new Uint8Array(c[3]), lo = new Uint8Array(c[4]), D = new Uint16Array(w * (h + 4) * 2), de = new Int16Array(65536).fill(-1); ks.forEach((q, i) => (de[q] = i));
    for (let y = 0, p = 0; y < h; y++) { let ant = 0; for (let x = 0; x < w; x++, p++) { const z = (hi[p] << 8) | lo[p], v = z & 1 ? -(z + 1) / 2 : z / 2, i = de[id[p]]; D[p * 2] = id[p]; if (i >= 0) { D[p * 2 + 1] = Math.floor(pl[i * 3] + pl[i * 3 + 1] * x + pl[i * 3 + 2] * y + .5) + v * 8; ant = 0; } else { ant += v * 8; D[p * 2 + 1] = ant; } } }
    // al final, cuatro renglones de más: lo más cerca y lo más lejos que hay alrededor de cada cuadro de 40 puntos; con eso el paralaje busca solo donde hace falta
    const T = 40, cw = Math.ceil(w / T), ch = Math.ceil(h / T), mi = new Uint16Array(cw * ch).fill(65535), ma = new Uint16Array(cw * ch);
    for (let y = 0, p = 1; y < h; y++) for (let x = 0, f = Math.floor(y / T) * cw; x < w; x++, p += 2) { const c = f + ((x / T) | 0), v = D[p]; if (v && v < mi[c]) mi[c] = v; if (v > ma[c]) ma[c] = v; }          // el papel (0) no cuenta: es liso
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { let a = 65535, b = 0; for (let j = Math.max(0, y - 1); j <= Math.min(ch - 1, y + 1); j++) for (let i = Math.max(0, x - 1); i <= Math.min(cw - 1, x + 1); i++) { a = Math.min(a, mi[j * cw + i]); b = Math.max(b, ma[j * cw + i]); } const o = (w * h + y * cw + x) * 2; D[o] = b ? a : 0; D[o + 1] = b; }
    r[k] = { w, h: h + 4, D };
  }
  return r;
}
export async function datos(u) {
  const b = await infla(await trae(u));
  try { const w = new Worker(URL.createObjectURL(new Blob([`onmessage = (e) => { const r = (${arma})(e.data); postMessage(r, [r.C.D.buffer, r.O.D.buffer]); }`], { type: "text/javascript" }))); return await new Promise((ok, no) => { w.onmessage = (e) => { ok(e.data); w.terminate(); }; w.onerror = (e) => { no(e); w.terminate(); }; w.postMessage(b, [b]); }); } catch { return arma(b.byteLength ? b : await infla(await trae(u))); }
}
