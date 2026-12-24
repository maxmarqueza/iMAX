import { servicio, cuenta } from "../../../comun/servicio/servicio.js";
servicio({
  // Dónde va cada pieza en cada cuadro: [izquierda, arriba, ancho, alto], en centésimas del tablero. La que no se nombra, se va.
  cuadros: {
    borrador: { cabeza: [10, 7.5, 80, 24.5], f1: [10, 34.5, 80, 10], f2: [10, 47, 80, 10], lineas: ["M15.25 32V34.5", "M15.25 44.5V47"] },
    activo: { como: "borrador", cabeza: [10, 7.5, 80, 11.25], f1: [10, 21.25, 80, 10], f2: [10, 33.75, 80, 10], lineas: ["M15.25 18.75V21.25", "M15.25 31.25V33.75"] },
    listo: { como: "activo", resumen: [28, 48, 44, 6.5] },
    cajas: { cabeza: [10, 7.5, 80, 11.25], caja: [10, 21.25, 80, 27.5] },
    uno: { cabeza: [10, 7.5, 80, 11.25], opcion: [10, 21.25, 80, 28.5] },
    dos: { como: "uno" }
  },
  // Qué cuadros corre cada texto (data-paso) y cuánto espera entre uno y otro
  pasos: { inicio: ["borrador"], trabaja: ["activo", 1200, "listo"], lista: ["cajas"], elige: ["uno", 2600, "dos", { repite: 2600 }] },
  portada(k, m) { const c = m.querySelector(".ej-cifra"); if (k === 1) c.textContent = "1,200"; if (k === 4) cuenta(c, 1200, 1500); }
});
