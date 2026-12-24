// Lo que se mueve en la lámina: un tráiler que cruza el patio y se esconde detrás de lo que tenga enfrente. Se desvanece en la orilla de la losa, nunca aparece de golpe
export default ({ pon }) => (t) => { const L = 74, x = -4 + ((t * 5.5) % (L + 30)); if (x < L) pon("trailer", { x, y: -26, ruta: "patio", alfa: Math.min(1, (x + 4) / 7, (L - x) / 7) }); };
