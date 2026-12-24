// Manufactura: qué piso, qué energía y qué acomodo pide cada tipo de planta. Pesos, consumos y medidas son de ejemplo.
import { industria, plano, recorrido, lugar } from "../../../comun/industria/industria.js";
import * as iconos from "./iconos.js";

const tiempos = { marca: 195, entre: 300, a: 846, b: 846, resultado: 1291 };

// El pasillo central, en metros: «x» se cuenta desde el centro, «y» desde quien mira. Las cuatro esquinas son las dos juntas del piso, de cerca y al fondo (de 0 a 1 en la foto)
const pasillo = plano([[-3, 0], [3, 0], [3, 50], [-3, 50]], [[.387, .963], [.615, .963], [.531, .536], [.472, .536]]);
const linea = (puntos, a = 350, dura = 1000, punta = true) => ({ puntos: recorrido(pasillo, puntos, 3), a, dura, punta });

industria({
  iconos,
  demos: {
    "#piso": {
      carta: "llana abajo cel-sobre", pestanas: { lado: "derecha papel cel-ancho", nombre: "Elige qué va encima del piso" }, tiempos, inicia: 2,
      estados: [
        { pestana: "Mesas", titulo: "Mesas de ensamble, ejemplo", a: ["Peso", "300 kg"], b: ["Piso", "15 cm"], resultado: ["bien", "Basta el firme corrido", ""], nota: "Con las juntas fuera de las mesas", focoCel: [0], marcas: { ensamble: { tono: "bien" } } },
        { pestana: "Maquinado", titulo: "Centro de maquinado, ejemplo", a: ["Peso", "8 t"], b: ["Piso", "20 cm"], resultado: ["bien", "Se refuerza esa zona", ""], nota: "A nivel, para no perder medida", focoCel: [.55], marcas: { maquinado: { tono: "bien" } } },
        { pestana: "Prensa", titulo: "Prensa de 200 toneladas, ejemplo", a: ["Peso", "25 t"], b: ["Piso", "Aparte", "aviso"], resultado: ["aviso", "No va sobre el firme", ""], nota: "Lleva su propio cimiento, aislado", marcas: { prensa: { tono: "aviso" } } },
        { pestana: "Pasillo", titulo: "Paso de montacargas, ejemplo", a: ["Con carga", "6.5 t"], b: ["Piso", "18 cm"], resultado: ["bien", "Endurecido en el paso", ""], nota: "Ahí se gastan antes las juntas", marcas: { pasillo: { texto: "<b>Paso diario</b>" } } },
      ],
    },
    "#energia": {
      carta: "llana abajo cel-arriba", pestanas: { lado: "derecha papel cel-ancho", nombre: "Elige un tipo de planta" }, tiempos,
      estados: [
        { pestana: "Ensamble", titulo: "Planta de ensamble, ejemplo", a: ["Tus máquinas", "90 kW"], b: ["Transformador", "150 kVA"], resultado: ["bien", "Subestación chica", ""], nota: "Cabe junto a la barda, en su malla", marcas: { tablero: { texto: "<b>Tablero</b><span>Un solo circuito</span>" }, transformador: { texto: "<b>Transformador</b><span>150 kVA</span>", elegida: true } } },
        { pestana: "Maquinado", titulo: "Taller de maquinado, ejemplo", a: ["Tus máquinas", "360 kW"], b: ["Transformador", "500 kVA"], resultado: ["bien", "Subestación propia", ""], nota: "Con tableros cerca de cada línea", marcas: { tablero: { texto: "<b>Tableros</b><span>Uno por línea</span>" }, transformador: { texto: "<b>Transformador</b><span>500 kVA</span>", elegida: true } } },
        { pestana: "Inyección", titulo: "Inyección de plástico, ejemplo", a: ["Tus máquinas", "900 kW"], b: ["Transformador", "1,500 kVA"], resultado: ["aviso", "Se pide antes que la obra", ""], nota: "Puede tardar más que la nave", marcas: { tablero: { texto: "<b>Tableros</b><span>Cuarto aparte</span>" }, transformador: { texto: "<b>Transformador</b><span>1,500 kVA</span>", elegida: true } } },
      ],
    },
    "#lineas": {
      carta: "llana", pestanas: { lado: "papel cel-ancho", nombre: "Elige un acomodo" }, tiempos,
      estados: [
        { pestana: "En línea", titulo: "Una línea recta, ejemplo", a: ["Largo de nave", "90 m"], b: ["Pasillos", "2"], resultado: ["bien", "El producto no regresa", ""], nota: "Entra y sale en lados opuestos", trazos: [linea([[0, 2], [0, 47]])], marcas: { punto: { ...lugar(pasillo, 0, 49), texto: "<b>Embarque</b><span>Al otro extremo</span>" } } },
        { pestana: "En U", titulo: "Una línea en U, ejemplo", a: ["Largo de nave", "50 m"], b: ["Pasillos", "3"], resultado: ["bien", "Una sola zona de andenes", ""], nota: "Recibo y embarque quedan juntos", trazos: [linea([[-3.2, 2], [-3.2, 22], [3.2, 22], [3.2, 2.5]], 350, 1300)], marcas: { punto: { ...lugar(pasillo, 0, 22), texto: "<b>Vuelta</b><span>A media nave</span>" } } },
        { pestana: "En celdas", titulo: "Celdas de trabajo, ejemplo", a: ["Largo de nave", "60 m"], b: ["Pasillos", "5", "aviso"], resultado: ["aviso", "Más flexible, más pasillo", ""], nota: "Cada celda arma una pieza", trazos: [linea([[0, 2], [0, 36]], 350, 900, false), linea([[0, 6], [4.6, 6]], 700, 350), linea([[0, 14], [-4.6, 14]], 850, 350), linea([[0, 24], [4.6, 24]], 1000, 350)], marcas: { punto: { ...lugar(pasillo, 0, 37), texto: "<b>Surtido</b><span>Por el centro</span>" } } },
      ],
    },
  },
});
