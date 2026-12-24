// Logística y distribución: qué cambia en la nave según la unidad, la forma de cargar y el terreno. Las medidas son de ejemplo.
import { industria } from "../../../comun/industria/industria.js";
import * as iconos from "./iconos.js";

industria({
  iconos,
  demos: {
    "#patio": {
      pestanas: { nombre: "Elige una unidad" },
      estados: [
        { pestana: "Camioneta", titulo: "Camioneta de 3.5 t", dato: "Ejemplo", a: ["Largo", "7 m"], b: ["Patio al frente", "15 m"], resultado: ["bien", "Entra directo", ": una maniobra"], nota: "Puede salir a piso, sin andén", marcas: { anden: { texto: "<span>Andén 2</span><b>Llega en una vuelta</b>" } } },
        { pestana: "Torton", titulo: "Torton de tres ejes", dato: "Ejemplo", a: ["Largo", "12 m"], b: ["Patio al frente", "24 m"], resultado: ["bien", "Entra bien", ": una maniobra"], nota: "Carga en andén, por atrás", marcas: { anden: { texto: "<span>Andén 4</span><b>Llega de reversa</b>" } } },
        { pestana: "Tráiler", titulo: "Tráiler de 53 pies", dato: "Ejemplo", a: ["Largo", "22 m"], b: ["Patio al frente", "36 m"], resultado: ["aviso", "Pide patio completo", ""], nota: "Es la unidad que decide el tamaño", marcas: { anden: { texto: "<span>Andén 5</span><b>Se pasa, quiebra y entra</b>" } } },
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
        { pestana: "Recto", titulo: "Terreno a dos calles", dato: "Ejemplo", a: ["Lados con andén", "2"], b: ["Recorrido", "60 m"], resultado: ["bien", "Nadie se cruza", ""], nota: "Entra por un lado y sale por el otro", marcas: { punto: { texto: "<span>Al centro</span><b>Paso libre</b>" } } },
        { pestana: "En U", titulo: "Terreno a una calle", dato: "Ejemplo", a: ["Lados con andén", "1"], b: ["Recorrido", "95 m"], resultado: ["bien", "Un solo patio", ""], nota: "Recibo de un lado, embarque del otro", marcas: { punto: { texto: "<span>Al fondo</span><b>Aquí da la vuelta</b>" } } },
        { pestana: "En L", titulo: "Terreno en esquina", dato: "Ejemplo", a: ["Lados con andén", "2"], b: ["Recorrido", "75 m"], resultado: ["aviso", "Un cruce por cuidar", ""], nota: "Se separa con pasillo y horario", marcas: { punto: { texto: "<span>En la esquina</span><b>Un cruce</b>" } } },
      ],
    },
  },
});
