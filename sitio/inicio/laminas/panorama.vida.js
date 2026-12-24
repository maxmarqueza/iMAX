// Lo que se mueve en el panorama: un tráiler llega, atraca de reversa en la nave en renta, sale y recorre la calle frente a las cuatro; la grúa arma la nave a la medida
import { maniobra, pinta, entra } from "./camion.js"; import { PASO } from "./sesgo.js"; import { grua } from "./grua.js";
export default ({ pon, J }) => {
  const m = maniobra({ hasta: 236, pasos: 36 }), T = m.DUR + 2, A = 46, fig = document.querySelector(".sv__pano"), g = fig && grua({ fig, J, dx: 2 * PASO });
  return (t) => { const u = t % T; if (u < m.DUR) pinta(pon, 0, m.en(u)); entra(pon, (t + 4) % A, { dx: 3 * PASO, desde: 74 }); g?.en(t); };
};
