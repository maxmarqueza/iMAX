// Almacenamiento: qué cambia con la altura, con el pasillo y con lo que se guarda. Las cuentas son de ejemplo, con una tarima de 1.50 m cargada.
import { industria, acuesta } from "../../../comun/industria/industria.js";
import * as iconos from "./iconos.js";

const tiempos = { marca: 260, entre: 110, a: 1057, b: 1745, resultado: 3245 }, SOLA = 7940;

// El rack de la foto: de su primer poste (x 36.5 %) al último que se ve completo (x 88.9 %); el piso queda en y 87 % y cada nivel mide lo mismo
const RACK = { x: 36.5, an: 52.4, piso: 87, nivel: 12.4 };
const niveles = n => Object.fromEntries(Array.from({ length: n }, (_, i) => [`n${i + 1}`, { x: RACK.x, an: RACK.an, y: +(RACK.piso - RACK.nivel * (i + 1)).toFixed(1), al: RACK.nivel, texto: i === n - 1 ? `<b>Nivel ${n}</b><span>Hasta aquí llega</span>` : "", elegida: i === n - 1 }]));

// El letrero de lámina: sus cuatro esquinas en la foto, de 0 a 1
const LETRERO = [[.535, .17], [.7675, .17], [.77, .3765], [.5355, .3775]];

const hechas = industria({
  iconos,
  demos: {
    "#altura": {
      carta: "suelta abajo cel-ancha", pestanas: { lado: "derecha velo cel-arriba cel-izquierda cel-chica", nombre: "Elige la altura libre" }, tiempos, sola: SOLA, puestas: true,
      estados: [
        { pestana: "7 metros", titulo: "Nave de 7 m libres", dato: "Ejemplo", a: ["Niveles", "3"], b: ["Tarimas en 1,000 m²", "790"], resultado: ["bien", "La alcanza un montacargas común", ""], nota: "Con la tarima de 1.50 m ya cargada", marcas: niveles(3) },
        { pestana: "9 metros", titulo: "Nave de 9 m libres", dato: "Ejemplo", a: ["Niveles", "4"], b: ["Tarimas en 1,000 m²", "1,060"], resultado: ["bien", "Una tercera parte más", ""], nota: "Pide un montacargas retráctil", marcas: niveles(4) },
        { pestana: "12 metros", titulo: "Nave de 12 m libres", dato: "Ejemplo", a: ["Niveles", "6"], b: ["Tarimas en 1,000 m²", "1,580"], resultado: ["bien", "El doble que con 7 metros", ""], nota: "Pide mástil alto y piso más plano", marcas: niveles(6) },
      ],
    },
    "#pasillo": {
      carta: "suelta abajo cel-ancha", pestanas: { lado: "derecha velo sube cel-arriba cel-izquierda cel-chica", nombre: "Elige un montacargas" }, tiempos, sola: SOLA,
      estados: [
        { pestana: "Contrapesado", titulo: "Contrapesado", dato: "Ejemplo", a: ["Pasillo", "3.70 m"], b: ["Líneas de rack", "18"], resultado: ["bien", "También sale al patio", ""], nota: "En una nave de 60 m de ancho", letrero: "3.70" },
        { pestana: "Retráctil", titulo: "Retráctil", dato: "Ejemplo", a: ["Pasillo", "2.80 m"], b: ["Líneas de rack", "22"], resultado: ["bien", "Cuatro líneas más", ""], nota: "Trabaja adentro, sobre piso parejo", letrero: "2.80" },
        { pestana: "Pasillo angosto", titulo: "De pasillo angosto", dato: "Ejemplo", a: ["Pasillo", "1.80 m"], b: ["Líneas de rack", "28"], resultado: ["aviso", "Diez líneas más, y piso superplano", ""], nota: "Con guía en el piso para no topar", letrero: "1.80" },
      ],
      alPoner(e, { $ }) { $("[data-l]").textContent = e.letrero; },
    },
    "#rociadores": {
      carta: "suelta abajo cel-ancha", pestanas: { lado: "derecha velo cel-arriba cel-izquierda cel-chica", nombre: "Elige qué guardas" }, tiempos, sola: SOLA, puestas: true,
      estados: [
        { pestana: "Abarrotes", titulo: "Lata y vidrio en caja", dato: "Ejemplo", a: ["Rociador", "Normal"], b: ["Aire libre abajo", "45 cm"], resultado: ["bien", "Basta la línea de techo", ""], nota: "Poco empaque, arde despacio", marcas: { punto: { x: 42.7, y: 29.5, texto: "<b>Línea 1</b><span>En el techo</span>" } } },
        { pestana: "Cartón", titulo: "Papel y cartón", dato: "Ejemplo", a: ["Rociador", "Gota grande"], b: ["Aire libre abajo", "90 cm"], resultado: ["bien", "Más agua desde el techo", ""], nota: "Cisterna y bomba se calculan juntas", marcas: { punto: { x: 56.2, y: 37.8, texto: "<b>Línea 2</b><span>En el techo</span>" } } },
        { pestana: "Plástico", titulo: "Plástico y espuma", dato: "Ejemplo", a: ["Rociador", "Techo y rack"], b: ["Aire libre abajo", "90 cm"], resultado: ["aviso", "También va dentro del rack", ""], nota: "Es de lo que arde más rápido", marcas: { punto: { x: 82, y: 30, texto: "<b>Rack 7</b><span>Entre niveles</span>" } } },
      ],
    },
  },
});
const { $, plano } = hechas["#pasillo"].ctx; acuesta($(".alm-letrero"), plano, LETRERO);          // el letrero ya está en su lugar cuando la foto aparece
