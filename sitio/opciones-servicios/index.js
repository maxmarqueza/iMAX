// Opción A: la foto cambia sola cada 4 s; con el cursor o el teclado, la de ese renglón, y ahí se queda mientras esté encima
const s = document.querySelector(".oa"), li = [...s.querySelectorAll("li")], im = [...s.querySelectorAll("img")]; let n = 0, para = false, ve = false;
const pon = (k) => { if (k === n) return; im.forEach((e) => e.classList.remove("sale")); im[n].classList.add("sale"); [li, im].forEach((l) => { l[n].classList.remove("es-activa"); l[k].classList.add("es-activa"); }); n = k; };
li.forEach((e, k) => { for (const t of ["pointerenter", "focusin"]) e.addEventListener(t, (v) => { if (v.pointerType === "touch") return; para = true; pon(k); }); for (const t of ["pointerleave", "focusout"]) e.addEventListener(t, () => (para = false)); });
new IntersectionObserver(([e]) => (ve = e.isIntersecting), { threshold: .4 }).observe(s);
if (!window.IMAX?.poco) setInterval(() => ve && !para && !document.hidden && pon((n + 1) % 4), 4000);
