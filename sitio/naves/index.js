// La guía de tres preguntas: con cada respuesta se ajusta qué camino conviene
const guia = document.querySelector(".nv-guia"), $ = (s) => guia.querySelector(s), form = $(".nv-form"), raiz = $(".nv-guia__va").getAttribute("href").replace(/contacto\/.*$/, "");
const QUE = {
  renta: { t: "Rentar.", va: "naves/renta/", boton: "Ver renta de naves", quiero: "rentar", d: "renta" }, venta: { t: "Comprar.", va: "naves/venta/", boton: "Ver venta de naves", quiero: "comprar", d: "venta" }, obra: { t: "Construir a la medida.", va: "construccion/", boton: "Ver construcción", quiero: "construir", d: "obra" },
};
const PORQUE = {
  "ya mio comun": ["venta", "Una nave terminada te deja operar sin esperar una obra, y se queda como patrimonio de tu empresa."],
  "ya mio especial": ["venta", "Empieza por una nave terminada que se pueda adecuar. Si ninguna aguanta lo que necesitas, el siguiente paso es construirla."],
  "ya igual comun": ["renta", "Es lo más directo: escoges una nave terminada, firmas y te instalas."],
  "ya igual especial": ["renta", "Primero busquemos una nave terminada que admita tus adecuaciones. Trae claro qué altura, peso y energía necesitas."],
  "puedo mio comun": ["venta", "Compara antes de construir: si ya hay una nave que te sirve, comprarla es más corto. Si no aparece, la hacemos en tu terreno o en uno de los nuestros."],
  "puedo mio especial": ["obra", "Tienes tiempo y una operación que no cabe en cualquier lado. Conviene proyectarla desde el piso, en tu terreno o en uno de los nuestros."],
  "puedo igual comun": ["renta", "Con tiempo a favor puedes escoger mejor la zona y negociar con calma. No necesitas construir para lo que haces."],
  "puedo igual especial": ["obra", "Se puede construir a tu medida y que la ocupes con un contrato de renta. A cambio suele firmarse por más tiempo."],
};
const elegido = (n) => form.elements[n].value; let sale = 0;
function cambia() {
  const r = [elegido("cuando"), elegido("dueno"), elegido("tipo")], faltan = r.filter((v) => !v).length; if (faltan === 3) return;
  // con respuestas a medias se inclina hacia lo que ya se sabe
  const [c, d, t] = r, [k, porque] = faltan ? [t === "especial" && c !== "ya" ? "obra" : d === "mio" ? "venta" : c === "puedo" && t !== "comun" ? "obra" : "renta", ""] : PORQUE[r.join(" ")], q = QUE[k]; guia.dataset.va = k; clearTimeout(sale); const R = $(".nv-guia__resultado"); R.classList.add("cambia");
  sale = setTimeout(() => { guia.dataset.dibujo = q.d; $(".nv-guia__paso").textContent = faltan ? (faltan === 1 ? "Falta una respuesta. Por ahora apunta a:" : "Faltan dos respuestas. Por ahora apunta a:") : "Por lo que contestas, te conviene:"; $(".nv-guia__que").textContent = q.t; $(".nv-guia__porque").textContent = porque || "Contesta lo que falta para afinarlo."; const va = $(".nv-guia__va"), co = $(".nv-guia__cotiza"); va.textContent = q.boton; va.href = raiz + q.va; co.hidden = false; co.href = `${raiz}contacto/?quiero=${q.quiero}`; R.classList.remove("cambia"); }, window.IMAX?.poco ? 0 : 170);
}
form.addEventListener("change", cambia); form.addEventListener("submit", (e) => e.preventDefault()); cambia();
