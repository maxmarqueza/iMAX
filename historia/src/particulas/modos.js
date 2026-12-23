// Las dos opciones. radio: tamaño de la partícula en px · orilla: cuánto polvo se desprende · desde: segundos que espera la onda que recorre la nave ya armada · ciclo: segundos armada, deshaciéndose y en partículas · hojas: mantos de corriente (n caminos × por partículas, cada uno en varias hebras finas)
export const MODOS = {
  // A: una esfera de partículas se vuelve la nave; el polvo de sus orillas sigue vivo y la carga corre de la calle a los andenes
  a: { entrada: 0, radio: .60, fuerza: 1, aire: 1, cuerpo: .75, orilla: 1.35, onda: 1.25, desde: 1.1, ciclo: [7.4, 2.5, 1.1], viento: 30, carga: { por: 5200, vel: 15, pulso: .55, trenes: 3, cola: .9, hebras: 5, lado0: .42, fino: .07, alto0: .25, tinta: .9, fondo: .6, tam: .84 },
    hojas: [{ n: 34, por: 1300, lado: [-46, 40], ini: -92, fin: 112, z: (u) => 21 + 7 * Math.sin(u * 5.2), rizo: .22, vel: 11, pulso: .35, trenes: 3, cola: .9, hebras: 4, lado0: .7, fino: .1, alto0: .5, tinta: .8, tam: .82 }] },
  // B: una corriente envuelve la nave; la forma al llegar y la rodea sin parar
  b: { entrada: 1, radio: .60, fuerza: .94, aire: 1.2, cuerpo: .6, orilla: 1.6, onda: 1, desde: 1.1, ciclo: [7.8, 2.6, .05], viento: 42, carga: { por: 4600, vel: 15, pulso: .55, trenes: 3, cola: .9, hebras: 5, lado0: .42, fino: .07, alto0: .25, tinta: .9, fondo: .6, tam: .84 },
    hojas: [{ n: 72, por: 2300, lado: [-58, 46], ini: -120, fin: 150, z: (u) => 17 + 9 * Math.sin(u * 4.4 + .6), rizo: .24, vel: 19, pulso: .5, trenes: 3, cola: 1, hebras: 4, lado0: .42, fino: .07, alto0: .3, tinta: .85, fondo: .8, tam: .8 }, { n: 40, por: 1700, lado: [-74, 10], ini: -120, fin: 150, z: (u) => 3 + 4 * u, rizo: .2, vel: 15, pulso: .5, trenes: 3, cola: 1, hebras: 4, lado0: .42, fino: .07, alto0: .2, tinta: .8, fondo: .8, tam: .78 }] },
};
