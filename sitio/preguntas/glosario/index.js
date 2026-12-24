// El buscador del glosario: deja a la vista las palabras que coinciden, en su mismo lugar de la hoja
const q = document.getElementById("gl-q"), hoja = document.getElementById("gl-hoja"), cuenta = document.querySelector(".gl-cuenta"), nada = document.querySelector(".gl-nada"), sin = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const celdas = [...hoja.querySelectorAll(".gl-c")].map((e) => ({ e, a: e.dataset.b, d: sin(e.querySelector(".gl-t p").textContent), i: document.querySelector(`.gl-ind a[href="#${e.id}"]`) })), grupos = [...hoja.querySelectorAll(".gl-g")], total = celdas.length, wa = nada.querySelector("a"), WA = wa.href;
q.closest(".gl-busca").hidden = false;
function busca() {
  const t = sin(q.value.trim()), junto = t.length > 0; let n = 0; const enNombre = celdas.filter((c) => c.a.split(/[ ,]+/).some((p) => p.startsWith(t)) || c.a.includes(t)), quien = new Set(!junto ? celdas : enNombre.length ? enNombre : t.length > 2 ? celdas.filter((c) => c.d.includes(t)) : []);
  for (const c of celdas) { const si = quien.has(c); c.e.hidden = !si; c.i.classList.toggle("no", !si); if (si) n++; c.e.classList.toggle("es-esta", junto && quien.size === 1 && si); }
  for (const g of grupos) g.hidden = !g.querySelector(".gl-c:not([hidden])"); hoja.classList.toggle("busca", junto); hoja.hidden = !n; nada.hidden = n > 0; cuenta.textContent = junto && n ? (n === 1 ? "1 palabra" : `${n} palabras`) + ` de ${total}.` : ""; if (!n) wa.href = `${WA}?text=${encodeURIComponent(`Hola, ¿qué quiere decir «${q.value.trim()}» en una nave industrial?`)}`;
}
q.addEventListener("input", busca); q.addEventListener("keydown", (e) => { if (e.key === "Escape" && q.value) { q.value = ""; busca(); } if (e.key === "Enter") { const p = celdas.find((c) => !c.e.hidden); if (p && q.value) { e.preventDefault(); p.e.scrollIntoView({ block: "center", behavior: IMAX.poco ? "auto" : "smooth" }); } } });
// una liga a una palabra que el buscador tiene escondida la vuelve a enseñar; «Buscar una palabra» deja el cursor en el buscador
document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const c = celdas.find((x) => "#" + x.e.id === a.hash); if (c && c.e.hidden) { q.value = ""; busca(); } if (a.hash === "#palabras") setTimeout(() => q.focus({ preventScroll: true }), 60); });
