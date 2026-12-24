// Los acercamientos del parque: qué carriles y qué rumbos se ven en cada uno (salen de recorrer el tránsito completo)
const todo = (l, n = ["caja", "cajaL", "tractorO", "tractorC"]) => Object.fromEntries(n.map((k) => [k, l])), autos = (l) => todo(l, ["autoA", "autoB", "autoC"]);
export const RUMBOS_DE = { acceso: { ...todo([7, 8, 9, 10, 27, 28]), ...autos([9, 27]) }, vialidad: { ...todo([8, 9, 27]), ...autos([9, 27]) }, patio: { caja: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], tractorO: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] } };
// más anchos en las orillas: al salir de la vuelta la caja todavía viene alineándose
const ANCHOS = { e1: 4.6, e2: 3.2, o2: 3.2, o1: 6 };
export const CARRILES = { e1: 115.1, e2: 119, o2: 127, o1: 130.9 }, carrilDe = (y) => (y < 117 ? "e1" : y < 123 ? "e2" : y < 129 ? "o2" : "o1");
export const carriles = (a, b) => Object.fromEntries(Object.entries(CARRILES).map(([k, y]) => [k, { puntos: [[a, y], [(a + b) / 2, y], [b, y]], ancho: ANCHOS[k], alto: 4.5 }]));
