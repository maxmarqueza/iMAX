// Un tráiler sale del patio de la nave terminada; se desvanece en las dos orillas
export default ({ pon }) => (t) => { const A = 66, B = 118, x = A + ((t * 5) % (B - A + 26)); if (x < B) pon("trailer", { x, y: -24, ruta: "patio", alfa: Math.min(1, (x - A) / 5, (B - x) / 9) }); };
