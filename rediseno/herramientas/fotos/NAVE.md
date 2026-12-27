# La nave, como la pide un constructor

Con estas medidas se revisa cada foto antes de pedirla y después de recibirla. Salen de lo que Max ha explicado de sus naves (`docs/PENDIENTES.md`, `docs/prompts/portada-parque-completo.md`), no de sus fotos.
La maqueta a escala que fija la geometría de cada toma está en `maqueta/`: se dibujó desde cero, en metros.

**Regla de Max (24 de diciembre de 2026): no se hacen pruebas. Se revisa el encargo con esta hoja y se pide directo en 8K.** Cada foto de más se le avisa antes con su costo.

## Estructura
- Módulo de 15 m de ancho por 45 m de fondo; un marco cada 9 m.
- Columna de tubo cuadrado blanco de 34 cm, 6.6 m de alto, con placa base y cuatro anclas.
- Armadura de una sola pieza por módulo: cuerda de abajo horizontal, poste vertical de 3.2 m en el lado alto y cuerda de arriba en bajada recta hasta unos 40 cm del lado del canalón. No lleva dientitos.
- Polines a cada 1.5 m, paralelos al vidrio.

## Techo en diente de sierra
- Una franja de vidrio **vertical** en el lado alto (10.2 m) y de ahí un solo paño que baja hasta el canalón (7.4 m), al pie del vidrio siguiente.
- Las costillas de la lámina **bajan con el agua**, del lado alto al canalón. Cruzan los polines; nunca corren paralelas al vidrio.
- Remate blanco en la orilla y bajante blanca entre módulos.

## Muros
- Lámina blanca de costilla vertical sobre un rodapié de ladrillo rojo de 1.2 m, con castillos y dala de concreto.

## Andén (cochera techada)
- **Todo lo de afuera está a nivel de calle; lo único que baja es la cochera del tráiler.**
- Hueco techado de 5 m de ancho por 5.2 m de alto y 3.6 m de fondo, uno por nave.
- Rampa de concreto que empieza a nivel y baja hacia la nave hasta quedar 1.20 m abajo. Muretes rectos a los lados con la orilla de arriba **a nivel**, pintada de amarillo: por eso el murete se ve más alto mientras más cerca de la nave.
- Al fondo, frente de concreto de 1.20 m con dos topes de hule y rampa niveladora; arriba, una cortina blanca de 3 × 3.2 m con el umbral al nivel del piso de la nave. Rejilla de desagüe al pie. Bolardos amarillos en las esquinas.
- El sello de hule negro va **por fuera**, en la cara de la fachada, y abraza la caja del tráiler: por dentro de la nave solo se ven el muro, las guías, la cortina enrollada y, por el claro, la caja. Con la caja puesta no entra luz por las orillas.
- Tráiler de 53 pies metido de reversa: el piso de la caja queda al ras del piso de la nave y el tracto mira a la calle.

## Puertas y ventanas
- Puerta de personal gris de 1 × 2.2 m, a nivel de calle, con su techito. Sin escalones.
- Dos franjas de ventanas de oficina, planta baja y planta alta.
- Cajones de estacionamiento entre una rampa y la siguiente, nunca encima.

## Cimentación
- Zapatas aisladas de 2.4 m en los ejes de 15 × 9 m: parrilla abajo, castillo corto (60 cm) hasta el ras del suelo y, arriba, la plantilla con las cuatro anclas. Nada de varilla alta: la columna es de acero.
- Camión bomba con sus cuatro patas abiertas sobre madera y la olla de reversa contra la tolva.
- El pasillo azul para la gente va a un lado de las columnas, nunca encima de ellas, y llega a una puerta.

## Lo que se revisa al recibir cada foto
1. ¿La rampa baja hacia la nave y el murete queda a nivel arriba?
2. ¿El umbral de la cortina está al nivel del piso y la puerta de personal a nivel de calle?
3. ¿Cada diente tiene vidrio de un solo lado y la lámina baja hacia el canalón?
4. ¿Las armaduras llegan a sus columnas? ¿Los polines cruzan las costillas?
5. ¿Hay letras, marcas, placas o caras que se reconozcan?
6. En las tomas desde adentro, ¿el hule quedó por fuera y pegado a la caja?

## Cómo se pide una foto sin que salga mal (2026-12-26: quince de quince a la primera)
1. Se saca la guía a escala con `../dibujo/` (misma cámara, mismo sol) y se le revisa la obra antes de gastar: por dónde entra cada máquina, qué descarga, qué va primero.
2. La guía va como «Image 1» y el encargo dice que es el mismo lugar fotografiado, sin mover nada. Se describe la escena como la explicaría un ingeniero, con la razón de cada cosa (la rampa baja 1.20 m para que el piso de la caja quede al ras) y una lista de lo que se revisa. Todo está en `guiadas.py`, que escribe `guiadas.json`.
3. Para una serie, la primera foto buena va también como «Image 2»: así las seis etapas comparten cerro, árboles, sombras y cámara punto por punto.
4. Al final se mira de cerca y se borran etiquetas, emblemas y placas (`delogo` de ffmpeg). El modelo siempre inventa alguna.
5. Si solo falla la pintura del piso, se corrige con código y no se paga otra foto: `pasillo.cpp` movió el pasillo de La nave, que pasaba por la línea de columnas, y le dejó la luz de cada punto.
