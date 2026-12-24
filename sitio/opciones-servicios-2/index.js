// Opción D: la toma real, tal cual, corre sola mientras se ve; con «menos movimiento» se queda la foto
const v = document.querySelector(".od video"), cel = matchMedia("(max-width: 860px)");
if (v && !window.IMAX?.poco) { v.addEventListener("playing", () => v.classList.add("corre"), { once: true }); new IntersectionObserver(([e]) => { if (!e.isIntersecting) return v.pause(); v.src ||= cel.matches ? v.dataset.cel : v.dataset.pc; v.play().catch(() => {}); }, { threshold: .15 }).observe(v.parentElement); }
