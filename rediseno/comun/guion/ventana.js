// Las ventanas de las escenas se pueden arrastrar por su barra, sin salirse de la escena.
export function inicia() {
  let z = 10; document.addEventListener("pointerdown", e => {
    const v = e.target.closest?.(".ventana"); if (!v) return; v.style.zIndex = ++z; const b = e.target.closest(".ventana-barra"), esc = v.offsetParent; if (!b || e.button || e.target.closest("button") || !esc) return; e.preventDefault(); b.setPointerCapture(e.pointerId); v.classList.add("arrastra");
    const x0 = e.clientX, y0 = e.clientY, l0 = v.offsetLeft, t0 = v.offsetTop, O = 12, W = esc.clientWidth - v.offsetWidth - O, H = esc.clientHeight - v.offsetHeight - O; v.style.margin = "0"; v.style.bottom = "auto";
    const mueve = q => { v.style.left = Math.max(Math.min(O, W), Math.min(Math.max(O, W), l0 + q.clientX - x0)) / esc.clientWidth * 100 + "%"; v.style.top = Math.max(Math.min(O, H), Math.min(Math.max(O, H), t0 + q.clientY - y0)) / esc.clientHeight * 100 + "%"; }, suelta = () => { v.classList.remove("arrastra"); b.removeEventListener("pointermove", mueve); for (const t of ["pointerup", "pointercancel"]) b.removeEventListener(t, suelta); };
    b.addEventListener("pointermove", mueve); for (const t of ["pointerup", "pointercancel"]) b.addEventListener(t, suelta);
  });
}
