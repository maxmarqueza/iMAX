// Videos reales: corren solos y sin sonido solo mientras se ven, se detienen al salir de la pantalla y siempre se pueden parar.
// Mientras bajan se ve su foto de espera. Con «reducir movimiento» o ahorro de datos se queda la foto y corren solo si alguien lo pide.
import { $, $$, alVer, quieto } from "../../comun/guion/utiles.js";
import { VIDEOS } from "./tomas.js";
export const solos = () => !quieto() && !navigator.connection?.saveData;
const G = new Set(); document.addEventListener("visibilitychange", () => G.forEach(g => g.pon()));

function crea(marco) {                                                     // el video nace la primera vez que toca verlo, del tamaño justo
  const ya = $("video", marco); if (ya) return ya; const f = VIDEOS[marco.dataset.toma]; if (!f) return null;
  const chica = !f[0] || "chica" in marco.dataset || Math.max(marco.clientWidth, marco.clientHeight * 16 / 9) * Math.min(2, devicePixelRatio || 1) <= 1000, v = document.createElement("video");
  Object.assign(v, { muted: true, defaultMuted: true, loop: true, playsInline: true, preload: "auto", disablePictureInPicture: true, tabIndex: -1 }); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
  for (const [i, t] of [[chica ? 2 : 0, chica ? "av01.0.04M.10" : "av01.0.08M.10"], [chica ? 3 : 1, "avc1.640028"]]) v.append(Object.assign(document.createElement("source"), { src: f[i], type: `video/mp4; codecs="${t}"` }));
  v.addEventListener("playing", () => v.classList.add("corre")); marco.append(v); return v;
}
/* Un grupo comparte un solo botón de pausa.  activos(): los marcos que toca ver ahora mismo */
export function grupo(caja, activos, { boton = $(".tr-pausa", caja), alPausar, fijo } = {}) {
  let ve = false, para = !solos();
  const pon = () => {
    const van = ve && !para && !document.hidden ? activos() : []; for (const v of $$("video", caja)) if (!van.includes(v.parentElement)) v.pause();
    for (const m of van) crea(m)?.play().catch(e => { if (e.name === "NotAllowedError" && !para) { para = true; pon(); } });   // si el teléfono no lo deja correr solo (ahorro de energía), se queda la foto y el botón ofrece correrlo
    if (boton) { boton.hidden = !fijo && !activos().some(m => m.dataset.toma in VIDEOS); boton.classList.toggle("quieta", para); boton.setAttribute("aria-label", para ? "Correr el video" : "Detener el video"); }
  };
  const g = { pon, get para() { return para; } }; G.add(g); alVer(caja, (_, s) => { ve = s; pon(); }, { umbral: .15, una: false });
  boton?.addEventListener("click", e => { e.stopPropagation(); para = !para; pon(); alPausar?.(para); }); pon(); return g;
}
