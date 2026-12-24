// Qué hacemos: con «menos movimiento» la grúa se queda quieta con sus dos armaduras puestas
const cel = matchMedia("(max-width: 860px)"), pano = document.querySelector(".sv__pano"), tramo = document.querySelector(".sv__tramo--medida");
if (window.IMAX?.poco) for (const [fig, dx, va] of [[pano, 88, !cel.matches], [tramo, 0, cel.matches]]) if (va) { const img = fig.querySelector("img"), pon = async () => { const [J, { grua }] = await Promise.all([fetch(img.currentSrc.replace(".webp", ".json")).then((r) => r.json()), import("./laminas/grua.js")]); grua({ fig, J, dx }).quieta(); }; img.complete && img.currentSrc ? pon() : img.addEventListener("load", pon, { once: true }); }
// la lámina que le toca a la otra pantalla cuenta como lista; si la ventana cambia de tamaño, se arma cuando se vea
const otra = () => document.querySelectorAll("#servicios .lamina").forEach((f) => f.__lamina?.ya || f.classList.toggle("lamina--lista", !f.offsetWidth)); otra(); cel.addEventListener("change", otra);
