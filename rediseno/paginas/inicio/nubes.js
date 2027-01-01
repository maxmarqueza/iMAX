// Las nubes de la portada, en grados: x hacia la derecha del norte de la escena, y hacia arriba del horizonte. Se apoyan en (x, y), miden «an» de medio ancho y «al» de alto.
// sem: su forma. lado: hacia dónde se deshilacha (-1 izquierda, 1 derecha) y cola: cuánto. pico: de qué lado tiene el copete (-1 a 1); copa: 2 más puntiaguda, 3 más pareja; grano: menor a 1, con copos más chicos (para las grandes). ritmo: qué tan rápido la lleva el viento.
// nace: [de, a] en pantallas de scroll: la nube se forma mientras se arma la nave (al abrir quedaría detrás del texto).
// «ancho» y «alto» son los dos formatos: la cámara abre en unos grados y termina en otros (camara.json), así que hay nubes del principio y nubes del final.
const G = Math.PI / 180, N = L => L.map(n => ({ ...n, x: n.x * G, y: n.y * G, an: n.an * G, al: n.al * G }));
export default {
  ancho: N([
    { x: 32, y: 10.4, an: 11.8, al: 7.4, sem: 41, lado: -1, cola: 1, pico: .25, grano: .68, copa: 2.1 },
    { x: -11.2, y: 3.4, an: 7, al: 4.2, sem: 14, lado: 1, cola: 1, pico: -.25, copa: 2.4, ritmo: .8 },
    { x: 25.6, y: 2, an: 5.2, al: 2.8, sem: 12, lado: -1, cola: 1, ritmo: .7 },
    { x: 10.6, y: .8, an: 7.6, al: 4.5, sem: 17, lado: 1, cola: .8, pico: -.15, copa: 2.3, ritmo: .6, nace: [.38, .86] },
    { x: 41.6, y: 1.2, an: 8.6, al: 5.8, sem: 47, lado: -1, cola: 1, pico: .2, grano: .85, copa: 2.2, ritmo: .7 },
    { x: 15, y: 34.4, an: 8, al: 5.1, sem: 15, lado: 1, cola: 1, pico: -.2, copa: 2.4, ritmo: .9 },
    { x: 55, y: 21.6, an: 10, al: 7, sem: 44, lado: -1, cola: 1, pico: .1, grano: .75, copa: 2.2 },
    { x: 14.6, y: 21.6, an: 4.4, al: 2.2, sem: 13, lado: 1, cola: 1, ritmo: .7 },
  ]),
  alto: N([
    { x: 27, y: 2.8, an: 9, al: 6, sem: 41, lado: -1, cola: 1, pico: .25, copa: 2.1 },
    { x: -4.4, y: 1.9, an: 6, al: 3.4, sem: 14, lado: 1, cola: 1, pico: -.25, copa: 2.4, ritmo: .8 },
    { x: -2.6, y: 31.8, an: 7.4, al: 4, sem: 15, lado: 1, cola: .8, pico: -.2, copa: 2.4 },
    { x: 45, y: 9.4, an: 10, al: 7, sem: 44, lado: -1, cola: 1, pico: -.1, grano: .85, copa: 2.3 },
    { x: 53, y: 2.2, an: 5, al: 2.3, sem: 12, lado: -1, cola: 1, ritmo: .7 },
    { x: 29, y: 58.6, an: 10, al: 7, sem: 41, lado: 1, cola: 1, pico: -.1, grano: .85, copa: 2.3 },
    { x: 57, y: 66, an: 8, al: 4.6, sem: 13, lado: -1, cola: 1, pico: .1, copa: 2.6, ritmo: .9 },
  ]),
};
