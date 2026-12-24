// Industrias: al señalar un nombre (o llegar con el teclado) cambian la foto, la frase y el destino de la tarjeta. El último señalado se queda.
import { $, $$, alVer, quieto } from "../../comun/guion/utiles.js";
const nombres = $$(".ind-nombre"), tarjeta = $(".ind-tarjeta");
if (tarjeta) {
  const fotos = $$(".ind-foto", tarjeta), frases = $$(".ind-frases > span", tarjeta); let hoy = 0;
  const activa = n => { if (n === hoy) return; fotos.forEach((f, i) => f.classList.toggle("iba", i === hoy)); hoy = n; for (const [l, c] of [[nombres, "activa"], [fotos, "ve"], [frases, "ve"]]) l.forEach((e, i) => e.classList.toggle(c, i === n)); tarjeta.href = nombres[n].href; };
  nombres.forEach((a, i) => {
    a.addEventListener("pointerenter", e => e.pointerType === "mouse" && activa(i)); a.addEventListener("focus", () => activa(i));
    // al tocar un nombre crece la foto de la tarjeta, igual que si se tocara la tarjeta
    a.addEventListener("click", e => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button || quieto()) return;
      if (!tarjeta.offsetWidth) { a.classList.add("tocada"); return; }           // sin tarjeta (hasta 900 px), el nombre se queda aclarado mientras sube la foto
      e.preventDefault(); e.stopPropagation(); activa(i); tarjeta.click();
    });
  });
  alVer(tarjeta, () => fotos.forEach(f => f.decode().catch(() => {})), { umbral: 0 });         // las siete quedan listas para que el primer cambio no espere
  addEventListener("pageshow", e => e.persisted && nombres.forEach(a => a.classList.remove("tocada")));
}
