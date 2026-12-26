// Logística y distribución: qué cambia en la nave según la unidad, la forma de cargar y el terreno. Las medidas son de ejemplo.
import { industria, plano, recorrido, lugar } from "../../../comun/industria/industria.js";
import * as iconos from "./iconos.js";

// El patio y el piso de la nave, en metros, y cuatro lugares de cada uno medidos en su foto (de 0 a 1).
// En el patio, «y» se cuenta desde la pared de andenes (el portón queda a 44 m) y los andenes van a cada 7.5 m, del 1 en x 0 al 6 en x 37.5.
const patio = plano([[0, 3], [37.5, 3], [37.5, 24], [0, 43]], [[.4236, .5335], [.8942, .5830], [.9086, .7172], [.1431, .7884]]);
const nave = plano([[0, 0], [40, 0], [40, 82], [0, 82]], [[.053, .79], [.949, .788], [.62, .54], [.38, .54]]);
const va = (puntos, a, dura, punta = false) => ({ puntos: recorrido(patio, puntos, 9), a, dura, punta });
const pasa = (puntos, a = 500, dura = 1300, punta = true, vuelta = 6) => ({ puntos: recorrido(nave, puntos, vuelta), a, dura, punta });

industria({
  iconos,
  demos: {
    "#patio": {
      pestanas: { nombre: "Elige una unidad" },
      estados: [
        { pestana: "Camioneta", titulo: "Camioneta de 3.5 t", dato: "Ejemplo", a: ["Largo", "7 m"], b: ["Patio al frente", "15 m"], resultado: ["bien", "Entra fácil", ": una maniobra"], nota: "También puede cargar sin andén", trazos: [va([[0, 48], [0, 23], [12, 22]], 300, 800), va([[12, 22], [0, 19], [0, 10.6]], 1200, 600, true)], marcas: { anden: { x: 44.95, y: 44.75, texto: "<span>Andén 1</span><b>Reversa corta</b>" } } },
        { pestana: "Torton", titulo: "Torton de tres ejes", dato: "Ejemplo", a: ["Largo", "12 m"], b: ["Patio al frente", "24 m"], resultado: ["bien", "Entra bien", ": una maniobra"], nota: "Carga en andén, por atrás", trazos: [va([[0, 48], [0, 24], [31, 25]], 300, 900), va([[31, 25], [15, 21], [15, 10.6]], 1300, 700, true)], marcas: { anden: { x: 61.51, y: 46.09, texto: "<span>Andén 3</span><b>Llega de reversa</b>" } } },
        { pestana: "Tráiler", titulo: "Tráiler de 53 pies", dato: "Ejemplo", a: ["Largo", "22 m"], b: ["Patio al frente", "36 m"], resultado: ["aviso", "Pide patio completo", ""], nota: "Es la unidad que decide el tamaño", trazos: [va([[0, 48], [0, 26], [39.5, 22.5]], 300, 1000), va([[39.5, 22.5], [30, 20.6], [30, 10.6]], 1400, 900, true)], marcas: { anden: { x: 79.63, y: 47.56, texto: "<span>Andén 5</span><b>Se pasa, quiebra y entra</b>" } } },
      ],
    },
    "#andenes": {
      pestanas: { nombre: "Elige cómo se carga" },
      estados: [
        { pestana: "Con tarimas", titulo: "10 camiones por hora", dato: "Ejemplo", a: ["Cada uno tarda", "40 min"], b: ["Andenes", "8"], resultado: ["bien", "Nadie espera", " en el patio"], nota: "Con holgura, por si uno se atrasa", marcas: { libre: { x: 56.8, y: 73.5, texto: "<span>Andén 5</span><b>Libre</b>" }, ocupado: { x: 27, y: 66, texto: "<span>Andén 3</span><b>Cargando</b>", a: 450 } } },
        { pestana: "A mano", titulo: "10 camiones por hora", dato: "Ejemplo", a: ["Cada uno tarda", "2 h"], b: ["Andenes", "24", "aviso"], resultado: ["aviso", "El triple de puertas", ""], nota: "O se reparten las citas en el día", marcas: { libre: { x: 77, y: 71, texto: "<span>Andén 6</span><b>Libre en 90 min</b>" }, ocupado: { x: 27, y: 66, texto: "<span>Andén 3</span><b>Cargando a mano</b>", a: 450 } } },
        { pestana: "Mitad y mitad", titulo: "10 camiones por hora", dato: "Ejemplo", a: ["En promedio", "80 min"], b: ["Andenes", "16"], resultado: ["bien", "Dos zonas", ": tarimas y a mano"], nota: "Las puertas rápidas quedan al centro", marcas: { libre: { x: 56.8, y: 73.5, texto: "<span>Andén 5</span><b>Con tarimas</b>" }, ocupado: { x: 10, y: 66, texto: "<span>Andén 2</span><b>Carga a mano</b>", a: 450 } } },
      ],
    },
    "#cruce": {
      pestanas: { nombre: "Elige la forma" },
      estados: [   // las líneas van sobre el piso: se cortan donde las tapan la columna del centro y el montacargas
        { pestana: "Recto", titulo: "Terreno a dos calles", dato: "Ejemplo", a: ["Lados con andén", "2"], b: ["Recorrido", "60 m"], resultado: ["bien", "Nadie se cruza", ""], nota: "Entra por un lado y sale por el otro", trazos: [pasa([[35.3, 3.4], [31.3, 3.4]], 500, 220, false), pasa([[23.3, 3.4], [20.5, 3.4]], 880, 180, false), pasa([[19.5, 3.4], [5, 3.4]], 1060, 740)], marcas: { punto: { ...lugar(nave, 12.5, 3.4), lado: "", texto: "<span>Al centro</span><b>Paso libre</b>" } } },
        { pestana: "En U", titulo: "Terreno a una calle", dato: "Ejemplo", a: ["Lados con andén", "1"], b: ["Recorrido", "95 m"], resultado: ["bien", "Un solo patio", ""], nota: "Recibo de un lado, embarque del otro", trazos: [pasa([[5, 2.6], [16.8, 2.6], [16.8, 16], [5.6, 16]], 500, 1600)], marcas: { punto: { ...lugar(nave, 16.7, 8.3), lado: "izquierda", texto: "<span>Al centro</span><b>Da la vuelta</b>" } } },
        { pestana: "En L", titulo: "Terreno en esquina", dato: "Ejemplo", a: ["Lados con andén", "2"], b: ["Recorrido", "75 m"], resultado: ["aviso", "Un cruce por cuidar", ""], nota: "Se separa con pasillo y horario", trazos: [pasa([[5, 4.8], [17.6, 4.8], [17.6, 52]], 500, 1100, true, 3), pasa([[27.2, 10.4], [20.5, 10.4]], 900, 320, false), pasa([[19.5, 10.4], [5, 10.4]], 1230, 670)], marcas: { punto: { ...lugar(nave, 17.6, 10.4), lado: "abajo", texto: "<span>En la esquina</span><b>Un cruce</b>" } } },
      ],
    },
  },
});
