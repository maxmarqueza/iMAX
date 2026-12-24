// De dónde a dónde: el paño del frente (x a lo largo, z de alto, en metros) contra el cuadro 21 de la toma obra-frente (1920 x 1080)
export const PARES = [[[0, 0], [285, 757]], [[36, 0], [1826, 762]], [[36, 9.2], [1862, 340]], [[0, 9.2], [252, 338]]];
export const ALTO = 13;
// homografía que lleva los puntos A a los puntos B
export function homografia(A, B) { const M = [], b = []; for (let i = 0; i < 4; i++) { const [x, y] = A[i], [u, v] = B[i]; M.push([x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(u, v); } for (let i = 0; i < 8; i++) { let p = i; for (let k = i + 1; k < 8; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; [b[i], b[p]] = [b[p], b[i]]; for (let k = 0; k < 8; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j < 8; j++) M[k][j] -= f * M[i][j]; b[k] -= f * b[i]; } } return [...b.map((v, i) => v / M[i][i]), 1]; }
export const pasa = (h, [x, y]) => { const w = h[6] * x + h[7] * y + h[8]; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
const INV = homografia(PARES.map((q) => q[1]), PARES.map((q) => q[0]));
// un punto del suelo que en la toma está en el pixel (px, py): su x y su y (hacia -y, al frente) en metros
export const lugar = (px, py) => { const [x, z] = pasa(INV, [px, py]); return [x, z / Math.tan(ALTO * Math.PI / 180)]; };
// lo que la lámina se pasa del cuadro en cada orilla (partes del ancho y del alto), para que alcance cuando la cámara se mueve
export const ORILLA = { izq: .13, der: .04, arr: .03, aba: .04 };
