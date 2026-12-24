// Logística y distribución: qué cambia en la nave según la unidad, la forma de cargar y el terreno. Las medidas son de ejemplo.
import { industria, plano, recorrido, lugar } from "../../../comun/industria/industria.js";
import * as iconos from "./iconos.js";

// El patio y el piso de la nave, en metros, y sus cuatro esquinas en cada foto (de 0 a 1)
const patio = plano([[0, 0], [60, 0], [60, 40], [0, 40]], [[.33, .47], [.94, .42], [1.1, .96], [-.04, 1]]);
const nave = plano([[0, 0], [80, 0], [80, 40], [0, 40]], [[.17, .54], [.83, .5], [1.04, .92], [-.07, .97]]);
const va = puntos => ({ puntos: recorrido(patio, puntos, 9) }), pasa = (puntos, a = 500, dura = 1300) => ({ puntos: recorrido(nave, puntos, 6), a, dura, punta: true });

industria({
  iconos,
  demos: {
    "#patio": {
      pestanas: { nombre: "Elige una unidad" },
      estados: [
        { pestana: "Camioneta", titulo: "Camioneta de 3.5 t", dato: "Ejemplo", a: ["Largo", "7 m"], b: ["Patio al frente", "15 m"], resultado: ["bien", "Entra directo", ": una maniobra"], nota: "Puede salir a piso, sin andén", trazos: [{ ...va([[3, 35], [16, 28], [30, 12], [30, 2]]), a: 300, dura: 1300, punta: true }], marcas: { anden: { ...lugar(patio, 30, 1), texto: "<span>Andén 2</span><b>Llega en una vuelta</b>" } } },
        { pestana: "Torton", titulo: "Torton de tres ejes", dato: "Ejemplo", a: ["Largo", "12 m"], b: ["Patio al frente", "24 m"], resultado: ["bien", "Entra bien", ": una maniobra"], nota: "Carga en andén, por atrás", trazos: [{ ...va([[3, 35], [26, 32], [47, 20]]), a: 300, dura: 900 }, { ...va([[47, 20], [38, 17], [38, 2]]), a: 1300, dura: 700, punta: true }], marcas: { anden: { ...lugar(patio, 38, 1), texto: "<span>Andén 4</span><b>Llega de reversa</b>" } } },
        { pestana: "Tráiler", titulo: "Tráiler de 53 pies", dato: "Ejemplo", a: ["Largo", "22 m"], b: ["Patio al frente", "36 m"], resultado: ["aviso", "Pide patio completo", ""], nota: "Es la unidad que decide el tamaño", trazos: [{ ...va([[3, 35], [32, 36], [57, 25]]), a: 300, dura: 1000 }, { ...va([[57, 25], [44, 24], [44, 2]]), a: 1400, dura: 900, punta: true }], marcas: { anden: { ...lugar(patio, 44, 1), texto: "<span>Andén 5</span><b>Se pasa, quiebra y entra</b>" } } },
      ],
    },
    "#andenes": {
      pestanas: { nombre: "Elige cómo se carga" },
      estados: [
        { pestana: "Con tarimas", titulo: "12 camiones por hora", dato: "Ejemplo", a: ["Cada uno tarda", "40 min"], b: ["Andenes", "8"], resultado: ["bien", "Nadie espera", " en el patio"], nota: "Con montacargas, directo a la caja", marcas: { libre: { texto: "<span>Andén 6</span><b>Libre en 10 min</b>" }, ocupado: { texto: "<span>Andén 3</span><b>Cargando</b>", a: 450 } } },
        { pestana: "A mano", titulo: "12 camiones por hora", dato: "Ejemplo", a: ["Cada uno tarda", "2 h"], b: ["Andenes", "24", "aviso"], resultado: ["aviso", "El triple de puertas", ""], nota: "O se reparten las citas en el día", marcas: { libre: { texto: "<span>Andén 6</span><b>Libre en 90 min</b>" }, ocupado: { texto: "<span>En el patio</span><b>4 esperando</b>", a: 450 } } },
        { pestana: "Mitad y mitad", titulo: "12 camiones por hora", dato: "Ejemplo", a: ["En promedio", "80 min"], b: ["Andenes", "16"], resultado: ["bien", "Dos zonas", ": tarimas y a mano"], nota: "Las puertas rápidas quedan al centro", marcas: { libre: { texto: "<span>Andén 6</span><b>Libre en 25 min</b>" }, ocupado: { texto: "<span>Andén 3</span><b>Cargando a mano</b>", a: 450 } } },
      ],
    },
    "#cruce": {
      pestanas: { nombre: "Elige la forma" },
      estados: [
        { pestana: "Recto", titulo: "Terreno a dos calles", dato: "Ejemplo", a: ["Lados con andén", "2"], b: ["Recorrido", "60 m"], resultado: ["bien", "Nadie se cruza", ""], nota: "Entra por un lado y sale por el otro", trazos: [pasa([[1, 20], [79, 20]])], marcas: { punto: { ...lugar(nave, 48, 20), texto: "<span>Al centro</span><b>Paso libre</b>" } } },
        { pestana: "En U", titulo: "Terreno a una calle", dato: "Ejemplo", a: ["Lados con andén", "1"], b: ["Recorrido", "95 m"], resultado: ["bien", "Un solo patio", ""], nota: "Recibo de un lado, embarque del otro", trazos: [pasa([[1, 10], [58, 10], [58, 30], [1, 30]], 500, 1600)], marcas: { punto: { ...lugar(nave, 58, 20), texto: "<span>Al fondo</span><b>Aquí da la vuelta</b>" } } },
        { pestana: "En L", titulo: "Terreno en esquina", dato: "Ejemplo", a: ["Lados con andén", "2"], b: ["Recorrido", "75 m"], resultado: ["aviso", "Un cruce por cuidar", ""], nota: "Se separa con pasillo y horario", trazos: [pasa([[1, 24], [54, 24], [54, 2]], 500, 1100), pasa([[1, 12], [72, 12]], 900, 1000)], marcas: { punto: { ...lugar(nave, 54, 12), texto: "<span>En la esquina</span><b>Un cruce</b>" } } },
      ],
    },
  },
});
