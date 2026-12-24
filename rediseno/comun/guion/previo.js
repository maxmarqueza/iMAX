// Corre en el <head>, antes de pintar: marca cómo es el equipo y, si se viene de otra página del sitio, deja lista la imagen que traía.
(() => {
  const h = document.documentElement; h.classList.add("js", "barra-espera");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) h.classList.add("quieto");
  try {
    const d = JSON.parse(sessionStorage.getItem("imax-paso") || "null"); sessionStorage.removeItem("imax-paso");
    if (d && Date.now() - d.t < 20000 && d.a === location.pathname) {
      window.__llega = d;
      if (d.imagen && !h.classList.contains("quieto")) { h.classList.add("llega"); h.style.setProperty("--paso-imagen", `url("${d.imagen}")` + (d.chica ? `, url("${d.chica}")` : "")); h.style.setProperty("--paso-foco", d.foco || "center"); if (d.tono) h.style.setProperty("--paso-tono", d.tono); if (d.alto) h.style.setProperty("--paso-alto", d.alto); }
    }
  } catch { /* sin memoria de sesión no pasa nada: la página abre normal */ }
  setTimeout(() => h.classList.remove("barra-espera", "llega"), 6000);
})();
