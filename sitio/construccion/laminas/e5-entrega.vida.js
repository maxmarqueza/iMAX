// Un tráiler cruza el patio detrás de la reja y se desvanece en las orillas
export default ({ pon }) => (t) => { const A = 8, B = 84, x = A + ((t * 5.5) % (B - A + 24)); if (x < B) pon("trailer", { x, y: -25, ruta: "patio", alfa: Math.min(1, (x - A) / 6, (B - x) / 8) }); };
