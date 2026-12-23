// El tiempo de la portada que arranca antes: el mismo de siempre, pero si la nave terminada todavía viene en camino, la obra se queda en la estructura (el cielo y lo demás siguen) y continúa en cuanto llega
import { crearVida as base, ETAPAS, ARMA, TOTAL, VUELTA } from "../natural/vida.js"; export { ETAPAS, ARMA, TOTAL, VUELTA };
export function crearVida(X) {
  let falta = 0, reloj = 0; const [E, F] = ETAPAS, S = base({ dibuja(q) {
    if (S.t > ARMA) falta = 0; if (falta) { q.av = [q.av[0] + falta / E[1], q.av[1]]; q.etapas = [[E[0] - falta, ...E.slice(1)], F]; } q.reloj += reloj; q.vuelta += reloj / TOTAL; S.av = q.av; X.dibuja(q); } }), avanza = S.avanza;
  S.avanza = (dt) => { if (S.t > F[0] - .1 && S.t < ARMA && !X.completa()) { falta += dt; reloj += dt; } else avanza(dt); }; S.empieza = (t = 0) => { S.t = t; falta = 0; }; S.av = [-1, -1]; return S;
}
