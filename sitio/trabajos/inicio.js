// Trabajos en el inicio: los videos esperan a que la portada termine de entrar, a que la sección ya se vea y a que su nave se haya levantado
import { vigila, pronto, solas } from "./videos.js";
const s = document.querySelector("#trabajos.ti"), T = []; let ya = false;
if (s) { for (const m of s.querySelectorAll(".ti-toma")) T.push(vigila(m, { lista: () => ya })); const b = s.querySelector(".ti-pausa"); s.addEventListener("envista", () => window.IMAX.sigue.then(() => setTimeout(() => { ya = true; if (solas) b.hidden = false; pronto(); }, 900))); b.addEventListener("click", () => { const alto = !T[0].alto; T.forEach((t) => (t.alto = alto)); b.textContent = alto ? "Reproducir videos" : "Pausar videos"; pronto(); }); }
