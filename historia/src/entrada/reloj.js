// El reloj de la pantalla de entrada: igual en el hilo aparte que en la página. Los tiempos van en milisegundos desde 1970, para que los dos hilos hablen del mismo instante
export const ahora = () => performance.timeOrigin + performance.now();
export function crearReloj(P, avisa) {
  const S = { ini: 0, abre: 0, av: -1, corre: false, entra: false, dicho: false, fin: 0, mini: 0, plano: 0, d: [], u: 0 }, { T } = P, bajado = {}, cual = {}; let id = 0;
  const cuadro = () => {
    id = 0; if (!S.corre) return; id = requestAnimationFrame(cuadro); const a = ahora(); if (S.u && S.d.length < 900) S.d.push(Math.round(a - S.u)); S.u = a;
    // los puntos brotan a su hora, o en cuanto llega su imagen; si la portada llega antes, salen directo de ella. Entre brotar y cerrarse siempre pasa un momento
    const seg = (de) => (de && a >= de ? (a - de) / 1000 : -1), brota = S.mini || S.abre ? Math.max(S.ini + T.campo * 1e3, Math.min(S.mini || 1 / 0, S.abre || 1 / 0)) : 0, cierra = S.abre ? Math.max(S.abre, brota + (T.min - T.campo) * 1e3) : 0, t = Math.max(0, seg(S.ini)), tl = S.plano ? Math.max(0, seg(Math.max(S.ini, S.plano))) : 0;
    const fin = S.fijo ? (P.pinta(S.fijo[0], S.fijo[0] - T.campo, S.fijo[1], S.fijo[2]), false) : P.pinta(t, seg(brota), seg(cierra), S.av, S.entra ? Math.min(1, t / .4) : 1, tl); if (!S.dicho && P.E.W) { S.dicho = true; avisa({ pinto: true }); } if (fin && S.fin !== S.ini) { S.fin = S.ini; avisa({ fin: S.ini }); }
  };
  // la imagen mínima y las líneas del plano se bajan una sola vez por tamaño de pantalla
  const trae = async (k, u, dato) => {
    if (cual[k] === u) return; cual[k] = u; S[k] = 0; const b = await (bajado[u] ||= (dato ? Promise.resolve(dato) : fetch(u).then((r) => { if (!r.ok) throw new Error(u); return k === "mini" ? r.blob() : r.arrayBuffer(); })).then((x) => (k === "mini" ? createImageBitmap(x, { premultiplyAlpha: "premultiply", colorSpaceConversion: "none" }) : x))); if (cual[k] !== u) return; k === "mini" ? P.mini(b) : P.datos(b); S[k] = ahora();
  };
  return { S, oye(m) {
    if (m.mide) P.mide(m.mide); for (const k of ["mini", "plano"]) if (m[k]) trae(k, m[k], m.dato).catch(() => {}); if (m.inicia) Object.assign(S, { ini: m.inicia, abre: 0, av: -1, entra: !!m.entra, corre: true, fijo: null }); if (m.abre !== undefined) S.abre = m.abre; if (m.av !== undefined) S.av = m.av; if (m.fijo) S.fijo = m.fijo; if (m.corre !== undefined) { S.corre = m.corre; S.u = 0; } if (m.dime) avisa({ cuadros: S.d }); if (S.corre && !id) id = requestAnimationFrame(cuadro);
  } };
}
