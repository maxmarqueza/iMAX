import { disponibles } from "/sitio/naves/disponibles.js"; disponibles("renta");
// la visita: conforme caminan por el plano se marca en la lista lo que toca revisar (visita.vida.js avisa por dónde van)
const v = document.getElementById("visita"), L = [...v.querySelectorAll(".rt-paradas li")], N = [...v.querySelectorAll(".nota[data-parada]")]; v.addEventListener("parada", (e) => { for (const l of [L, N]) l.forEach((n, i) => n.classList.toggle("es-ahi", i === e.detail)); });
